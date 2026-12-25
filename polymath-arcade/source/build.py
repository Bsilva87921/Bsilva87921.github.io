#!/usr/bin/env python3
"""Build Polymath Arcade from src/:
   $PA_APP_DIR (default app/)      the installable app: index.html, manifest, service worker, icons, pics
   dist/preview/index.html         the same page for the private preview (no service worker, no Ask AI script)
   dist/polymath-arcade-app.zip    the app folder, ready for any static host
   test/logic.js                   everything but boot.js, for the logic tests
In the site repo: cd polymath-arcade/source && PA_APP_DIR=.. python3 build.py"""
import hashlib, json, os, shutil, zipfile
from pathlib import Path

ROOT = Path(__file__).parent; SRC = ROOT / "src"; APP = Path(os.environ.get("PA_APP_DIR") or ROOT / "app").resolve()
CSS = ["fonts.css", "tokens.css", "base.css", "shell.css", "play.css", "games2.css", "tour.css", "app.css"]
JS = ["core.js", "catalog.js", "pics.js", "fx.js", "depth.js", "glass.js", "host.js", "learn.js", "views.js", "science.js", "brand.js", "tour.js", "app.js",
      "games_brain_math.js", "games_lang_sci.js", "games_phys_code.js", "games_money.js", "games_world.js", "banks.js", "atlas.js", "words.js", "g_brain.js", "g_mathphys.js", "g_world.js", "g_code.js", "g_money.js", "g_words.js", "boot.js"]
DESC = "42 games and 2,100 levels across math, science, coding, money, language and the real world. A Probable app by Bruno Silva."
APP_HEAD = f"""<meta name="theme-color" content="#f3f1ec" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0f141c" media="(prefers-color-scheme: dark)">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Polymath">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:title" content="Polymath Arcade">
<meta property="og:description" content="{DESC}">
<meta property="og:url" content="https://bsilva87921.github.io/polymath-arcade/">
<meta property="og:image" content="https://bsilva87921.github.io/polymath-arcade/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="https://bsilva87921.github.io/polymath-arcade/">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" sizes="32x32" href="icons/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">
<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">
<meta name="pa-build" content="__BUILD__">
<script>window.PA_APP = true;</script>"""
SPLASH = """<div id="splash" aria-hidden="true"><div class="sp-mark"></div><div class="sp-word"><strong>Polymath Arcade</strong><small>A Probable app by Bruno Silva</small></div></div>"""
ASK = '<script src="../assets/ask-ai/ask-ai.js" data-hide-on="in-game" defer></script>'
icon = lambda n, s, p="any": {"src": f"icons/{n}.png", "sizes": f"{s}x{s}", "type": "image/png", "purpose": p}
cut = lambda name, short, url: {"name": name, "short_name": short, "url": url, "icons": [{"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png"}]}
MANIFEST = {"name": "Polymath Arcade · Probable", "short_name": "Polymath", "description": DESC, "id": "./", "start_url": "./", "scope": "./", "display": "standalone", "display_override": ["standalone", "minimal-ui"], "orientation": "any",
    "background_color": "#f3f1ec", "theme_color": "#f3f1ec", "lang": "en-US", "dir": "ltr", "categories": ["games", "education", "productivity"],
    "icons": [icon("icon-192", 192), icon("icon-512", 512), icon("maskable-192", 192, "maskable"), icon("maskable-512", 512, "maskable")],
    "shortcuts": [cut("Today", "Today", "./#today"), cut("All games", "Games", "./#games"), cut("Your progress", "You", "./#you")]}

SEARCH = '<meta name="claude:search" content="Polymath Arcade is a collection of 42 brain-training games with 50 levels each, covering memory, math, physics, chemistry, coding, SQL, money, economics, geography, history and English. A player takes a daily ten-question challenge, follows a short workout, climbs a level map and reviews missed questions. It has a calm, lifelike look: rendered objects, frosted glass, navy, warm stone and brass, in light, paper and dark themes. Other names: brain games app, educational arcade, learning games.">\n'   # only in the private preview

def main():
    css = "\n".join((SRC / f).read_text(encoding="utf-8") for f in CSS if (SRC / f).exists()); js = "\n".join((SRC / f).read_text(encoding="utf-8") for f in JS if (SRC / f).exists())
    assert "</script" not in js.lower(), "script must not contain a closing script tag"
    html = (SRC / "index.html").read_text(encoding="utf-8").replace("/*__CSS__*/", css).replace("/*__JS__*/", js)
    prev = ROOT / "dist" / "preview"; prev.mkdir(parents=True, exist_ok=True)
    page = html.replace("</title>\n", "</title>\n" + SEARCH, 1).replace("<!--__APP_HEAD__-->\n", "").replace("<!--__SPLASH__-->\n", "").replace("<!--__ASK__-->\n", ""); (prev / "index.html").write_text(page, encoding="utf-8")
    (ROOT / "test").mkdir(exist_ok=True); (ROOT / "test" / "logic.js").write_text("\n".join((SRC / f).read_text(encoding="utf-8") for f in JS if f != "boot.js" and (SRC / f).exists()), encoding="utf-8")
    APP.mkdir(exist_ok=True); app = html.replace("<!--__APP_HEAD__-->", APP_HEAD).replace("<!--__SPLASH__-->", SPLASH).replace("<!--__ASK__-->", ASK)
    man = dict(MANIFEST); shots = [("wide.jpg", "1280x800", "wide", "Today: the daily challenge and a workout picked for you"), ("wide-games.jpg", "1280x800", "wide", "The whole library, 42 games"),
        ("narrow.jpg", "780x1688", "narrow", "Today: the daily challenge and a workout picked for you"), ("narrow-games.jpg", "780x1688", "narrow", "42 games in ten subjects"), ("narrow-levels.jpg", "780x1688", "narrow", "A 50-level journey in every game"), ("narrow-play.jpg", "780x1688", "narrow", "Laser Lab, level 17")]
    man["screenshots"] = [{"src": f"screenshots/{n}", "sizes": s, "type": "image/jpeg", "form_factor": f, "label": l} for n, s, f, l in shots if (APP / "screenshots" / n).exists()]
    (APP / "manifest.webmanifest").write_text(json.dumps(man, indent=2, ensure_ascii=False), encoding="utf-8")
    pics = sorted(p.name for p in (APP / "pics").glob("*.webp")); h = hashlib.sha256(app.encode())
    for n in pics: h.update(n.encode()); h.update(str((APP / "pics" / n).stat().st_size).encode())
    ver = h.hexdigest()[:10]; app = app.replace("__BUILD__", ver); (APP / "index.html").write_text(app, encoding="utf-8")   # the page carries its version, so the worker can tell it is saving the right one
    small = [f"./pics/{n}" for n in pics if n.endswith(("-ds.webp", "-ns.webp", "-z.webp")) or n.startswith("hero_p")]; big = [f"./pics/{n}" for n in pics if f"./pics/{n}" not in small]
    sw = (SRC / "sw.js").read_text(encoding="utf-8").replace("__VERSION__", ver).replace("/*__PICS__*/[]", json.dumps(small)).replace("/*__BIG__*/[]", json.dumps(big)); (APP / "sw.js").write_text(sw, encoding="utf-8")
    if (SRC / "APP_README.md").exists(): shutil.copy(SRC / "APP_README.md", APP / "README.md")
    z = ROOT / "dist" / "polymath-arcade-app.zip"
    with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as f:
        for p in sorted(APP.rglob("*")):
            if p.is_file() and "source" not in p.relative_to(APP).parts and p.name != ".nojekyll": f.write(p, Path("polymath-arcade") / p.relative_to(APP))
    print(f"app page {len(app)/1024:.0f} KB, {len(pics)} pictures {sum((APP/'pics'/n).stat().st_size for n in pics)/1048576:.1f} MB, zip {z.stat().st_size/1048576:.1f} MB, version {ver}")

if __name__ == "__main__": main()
