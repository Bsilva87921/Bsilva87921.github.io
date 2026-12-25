#!/usr/bin/env python3
"""Subset Inter (variable: weight and optical size) and JetBrains Mono to the characters the app uses, and write
src/fonts.css with both inlined as woff2, so the app looks the same everywhere and needs no font server.
Usage: make_fonts.py <InterVariable.woff2> <JetBrainsMono-Medium.woff2>   (npm: inter-ui, @fontsource/jetbrains-mono)"""
import base64, io, sys
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC = Path(__file__).resolve().parent.parent / "src"

def used():
    c = set(chr(i) for i in range(0x20, 0x7F)) | set(chr(i) for i in range(0xA0, 0x180)) | set("−×÷√²³¹₀₁₂₃₄₅₆₇₈₉πΩ°≈≤≥≠→←↑↓↺↻⇄∞∑Δµ·•…–—‘’“”′″½⅓¼¾⅔⅛⁰⁴⁵⁶⁷⁸⁹⁺⁻✓★☆")
    for f in SRC.iterdir():
        if f.suffix in (".js", ".html", ".css") and f.name not in ("fonts.css", "pics.js", "words.js", "atlas.js"): c.update(f.read_text(encoding="utf-8"))
    return "".join(sorted(x for x in c if ord(x) >= 32))

def cut(font, text, feats, limits=None):
    o = subset.Options(); o.layout_features = feats; o.hinting = False; o.notdef_outline = True; o.name_IDs = [1, 2]; o.drop_tables += ["DSIG"]
    s = subset.Subsetter(options=o); s.populate(text=text); s.subset(font)
    if limits: font = instancer.instantiateVariableFont(font, limits)
    b = io.BytesIO(); font.flavor = "woff2"; font.save(b); return b.getvalue()

text = used(); f = TTFont(sys.argv[1]); f.flavor = None
a = cut(f, text, ["kern", "liga", "calt", "ccmp", "locl", "mark", "tnum", "case", "frac", "numr", "dnom"], {"wght": (400, 700), "opsz": (14, 32)})
mono = TTFont(sys.argv[2]); mono.flavor = None
m = cut(mono, "".join(chr(i) for i in range(0x20, 0x7F)) + "−×÷→←≥≤≠…·", ["kern", "ccmp"])
b = lambda d: base64.b64encode(d).decode()
(SRC / "fonts.css").write_text(f"""/* Inter by Rasmus Andersson and JetBrains Mono by JetBrains, SIL Open Font License 1.1. Subset and inlined by tools/make_fonts.py */
@font-face{{font-family:"PA Text";font-style:normal;font-weight:400 700;font-display:block;src:url(data:font/woff2;base64,{b(a)}) format("woff2")}}
@font-face{{font-family:"PA Mono";font-style:normal;font-weight:500;font-display:block;src:url(data:font/woff2;base64,{b(m)}) format("woff2")}}
""", encoding="utf-8")
print(f"Inter {len(a)/1024:.0f} KB, mono {len(m)/1024:.0f} KB, {len(text)} characters")
