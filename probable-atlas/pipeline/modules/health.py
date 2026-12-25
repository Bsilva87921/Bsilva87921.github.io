"""Module 11: healthcare and medicine."""
import re
from common import *
from places import iso3

SOC = "https://data.cdc.gov/resource/"


def nssp(m):
    q = urllib.parse.urlencode({"$where": "geography='United States' AND county='All'", "$limit": 5000, "$order": "week_end"}); r = jget(f"{SOC}rdmq-nq56.json?{q}", tries=3, timeout=90)
    if not r: raise RuntimeError("no nssp rows")
    log("  nssp", list(r[0])[:20], len(r))
    for k, sid, nm in (("percent_visits_influenza", "ed_flu", "Flu, share of US emergency visits"), ("percent_visits_covid", "ed_cov", "COVID-19, share of US emergency visits"), ("percent_visits_rsv", "ed_rsv", "RSV, share of US emergency visits"), ): m.series(sid, nm, "%", "W", "nssp", {x["week_end"][:10]: f(x.get(k)) for x in r}, 2, extra={"g": "US respiratory season"})
    m.series("ed_all", "Flu, COVID-19 and RSV, share of US emergency visits", "%", "W", "nssp", {x["week_end"][:10]: sum(f(x.get(k)) or 0 for k in ("percent_visits_influenza", "percent_visits_covid", "percent_visits_rsv")) for x in r}, 2, extra={"g": "US respiratory season"})
    m.src("nssp", "CDC National Syndromic Surveillance Program", "https://data.cdc.gov/Public-Health-Surveillance/NSSP-Emergency-Department-Visit-Trajectories-by-Sta/rdmq-nq56", max(x["week_end"][:10] for x in r))
    st = {}
    try:
        q = urllib.parse.urlencode({"$where": f"county='All' AND week_end>='{(TODAY - dt.timedelta(days=40)).isoformat()}'", "$limit": 5000})
        for x in jget(f"{SOC}rdmq-nq56.json?{q}", tries=2, timeout=90): st.setdefault(x["geography"], []).append((x["week_end"][:10], f(x.get("percent_visits_influenza")), f(x.get("percent_visits_covid")), f(x.get("percent_visits_rsv"))))
        m.o["x"]["edstate"] = {g: list(max(v)) for g, v in st.items()}
    except Exception as e:  # noqa
        log("  nssp states", str(e)[:120])
    return max(x["week_end"] for x in r)


def uscauses(m):
    """US death rates by cause, age-adjusted, twelve months ending each quarter."""
    r = jget(f"{SOC}489q-934x.json?$limit=5000", tries=3, timeout=90); log("  causes", list(r[0])[:12], len(r)); D = {}
    for x in r:
        if x.get("time_period") == "12 months ending with quarter" and x.get("rate_type") == "Age-adjusted" and f(x.get("rate_overall")) is not None: D.setdefault(x["cause_of_death"], {})[x["year_and_quarter"].replace(" ", "-")] = [f(x["rate_overall"]), f(x.get("rate_sex_female")), f(x.get("rate_sex_male"))]
    last = max(max(v) for v in D.values()); m.o["x"]["uscauses"] = {"q": last, "d": {c: [[q, rnd(v[q][0], 1), rnd(v[q][1], 1), rnd(v[q][2], 1)] for q in sorted(v)] for c, v in D.items()}}; m.src("vsrrq", "CDC NCHS, quarterly provisional mortality estimates", "https://www.cdc.gov/nchs/nvss/vsrr/mortality-dashboard.htm", last); return f"{len(D)} causes to {last}"


def overdose(m):
    q = urllib.parse.urlencode({"$where": "state='US' AND indicator='Number of Drug Overdose Deaths' AND period='12 month-ending'", "$limit": 5000}); r = jget(f"{SOC}xkb8-kh2a.json?{q}", tries=3, timeout=90); mon = {x: i + 1 for i, x in enumerate(("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"))}
    d = {ym(x["year"], mon[x["month"]]): f(x.get("predicted_value")) or f(x.get("data_value")) for x in r if x.get("month") in mon}; m.series("od", "US drug overdose deaths, 12 months ending", "deaths", "M", "vsrr", d, 0, extra={"g": "US mortality"}); m.src("vsrr", "CDC provisional drug overdose death counts", "https://www.cdc.gov/nchs/nvss/vsrr/drug-overdose-data.htm", max(d)); return f"{max(d)} {d[max(d)]}"


def measles(m):
    out = {}
    for u in ("https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesYear.json", "https://www.cdc.gov/wcms/vizdata/measles/MeaslesCasesWeekly.json"):
        try:
            j = jget(u, tries=2)
            if isinstance(j, dict): log("  measles keys", list(j)[:8]); j = next((v for v in j.values() if isinstance(v, list) and len(v) > 5), [])
            log("  measles", str(j[-1])[:200], len(j)); out[u.split("Cases")[1][:4]] = j[-400:]
        except Exception as e:  # noqa
            log("  measles", str(e)[:120])
    y = {}
    for x in out.get("Year", []):
        L_ = {str(a).lower(): b for a, b in x.items()}; v = f(L_.get("cases") if L_.get("cases") is not None else L_.get("cases_calendar_year")); yr = f(L_.get("year")); flt = str(x.get("filter") or "")
        if v is not None and yr and yr > 1980: y[int(yr)] = max(v, y.get(int(yr), 0))
    m.series("measles", "US measles cases", "cases", "A", "cdcm", y, 0, extra={"g": "US outbreaks"}); m.src("cdcm", "CDC measles cases and outbreaks", "https://www.cdc.gov/measles/data-research/index.html", max(y)); return list(y.items())[-4:]


def don(m):
    out = []
    for u in ("https://www.who.int/api/news/diseaseoutbreaknews?$orderby=PublicationDateAndTime%20desc&$top=80&sf_culture=en", "https://www.who.int/api/news/diseaseoutbreaknews?$orderby=PublicationDate%20desc&$top=80", "https://www.who.int/api/hubs/diseaseoutbreaknews?sf_culture=en&$orderby=PublicationDateAndTime%20desc&$top=80"):
        try:
            j = jget(u, tries=2, timeout=60)["value"]
            for x in j:
                t = x.get("OverrideTitle") if x.get("UseOverrideTitle") else x.get("Title"); t = t or x.get("Title") or ""; d = (x.get("PublicationDateAndTime") or x.get("PublicationDate") or "")[:10]; parts = re.split(r"\s*[-–—]\s*", t); cs = [iso3(p) for p in re.split(r",| and ", parts[-1])] if len(parts) > 1 else []
                out.append([d, re.sub(r"\s+", " ", t).strip()[:120], [c for c in cs if c][:3], "https://www.who.int/emergencies/disease-outbreak-news/item/" + (x.get("UrlName") or (x.get("ItemDefaultUrl") or "").strip("/"))])
            if out: break
        except Exception as e:  # noqa
            log("  don", str(e)[:140])
    if not out: raise RuntimeError("no DON")
    out.sort(reverse=True); m.o["x"]["don"] = out; m.src("don", "WHO Disease Outbreak News", "https://www.who.int/emergencies/disease-outbreak-news", out[0][0]); return out[:3]


def fda(m):
    F = "https://api.fda.gov/"; o = {}
    def cnt(p): return [[x.get("term") or x.get("time"), x["count"]] for x in jget(F + p, tries=2, gap=0.4)["results"]]
    y0 = f"{YEAR}0101"; t = TODAY.strftime("%Y%m%d")
    for k, p in (("recalls", f"drug/enforcement.json?search=report_date:[{y0}+TO+{t}]&count=classification.exact"), ("recallsF", f"food/enforcement.json?search=report_date:[{y0}+TO+{t}]&count=classification.exact"), ("recallsD", f"device/enforcement.json?search=report_date:[{y0}+TO+{t}]&count=classification.exact"), ("shortCat", 'drug/shortages.json?search=status:"Current"&count=therapeutic_category.exact&limit=20'), ("shortStat", "drug/shortages.json?count=status.exact")):
        try: o[k] = cnt(p)
        except Exception as e:  # noqa
            log("  fda", k, str(e)[:120])
    try:
        ap = {}
        for y in range(2000, YEAR + 1): ap[y] = jget(F + f'drug/drugsfda.json?search=submissions.submission_type:"ORIG"+AND+submissions.submission_status:"AP"+AND+submissions.submission_status_date:[{y}0101+TO+{y}1231]+AND+openfda.product_type:"HUMAN+PRESCRIPTION+DRUG"&limit=1', tries=2, gap=0.4)["meta"]["results"]["total"]
        o["orig"] = ap
    except Exception as e:  # noqa
        log("  fda approvals", str(e)[:140])
    try:
        r = jget(F + 'drug/shortages.json?search=status:"Current"&sort=initial_posting_date:desc&limit=40', tries=2)["results"]; o["short"] = [[x.get("generic_name"), x.get("initial_posting_date"), (x.get("therapeutic_category") or [""])[0], x.get("shortage_reason") or ""] for x in r]
        r = jget(F + f"drug/enforcement.json?search=report_date:[{y0}+TO+{t}]+AND+classification:\"Class+I\"&sort=report_date:desc&limit=20", tries=2)["results"]; o["classI"] = [[x.get("report_date"), (x.get("product_description") or "")[:110], (x.get("reason_for_recall") or "")[:140], x.get("recalling_firm")] for x in r]
    except Exception as e:  # noqa
        log("  fda lists", str(e)[:140])
    if not o: raise RuntimeError("no fda")
    m.o["x"]["fda"] = o; m.src("fda", "openFDA", "https://open.fda.gov/", TODAY); return {k: len(v) for k, v in o.items()}


def trials(m):
    B = "https://clinicaltrials.gov/api/v2/studies?countTotal=true&pageSize=1&fields=NCTId&"; n = lambda q: jget(B + q, tries=3, gap=0.25)["totalCount"]; o = {}
    o["recruiting"] = n("filter.overallStatus=RECRUITING"); o["phase"] = {p: n(f"filter.overallStatus=RECRUITING&filter.advanced=AREA[Phase]{p}") for p in ("PHASE1", "PHASE2", "PHASE3", "PHASE4")}
    o["area"] = {c: n("filter.overallStatus=RECRUITING&query.cond=" + urllib.parse.quote(c)) for c in ("cancer", "heart disease", "diabetes", "depression", "Alzheimer disease", "obesity", "HIV infection", "asthma", "stroke", "chronic kidney disease", "Parkinson disease", "sickle cell disease", "malaria", "tuberculosis")}
    o["year"] = {y: n(f"filter.advanced=AREA[StartDate]RANGE[{y}-01-01,{y}-12-31]") for y in range(2005, YEAR + 1)}
    m.o["x"]["trials"] = o; m.src("ctgov", "ClinicalTrials.gov", "https://clinicaltrials.gov/data-api/about-api", TODAY); return o["recruiting"]


def run():
    m = Mod("health")
    for code, cid, nm, u in (("SP.DYN.LE00.IN", "le", "Life expectancy", "years"), ("SH.XPD.CHEX.PP.CD", "hepc", "Health spending per person", "PPP $"), ("SH.XPD.CHEX.GD.ZS", "hegdp", "Health spending, share of GDP", "%"), ("SH.XPD.OOPC.CH.ZS", "oop", "Out-of-pocket share of health spending", "%"), ("SH.DYN.MORT", "u5", "Under-5 deaths per 1,000 births", ""), ("SH.STA.MMRT", "mmr", "Maternal deaths per 100,000 births", ""), ("SH.IMM.MEAS", "mcv", "Children vaccinated against measles", "%"), ("SH.IMM.IDPT", "dtp", "Children vaccinated against DTP", "%"), ("SH.MED.PHYS.ZS", "docs", "Doctors per 1,000 people", ""), ("SH.MED.BEDS.ZS", "beds", "Hospital beds per 1,000 people", ""), ("SH.DYN.NCOM.ZS", "ncd", "Chance of dying at 30–70 from four chronic diseases", "%"), ("SH.STA.DIAB.ZS", "diab", "Adults with diabetes", "%"), ("SH.PRV.SMOK", "smok", "Adults who smoke", "%"), ("SH.TBS.INCD", "tb", "Tuberculosis cases per 100,000", ""), ("SH.MLR.INCD.P3", "mal", "Malaria cases per 1,000 at risk", ""), ("SH.DYN.AIDS.ZS", "hiv", "HIV prevalence, ages 15–49", "%"), ("SH.DTH.NCOM.ZS", "dncd", "Deaths from chronic diseases, share of all", "%"), ("SH.DTH.COMM.ZS", "dcom", "Deaths from infections, childbirth and poor nutrition, share of all", "%"), ("SH.DTH.INJR.ZS", "dinj", "Deaths from injuries, share of all", "%"), ("SH.H2O.SMDW.ZS", "h2o", "Safely managed drinking water", "%"), ("SP.POP.65UP.TO.ZS", "old", "People aged 65 or older", "%"), ("NY.GDP.PCAP.PP.KD", "gdppc", "GDP per person", "2021 PPP $"), ("SP.POP.TOTL", "pop", "Population", "people")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1960 if cid in ("le", "u5", "pop") else 1990)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (WHO, UN, UNICEF data)", "https://data.worldbank.org/")
    m.block("nssp", lambda: nssp(m), ["s:ed_flu", "s:ed_cov", "s:ed_rsv", "s:ed_all", "x:edstate", "src:nssp"]); m.block("uscauses", lambda: uscauses(m), ["x:uscauses", "src:vsrrq"]); m.block("overdose", lambda: overdose(m), ["s:od", "src:vsrr"]); m.block("measles", lambda: measles(m), ["s:measles", "src:cdcm"]); m.block("don", lambda: don(m), ["x:don", "src:don"]); m.block("fda", lambda: fda(m), ["x:fda", "src:fda"]); m.block("trials", lambda: trials(m), ["x:trials", "src:ctgov"])
    for slug, cid, nm, u, y0 in (("healthy-life-expectancy-at-birth", "hale", "Healthy life expectancy", "years", 2000), ("life-expectancy", "lel", "Life expectancy, long history", "years", 1770), ("share-of-adults-defined-as-obese", "obes", "Adults with obesity", "%", 1990), ("total-healthcare-expenditure-gdp", "hel", "Health spending, long history", "% of GDP", 1880), ("median-age", "age", "Median age", "years", 1950)):
        def b(slug=slug, cid=cid, nm=nm, u=u, y0=y0):
            d, info = owid(slug, tries=2); c = list(d)[0]; D = owid_iso(d[c]); D = {k: v for k, v in D.items() if cid != "lel" or k in ("WLD", "USA", "GBR", "SWE", "FRA", "JPN", "CHN", "IND", "BRA", "NGA", "ZAF", "KOR", "DEU", "RUS", "MEX", "EGY", "ETH", "GNB", "PRT")}; m.panel(cid, nm, u, "o_" + cid, D, y0=y0, nd=1); owid_src(m, "o_" + cid, info, c); return list(d)[:5]
        m.block("owid_" + slug, b, ["c:" + cid, "src:o_" + cid])
    for slug in ("global-vaccination-coverage", "universal-health-coverage-index", "child-mortality-around-the-world"):
        def b2(slug=slug):
            d, info = owid(slug, tries=1); keep = ("WLD", "USA", "CHN", "IND", "NGA", "BRA", "DEU", "JPN", "GBR"); m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: [[a, rnd(v, 0 if abs(v) > 100 else None)] for a, v in sorted(s.items())[-34:]] for e, s in x.items() if e in keep or len(x) < 12} for c, x in list(d.items())[:44]}}; owid_src(m, "o_" + slug.replace("-", "_"), info); return {c: len(x) for c, x in list(d.items())[:50]}
        m.block("owid_" + slug, b2, ["x:o_" + slug.replace("-", "_"), "src:o_" + slug.replace("-", "_")])
    m.write()
