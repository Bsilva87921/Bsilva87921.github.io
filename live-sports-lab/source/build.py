#!/usr/bin/env python3
"""Build the Probable Sports Lab: the lab itself, Learn and the data hub, on the parts it shares with Probable Atlas.

  python3 build.py                             pages, bundles and the offline worker, written into live-sports-lab/
  python3 build.py --hosted <data dir> <out>   the copy inside Claude: the three pages in one, with the data saved beside it
Run probable-atlas/source/build_suite.py first when the shared parts (kit-*.js, atlas-engine.js, glass.css) have changed: the pages load
that bundle (probable-atlas/kit/atlas.js and atlas.css) and add their own (live-sports-lab/kit). src/sp-conf.js tells the shared parts
how this site differs; src/01 to 20 are the lab's engine; words/ holds the plain words, the glossary and the lessons."""
import hashlib, html, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(HERE, 'src'); SITE = os.path.dirname(HERE); KIT = os.path.join(SITE, 'kit'); WORDS = os.path.join(HERE, 'words')
ATLAS = os.path.join(HERE, '..', '..', 'probable-atlas'); sys.path.insert(0, os.path.join(ATLAS, 'source')); sys.dont_write_bytecode = True
import build_suite as A
LIVE = 'https://bsilva87921.github.io/live-sports-lab/'; e = html.escape
ENGINE = ['01-models.js', '02-snapshot.js', '03-core.js', '04-charts.js', '05-tableviz.js', '06-box.js', '07-guide.js', '08-titles.js', '09-stats.js', '10-stats-indiv.js', '11-scenarios.js', '12-views.js', '13-track.js', '15-chat-sports.js', '16-arena.js', '17-insights.js', '18-app.js', '19-extras.js', '20-bento.js']
read = lambda f, b=SRC: open(os.path.join(b, f), encoding='utf-8').read()
sha = lambda t: hashlib.sha1(t.encode()).hexdigest()[:8]


# ---------- the lab's own styles, kept to the lab: everything inside .sp, over the shared styles, which sit in a layer below ----------
KEEP = ['svg', 'svg *', 'img', 'picture', 'source', 'canvas', 'video', 'iframe'] + [f'[class*="{p}"]' for p in ('mx-', 'px3d', 'fav-', 'kx-', 'ag-', 'vd-', 'vs-', 'rs-', 'lu-')] + ['.pl', '.pl *', '.pl-x', '.pl-x *', '.pl-t', '.pl-n', '.gl-t', '.gl-q', '.gl-q *', '.xw-b', '.xw-b *', '.sp-cm', '.sp-cm *', '[class*="kx-"] *', '[class*="vd-"] *', '[class*="fav-"] *']


def scoped(css):
    frames = re.findall(r'@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', css); css = re.sub(r'@keyframes\s+[\w-]+\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', css)
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    css = re.sub(r'@media\s*\([^{]*\)\s*\{\s*:root(?::not\(\[data-theme="light"\]\))?\s*\{[^{}]*\}\s*\}', '', css); css = re.sub(r'(?<![\w\]) ]):root(?:\[data-theme="dark"\])?\s*\{[^{}]*\}', '', css); css = re.sub(r'(?m)^(?:html,body|body|html)\s*\{[^{}]*\}', '', css)
    css = re.sub(r'((?:^|[{},])\s*)((?::root|html)(?:\[[^\]]*\]|:not\(\[[^\]]*\]\))*)\s+(?=[^,{])', r'\1\2 & ', css)   # ".x under a theme" keeps its place outside .sp
    return ':where(.sp) :where(*:not(' + ','.join(KEEP) + ')){all:revert}\n:where(.sp){\n' + css + '\n}\n' + '\n'.join(frames)


def styles(): return A.minify(read('skin.css').replace('/*SCOPED*/', scoped(read('style.css') + '\n' + read('fx.css'))) + '\n' + read('sp-learn.css'), 'css')


# ---------- pages ----------
DESC = {'lab': 'Live scores, chances to win and what-ifs for 13 leagues, tennis, golf and UFC, with standings, stats, highlights and every number explained.', 'learn': 'Every sport from zero: how each game works, what the numbers mean, video lessons, short explainers and practice.', 'hub': 'Every league, team and season in numbers: charts, statistics, links and tested forecasts, free to download.'}
TITLE = {'lab': 'Probable Sports Lab', 'learn': 'Probable Sports Lab Learn', 'hub': 'Probable Sports Lab data hub'}
BOOT = A.BOOT.replace("localStorage.getItem('atlas-theme')", "localStorage.getItem('probable-theme')")
ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%2316243a'/%3E%3Cg fill='none' stroke='%23b1c6e2' stroke-width='2'%3E%3Ccircle cx='16' cy='16' r='9.500'/%3E%3Cpath d='M7 12.700c4 2.300 14 2.300 18 0M7 19.300c4-2.300 14-2.300 18 0M16 6.500v19'/%3E%3C/g%3E%3C/svg%3E"
FOOT = 'Scores and stats: ESPN public feeds, refreshed while you watch. Not affiliated with any league. Chances are estimates for learning and analysis, not betting advice.'
REFRESH = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9"/><path d="M13.5 2.5v3h-3"/></svg>'
LAB = f'''<main class="wrap" id="main"><div class="sp sp-live" id="spLive"><div class="status" id="status" role="status" aria-live="polite"><span class="dot"></span>Starting</div><button type="button" class="icon-btn" id="btn-refresh" aria-label="Refresh the scores now">{REFRESH}<span class="lbl">Refresh</span></button><button type="button" class="icon-btn" id="btn-auto" aria-pressed="true">Auto-refresh on</button></div>
<div class="sp" id="spTop"></div>
<div class="sp railbar" id="spRail"><div class="rail" id="rail" role="toolbar" aria-label="Filter by league"></div><label class="search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="7" cy="7" r="4.6"/><path d="M10.5 10.5 14 14"/></svg><span class="sr">Find a team</span><input id="q" type="search" placeholder="Find a team" autocomplete="off" spellcheck="false"></label></div>
<div class="sp" id="spViews"><section class="view" id="view-board" aria-label="Scores"></section><section class="view" id="view-stats" aria-label="Stats" hidden></section><section class="view" id="view-lab" aria-label="What if" hidden></section><section class="view" id="view-standings" aria-label="Standings" hidden></section><section class="view" id="view-method" aria-label="How it works" hidden></section></div>
<section id="view-highlights" aria-label="Highlights" hidden></section><section id="view-news" aria-label="News" hidden></section></main>'''


def body(k):
    t = '<a class="skip" href="#main">Skip to the content</a><div id="agHead"></div><section id="agReel"></section>' + A.BAR.format(scope='') + (LAB if k == 'lab' else '<main class="wrap" id="main"><div class="loading">Loading</div></main>')
    t += f'<footer class="foot"><div class="wrap"><span><a href="https://bsilva87921.github.io/">Probable Sports Lab by Bruno Silva</a>. {e(FOOT)}</span><span><a href="https://bsilva87921.github.io/#projects">Portfolio</a>, <a href="https://www.linkedin.com/in/brunosilva1987" target="_blank" rel="noopener">LinkedIn</a>, <a href="https://github.com/Bsilva87921/bsilva87921.github.io/tree/main/live-sports-lab" target="_blank" rel="noopener">source on GitHub</a></span></div></footer>'
    return t + A.SHELL_END + ('<div class="sp"><div class="drawer" id="spDrawer" hidden></div><div class="tip" id="spTip" role="tooltip" hidden></div></div>' if k == 'lab' else '')


def page(k, slug, run, ver, aver):
    root = '../' if slug else ''; at = root + '../probable-atlas/kit/'; v = lambda n: f'{root}kit/{n}?v={ver[n]}'; url = LIVE + slug; css = f'{at}atlas.css?v={aver["atlas.css"]}'
    look = f'<style>@import url("{css}") layer(atlas);</style><link rel="stylesheet" href="{v("sports.css")}">' if k == 'lab' else f'<link rel="stylesheet" href="{css}"><link rel="stylesheet" href="{v("pages.css")}">'
    m = dict(learn=('#2c384a', '#0d1520', '#d8c6a3', '#5e4a20'), hub=('#2a3848', '#0c1520', '#bbcaac', '#445732')).get(k, ('#293747', '#0b1420', '#b1c6e2', '#1f3f6b')); img = LIVE + f'pics/{k}-og.jpg'
    head = (f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(TITLE[k])}</title><meta name="description" content="{e(DESC[k])}"><link rel="canonical" href="{url}">'
            f'<meta property="og:title" content="{e(TITLE[k])}"><meta property="og:description" content="{e(DESC[k])}"><meta property="og:type" content="website"><meta property="og:url" content="{url}"><meta property="og:image" content="{img}"><meta name="twitter:card" content="summary_large_image">'
            f'<link rel="manifest" href="{root}manifest.webmanifest"><link rel="icon" href="{ICON}"><link rel="apple-touch-icon" href="{root}icons/sports-apple-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Sports Lab"><meta name="theme-color" content="{m[1]}">'
            f"{BOOT}<script>window.ATLAS_ROOT='{root}';window.LANG_CONF={{nocountry:1}}</script>"
            f'<link rel="preload" as="font" type="font/woff2" href="{at}fonts/libre-caslon-condensed.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="{at}fonts/public-sans.woff2" crossorigin>{look}'
            f'<style>:root{{--t1:{m[0]};--t2:{m[1]};--ad:{m[2]};--al:{m[3]}}}</style><script src="{root}../probable-atlas/ai-config.js"></script>')
    start = '' if k == 'lab' else f"<script>ATL.start('{k}')</script>"
    return f'<!doctype html><html lang="en" data-mod="{k}"><head>{head}</head><body>{body(k)}<script src="{v("conf.js")}"></script><script src="{at}atlas.js?v={aver["atlas.js"]}"></script><script src="{v(run)}"></script>{start}<script>LANG.start()</script></body></html>\n'


def hosted(data, out):
    """One folder to publish as an artifact. Nothing outside it loads there, so the board shows the saved games, videos open on YouTube, and
    the news keeps only what may be shown whole and a few headlines."""
    shutil.rmtree(out, ignore_errors=True)
    for d in ('kit/fonts', 'pics', 'data', 'photos'): os.makedirs(os.path.join(out, d))
    for n in ('atlas.js', 'atlas.css'): shutil.copy(os.path.join(A.KIT, n), os.path.join(out, 'kit', n))
    for f in os.listdir(KIT): shutil.copy(os.path.join(KIT, f), os.path.join(out, 'kit', f))
    for f in os.listdir(os.path.join(A.KIT, 'fonts')): shutil.copy(os.path.join(A.KIT, 'fonts', f), os.path.join(out, 'kit/fonts', f))
    for f in os.listdir(os.path.join(SITE, 'pics')):
        if f.endswith('.webp'): shutil.copy(os.path.join(SITE, 'pics', f), os.path.join(out, 'pics', f))
    top = os.path.join(SITE, '..', 'assets'); shutil.copy(os.path.join(top, 'probable-3d/probable-3d.js'), out)
    for f in os.listdir(os.path.join(top, 'photos')):
        if re.match(r'(stadium-lights-\d+|(baseball-night|basketball-hoop|fight-ring|golf-flag|hockey-play|soccer-ball|tennis-aerial)-(480|960))\.webp$', f): shutil.copy(os.path.join(top, 'photos', f), os.path.join(out, 'photos', f))
    full = {}
    for f in sorted(os.listdir(data)):
        if f.startswith('news-full-') and f.endswith('.json'): full.update({i: r for i, r in json.load(open(os.path.join(data, f), encoding='utf-8'))['a'].items() if not r.get('px')})
    for f in sorted(os.listdir(data)):
        if not f.endswith('.json') or f.startswith('news-full-'): continue
        j = json.load(open(os.path.join(data, f), encoding='utf-8'))
        if f == 'news.json':
            W = [{q: v for q, v in x.items() if q != 'img'} for x in j['items'] if x.get('fx') and x['id'] in full][:30]; H = [{q: v for q, v in x.items() if q != 'img'} for x in j['items'] if not x.get('fx')][:40]
            j['items'] = sorted(W + H, key=lambda x: x.get('d') or '', reverse=True); json.dump({'a': {x['id']: full[x['id']] for x in W}}, open(os.path.join(out, 'data/news-full-sports.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
        json.dump(j, open(os.path.join(out, 'data', f), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    tone = lambda k: dict(learn=['#2c384a', '#0d1520', '#d8c6a3', '#5e4a20'], hub=['#2a3848', '#0c1520', '#bbcaac', '#445732']).get(k, ['#293747', '#0b1420', '#b1c6e2', '#1f3f6b'])
    look = lambda k: '<style>@import url("kit/atlas.css") layer(atlas);</style><link rel="stylesheet" href="kit/sports.css">' if k == 'lab' else '<link rel="stylesheet" href="kit/atlas.css"><link rel="stylesheet" href="kit/pages.css">'
    P = {k: {'h': look(k) + body(k) + '<script src="kit/conf.js"></script>', 'r': k + '.js', 's': '' if k == 'lab' else f"<script>ATL.start('{k}')</script>", 'c': tone(k)} for k in ('lab', 'learn', 'hub') if os.path.exists(os.path.join(KIT, k + '.js'))}
    js = A.HOSTED.replace("window.ATLAS_HOSTED = true;", "window.ATLAS_HOSTED = true; window.LANG_CONF = { nocountry: 1 }; window.PROBABLE_PHOTOS_URL = 'photos/';").replace('/*PAGES*/', json.dumps(P, ensure_ascii=False).replace('</', '<\\/')).replace('/*FIRST*/', 'lab')
    about = DESC['lab'] + ' This page also holds Learn, which teaches every sport from zero, and a data hub for 17 leagues and tours, with Scout, a guide that answers from the data.'
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>{e(TITLE["lab"])}</title>\n<meta name="claude:search" content="{e(about[:590])}">\n{BOOT}</head><body>{js}</body></html>\n')
    A.say_elsewhere(os.path.join(out, 'kit'))
    n = [os.path.join(r, f) for r, _, fs in os.walk(out) for f in fs]; print('hosted copy:', len(n), 'files,', round(sum(map(os.path.getsize, n)) / 1e6, 1), 'MB')


def main():
    os.makedirs(KIT, exist_ok=True); aver = {n: sha(read(n, A.KIT)) for n in ('atlas.css', 'atlas.js')}; files = {}
    import build_words; W = build_words.build()
    files['sports.css'] = styles(); files.update(W['files']); vers = W['vers']; reels = A.minify('\n'.join(A.read(f) for f in ('kit-fx.js', 'kit-film.js', 'kit-say.js', 'kit-metric.js')) + '\n' + read('sp-concepts.js').replace('__TALK__', json.dumps(A.talk(os.path.join(HERE, 'words', 'talk.txt')), ensure_ascii=False, separators=(',', ':'))) + '\n' + A.read('kit-reels.js'), 'js') if os.path.exists(os.path.join(SRC, 'sp-concepts.js')) else read('reels.js', A.KIT); files['reels.js'] = reels
    names = re.findall(r"^    '([^']+)': \{ q:", read('sp-concepts.js'), re.M) if os.path.exists(os.path.join(SRC, 'sp-concepts.js')) else []
    files['conf.js'] = A.minify(read('sp-pics.js') + read('sp-conf.js') + f'\nObject.assign(window.SUITE_CONF,{json.dumps(dict(**(dict(hub=1) if os.path.exists(os.path.join(SRC, 'sp-hub.js')) else dict(hub=0, order=['lab', 'learn'])), learnVer=vers["learn"], readsVer=vers["reads"], reelsVer=sha(reels), concepts=names), ensure_ascii=False)});', 'js')
    book = f'PLAIN.book({json.dumps(W["book"], ensure_ascii=False, separators=(",", ":"))});'; pre = lambda k: book + (f'PLAIN.data({json.dumps(W["plain"][k], ensure_ascii=False, separators=(",", ":"))});\n' if k in W['plain'] else '\n')
    files['lab.js'] = A.minify(pre('lab') + '\n'.join(read(f) for f in ENGINE + [f for f in ('sp-video.js', 'sp-cols.js') if os.path.exists(os.path.join(SRC, f))] + ['sp-shell.js']).replace('__COLS__', json.dumps(W.get('cols', {}), ensure_ascii=False, separators=(',', ':'))), 'js')
    pages = [('lab', '', 'lab.js')]
    # Learn is the Atlas's own page with this site's words; the data hub is the lab's own
    run = dict(learn=[read('sp-primer.js'), read('sp-learn.js'), A.read('mod-learn.js')], hub=[read(f) for f in ('sp-hub.js', 'sp-hub-2.js', 'sp-hub-3.js') if os.path.exists(os.path.join(SRC, f))])
    for k in ('learn', 'hub'):
        if run[k]: files[k + '.js'] = A.minify(pre(k) + '\n'.join(run[k]), 'js'); pages.append((k, k + '/', k + '.js'))
    files['pages.css'] = A.minify(read('sp-learn.css') + (read('sp-hub.css') if os.path.exists(os.path.join(SRC, 'sp-hub.css')) else ''), 'css')
    ver = {n: vers['learn'] if n in ('glossary.json', 'lessons.json', 'tell.json') else sha(t) for n, t in files.items()}
    for n, t in files.items(): open(os.path.join(KIT, n), 'w', encoding='utf-8').write(t)
    for k, slug, run in pages: os.makedirs(os.path.join(SITE, slug), exist_ok=True); open(os.path.join(SITE, slug, 'index.html'), 'w', encoding='utf-8').write(page(k, slug, run, ver, aver))
    # the service worker: a new version whenever anything it keeps has changed
    shell = ['/live-sports-lab/'] + [f'/live-sports-lab/{s}' for _, s, _ in pages if s] + [f'/live-sports-lab/{x}' for x in ('manifest.webmanifest', 'icons/sports-192.png', 'icons/sports-512.png', 'pics/scout-face.webp')] + [f'/live-sports-lab/kit/{n}?v={ver[n]}' for n in files if n not in ('reads.json',)] + [f'/probable-atlas/kit/{n}?v={aver[n]}' for n in aver] + ['/probable-atlas/kit/fonts/libre-caslon-condensed.woff2', '/probable-atlas/kit/fonts/public-sans.woff2', '/assets/probable-3d/probable-3d.js?v=4', '/probable-atlas/ai-config.js']
    open(os.path.join(SITE, 'sw.js'), 'w', encoding='utf-8').write(read('sw.js').replace('__V__', 'sports-' + sha(json.dumps(ver, sort_keys=True) + json.dumps(aver, sort_keys=True))).replace('__SHELL__', json.dumps(shell)))
    print('bundle', {n: round(len(t.encode()) / 1024) for n, t in files.items()}, 'KB; pages', [p[0] for p in pages])


if __name__ == '__main__':
    main()
    if '--hosted' in sys.argv: i = sys.argv.index('--hosted'); hosted(sys.argv[i + 1], sys.argv[i + 2])
