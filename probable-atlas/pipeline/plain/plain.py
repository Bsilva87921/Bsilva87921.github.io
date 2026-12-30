#!/usr/bin/env python3
"""The news in plain words. For every new story, and every new clip, an open model on GitHub's own machine (llama.cpp, Gemma 4 26B) writes what
happened and why it matters, in one or two short sentences each, from the headline and the summary that the publisher puts in its public feed
(for articles we may republish, also from their opening). The publisher's own text is never replaced: it stays next to the explanation, with
the link.

What the model writes is checked before anybody sees it:
  - every number and every name in "what happened" has to be in the story
  - "why it matters" holds no numbers, no new names and no forecast
  - a claim stays a claim: when the story says that somebody alleges something, so does the explanation
  - short sentences, no opinion, no long stretch of the publisher's own words
  - a second, independent model (natural language inference) finds nothing in it that the story contradicts
What fails is written once more, and what fails twice is left out. Stories about sexual crimes, suicide or harm to children are never sent.

  plain.py <news folder> <folder with what is already written> <out folder> [minutes]
     TRIAL=12 in the environment writes 12 stories, prints them and saves nothing"""
import glob, json, os, re, subprocess, sys, time, urllib.request as U
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
NEWS, OLD, OUT = sys.argv[1:4]; MINS = float(sys.argv[4]) if len(sys.argv) > 4 else 50; T0 = time.time(); PAR = int(os.environ.get('PAR', '4')); TRIAL = int(os.environ.get('TRIAL') or 0); VER = 1
NOW = datetime.now(timezone.utc); J = lambda f, d: json.load(open(f, encoding='utf-8')) if os.path.exists(f) else d
squeeze = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', str(s or ''))).strip()

SYS = """You explain the news to people who know nothing about the subject, the way a kind teacher talks to a neighbor. You get one story: its headline, its publisher and a short summary. You answer with a JSON object that has two texts:
"what": what happened, in one or two short sentences.
"why": why it matters to ordinary people, or how this kind of thing works, in one or two short sentences.

How to write
- Everyday words. A twelve-year-old has to understand it. When the story uses a hard word or a short name such as Fed, GDP or IPO, say what it is in a few plain words instead.
- Sentences of at most 18 words. Whole sentences, calm and friendly. No exclamation marks, no questions, no dashes, no semicolons.
- Use your own words. Never repeat more than five words in a row from the story, except for names.

What to be careful about
- "what" uses only facts from the story. Never add a number, a name, a date, a place, a job title, a cause or a result that is not there. Never guess how it ended.
- If the story says that somebody claims, accuses, expects or reports something, say it that way too: who says it. An accusation is not a fact.
- "why" is general and always true: what this kind of thing can change for people, or how it works. No names of people, no numbers, no forecast, no advice, no opinion, and no word on who is right.
- Never take a side in politics, war, religion or sport. Use neutral words for every side.
- Never mention the headline, the summary, the article or the publisher.
- If the story is too thin or too unclear to explain honestly, answer with two empty texts.

Examples
Story: {"headline":"Fed holds rates steady as inflation cools","publisher":"Reuters","summary":"The Federal Reserve left its benchmark rate unchanged on Wednesday, citing easing price pressures."}
Answer: {"what":"America's central bank did not change its main interest rate. It says that prices are rising more slowly now.","why":"That rate decides how much it costs to borrow money. It ends up in car loans, credit cards and savings accounts."}
Story: {"headline":"Senator hid gifts from donor, watchdog alleges","publisher":"Associated Press","summary":"An ethics watchdog said the lawmaker failed to disclose travel paid for by a donor. The senator denies wrongdoing."}
Answer: {"what":"A group that watches over politicians says a senator kept quiet about trips that a donor paid for. The senator says that nothing was wrong.","why":"Politicians have to report such gifts, so that voters can see who might have influence on them."}
Story: {"headline":"Star striker ruled out for three weeks","publisher":"BBC Sport","summary":"The forward limped off with a hamstring problem in the draw on Saturday."}
Answer: {"what":"One of the team's best goal scorers hurt the back of his leg on Saturday. He can't play for three weeks.","why":"A team without its main scorer often finds it harder to win, and somebody else gets a chance to play."}
Story: {"headline":"LIVE: markets wrap","publisher":"CNBC","summary":""}
Answer: {"what":"","why":""}"""
CLIP = '\nThis one is a video clip, not an article. "what" says what the clip shows or is about. Do not give away the result of a game.'

# ---------- which stories ----------
SAD = re.compile(r"\b(rape[ds]?|rapist|sexual(ly)? (assault|abus|exploit|violen)\w*|sex (abuse|crime|traffick|offen)\w*|molest\w*|grooming|child porn\w*|suicid\w*|kills? (him|her)self|self[- ]harm|child abuse|abused? child\w*|incest|paedophil\w*|pedophil\w*)\b", re.I)
THIN = re.compile(r'\b(live updates?|live blog|as it happened|live:|crossword|quiz of|horoscope|photos of the day|podcast|newsletter|watch live|how to watch|tv channel|odds|picks and parlays|betting|promo code|bonus bets)\b|[–-] live$', re.I)
def age(d):
    try: return (NOW - datetime.fromisoformat(d.replace('Z', '+00:00'))).total_seconds() / 3600
    except Exception: return 1e4


def stories(app):
    """every story of an app that may be explained, the most visible first"""
    L, seen = [], set(); F = ['news-sports.json'] if app == 'sports' else ['news-suite.json', 'news-atlas.json'] + sorted(os.path.basename(f) for f in glob.glob(f'{NEWS}/news-m-*.json')); full = {}
    for f in F:
        n = {}
        for it in J(f'{NEWS}/{f}', {}).get('items', []):
            i, t, x = it.get('id'), squeeze(it.get('t')), squeeze(it.get('x'))
            if not i or i in seen or age(it.get('d', '')) > (24 * 9 if f == 'news-suite.json' else 24 * 4) or SAD.search(t + ' ' + x) or THIN.search(t) or len(t.split()) < 4 or (len(x) < 40 and len(t.split()) < 8): continue
            g = it.get('lg') or it.get('mod') or f; n[g] = n.get(g, 0) + 1; seen.add(i); open_ = bool(it.get('fx')); body = ''
            if open_:
                k = it.get('ff') or ('sports' if app == 'sports' else f[7:-5] if f.startswith('news-m-') else it.get('mod') if f == 'news-suite.json' else 'atlas')
                if k not in full: full[k] = J(f'{NEWS}/news-full-{k}.json', {}).get('a', {})
                b = (full[k].get(i) or {}).get('b') or []; flat = lambda p: p if isinstance(p, str) else str(p[1]) if isinstance(p, list) and len(p) > 1 and isinstance(p[1], str) else ''
                for q in b[:6]:
                    body += ' ' + (q if isinstance(q, str) else ''.join(flat(p) for p in q[1:]) if isinstance(q, list) and q and q[0] == 'p' else '')
                    if len(body) > 700: break
            L.append(dict(i=i, t=t, s=it.get('s') or '', x=x[:420], b=squeeze(body)[:760], o=open_, k='news', r=(n[g] - 1) // 6 + (0 if f == 'news-suite.json' else 1), a=age(it.get('d', ''))))
    V = J(f"{NEWS}/{'videos-sports.json' if app == 'sports' else 'videos.json'}", {}); D = J(f"{NEWS}/{'videos-sports-text.json' if app == 'sports' else 'videos-text.json'}", {}); CH = V.get('ch', {}); n = {}
    for g, m in ([('home', V.get('home') or {})] + list((V.get('m') or {}).items())):
        for q in ('v', 's'):
            for c in (m.get(q) or [])[:26]:
                i = 'y:' + c[0]; t, x = squeeze(c[1]), squeeze(D.get(c[0]))
                if i in seen or SAD.search(t + ' ' + x) or len(t.split()) < 4 or (len(x) < 40 and len(t.split()) < 7): continue
                seen.add(i); n[g + q] = n.get(g + q, 0) + 1; L.append(dict(i=i, t=t, s=(CH.get(c[2]) or [c[2]])[0], x=x[:420], b='', o=False, k='clip', r=(n[g + q] - 1) // 5 + (1 if g == 'home' else 2), a=age(c[3])))
    return sorted(L, key=lambda o: (o['r'], o['a']))


# ---------- the checks ----------
SHORT = {'fed': 'federal reserve', 'ecb': 'european central bank', 'boe': 'bank of england', 'boj': 'bank of japan', 'un': 'united nations', 'who': 'world health organization', 'eu': 'european union', 'imf': 'international monetary fund', 'cdc': 'centers for disease control and prevention', 'fda': 'food and drug administration', 'epa': 'environmental protection agency', 'doj': 'justice department department of justice', 'gop': 'republican republicans party', 'us': 'united states america american americans', 'u.s.': 'united states america american americans', 'uk': 'britain british united kingdom', 'nato': 'north atlantic treaty organization', 'ai': 'artificial intelligence', 'opec': 'organization of the petroleum exporting countries', 'dems': 'democrats democratic', 'scotus': 'supreme court', 'irs': 'internal revenue service', 'sec': 'securities and exchange commission', 'nfl': 'national football league', 'nba': 'national basketball association', 'nhl': 'national hockey league', 'mlb': 'major league baseball', 'pentagon': 'defense department', 'white house': 'president', 'kremlin': 'russia russian', 'beijing': 'china chinese', 'moscow': 'russia russian', 'washington': 'united states america american', 'tehran': 'iran iranian', 'wall street': 'american united states america'}
FREE = set("""i i'm it's america america's american americans european europe africa african asia asian english british christmas easter god earth internet monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december congress senate house supreme court united states president""".split())
WORDNUM = dict(zip('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety'.split(), [str(n) for n in list(range(20)) + list(range(20, 100, 10))])); ORD = dict(first='1', second='2', third='3', fourth='4', fifth='5', sixth='6', seventh='7', eighth='8', ninth='9', tenth='10', half='50', quarter='25', dozen='12', dozens='12', twice='2', double='2', doubled='2', triple='3', once='1', both='2', couple='2')
OPINION = re.compile(r"\b(unfortunately|sadly|luckily|thankfully|hopefully|shocking|outrageous|disgraceful|brilliant|amazing|incredible|terrible|horrible|shameful|heroic|evil|corrupt regime|radical|extremist views|obviously|of course|clearly|should|must|ought|we need to|crucial|vital|landmark|game[- ]changer|the (article|story|headline|summary|report shows))\b", re.I)
CLAIM = re.compile(r"\b(alleg\w*|accus\w*|suspect\w*|charged|claim\w*|reportedly|sources|lawsuit|sue[sd]?|suing|den(y|ies|ied)|plead\w*|indict\w*)\b", re.I); HEDGE = re.compile(r"\b(say|says|said|saying|accus\w*|alleg\w*|claim\w*|suspect\w*|charg\w*|report\w*|lawsuit|sue[sd]?|suing|court|judge|prosecutors?|police|den(y|ies|ied)|according|believe\w*|asks?|trial)\b", re.I)
AHEAD = re.compile(r"\b(will|won't|is going to|are going to|is likely|are likely|is expected|are expected)\b", re.I)
norm = lambda s: s.lower().replace('’', "'").replace('“', '"').replace('”', '"')
toks = lambda s: re.findall(r"[a-z0-9]+(?:'[a-z]+)?", norm(s))


def digits(s): return [re.sub(r'[,\s]', '', m).rstrip('.') for m in re.findall(r'\d[\d,]*(?:\.\d+)?', s)]


def why_not(o, a, b):
    """what is wrong with an explanation: '' when nothing is"""
    src = ' '.join((o['t'], o['x'], o['b'])); low = norm(src); W = set(toks(src)); st = {re.sub(r"'s$|s$|es$", '', w) for w in W}
    for k, v in SHORT.items():
        if re.search(r'(?<![a-z])' + re.escape(k) + r'(?![a-z])', low): W |= set(v.split())
    if not a: return 'empty'
    for name, s, top in (('what', a, 340), ('why', b, 300)):
        if len(s) > top: return f'{name} too long'
        if re.search(r'[;—–!?{}\[\]<>*#]|\.\.\.|https?:', s): return f'{name} signs'
        for q in re.split(r'(?<=[.])\s+', s):
            if len(q.split()) > 26: return f'{name} long sentence'
        if s and s[-1] != '.': return f'{name} unfinished'
        if OPINION.search(s): return f'{name} opinion: {OPINION.search(s)[0]}'
    N = set(digits(src)) | {WORDNUM[w] for w in W if w in WORDNUM} | {ORD[w] for w in W if w in ORD}; N |= {n.split('.')[0] for n in N}
    for n in digits(a):
        if n not in N and not any(re.sub(r'\D', '', m) == re.sub(r'\D', '', n) for m in N): return f'new number {n}'
    for w in toks(a):
        n = WORDNUM.get(w);
        if n and w not in ('one', 'zero') and n not in N and w not in W: return f'new number {w}'
    if digits(b): return 'number in why'
    for name, s in (('what', a), ('why', b)):
        for q in re.split(r'(?<=[.])\s+', s):
            for m in list(re.finditer(r"[A-Z][\w'’.-]*", q)):
                w = norm(m[0]).rstrip(".'"); w0 = re.sub(r"'s$", '', w)
                if m.start() == 0 and (w0 in COMMON or len(w0) < 3): continue
                if w0 in FREE or w0 in W or w in W or re.sub(r's$|es$', '', w0) in st or all(p in W or p in FREE for p in re.split(r'[-.]', w0) if p): continue
                if m.start() == 0 and w0 not in NAMES: continue
                return f'new name in {name}: {m[0]}'
    if AHEAD.search(b): return 'forecast in why'
    if CLAIM.search(o['t'] + ' ' + o['x']) and not HEDGE.search(a): return 'claim told as a fact'
    A, S = toks(a), toks(o['t']) + ['|'] + toks(o['x'])
    if not o['o']:
        run = 8; G = {tuple(S[i:i + run]) for i in range(len(S) - run + 1)}
        if any(tuple(A[i:i + run]) in G for i in range(len(A) - run + 1)): return 'too close to the text'
    if len(A) > 6 and len(set(A) & {w for w in toks(o['t'])}) / len(set(A)) > 0.86: return 'only repeats the headline'
    return ''
COMMON = set("""a an the this that these those it its they he she we you his her their our in on at for from with without after before during since until when while if as by to of and but or so because though although some many most more few several people researchers scientists doctors officials police prosecutors lawmakers leaders companies investors workers parents children students farmers women men voters judges teams players fans two three four five six seven eight nine ten one new old big small stock stocks prices banks oil gas food water money now today last next early late officers soldiers government governments countries experts critics supporters both each every other another there here such what who how even also only then instead""".split()); NAMES = set()


# ---------- the model ----------
def schema(): return dict(type='json_schema', json_schema=dict(name='plain', strict=True, schema=dict(type='object', properties=dict(what=dict(type='string'), why=dict(type='string')), required=['what', 'why'], additionalProperties=False)))
ST = dict(tok=0, sec=0.0)
def ask(o, note='', temp=0.2):
    u = dict(headline=o['t'], publisher=o['s'], summary=o['x'])
    if o['b']: u['opening'] = o['b']
    m = 'Story: ' + json.dumps(u, ensure_ascii=False) + (CLIP if o['k'] == 'clip' else '') + (f'\nA first try was not good enough: {note}. Stay closer to the story, and keep it simple.' if note else '')
    b = dict(messages=[dict(role='system', content=SYS), dict(role='user', content=m)], temperature=temp, max_tokens=260, cache_prompt=True, chat_template_kwargs=dict(enable_thinking=False), response_format=schema()); t = time.time()
    r = json.load(U.urlopen(U.Request('http://127.0.0.1:8098/v1/chat/completions', json.dumps(b).encode(), {'Content-Type': 'application/json'}), timeout=900)); ST['tok'] += r.get('usage', {}).get('completion_tokens', 0); ST['sec'] += time.time() - t
    j = json.loads(r['choices'][0]['message']['content']); f = lambda s: squeeze(s).replace('—', ', ').replace(' – ', ', ').replace('…', '.').replace(' ,', ','); return f(j.get('what')), f(j.get('why'))


def one(o):
    if (time.time() - T0) / 60 > MINS: return None
    note = ''
    for k in range(2):
        try: a, b = ask(o, note, 0.2 if not k else 0.5)
        except Exception as e: print('request failed', repr(e)[:140], flush=True); return None
        if not a: return [o, '', '', 'nothing to explain']
        q = why_not(o, a, b)
        if q in ('forecast in why', 'number in why') or q.startswith(('why ', 'new name in why')):   # "what happened" is good: keep it, and leave the rest out if it fails again
            if k: return [o, a, '', '']
        if not q: return [o, a, b, '']
        note = q; first = (a, b)
    return [o, *first, note]


def judge(R):
    """a second model reads the story and the explanation, and says whether they contradict each other"""
    import torch; from transformers import AutoModelForSequenceClassification as M, AutoTokenizer as T
    n = 'cross-encoder/nli-deberta-v3-base'; tk, md = T.from_pretrained(n), M.from_pretrained(n).eval(); lab = {v.lower(): k for k, v in md.config.id2label.items()}; P = []
    for r in R:
        for s in re.split(r'(?<=[.])\s+', r[1]): P.append((r, f"{r[0]['t']}. {r[0]['x']} {r[0]['b']}"[:1600], s))
    for i in range(0, len(P), 16):
        B = P[i:i + 16]
        with torch.no_grad(): p = md(**tk([b[1] for b in B], [b[2] for b in B], padding=True, truncation='only_first', max_length=420, return_tensors='pt')).logits.softmax(-1)
        for b, q in zip(B, p): b[0][0].setdefault('nli', []).append((round(float(q[lab['entailment']]), 2), round(float(q[lab['contradiction']]), 2)))


def main():
    os.makedirs(OUT, exist_ok=True); APPS = ('atlas', 'sports'); have, todo = {}, []
    for app in APPS:
        have[app] = J(f'{OLD}/plain-{app}.json', dict(p={}, no={}, seen={})); h = have[app]; h.setdefault('no', {}); h.setdefault('seen', {}); L = stories(app); day = int(time.time() // 86400)
        for o in L: h['seen'][o['i']] = day
        new = [o for o in L if o['i'] not in h['p'] and h['no'].get(o['i'], 0) < 2]; print(app, len(L), 'stories and clips,', len(L) - len(new), 'done,', len(new), 'to write', flush=True); [o.update(app=app) for o in new]; todo.append(new)
    todo = sorted((o for L in todo for o in L), key=lambda o: (o['r'], o['a']))
    if TRIAL: todo = [o for o in todo if o['k'] == 'news'][:TRIAL * 3:3] + [o for o in todo if o['k'] == 'clip'][:TRIAL // 3]
    NAMES.update(w for o in todo for w in re.findall(r"(?<=[a-z,] )[A-Z][a-z]{2,}", o['x'] + ' ' + o['b'])); NAMES.difference_update(w for w in list(NAMES) if w.lower() in COMMON); low = {w.lower() for w in NAMES}; NAMES.clear(); NAMES.update(low)
    R = []
    if todo:
        srv = subprocess.Popen([os.environ.get('LLAMA', 'llama.cpp/build/bin/llama-server'), '-m', os.environ.get('GGUF', 'model.gguf'), '--port', '8098', '-c', str(3072 * PAR), '-np', str(PAR), '-t', str(os.cpu_count()), '--jinja', '--no-webui', '-b', '1024', '-ub', '512'], stdout=open('srv.log', 'w'), stderr=subprocess.STDOUT)
        try:
            for _ in range(240):
                try: U.urlopen('http://127.0.0.1:8098/health', timeout=3).read(); break
                except Exception: time.sleep(2)
            print(f'the model is ready after {(time.time() - T0) / 60:.1f} min', flush=True); n = 0
            with ThreadPoolExecutor(PAR) as ex:
                for r in ex.map(one, todo):
                    if r is None: continue
                    R.append(r); n += 1
                    if n % 20 == 0: print(f'{n} of {len(todo)}, {sum(1 for x in R if x[1] and not x[3])} good, {(time.time() - T0) / 60:.0f} min', flush=True)
        finally: srv.terminate(); srv.wait()
    good = [r for r in R if r[1] and not r[3]]
    try: judge(good if not TRIAL else [r for r in R if r[1]])
    except Exception as e: print('the second model did not run, so nothing new is published:', repr(e)[:200]); good = []
    n_bad = 0
    for r in good:
        if max((c for _, c in r[0].get('nli', [(0, 1)])), default=1) > 0.5: r[3] = 'the story says something else'; n_bad += 1
    if TRIAL:
        for o, a, b, q in R: print(f"\n[{o['app']} {o['k']}] {o['s']}: {o['t']}\n   {o['x'][:260]}\n   WHAT  {a}\n   WHY   {b}\n   {'NOT USED: ' + q if q else 'ok'}  {o.get('nli', '')}")
    print(f"\nwrote {len(R)}, {sum(1 for r in R if r[1] and not r[3])} good, {n_bad} stopped by the second model, {ST['tok']} words of output at {ST['tok'] / max(1, ST['sec']) * PAR:.1f} a second, {(time.time() - T0) / 60:.0f} min"); why = {}
    for r in R:
        if r[3]: k = r[3].split(':')[0]; k = re.sub(r'new number .*', 'new number', k); why[k] = why.get(k, 0) + 1
    print('left out:', why)
    if TRIAL: return
    day = int(time.time() // 86400)
    for r in R:
        h = have[r[0]['app']]
        if r[1] and not r[3]: h['p'][r[0]['i']] = [r[1], r[2]]
        else: h['no'][r[0]['i']] = h['no'].get(r[0]['i'], 0) + (2 if r[3] == 'nothing to explain' else 1)
    for app in APPS:
        h = have[app]
        for k in [k for k, d in h['seen'].items() if d < day - 3]: h['seen'].pop(k); h['p'].pop(k, None); h['no'].pop(k, None)
        for k in [k for k in h['p'] if k not in h['seen']]: h['p'].pop(k)
        h['at'] = NOW.isoformat(timespec='minutes'); json.dump(h, open(f'{OUT}/plain-{app}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print(app, len(h['p']), 'explained in all')


if __name__ == '__main__': main()
