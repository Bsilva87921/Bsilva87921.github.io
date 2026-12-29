#!/usr/bin/env python3
"""Measures the clips from lab.py: naturalness (UTMOS, trained on people's ratings from 1 to 5), errors a speech recognizer makes on them,
median pitch, loudness and pace. Writes clips/scores.json."""
import glob, json, re, unicodedata
import librosa, numpy as np, torch
from faster_whisper import WhisperModel
A = {}
for f in glob.glob('clips/*.json'):
    if f.endswith('scores.json'): continue
    for r in json.load(open(f)): A[r['name']] = r
mos = torch.hub.load('tarepan/SpeechMOS:v1.2.0', 'utmos22_strong', trust_repo=True); W = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4)


def norm(s, l):
    s = unicodedata.normalize('NFKC', s.lower()); s = re.sub(r'[^\w\s]', ' ', s) if l != 'hi' else re.sub(r'[।,.!?]', ' ', s); return list(re.sub(r'\s+', '', s)) if l in ('zh', 'ja', 'ko', 'hi', 'ar') else s.split()


def dist(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (x != y)))
        p = q
    return p[-1]


for n, r in sorted(A.items()):
    y, sr = librosa.load(f'clips/{n}.wav', sr=16000); r['mos'] = round(float(mos(torch.from_numpy(y)[None], 16000)), 2)
    seg, _ = W.transcribe(y, language=r['lang'], beam_size=2); h = ' '.join(s.text for s in seg).strip(); a, b = norm(r['text'], r['lang']), norm(h, r['lang']); r['err'] = round(dist(a, b) / max(1, len(a)), 3); r['heard'] = h
    f0, v, _ = librosa.pyin(y, fmin=60, fmax=330, sr=16000, frame_length=1024); r['pitch'] = int(np.nanmedian(f0)) if np.isfinite(f0).any() else 0; r['pmove'] = round(float(np.nanstd(12 * np.log2(f0 / np.nanmedian(f0)))), 1); r['peak'] = round(float(np.abs(y).max()), 2); r['wpm'] = round(len(r['text'].split()) / (len(y) / 16000) * 60)
    print(f"{n:22s} mos {r['mos']:.2f}  errors {r['err']:.3f}  pitch {r['pitch']:3d} moves {r['pmove']:.1f}  words/min {r['wpm']:3d}  {r['secs']:5.1f}s  x{r['rtf']}", flush=True)
json.dump(list(A.values()), open('clips/scores.json', 'w'), ensure_ascii=False, indent=0)
