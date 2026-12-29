#!/usr/bin/env python3
"""Listening test for the narrator. Each engine reads the same short text in every language with its male voices; judge.py then measures how
clear each clip is (a speech recognizer writes down what it hears) and how natural a listener would find it (a model trained on people's
ratings), so the choice does not rest on a guess. Run by .github/workflows/voice-lab.yml: lab.py ENGINE."""
import json, os, sys, time
OUT = 'clips'; os.makedirs(OUT, exist_ok=True); LOG = []
T = {
 'en': "Inflation is how fast prices rise. If something cost one hundred dollars last year and costs one hundred and three dollars today, inflation is three percent. A little is normal. A lot makes it harder to plan, to save, and to pay for everyday things.",
 'es': "La inflación es la rapidez con la que suben los precios. Si algo costaba cien dólares el año pasado y hoy cuesta ciento tres, la inflación es del tres por ciento. Un poco es normal. Demasiada hace más difícil ahorrar.",
 'pt': "A inflação é a velocidade com que os preços sobem. Se algo custava cem dólares no ano passado e hoje custa cento e três, a inflação é de três por cento. Um pouco é normal. Muita inflação torna mais difícil poupar.",
 'fr': "L'inflation, c'est la vitesse à laquelle les prix montent. Si un objet coûtait cent dollars l'an dernier et en coûte cent trois aujourd'hui, l'inflation est de trois pour cent. Un peu, c'est normal. Trop d'inflation complique l'épargne.",
 'de': "Inflation ist das Tempo, in dem die Preise steigen. Wenn etwas letztes Jahr hundert Dollar gekostet hat und heute hundertdrei Dollar kostet, liegt die Inflation bei drei Prozent. Ein wenig ist normal. Zu viel macht das Sparen schwerer.",
 'it': "L'inflazione è la velocità con cui salgono i prezzi. Se qualcosa costava cento dollari l'anno scorso e oggi ne costa centotré, l'inflazione è del tre per cento. Un po' è normale. Troppa rende più difficile risparmiare.",
 'ru': "Инфляция показывает, как быстро растут цены. Если в прошлом году вещь стоила сто долларов, а сегодня стоит сто три, инфляция составляет три процента. Немного инфляции это нормально. Слишком высокая инфляция мешает копить.",
 'zh': "通货膨胀就是物价上涨的速度。如果一样东西去年卖一百美元，今天卖一百零三美元，通胀率就是百分之三。涨一点很正常，涨得太多，存钱就会变难。",
 'ja': "インフレとは、物の値段が上がる速さのことです。去年百ドルだった物が今日百三ドルなら、インフレ率は三パーセントです。少しなら普通です。大きすぎると、貯金が難しくなります。",
 'ko': "인플레이션은 물가가 오르는 속도입니다. 작년에 백 달러였던 물건이 오늘 백삼 달러라면 물가 상승률은 삼 퍼센트입니다. 조금 오르는 것은 정상입니다. 너무 많이 오르면 저축하기가 어려워집니다.",
 'hi': "महंगाई यानी दाम कितनी तेज़ी से बढ़ रहे हैं। अगर कोई चीज़ पिछले साल सौ डॉलर की थी और आज एक सौ तीन डॉलर की है, तो महंगाई तीन प्रतिशत है। थोड़ी महंगाई सामान्य है। ज़्यादा महंगाई बचत को मुश्किल बना देती है।",
 'ar': "التضخم هو سرعة ارتفاع الأسعار. إذا كان سعر شيء ما مئة دولار في العام الماضي وأصبح اليوم مئة وثلاثة دولارات، فإن التضخم ثلاثة في المئة. القليل منه أمر طبيعي. أما الكثير فيجعل الادخار أصعب."}
NAME = dict(en='English', es='Spanish', pt='Portuguese', fr='French', de='German', it='Italian', ru='Russian', zh='Chinese', ja='Japanese', ko='Korean', hi='Hindi', ar='Arabic')
REF = "Let me show you something simple. Every price you pay, from a loaf of bread to a month of rent, tells a small part of a bigger story. Put those prices side by side, and you can see where things are going, and why it matters to you."
LOOK = {
 'n1': "A warm, relaxed American man in his early forties with a deep, clear baritone voice, speaking like a trusted documentary narrator. Natural pace, a gentle smile in the voice, friendly and conversational, never theatrical.",
 'n2': "A friendly American man in his late thirties explaining something to a friend over coffee. Clear, natural and unhurried, medium-low pitch, light warmth, small natural pauses.",
 'n3': "An experienced British male documentary narrator in his fifties with a rich, low voice. Calm, measured and reassuring, with crisp diction.",
 'n4': "A male public radio host in his mid forties, close to the microphone. Smooth low voice, intimate, intelligent and natural, with an easy rhythm.",
 'n5': "A kind and patient American male teacher in his forties. Clear articulation, natural intonation that rises and falls with the meaning, medium pace, sincere."}


def save(name, wav, sr, lang, text, t0, **k):
    import numpy as np, soundfile as sf
    w = np.asarray(wav, dtype='float32').squeeze(); sf.write(f'{OUT}/{name}.wav', w, sr); d = len(w) / sr; s = time.time() - t0
    LOG.append(dict(name=name, lang=lang, text=text, secs=round(d, 2), took=round(s, 1), rtf=round(s / max(d, .1), 2), **k)); print(json.dumps({a: b for a, b in LOG[-1].items() if a != 'text'}), flush=True); json.dump(LOG, open(f'{OUT}/{ENG}.json', 'w'), ensure_ascii=False)


def qwen(size, kind):
    import torch; from qwen_tts import Qwen3TTSModel; torch.set_num_threads(os.cpu_count())
    return Qwen3TTSModel.from_pretrained(f'Qwen/Qwen3-TTS-12Hz-{size}-{kind}', device_map='cpu', dtype=torch.float32)


def custom(size):
    m = qwen(size, 'CustomVoice'); how = dict(instruct='Calm, warm and clear, like a documentary narrator talking to a friend. Natural pace.') if size == '1.7B' else {}
    for l in T:
        if l in ('hi', 'ar'): continue
        for sp in (('Aiden', 'Ryan') if l in ('en', 'es', 'pt') else ('Aiden',)):
            t0 = time.time(); w, sr = m.generate_custom_voice(text=T[l], language=NAME[l], speaker=sp, **how); save(f'q{size[0]}{size[2]}-{sp.lower()}-{l}', w[0], sr, l, T[l], t0, engine=f'qwen3-tts {size}', voice=sp)


def design():
    import gc, torch
    m = qwen('1.7B', 'VoiceDesign'); best = {}
    for v, d in LOOK.items():
        for s in (1, 2):
            torch.manual_seed(100 + s); t0 = time.time(); w, sr = m.generate_voice_design(text=REF, language='English', instruct=d); best[(v, s)] = (w[0], sr); save(f'ds-{v}{s}-en', w[0], sr, 'en', REF, t0, engine='qwen3-tts design', voice=f'{v}{s}')
    del m; gc.collect()
    for size in ('0.6B', '1.7B'):
        b = qwen(size, 'Base')
        for v in ('n1', 'n4'):
            p = b.create_voice_clone_prompt(ref_audio=best[(v, 1)], ref_text=REF)
            for l in (('en', 'es', 'pt', 'de', 'zh') if size == '1.7B' else ('en', 'es', 'zh')):
                t0 = time.time(); w, sr = b.generate_voice_clone(text=T[l], language=NAME[l], voice_clone_prompt=p); save(f'cl{size[0]}{size[2]}-{v}-{l}', w[0], sr, l, T[l], t0, engine=f'qwen3-tts clone {size}', voice=v)
        del b; gc.collect()


def kokoro():
    import numpy as np; from kokoro import KPipeline
    V = dict(a=['am_michael', 'am_fenrir', 'am_puck', 'am_onyx', 'am_echo', 'am_eric', 'am_liam', 'am_adam'], b=['bm_george', 'bm_fable', 'bm_daniel', 'bm_lewis'], e=['em_alex', 'em_santa'], p=['pm_alex', 'pm_santa'], i=['im_nicola'], h=['hm_omega', 'hm_psi'], j=['jm_kumo'], z=['zm_yunjian', 'zm_yunxi', 'zm_yunyang'])
    L = dict(a='en', b='en', e='es', p='pt', i='it', h='hi', j='ja', z='zh')
    for c, vs in V.items():
        try: P = KPipeline(lang_code=c)
        except Exception as e: print('kokoro', c, e, flush=True); continue
        for v in vs:
            try: t0 = time.time(); w = np.concatenate([np.asarray(a) for _, _, a in P(T[L[c]], voice=v, speed=0.95)]); save(f'ko-{v}-{L[c]}', w, 24000, L[c], T[L[c]], t0, engine='kokoro', voice=v)
            except Exception as e: print('kokoro', v, repr(e)[:300], flush=True)


def chatterbox():
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    m = ChatterboxMultilingualTTS.from_pretrained(device='cpu')
    for l in ('en', 'ar', 'hi', 'es', 'ko'):
        t0 = time.time(); w = m.generate(T[l], language_id=l); save(f'cb-default-{l}', w.squeeze().numpy(), m.sr, l, T[l], t0, engine='chatterbox', voice='default')


def voxcpm():
    from voxcpm import VoxCPM
    m = VoxCPM.from_pretrained('openbmb/VoxCPM2', load_denoiser=False, optimize=False, device='cpu'); sr = m.tts_model.sample_rate
    for l in ('en', 'ar', 'hi', 'es'):
        t0 = time.time(); w = m.generate(text=f"({LOOK['n1']}){T[l]}", cfg_value=2.0, inference_timesteps=10); save(f'vx-n1-{l}', w, sr, l, T[l], t0, engine='voxcpm2', voice='n1')


ENG = sys.argv[1]
{'custom17': lambda: custom('1.7B'), 'custom06': lambda: custom('0.6B'), 'design': design, 'kokoro': kokoro, 'chatterbox': chatterbox, 'voxcpm': voxcpm}[ENG]()
