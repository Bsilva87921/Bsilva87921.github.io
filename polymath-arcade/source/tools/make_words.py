#!/usr/bin/env python3
"""Build the Word Hunt dictionary from SCOWL (the npm package wordlist-english), 3 to 8 letters, family-safe.
   python3 make_words.py <package folder> <out.js>
   Words are front-coded: a digit says how many letters to keep from the word before, then the new letters follow."""
import json, re, sys, base64
from pathlib import Path
src, out = Path(sys.argv[1]), Path(sys.argv[2])
def load(sizes):
    s = set()
    for k in sizes:
        for p in (f"english-words-{k}.json", f"american-words-{k}.json"):
            if (src / p).exists(): s |= set(json.loads((src / p).read_text()))
    return {w for w in s if re.fullmatch("[a-z]{3,8}", w)}
# words nobody wants to see in a family game; stored encoded so this file stays readable too
STEMS = base64.b64decode("ZnVjayxzaGl0LGN1bnQsYml0Y2gsd2hvcmUsc2x1dCxuaWdnLGZhZ2csZHlrZSxjb2NrLGRpY2ssdGl0dCxwaXNzLGN1bSxqaXp6LHdhbmssdHdhdCxwdXNzeSxwdXNzaWUsYXNzaG9sLGFyc2UsYmFzdGFyZCxib25lcixib29iLHRpdHMscHJpY2ssc2VtZW4scGVuaXMscGVuaXNlcyx2YWdpbixhbmFsLGFudXMsYW51c2VzLHJhcGUscmFwaW4scmFwaXN0LGluY2VzdCxwb3JuLG51ZGUsbnVkaXR5LHNleCxlcm90aWMsb3JnYXNtLG9yZ3ksb3JnaWVzLHN1aWNpZCxob21vcyxsZXNibyxrcmF1dCxjaGluayxzcGljLHNwaWNzLHdldGJhY2ssa2lrZSxqYXAsamFwcyxwYWtpLHRyYW5uLHJldGFyZCxoZXJvaW4sY29jYWluLG1ldGgsbW9sZXN0LHBlZG8sbmF6aSxnZW5pdGFsLHNjcm90dW0sdGVzdGljbCxjb25kb20sZGlsZG8saG9ybnksaG9va2VyLHBpbXAsc3BlcmMsc3Blcm0sZXJlY3QsYm93ZWwsZmFydCx0dXJkLHBvb3AsY3JhcCxkYW1uLGhlbGwsYm9sbG9jayxidWdnZXIsc2hhZyxzbmF0Y2gsaG9tbyxxdWVlcixjb29uLGdvb2ssc3BhZGUsaG9ua2V5LGRhZ28sd29wLGdpbXAsc3Bhc3RpYyxuZWdyb2Vz").decode().split(",")
EXACT = set("ass asses fag fags homo homos tit tits coon coons gook gooks dago wop wops spic kike kikes jap japs hell damn damns damned slave slaves bra bras lust lusts lusty sexy sexes sexed sexier sexist sexual sexually kill kills killed killer killers murder murders semen weed drug drugs drugged opium negro negroes gypsy gypped squaw savage savages".split())
KEEP = set("cumin cumulate cummin document arsenal arsenic arsenals analog analogs analogy analyst analysts analyses analysis analyze analyzed analyzer analytic analogue spicy spicier spice spiced spices cockpit cockpits cocktail cockatoo peacock hello hellos shell shells method methods sextant sextants sextet sexton sperm hooker therapy grape grapes scrape drape trapeze japan spader spades spade raping boneless shaggy queer homonym homonyms honkey rapid rapids rapidly rapier rapiers rapine crape craped bowel bowels erect erected erecting erection erects pornographic erectile snatch snatched snatches snatcher poop titter tittered titters cocky cockle cockles cockier cocked cockade cockney cockneys cockerel dickens dickey analogous boobies trapped nudest prickle prickled prickles prickly".split())
DROP = set("erection erections erectile spade boobies rapine bowels bowel hooker sperm sperms queer queers raping snatch poop poops bullshit cybersex fagot fagots abortion abortions aborted aborting".split())
def ok(w):
    if w in EXACT or w in DROP: return False
    if w in KEEP: return True
    return not any(w.startswith(s) for s in STEMS)
common, rest = load([10, 20]), load([10, 20, 35, 40, 50]); common = sorted(filter(ok, common)); rest = sorted(w for w in rest if ok(w) and w not in set(common))
def front(ws):
    o, prev = [], ""
    for w in ws:
        k = 0
        while k < min(len(w), len(prev), 9) and w[k] == prev[k]: k += 1
        o.append(str(k) + w[k:]); prev = w
    return "".join(o)
out.write_text("/* Word list from SCOWL, copyright 2000-2016 Kevin Atkinson (see source/LICENSES.md). Made by tools/make_words.py */\n" + f"const WORD_COMMON = '{front(common)}', WORD_MORE = '{front(rest)}';\n")
print(len(common), "common,", len(rest), "more,", out.stat().st_size // 1024, "KB")
