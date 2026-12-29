#!/usr/bin/env python3
"""Reads one part of the plan aloud with the narrator's voice and saves a small sound file for each line. The voice was designed from a
description with an open model (Qwen3-TTS, Apache 2.0) and is not a real person's. Hindi and Arabic use two other open models. Every clip is
written down again by a speech recognizer, and read once more if the words do not match.

  speak.py <say.json> <language> <out folder> [minutes]"""
import json, os, re, subprocess, sys, time, unicodedata
import numpy as np, soundfile as sf
SAY, LG, OUT = sys.argv[1:4]; MINS = float(sys.argv[4]) if len(sys.argv) > 4 else 300; T0 = time.time(); BS = int(os.environ.get('BATCH', '8')); REF = os.environ.get('NARRATOR', 'narrator'); os.makedirs(OUT, exist_ok=True)
L = json.load(open(SAY, encoding='utf-8')); NAME = dict(en='English', es='Spanish', pt='Portuguese', fr='French', de='German', it='Italian', ru='Russian', zh='Chinese', ja='Japanese', ko='Korean')
REF_TEXT = "Let me show you something simple. Every price you pay, from a loaf of bread to a month of rent, tells a small part of a bigger story. Put those prices side by side, and you can see where things are going, and why it matters to you."
from words import speech
for o in L: o['s'] = speech(o['t'], LG)
L = [o for o in L if o['s']]; print(len(L), 'lines,', NAME.get(LG, LG), '| for example:', [o['s'][:150] for o in L[:3]], flush=True)

if LG in NAME:
    import torch; from qwen_tts import Qwen3TTSModel
    torch.set_num_threads(os.cpu_count()); M = Qwen3TTSModel.from_pretrained('Qwen/Qwen3-TTS-12Hz-0.6B-Base', device_map='cpu', dtype=torch.float32); P = M.create_voice_clone_prompt(ref_audio=f'{REF}.wav', ref_text=REF_TEXT)
    def read(T, seed=0):
        torch.manual_seed(7 + seed); w, sr = M.generate_voice_clone(text=T, language=[NAME[LG]] * len(T), voice_clone_prompt=P * len(T) if len(P) == 1 else P, temperature=0.75 if seed == 0 else 0.9, max_new_tokens=int(max(map(len, T)) * (3.2 if LG in ('zh', 'ja', 'ko') else 1.25) + 40)); return w, sr
elif LG == 'hi':
    from kokoro import KPipeline; K = KPipeline(lang_code='h'); BS = 1
    def read(T, seed=0): return [np.concatenate([np.asarray(a) for _, _, a in K(x, voice='hm_omega', speed=0.95)]) for x in T], 24000
else:
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS; C = ChatterboxMultilingualTTS.from_pretrained(device='cpu'); BS = 1
    def read(T, seed=0): return [C.generate(x, language_id=LG, audio_prompt_path=f'{REF}.wav', cfg_weight=0.35, exaggeration=0.45).squeeze().numpy() for x in T], C.sr

from faster_whisper import WhisperModel
W = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=4); D = {}; F = 0


def norm(s): return re.sub(r'[\W_]+', '', re.sub(r'\d+', '', unicodedata.normalize('NFKC', s.lower())))
def far(a, b):
    a, b = norm(a), norm(b)
    if not a: return 0
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (x != y)))
        p = q
    return p[-1] / len(a)


def heard(w, sr):
    import librosa
    s = ' '.join(s.text for s in W.transcribe(librosa.resample(np.asarray(w, dtype='float32'), orig_sr=sr, target_sr=16000), language=LG, beam_size=1, vad_filter=False)[0])
    return speech(re.sub(r'\d[\d,]*(?:\.\d+)?', lambda m: '⟦' + m[0].replace(',', '' if LG in ('en', 'zh', 'ja', 'ko') else '.') + '⟧', s), LG)   # numbers it wrote in figures, back in words


def keep(o, w, sr):
    w = np.asarray(w, dtype='float32').squeeze(); a = np.abs(w); on = np.where(a > 0.012 * max(1e-6, a.max()) + 0.002)[0]
    if len(on): w = w[max(0, on[0] - int(0.06 * sr)): on[-1] + int(0.18 * sr)]
    f = f'{OUT}/{o["i"]}'; sf.write(f + '.wav', w, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f + '.wav', '-af', 'highpass=f=60,loudnorm=I=-17:TP=-1.5:LRA=9', '-ar', '24000', '-ac', '1', '-c:a', 'aac', '-b:a', '32k', '-movflags', '+faststart', f + '.m4a'], check=True); os.remove(f + '.wav'); D[o['i']] = round(len(w) / sr, 2)


lim = 0.5 if LG in ('zh', 'ja', 'ko', 'hi', 'ar') else 0.22; L.sort(key=lambda o: (o['r'], len(o['s']))); T1 = time.time(); bad = []
# A long line needs a lot of memory, so lines are read together only while they are short. If a group still brings this process down, the
# next try (the workflow starts it again) reads that group one by one, and leaves out a line that brings it down on its own.
STATE, PART = f'{OUT}/_state.json', f'{OUT}/_part.json'
try: D.update(json.load(open(PART)))
except Exception: pass
try: Z = json.load(open(STATE))
except Exception: Z = dict(now=[], solo=[], skip=[])
if Z['now']: Z['skip' if len(Z['now']) == 1 else 'solo'] += Z['now']; print('this group brought the last try down:', Z['now'], flush=True); Z['now'] = []
seen = set(D) | set(Z['skip']) | set(Z.get('bad', [])); L = [o for o in L if o['i'] not in seen]; WIDE = 3 if LG in ('zh', 'ja', 'ko') else 1; groups, n0 = [], len(D)
for o in L:
    k = len(o['s']) * WIDE; g = groups[-1] if groups else None
    if g and o['i'] not in Z['solo'] and not g[0]['i'] in Z['solo'] and len(g) < BS and max(k, max(len(x['s']) * WIDE for x in g)) * (len(g) + 1) <= 1300: g.append(o)
    else: groups.append([o])
def state(ids): Z['now'] = ids; json.dump(Z, open(STATE, 'w'))
for b, G in enumerate(groups):
    if (time.time() - T0) / 60 > MINS: print('time is up', flush=True); break
    state([o['i'] for o in G])
    try: w, sr = read([o['s'] for o in G])
    except Exception as e: print('failed', repr(e)[:200], flush=True); continue
    for o, x in zip(G, w):
        try: e = far(o['s'], heard(x, sr))
        except Exception: e = 0
        if e > lim:
            for sd in (1, 2):
                try: y, sr = read([o['s']], sd); e2 = far(o['s'], heard(y[0], sr))
                except Exception: continue
                if e2 < e: x, e = y[0], e2
                if e <= lim: break
        if e > lim * 1.9: bad.append((round(e, 2), o['s'][:80])); Z.setdefault('bad', []).append(o['i']); continue
        keep(o, x, sr); F += e
    json.dump(D, open(PART, 'w'))
    if b % 6 == 5 or b == len(groups) - 1:
        import resource; s = sum(v for k, v in D.items() if k in {o['i'] for o in L}); print(f'{len(D) - n0}/{len(L)} clips, {s / 60:.1f} min of speech, {(time.time() - T1) / max(1, s):.1f} s of work for each second, mean mismatch {F / max(1, len(D) - n0):.3f}, {resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1e6:.1f} GB at most', flush=True)
state([]); json.dump(D, open(PART, 'w')); print('left out:', bad[:10])
