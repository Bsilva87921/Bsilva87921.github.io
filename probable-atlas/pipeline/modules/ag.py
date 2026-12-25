"""Module 5: agriculture and food."""
import re
from common import *
from places import iso3

PSD = {"grains": "https://apps.fas.usda.gov/psdonline/downloads/psd_grains_pulses_csv.zip", "oil": "https://apps.fas.usda.gov/psdonline/downloads/psd_oilseeds_csv.zip", "sugar": "https://apps.fas.usda.gov/psdonline/downloads/psd_sugar_csv.zip", "coffee": "https://apps.fas.usda.gov/psdonline/downloads/psd_coffee_csv.zip", "cotton": "https://apps.fas.usda.gov/psdonline/downloads/psd_cotton_csv.zip"}
CROPS = {"Wheat": ("wheat", "Wheat"), "Corn": ("corn", "Corn (maize)"), "Rice, Milled": ("rice", "Rice"), "Oilseed, Soybean": ("soy", "Soybeans"), "Barley": ("barley", "Barley"), "Sorghum": ("sorghum", "Sorghum"), "Oil, Palm": ("palm", "Palm oil"), "Sugar, Centrifugal": ("sugar", "Sugar"), "Coffee, Green": ("coffee", "Coffee"), "Cotton": ("cotton", "Cotton")}
ATTR = {"Production": "p", "Area Harvested": "a", "Yield": "y", "Ending Stocks": "e", "Domestic Consumption": "d", "Exports": "x", "Imports": "m", "Beginning Stocks": "b", "TY Exports": None, "TY Imports": None}


def psd(m):
    crops, asof = {}, ""
    for grp, url in PSD.items():
        try:
            raw = unzip(get(url, tries=4, timeout=240), r"\.csv$").decode("utf-8", "replace")
        except Exception as e:  # noqa
            log("  psd", grp, str(e)[:160])
            continue
        n = 0
        for r in csv.DictReader(io.StringIO(raw)):
            c = CROPS.get(r["Commodity_Description"])
            if not c:
                continue
            a = ATTR.get(r["Attribute_Description"].strip())
            if not a:
                continue
            y, v = int(r["Market_Year"]), f(r["Value"])
            if v is None or y < 1960:
                continue
            crops.setdefault(c[0], {"n": c[1], "u": {}, "d": {}})["u"][a] = r["Unit_Description"].strip("() ")
            crops[c[0]]["d"].setdefault(r["Country_Name"].strip(), {}).setdefault(a, {})[y] = v
            if y >= YEAR - 1:
                asof = max(asof, f"{r['Calendar_Year']}-{int(r['Month'] or 0):02d}")
            n += 1
        log("  psd", grp, n)
    if "wheat" not in crops and "corn" not in crops:
        raise RuntimeError("no PSD")
    out = {}
    for k, c in crops.items():
        D = c["d"]; yrs = sorted({y for x in D.values() for y in x.get("p", {})}); y0, y1 = yrs[0], yrs[-1]
        W = {a: {} for a in "paedxmb"}
        # the USDA lists the EU as one country from 1999 on and its members before that, so the sum never double counts by year
        for nm, x in D.items():
            for a in W:
                for y, v in x.get(a, {}).items():
                    W[a][y] = W[a].get(y, 0) + v
        wl = {a: [rnd(W[a].get(y)) for y in range(y0, y1 + 1)] for a in W if W[a]}
        rank = sorted(D, key=lambda n: -max([D[n].get("p", {}).get(y, 0) for y in (y1, y1 - 1)] + [0]))
        imp = sorted(D, key=lambda n: -max([D[n].get("m", {}).get(y, 0) for y in (y1, y1 - 1)] + [0]))
        keep = list(dict.fromkeys(rank[:24] + imp[:16]))
        cs = {}
        for nm in keep:
            x = D[nm]; iso = iso3(nm) or nm
            s = 1970; cs[iso] = {"n": nm, **{a: [rnd(x.get(a, {}).get(y)) for y in range(s, y1 + 1)] for a in "payexmd" if x.get(a)}}
        latest = {}
        for nm, x in D.items():
            iso = iso3(nm)
            if iso and x.get("p", {}).get(y1): latest[iso] = [rnd(x["p"].get(y1)), rnd(x.get("y", {}).get(y1)), rnd(x.get("a", {}).get(y1)), rnd(x.get("x", {}).get(y1)), rnd(x.get("m", {}).get(y1))]
        out[k] = {"n": c["n"], "u": c["u"], "y0": y0, "y1": y1, "w": wl, "c0": 1970, "c": cs, "map": latest}
    m.o["x"]["psd"] = out
    m.src("psd", "USDA Foreign Agricultural Service, Production, Supply and Distribution", "https://apps.fas.usda.gov/psdonline/", asof)
    return {k: (v["y0"], v["y1"], len(v["c"]), len(v["map"])) for k, v in out.items()}


def ffpi(m):
    t = ""
    for p in ("https://www.fao.org/worldfoodsituation/foodpricesindex/en/", "https://www.fao.org/worldfoodsituation/foodpricesindex/en"):
        try:
            t = text(p, tries=3); break
        except Exception as e:  # noqa
            log("  ffpi page", str(e)[:120])
    links = [u if u.startswith("http") else "https://www.fao.org" + u for u in re.findall(r'href="([^"]*food_price_indices_data[^"]*)"', t)]
    links += ["https://www.fao.org/media/docs/worldfoodsituationlibraries/default-document-library/food_price_indices_data.csv", "https://www.fao.org/fileadmin/templates/worldfood/Reports_and_docs/food_price_indices_data.csv"]
    err = None
    for u in dict.fromkeys(l.replace("&amp;", "&") for l in links):
        try:
            b = get(u, tries=2)
            if b[:2] == b"PK":
                wbk = xlsx(b); ws = wbk[next((n for n in wbk.sheetnames if "Monthly" in n), wbk.sheetnames[0])]
                rs = [[("" if c is None else (c.strftime("%Y-%m") if hasattr(c, "strftime") else str(c))) for c in r] for r in ws.iter_rows(values_only=True)]
            else:
                rs = list(csv.reader(io.StringIO(b.decode("latin-1"))))
            h = next(i for i, r in enumerate(rs) if r and r[0].strip().lower() == "date")
            cols = {c.strip().lower(): j for j, c in enumerate(rs[h]) if c.strip()}
            n = 0
            for key, sid, nm in (("food price index", "ffpi", "FAO Food Price Index"), ("meat", "f_meat", "Meat"), ("dairy", "f_dairy", "Dairy"), ("cereals", "f_cereal", "Cereals"), ("oils", "f_oils", "Vegetable oils"), ("sugar", "f_sugar", "Sugar")):
                j = next((v for c, v in cols.items() if c.startswith(key)), None)
                d = {}
                for r in rs[h + 1:]:
                    mm = re.match(r"^(\d{4})-(\d{2})", r[0].strip()) if r and r[0] else None
                    if mm and j is not None and j < len(r):
                        d[f"{mm[1]}-{mm[2]}"] = f(r[j])
                m.series(sid, nm, "2014–16 = 100", "M", "fao", d, 1, extra={"g": "FAO food prices"}); n += 1
            m.src("fao", "FAO Food Price Index", "https://www.fao.org/worldfoodsituation/foodpricesindex/en/", max(k for k, v in d.items() if v is not None))
            return f"{n} from {u[-70:]}"
        except Exception as e:  # noqa
            err = e; log("  ffpi", u[-60:], str(e)[:120])
    raise RuntimeError(f"ffpi {err}; links {len(links)}")


def drought(m):
    e = TODAY.strftime("%-m/%-d/%Y")
    j = None
    for base in ("https://usdmdataservices.unl.edu/api/USStatistics/GetDroughtSeverityStatisticsByAreaPercent?aoi=us", "https://usdmdataservices.unl.edu/api/USStatistics/GetDroughtSeverityStatisticsByAreaPercent?aoi=conus"):
        for st in ("1", "2"):
            try:
                j = jget(f"{base}&startdate=1/4/2000&enddate={e}&statisticsType={st}", headers={"Accept": "application/json"}, tries=2, timeout=90)
                if j: break
            except Exception as ex:  # noqa
                log("  usdm", st, str(ex)[:120])
        if j: break
    if not j: raise RuntimeError("no drought data")
    k = {x.lower(): x for x in j[0]}
    dk = k.get("mapdate") or k.get("validstart")
    d = [(re.sub(r"[^\d]", "", str(r[dk]))[:8], f(r[k["d1"]]), f(r[k["d3"]])) for r in j]
    iso = lambda s: f"{s[:4]}-{s[4:6]}-{s[6:8]}"
    m.series("drought", "US area in drought (D1 or worse)", "%", "W", "usdm", [(iso(a), b) for a, b, _ in d], 1, extra={"g": "Growing conditions"})
    m.series("drought3", "US area in extreme drought (D3 or worse)", "%", "W", "usdm", [(iso(a), c) for a, _, c in d], 1, extra={"g": "Growing conditions"})
    m.src("usdm", "US Drought Monitor", "https://droughtmonitor.unl.edu/", iso(max(d)[0]))
    return f"{len(d)} weeks to {max(d)[0]}"


BELTS = [("US Corn Belt", "USA", 41.6, -93.6, "corn, soybeans"), ("US Great Plains", "USA", 38.5, -98.8, "wheat"), ("Canadian Prairies", "CAN", 51.5, -107.0, "wheat, canola"), ("Brazil, Mato Grosso", "BRA", -13.0, -55.9, "soybeans, corn"), ("Argentine Pampas", "ARG", -34.0, -61.5, "soybeans, corn, wheat"), ("France, Paris Basin", "FRA", 48.5, 2.2, "wheat"), ("Ukraine", "UKR", 49.0, 32.0, "corn, wheat"), ("Southern Russia", "RUS", 45.6, 41.0, "wheat"), ("Punjab, India", "IND", 30.9, 75.8, "wheat, rice"), ("North China Plain", "CHN", 36.5, 115.6, "wheat, corn"), ("Northeast China", "CHN", 45.7, 126.6, "corn, soybeans"), ("Mekong Delta", "VNM", 10.0, 105.7, "rice"), ("Southeast Australia", "AUS", -35.1, 147.0, "wheat"), ("Nigerian savanna", "NGA", 11.0, 7.7, "corn, sorghum"), ("Ethiopian highlands", "ETH", 9.0, 38.8, "teff, corn"), ("Java", "IDN", -7.3, 110.4, "rice")]


def belts(m):
    """Rain and heat over the last 90 days in sixteen farm regions, against the same 90 days in every year since 2001."""
    out = []
    end = TODAY - dt.timedelta(days=5)
    for nm, iso, la, lo, cr in BELTS:
        try:
            j = jget(f"https://power.larc.nasa.gov/api/temporal/daily/point?parameters=PRECTOTCORR,T2M,T2M_MAX&community=AG&longitude={lo}&latitude={la}&start=20010101&end={end:%Y%m%d}&format=JSON", tries=3, timeout=150)["properties"]["parameter"]
            P, T, X = ({k: v for k, v in j[z].items() if v is not None and v > -900} for z in ("PRECTOTCORR", "T2M", "T2M_MAX"))
            last = max(k for k in P if k in T); L = dt.date(int(last[:4]), int(last[4:6]), int(last[6:]))
            def win(y):
                try: e = L.replace(year=y)
                except ValueError: e = dt.date(y, 2, 28)
                ks = [(e - dt.timedelta(days=i)).strftime("%Y%m%d") for i in range(90)]
                p, t, x = [P[k] for k in ks if k in P], [T[k] for k in ks if k in T], [X[k] for k in ks if k in X]
                return (sum(p) * 90 / len(p), sum(t) / len(t), sum(1 for v in x if v >= 32)) if len(p) > 80 and len(t) > 80 else None
            H = {y: win(y) for y in range(2002, L.year + 1)}; H = {y: v for y, v in H.items() if v}; now = H.pop(L.year); past = list(H.values())
            rp = sum(1 for v in past if v[0] < now[0]) / len(past) * 100; tm = sum(v[1] for v in past) / len(past)
            mo = []
            for i in range(11, -1, -1):
                k = ymadd(ym(L.year, L.month), -i).replace("-", ""); a = [v for d, v in P.items() if d.startswith(k)]; b = [sum(v for d, v in P.items() if d.startswith(str(y) + k[4:])) for y in range(2001, 2021)]
                mo.append([rnd(sum(a), 0), rnd(sum(b) / len(b), 0)])
            out.append(dict(n=nm, iso=iso, la=la, lo=lo, c=cr, rain=rnd(now[0], 0), rmean=rnd(sum(v[0] for v in past) / len(past), 0), rpct=round(rp), dt=rnd(now[1] - tm, 1), hot=now[2], hotm=rnd(sum(v[2] for v in past) / len(past), 1), mo=mo, last=L.isoformat()))
        except Exception as e:  # noqa
            log("  power", nm, str(e)[:140])
    if len(out) < 6: raise RuntimeError(f"only {len(out)} regions")
    m.o["x"]["belts"] = out
    m.src("power", "NASA POWER (MERRA-2 and satellite rainfall)", "https://power.larc.nasa.gov/", max(x["last"] for x in out))
    return f"{len(out)} regions"


def run():
    m = Mod("ag")
    m.block("psd", lambda: psd(m), ["x:psd", "src:psd"])
    m.block("ffpi", lambda: ffpi(m), ["s:ffpi", "s:f_meat", "s:f_dairy", "s:f_cereal", "s:f_oils", "s:f_sugar", "src:fao"])
    m.block("drought", lambda: drought(m), ["s:drought", "s:drought3", "src:usdm"])
    m.block("belts", lambda: belts(m), ["x:belts", "src:power"])
    for code, cid, nm, u in (("AG.YLD.CREL.KG", "cyield", "Cereal yield", "kg/ha"), ("AG.PRD.FOOD.XD", "fprod", "Food production index", "2014–16 = 100"), ("AG.CON.FERT.ZS", "fert", "Fertilizer use", "kg/ha"), ("NV.AGR.TOTL.ZS", "agshare", "Farming, share of GDP", "%"), ("SL.AGR.EMPL.ZS", "agemp", "Farming, share of jobs", "%"), ("AG.LND.ARBL.HA.PC", "arable", "Arable land per person", "ha"), ("TM.VAL.FOOD.ZS.UN", "foodimp", "Food, share of goods imports", "%"), ("TX.VAL.FOOD.ZS.UN", "foodexp", "Food, share of goods exports", "%"), ("AG.PRD.CREL.MT", "cprod", "Cereal production", "t")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1961)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (FAO data)", "https://data.worldbank.org/")
    for slug, k in (("wheat-yields", "y_wheat"), ("maize-yields", "y_corn"), ("rice-yields", "y_rice"), ("soybean-yields", "y_soy")):
        def b(slug=slug, k=k):
            d, info = owid(slug); c = next((x for x in d if "yield" in x.lower()), list(d)[0]); m.panel(k, {"y_wheat": "Wheat yield", "y_corn": "Corn (maize) yield", "y_rice": "Rice yield", "y_soy": "Soybean yield"}[k], "t/ha", "o_" + k, owid_iso(d[c]), y0=1961, nd=2); owid_src(m, "o_" + k, info, c); return list(d)
        m.block("owid_" + slug, b, ["c:" + k, "src:o_" + k])
    for slug in ("maize-attainable-yield", "maize-yield-gap", "wheat-yield-gap", "corn-yield-gap", "attainable-maize-yields", "long-term-cereal-yields-in-the-united-kingdom", "cereal-crop-yield-vs-fertilizer-application", "yields-of-important-staple-crops", "index-of-cereal-production-yield-and-land-use", "long-run-cereal-yields-in-the-uk", "wheat-attainable-yield", "crop-yield-gap", "maize-attainable-yields", "average-corn-yields-in-the-united-states"):
        def b2(slug=slug):
            d, info = owid(slug, tries=1); m.o["x"]["yg_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: sorted(s.items())[-1] if len(e) == 3 and e != "WLD" and e != "GBR" and e != "USA" else sorted(s.items())[::3] for e, s in x.items()} for c, x in list(d.items())[:3]}}; return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b2)
    m.write()
