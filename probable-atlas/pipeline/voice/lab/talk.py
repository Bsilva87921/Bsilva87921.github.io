#!/usr/bin/env python3
"""Listening test for the free narrator: which open voice model sounds most like a person? Every engine reads the same short explanation, in the
voice of today's narrator (a voice designed from a description, so nobody's real voice is copied) and in male voices its makers supply. judge.py
measures the clips. They are kept on the branch voice-try, to be heard side by side before anything changes on the sites.

  talk.py <engine>[-<text>...] [minutes]        run by .github/workflows/voice-lab.yml, for the names in run.txt: voxcpm, or voxcpm-en2-es"""
import gc, json, os, sys, time, traceback
import numpy as np, soundfile as sf
ENG, *ONLY = sys.argv[1].split('-'); MINS = float(sys.argv[2]) if len(sys.argv) > 2 else 60; T0 = time.time(); OUT = 'clips'; os.makedirs(OUT, exist_ok=True); LOG = []
A = 'narrator/A.wav'
A_TEXT = "Let me show you something simple. Every price you pay, from a loaf of bread to a month of rent, tells a small part of a bigger story. Put those prices side by side, and you can see where things are going, and why it matters to you."
LOOK = "A male public radio host in his mid forties, close to the microphone. Smooth low voice, intimate, intelligent and natural, with an easy rhythm."
T = {                                              # en2: the first and the last words of the film on inflation, which the studio voice reads too
 'en2': "Inflation means prices are going up. Not just one price. Almost all of them, a little at a time. Why care? If your pay rises three percent and prices rise three percent, you're standing still. If prices rise faster than your pay, you're falling behind.",
 'en': "Inflation is how fast prices rise. If something cost one hundred dollars last year and costs one hundred and three dollars today, inflation is three percent. A little is normal. A lot makes it harder to plan, to save, and to pay for everyday things.",
 'es': "La inflación es la rapidez con la que suben los precios. Si algo costaba cien dólares el año pasado y hoy cuesta ciento tres, la inflación es del tres por ciento. Un poco es normal. Demasiada hace más difícil ahorrar.",
 'pt': "A inflação é a velocidade com que os preços sobem. Se algo custava cem dólares no ano passado e hoje custa cento e três, a inflação é de três por cento. Um pouco é normal. Muita inflação torna mais difícil poupar.",
 'hi': "महंगाई यानी दाम कितनी तेज़ी से बढ़ रहे हैं। अगर कोई चीज़ पिछले साल सौ डॉलर की थी और आज एक सौ तीन डॉलर की है, तो महंगाई तीन प्रतिशत है। थोड़ी महंगाई सामान्य है। ज़्यादा महंगाई बचत को मुश्किल बना देती है।",
 'ar': "التضخم هو سرعة ارتفاع الأسعار. إذا كان سعر شيء ما مئة دولار في العام الماضي وأصبح اليوم مئة وثلاثة دولارات، فإن التضخم ثلاثة في المئة. القليل منه أمر طبيعي. أما الكثير فيجعل الادخار أصعب.",
 'fr': "L'inflation, c'est la vitesse à laquelle les prix montent. Si un objet coûtait cent dollars l'an dernier et en coûte cent trois aujourd'hui, l'inflation est de trois pour cent. Un peu, c'est normal. Trop d'inflation complique l'épargne.",
 'de': "Inflation ist das Tempo, in dem die Preise steigen. Wenn etwas letztes Jahr hundert Dollar gekostet hat und heute hundertdrei Dollar kostet, liegt die Inflation bei drei Prozent. Ein wenig ist normal. Zu viel macht das Sparen schwerer.",
 'it': "L'inflazione è la velocità con cui salgono i prezzi. Se qualcosa costava cento dollari l'anno scorso e oggi ne costa centotré, l'inflazione è del tre per cento. Un po' è normale. Troppa rende più difficile risparmiare.",
 'ru': "Инфляция показывает, как быстро растут цены. Если в прошлом году вещь стоила сто долларов, а сегодня стоит сто три, инфляция составляет три процента. Немного инфляции это нормально. Слишком высокая инфляция мешает копить.",
 'zh': "通货膨胀就是物价上涨的速度。如果一样东西去年卖一百美元，今天卖一百零三美元，通胀率就是百分之三。涨一点很正常，涨得太多，存钱就会变难。",
 'ja': "インフレとは、物の値段が上がる速さのことです。去年百ドルだった物が今日百三ドルなら、インフレ率は三パーセントです。少しなら普通です。大きすぎると、貯金が難しくなります。",
 'ko': "인플레이션은 물가가 오르는 속도입니다. 작년에 백 달러였던 물건이 오늘 백삼 달러라면 물가 상승률은 삼 퍼센트입니다. 조금 오르는 것은 정상입니다. 너무 많이 오르면 저축하기가 어려워집니다."}
if ONLY: T = {l: T[l] for l in ONLY}
NAME = dict(en='English', en2='English', es='Spanish', pt='Portuguese', fr='French', de='German', it='Italian', ru='Russian', zh='Chinese', ja='Japanese', ko='Korean', hi='Hindi', ar='Arabic')
TEN = [l for l in T if l not in ('hi', 'ar')]; EN = [l for l in ('en', 'en2') if l in T]; FIRST = [l for l in ('en', 'en2', 'es', 'pt', 'hi', 'ar') if l in T]
MEN = set('adam aiden alex alexander andrew arthur austin ben benjamin brian bruno caleb carter charles charlie chris christopher connor daniel david dylan easton edward eli eric ethan evan felix finn frank gabriel gavin george grant harry henry hugo hunter isaac jack jackson jacob jake james jason jasper john jonathan joseph josh joshua julian kevin leo leon levi liam logan louis lucas luke marcus mark mason matthew max michael miles nathan nicholas noah nolan oliver oscar owen patrick paul peter philip ralph richard robert ryan samuel scott sean sebastian simon stephen steven theo theodore thomas tom tony tyler victor vincent wesley william wyatt zachary'.split())


def clip(voice, lang, read, who='maker'):
    """One reading: saved as clips/<engine>-<voice>-<language>.wav with how long it took. A reading that fails does not stop the others."""
    name = f'{ENG}-{voice}-{lang}'.lower().replace(' ', '')
    if lang not in T: return
    if (time.time() - T0) / 60 > MINS: print('time is up before', name, flush=True); return
    t = time.time()
    try: w, sr = read(T[lang]); w = np.asarray(w, dtype='float32').squeeze(); assert w.ndim == 1 and len(w) > sr, f'{w.shape} at {sr}'
    except Exception: print('FAILED', name, flush=True); traceback.print_exc(); return
    s = time.time() - t; d = len(w) / sr; sf.write(f'{OUT}/{name}.wav', w, sr)
    LOG.append(dict(name=name, engine=ENG, voice=voice, who=who, lang=lang, text=T[lang], sr=int(sr), secs=round(d, 2), took=round(s, 1), rtf=round(s / d, 2)))
    print(json.dumps({k: v for k, v in LOG[-1].items() if k != 'text'}), flush=True); json.dump(LOG, open(f'{OUT}/{sys.argv[1]}.json', 'w'), ensure_ascii=False)


def seed(n=7):
    import torch; torch.manual_seed(n); torch.set_num_threads(os.cpu_count())


def qwen(size, kind='Base'):
    import torch; from qwen_tts import Qwen3TTSModel; seed()
    return Qwen3TTSModel.from_pretrained(f'Qwen/Qwen3-TTS-12Hz-{size}-{kind}', device_map='cpu', dtype=torch.float32)


def one(r): return r[0][0], r[1]                    # these models read lists of lines, and here the list holds one


def qwen_ours(size):
    m = qwen(size); p = m.create_voice_clone_prompt(ref_audio=A, ref_text=A_TEXT)
    for l in TEN: clip('ours', l, lambda x, l=l: (seed(), one(m.generate_voice_clone(text=x, language=NAME[l], voice_clone_prompt=p, temperature=0.75)))[1], 'ours')


def today(): qwen_ours('0.6B')                      # the narrator as he is now, in ten languages


def studio():                                       # a yardstick: Eric, the paid voice of the explainer films, saying the same words
    import subprocess
    subprocess.run(['curl', '-fsSL', '-o', 'eric.mp3', 'https://assets.vidiq.com/voiceovers/7e569b52-9ec6-4b9d-a9aa-dc192bf01b4c/72835ff6-35d6-4fbe-852f-d48d38652e65.mp3'], check=True)
    def cut(a, b): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', 'eric.mp3', '-ar', '24000', '-ac', '1', 'e.wav'], check=True); return sf.read('e.wav', dtype='float32')[0]
    clip('eric', 'en2', lambda x: (np.concatenate([cut(0, 6.531), cut(55.536, 65.907)]), 24000))


def kokoro():                                       # Hindi as it is now
    from kokoro import KPipeline
    K = KPipeline(lang_code='h')
    for v in ('hm_omega', 'hm_psi'): clip(v, 'hi', lambda x, v=v: (np.concatenate([np.asarray(a) for _, _, a in K(x, voice=v, speed=0.95)]), 24000))


def chatterbox():                                   # Arabic as it is now
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    seed(); m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for l in ('ar', 'hi', 'en', 'en2', 'es', 'pt'): clip('ours', l, lambda x, l=l: (m.generate(x, language_id=l[:2], audio_prompt_path=A, cfg_weight=0.35, exaggeration=0.45).squeeze().numpy(), m.sr), 'ours')


def qwen17():
    m = qwen('1.7B', 'CustomVoice')
    for l, v in ((l, v) for l in EN for v in ('Ryan', 'Aiden')): clip(v, l, lambda x, v=v: one(m.generate_custom_voice(text=x, language='English', speaker=v, instruct='Calm, warm and clear, like a documentary narrator talking to a friend. Natural pace.')))
    del m; gc.collect(); qwen_ours('1.7B')


def voxcpm():
    from voxcpm import VoxCPM
    seed(); m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False, device='cpu'); sr = m.tts_model.sample_rate
    def go(x, **k): seed(); return m.generate(text=x, cfg_value=2.0, inference_timesteps=10, **k), sr
    def ours(l): clip('ours', l, lambda x: go(x, reference_wav_path=A), 'ours')
    def own(l): clip('designed', l, lambda x: go(f'({LOOK}){x}'))
    for l in FIRST: ours(l); own(l)
    for l in T:
        if l not in FIRST: ours(l)


def zonos():
    import torch; from transformers import AutoModel; from huggingface_hub import list_repo_files
    seed(); R = 'Zyphra/ZONOS3-Mini-hf'; m = AutoModel.from_pretrained(R, trust_remote_code=True, dtype=torch.float32).eval(); names = []
    for a in ('voices', 'voice_names', 'available_voices', 'release_voices', 'list_voices'):
        for o in (m, m.config):
            v = getattr(o, a, None)
            try: v = v() if callable(v) else v
            except Exception: v = None
            if v and not names: names = [str(x) for x in v]
    if not names: names = sorted({os.path.splitext(os.path.basename(f))[0] for f in list_repo_files(R) if 'voice' in f.lower()})
    print('voices:', names, flush=True); men = dict(en='Rupert Thaddeus Cillian Jett Wyatt', es='Rodrigo', pt='Thiago', fr='Gaspard', de='Wolfgang', it='Lorenzo', zh='Haoran', ko='Minjun', hi='Arjun Chaitanya')
    C = dict(en='en_us', es='es', pt='pt_br', hi='hi', ar='ar', fr='fr_fr', de='de', it='it', ru='ru', zh='cmn', ja='ja', ko='ko'); w, sr = sf.read(A, dtype='float32', always_2d=True); e = m.embed_speaker(torch.from_numpy(w.T), sr)
    def go(x, l, **k): r = m.generate(x, language=C[l[:2]], seed=7, **k); return r.waveform.float().numpy(), r.sampling_rate
    for l in T:                                     # the narrator's voice, and men who grew up with the language
        clip('ours', l, lambda x, l=l: go(x, l, speaker_embedding=e), 'ours')
        for v in men.get(l[:2], 'Wyatt').split(): clip(v, l, lambda x, l=l, v=v: go(x, l, voice=v))


def ming():
    import torch
    real = torch.autocast
    class On(real):                                 # the code asks for a graphics card in three places; the same steps run on the processor
        def __init__(self, device_type='cpu', dtype=None, **k): super().__init__(device_type='cpu', dtype=torch.bfloat16)
    torch.autocast = On; sys.path.insert(0, 'ming'); from ming_tts import MingTTS
    seed(); m = MingTTS('inclusionAI/Ming-3.0-tts-0.5B', device='cpu', text_normalization=False); m.model.float(); sr = m.sample_rate; listen = m.model.encode_prompt_latent
    def hear(w):
        with On(): return listen(w)
    m.model.encode_prompt_latent = hear
    def go(x, **k): seed(); return m.synthesize(text=x, max_length=48, **k).float().numpy(), sr
    for l in EN:
        clip('ours', l, lambda x: go(x, task='TTS', language_id='English', prompt_wav_path=A, prompt_text=A_TEXT, use_spk_emb=True), 'ours')
        clip('george', l, lambda x: go(x, task='IP', controls=dict(ip='UK_George'), use_zero_spk_emb=True))
        clip('designed', l, lambda x: go(x, task='FREEFORM', instruction='Speak as a warm male narrator in his forties, like a public radio host talking to a friend. Low, smooth and natural, with an easy pace.', use_zero_spk_emb=True))
    for l in ('es', 'fr', 'de', 'ja', 'ko', 'zh'): clip('ours', l, lambda x, l=l: go(x, task='TTS' if l == 'zh' else 'MULTILINGUAL', language_id=NAME[l], prompt_wav_path=A, prompt_text=A_TEXT, use_spk_emb=True), 'ours')


def kitten():
    from kittenml import KittenTTS
    seed(); m = KittenTTS('KittenML/kitten-tts-2'); names = list(m.available_voices); sr = m.sample_rate; print('voices:', names, flush=True)
    def go(x, l, **k): return m.generate(x, normalize=l in EN, advanced=dict(seed=7), **k), sr
    for l, v in ((l, v) for l in EN for v in [v for v in names if v.lower() in MEN][:6]): clip(v, l, lambda x, v=v: go(x, 'en', voice=v))
    for l in T:
        clip('ours', l, lambda x, l=l: go(x, l, reference=A, reference_text=A_TEXT), 'ours')
        if NAME[l] in names: clip(NAME[l], l, lambda x, l=l: go(x, l, voice=NAME[l]))


def phonon():
    import ptts
    ptts.set_num_threads(4); m = ptts.TTS('hf://gradium/phonon-31m-en', lang='en', quant='q8'); C = [c for c in ptts.catalog_voices() if str(c.get('language', '')).lower().startswith('en')]
    for c in C: print('voice:', {k: str(v)[:160] for k, v in c.items()}, flush=True)
    men = [c['name'] for c in C if (d := (c.get('description') or '').lower()) and ('male' in d.replace('female', '') or ' man' in d) or c['name'].lower() in MEN]
    for l, v in ((l, v) for l in EN for v in list(dict.fromkeys(['Easton'] + men))[:9]): clip(v, l, lambda x, v=v: (m.synth(x, voice=v), m.sample_rate))


def supertonic():
    from supertonic import TTS
    m = TTS(); print('voices:', m.voice_style_names, flush=True)
    for l in T:
        if l == 'zh': continue                      # not one of its languages
        for v in (('M1', 'M2', 'M3', 'M4', 'M5') if l in EN else ('M3', 'M5')): clip(v, l, lambda x, v=v, l=l: (m.synthesize(x, voice_style=m.get_voice_style(v), lang=l[:2], total_steps=16, speed=0.98)[0], m.sample_rate))


{f.__name__: f for f in (today, studio, kokoro, chatterbox, qwen17, voxcpm, zonos, ming, kitten, phonon, supertonic)}[ENG]()
import resource; print(f'{len(LOG)} clips in {(time.time() - T0) / 60:.0f} minutes, {resource.getrusage(resource.RUSAGE_SELF).ru_maxrss / 1e6:.1f} GB at most')
sys.exit(0 if LOG else 1)
