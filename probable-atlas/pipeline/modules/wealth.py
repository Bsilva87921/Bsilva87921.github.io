"""Module 7: wealth, poverty and inequality."""
import re
from common import *


def pip_country(m):
    """The latest household survey for every economy: poverty at three lines, Gini, median and the ten income shares."""
    base = "https://api.worldbank.org/pip/v1/pip?country=all&year=all&fill_gaps=false&format=json&povline="
    R3 = jget(base + "3.0", timeout=240, tries=4)
    if isinstance(R3, dict): R3 = R3.get("data") or []
    log("  pip rows", len(R3), list(R3[0])[:40])
    lines = {}
    for pl in ("4.2", "8.3"):
        try:
            for r in jget(base + pl, timeout=240, tries=3): lines[(pl, r["country_code"], r["reporting_level"], r["reporting_year"], r["welfare_type"])] = r["headcount"]
        except Exception as e:  # noqa
            log("  pip", pl, str(e)[:120])
    best, hist = {}, {}
    for r in R3:
        if r["reporting_level"] != "national" and any(x["country_code"] == r["country_code"] and x["reporting_level"] == "national" for x in R3[:0]): continue
        c, y = r["country_code"], r["reporting_year"]
        g = hist.setdefault(c, {}); key = (r["reporting_level"] == "national", r["welfare_type"] == "income")
        if y not in g or key > g[y][0]: g[y] = (key, r)
    for c, g in hist.items():
        y = max(g); r = g[y][1]; k = (c, r["reporting_level"], y, r["welfare_type"])
        dec = [f(r.get(f"decile{i}")) for i in range(1, 11)]
        if None in dec:
            for y2 in sorted(g, reverse=True):
                d2 = [f(g[y2][1].get(f"decile{i}")) for i in range(1, 11)]
                if None not in d2: dec = d2; break
        best[c] = dict(y=y, w="income" if r["welfare_type"] == "income" else "consumption", gini=rnd((f(r.get("gini")) or 0) * 100, 1) or None, h3=rnd(f(r["headcount"]) * 100, 2) if f(r["headcount"]) is not None else None, h42=rnd((lines.get(("4.2",) + k) or 0) * 100, 2) if ("4.2",) + k in lines else None, h83=rnd((lines.get(("8.3",) + k) or 0) * 100, 2) if ("8.3",) + k in lines else None, mean=rnd(f(r.get("mean")), 2), med=rnd(f(r.get("median")), 2), dec=[rnd(x * 100, 2) for x in dec] if None not in dec else None)
    m.o["x"]["pip"] = best
    m.panel("gini", "Gini index", "0–100", "pip", {c: {y: (f(v[1].get("gini")) or 0) * 100 or None for y, v in g.items()} for c, g in hist.items()}, y0=1980, nd=1)
    m.panel("pov3", "Living on less than $3 a day", "%", "pip", {c: {y: (f(v[1]["headcount"]) * 100 if f(v[1]["headcount"]) is not None else None) for y, v in g.items()} for c, g in hist.items()}, y0=1980, nd=2)
    m.panel("median", "Median income or spending a day", "2021 PPP $", "pip", {c: {y: f(v[1].get("median")) for y, v in g.items()} for c, g in hist.items()}, y0=1980, nd=2)
    m.src("pip", "World Bank Poverty and Inequality Platform", "https://pip.worldbank.org/", max(x["y"] for x in best.values()))
    return f"{len(best)} economies"


def pip_regions(m):
    out = {}
    for pl in ("3.0", "4.2", "8.3"):
        j = jget(f"https://api.worldbank.org/pip/v1/pip-grp?country=all&year=all&povline={pl}&group_by=wb&format=json", timeout=240, tries=4)
        for r in j:
            out.setdefault(r["region_code"], {"n": r["region_name"], "d": {}})["d"].setdefault(str(r["reporting_year"]), {})[pl] = [rnd(f(r["headcount"]) * 100, 2), rnd(f(r.get("pop_in_poverty")), 0), rnd(f(r.get("reporting_pop")), 0)]
            out[r["region_code"]]["d"][str(r["reporting_year"])]["mean"] = rnd(f(r.get("mean")), 2)
    m.o["x"]["pipreg"] = out
    return {k: (v["n"], min(v["d"]), max(v["d"])) for k, v in out.items()}


def bins(m):
    """World income in percentiles by country (the 1,000-bin global distribution file), for the 'where do you fall' tool."""
    seen = []
    for did in ("0064304", "0063646"):
        try:
            j = jget(f"https://datacatalogapi.worldbank.org/ddhxext/DatasetView?dataset_unique_id={did}", tries=2)
            for r in j.get("Resources") or []: seen.append((did, r.get("name"), (r.get("distribution") or {}).get("url") or r.get("url")))
        except Exception as e:  # noqa
            log("  ddh", did, str(e)[:140])
    log("  ddh files", seen[:12])
    cand = [u for _, n, u in seen if u and re.search(r"100bin|percentile", str(n) + str(u), re.I) and str(u).lower().endswith(".csv")] + ["https://datacatalogfiles.worldbank.org/ddh-published/0063646/DR0090251/world_100bin.csv"]
    err = None
    for u in cand:
        try:
            r = rows(text(u, timeout=300)); log("  bins", u[-60:], list(r[0]), len(r))
            k = {c.lower(): c for c in r[0]}; cc, yy = k.get("country_code") or k.get("code"), k.get("year") or k.get("reporting_year"); pc, wv = k.get("percentile"), k.get("avg_welfare") or k.get("welf") or k.get("mean"); rl, wt = k.get("reporting_level"), k.get("welfare_type")
            if rl is None and k.get("pop"): pass
            G = {}
            for x in r:
                if rl and x[rl] not in ("national", "") and x[cc] not in ("CHN", "IND", "IDN"): continue
                G.setdefault(x[cc], {}).setdefault(int(float(x[yy])), {}).setdefault((x[rl] if rl else "", x[wt] if wt else ""), {})[int(float(x[pc]))] = f(x[wv])
            out = {}
            for c, ys in G.items():
                for y in sorted(ys, reverse=True):
                    best = max(ys[y].items(), key=lambda z: (z[0][0] == "national", z[0][1] == "income", len(z[1])))
                    if len(best[1]) >= 95: out[c] = [y, best[0][1], [rnd(best[1].get(i), 2) for i in range(1, 101)]]; break
            if len(out) > 100:
                m.o["x"]["pct"] = out; return f"{len(out)} countries from {u[-60:]}"
            err = f"{len(out)} countries"
        except Exception as e:  # noqa
            err = e; log("  bins", str(u)[-60:], str(e)[:140])
    raise RuntimeError(f"bins: {err}")


def dfa(m):
    b = get("https://www.federalreserve.gov/releases/z1/dataviz/download/zips/dfa.zip", tries=4, timeout=120)
    z, names = unzip(b); log("  dfa", names[:20])
    r = rows(z.read(next(n for n in names if n.endswith("dfa-networth-shares.csv"))).decode("utf-8", "replace")); lv = rows(z.read(next(n for n in names if n.endswith("dfa-networth-levels.csv"))).decode("utf-8", "replace"))
    cats = {"TopPt1": ("w_t01", "Top 0.1%"), "RemainingTop1": ("w_r1", "Next 0.9%"), "Next9": ("w_n9", "Next 9%"), "Next40": ("w_n40", "Next 40%"), "Bottom50": ("w_b50", "Bottom 50%")}
    col = next(c for c in r[0] if c.lower().startswith("net worth")); lc = next(c for c in lv[0] if c.lower().startswith("net worth"))
    for k, (sid, nm) in cats.items():
        m.series(sid, f"US wealth share: {nm.lower()}", "%", "Q", "dfa", {x["Date"].replace(":", "-"): f(x[col]) for x in r if x["Category"] == k}, 2, extra={"g": "US wealth"})
        m.series(sid + "l", f"US net worth: {nm.lower()}", "$ trillion", "Q", "dfa", {x["Date"].replace(":", "-"): (f(x[lc]) or 0) / 1e6 for x in lv if x["Category"] == k}, 2, extra={"g": "US wealth"})
    comp = {}
    last = max(x["Date"] for x in lv)
    for x in lv:
        if x["Date"] == last: comp[x["Category"]] = {c: rnd((f(v) or 0) / 1e6, 3) for c, v in x.items() if c not in ("Date", "Category") and f(v) is not None}
    m.o["x"]["dfa"] = {"q": last, "c": comp}
    m.src("dfa", "Federal Reserve, Distributional Financial Accounts", "https://www.federalreserve.gov/releases/z1/dataviz/dfa/", last.replace(":", " "))
    return last


def us_income(m):
    """Census Bureau: upper limits of each income fifth and the lower limit of the top 5%, plus shares."""
    out = {}
    for fn, key in (("h01ar", "limits"), ("h02ar", "shares"), ("h03ar", "means")):
        for ext in ("xlsx", "xls"):
            try:
                b = get(f"https://www2.census.gov/programs-surveys/cps/tables/time-series/historical-income-households/{fn}.{ext}", tries=2, timeout=90)
                if ext == "xlsx": rs = [list(r) for r in xlsx(b).worksheets[0].iter_rows(values_only=True)]
                else: sh = xls(b).sheet_by_index(0); rs = [sh.row_values(i) for i in range(sh.nrows)]
                d, seen = [], set()
                for r in rs:
                    mm = re.match(r"^\s*(\d{4})", str(r[0] or ""))
                    if mm:
                        v = [f(x) for x in r[1:] if f(x) is not None]
                        if len(v) >= 6 and mm[1] not in seen: seen.add(mm[1]); d.append([int(mm[1])] + [rnd(x, 1) for x in v[:7]])
                        elif len(v) >= 6 and mm[1] in seen and d and int(mm[1]) > d[-1][0]: break
                if d: out[key] = d[:60]; log("  census", fn, d[0]); break
            except Exception as e:  # noqa
                log("  census", fn, ext, str(e)[:120])
    if not out: raise RuntimeError("no census tables")
    m.o["x"]["usinc"] = out
    m.src("census", "US Census Bureau, historical income tables", "https://www.census.gov/data/tables/time-series/demo/income-poverty/historical-income-households.html", out[next(iter(out))][0][0])
    return {k: v[0] for k, v in out.items()}


def run():
    m = Mod("wealth")
    m.block("pip_country", lambda: pip_country(m), ["x:pip", "c:gini", "c:pov3", "c:median", "src:pip"])
    m.block("pip_regions", lambda: pip_regions(m), ["x:pipreg"])
    m.block("bins", lambda: bins(m), ["x:pct"])
    m.block("dfa", lambda: dfa(m), ["s:" + a + b for a in ("w_t01", "w_r1", "w_n9", "w_n40", "w_b50") for b in ("", "l")] + ["x:dfa", "src:dfa"])
    m.block("us_income", lambda: us_income(m), ["x:usinc", "src:census"])
    for sid, nm, u, fr in (("MEHOINUSA672N", "US median household income, inflation-adjusted", "$", "A"), ("SIPOVGINIUSA", "US Gini index", "0–100", "A"), ("PPAAUS00000A156NCEN", "US official poverty rate", "%", "A"), ("LES1252881600Q", "US real median weekly earnings", "1982–84 $", "Q"), ("CSUSHPISA", "US home prices", "Jan 2000 = 100", "M"), ("FIXHAI", "US housing affordability", "index", "M"), ("TDSP", "US household debt payments, share of income", "%", "Q"), ("PSAVERT", "US personal saving rate", "%", "M")):
        def b(sid=sid, nm=nm, u=u, fr=fr):
            d = fred(sid); g = to_month(d) if fr == "M" else ({k[:4]: v for k, v in d.items()} if fr == "A" else {f"{k[:4]}-Q{(int(k[5:7]) - 1) // 3 + 1}": v for k, v in d.items()})
            m.series(sid.lower(), nm, u, fr, "fred", g, extra={"g": "US households"}); return max(d)
        m.block("fred_" + sid, b, ["s:" + sid.lower()])
    m.src("fred", "Federal Reserve Bank of St. Louis (FRED)", "https://fred.stlouisfed.org/")
    for code, cid, nm, u in (("PA.NUS.PRVT.PP", "ppp", "Purchasing power: local currency per international dollar", ""), ("FP.CPI.TOTL", "cpi", "Consumer prices", "2010 = 100"), ("SI.DST.10TH.10", "top10", "Income share of the richest 10%", "%"), ("SI.DST.FRST.20", "bot20", "Income share of the poorest 20%", "%"), ("NY.GDP.PCAP.PP.KD", "gdppc", "GDP per person", "2021 PPP $"), ("SI.POV.NAHC", "natpov", "Below the national poverty line", "%"), ("per_allsp.cov_pop_tot", "sp", "Covered by social protection", "%"), ("SP.POP.TOTL", "pop", "Population", "people")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1990)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators", "https://data.worldbank.org/")
    for slug, cid, nm, u, y0 in (("income-share-top-1-before-tax-wid", "t1inc", "Income share of the richest 1%, before tax", "%", 1900), ("wealth-share-richest-1-percent", "t1wea", "Wealth share of the richest 1%", "%", 1900), ("wealth-share-richest-10-percent", "t10wea", "Wealth share of the richest 10%", "%", 1995), ("income-share-richest-10-percent-before-tax-wid", "t10inc", "Income share of the richest 10%, before tax", "%", 1980), ("gini-coefficient-after-tax-wid", "giniw", "Gini after tax (WID)", "0–1", 1980), ("gini-coefficient-before-tax-wid", "ginib", "Gini before tax (WID)", "0–1", 1980)):
        def b(slug=slug, cid=cid, nm=nm, u=u, y0=y0):
            d, info = owid(slug, tries=2); c = list(d)[0]; D = owid_iso(d[c]); keep = D if y0 >= 1980 else {k: v for k, v in D.items()}; m.panel(cid, nm, u, "o_" + cid, keep, y0=y0, nd=3 if u == "0–1" else 1); owid_src(m, "o_" + cid, info, c); return list(d)
        m.block("owid_" + slug, b, ["c:" + cid, "src:o_" + cid])
    for slug in ("share-of-population-in-extreme-poverty", "world-population-in-extreme-poverty-absolute", "share-of-population-living-in-extreme-poverty-cost-of-basic-needs", "distribution-of-population-between-different-poverty-thresholds-up-to-30-dollars", "intergenerational-income-elasticity", "intergenerational-income-mobility", "great-gatsby-curve", "inequality-of-incomes-before-and-after-taxes-and-transfers-scatter", "gini-coefficient-equivalized-disposable-income-lis", "social-spending-oecd-longrun", "tax-revenues-as-a-share-of-gdp-unu-wider"):
        def b2(slug=slug):
            d, info = owid(slug, tries=1); m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: (sorted(s.items())[-220:] if e == "WLD" or len(e) != 3 else sorted(s.items())[-1]) for e, s in x.items()} for c, x in list(d.items())[:6]}}; return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b2)
    m.write()
