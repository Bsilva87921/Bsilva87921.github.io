#!/usr/bin/env python3
"""Install files, offline play, routes, saved progress, players, themes, keyboard use and layout.
   Serve the site first:  python3 -m http.server 8765 -d ../..   then:  python3 test/app_test.py"""
import json, os, sys, urllib.request
from playwright.sync_api import sync_playwright
BASE = os.environ.get("APP_URL", "http://127.0.0.1:8765/polymath-arcade/"); fails, errors = [], []
def check(ok, msg, extra=""):
    print(("ok   " if ok else "FAIL ") + msg + (f"  {extra}" if extra and not ok else ""), flush=True)
    if not ok: fails.append(msg)
SEED = "try{ if(!localStorage.getItem('polymath-arcade-v1')) localStorage.setItem('polymath-arcade-v1', JSON.stringify(%s)) }catch(e){}"
WIDE = """() => { const W = document.documentElement.clientWidth, bad = []; document.querySelectorAll('body *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && r.height && (r.right > W + 1.5 || r.left < -1.5) && !e.closest('.rail,.chips,.lvmap,.q-code,.qq-w,svg,canvas,#fx,.tabbar,.toast,.resume,.pic,.hero,.sheet-scrim,[aria-hidden=true],.askai-fab,.askai-panel') && getComputedStyle(e).visibility !== 'hidden') bad.push((typeof e.className === 'string' ? e.className || e.tagName : e.tagName) + ' ' + Math.round(r.left) + '..' + Math.round(r.right)); }); return { page: document.documentElement.scrollWidth > W + 1, bad: bad.slice(0, 4) }; }"""
NAMES = """() => [...document.querySelectorAll('button, a[href], input, select, [role=button], [role=switch]')].filter(e => e.offsetParent !== null).filter(e => !(e.textContent.trim() || e.getAttribute('aria-label') || e.title || e.placeholder || (e.labels && e.labels.length) || (e.querySelector('img') || {}).alt)).map(e => e.outerHTML.slice(0, 110)).slice(0, 4)"""
man = json.loads(urllib.request.urlopen(BASE + "manifest.webmanifest").read()); check(man["display"] == "standalone" and man["start_url"] == "./", "manifest: standalone")
for ic in man["icons"] + man.get("screenshots", []): check(urllib.request.urlopen(BASE + ic["src"]).status == 200, "served " + ic["src"])
sw = urllib.request.urlopen(BASE + "sw.js").read().decode(); check("__" not in sw and "/*__" not in sw, "service worker is stamped"); check(urllib.request.urlopen(BASE + "og-image.jpg").status == 200, "share image served")
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"])
    def page(w, h, seed=None, theme="light", **kw):
        c = b.new_context(viewport={"width": w, "height": h}, color_scheme=theme, has_touch=w < 700, is_mobile=w < 700, **kw); pg = c.new_page()
        pg.on("pageerror", lambda e: errors.append("page: " + str(e)[:300])); pg.on("console", lambda m: errors.append("console: " + m.text[:240]) if m.type == "error" and "ERR_INTERNET_DISCONNECTED" not in m.text and "ask-ai" not in (m.location or {}).get("url", "") else None)
        if seed: pg.add_init_script(SEED % json.dumps(seed))
        return c, pg
    # 1. first visit, tour, offline
    c, pg = page(390, 844); pg.goto(BASE); check(pg.evaluate("!!document.getElementById('splash')"), "splash on launch"); pg.wait_for_timeout(3200); check(pg.evaluate("!document.getElementById('splash')"), "splash goes away"); check(pg.evaluate("Tour.active"), "a new player is offered the tour"); pg.evaluate("Tour.end()"); check(pg.evaluate("S.tour") == 1, "the tour is offered once")
    check(pg.evaluate("navigator.serviceWorker.ready.then(r => !!r.active)"), "service worker active"); pg.reload(); pg.wait_for_timeout(2500); check(pg.evaluate("!!navigator.serviceWorker.controller"), "worker controls the page"); pg.wait_for_timeout(2500)
    n = pg.evaluate("caches.keys().then(async k => { let n = 0; for (const x of k) n += (await (await caches.open(x)).keys()).length; return n; })"); check(n > 100, "pictures cached for offline use", str(n))
    c.set_offline(True); pg.reload(); pg.wait_for_timeout(2500); pg.evaluate("App.navTo('games')"); pg.wait_for_timeout(900); check(pg.evaluate("document.querySelectorAll('.tile').length") == 42, "offline: all 42 games listed")
    pg.evaluate("window.scrollTo(0, 900)"); pg.wait_for_timeout(1200); check(pg.evaluate("fetch('./pics/laser-ds.webp').then(r => r.ok, () => false)"), "offline: pictures load"); pg.evaluate("openGame('sudoku', { lvl: 3 })"); pg.wait_for_timeout(600); check(pg.evaluate("document.querySelectorAll('.su-c').length") == 16, "offline: a game opens"); pg.evaluate("closeGame()"); c.set_offline(False); c.close()
    # 2. routes
    for h, js in [("#games", "VIEW === 'games'"), ("#you", "VIEW === 'you'"), ("#today", "VIEW === 'today'"), ("#laser", "modalOpen() && /Laser Lab/.test(document.querySelector('.sheet').textContent)"), ("#science", "modalOpen()"), ("#profile", "VIEW === 'you'")]:
        c, pg = page(1280, 860, {"v": 3, "tour": 1}, service_workers="block"); pg.goto(BASE + h); pg.wait_for_timeout(1700); check(pg.evaluate(js), "route " + h); c.close()
    # 3. progress from the first version carries over
    old = {"name": "Bruno", "xp": 1340, "streak": 3, "bestStreak": 5, "games": {"memory": {"plays": 9, "best": 1900, "stars": 3, "diff": 5}, "robot": {"plays": 4, "best": 350, "stars": 3, "diff": 1}}, "robot": {"unlocked": 5, "stars": {"1": 3, "2": 2, "4": 3}}, "badges": {"first": "2026-11-05"}, "tour": 1, "theme": "dark"}
    c, pg = page(390, 844, old, service_workers="block"); pg.goto(BASE); pg.wait_for_timeout(1500); check(pg.evaluate("S.xp === 1340 && S.name === 'Bruno' && S.v === 3"), "old profile kept"); check(pg.evaluate("Journey.str('robot')") == "3000020000000003", "old robot stars moved to the new levels", pg.evaluate("Journey.str('robot')")); check(pg.evaluate("Journey.next('memory')") == 21, "skill already shown opens later levels"); check(pg.evaluate("document.documentElement.dataset.theme") == "dark", "old theme choice kept"); pg.reload(); pg.wait_for_timeout(900); check(pg.evaluate("Journey.done('robot')") == 3, "stars counted once after a reload")
    # 4. players
    pg.evaluate("openWho()"); pg.wait_for_timeout(700); pg.evaluate("(() => { const id = 'p2'; Players.data.list.push({ id }); Players.save(); switchPlayer(id); })()"); pg.wait_for_timeout(900); check(pg.evaluate("S.xp === 0 && Players.cur === 'p2'"), "a second player starts fresh"); pg.evaluate("switchPlayer('p1')"); pg.wait_for_timeout(700); check(pg.evaluate("S.xp") == 1340, "the first player's progress is untouched"); c.close()
    # 5. themes, pictures, keyboard
    c, pg = page(1280, 860, {"v": 3, "tour": 1, "theme": "light"}, service_workers="block"); pg.goto(BASE); pg.wait_for_timeout(1400)
    for t, k in (("dark", "-n"), ("warm", "-d"), ("light", "-d")): pg.evaluate(f"setTheme('{t}')"); pg.wait_for_timeout(1300); check(pg.evaluate("document.documentElement.dataset.theme") == t and k in pg.evaluate("picSrc('laser', true)"), f"theme {t} swaps colors and pictures")
    pg.evaluate("openGameSheet('chart' in GAME_BY_ID ? 'chart' : 'charts')"); pg.wait_for_timeout(900); pg.keyboard.press("Tab"); check(pg.evaluate("!!document.activeElement.closest('.sheet')"), "focus stays inside an open sheet"); pg.keyboard.press("Escape"); pg.wait_for_timeout(700); check(not pg.evaluate("modalOpen()"), "Escape closes a sheet")
    pg.evaluate("openGame('science')"); pg.wait_for_timeout(500); pg.keyboard.press("1"); pg.wait_for_timeout(400); check(pg.evaluate("!!document.querySelector('.q-feedback.show')"), "number keys answer a quiz"); pg.keyboard.press("Escape"); pg.wait_for_timeout(600); check(pg.evaluate("modalOpen() && CUR.paused"), "Escape pauses a game"); c.close()
    # 6. nothing spills over the edge, and every control has a name
    seed = {"v": 3, "tour": 1, "name": "Bruno Miguel Furtado", "xp": 5200, "streak": 12, "levels": {"laser": "3323"}, "domains": {"brain": 900, "math": 400}, "last": {"id": "laser", "lvl": 5}}
    for theme, (w, h) in [("light", (320, 640)), ("dark", (390, 844)), ("warm", (768, 1024)), ("light", (1280, 860)), ("dark", (1720, 980))]:
        c, pg = page(w, h, dict(seed, theme=theme), service_workers="block"); pg.goto(BASE); pg.wait_for_timeout(1500); bad = []
        for v in ("today", "games", "you"): pg.evaluate(f"App.navTo('{v}')"); pg.wait_for_timeout(700); r = pg.evaluate(WIDE); bad += [f"{v}: {r}"] if r["page"] or r["bad"] else []; m = pg.evaluate(NAMES); bad += [f"{v} unnamed: {m}"] if m else []
        for s in ("openGameSheet('trust')", "openGameSheet('estimate')", "openScience()", "openAbout()", "openReview()", "editMe()", "openWho()", "openBreathe()"): pg.evaluate(s); pg.wait_for_timeout(750); r = pg.evaluate(WIDE); bad += [f"{s}: {r}"] if r["bad"] else []; m = pg.evaluate(NAMES); bad += [f"{s} unnamed: {m}"] if m else []; pg.evaluate("closeModal()"); pg.wait_for_timeout(450)
        check(not bad, f"layout {theme} {w}x{h}", str(bad[:3])); c.close()
    b.close()
errors = [e for e in errors if "404" not in e or "ask-ai" not in e]; print("errors:", errors[:6] or "none"); print("FAILED: " + "; ".join(fails) if fails or errors else "ALL APP CHECKS PASSED"); sys.exit(1 if fails or errors else 0)
