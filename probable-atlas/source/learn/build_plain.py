#!/usr/bin/env python3
"""The plain-words layer of Probable Atlas, from the text files in plain/. One file for each page, plus common.txt for what they share.

  @ tab              the lines below belong to this tab (* for any tab)
  = heading          the heading on the page, or /pattern/. The lines after it explain it:
                       ": " a simpler heading ($1 is the first group of the pattern; the page's own heading stays beside it), a plain
                       line says what it shows, "> " how to read it, "* " why it matters. No line: left alone on purpose
  ~ title | text     one line under an alert or a row in a list, found by its title ($1 as above)
  % label | text     one line beside a value in a list or a small box
  - caption | text   one line under a small caption inside a card
  & label | text     one line under a slider or a box to fill in
  $ label | text     one line under a number tile. {n} is the number on the tile, {100+n} and the like are worked out from it,
                     {mort} is a monthly mortgage payment at that rate, {?n<0:a|b} chooses between two endings
  ! what: ...        the start box of the page: what: why: words: (glossary terms, separated by ;) and tab.<key>: one line about a tab
  ? question | tab ~ heading [~ scope]      a question people ask, and the card that answers it. "word: Term" opens the glossary

build(terms) checks everything against the glossary and returns {page: rules}. Run alone with an inventory file (made by tools/check)
it prints every heading and number tile that has no explanation yet."""
import json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plain'); KEYS = 'econ fin comm wx ag hunger wealth tech conflict pol health pulse hub learn home'.split()
BAD = re.compile('[·→←—]')


def parse(k, err):
    H, T, A, C_, K, V, S, tab, cur = [], [], [], [], [], [], {'q': [], 'tab': {}}, '*', None
    f = os.path.join(R, k + '.txt')
    if not os.path.exists(f): return dict(h=[], t=[], a=[], c=[], k=[], v=[], s=S)
    for n, l in enumerate(open(f, encoding='utf-8').read().split('\n'), 1):
        l = l.rstrip(); at = f'plain/{k}.txt:{n}'
        if not l.strip() or l[0] == '#': continue
        c, r = l[0], l[1:].strip()
        if c == '@': tab, cur = r, None; continue
        if c == '=': cur = [tab, r, '', '', '', '']; H.append(cur); chk(r, at, err); continue
        if c in '$~&-%':
            a, _, b = r.partition(' | '); a = a.strip(); b = b.strip(); chk(a, at, err)
            if not b: err.append(f'{at} has no text')
            {'$': T, '~': A, '&': C_, '-': K, '%': V}[c].append([tab, a, b]); say(b, at, err); continue
        if c == '!':
            a, _, b = r.partition(':'); a = a.strip(); b = b.strip()
            if a.startswith('tab.'): S['tab'][a[4:]] = b
            elif a == 'words': S['words'] = [x.strip() for x in b.split(';') if x.strip()]
            else: S[a] = b
            say(b, at, err, a != 'words'); continue
        if c == '?':
            q, _, w = r.partition(' | '); w = [x.strip() for x in w.split(' ~ ')]
            if not w[0]: err.append(f'{at} leads nowhere')
            S['q'].append([q.strip()] + w); continue
        if cur is None: err.append(f'{at} text before any heading'); continue
        i, tx = (3, r) if c == '>' else (4, r) if c == '*' else (5, r) if c == ':' else (2, l.strip())
        cur[i] = (cur[i] + ' ' + tx).strip(); say(tx, at, err, i != 5)
    return dict(h=H, t=T, a=A, c=C_, k=K, v=V, s=S)


def chk(p, at, err):
    if p.startswith('/') and p.endswith('/'):
        try: re.compile(p[1:-1])
        except re.error as e: err.append(f'{at} {e}')


def say(t, at, err, end=True):
    if BAD.search(t): err.append(f'{at} uses a sign the site avoids')
    if end and not re.search(r'[.!?”"}]$', t): err.append(f'{at} does not end a sentence: {t[-40:]}')
    for w in re.split(r'(?<=[.!?]) ', re.sub(r'\{.*?\}', 'n', t)):
        if len(w.split()) > 34: err.append(f'{at} long sentence ({len(w.split())} words): {w[:60]}')


def build(terms=None, strict=True):
    err, out = [], {}; C = parse('common', err)
    for k in KEYS:
        P = parse(k, err)
        if terms is not None:
            for w in P['s'].get('words', []) + [q[1][5:].strip() for q in P['s']['q'] if q[1].startswith('word:')]:
                if w not in terms: err.append(f'plain/{k}.txt: "{w}" is not in the glossary')
        P['h'] += C['h']; P['t'] += C['t']; P['a'] += C['a']; P['c'] += C['c']; P['v'] += C['v']; P['s']['tab'] = {**C['s']['tab'], **P['s']['tab']}
        for q in P['s']['q']:
            if not q[1].startswith('word:'): q[2] = slug(q[2])
        out[k] = P
    if err and strict: sys.exit('Plain words:\n  ' + '\n  '.join(err[:60]))
    return out, err


def slug(s):
    """a heading as it appears in a link: no digits, so next year's heading still matches (kit-plain.js does the same)"""
    return re.sub(r'[^a-z]+', '-', s.lower().replace('$', '').replace("'", '').replace('’', '')).strip('-')


def hit(rules, tab, text):
    t = re.sub(r'\s+', ' ', text).strip(); best = None
    for r in rules:
        if r[0] not in (tab, '*'): continue
        p = r[1]; ok = bool(re.search(p[1:-1], t)) if p.startswith('/') and p.endswith('/') and len(p) > 1 else p.lower() == t.lower()
        if ok and (best is None or (r[0] == tab and best[0] == '*')): best = r
    return best


if __name__ == '__main__':
    out, err = build(None, False); print(*err, sep='\n')
    print(sum(len([1 for h in parse(k, [])['h'] if h[2]]) for k in KEYS + ['common']), 'headings explained,', sum(len(parse(k, [])['t']) for k in KEYS + ['common']), 'numbers explained,', sum(len(parse(k, [])['s']['q']) for k in KEYS), 'questions')
    for f in sys.argv[1:]:
        inv = json.load(open(f)); one = 'econ' if 'live' in inv else None; used = {}
        for k, tabs in ({one: inv} if one else inv).items():
            P = out[k]
            for tab, L in tabs.items():
                if len(L) == 2 and isinstance(L[1], list) and (isinstance(L[0], str) or (L[0] and isinstance(L[0][0], list))): L = L[1]
                miss = []
                for e in L:
                    tag, cls, text = e[0], e[1], e[2]
                    if tag in ('H2', 'H3', 'H4'):
                        r = hit(P['h'], tab, text)
                        if r is None: miss.append(f'{tag} [{cls[:24]}] {text[:90]}')
                        else: used.setdefault(k, set()).add((r[0], r[1]))
                    elif tag == 'KPI':
                        g = [r for r in P['t'] if r[0] in (tab, '*') and (re.search(r[1][1:-1], text) if r[1].startswith('/') else text.lower().startswith(r[1].lower()))]
                        if not g: miss.append(f'KPI [{cls[:24]}] {text[:90]}')
                        else: [used.setdefault(k, set()).add((r[0], '$' + r[1])) for r in g[:1]]
                if miss: print(f'\n{k} {tab}'); print('   ' + '\n   '.join(miss))
            head = {t: [slug(e[2]) for e in (L[1] if len(L) == 2 and isinstance(L[1], list) else L) if e[0] in ('H2', 'H3')] for t, L in tabs.items()}
            for q in P['s']['q']:
                if q[1].startswith('word:') or (one and len(q) < 4) or (not one and len(q) > 3): continue
                if not any(x == q[2] or x.startswith(q[2] + '-') for x in head.get(q[1], [])): print(f'   QUESTION {k}: "{q[0]}" finds no card {q[1]} ~ {q[2]}')
        if '-u' in os.environ.get('SHOW', ''):
            for k in ({one: 1} if one else inv):
                P = parse(k, []); print(k, 'never matched:', [r[0] + ' ' + r[1] for r in P['h'] if (r[0], r[1]) not in used.get(k, set())] + [r[0] + ' $' + r[1] for r in P['t'] if (r[0], '$' + r[1]) not in used.get(k, set())])
