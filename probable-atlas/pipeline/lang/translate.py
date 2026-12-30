#!/usr/bin/env python3
"""Translates one part of the plan with an open model on the build machine (llama.cpp, Gemma 4 26B). Each answer is checked: the same
placeholders and marks, a sensible length, nothing left out. What fails is tried again alone, and what fails twice stays in English.

  translate.py <todo.json> <language> <out.json> [minutes]"""
import json, os, re, subprocess, sys, time, urllib.request as U
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from leak import leak
TODO, LANG, OUT = sys.argv[1:4]; MINS = float(sys.argv[4]) if len(sys.argv) > 4 else 300; HERE = os.path.dirname(os.path.abspath(__file__)); T0 = time.time(); PAR = int(os.environ.get('PAR', '4'))
NAME, STYLE = json.load(open(f'{HERE}/style.json', encoding='utf-8'))[LANG]; NOTES = [l.rstrip('\n').split('\t') for l in open(f'{HERE}/notes.tsv', encoding='utf-8') if '\t' in l]
I = json.load(open(TODO, encoding='utf-8')); done = {}; bad = {}
SYS = f"""You translate a public data website, Probable, from English into {NAME}. Its readers are ordinary people with no background in the subject. Write the way a careful native editor would for a good newspaper: simple, natural, correct, never word for word. {STYLE}
Rules:
- Items in braces such as {{n0}}, {{d1}} or {{c2}} stand for numbers (n), dates (d), months (m), weekdays (w), times (t), countries (c), quoted names (q), names of teams and people (p) and cities (g). Keep every one exactly as written, each once, in the place the {NAME} sentence needs it. Keep signs next to them such as %, $, +, − and °C.
- Tags such as <0>…</0> mark bold or linked words. Keep every tag, around the words that carry the same meaning.
- Short items are headings, buttons, labels or table columns: translate them as such, short.
- Keep names of teams, companies, products, people, institutions' short names and ticker symbols. Use the usual {NAME} abbreviation where there is one (GDP, IMF, UN).
- Do not add, explain or leave out anything. Do not end an item with a full stop if the English does not.
You get a JSON object with "about" (where the text appears), sometimes "notes" on tricky words, and "items", each under its number. Answer with a JSON object that holds the translation of each item under the same number. Every item stands alone: never join two, never move words from one to another."""


def call(items, about, temp=0.1):
    low = ' '.join(items).lower(); nt = [f'{a}: {b}' for a, b in NOTES if re.search(r'(?<![a-z])' + re.escape(a.lower()) + r'(?![a-z])', low)][:8]; u = dict(about=about, items={str(i + 1): s for i, s in enumerate(items)}); nt and u.update(notes=nt); keys = list(u['items'])
    b = dict(messages=[dict(role='system', content=SYS), dict(role='user', content=json.dumps(u, ensure_ascii=False))], temperature=temp, max_tokens=2900, cache_prompt=True, chat_template_kwargs=dict(enable_thinking=False), response_format=dict(type='json_schema', json_schema=dict(name='t', schema=dict(type='object', properties={k: dict(type='string') for k in keys}, required=keys, additionalProperties=False))))
    r = json.load(U.urlopen(U.Request('http://127.0.0.1:8099/v1/chat/completions', json.dumps(b).encode(), {'Content-Type': 'application/json'}), timeout=2400)); J = json.loads(r['choices'][0]['message']['content']); return [J.get(k, '') for k in keys], r.get('usage', {}).get('completion_tokens', 0)


MARK = re.compile(r'\{[a-z]\d+\}|</?\d+/?>'); CJK = LANG in ('zh', 'ja', 'ko')
def why(s, t):
    if not t or not t.strip(): return 'empty'
    a, b = sorted(MARK.findall(s)), sorted(MARK.findall(t))
    if a != b: return 'marks'
    for m in re.finditer(r'<(\d+)>', t):
        if t.find(f'</{m[1]}>') < m.end(): return 'tag order'
    x, y = len(MARK.sub('', s)), len(MARK.sub('', t)); lo, hi = (0.12, 1.9) if CJK else (0.35, 2.6)
    if x > 24 and not lo < y / x < hi: return 'length'
    if re.search(r'[{}]', MARK.sub('', t)): return 'braces'
    if leak(s, t): return 'part of the request'
    if LANG in ('ru', 'zh', 'ja', 'ko', 'hi', 'ar') and x > 40 and len(re.findall(r'[A-Za-z]{4,}', MARK.sub('', t))) > 0.4 * len(re.findall(r'[A-Za-z]{4,}', MARK.sub('', s))): return 'still English'
    return ''


def fix(s, t):
    t = t.strip(); t = re.sub(r'\s+', ' ', t)
    if re.search(r'[.!?]$', s) is None: t = re.sub(r'(?<=[^\s.])[.。।]$', '', t) if not re.search(r'(etc|p|U\.S|c\.p)\.$', t) else t
    return t


def batches():
    B, cur, size, about = [], [], 0, None
    for o in I:
        if cur and (o['w'] != about or len(cur) >= 24 or size + len(o['k']) > 1500): B.append((about, cur)); cur, size = [], 0
        about = o['w']; cur.append(o); size += len(o['k'])
    if cur: B.append((about, cur))
    # small groups from different places can share a request
    M = []
    for a, c in B:
        if M and len(M[-1][1]) + len(c) <= 24 and sum(len(o['k']) for o in M[-1][1]) + sum(len(o['k']) for o in c) < 1200: M[-1] = (M[-1][0] if M[-1][0] == a else f'{M[-1][0]}; {a}'[:120], M[-1][1] + c)
        else: M.append((a, c))
    return M


ST = dict(tok=0, n=0)
def work(b):
    if (time.time() - T0) / 60 > MINS: return
    about, L = b
    try: R, n = call([o['k'] for o in L], about)
    except Exception as e: print('request failed', repr(e)[:160], flush=True); return
    ST['tok'] += n; again = []
    for o, t in zip(L, R):
        t = fix(o['k'], t); q = why(o['k'], t)
        if q: again.append((o, q))
        else: done[o['i']] = t
    for o, q in again[:12]:
        for temp in (0.0, 0.5):
            try: r, n = call([o['k']], about, temp)
            except Exception: continue
            ST['tok'] += n; t = fix(o['k'], r[0]); q = why(o['k'], t)
            if not q: done[o['i']] = t; break
        else: bad[o['i']] = q
    ST['n'] += 1
    if ST['n'] % 12 == 0: print(f"{len(done)}/{len(I)} done, {len(bad)} left in English, {ST['tok'] / (time.time() - T1):.1f} words a second, {(time.time() - T0) / 60:.0f} min", flush=True); json.dump(done, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False)


srv = subprocess.Popen(['./llama.cpp/build/bin/llama-server', '-m', 'model.gguf', '-c', str(4608 * PAR), '-np', str(PAR), '--port', '8099', '-t', '4', '--no-webui', '--jinja', '--reasoning-budget', '0'], stdout=open('srv.log', 'w'), stderr=subprocess.STDOUT)
for _ in range(300):
    try: U.urlopen('http://127.0.0.1:8099/health', timeout=2); break
    except Exception: time.sleep(2)
T1 = time.time(); B = batches(); print(len(I), 'sentences in', len(B), 'requests,', NAME, flush=True)
with ThreadPoolExecutor(PAR) as ex: list(ex.map(work, B))
json.dump(done, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False); srv.terminate()
print(f"finished: {len(done)} of {len(I)}, {ST['tok']} tokens at {ST['tok'] / max(1, time.time() - T1):.1f} a second, {(time.time() - T0) / 60:.0f} min"); K = {o['i']: o['k'] for o in I}
for i, t in list(done.items())[:: max(1, len(done) // 25)]: print('  ', K[i][:110], '=>', t[:130])
for i, q in list(bad.items())[:15]: print('  left:', q, K[i][:110])
