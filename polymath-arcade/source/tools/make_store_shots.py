#!/usr/bin/env python3
"""Photograph the app for the install dialog and the portfolio card.

Serves the built app, fills it with a few weeks of made-up progress, freezes the date so every
run looks the same, and saves the pictures the manifest lists (wide 1280x800, narrow 780x1688).

    python3 tools/make_store_shots.py            all of them
    python3 tools/make_store_shots.py wide       only the ones whose name starts with "wide"
"""
import io, json, os, subprocess, sys, time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
APP = Path(os.environ.get("PA_APP_DIR") or ROOT.parent)
OUT = APP / "screenshots"
PORT = 8791
ARGS = ["--no-sandbox", "--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"]
WHEN = "2026-11-18T09:12:00"

SEED = """(() => {
  const Real = Date, shift = new Real('%s').getTime() - Real.now();
  window.Date = class extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.now() + shift); } static now() { return Real.now() + shift; } };
  const now = new Date(), key = d => { const q = new Date(now); q.setDate(q.getDate() - d); return q.getFullYear() + '-' + String(q.getMonth() + 1).padStart(2, '0') + '-' + String(q.getDate()).padStart(2, '0'); };
  const days = {}; for (let i = 0; i < 74; i++) if (i < 9 || (i * 7) %% 5) days[key(i)] = [1 + (i * 3) %% 7, 60 + (i * 53) %% 320, 300];
  const game = (plays, best, diff, ago) => ({ plays, best, stars: 3, diff, at: Date.now() - ago * 36e5, h: [[best * .5, diff - 2, 1], [best * .7, diff - 1, 2], [best, diff, 3]].map(x => [Math.round(x[0]), Math.max(1, x[1]), x[2]]) });
  try { localStorage.setItem('polymath-arcade-v1', JSON.stringify({ v: 3, tour: 1, name: '', theme: '%s', sound: false, xp: 6240, streak: 9, bestStreak: 12, lastDay: key(1), goal: { day: key(0), rounds: 1 }, days,
    domains: { brain: 1280, math: 1010, physics: 720, world: 860, coding: 940, science: 640, finance: 780, econ: 520, business: 590, english: 890 },
    games: { laser: game(12, 1840, 2, 20), sudoku: game(8, 2100, 2, 26), query: game(7, 1700, 2, 30), memory: game(14, 1520, 2, 40), globe: game(6, 1250, 1, 50), charts: game(4, 1400, 1, 60), rotate: game(5, 1380, 1, 70), robot: game(9, 1100, 2, 80), sprint: game(10, 2210, 2, 90), pin: game(5, 1600, 1, 100) },
    levels: { laser: '3333233323233323', sudoku: '33332333233', query: '3323313332', memory: '33333323333323', globe: '3233', charts: '332', rotate: '33233', robot: '33233332332', sprint: '333332333332333', pin: '3322', launch: '32', budget: '3', hunt: '332', tower: '33', matrix: '323' },
    stats: { rounds: 131, correct: 1012, answered: 1130, bestCombo: 21, levels: 104 }, badges: { first: key(70), stars3: key(61), explorer: key(44), streak3: key(6), streak7: key(2) }, last: { id: 'laser', lvl: 17 } })); } catch (e) {}
})()"""

def freeze(page):   # one still frame: no half-faded picture, no moving light
    page.evaluate("document.fonts && document.fonts.ready"); page.wait_for_timeout(1500)

def library(page):
    page.evaluate("location.hash = '#games'"); page.wait_for_timeout(900)
    for y in range(0, 1500, 300): page.evaluate(f"window.scrollTo(0, {y})"); page.wait_for_timeout(200)
    page.evaluate("window.scrollTo(0, 0)")

def play(gid, lvl, steps=""):
    def go(page):
        page.evaluate(f"openGame('{gid}', {{ lvl: {lvl} }})"); page.wait_for_timeout(900)
        if steps: page.evaluate(steps); page.wait_for_timeout(700)
    return go

def levels(gid):
    def go(page):
        page.evaluate(f"openGameSheet('{gid}')"); page.wait_for_timeout(1300)
        page.evaluate("(() => { const b = document.querySelector('.sheet-b'), h = [...b.querySelectorAll('h3')].find(x => /level/i.test(x.textContent)); b.scrollTop += h.getBoundingClientRect().top - b.getBoundingClientRect().top - 70; })()"); page.wait_for_timeout(700)
    return go

SHOTS = [  # file, wide?, theme, what to do first
    ("wide.jpg", True, "light", None), ("wide-games.jpg", True, "dark", library),
    ("narrow.jpg", False, "light", None), ("narrow-games.jpg", False, "dark", library), ("narrow-levels.jpg", False, "light", levels("laser")), ("narrow-play.jpg", False, "dark", play("laser", 17)),
]

def main():
    want = sys.argv[1:]; OUT.mkdir(parents=True, exist_ok=True)
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT), "--bind", "127.0.0.1"], cwd=APP, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(args=ARGS)
            for name, wide, theme, act in SHOTS:
                if want and not any(name.startswith(w) for w in want): continue
                kw = dict(viewport={"width": 1280, "height": 800}) if wide else dict(viewport={"width": 390, "height": 844}, device_scale_factor=2, has_touch=True, is_mobile=True)
                c = b.new_context(service_workers="block", color_scheme="dark" if theme == "dark" else "light", **kw); page = c.new_page(); bad = []
                page.on("pageerror", lambda e: bad.append(str(e))); page.add_init_script(SEED % (WHEN, theme)); page.goto(f"http://127.0.0.1:{PORT}/"); page.wait_for_timeout(2600)
                if act: act(page)
                freeze(page); im = Image.open(io.BytesIO(page.screenshot())).convert("RGB"); im.save(OUT / name, quality=84, optimize=True, progressive=True); c.close()
                print(f"{name:20} {im.size}  {(OUT / name).stat().st_size / 1024:.0f} KB", *bad)
            b.close()
    finally:
        srv.terminate()

if __name__ == "__main__":
    main()
