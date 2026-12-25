"""Module 10: politics and governance. Descriptive data only, with every party and country measured the same way."""
import re
from common import *
from places import iso3


def voteview(m):
    """Every Congress since 1879: seats by party and the spread of voting records (DW-NOMINATE), plus today's members."""
    r = rows(text("https://voteview.com/static/data/out/members/HSall_members.csv", tries=4, timeout=300)); log("  voteview", len(r), list(r[0])[:22])
    G = {}; cur = max(int(x["congress"]) for x in r)
    for x in r:
        c = int(x["congress"])
        if c < 46 or x["chamber"] == "President": continue
        G.setdefault((x["chamber"], c), []).append((x["party_code"], f(x.get("nominate_dim1")), x["bioname"], x["state_abbrev"], x["icpsr"]))
    out = {}
    for ch in ("House", "Senate"):
        L = []
        for c in range(46, cur + 1):
            l = G.get((ch, c), []); s = lambda p: sorted(z[1] for z in l if z[0] == p and z[1] is not None); D, R_ = s("100"), s("200"); n = lambda p: len({z[4] for z in l if z[0] == p})
            q = lambda a, t: rnd(a[min(len(a) - 1, int(len(a) * t))], 3) if a else None
            tot = len({z[4] for z in l}); L.append([c, n("100"), n("200"), tot - n("100") - n("200"), q(D, .5), q(R_, .5), q(D, .1), q(D, .9), q(R_, .1), q(R_, .9)])
        out[ch] = L
    m.o["x"]["congress"] = {"cur": cur, "d": out}
    h = {}
    for ch in ("House", "Senate"):   # distributions for a few congresses, for the drift animation
        for c in list(range(80, cur, 4)) + [cur]:
            l = G.get((ch, c), []); b = [[0] * 40, [0] * 40]
            for p, v, *_ in l:
                if v is not None and p in ("100", "200"): b[0 if p == "100" else 1][max(0, min(39, int((v + 1) / 2 * 40)))] += 1
            h[f"{ch[0]}{c}"] = b
    m.o["x"]["nominate"] = h
    m.src("voteview", "Voteview, UCLA (DW-NOMINATE)", "https://voteview.com/data", f"Congress {cur}", "Lewis, Poole, Rosenthal, Boche, Rudkin & Sonnet (2026)")
    return f"{cur}: {out['House'][-1][:4]} {out['Senate'][-1][:4]}"


def members(m):
    j = jget("https://unitedstates.github.io/congress-legislators/legislators-current.json", tries=3, timeout=90); c = {"rep": {}, "sen": {}}; cau = {}
    for x in j:
        t = x["terms"][-1]; p = t.get("caucus") or t["party"]
        if t["type"] == "rep" and t["state"] in ("DC", "PR", "GU", "VI", "AS", "MP"): continue
        c[t["type"]][p] = c[t["type"]].get(p, 0) + 1
    fem = {k: sum(1 for x in j if x["terms"][-1]["type"] == k and x["bio"].get("gender") == "F" and x["terms"][-1]["state"] not in ("DC", "PR", "GU", "VI", "AS", "MP")) for k in ("rep", "sen")}
    m.o["x"]["seats"] = {"now": c, "women": fem, "asof": TODAY.isoformat()}; m.src("legis", "unitedstates/congress-legislators", "https://github.com/unitedstates/congress-legislators", TODAY); return c


def calendar(m):
    out = []
    for y in (YEAR, YEAR + 1):
        w = jget(f"https://en.wikipedia.org/w/api.php?action=parse&page={y}_national_electoral_calendar&prop=wikitext&format=json&redirects=1", tries=3)["parse"]["wikitext"]["*"]
        w = re.sub(r"<ref[^>]*?/>|<ref.*?</ref>", "", w, flags=re.S); mon, day = None, None; M = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
        for ln in w.splitlines():
            h = re.match(r"^==+\s*(.*?)\s*==+", ln)
            if h: mon = h[1].strip() if h[1].strip() in M else ("Unknown" if "unknown" in h[1].lower() or "indetermin" in h[1].lower() or "unspec" in h[1].lower() else mon); day = None; continue
            if not ln.startswith("*"): continue
            t = re.sub(r"\{\{flag(?:icon)?\|([^}|]+)[^}]*\}\}", r"\1", ln); t = re.sub(r"\[\[(?:[^\]|]*\|)?([^\]]*)\]\]", r"\1", t); t = re.sub(r"\{\{[^}]*\}\}|'''?", "", t).strip("* ").strip()
            dm = re.match(r"^(\d{1,2})(?:[–-]\d+)?\s+(" + "|".join(M) + r")\s*:?\s*(.*)$", t)
            if dm: day = f"{y}-{M.index(dm[2]) + 1:02d}-{int(dm[1]):02d}"; t = dm[3]
            if not t: continue
            c = t.split(",")[0].split(":")[0].strip(); i = iso3(c); k = t[len(c):].strip(" ,:")
            if i and k: out.append([day or (f"{y}-{M.index(mon) + 1:02d}" if mon in M else str(y)), i, k[:90]])
    if len(out) < 20: raise RuntimeError(f"calendar {len(out)}")
    m.o["x"]["elections"] = out; m.src("wiki", "Wikipedia, national electoral calendars", f"https://en.wikipedia.org/wiki/{YEAR + 1}_national_electoral_calendar", TODAY, "CC BY-SA 4.0"); return f"{len(out)}: {out[-6:]}"


def approval(m):
    for u in ("https://api.votehub.com/polls?poll_type=approval", "https://api.votehub.com/polls?poll_type=approval&subject=Trump"):
        try:
            j = jget(u, tries=2, timeout=60); l = j if isinstance(j, list) else j.get("polls") or j.get("data") or []; log("  votehub", len(l), str(l[0])[:500] if l else str(j)[:200]); g = {}
            for p in l:
                a = {str(x.get("choice", "")).lower(): f(x.get("pct")) for x in p.get("answers", [])}; d = str(p.get("end_date") or "")[:10]
                if "approve" in a and "disapprove" in a and d and "trump" in str(p.get("subject", "")).lower(): g.setdefault(d[:7], []).append((a["approve"], a["disapprove"]))
            if len(g) >= 6:
                m.series("appr", "US president, approve (average of polls)", "%", "M", "votehub", {k: sum(x[0] for x in v) / len(v) for k, v in g.items()}, 1, extra={"g": "US polling"}); m.series("disappr", "US president, disapprove (average of polls)", "%", "M", "votehub", {k: sum(x[1] for x in v) / len(v) for k, v in g.items()}, 1, extra={"g": "US polling"}); m.src("votehub", "VoteHub polling API", "https://votehub.com/polls/", max(g), "CC BY 4.0"); return f"{len(g)} months to {max(g)}"
        except Exception as e:  # noqa
            log("  votehub", str(e)[:140])
    raise RuntimeError("no approval polls")


def rules(m):
    out = {}
    for key, q in (("rules", "conditions[type][]=RULE"), ("prorule", "conditions[type][]=PRORULE"), ("eo", "conditions[type][]=PRESDOCU&conditions[presidential_document_type][]=executive_order")):
        d = {}
        for y in range(1995, YEAR + 1):
            try: d[y] = jget(f"https://www.federalregister.gov/api/v1/documents.json?per_page=1&fields[]=document_number&conditions[publication_date][year]={y}&{q}", tries=2, gap=0.15)["count"]
            except Exception: pass  # noqa
        out[key] = d
    m.series("fr_rules", "US federal final rules published", "a year", "A", "fr", out["rules"], 0, extra={"g": "US rule-making"}); m.series("fr_eo", "US executive orders", "a year", "A", "fr", out["eo"], 0, extra={"g": "US rule-making"})
    m.src("fr", "Federal Register API", "https://www.federalregister.gov/developers/documentation/api/v1", TODAY); return {k: list(v.items())[-3:] for k, v in out.items()}


def run():
    m = Mod("pol")
    for slug, cid, nm, u, y0 in (("electoral-democracy-index", "edi", "Electoral democracy index", "0–1", 1900), ("liberal-democracy-index", "ldi", "Liberal democracy index", "0–1", 1945), ("political-regime", "row", "Political regime (0 closed autocracy – 3 liberal democracy)", "0–3", 1945), ("political-corruption-index", "corr", "Political corruption index (higher is more corrupt)", "0–1", 1945), ("freedom-of-expression-index", "expr", "Freedom of expression index", "0–1", 1945), ("civil-liberties-index", "civ", "Civil liberties index", "0–1", 1945), ("rule-of-law-index", "rol", "Rule of law index (V-Dem)", "0–1", 1945), ("voter-turnout", "turn", "Voter turnout", "%", 1945), ("voter-turnout-of-registered-voters", "turnr", "Voter turnout, registered voters", "%", 1945), ("share-of-women-in-parliament", "wip0", "Women in parliament", "%", 1945), ("political-polarization-score", "polz", "Political polarization (V-Dem)", "", 1945), ("trust-in-government", "trust", "Trust in government", "%", 2006), ("oecd-average-trust-in-governments", "trusto", "Trust in government", "%", 2006)):
        def b(slug=slug, cid=cid, nm=nm, u=u, y0=y0):
            d, info = owid(slug, tries=2); c = next((x for x in d if "best" in x or x.endswith("central")), list(d)[0]); m.panel(cid, nm, u, "o_" + cid, owid_iso(d[c]), y0=y0, nd=3 if u == "0–1" else 1); owid_src(m, "o_" + cid, info, c); return list(d)[:6]
        m.block("owid_" + slug, b, ["c:" + cid, "src:o_" + cid])
    for slug in ("people-living-in-democracies-autocracies", "countries-democracies-autocracies-row", "countries-that-are-democratizing-and-autocratizing", "people-living-in-countries-democratizing-autocratizing", "number-of-coups", "countries-democratizing-autocratizing"):
        def b2(slug=slug):
            d, info = owid(slug, tries=1); m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: [[a, rnd(v)] for a, v in sorted(s.items())] for e, s in x.items() if e == "WLD"} for c, x in d.items()}}; owid_src(m, "o_" + slug.replace("-", "_"), info); return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b2, ["x:o_" + slug.replace("-", "_")])
    m.block("voteview", lambda: voteview(m), ["x:congress", "x:nominate", "src:voteview"])
    m.block("members", lambda: members(m), ["x:seats", "src:legis"])
    m.block("calendar", lambda: calendar(m), ["x:elections", "src:wiki"])
    m.block("approval", lambda: approval(m), ["s:appr", "s:disappr", "src:votehub"])
    m.block("rules", lambda: rules(m), ["s:fr_rules", "s:fr_eo", "src:fr"])
    for sid, nm, fr in (("USEPUINDXD", "US economic policy uncertainty", "M"), ("GEPUCURRENT", "Global economic policy uncertainty", "M"), ("USEPUINDXM", "US economic policy uncertainty (monthly)", "M")):
        def b(sid=sid, nm=nm):
            d = fred(sid, "1985-01-01"); m.series(sid.lower(), nm, "index", "M", "epu", to_month(d), 1, extra={"g": "Policy uncertainty"}); return max(d)
        m.block("fred_" + sid, b, ["s:" + sid.lower()])
    m.src("epu", "Economic Policy Uncertainty (Baker, Bloom and Davis), via FRED", "https://www.policyuncertainty.com/")
    for code, cid, nm in (("GE.EST", "ge", "Government effectiveness"), ("RL.EST", "rl", "Rule of law"), ("CC.EST", "cc", "Control of corruption"), ("RQ.EST", "rq", "Regulatory quality"), ("VA.EST", "va", "Voice and accountability"), ("PV.EST", "pv", "Political stability")):
        m.block("wgi_" + cid, lambda code=code, cid=cid, nm=nm: m.panel(cid, nm, "−2.5 to 2.5", "wgi", wb(code, 1996, 3), nd=2), ["c:" + cid])
    m.src("wgi", "Worldwide Governance Indicators, World Bank", "https://www.worldbank.org/en/publication/worldwide-governance-indicators")
    for code, cid, nm, u in (("SG.GEN.PARL.ZS", "wip", "Women in national parliaments", "%"), ("GC.TAX.TOTL.GD.ZS", "tax", "Tax revenue, share of GDP", "%"), ("NY.GDP.PCAP.PP.KD", "gdppc", "GDP per person", "2021 PPP $"), ("SP.POP.TOTL", "pop", "Population", "people")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1990)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (IPU, IMF data)", "https://data.worldbank.org/")
    m.write()
