#!/usr/bin/env python3
"""Build Probable Atlas. One shared bundle (kit/atlas.css, kit/atlas.js, fonts) and one page per module.

  python3 build_suite.py                 pages and bundle, written into probable-atlas/
  python3 build_suite.py --hosted <data dir> <out dir> [first module]
                                         the whole suite as one page with its files beside it, on saved data, for claude.ai

Economics and Finance keep their own engines (build lists below); modules 3 to 12 are one small file each (src/mod-<key>.js) on
the shared engine (src/atlas-engine.js). Names, colours and web addresses come from src/kit-suite.js."""
import hashlib, html, json, os, re, shutil, subprocess, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'learn'))
import build_learn, build_reads, build_plain, build_tell
R = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(R, 'src'); SITE = os.path.dirname(R); KIT = os.path.join(SITE, 'kit')
read = lambda f: open(f if os.path.isabs(f) else os.path.join(SRC, f), encoding='utf-8').read()
PX3D = os.path.join(R, '..', '..', 'assets', 'probable-3d', 'source', 'src', 'px3d.css')
ESBUILD = next((p for p in (os.path.join(R, 'node_modules/.bin/esbuild'), '/opt/npm-tools/node_modules/.bin/esbuild', shutil.which('esbuild') or '') if p and os.path.exists(p)), None)
LIVE = 'https://bsilva87921.github.io/probable-atlas/'

CSS = ['style.css', 'kit-fx.css', PX3D, 'kit-x.css', 'fin.css', 'glass.css', 'hub.css', 'home.css', 'learn.css', 'any.css', 'country.css', 'plain.css']
JS = ['kit-core.js', 'kit-lang.js', 'kit-voice.js', 'kit-stats.js', 'kit-charts.js', 'kit-table.js', 'kit-ui.js', 'kit-chat.js', 'kit-insights.js', 'photo-meta.js', 'kit-media.js', 'kit-3d.js', 'kit-app.js', 'kit-favs.js', 'kit-search.js', 'kit-share.js', 'kit-news.js', 'kit-ux.js', 'kit-pics.js', 'kit-suite.js', 'kit-deck.js', 'kit-reel.js', 'kit-video.js', 'kit-learn.js', 'kit-learnui.js', 'kit-cite.js', 'kit-plain.js', 'kit-nav.js', 'map-data.js', 'hub-core.js', 'atlas-engine.js', 'atlas-country.js', 'atlas-guide.js']
ECON = ['econ-data.js', 'econ-models.js', 'views-live.js', 'views-ind.js', 'views-models.js', 'views-whatif.js', 'views-reco.js', 'views-hist.js', 'econ-chat.js', 'globe-geo.js', 'econ-fx.js', 'econ-x.js', 'app.js']
FIN = ['fin-data.js', 'fin-models.js', 'fin-port.js', 'fin-live.js', 'fin-markets.js', 'fin-any.js', 'fin-modview.js', 'fin-lab.js', 'fin-reco.js', 'fin-hist.js', 'fin-chat.js', 'fin-fx.js', 'fin-x.js', 'fin-app.js']
HOME = ['globe-geo.js', 'home.js']
REELS = ['kit-fx.js', 'kit-film.js', 'kit-say.js', 'kit-metric.js', 'kit-concepts.js', 'kit-reels.js']   # light and sound effects, the film engine, the explainers and the full-screen feed, fetched when first wanted
HUB = ['mod-hub.js', 'mod-hub-2.js', 'mod-hub-4.js', 'mod-hub-3.js']   # their statistics, hub-core.js, come with the shared bundle; the data job runs that file too
# what each page says about itself to search engines and link previews
DESC = {
    'econ': 'Live economics for 214 economies: growth, inflation, jobs and debt, with tested forecasts, a what-if lab and an AI guide.', 'fin': 'Live markets since 1990: stocks, bonds, rates and crypto, with tested forecasts, a portfolio lab and an AI guide.',
    'comm': 'Prices for 60 raw materials, supply risk for 37 minerals, energy and water by country, and a lab for supply shocks.', 'wx': 'Forecasts for any city, warming, carbon dioxide, sea ice and storms, and a lab for the path of emissions.', 'ag': 'Harvests, stocks and prices for ten crops, weather in 16 farm regions, and a lab for a failed harvest.',
    'hunger': 'Who goes hungry, where it is rising, an early-warning map you can adjust, and what works.', 'wealth': 'Who owns what, poverty in 172 economies, and where your own income falls in the world.', 'tech': 'AI models, patents, research and how fast technology spreads, with forecasts you can check.', 'conflict': 'Wars, displacement, forecasts of violence and where humanitarian money falls short.',
    'pol': 'Democracy in 170 countries, elections ahead, Congress since 1879 and policy uncertainty.', 'health': 'Longer lives, outbreaks, drug trials and what health spending buys, country by country.', 'pulse': 'One number for how strained the world is, drawn from twelve subjects, and how a shock in one spreads to the rest.', 'learn': 'Nearly 800 words from economics, markets, climate, health and politics explained in plain language, with video lessons, one-minute explainers, courses and quizzes.', 'hub': 'Every metric in Probable Atlas, nearly 900 in all, each with a chart, statistics, links and a tested forecast, free to download.', 'home': 'The world in twelve live dashboards: economy, markets, resources, climate, food, wealth, technology, conflict, politics and health.'}
FOOT = {
    'econ': 'Data: World Bank, IMF World Economic Outlook, FRED (Federal Reserve Bank of St. Louis). Analytical and educational, not investment or policy advice.', 'fin': 'Data: Yahoo Finance, FRED (Federal Reserve Bank of St. Louis), Robert Shiller (Yale), Kenneth French (Dartmouth). Educational analytics, not investment advice.',
    'comm': 'Data: World Bank, USGS, EIA, Yahoo Finance, Our World in Data. Educational, not investment advice.', 'wx': 'Data: NOAA, NASA, Open-Meteo, Our World in Data, EM-DAT. For safety decisions, follow your national weather service.', 'ag': 'Data: USDA, FAO, World Bank, Open-Meteo. Educational, not trading advice.', 'hunger': 'Data: FAO, World Bank, UNICEF, WHO, IPC, Our World in Data. If you need food in the United States, call 211.',
    'wealth': 'Data: World Bank, Federal Reserve, US Census Bureau, World Inequality Database. Educational, not financial advice.', 'tech': 'Data: Epoch AI, World Bank, OECD, GitHub, Our World in Data. Educational, not investment advice.', 'conflict': 'Data: Uppsala Conflict Data Program, UNHCR, IDMC, VIEWS, SIPRI, UN OCHA. Analytical and educational.', 'pol': 'Data: V-Dem, Voteview, World Bank, International IDEA, US Government. Every party is measured the same way.',
    'health': 'Data: WHO, World Bank, CDC, FDA, ClinicalTrials.gov. Educational, not medical advice.', 'pulse': 'Data: every Atlas subject, FRED and the New York Fed. Educational, not investment advice.', 'hub': 'Data: more than 80 public sources, named beside each metric. Educational, not investment, medical or policy advice.', 'learn': 'Definitions written for this site. Lessons belong to their makers and play in YouTube\'s player. Educational, not investment, medical or policy advice.', 'home': 'Data: more than 60 public sources, named on each page.'}


def mods():
    s = read('kit-suite.js'); out = []
    for m in re.finditer(r"\{ k: '(\w+)', slug: '([^']*)', name: '([^']+)', full: '([^']+)', a: \['([^']+)', '([^']+)'\], t: \['([^']+)', '([^']+)'\]", s): out.append(dict(k=m[1], slug=m[2], name=m[3], full=m[4], ad=m[5], al=m[6], t1=m[7], t2=m[8]))
    return [m for m in out if m['k'] != 'home'] + [dict(k='home', slug='app/', name='Home', full='Probable Atlas', ad='#eec27c', al='#0b6f69', t1='#17606a', t2='#081e2a')]


def minify(text, kind):
    if not ESBUILD: return text
    r = subprocess.run([ESBUILD, '--minify-whitespace', '--minify-syntax', '--loader=' + kind, '--target=es2021' if kind == 'js' else '--target=chrome111,safari16.4,firefox113', '--log-level=error', '--charset=utf8', '--legal-comments=none'], input=text.encode(), capture_output=True)
    if r.returncode: sys.exit(r.stderr.decode()[:2000])
    return r.stdout.decode()


def talk(path, spoken=False):
    """what he says in the explainer films. "@ Word" starts a film; a line is one caption, and "-" goes on to the next scene: the opening, the
    drawings, and why it matters. "~.5 " in front of a caption: the drawing is half done when it starts. {$134|a hundred and thirty-four}: on
    the screen, and as he says it"""
    F, k = {}, None
    for l in open(path, encoding='utf-8'):
        l = l.strip()
        if not l or l[0] == '#': continue
        if l[0] == '@': k = l[2:]; F[k] = [[]]; continue
        if l == '-': F[k].append([]); continue
        m = re.match(r'~(\.?\d*) ', l); t = l[m.end():] if m else l; t = re.sub(r'\{([^|}]*)\|([^}]*)\}', r'\2' if spoken else r'\1', t); F[k][-1].append([t, float(m[1])] if m else [t])
    return F


def channels(less):
    """who made the lessons, and how many are here"""
    j = json.loads(less); n = {}
    for l in j['l']: n[j['ch'][l[3]]] = n.get(j['ch'][l[3]], 0) + 1
    return sorted(n.items(), key=lambda x: (-x[1], x[0].lower()))


def clips(path):
    """the channels that a video job reads, from its own lists: ('key', 'Name', 'UC...')"""
    return [(n, '') for n in dict.fromkeys(m[1] or m[2] for m in re.finditer(r"""\('\w+', (?:'([^']+)'|"([^"]+)"), 'UC[\w-]{22}'""", open(path, encoding='utf-8').read()))]


def bundle():
    os.makedirs(os.path.join(KIT, 'fonts'), exist_ok=True)
    sha = lambda t: hashlib.sha1(t.encode()).hexdigest()[:8]; gloss, less, _ = build_learn.build(); reads, left = build_reads.build(os.path.join(R, 'learn'), lessons=channels(less), clips=clips(os.path.join(R, '..', 'pipeline', 'videos.py')));
    if left: print(len(left), 'reads left out:', [x for x in left if x[1] != 'not checked'][:12])
    reels = minify('\n'.join(read(f) for f in REELS).replace('__TALK__', json.dumps(talk(os.path.join(R, 'learn', 'talk.txt')), ensure_ascii=False, separators=(',', ':'))), 'js'); tell = build_tell.build(); learn = sha(gloss + less + tell)
    names = re.findall(r"^    '([^']+)': \{ q:", read('kit-concepts.js'), re.M); fill = lambda t: t.replace('__READS_VER__', sha(reads)).replace('__LEARN_VER__', learn).replace('__REELS_VER__', sha(reels)).replace('__CONCEPTS__', json.dumps(names, ensure_ascii=False))
    # the plain words: each page's own set goes at the top of that page's script; the questions of every page go into the shared bundle
    terms = {t['n'] for t in build_learn.terms()[0]}; plain, _ = build_plain.build(terms); book = json.dumps({k: {'q': P['s']['q'], 'what': P['s'].get('what', ''), 'tab': P['s']['tab']} for k, P in plain.items()}, ensure_ascii=False, separators=(',', ':'))
    pre = lambda k: f'PLAIN.data({json.dumps(plain[k], ensure_ascii=False, separators=(",", ":"))});\n' if k in plain else ''
    css = minify('\n'.join(read(f) for f in CSS).replace('__FONTS__', 'fonts/'), 'css'); js = minify(fill('\n'.join(read(f) for f in JS)) + f'\nPLAIN.book({book});' + '\nObject.assign(window,{K,C,T,U,R,S,CH,INS,PX3D,PAPP,MEDIA,NEWS,SRCH,FAV,ALERT,HAPTIC,SHARE,UX,ATL,GUIDEA});', 'js')
    files = {'atlas.css': css, 'atlas.js': js, 'econ.js': minify(pre('econ') + '\n'.join(read(f) for f in ECON), 'js'), 'fin.js': minify(pre('fin') + '\n'.join(read(f) for f in FIN), 'js'), 'reels.js': reels, 'glossary.json': gloss, 'lessons.json': less, 'tell.json': tell, 'reads.json': reads}
    if all(os.path.exists(os.path.join(SRC, f)) for f in HOME + ['home.html']): files['home.js'] = minify(pre('home') + '\n'.join(read(f) for f in HOME), 'js')
    for m in mods():
        p = os.path.join(SRC, f"mod-{m['k']}.js")
        if os.path.exists(p): files[f"mod-{m['k']}.js"] = minify(pre(m['k']) + ('\n'.join(read(f) for f in HUB) if m['k'] == 'hub' else read(p)), 'js')
    ver = {}
    for n, t in files.items():
        ver[n] = learn if n in ('glossary.json', 'lessons.json', 'tell.json') else sha(t)
        with open(os.path.join(KIT, n), 'w', encoding='utf-8') as f: f.write(t)
    return files, ver


BOOT = "<script>try{var l=localStorage.getItem('atlas-lang'),q=/[?&]lang=([a-z]{2})/.exec(location.search);if(q)l=q[1];if(l&&l!=='en')document.documentElement.classList.add('lg-wait')}catch(e){}try{var t=localStorage.getItem('atlas-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else if(window.PROBABLE_NATIVE)document.documentElement.dataset.theme='dark'}catch(e){if(window.PROBABLE_NATIVE)document.documentElement.dataset.theme='dark'}</script>"
SHELL_END = '<div class="tip" id="tip" hidden></div><div class="scrim" id="scrim" hidden></div><aside class="drawer" id="drawer" hidden aria-modal="true" role="dialog" aria-labelledby="drTitle"></aside><div id="chatRoot"></div>'
BAR = '<div class="bar"><div class="wrap"><div class="bar-in glass">{scope}<div class="tabs" role="tablist" id="tabs" aria-label="Sections"></div></div></div></div>'
SCOPE = {
    'econ': '<div class="scope"><div class="seg" id="scopeSeg" role="group" aria-label="Scope"><button type="button" data-scope="WLD" aria-pressed="true">World</button><button type="button" data-scope="USA" aria-pressed="false">United States</button></div><label class="picker"><span class="sr">Choose a country</span><select id="countrySel" aria-label="Choose a country"><option value="">Any country</option></select></label></div>',
    'fin': '<div class="scope"><label class="picker"><span class="sr">Open a market</span><select id="assetSel" aria-label="Open a market"><option value="">Any stock, market or rate</option></select></label></div>'}


def body(m):
    k = m['k']; e = html.escape; t = '<a class="skip" href="#main">Skip to the content</a><div id="agHead"></div>'
    if k == 'home': t += read('home.html')
    else: t += '<section id="agReel"></section>' + BAR.format(scope=SCOPE.get(k, '')) + '<main class="wrap" id="main"><div class="loading">Loading the latest data</div></main>'
    return t + f'<footer class="foot"><div class="wrap"><span><a href="https://bsilva87921.github.io/">Probable Atlas by Bruno Silva</a>. {e(FOOT[k])}</span><span id="footVer"></span></div></footer>{SHELL_END}'


def script(k): return {'econ': 'econ.js', 'fin': 'fin.js', 'home': 'home.js'}.get(k, f'mod-{k}.js')
def starter(k): return '' if k in ('econ', 'fin', 'home') else f"<script>ATL.start('{k}')</script>"
def title_of(m): return 'Probable Atlas' if m['k'] == 'home' else f"Probable Atlas {m['name']}"


def page(m, ver):
    k, root = m['k'], '' if m['k'] == 'econ' else '../'
    title, e, run, start = title_of(m), html.escape, script(k), starter(k)
    v = lambda n: f'{root}kit/{n}?v={ver[n]}'
    url = LIVE + m['slug']; img = f'{LIVE}pics/{k}-og.jpg'
    head = (f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(title)}</title><meta name="description" content="{e(DESC[k])}"><link rel="canonical" href="{url}">'
            f'<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(DESC[k])}"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">'
            f'<link rel="manifest" href="{root}manifest.webmanifest"><link rel="icon" href="{root}icons/atlas-192.png"><link rel="apple-touch-icon" href="{root}icons/atlas-apple-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Atlas"><meta name="theme-color" content="{m["t2"]}">'
            f"{BOOT}<script>window.ATLAS_ROOT='{root}';window.LANG_CONF={{}}</script>"
            f'<link rel="preload" as="font" type="font/woff2" href="{root}kit/fonts/libre-caslon-condensed.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="{root}kit/fonts/public-sans.woff2" crossorigin>'
            f'<link rel="stylesheet" href="{v("atlas.css")}"><style>:root{{--t1:{m["t1"]};--t2:{m["t2"]};--ad:{m["ad"]};--al:{m["al"]}}}</style><script src="{root}ai-config.js"></script>')
    return f'<!doctype html><html lang="en" data-mod="{k}"><head>{head}</head><body>{body(m)}<script src="{v("atlas.js")}"></script><script src="{v(run)}"></script>{start}<script>LANG.start()</script></body></html>\n'


HOSTED = r"""<script>
/* The whole suite in one page. The module comes from the link (#weather), or from the last one opened in this tab. Moving to another
   module reloads the page with it, so each one starts clean. */
window.ATLAS_HOSTED = true; window.ATLAS_ROOT = ''; window.ATLAS_DATA_BASE = 'data/'; window.ATLAS_PICS_URL = 'pics/'; window.PROBABLE_MEDIA_FORMATS = ['webp']; window.PROBABLE_3D_URL = 'probable-3d.js';
(() => {
  const P = /*PAGES*/, FIRST = '/*FIRST*/', ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
  const take = u => { const m = /^#?([a-z]+)(?:--(tab|ask|at)-([A-Za-z0-9]+))?$/.exec(u || ''); return m && P[m[1]] ? m : null; };
  const m = take(ss.get('atlas-next')) || take(location.hash), last = ss.get('atlas-mod'), k = m ? m[1] : P[last] ? last : FIRST, p = P[k]; ss.set('atlas-next', null); ss.set('atlas-mod', k);
  const words = s => new TextDecoder().decode(new Uint8Array(s.match(/../g).map(h => parseInt(h, 16)))); if (m && m[2] === 'ask') window.ATLAS_ASK = words(m[3]);
  if (m) history.replaceState(null, '', m[2] === 'tab' ? '#' + m[3] : m[2] === 'at' ? '#' + encodeURIComponent(words(m[3])) : location.pathname + location.search);
  window.ATLAS_GO = u => { const q = take(u); if (!q) { if (/^#./.test(u || '')) location.hash = u; return; } if (q[1] === k && !q[2]) { scrollTo({ top: 0, behavior: 'smooth' }); return; } ss.set('atlas-next', u); if (ss.get('atlas-next') !== u) try { history.replaceState(null, '', u); } catch (e) { /* storage and address both blocked */ } location.reload(); };
  addEventListener('hashchange', e => { if (take(location.hash)) { e.stopImmediatePropagation(); ATLAS_GO(location.hash); } });
  try { history.scrollRestoration = 'manual'; } catch (e) { /* sandboxed */ }   /* a new subject opens at its top, not where the last one was left */
  const r = document.documentElement; r.dataset.mod = k; ['--t1', '--t2', '--ad', '--al'].forEach((n, i) => r.style.setProperty(n, p.c[i]));
  document.write(p.h + '<script src="kit/atlas.js"><\/script><script src="kit/' + p.r + '"><\/script>' + p.s);
})();
</script>"""


def say_elsewhere(kit):
    """YouTube's player cannot run in the copies inside Claude, so their sentences about videos say where a clip plays."""
    for f in os.listdir(kit):
        if f.endswith('.js'):
            p = os.path.join(kit, f); s = open(p, encoding='utf-8').read(); t = s.replace('They play right here.', 'They open on the live site and play there.')
            if t != s: open(p, 'w', encoding='utf-8').write(t)


def hosted(files, data, out, first):
    """One folder to publish as an artifact: index.html, kit/, pics/, data/ and the 3D bundle. No AVIF, no remote pictures."""
    shutil.rmtree(out, ignore_errors=True)
    for d in ('kit/fonts', 'pics', 'data'): os.makedirs(os.path.join(out, d))
    for n, t in files.items(): open(os.path.join(out, 'kit', n), 'w', encoding='utf-8').write(t)
    for f in os.listdir(os.path.join(KIT, 'fonts')): shutil.copy(os.path.join(KIT, 'fonts', f), os.path.join(out, 'kit/fonts', f))
    for f in os.listdir(os.path.join(SITE, 'pics')):
        if f.endswith('.webp'): shutil.copy(os.path.join(SITE, 'pics', f), os.path.join(out, 'pics', f))
    shutil.copy(os.path.join(SITE, '..', 'assets/probable-3d/probable-3d.js'), out)
    # the news: nothing remote loads there, so no pictures, and no articles whose publisher asks for its reading counter; the saved
    # lists hold the newest whole articles that remain and a smaller share of headlines
    full, wanted = {}, {}
    for f in os.listdir(data):
        if f.startswith('news-full-') and not f.startswith('news-full-gu'): full[f[10:-5]] = {i: r for i, r in json.load(open(os.path.join(data, f), encoding='utf-8'))['a'].items() if not r.get('px')}
    for f in sorted(os.listdir(data)):
        if not f.endswith('.json') or f in ('mod-status.json',) or f.startswith('news-full-'): continue
        j = json.load(open(os.path.join(data, f), encoding='utf-8'))
        if f.startswith('news'):
            own = {'news.json': 'atlas'}.get(f, f[7:-5] if f.startswith('news-m-') else ''); W, H = [], []
            for x in j.get('items', []):
                k = x.get('ff') or own; whole = x.get('fx') and x['id'] in full.get(k, {})
                if x.get('fx') and not whole: continue
                (W if whole else H).append({q: v for q, v in x.items() if q != 'img'})
                if whole and len(W) <= 30: wanted.setdefault(k, set()).add(x['id'])
            j['items'] = sorted(W[:30] + H[:20], key=lambda x: x.get('d') or '', reverse=True)
        json.dump(j, open(os.path.join(out, 'data', f), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    for k, ids in wanted.items(): json.dump({'a': {i: full[k][i] for i in ids}}, open(os.path.join(out, 'data', f'news-full-{k}.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    P = {m['k']: {'h': body(m), 'r': script(m['k']), 's': starter(m['k']), 'c': [m['t1'], m['t2'], m['ad'], m['al']]} for m in mods() if script(m['k']) in files}
    one = next(m for m in mods() if m['k'] == first); e = html.escape
    about = f"{DESC[first]} This page also holds the rest of Probable Atlas: twelve subjects from the economy, markets, weather, food, health, politics and more, an insights reel, and Mercator, an AI guide that answers from the data."
    js = HOSTED.replace('/*PAGES*/', json.dumps(P, ensure_ascii=False).replace('</', '<\\/')).replace('/*FIRST*/', first)
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(
        f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(title_of(one))}</title>\n'
        f'<meta name="claude:search" content="{e(about[:590])}">\n{BOOT}<link rel="stylesheet" href="kit/atlas.css"></head><body>{js}</body></html>\n')
    say_elsewhere(os.path.join(out, 'kit'))
    n = [os.path.join(r, f) for r, _, fs in os.walk(out) for f in fs]; print('hosted copy:', len(n), 'files,', round(sum(map(os.path.getsize, n)) / 1e6, 1), 'MB, opens at', first)


if __name__ == '__main__':
    files, ver = bundle(); done = []
    for m in mods():
        if script(m['k']) not in files: continue
        d = os.path.join(SITE, m['slug']); os.makedirs(d, exist_ok=True)
        with open(os.path.join(d, 'index.html'), 'w', encoding='utf-8') as f: f.write(page(m, ver))
        done.append(m['k'])
    os.makedirs(os.path.join(SITE, 'livechart'), exist_ok=True); open(os.path.join(SITE, 'livechart', 'index.html'), 'w', encoding='utf-8').write(read('chart.html'))   # TradingView's chart, in a page of its own
    os.makedirs(os.path.join(SITE, 'player'), exist_ok=True); open(os.path.join(SITE, 'player', 'index.html'), 'w', encoding='utf-8').write(read('player.html'))   # the one page the installed apps play videos through
    # the offline worker lists every page and file of this build, and its version changes with them
    shell = ['/probable-atlas/' + m['slug'] for m in mods() if m['k'] in done] + [f'/probable-atlas/kit/{n}?v={ver[n]}' for n in files] + ['/probable-atlas/kit/fonts/' + f for f in sorted(os.listdir(os.path.join(KIT, 'fonts'))) if f.endswith('.woff2') and '-ext' not in f] + ['/probable-atlas/manifest.webmanifest', '/probable-atlas/icons/atlas-192.png', '/probable-atlas/icons/atlas-512.png', '/probable-atlas/ai-config.js', '/probable-atlas/pics/mercator-face.webp']
    shell.sort(key=lambda u: not u.endswith('/app/'))
    with open(os.path.join(SITE, 'sw.js'), 'w', encoding='utf-8') as f: f.write(read('sw.js').replace('__VER__', hashlib.sha1(''.join(ver[n] for n in files).encode()).hexdigest()[:8]).replace('__SHELL__', json.dumps(shell)))
    print('bundle', {n: round(len(t.encode()) / 1024) for n, t in files.items()}, 'KB; pages', done)
    if '--hosted' in sys.argv:
        i = sys.argv.index('--hosted'); hosted(files, sys.argv[i + 1], sys.argv[i + 2], sys.argv[i + 3] if len(sys.argv) > i + 3 else 'home')
