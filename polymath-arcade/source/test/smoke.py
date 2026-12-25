#!/usr/bin/env python3
"""Plays every game to its results screen, once to win and once to lose, on a hand-wound clock.
   Serve the site first:  python3 -m http.server 8765
   then:  python3 test/smoke.py [ids|all] [levels, like 1,23,50] [win|lose|both] [folder for screenshots]"""
import sys, os, time, json
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).parent; URL = os.environ.get("SMOKE_URL", "http://127.0.0.1:8765/polymath-arcade/"); A = sys.argv[1:] + [None] * 4
ids = A[0] or "all"; levels = [int(x) for x in (A[1] or "6").split(",")]; modes = {"win": [True], "lose": [False], "both": [True, False]}[A[2] or "both"]; shots = A[3]
W, H, THEME = int(os.environ.get("W", 390)), int(os.environ.get("H", 844)), os.environ.get("THEME", "light"); LUCK = ("launch", "market", "tycoon", "estimate")
STEP = {"echo": 120, "orbs": 200, "glance": 60, "robot": 500, "launch": 400, "hunt": 900, "memory": 90, "scramble": 80, "budget": 300}
PLAY = """([g, lvl, win, step]) => { AP.reset(); if (g === 'daily') startDaily(); else if (g === 'review') openGame('review'); else openGame(g, { lvl }); VC.run(120); let k = 0, st = 'play'; const t = VC.now; while (st !== 'done' && k < 2500) { st = AP.tick(g, win); VC.run(step); k++; } VC.run(2600);
  const m = document.querySelector('.rs-score'); return m ? { title: document.querySelector('.rs-h h2').textContent, stars: document.querySelectorAll('.stars-row svg.on').length, score: m.querySelector('b').textContent, secs: Math.round((VC.now - t) / 1000), sum: [...document.querySelectorAll('.res-stats div')].map(d => d.firstChild.textContent + ' ' + d.lastChild.textContent).join(' | ') } : null; }"""
errors, rows = [], []
with sync_playwright() as p:
    b = p.chromium.launch(); c = b.new_context(viewport={"width": W, "height": H}, color_scheme=THEME, service_workers="block", has_touch=W < 700, device_scale_factor=1.5 if shots else 1); pg = c.new_page(); pg.set_default_timeout(120000)
    pg.on("pageerror", lambda e: errors.append("page: " + str(e)[:300])); pg.on("console", lambda m: errors.append("console: " + m.text[:300]) if m.type == "error" else None)
    pg.add_init_script(HERE.joinpath("clock.js").read_text()); pg.add_init_script("try{ if(!localStorage.getItem('polymath-arcade-v1')) localStorage.setItem('polymath-arcade-v1',JSON.stringify({v:3,tour:1,name:'Bruno',sound:false})) }catch(e){}"); pg.goto(URL); pg.evaluate("VC.run(1500)"); pg.evaluate(HERE.joinpath("players.js").read_text())
    todo = pg.evaluate("GAMES.map(g=>g.id)") if ids == "all" else ids.split(",")
    for g in todo:
        for lvl in levels:
            for win in modes:
                n = len(errors); t = time.time(); r = None
                try: r = pg.evaluate(PLAY, [g, lvl, win, STEP.get(g, 160)])
                except Exception as e: errors.append(f"player {g} level {lvl}: {str(e)[:420]}")
                ok = bool(r) and len(errors) == n and (r["stars"] >= 1 if win and g not in LUCK else True) and (win or r["stars"] <= 2)
                rows.append((g, lvl, win, ok, r)); print(f"{'ok ' if ok else 'BAD'} {g:10s} L{lvl:<2d} {'win ' if win else 'lose'} {time.time()-t:5.1f}s", json.dumps(r, ensure_ascii=False) if r else "no results", errors[n:n + 2] if len(errors) > n else "", flush=True)
                if shots and r: pg.wait_for_timeout(500); pg.screenshot(path=f"{shots}/r-{g}-{lvl}-{'win' if win else 'lose'}.png")
                pg.evaluate("closeGame(); VC.run(300)")
    s = pg.evaluate("({xp:S.xp,rounds:S.stats.rounds,levels:S.stats.levels,badges:Object.keys(S.badges).length,deck:S.deck.length,hold:Object.keys(S.hold).length})"); b.close()
bad = [r for r in rows if not r[3]]; print("state", s); print(f"{len(rows)-len(bad)}/{len(rows)} rounds fine,", len(errors), "errors"); [print(e) for e in errors[:12]]; sys.exit(1 if bad or errors else 0)
