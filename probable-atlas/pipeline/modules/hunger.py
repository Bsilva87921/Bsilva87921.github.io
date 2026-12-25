"""Module 6: hunger and food security."""
import re
from common import *
from places import iso3


def ipc(m):
    """Integrated Food Security Phase Classification totals from the Humanitarian Data Exchange (open downloads)."""
    pk = None
    for q in ("global-acute-food-insecurity-country-data", "ipc-global-acute-food-insecurity", "ipc-country-data"):
        try:
            x = jget(f"https://data.humdata.org/api/3/action/package_show?id={q}", tries=2)["result"]; log("  hdx", q, [r["name"] for r in x["resources"]][:12])
            if any(re.search(r"national.*(long|latest)|long.*national", r["name"], re.I) for r in x["resources"]): pk = x; break
        except Exception as e:  # noqa
            log("  hdx", q, str(e)[:120])
    if not pk:
        r = jget("https://data.humdata.org/api/3/action/package_search?q=acute+food+insecurity+IPC+global+national&rows=8")["result"]["results"]
        log("  hdx search", [x["name"] for x in r]); pk = next((x for x in r if "ipc" in x["name"] or "acute-food" in x["name"]), r[0])
    rs = pk["resources"]; log("  hdx files", [x["name"] for x in rs][:14])
    pick = next((x for x in rs if re.search(r"national.*long.*latest|national_long_latest", x["name"], re.I)), None) or next((x for x in rs if re.search(r"national.*long", x["name"], re.I)), None) or next(x for x in rs if re.search(r"national", x["name"], re.I) and "csv" in (x.get("format") or "").lower())
    r = rows(text(pick["url"], timeout=120)); log("  ipc cols", list(r[0])[:16], len(r))
    k = {c.lower().strip(): c for c in r[0]}
    ph, vt, num, pc = k.get("phase"), k.get("validity period"), k.get("number"), k.get("percentage")
    C = {}
    for x in r:
        if x[k["country"]].startswith("#"): continue
        C.setdefault(x[k["country"]], []).append((x.get(k.get("to", ""), ""), x.get(vt, ""), str(x[ph]), f(x[num]), f(x[pc]), x.get(k.get("date of analysis", ""), ""), x.get(k.get("from", ""), ""), f(x.get(k.get("total country population", ""), ""))))
    out = []
    for c, l in C.items():
        cur = [z for z in l if "current" in z[1].lower()] or l
        end = max(z[0] for z in cur); z = {a[2]: a for a in cur if a[0] == end}
        p3 = z.get("3+") or z.get("3")
        if p3: out.append(dict(iso=c, to=end, frm=p3[6], n3=p3[3], pc3=rnd(p3[4], 3), n4=(z.get("4") or [None] * 4)[3], n5=(z.get("5") or [None] * 4)[3], an=p3[5], pop=p3[7]))
    if len(out) < 8: raise RuntimeError(f"ipc {len(out)}")
    m.o["x"]["ipc"] = out
    m.src("ipc", "IPC and Cadre Harmonisé analyses, via the Humanitarian Data Exchange", "https://data.humdata.org/dataset/" + pk["name"], max(x["to"] for x in out))
    return f"{len(out)} countries, {pick['name']}"


def food_cpi(m):
    b = get("https://bulks-faostat.fao.org/production/ConsumerPriceIndices_E_All_Data_(Normalized).zip", tries=3, timeout=300)
    z = zipfile.ZipFile(io.BytesIO(b)); nm = next(n for n in z.namelist() if n.lower().endswith("_(normalized).csv") or ("Normalized" in n and "Flag" not in n and n.endswith(".csv")))
    D, items = {}, set(); mon = {x: i + 1 for i, x in enumerate(("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"))}
    with z.open(nm) as fh:
        for r in csv.DictReader(io.TextIOWrapper(fh, "latin-1")):
            it = r.get("Item", ""); items.add(it)
            if "food price inflation" not in it.lower(): continue
            y, mo = int(r["Year"]), mon.get(r.get("Months", ""))
            if y < YEAR - 6 or not mo: continue
            iso = iso3(r["Area"]); v = f(r["Value"])
            if iso and v is not None: D.setdefault(iso, {})[ym(y, mo)] = v
    if len(D) < 100: raise RuntimeError(f"cpi {len(D)}; items {sorted(items)[:6]}")
    last = sorted(max(d) for d in D.values())[len(D) // 2]
    t0 = ymadd(last, -59); end = max(max(d) for d in D.values()); n = (int(end[:4]) - int(t0[:4])) * 12 + int(end[5:]) - int(t0[5:]) + 1
    m.o["x"]["foodcpi"] = {"t0": t0, "d": {i: [rnd(d.get(ymadd(t0, k)), 1) for k in range(n)] for i, d in D.items()}}
    m.src("faocpi", "FAOSTAT consumer food price inflation", "https://www.fao.org/faostat/en/#data/CP", last)
    return f"{len(D)} countries, median last month {last}, max {end}"


def run():
    m = Mod("hunger")
    for code, cid, nm, u in (("SN.ITK.DEFC.ZS", "pou", "Undernourished, share of people", "%"), ("SN.ITK.MSFI.ZS", "fies", "Moderate or severe food insecurity", "%"), ("SN.ITK.SVFI.ZS", "fiess", "Severe food insecurity", "%"), ("SH.STA.STNT.ME.ZS", "stunt", "Children under 5 stunted (modeled)", "%"), ("SH.STA.WAST.ZS", "waste", "Children under 5 wasted", "%"), ("SH.STA.OWGH.ME.ZS", "over", "Children under 5 overweight (modeled)", "%"), ("AG.PRD.CROP.XD", "crop", "Crop production index", "2014–16 = 100"), ("SH.DYN.MORT", "u5m", "Under-5 deaths per 1,000 births", ""), ("SH.STA.ANVC.ZS", "anc", "Pregnant women with prenatal care", "%"), ("DT.ODA.ODAT.PC.ZS", "odapc", "Aid received per person", "$"), ("SP.POP.TOTL", "pop", "Population", "people"), ("SP.RUR.TOTL.ZS", "rural", "Rural share of people", "%")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 2000)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (FAO, UNICEF, WHO data)", "https://data.worldbank.org/")
    m.block("ipc", lambda: ipc(m), ["x:ipc", "src:ipc"])
    m.block("food_cpi", lambda: food_cpi(m), ["x:foodcpi", "src:faocpi"])
    for slug, cid, nm, u, y0 in (("number-undernourished", "nou", "People undernourished", "people", 2000), ("share-healthy-diet-unaffordable", "diet", "Cannot afford a healthy diet", "%", 2015), ("daily-per-capita-caloric-supply", "kcal", "Food supply per person a day", "kcal", 1961), ("global-hunger-index", "ghi", "Global Hunger Index", "score", 2000), ("cost-healthy-diet", "dietc", "Cost of a healthy diet", "$ a day", 2015)):
        def b(slug=slug, cid=cid, nm=nm, u=u, y0=y0):
            d, info = owid(slug, tries=2); c = list(d)[0]; m.panel(cid, nm, u, "o_" + cid, owid_iso(d[c]), y0=y0); owid_src(m, "o_" + cid, info, c); return list(d)
        m.block("owid_" + slug, b, ["c:" + cid, "src:o_" + cid])
    for slug in ("deaths-from-famines-by-decade",):
        def b2(slug=slug):
            d, info = owid(slug, tries=1); m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: sorted(s.items())[-180:] for e, s in x.items() if e == "WLD" or len(e) != 3} for c, x in list(d.items())[:4]}}; return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b2)
    m.write()
