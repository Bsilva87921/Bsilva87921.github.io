#!/usr/bin/env python3
"""Does each translation say what its English sentence says? An open model that puts sentences of all languages on one map (LaBSE) measures
how close the two are, and whether the translation is closer to some other sentence of the site. What fails leaves the packs, so that the
next step translates it again; what fails twice stays in English. What passed is not checked again until it changes.

  check.py <all.json> <folder all/ of one app in lang-data> [language ...]"""
import hashlib, json, os, re, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from leak import PLACES, first, leak, spare
ALL, DIR = sys.argv[1:3]; T0 = time.time(); E = {o['i']: o['k'] for o in json.load(open(ALL, encoding='utf-8'))}; ids = list(E); at = {i: n for n, i in enumerate(ids)}
LANGS = sys.argv[3:] or sorted(f[:-5] for f in os.listdir(DIR) if re.fullmatch(r'[a-z]{2}\.json', f)); STATE = os.path.join(DIR, '_checked.json'); st = json.load(open(STATE)) if os.path.exists(STATE) else {}
if st.pop('_v', 0) != 2: [s.update(f={}) for s in st.values()]   # what failed when the answers were still plain lists does not count
MARK = re.compile(r'\{[a-z]\d+\}|</?\d+/?>'); clean = lambda s: re.sub(r'\s+', ' ', MARK.sub(' ', s)).strip(' ,.;:%$') or s; sha = lambda s: hashlib.md5(s.encode()).hexdigest()[:4]
from sentence_transformers import SentenceTransformer
M = SentenceTransformer('sentence-transformers/LaBSE'); M.max_seq_length = 128; enc = lambda L: M.encode(L, batch_size=64, normalize_embeddings=True, show_progress_bar=False).astype('float32')
X = enc([clean(E[i]) for i in ids]); print(len(ids), 'English sentences', round(time.time() - T0), 's', flush=True); total = 0; W = enc(PLACES)
for l in LANGS:
    f = os.path.join(DIR, l + '.json'); T = json.load(open(f, encoding='utf-8')); s = st.setdefault(l, {'ok': {}, 'f': {}}); lk = [i for i in T if i in at and leak(E[i], T[i])]; pre = [i for i in T if i in at and i not in lk and spare(E[i], T[i]) > 0 and first(T[i])]
    if pre: near = (enc([first(T[i]) for i in pre]) @ W.T).max(1); lk += [i for i, q in zip(pre, near) if q > 0.8]
    gone = [(i, T[i]) for i in lk[::max(1, len(lk) // 3)]]
    for i in lk: T.pop(i); s['ok'].pop(i, None)   # with a part of the request in it
    if lk: print(l, len(lk), 'had a part of the request in them, such as', [show_[1][:70] for show_ in gone[:3]], flush=True); total += len(lk); json.dump(T, open(f, 'w', encoding='utf-8'), ensure_ascii=False)
    todo = [i for i in T if i in at and s['ok'].get(i) != sha(T[i])]
    if not todo: print(l, 'nothing new'); continue
    was = {i: T[i] for i in todo}; Y = enc([clean(T[i]) for i in todo]); P = np.array([at[i] for i in todo]); own = np.einsum('ij,ij->i', Y, X[P]); best = np.zeros(len(todo), 'float32'); who = np.zeros(len(todo), int)
    for a in range(0, len(todo), 800):
        q = P[a:a + 800]; S = Y[a:a + 800] @ X.T; S[X[q] @ X.T > 0.86] = -1; who[a:a + 800] = S.argmax(1); best[a:a + 800] = S.max(1)
    gap = best - own; same = np.array([clean(T[i]).lower() == clean(E[i]).lower() for i in todo]); bad = ~same & ((own < 0.42) | (gap > 0.12) | ((gap > 0.05) & (own < 0.72)) | ((own < 0.62) & (np.array([spare(E[i], T[i]) for i in todo]) > 1))); n = 0
    for k, i in enumerate(todo):
        if not bad[k] or (s['f'].get(i, 0) and own[k] > 0.32 and gap[k] < 0.2): s['ok'][i] = sha(T[i]); s['f'].pop(i, None); continue
        s['f'][i] = s['f'].get(i, 0) + 1; T.pop(i) if s['f'][i] < 2 else T.__setitem__(i, E[i]); n += 1
    json.dump(T, open(f, 'w', encoding='utf-8'), ensure_ascii=False); total += n
    print(f"{l}: {len(todo)} checked, {n} taken out ({n / len(todo) * 100:.1f}%), closeness: middle {np.median(own):.2f}, lowest tenth {np.quantile(own, .1):.2f}; {time.time() - T0:.0f} s", flush=True)
    O = np.argsort(own + (~bad) * 9); show = [O[int(x)] for x in np.linspace(0, max(0, n - 1), 7)] if n else []; edge = np.argsort(np.where(bad, 9, own))[:5]
    for k in show: print(f"   out  {own[k]:.2f} {best[k]:.2f}  {E[todo[k]][:80]!r} => {was[todo[k]][:80]!r}, closer to {E[ids[who[k]]][:70]!r}")
    for k in edge: print(f"   kept {own[k]:.2f} {best[k]:.2f}  {E[todo[k]][:80]!r} => {was[todo[k]][:90]!r}")
st['_v'] = 2; json.dump(st, open(STATE, 'w'), separators=(',', ':')); print('taken out', total, 'in', round(time.time() - T0), 's')
