"""Opens the live site once in a browser and asks YouTube's own player, one clip per channel, whether it may play there."""
import json
from playwright.sync_api import sync_playwright
T = json.load(open('/tmp/test.json')); T = [('TED-Ed (control)', 'm57cimnJ7fc', '')] + T
JS = '''async L => { await new Promise(r => { const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; window.onYouTubeIframeAPIReady = r; document.head.append(s); setTimeout(r, 12000); });
  if (!window.YT || !YT.Player) return 'no api'; return Promise.all(L.map(([n, id, t]) => new Promise(res => { const d = document.createElement('div'); document.body.append(d); const o = { n, id, st: [], err: null }; let done = 0; const end = () => { if (!done) { done = 1; try { p.destroy(); } catch (e) {} res(o); } };
    const p = new YT.Player(d, { width: 320, height: 180, videoId: id, host: 'https://www.youtube-nocookie.com', playerVars: { mute: 1, autoplay: 1, playsinline: 1, origin: location.origin }, events: { onReady: e => { o.ready = 1; e.target.mute(); e.target.playVideo(); }, onStateChange: e => { o.st.push(e.data); if (e.data === 1) setTimeout(end, 600); }, onError: e => { o.err = e.data; setTimeout(end, 300); } } }); setTimeout(end, 20000); }))); }'''
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required']); p = b.new_page(viewport={'width': 1200, 'height': 900}); p.goto('https://bsilva87921.github.io/live-sports-lab/', wait_until='domcontentloaded')
    for i in range(0, len(T), 6):
        r = p.evaluate(JS, T[i:i + 6])
        if isinstance(r, str): print('player:', r); break
        for o in r: print('play', o['n'], o['id'], 'error', o['err'], 'states', o['st'][:6], flush=True)
    b.close()
