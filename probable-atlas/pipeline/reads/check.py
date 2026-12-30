#!/usr/bin/env python3
"""Checks the recommended reads and finds the encyclopedia article for each word of the glossaries.

  check.py <out folder> [atlas|sports ...]
Books are looked up at Open Library, papers at Crossref (and OpenAlex for a free copy), web pages by opening them, and words at Wikipedia.
Nothing here is guessed: what a register does not confirm is reported, and the build leaves it out."""
import difflib, html, json, os, re, sys, time, unicodedata, urllib.error, urllib.parse, urllib.request
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'); OUT = sys.argv[1]; APPS = sys.argv[2:] or ['atlas', 'sports']; os.makedirs(OUT, exist_ok=True)
READS = {'atlas': 'probable-atlas/source/learn/reads.txt', 'sports': 'live-sports-lab/source/words/reads.txt'}; WIKI = {'atlas': 'probable-atlas/source/learn/wiki.txt', 'sports': 'live-sports-lab/source/words/wiki.txt'}; GLOSS = {'atlas': 'probable-atlas/kit/glossary.json', 'sports': 'live-sports-lab/kit/glossary.json'}
UA = {'User-Agent': 'ProbableAtlas/1.0 (https://bsilva87921.github.io/probable-atlas/; reading list check)', 'Accept-Language': 'en'}


def get(u, js=True, n=3, limit=400000):
    for i in range(n):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40) as r:
                b = r.read() if js else r.read(limit)
                return (json.loads(b) if js else b.decode('utf-8', 'replace')), r.geturl(), r.status
        except urllib.error.HTTPError as e:
            if e.code in (404, 403, 401, 410): return None, u, e.code
        except Exception as e: last = str(e)[:80]
        time.sleep(2 + 3 * i)
    return None, u, 0


norm = lambda s: re.sub(r'[^a-z0-9 ]+', ' ', unicodedata.normalize('NFKD', html.unescape(s or '')).encode('ascii', 'ignore').decode().lower()).split()
like = lambda a, b: difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()
covers = lambda a, b: bool(norm(a)) and (norm(b)[:len(norm(a))] == norm(a) or like(a, b) > 0.72)


def rows(f):
    for l in open(os.path.join(R, f), encoding='utf-8'):
        l = l.rstrip('\n')
        if l and l[0] not in '#@': yield l.split('|')


def isbn(i, t):
    """one edition by its number, when the search does not find the book under its English title"""
    j, _, s = get(f'https://openlibrary.org/isbn/{i}.json')
    if not j or not covers(t.split(':')[0], j.get('title', '')): return dict(ok=0, s=s, title=(j or {}).get('title'))
    return dict(ok=1, title=j['title'], by=[], y=int((re.findall(r'\d{4}', j.get('publish_date', '')) or [0])[-1]), key=j['works'][0]['key'], isbn=[i])


def book(t, au, y):
    """the edition record that fits best: the same author, and the title nearest to ours"""
    last = au.split(';')[0].split(',')[0].strip(); main = t.split(':')[0]; best = None; plain = re.sub(r"[’'?]", ' ', main)
    for q in (dict(title=main, author=last), dict(q=f'{plain} {last}'), dict(title=plain), dict(author=last, q=' '.join(norm(plain)[-3:]))):
        j, _, _ = get('https://openlibrary.org/search.json?' + urllib.parse.urlencode({**q, 'fields': 'key,title,subtitle,author_name,first_publish_year,publisher,isbn,edition_count,ebook_access', 'limit': 25}))
        for d in (j or {}).get('docs', []):
            if not any(norm(last)[-1:] == norm(a)[-1:] or set(norm(last)) <= set(norm(a)) for a in d.get('author_name', [])): continue
            full = d['title'] + (': ' + d['subtitle'] if d.get('subtitle') else ''); same = norm(d['title'].split(':')[0]) == norm(main); sc = max(like(t, full), like(main, d['title']) - 0.02, 0.97 if same and (':' not in t or len(norm(main)) > 1 or like(t, full) > 0.8) else 0) + min(20, d.get('edition_count', 0)) / 1000
            if sc > 0.8 and (best is None or sc > best[0]): best = (sc, d, full)
        if best: break
        time.sleep(0.6)
    if not best: return dict(ok=0)
    _, d, full = best; isbn = [x for x in d.get('isbn', []) if len(x) == 13 and x.startswith('978')]
    return dict(ok=1, title=full, by=d.get('author_name', [])[:4], y=d.get('first_publish_year'), key=d['key'], isbn=isbn[:1], n=d.get('edition_count'), access=d.get('ebook_access'))


def paper(doi):
    j, _, s = get('https://api.crossref.org/works/' + urllib.parse.quote(doi, safe='/')); m = (j or {}).get('message')
    if not m: return dict(ok=0, s=s)
    o, _, _ = get('https://api.openalex.org/works/doi:' + urllib.parse.quote(doi, safe='/') + '?select=open_access,best_oa_location'); oa = (o or {}).get('best_oa_location') or {}
    d = (m.get('published-print') or m.get('published') or m.get('issued') or {}).get('date-parts', [[None]])[0][0]
    return dict(ok=1, title=html.unescape(re.sub(r'<[^>]+>', '', (m.get('title') or [''])[0])), by=[f"{a.get('family', a.get('name', ''))}, {a.get('given', '')}".strip(', ') for a in m.get('author', [])][:8], y=d, j=html.unescape((m.get('container-title') or [''])[0]), v=m.get('volume'), i=m.get('issue'), p=m.get('page'), oa=oa.get('pdf_url') or oa.get('landing_page_url'), lic=oa.get('license'))


def page(u):
    b, f, s = get(u, js=False); t = re.search(r'<title[^>]*>(.*?)</title>', b or '', re.S | re.I)
    return dict(ok=int(s in (200, 401, 403)), s=s,   # a page that turns programs away still answers
                 url=f, title=re.sub(r'\s+', ' ', html.unescape(t.group(1))).strip()[:160] if t else '')


# ---------- the encyclopedia ----------
W = 'https://en.wikipedia.org/w/api.php?'; CTX = {'football': 'American football', 'basketball': 'basketball', 'baseball': 'baseball', 'hockey': 'ice hockey', 'soccer': 'association football', 'tennis': 'tennis', 'golf': 'golf', 'ufc': 'mixed martial arts', 'all': 'sports statistics', 'econ': 'economics', 'fin': 'finance', 'comm': 'commodity', 'wx': 'climate', 'ag': 'agriculture', 'hunger': 'food security', 'wealth': 'inequality', 'tech': 'technology', 'conflict': 'war', 'pol': 'politics', 'health': 'epidemiology', 'pulse': 'risk', 'hub': 'statistics'}
SUF = {'football': ['gridiron football', 'American football', 'football'], 'basketball': ['basketball'], 'baseball': ['baseball', 'baseball statistics'], 'hockey': ['ice hockey', 'hockey'], 'soccer': ['association football', 'football'], 'tennis': ['tennis'], 'golf': ['golf'], 'ufc': ['mixed martial arts', 'combat sports'], 'all': ['sports'], 'hub': ['statistics'], 'fin': ['finance'], 'econ': ['economics'], 'pol': ['politics'], 'health': ['medicine', 'epidemiology']}
KEYW = {'football': 'football gridiron', 'basketball': 'basketball', 'baseball': 'baseball', 'hockey': 'hockey', 'soccer': 'football soccer', 'tennis': 'tennis', 'golf': 'golf', 'ufc': 'martial combat fight boxing grappling wrestling judge'}


def titles(L):
    out = {}
    for i in range(0, len(L), 50):
        j, _, _ = get(W + urllib.parse.urlencode(dict(action='query', titles='|'.join(L[i:i + 50]), redirects=1, prop='pageprops|description', ppprop='disambiguation', format='json', formatversion=2))); q = (j or {}).get('query', {})
        m = {x['from']: x['to'] for x in q.get('normalized', [])}; r = {x['from']: (x['to'], x.get('tofragment')) for x in q.get('redirects', [])}; P = {p['title']: p for p in q.get('pages', [])}
        for t in L[i:i + 50]:
            a = m.get(t, t); f = None
            for _ in range(3):
                if a in r: a, f = r[a]
                else: break
            p = P.get(a)
            if p and not p.get('missing') and not p.get('invalid'): out[t] = (p['title'], p.get('description', ''), 'disambiguation' in (p.get('pageprops') or {}), f)
        time.sleep(0.15)
    return out


def wiki(app):
    G = json.load(open(os.path.join(R, GLOSS[app])))['t']; own = {}
    if os.path.exists(os.path.join(R, WIKI[app])):
        for l in open(os.path.join(R, WIKI[app]), encoding='utf-8'):
            if '~' in l and l[0] != '#': a, b = l.rstrip('\n').split(' ~ '); own[a] = b.strip()
    cand = {}
    for t in G:
        n, m = t[0], t[1].split(' ')[0].split(',')[0]; base = re.sub(r'\s*\(.*?\)', '', n)
        if n in own: cand[n] = [own[n]] if own[n] != '-' else []; continue
        cap = lambda s: s[:1].upper() + s[1:]; par = re.findall(r'\(([^)]+)\)', n); C = [f'{cap(base)} ({s})' for s in SUF.get(m, [])] + [cap(base)] + ([cap(p) for p in par if len(p) > 5 and app != 'sports'] if par else []) + [cap(a.lstrip('*')) for a in t[3][:4]]
        cand[n] = list(dict.fromkeys(C))
    T = titles(sorted({c for L in cand.values() for c in L})); out, odd = {}, []
    for t in G:
        n, m = t[0], t[1].split(' ')[0].split(',')[0]; hit = None
        for c in cand[n]:
            x = T.get(c)
            if x and not x[2] and (n in own or m not in KEYW or any(k in (x[0] + ' ' + x[1]).lower() for k in KEYW[m].split())): hit = x; break
        if hit: out[n] = [hit[0], hit[1], hit[3] or '']; continue
        if own.get(n) == '-': continue
        j, _, _ = get(W + urllib.parse.urlencode(dict(action='query', generator='search', gsrsearch=re.sub(r'\s*\(.*?\)', '', n) + ' ' + CTX.get(m, ''), gsrlimit=4, prop='description', format='json', formatversion=2))); P = sorted((j or {}).get('query', {}).get('pages', []), key=lambda p: p.get('index', 9)); odd.append([n, m, [[p['title'], p.get('description', '')] for p in P]]); time.sleep(0.12)
    return dict(ok=out, odd=odd)


for app in APPS:
    res = {}
    for q in rows(READS[app]):
        if len(q) != 9: print('!! parts', len(q), q[:4]); continue
        k, m, lv, t, au, y, wh, i, why = q; r = (isbn(i, t) if i else book(t, au, y)) if k == 'book' else paper(i) if k == 'paper' else page(i); r['kind'] = k
        if k == 'free' and r['ok']: r['lib'] = book(t, au, y)
        res[t] = r; bad = not r['ok'] or (k == 'paper' and (like(t, r['title']) < 0.7 or str(r['y']) != y)) or (k == 'book' and abs((r.get('y') or 0) - int(y)) > 1); print('??' if bad else 'ok', k, '|', t[:60], '|', y, '|', json.dumps({a: b for a, b in r.items() if a in ('title', 'by', 'y', 'j', 's', 'url')}, ensure_ascii=False)[:260] if bad else ''); time.sleep(0.3)
    json.dump(dict(at=time.strftime('%Y-%m-%d'), reads=res, wiki=dict(ok={}, odd=[])), open(os.path.join(OUT, f'reads-{app}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    if not os.path.exists(os.path.join(R, GLOSS[app])): print(app, 'has no glossary yet'); continue
    w = wiki(app); json.dump(dict(at=time.strftime('%Y-%m-%d'), reads=res, wiki=w), open(os.path.join(OUT, f'reads-{app}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print(app, len(res), 'reads,', len(w['ok']), 'words with an article,', len(w['odd']), 'without')
