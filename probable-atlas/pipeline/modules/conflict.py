"""Module 9: global conflict and security. Published, aggregated data only: countries and months, never places or units."""
import re
from common import *
from places import iso3


def ucdp_year(m):
    """Deaths in organized violence by country since 1989, and conflicts by type since 1946."""
    err = None
    for v in ("261", "251"):
        for u in (f"https://ucdp.uu.se/downloads/organizedviolencecy/organizedviolencecy_v{v[:2]}_{v[2]}.csv", f"https://ucdp.uu.se/downloads/organizedviolencecy/organizedviolencecy-{v}-csv.zip", f"https://ucdp.uu.se/downloads/organizedviolencecy/organizedviolencecy-{v}.csv", f"https://ucdp.uu.se/downloads/organizedviolencecy/UCDP_OrganizedViolenceCY_{v}.csv", f"https://ucdp.uu.se/downloads/organizedviolencecy/organizedviolencecy_{v}.csv"):
            try:
                b = get(u, tries=1); t = (unzip(b, r"\.csv$") if b[:2] == b"PK" else b).decode("utf-8", "replace"); r = rows(t); log("  ucdp cy", u[-50:], list(r[0])[:40]); return ucdp_cy(m, r, v)
            except Exception as e:  # noqa
                err = e
    try:
        t = text("https://ucdp.uu.se/downloads/", tries=2); log("  ucdp links", [x for x in re.findall(r'href="([^"]+)"', t) if re.search(r"csv|zip", x)][:50])
    except Exception as e:  # noqa
        log("  ucdp page", str(e)[:120])
    raise RuntimeError(f"country-year: {err}")


def ucdp_cy(m, r, v):
    k = {c.lower(): c for c in r[0]}; cc, yy = k.get("country_cy") or k.get("country"), k.get("year_cy") or k.get("year")
    get_ = lambda x, n: f(x.get(k.get(n) or k.get(n.replace("_cy", "")) or "", "")) or 0
    sb, ns, os_, tot = {}, {}, {}, {}
    for x in r:
        i, y = iso3(x[cc]), int(x[yy]); a = get_(x, "sb_total_deaths_best_cy"); b = get_(x, "ns_total_deaths_best_cy"); c = get_(x, "os_total_deaths_best_cy")
        if not i: continue
        for D, val in ((sb, a), (ns, b), (os_, c), (tot, a + b + c)): D.setdefault(i, {})[y] = D.get(i, {}).get(y, 0) + val
    m.panel("deaths", "Deaths in organized violence", "people", "ucdp", {i: d for i, d in tot.items() if any(d.values())}, y0=1989, nd=0)
    for sid, nm, D in (("d_sb", "Deaths in wars involving a state", sb), ("d_ns", "Deaths in conflicts between groups", ns), ("d_os", "Deaths in attacks on civilians", os_)):
        g = {}
        for d in D.values():
            for y, q in d.items(): g[y] = g.get(y, 0) + q
        m.series(sid, nm, "people", "A", "ucdp", g, 0, extra={"g": "Organized violence"})
    m.src("ucdp", f"Uppsala Conflict Data Program, v{v[:2]}.{v[2]}", "https://ucdp.uu.se/", max(max(d) for d in tot.values()), "Davies, Pettersson, Sollenberg & Öberg (2025); Sundberg & Melander (2013), UCDP")
    return f"{len(tot)} countries"


def ucdp_acd(m):
    err = None
    for v in ("261", "251"):
        for u in (f"https://ucdp.uu.se/downloads/ucdpprio/ucdp-prio-acd-{v}-csv.zip", f"https://ucdp.uu.se/downloads/ucdpprio/ucdp-prio-acd-{v}.csv"):
            try:
                b = get(u, tries=2); r = rows((unzip(b, r"\.csv$") if b[:2] == b"PK" else b).decode("utf-8", "replace"))
                T = {"1": "colonial", "2": "interstate", "3": "civil", "4": "intl"}; out, war = {}, {}
                for x in r: y = int(x["year"]); t = T.get(x["type_of_conflict"], "civil"); out.setdefault(t, {})[y] = out.get(t, {}).get(y, 0) + 1; war[y] = war.get(y, 0) + (x["intensity_level"] == "2")
                for t, nm in (("interstate", "Wars between states"), ("civil", "Civil conflicts"), ("intl", "Civil conflicts with foreign troops"), ("colonial", "Colonial conflicts")):
                    if t in out: g = {y: out[t].get(y, 0) for y in range(1946, max(war) + 1)}; m.series("n_" + t, nm, "conflicts", "A", "acd", g, 0, extra={"g": "Active conflicts"})
                m.series("n_war", "Conflicts with 1,000+ battle deaths in the year", "conflicts", "A", "acd", war, 0, extra={"g": "Active conflicts"})
                m.src("acd", f"UCDP/PRIO Armed Conflict Dataset v{v[:2]}.{v[2]}", "https://ucdp.uu.se/downloads/", max(war), "Gleditsch et al. (2002); Davies et al. (2025)"); return f"v{v} to {max(war)}"
            except Exception as e:  # noqa
                err = e
    raise RuntimeError(f"acd: {err}")


def ucdp_now(m):
    """Monthly candidate events, summed to country and month."""
    D, months, got = {}, set(), []
    yy = str(YEAR)[2:]
    def add(t):
        n = 0
        for x in rows(t):
            i = iso3(x.get("country")); d = (x.get("date_end") or x.get("date_start") or "")[:7]; b = f(x.get("best")) or 0
            if i and re.match(r"^\d{4}-\d{2}$", d): D.setdefault(i, {}).setdefault(d, [0, 0, 0])[{"1": 0, "2": 1, "3": 2}.get(str(x.get("type_of_violence")), 0)] += b; months.add(d); n += 1
        return n
    for q in ("12", "09", "06", "03"):
        try: n = add(text(f"https://ucdp.uu.se/downloads/candidateged/GEDEvent_v{yy}_01_{yy}_{q}.csv", tries=1, timeout=120)); got.append(("q" + q, n)); break
        except Exception: pass  # noqa
    start = (int(got[0][0][1:]) if got else 0) + 1
    for k in range(start, 13):
        try: got.append((k, add(text(f"https://ucdp.uu.se/downloads/candidateged/GEDEvent_v{yy}_0_{k}.csv", tries=1, timeout=120))))
        except Exception: pass  # noqa
    if not months: raise RuntimeError("no candidate files")
    lastk = max([int(g[0][1:]) if isinstance(g[0], str) else g[0] for g in got]); ms = sorted(x for x in months if x.startswith(str(YEAR)) and int(x[5:]) <= lastk); m.o["x"]["now"] = {"m": ms, "d": {i: [sum(v.get(x, [0, 0, 0])) for x in ms] for i, v in D.items() if sum(sum(v.get(x, [0, 0, 0])) for x in ms) >= 5}, "t": [[sum(v.get(x, [0, 0, 0])[j] for v in D.values()) for x in ms] for j in range(3)]}
    m.src("cand", "UCDP Candidate Events (monthly, preliminary)", "https://ucdp.uu.se/downloads/", ms[-1], "Hegre et al. (2020)")
    return f"{ms[0]}..{ms[-1]} {got}"


def unhcr(m):
    def pull(q):
        out, page = [], 1
        while True:
            j = jget(f"https://api.unhcr.org/population/v1/population/?limit=1000&page={page}&cf_type=ISO&{q}", tries=4, timeout=90); out += j.get("items", [])
            if page >= (j.get("maxPages") or 1) or page > 40: return out
            page += 1
    last = None
    for y in (YEAR, YEAR - 1, YEAR - 2):
        try:
            r = pull(f"yearFrom={y}&yearTo={y}&coo_all=true&coa_all=true")
            if len(r) > 1000: last = y; break
        except Exception as e:  # noqa
            log("  unhcr", y, str(e)[:100])
    if not last: raise RuntimeError("no unhcr year")
    pairs, O, A, idp = {}, {}, {}, {}
    for x in r:
        a, b = x.get("coo_iso"), x.get("coa_iso"); n = sum(f(x.get(k)) or 0 for k in ("refugees", "asylum_seekers", "oip")); d = f(x.get("idps")) or 0
        if a and b and a != b and n: pairs[(a, b)] = pairs.get((a, b), 0) + n; O[a] = O.get(a, 0) + n; A[b] = A.get(b, 0) + n
        if a and d: idp[a] = idp.get(a, 0) + d
    m.o["x"]["flows"] = {"y": last, "p": [[a, b, int(n)] for (a, b), n in sorted(pairs.items(), key=lambda z: -z[1])[:220]], "o": {k: int(v) for k, v in O.items()}, "a": {k: int(v) for k, v in A.items()}, "idp": {k: int(v) for k, v in idp.items()}}
    t = pull(f"yearFrom=1975&yearTo={last}"); T = {}
    for x in t: y = int(x["year"]); T[y] = [T.get(y, [0, 0, 0])[0] + (f(x.get("refugees")) or 0), T.get(y, [0, 0, 0])[1] + (f(x.get("asylum_seekers")) or 0) + (f(x.get("oip")) or 0), T.get(y, [0, 0, 0])[2] + (f(x.get("idps")) or 0)]
    for j, (sid, nm) in enumerate((("refug", "Refugees under UNHCR's mandate"), ("asyl", "Asylum-seekers and others in need of protection"), ("idps", "People displaced inside their country"))): m.series(sid, nm, "people", "A", "unhcr", {y: v[j] for y, v in T.items()}, 0, extra={"g": "Displacement"})
    m.src("unhcr", "UNHCR Refugee Data Finder", "https://www.unhcr.org/refugee-statistics/", last)
    return f"{last}: {len(pairs)} pairs; total {T[last]}"


def gpr(m):
    import xlrd
    b = xls(get("https://www.matteoiacoviello.com/gpr_files/data_gpr_export.xls", timeout=120, tries=3)); sh = b.sheet_by_index(0); h = [str(x) for x in sh.row_values(0)]; log("  gpr", h[:12], sh.nrows)
    im = h.index("month"); D = {c: {} for c in h}
    for i in range(1, sh.nrows):
        r = sh.row_values(i); a = r[im]
        k = ymadd("1900-01", i - 1)   # one row a month from January 1900
        for c, v in zip(h, r):
            if c != "month" and isinstance(v, float): D[c][k] = v
    for c, sid, nm in (("GPR", "gpr", "Geopolitical risk index"), ("GPRT", "gprt", "Geopolitical threats"), ("GPRA", "gpra", "Geopolitical acts"), ("GPRH", "gprh", "Geopolitical risk, long history")):
        if D.get(c): m.series(sid, nm, "1985–2019 = 100" if c != "GPRH" else "1900–2019 = 100", "M", "gpr", D[c], 1, extra={"g": "Risk in the news"})
    co = {}
    for c in h:
        if c.startswith("GPRC_") and D.get(c): ks = sorted(D[c])[-36:]; co[c[5:]] = [rnd(D[c][k], 3) for k in ks]
    m.o["x"]["gprc"] = {"t1": max(D["GPR"]) if D.get("GPR") else None, "d": co}
    m.src("gpr", "Geopolitical Risk Index (Caldara and Iacoviello, 2022)", "https://www.matteoiacoviello.com/gpr.htm", max(D["GPR"]))
    try:
        b = xls(get("https://www.matteoiacoviello.com/gpr_files/data_gpr_daily_recent.xls", timeout=120, tries=2)); sh = b.sheet_by_index(0); h = [str(x) for x in sh.row_values(0)]; ia, iv = h.index("DAY") if "DAY" in h else h.index("date"), h.index("GPRD"); d = []
        for i in range(1, sh.nrows):
            r = sh.row_values(i); s = str(int(r[ia])) if isinstance(r[ia], float) and r[ia] > 1e7 else None
            if s is None and isinstance(r[ia], float): s = "%04d%02d%02d" % xlrd.xldate_as_tuple(r[ia], b.datemode)[:3]
            if s and isinstance(r[iv], float): d.append((f"{s[:4]}-{s[4:6]}-{s[6:8]}", r[iv]))
        m.series("gprd", "Geopolitical risk index, daily", "1985–2019 = 100", "D", "gpr", d[-900:], 1, extra={"g": "Risk in the news"})
    except Exception as e:  # noqa
        log("  gpr daily", str(e)[:140])
    return f"to {max(D['GPR'])}; {len(co)} countries"


def views(m):
    """VIEWS (Uppsala and PRIO): an open forecast of deaths in state-based conflict, by country and month."""
    j = jget("https://api.viewsforecasting.org/", tries=3); runs = j.get("runs") or []; log("  views runs", runs[-8:])
    c = sorted((r for r in runs if re.match(r"^fatalities00\d_20\d\d_\d\d_t\d\d$", r)), key=lambda r: r.split("_")[1:]); run = c[-1]
    meta = jget(f"https://api.viewsforecasting.org/{run}", tries=2); log("  views meta", str(meta)[:300])
    out, url = {}, f"https://api.viewsforecasting.org/{run}/cm/sb?pagesize=1000"; n = 0; cols = None
    while url and n < 12:
        q = jget(url, tries=3, timeout=90); n += 1
        for x in q.get("data", []):
            cols = cols or list(x); v = f(x.get("main_mean")) if x.get("main_mean") is not None else f(x.get("main_mean_ln")); out.setdefault(x.get("isoab") or x.get("name"), {})[f"{x['year']}-{int(x['month']):02d}"] = [rnd(v, 2), rnd(f(x.get("main_dich")), 3)]
        url = q.get("next_page") or None
    log("  views cols", cols)
    if len(out) < 80: raise RuntimeError(f"views {len(out)}")
    ms = sorted({k for v in out.values() for k in v})[:12]; m.o["x"]["views"] = {"run": run, "m": ms, "d": {i: [v.get(k) for k in ms] for i, v in out.items() if any((v.get(k) or [0])[0] and v[k][0] >= 0.5 for k in ms)}}
    m.src("views", "VIEWS conflict forecasts (Uppsala University and PRIO)", "https://viewsforecasting.org/", run, "Hegre et al. (2021), VIEWS")
    return f"{run} {ms[0]}..{ms[-1]} {len(out)}"


def aid(m):
    j = jget(f"https://api.hpc.tools/v2/public/plan/year/{YEAR}", tries=3, timeout=90)["data"]; g = {}
    try:   # funding received by each plan, from the tracking service's flow totals
        q = jget(f"https://api.hpc.tools/v1/public/fts/flow?year={YEAR}&groupby=plan", tries=2, timeout=120)["data"]["report3"]["fundingTotals"]["objects"]
        g = {str(x.get("id")): x.get("totalFunding") for o_ in q for x in o_.get("singleFundingObjects", []) if x.get("id")}; log("  fts flow", len(g), list(g.items())[:3])
    except Exception as e:  # noqa
        log("  fts flow", str(e)[:140])
    if not g:   # the same totals as published on the Humanitarian Data Exchange
        try:
            pk = jget("https://data.humdata.org/api/3/action/package_show?id=global-requirements-and-funding-data", tries=2)["result"]["resources"]; log("  hdx fts", [r["name"] for r in pk][:8])
            u = next(r["url"] for r in pk if "global.csv" in r["name"].lower() or "requirements_funding_global" in r["url"].lower())
            for r in rows(text(u, timeout=120)):
                if str(r.get("year")) == str(YEAR) and r.get("id") and f(r.get("funding")): g[str(int(float(r["id"])))] = (g.get(str(int(float(r["id"])))) or 0) + f(r["funding"])
            log("  hdx fts funding", len(g), list(g.items())[:3])
        except Exception as e:  # noqa
            log("  hdx fts", str(e)[:140])
    out = []
    for p in j:
        req = f((p.get("revisedRequirements") if p.get("revisedRequirements") is not None else p.get("origRequirements"))); nm = (p.get("planVersion") or {}).get("name") or p.get("name")
        if req and nm: out.append([nm[:70], round(req), round(g.get(str(p["id"])) or 0), [l.get("iso3") for l in p.get("locations", []) if l.get("iso3")][:3]])
    out.sort(key=lambda z: -z[1])
    if len(out) < 8: raise RuntimeError(f"plans {len(out)}")
    m.o["x"]["plans"] = {"y": YEAR, "d": out[:60]}; m.src("fts", "UN OCHA Financial Tracking Service", "https://fts.unocha.org/", TODAY)
    return f"{len(out)} plans, need {sum(x[1] for x in out) / 1e9:.1f}bn funded {sum(x[2] for x in out) / 1e9:.1f}bn"


def run():
    m = Mod("conflict")
    m.block("ucdp_year", lambda: ucdp_year(m), ["c:deaths", "s:d_sb", "s:d_ns", "s:d_os", "src:ucdp"])
    m.block("ucdp_acd", lambda: ucdp_acd(m), ["s:n_interstate", "s:n_civil", "s:n_intl", "s:n_colonial", "s:n_war", "src:acd"])
    m.block("ucdp_now", lambda: ucdp_now(m), ["x:now", "src:cand"])
    m.block("unhcr", lambda: unhcr(m), ["x:flows", "s:refug", "s:asyl", "s:idps", "src:unhcr"])
    m.block("gpr", lambda: gpr(m), ["s:gpr", "s:gprt", "s:gpra", "s:gprh", "s:gprd", "x:gprc", "src:gpr"])
    m.block("views", lambda: views(m), ["x:views", "src:views"])
    m.block("aid", lambda: aid(m), ["x:plans", "src:fts"])
    for code, cid, nm, u in (("MS.MIL.XPND.GD.ZS", "mil", "Military spending, share of GDP", "%"), ("MS.MIL.XPND.CD", "milusd", "Military spending", "$"), ("VC.IHR.PSRC.P5", "homi", "Homicides per 100,000 people", ""), ("SM.POP.RHCR.EO", "refo", "Refugees by origin", "people"), ("SM.POP.RHCR.EA", "refa", "Refugees hosted", "people"), ("SP.POP.TOTL", "pop", "Population", "people")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1990)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (SIPRI, UNODC, UNHCR data)", "https://data.worldbank.org/")
    for slug in ("deaths-in-state-based-conflicts-by-type", "nuclear-warhead-stockpiles-lines", "un-peacekeeping-forces"):
        def b(slug=slug):
            d, info = owid(slug, tries=1); m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: [[a, rnd(v)] for a, v in sorted(s.items())[-120:]] for e, s in x.items() if e == "WLD" or len(x) < 14} for c, x in list(d.items())[:8]}}; owid_src(m, "o_" + slug.replace("-", "_"), info); return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b, ["x:o_" + slug.replace("-", "_"), "src:o_" + slug.replace("-", "_")])
    m.write()
