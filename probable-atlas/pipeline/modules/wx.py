"""Module 4: weather and climate."""
import re
from common import *

CITIES = [  # name, country, lat, lon
    ("Orlando", "USA", 28.54, -81.38), ("New York", "USA", 40.71, -74.01), ("Los Angeles", "USA", 34.05, -118.24), ("Chicago", "USA", 41.88, -87.63), ("Houston", "USA", 29.76, -95.37), ("Miami", "USA", 25.76, -80.19), ("Phoenix", "USA", 33.45, -112.07), ("Seattle", "USA", 47.61, -122.33), ("Denver", "USA", 39.74, -104.99), ("Anchorage", "USA", 61.22, -149.9), ("Honolulu", "USA", 21.31, -157.86), ("Toronto", "CAN", 43.65, -79.38), ("Vancouver", "CAN", 49.28, -123.12), ("Mexico City", "MEX", 19.43, -99.13), ("Havana", "CUB", 23.11, -82.37), ("San Juan", "PRI", 18.47, -66.11),
    ("Bogotá", "COL", 4.71, -74.07), ("Lima", "PER", -12.05, -77.04), ("Quito", "ECU", -0.18, -78.47), ("São Paulo", "BRA", -23.55, -46.63), ("Rio de Janeiro", "BRA", -22.91, -43.17), ("Manaus", "BRA", -3.12, -60.02), ("Buenos Aires", "ARG", -34.6, -58.38), ("Santiago", "CHL", -33.45, -70.67), ("Ushuaia", "ARG", -54.8, -68.3),
    ("London", "GBR", 51.51, -0.13), ("Paris", "FRA", 48.86, 2.35), ("Lisbon", "PRT", 38.72, -9.14), ("Madrid", "ESP", 40.42, -3.7), ("Rome", "ITA", 41.9, 12.5), ("Berlin", "DEU", 52.52, 13.41), ("Amsterdam", "NLD", 52.37, 4.9), ("Stockholm", "SWE", 59.33, 18.07), ("Oslo", "NOR", 59.91, 10.75), ("Reykjavik", "ISL", 64.15, -21.94), ("Warsaw", "POL", 52.23, 21.01), ("Kyiv", "UKR", 50.45, 30.52), ("Athens", "GRC", 37.98, 23.73), ("Istanbul", "TUR", 41.01, 28.98), ("Moscow", "RUS", 55.76, 37.62), ("Yakutsk", "RUS", 62.03, 129.73),
    ("Cairo", "EGY", 30.04, 31.24), ("Bissau", "GNB", 11.86, -15.6), ("Dakar", "SEN", 14.72, -17.47), ("Accra", "GHA", 5.6, -0.19), ("Lagos", "NGA", 6.52, 3.38), ("Addis Ababa", "ETH", 9.03, 38.74), ("Nairobi", "KEN", -1.29, 36.82), ("Kinshasa", "COD", -4.44, 15.27), ("Luanda", "AGO", -8.84, 13.23), ("Johannesburg", "ZAF", -26.2, 28.05), ("Cape Town", "ZAF", -33.92, 18.42), ("Casablanca", "MAR", 33.57, -7.59), ("Khartoum", "SDN", 15.5, 32.56), ("Antananarivo", "MDG", -18.88, 47.51), ("Maputo", "MOZ", -25.97, 32.57),
    ("Dubai", "ARE", 25.2, 55.27), ("Riyadh", "SAU", 24.71, 46.68), ("Tehran", "IRN", 35.69, 51.39), ("Baghdad", "IRQ", 33.31, 44.37), ("Jerusalem", "ISR", 31.77, 35.21), ("Karachi", "PAK", 24.86, 67.01), ("Delhi", "IND", 28.61, 77.21), ("Mumbai", "IND", 19.08, 72.88), ("Kolkata", "IND", 22.57, 88.36), ("Bengaluru", "IND", 12.97, 77.59), ("Dhaka", "BGD", 23.81, 90.41), ("Kathmandu", "NPL", 27.72, 85.32), ("Tashkent", "UZB", 41.3, 69.24), ("Almaty", "KAZ", 43.24, 76.89),
    ("Bangkok", "THA", 13.76, 100.5), ("Hanoi", "VNM", 21.03, 105.85), ("Singapore", "SGP", 1.35, 103.82), ("Jakarta", "IDN", -6.21, 106.85), ("Manila", "PHL", 14.6, 120.98), ("Hong Kong", "HKG", 22.32, 114.17), ("Shanghai", "CHN", 31.23, 121.47), ("Beijing", "CHN", 39.9, 116.41), ("Chengdu", "CHN", 30.57, 104.07), ("Ulaanbaatar", "MNG", 47.89, 106.91), ("Seoul", "KOR", 37.57, 126.98), ("Tokyo", "JPN", 35.68, 139.69), ("Sapporo", "JPN", 43.06, 141.35),
    ("Sydney", "AUS", -33.87, 151.21), ("Melbourne", "AUS", -37.81, 144.96), ("Perth", "AUS", -31.95, 115.86), ("Darwin", "AUS", -12.46, 130.84), ("Auckland", "NZL", -36.85, 174.76), ("Suva", "FJI", -18.14, 178.44), ("Nuuk", "GRL", 64.18, -51.69), ("Longyearbyen", "SJM", 78.22, 15.65), ("McMurdo Station", "ATA", -77.85, 166.67),
]
GHCN = [("USW00094728", "New York (Central Park)"), ("USW00012815", "Orlando"), ("USW00012839", "Miami"), ("USW00023183", "Phoenix"), ("USW00094846", "Chicago (O'Hare)"), ("USW00023174", "Los Angeles (LAX)"), ("USW00012918", "Houston (Hobby)"), ("UKE00105915", "Oxford"), ("UK000056225", "Oxford"), ("JA000047662", "Tokyo"), ("IN022023000", "Delhi"), ("SW000002485", "Stockholm"), ("GME00111445", "Berlin"), ("GM000003319", "Berlin (Dahlem)"), ("ASN00066062", "Sydney"), ("ASN00086071", "Melbourne"), ("SP000003195", "Madrid")]


def gistemp(m):
    for fn, sid, nm in (("GLB", "gt", "Global temperature vs 1951–1980"), ("NH", "gt_nh", "Northern Hemisphere vs 1951–1980"), ("SH", "gt_sh", "Southern Hemisphere vs 1951–1980")):
        t = text(f"https://data.giss.nasa.gov/gistemp/tabledata_v4/{fn}.Ts+dSST.csv")
        t = t[t.index("Year,"):]
        d = {}
        for r in rows(t):
            for i, mo in enumerate(("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec")):
                v = f(r.get(mo))
                if v is not None:
                    d[ym(r["Year"], i + 1)] = v
        m.series(sid, nm, "°C", "M", "giss", d, 2)
    z = rows(text("https://data.giss.nasa.gov/gistemp/tabledata_v4/ZonAnn.Ts+dSST.csv"))
    bands = [c for c in z[0] if re.match(r"^(\d+|EQU|90S|64S|44S|24S)[NS]?-", c)]
    m.o["x"]["zonal"] = {"b": bands, "y0": int(z[0]["Year"]), "v": [[rnd(f(r[b]), 2) for r in z] for b in bands]}
    m.src("giss", "NASA GISTEMP v4", "https://data.giss.nasa.gov/gistemp/", max(d))
    return f"to {max(d)}; bands {bands}"


def gases(m):
    def gml(url, vcol):
        out = {}
        ls = [l for l in text(url).splitlines() if l and not l.startswith("#")]
        rd = csv.DictReader(ls)
        for r in rd:
            v = f(r.get(vcol))
            if v and v > 0:
                out[ym(r["year"], r["month"])] = v
        return out
    co2 = gml("https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.csv", "average")
    m.series("co2", "Carbon dioxide at Mauna Loa", "ppm", "M", "gml", co2, 2)
    for g, nm, u in (("ch4", "Methane, global", "ppb"), ("n2o", "Nitrous oxide, global", "ppb")):
        try:
            m.series(g, nm, u, "M", "gml", gml(f"https://gml.noaa.gov/webdata/ccgg/trends/{g}/{g}_mm_gl.csv", "average"), 1)
        except Exception as e:  # noqa
            log("  ", g, str(e)[:150])
    try:
        ls = [l for l in text("https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_daily_mlo.csv").splitlines() if l and not l.startswith("#")]
        d = [(f"{int(a[0]):04d}-{int(a[1]):02d}-{int(a[2]):02d}", f(a[4])) for a in (l.split(",") for l in ls) if a[0].strip().isdigit()][-420:]
        m.series("co2d", "Carbon dioxide at Mauna Loa, daily", "ppm", "D", "gml", [(a, b) for a, b in d if b and b > 0], 2)
    except Exception as e:  # noqa
        log("  co2 daily", str(e)[:150])
    m.src("gml", "NOAA Global Monitoring Laboratory", "https://gml.noaa.gov/ccgg/trends/", max(co2))
    return f"co2 {max(co2)} {co2[max(co2)]}"


def enso(m):
    d = {}
    seas = ["DJF", "JFM", "FMA", "MAM", "AMJ", "MJJ", "JJA", "JAS", "ASO", "SON", "OND", "NDJ"]
    src, used = None, None
    for url, tag in (("https://www.cpc.ncep.noaa.gov/data/indices/RONI.ascii.txt", "RONI"), ("https://www.cpc.ncep.noaa.gov/data/indices/oni.ascii.txt", "ONI")):
        try:
            e = {}
            for l in text(url).splitlines()[1:]:
                p = l.split()
                if len(p) >= 3 and p[0] in seas:
                    e[ym(p[1], seas.index(p[0]) + 1)] = f(p[-1])
            if len(e) > 300:
                m.series("oni" if tag == "ONI" else "roni", f"El Niño index ({'Oceanic Niño Index' if tag == 'ONI' else 'relative ONI'})", "°C", "M", "cpc", e, 2)
                used = (tag, max(e), e[max(e)])
        except Exception as ex:  # noqa
            log("  ", tag, str(ex)[:120])
    if not used:
        raise RuntimeError("no ONI")
    m.src("cpc", "NOAA Climate Prediction Center", "https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso_advisory/", used[1])
    return used


def ice(m):
    for h, nm in (("north", "Arctic"), ("south", "Antarctic")):
        H = h[0].upper()
        t = None
        for v in ("v4.0", "v3.0"):
            try:
                t = text(f"https://noaadata.apps.nsidc.org/NOAA/G02135/{h}/daily/data/{H}_seaice_extent_daily_{v}.csv", tries=2)
                break
            except Exception as e:  # noqa
                log("  nsidc", v, str(e)[:100])
        if t is None:
            raise RuntimeError("nsidc")
        d = {}
        for r in csv.reader(io.StringIO(t)):
            if r and r[0].strip().isdigit():
                d[f"{int(r[0]):04d}-{int(r[1]):02d}-{int(r[2]):02d}"] = f(r[3])
        # monthly means, plus this year and the 1981-2010 band by day of year
        m.series("ice_" + H.lower(), f"{nm} sea ice extent", "million km²", "M", "nsidc", to_month(d), 2)
        by = {}
        for k, v in d.items():
            y = int(k[:4]); doy = dt.date(y, int(k[5:7]), int(k[8:])).timetuple().tm_yday
            by.setdefault(y, {})[doy] = v
        clim = []
        for doy in range(1, 366, 5):
            vs = [by[y].get(x) for y in range(1981, 2011) for x in (doy - 1, doy, doy + 1) if y in by and by[y].get(x)]
            clim.append([doy, rnd(sum(vs) / len(vs), 2), rnd(min(vs), 2), rnd(max(vs), 2)] if vs else [doy, None, None, None])
        last = max(d)
        ys = {str(y): [[x, rnd(by[y][x], 2)] for x in sorted(by[y]) if x % 5 == 1 or (y == int(last[:4]) and x == max(by[y]))] for y in (YEAR, YEAR - 1, 2012) if y in by}
        m.o["x"]["iceyr_" + H.lower()] = {"clim": clim, "yr": ys, "last": last, "v": rnd(d[last], 2)}
    m.src("nsidc", "NSIDC Sea Ice Index", "https://nsidc.org/data/seaice_index", last)
    return last


def sealevel(m):
    best = None
    for u in ("https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/slr/slr_sla_gbl_free_ref_90.csv", "https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/slr/slr_sla_gbl_free_all_66.csv", "https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/slr/slr_sla_gbl_free_all_90.csv", "https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/slr/slr_sla_gbl_free_ref_66.csv"):
        try:
            g = {}
            for r in csv.reader(io.StringIO(text(u, tries=2))):
                y = f(r[0]) if r else None
                if y and y > 1990:
                    v = next((f(x) for x in r[1:] if f(x) is not None), None)
                    if v is not None: g.setdefault(ym(int(y), min(12, int((y % 1) * 12) + 1)), []).append(v)
            log("  sea", u[-24:], len(g), max(g) if g else "")
            if len(g) > 100 and (best is None or max(g) > max(best)): best = g
        except Exception as e:  # noqa
            log("  sea", u[-40:], str(e)[:120])
    if not best: raise RuntimeError("no sea level")
    m.series("sea", "Global mean sea level, satellite altimeters", "mm", "M", "star", {k: sum(v) / len(v) for k, v in best.items()}, 1)
    m.src("star", "NOAA Laboratory for Satellite Altimetry", "https://www.star.nesdis.noaa.gov/socd/lsa/SeaLevelRise/", max(best))
    return max(best)


def cities(m):
    la, lo = ",".join(str(c[2]) for c in CITIES), ",".join(str(c[3]) for c in CITIES)
    j = jget(f"https://api.open-meteo.com/v1/forecast?latitude={la}&longitude={lo}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day,precipitation&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=auto&forecast_days=7", timeout=120)
    out = []
    for c, r in zip(CITIES, j if isinstance(j, list) else [j]):
        u, d = r["current"], r["daily"]
        out.append(dict(n=c[0], iso=c[1], la=c[2], lo=c[3], t=u["temperature_2m"], fl=u["apparent_temperature"], rh=u["relative_humidity_2m"], w=u["weather_code"], ws=u["wind_speed_10m"], day=u["is_day"], tz=r.get("timezone"), hi=d["temperature_2m_max"], lo7=d["temperature_2m_min"], pr=d["precipitation_sum"], pp=d["precipitation_probability_max"], wc=d["weather_code"], d0=d["time"][0]))
    m.o["x"]["cities"] = out
    m.src("om", "Open-Meteo, from national weather services", "https://open-meteo.com/", TODAY)
    return f"{len(out)} cities"


def skill(m):
    """How good are forecasts? Compare each day's temperature with what was forecast 1 to 7 days earlier."""
    pick = [c for c in CITIES if c[0] in ("Orlando", "New York", "Los Angeles", "Chicago", "Denver", "London", "Paris", "Lisbon", "Berlin", "Moscow", "Cairo", "Lagos", "Nairobi", "Johannesburg", "Delhi", "Singapore", "Beijing", "Tokyo", "Sydney", "São Paulo", "Buenos Aires", "Mexico City", "Bogotá", "Dubai")]
    la, lo = ",".join(str(c[2]) for c in pick), ",".join(str(c[3]) for c in pick)
    v = ",".join(["temperature_2m", "precipitation"] + [f"temperature_2m_previous_day{i}" for i in range(1, 8)] + [f"precipitation_previous_day{i}" for i in range(1, 8)])
    j = jget(f"https://previous-runs-api.open-meteo.com/v1/forecast?latitude={la}&longitude={lo}&hourly={v}&past_days=60&forecast_days=1&timezone=UTC", timeout=180)
    err = {i: [] for i in range(1, 8)}; hit = {i: [0, 0, 0, 0] for i in range(1, 8)}; clim = []; per = []
    for c, r in zip(pick, j if isinstance(j, list) else [j]):
        h = r["hourly"]; n = len(h["time"]); days = {}
        for k in range(n):
            days.setdefault(h["time"][k][:10], []).append(k)
        ds = [d for d in sorted(days) if len(days[d]) == 24 and d < TODAY.isoformat()]
        def dmax(key, d):
            x = [h[key][k] for k in days[d] if h[key][k] is not None]
            return max(x) if len(x) > 20 else None
        def dsum(key, d):
            x = [h[key][k] for k in days[d] if h[key][k] is not None]
            return sum(x) if len(x) > 20 else None
        obs = {d: dmax("temperature_2m", d) for d in ds}; vals = [x for x in obs.values() if x is not None]
        mean = sum(vals) / len(vals); clim += [abs(x - mean) for x in vals]
        for a, b in zip(ds, ds[1:]):
            if obs[a] is not None and obs[b] is not None: per.append(abs(obs[b] - obs[a]))
        for i in range(1, 8):
            for d in ds:
                fc = dmax(f"temperature_2m_previous_day{i}", d)
                if fc is not None and obs[d] is not None: err[i].append(abs(fc - obs[d]))
                a, b = dsum("precipitation", d), dsum(f"precipitation_previous_day{i}", d)
                if a is not None and b is not None: hit[i][(0 if a >= 1 else 2) + (0 if b >= 1 else 1)] += 1
    m.o["x"]["skill"] = {"mae": [rnd(sum(err[i]) / len(err[i]), 2) if err[i] else None for i in range(1, 8)], "n": len(err[1]), "clim": rnd(sum(clim) / len(clim), 2), "persist": rnd(sum(per) / len(per), 2), "rain": [hit[i] for i in range(1, 8)], "cities": len(pick), "days": 60}
    return m.o["x"]["skill"]["mae"]


def extremes(m):
    """Daily station records: how often very hot days and frost nights happen now, decade by decade."""
    out = []
    for sid, nm in GHCN:
        try:
            raw = gzip.decompress(get(f"https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_station/{sid}.csv.gz", tries=2, timeout=120)).decode("ascii", "replace")
            tx, tn = {}, {}
            for l in raw.splitlines():
                p = l.split(",")
                if len(p) > 5 and p[5] == "" and p[2] in ("TMAX", "TMIN"):
                    (tx if p[2] == "TMAX" else tn)[p[1]] = int(p[3]) / 10
            yrs = sorted({k[:4] for k in tx}); Y = {}
            for y in yrs:
                a = [v for k, v in tx.items() if k[:4] == y]; b = [v for k, v in tn.items() if k[:4] == y]
                if len(a) >= 330 and len(b) >= 330:
                    Y[int(y)] = [rnd(sum(a) / len(a), 2), rnd(max(a), 1), sum(1 for v in a if v >= 32.2), sum(1 for v in a if v >= 35), sum(1 for v in b if v <= 0), sum(1 for v in b if v >= 23.9)]
            hist = lambda lo, hi: [sum(1 for k, v in tx.items() if lo <= int(k[:4]) <= hi and int(v) == t) for t in range(-30, 51)]
            if len(Y) > 25:
                a = min(Y); out.append(dict(id=sid, n=nm, y0=a, v=[Y.get(y) for y in range(a, max(Y) + 1)], h0=hist(1951, 1980), h1=hist(YEAR - 15, YEAR), last=max(tx)))
        except Exception as e:  # noqa
            log("  ghcn", sid, str(e)[:120])
    if len(out) < 4:
        raise RuntimeError(f"only {len(out)} stations")
    m.o["x"]["stations"] = out
    m.src("ghcn", "NOAA GHCN-Daily station records", "https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily", max(x["last"] for x in out))
    return f"{len(out)} stations: " + ", ".join(f"{x['n']} {x['y0']}" for x in out)


def emissions(m):
    rs = rows(text("https://raw.githubusercontent.com/owid/co2-data/master/owid-co2-data.csv", timeout=180))
    want = {"co2": ("em", "CO₂ emissions", "million t"), "co2_per_capita": ("empc", "CO₂ emissions per person", "t"), "cumulative_co2": ("emcum", "CO₂ emitted since 1750", "million t"), "consumption_co2_per_capita": ("emcons", "Consumption-based CO₂ per person", "t"), "methane": ("ch4c", "Methane emissions", "million t CO₂e"), "temperature_change_from_ghg": ("tcg", "Contribution to warming since 1851", "°C")}
    for col, (cid, nm, u) in want.items():
        d = {}
        for r in rs:
            iso = r.get("iso_code") or ("WLD" if r["country"] == "World" else "")
            v = f(r.get(col))
            if len(iso) == 3 and v is not None:
                d.setdefault(iso, {})[r["year"]] = v
        m.panel(cid, nm, u, "gcp", d, y0=1950 if cid in ("em", "empc") else 1990)
    w = {r["year"]: f(r["co2"]) for r in rs if r["country"] == "World" and f(r.get("co2"))}
    m.series("emw", "World CO₂ emissions from fossil fuels and industry", "million t", "A", "gcp", w)
    lu = {r["year"]: f(r["land_use_change_co2"]) for r in rs if r["country"] == "World" and f(r.get("land_use_change_co2")) is not None}
    m.series("eml", "World CO₂ emissions from land use", "million t", "A", "gcp", lu)
    m.src("gcp", "Global Carbon Budget, via Our World in Data", "https://github.com/owid/co2-data", max(w))
    return max(w)


def run():
    m = Mod("wx")
    m.block("gistemp", lambda: gistemp(m), ["s:gt", "s:gt_nh", "s:gt_sh", "x:zonal", "src:giss"])
    m.block("gases", lambda: gases(m), ["s:co2", "s:ch4", "s:n2o", "s:co2d", "src:gml"])
    m.block("enso", lambda: enso(m), ["s:oni", "s:roni", "src:cpc"])
    m.block("ice", lambda: ice(m), ["s:ice_n", "s:ice_s", "x:iceyr_n", "x:iceyr_s", "src:nsidc"])
    m.block("sealevel", lambda: sealevel(m), ["s:sea", "src:star"])
    m.block("cities", lambda: cities(m), ["x:cities", "src:om"])
    m.block("skill", lambda: skill(m), ["x:skill"])
    m.block("extremes", lambda: extremes(m), ["x:stations", "src:ghcn"])
    m.block("emissions", lambda: emissions(m), ["c:em", "c:empc", "c:emcum", "c:emcons", "c:ch4c", "c:tcg", "s:emw", "s:eml", "src:gcp"])
    for slug, cid, nm, u, y0 in (("annual-temperature-anomalies", "tanom", "Temperature vs 1991–2020 average", "°C", 1940), ("number-of-natural-disaster-events", None, "", "", 0), ("deaths-from-natural-disasters", None, "", "", 0), ("decadal-deaths-disasters-type", None, "", "", 0), ("economic-damage-from-natural-disasters", None, "", "", 0), ("global-precipitation-anomaly", None, "", "", 0)):
        def b(slug=slug, cid=cid, nm=nm, u=u, y0=y0):
            d, info = owid(slug)
            c = list(d)[0]
            if cid:
                m.panel(cid, nm, u, "o_" + cid, owid_iso(d[c]), y0=y0, nd=2); owid_src(m, "o_" + cid, info)
            else:
                k = slug.replace("-", "_")
                m.o["x"][k] = {"cols": info["cols"], "d": {cc: {e: (sorted(s.items())[-150:] if len(s) < 400 else len(s)) for e, s in list(x.items()) if e == "WLD" or len(e) != 3} for cc, x in d.items()}}
                owid_src(m, "o_" + k, info)
            return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b, ["c:" + cid, "src:o_" + cid] if cid else ["x:" + slug.replace("-", "_")])

    def b_events():
        ev = jget("https://eonet.gsfc.nasa.gov/api/v3/events?status=open&limit=250", timeout=60)["events"]
        out = []
        for e in ev:
            g = e["geometry"][-1]
            if g["type"] == "Point":
                out.append([e["title"][:80], e["categories"][0]["id"], rnd(g["coordinates"][1], 2), rnd(g["coordinates"][0], 2), g["date"][:10]])
        q = jget("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_month.geojson")["features"]
        m.o["x"]["events"] = out
        m.o["x"]["quakes"] = [[x["properties"]["place"], x["properties"]["mag"], rnd(x["geometry"]["coordinates"][1], 2), rnd(x["geometry"]["coordinates"][0], 2), x["properties"]["time"]] for x in q if x["properties"]["mag"] and x["properties"]["mag"] >= 5][:140]
        m.src("eonet", "NASA EONET natural events", "https://eonet.gsfc.nasa.gov/", TODAY); m.src("usgsq", "USGS Earthquake Hazards Program", "https://earthquake.usgs.gov/", TODAY)
        return f"{len(out)} events, {len(q)} quakes"
    m.block("events", b_events, ["x:events", "x:quakes", "src:eonet", "src:usgsq"])
    m.write()
