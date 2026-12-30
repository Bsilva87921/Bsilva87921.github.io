#!/usr/bin/env python3
"""Measures the clips from talk.py, so that the choice does not rest on a guess: how natural listeners would find them (two models trained on
people's ratings, UTMOS from 1 to 5 and UTMOSv2), the share of words or characters a speech recognizer gets wrong, pitch, melody and pace.
Writes clips/scores.json. The measures only sort the clips; people's ears decide."""
import glob, json, re, unicodedata
import librosa, numpy as np, torch
from faster_whisper import WhisperModel
A = {}
for f in glob.glob('clips/*.json'):
    if not f.endswith('scores.json'): A.update({r['name']: r for r in json.load(open(f))})
mos = torch.hub.load('tarepan/SpeechMOS:v1.2.0', 'utmos22_strong', trust_repo=True); W = WhisperModel('large-v3-turbo', device='cpu', compute_type='int8', cpu_threads=4)
try: import utmosv2; two = utmosv2.create_model(pretrained=True, device='cpu')
except Exception as e: print('second measure not available:', repr(e)[:300], flush=True); two = None
NUM = {'en': {'100': 'one hundred', '103': 'one hundred and three', '3': 'three', '10': 'ten', '134': 'one hundred and thirty four'}, 'es': {'100': 'cien', '103': 'ciento tres', '3': 'tres'}, 'pt': {'100': 'cem', '103': 'cento e três', '3': 'três'}, 'fr': {'100': 'cent', '103': 'cent trois', '3': 'trois'}, 'de': {'100': 'hundert', '103': 'hundertdrei', '3': 'drei'}, 'it': {'100': 'cento', '103': 'centotré', '3': 'tre'}, 'ru': {'100': 'сто', '103': 'сто три', '3': 'три'}, 'hi': {'100': 'सौ', '103': 'एक सौ तीन', '3': 'तीन'}, 'ar': {'100': 'مئة', '103': 'مئة وثلاثة', '3': 'ثلاثة'}, 'zh': {'100': '一百', '103': '一百零三', '3': '三'}, 'ja': {'100': '百', '103': '百三', '3': '三'}, 'ko': {'100': '백', '103': '백삼', '3': '삼'}}
SIGN = {'en': (' dollars', ' percent'), 'es': (' dólares', ' por ciento'), 'pt': (' dólares', ' por cento'), 'fr': (' dollars', ' pour cent'), 'de': (' dollar', ' prozent'), 'it': (' dollari', ' per cento'), 'ru': (' долларов', ' процента'), 'hi': (' डॉलर', ' प्रतिशत'), 'ar': (' دولار', ' في المئة'), 'zh': ('美元', '百分之'), 'ja': ('ドル', 'パーセント'), 'ko': (' 달러', ' 퍼센트')}


def norm(s, l):
    """Same words, same spelling: figures and signs the recognizer writes become words again, so that a correct reading is not counted as wrong."""
    s = unicodedata.normalize('NFKC', s.lower()).replace('٪', '%').translate(str.maketrans('٠١٢٣٤٥٦٧٨٩०१२३४५६७८९', '01234567890123456789')); d, p = SIGN[l]
    s = re.sub(r'\$\s*(\d+)', rf'\1{d}', s); s = re.sub(r'(\d+)\s*\$', rf'\1{d}', s); s = re.sub(r'(\d+)\s*%', rf'{p}\1' if l == 'zh' else rf'\1{p}', s); s = re.sub(r'\d+', lambda m: NUM[l].get(m[0], m[0]), s)
    if l == 'en': s = re.sub(r'\b(a|one) hundred', 'hundred', s.replace('-', ' ').replace('’', "'").replace('dollars', 'dollar'))
    s = re.sub(r'[।،؛؟,.!?;:"“”«»¿¡()、。…—–-]', ' ', s) if l in ('hi', 'ar') else re.sub(r'[^\w\s]', ' ', s)
    if l == 'ar': s = re.sub('[إأآ]', 'ا', re.sub('[\u064b-\u0652]', '', s)).replace('مائة', 'مئة')
    if l == 'hi': s = s.replace('\u093c', '').replace('ज़', 'ज').replace('ड़', 'ड').replace('महँगाई', 'महंगाई')
    return list(re.sub(r'\s+', '', s)) if l in ('zh', 'ja', 'ko', 'hi', 'ar') else s.split()


def dist(a, b):
    p = list(range(len(b) + 1))
    for i, x in enumerate(a, 1):
        q = [i]
        for j, y in enumerate(b, 1): q.append(min(p[j] + 1, q[-1] + 1, p[j - 1] + (x != y)))
        p = q
    return p[-1]


for n, r in sorted(A.items(), key=lambda x: (x[1]['lang'], x[0])):
    y, sr = librosa.load(f'clips/{n}.wav', sr=16000); r['mos'] = round(float(mos(torch.from_numpy(y)[None], 16000)), 2); r['mos2'] = None
    if two:
        try: r['mos2'] = round(float(two.predict(input_path=f'clips/{n}.wav', device='cpu', num_workers=0, verbose=False)), 2)
        except Exception as e: print('second measure failed:', repr(e)[:200], flush=True); two = None
    seg, _ = W.transcribe(y, language=r['lang'][:2], beam_size=2); h = ' '.join(s.text for s in seg).strip(); a, b = norm(r['text'], r['lang'][:2]), norm(h, r['lang'][:2]); r['err'] = round(dist(a, b) / max(1, len(a)), 3); r['heard'] = h
    f0, _, _ = librosa.pyin(y, fmin=60, fmax=330, sr=16000, frame_length=1024); r['pitch'] = int(np.nanmedian(f0)) if np.isfinite(f0).any() else 0; r['melody'] = round(float(np.nanstd(12 * np.log2(f0 / np.nanmedian(f0)))), 1) if r['pitch'] else 0
    print(f"{r['lang']} {n:28s} mos {r['mos']:.2f}  second {r['mos2']}  errors {r['err']:.3f}  pitch {r['pitch']:3d}  melody {r['melody']:.1f}  {r['secs']:5.1f}s  x{r['rtf']}", flush=True)
json.dump(list(A.values()), open('clips/scores.json', 'w'), ensure_ascii=False, indent=0)
