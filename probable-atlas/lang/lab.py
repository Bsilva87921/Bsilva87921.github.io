#!/usr/bin/env python3
"""Which open translation model writes the plain words best, and how fast it runs on a build machine. Run by .github/workflows/lang-lab.yml:
lab.py "search words" "file pattern" chat|tg. It finds the most used copy of the model, runs it with llama.cpp and prints what it wrote."""
import json, re, subprocess, sys, time, urllib.request as U
Q, PAT, KIND = sys.argv[1:4]; H = 'https://huggingface.co'


def get(u): return json.load(U.urlopen(U.Request(u, headers={'User-Agent': 'probable-atlas-build'}), timeout=60))


pick = None
for m in get(f'{H}/api/models?search={U.quote(Q)}&filter=gguf&sort=downloads&direction=-1&limit=12'):
    try: F = [f for f in get(f"{H}/api/models/{m['id']}/tree/main?recursive=1") if f['type'] == 'file' and re.search(PAT, f['path'], re.I) and 'mmproj' not in f['path'] and not re.search(r'of-0', f['path'])]
    except Exception as e: print(m['id'], e); continue
    print(m['id'], m.get('downloads'), [(f['path'], round(f['size'] / 1e9, 1)) for f in F][:4], flush=True)
    if F and not pick: pick = (m['id'], F[0]['path'], F[0]['size'])
if not pick: sys.exit('nothing found')
print('USING', pick, flush=True); t0 = time.time(); subprocess.run(['curl', '-sSL', '-o', 'model.gguf', f'{H}/{pick[0]}/resolve/main/{pick[1]}'], check=True); print('download', round(time.time() - t0), 's', flush=True)
srv = subprocess.Popen(['./llama.cpp/build/bin/llama-server', '-m', 'model.gguf', '-c', '12288', '-np', '1', '--port', '8099', '-t', '4', '--no-webui', '--jinja'] + (['--reasoning-budget', '0'] if KIND == 'chat' else []), stdout=open('srv.log', 'w'), stderr=subprocess.STDOUT)
for i in range(180):
    try: U.urlopen('http://127.0.0.1:8099/health', timeout=2); break
    except Exception: time.sleep(2)
S = ["Show me around", "How to read this", "What people ask", "Hide this", "Now", "Top seed", "The highest on record",
 "Prices are {0}% higher than a year ago. Something that cost $100 then costs about ${1} now.", "Tap a country to see its number.", "Most likely between {0} and {1} by {2}.",
 "The Fed's rate is what banks pay to borrow money overnight. When it goes up, loans and credit cards cost more.", "Stocks in store", "Each bar shows a team's chance to win. The longer the bar, the better the chance.",
 "Each card is one game: the score, the clock and each team's chance to win right now.", "What if the starting quarterback is out?", "A stronger color means a higher number.", "Good to know: one month is not a trend. Look at the last few months together.",
 "Out of 100 seasons like this one, the team makes the playoffs in about {0}.", "Share of the workforce looking for a job and not finding one", "Up {0} points since {1}"]
LANG = {'es': 'Latin American Spanish', 'pt': 'Brazilian Portuguese', 'de': 'German', 'zh': 'Simplified Chinese', 'ar': 'Modern Standard Arabic', 'hi': 'Hindi', 'ja': 'Japanese', 'fr': 'French'}


def call(msgs, **k):
    b = json.dumps(dict(messages=msgs, temperature=0.1, max_tokens=3000, **k)).encode(); r = json.load(U.urlopen(U.Request('http://127.0.0.1:8099/v1/chat/completions', b, {'Content-Type': 'application/json'}), timeout=1500)); return r['choices'][0]['message']['content'], r.get('timings', {})


for c, n in list(LANG.items())[:8]:
    t0 = time.time(); out = []; tk = 0
    try:
        if KIND == 'chat':
            sysm = f"You translate the text of a public data website into {n}. Readers are ordinary people with no background in the subject, so write simply, naturally and correctly, the way a careful native editor would, and address the reader informally but politely. Short pieces are buttons, labels or headings: translate them as such. Keep placeholders such as {{0}} exactly as they are. Keep names of teams, companies and people. The user sends a JSON array of strings; answer with a JSON array of the same length and order, holding only the translations."
            r, t = call([{'role': 'system', 'content': sysm}, {'role': 'user', 'content': json.dumps(S, ensure_ascii=False)}], response_format={'type': 'json_schema', 'json_schema': {'name': 't', 'schema': {'type': 'array', 'items': {'type': 'string'}, 'minItems': len(S), 'maxItems': len(S)}}}, chat_template_kwargs={'enable_thinking': False}); out = json.loads(r); tk = t.get('predicted_n', 0); sp = t.get('predicted_per_second', 0); pp = t.get('prompt_per_second', 0)
        else:
            sp = pp = 0
            for s in S:
                code = dict(es='es-419', pt='pt-BR', zh='zh-CN').get(c, c); r, t = call([{'role': 'user', 'content': f"You are a professional English (en) to {n} ({code}) translator. Your goal is to accurately convey the meaning and nuances of the original English text while adhering to {n} grammar, vocabulary, and cultural sensitivities. Produce only the {n} translation, without any additional explanations or commentary. Please translate the following English text into {n}:\n\n\n{s}"}]); out.append(r.strip()); tk += t.get('predicted_n', 0); sp = t.get('predicted_per_second', 0); pp = t.get('prompt_per_second', 0)
        print(f'\n== {c} {round(time.time() - t0)} s, {tk} tokens, {sp:.1f}/s out, {pp:.0f}/s in', flush=True); [print('  ', o) for o in out]
    except Exception as e: print(c, repr(e)[:400], flush=True)
srv.terminate()
