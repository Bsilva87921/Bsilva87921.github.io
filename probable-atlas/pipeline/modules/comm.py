"""Module 3: commodities, natural resources and scarcity."""
import re
from common import *

FUT = {  # Yahoo Finance futures: id -> (symbol, name, unit, group)
    "gold": ("GC=F", "Gold", "$/oz", "Precious metals"), "silver": ("SI=F", "Silver", "$/oz", "Precious metals"), "platinum": ("PL=F", "Platinum", "$/oz", "Precious metals"), "palladium": ("PA=F", "Palladium", "$/oz", "Precious metals"),
    "copper": ("HG=F", "Copper", "$/lb", "Industrial metals"), "aluminum": ("ALI=F", "Aluminum", "$/t", "Industrial metals"),
    "wti": ("CL=F", "Crude oil, WTI", "$/bbl", "Energy"), "brent": ("BZ=F", "Crude oil, Brent", "$/bbl", "Energy"), "natgas": ("NG=F", "Natural gas, US", "$/MMBtu", "Energy"), "gasoline": ("RB=F", "Gasoline, US", "$/gal", "Energy"), "heatoil": ("HO=F", "Heating oil", "$/gal", "Energy"),
    "wheat": ("ZW=F", "Wheat", "¢/bu", "Grains & oilseeds"), "corn": ("ZC=F", "Corn", "¢/bu", "Grains & oilseeds"), "soy": ("ZS=F", "Soybeans", "¢/bu", "Grains & oilseeds"), "rice": ("ZR=F", "Rough rice", "$/cwt", "Grains & oilseeds"), "oats": ("ZO=F", "Oats", "¢/bu", "Grains & oilseeds"),
    "coffee": ("KC=F", "Coffee, arabica", "¢/lb", "Soft commodities"), "cocoa": ("CC=F", "Cocoa", "$/t", "Soft commodities"), "sugar": ("SB=F", "Sugar", "¢/lb", "Soft commodities"), "cotton": ("CT=F", "Cotton", "¢/lb", "Soft commodities"), "oj": ("OJ=F", "Orange juice", "¢/lb", "Soft commodities"),
    "cattle": ("LE=F", "Live cattle", "¢/lb", "Livestock & lumber"), "hogs": ("HE=F", "Lean hogs", "¢/lb", "Livestock & lumber"), "lumber": ("LBR=F", "Lumber", "$/1,000 bd ft", "Livestock & lumber"),
}
PINK = {  # Pink Sheet column name (lower case, start) -> id, name, group
    "crude oil, average": ("p_oil", "Crude oil, average", "Energy"), "crude oil, brent": ("p_brent", "Crude oil, Brent", "Energy"), "coal, australian": ("p_coal", "Coal, Australia", "Energy"), "natural gas, us": ("p_gasus", "Natural gas, US", "Energy"), "natural gas, europe": ("p_gaseu", "Natural gas, Europe", "Energy"), "liquefied natural gas, japan": ("p_lng", "LNG, Japan", "Energy"),
    "cocoa": ("p_cocoa", "Cocoa", "Soft commodities"), "coffee, arabica": ("p_arabica", "Coffee, arabica", "Soft commodities"), "coffee, robusta": ("p_robusta", "Coffee, robusta", "Soft commodities"), "tea, avg 3 auctions": ("p_tea", "Tea", "Soft commodities"), "sugar, world": ("p_sugar", "Sugar", "Soft commodities"), "cotton, a index": ("p_cotton", "Cotton", "Soft commodities"), "tobacco, us import u.v.": ("p_tobacco", "Tobacco", "Soft commodities"),
    "palm oil": ("p_palm", "Palm oil", "Grains & oilseeds"), "soybeans": ("p_soy", "Soybeans", "Grains & oilseeds"), "soybean oil": ("p_soyoil", "Soybean oil", "Grains & oilseeds"), "soybean meal": ("p_soymeal", "Soybean meal", "Grains & oilseeds"), "maize": ("p_maize", "Corn (maize)", "Grains & oilseeds"), "rice, thai 5%": ("p_rice", "Rice, Thailand", "Grains & oilseeds"), "wheat, us hrw": ("p_wheat", "Wheat, US hard red", "Grains & oilseeds"), "barley": ("p_barley", "Barley", "Grains & oilseeds"), "groundnuts": ("p_nuts", "Groundnuts", "Grains & oilseeds"), "sunflower oil": ("p_sunoil", "Sunflower oil", "Grains & oilseeds"),
    "banana, us": ("p_banana", "Bananas, US", "Food"), "orange": ("p_orange", "Oranges", "Food"), "beef": ("p_beef", "Beef", "Food"), "chicken": ("p_chicken", "Chicken", "Food"), "lamb": ("p_lamb", "Lamb", "Food"), "shrimps, mexican": ("p_shrimp", "Shrimp", "Food"),
    "rubber, rss3": ("p_rubber", "Rubber", "Raw materials"), "logs, malaysian": ("p_logs", "Logs, Malaysia", "Raw materials"), "sawnwood, malaysian": ("p_sawn", "Sawnwood", "Raw materials"),
    "phosphate rock": ("p_phos", "Phosphate rock", "Fertilizers"), "dap": ("p_dap", "DAP fertilizer", "Fertilizers"), "tsp": ("p_tsp", "TSP fertilizer", "Fertilizers"), "urea": ("p_urea", "Urea", "Fertilizers"), "potassium chloride": ("p_potash", "Potash", "Fertilizers"),
    "aluminum": ("p_alu", "Aluminum", "Industrial metals"), "iron ore, cfr spot": ("p_iron", "Iron ore", "Industrial metals"), "copper": ("p_copper", "Copper", "Industrial metals"), "lead": ("p_lead", "Lead", "Industrial metals"), "tin": ("p_tin", "Tin", "Industrial metals"), "nickel": ("p_nickel", "Nickel", "Industrial metals"), "zinc": ("p_zinc", "Zinc", "Industrial metals"),
    "gold": ("p_gold", "Gold", "Precious metals"), "platinum": ("p_plat", "Platinum", "Precious metals"), "silver": ("p_silver", "Silver", "Precious metals"),
}
INDEX = {"all commodities": "i_total", "energy": "i_energy", "non-energy": "i_nonenergy", "agriculture": "i_agri", "beverages": "i_bev", "food": "i_food", "oils and meals": "i_oils", "grains": "i_grains", "other food": "i_ofood", "raw materials": "i_raw", "timber": "i_timber", "other raw materials": "i_oraw", "fertilizers": "i_fert", "metals and minerals": "i_metals", "base metals": "i_base", "precious metals": "i_prec"}


def pink_url():
    cands = []
    for page in ("https://www.worldbank.org/en/research/commodity-markets", "https://www.worldbank.org/commodities"):
        try:
            t = text(page, tries=2)
            cands += re.findall(r'https?://thedocs\.worldbank\.org[^"\'\s>]*CMO-Historical-Data-Monthly[^"\'\s>]*\.xlsx', t)
        except Exception as e:  # noqa
            log("  pink page", str(e)[:120])
    cands += [f"https://thedocs.worldbank.org/en/doc/74e8be41ceb20fa0da750cda2f6b9e4e-0050012026/related/CMO-Historical-Data-Monthly.xlsx", "https://thedocs.worldbank.org/en/doc/18675f1d1639c7a34d463f59263ba0a2-0050012025/related/CMO-Historical-Data-Monthly.xlsx"]
    return list(dict.fromkeys(cands))


def pink():
    """Monthly prices and indexes since 1960: (prices {col: {month: v}}, units, indexes)."""
    err = None
    for u in pink_url():
        try:
            wbk = xlsx(get(u, tries=3, timeout=120))
            out, units, idx = {}, {}, {}
            ws = wbk["Monthly Prices"]
            rs = list(ws.iter_rows(values_only=True))
            first = next(i for i, r in enumerate(rs) if r and re.match(r"^\d{4}M\d{2}$", str(r[0] or "")))
            names = rs[first - 2]
            un = rs[first - 1]
            if not any(isinstance(x, str) and "crude" in x.lower() for x in names):
                hdr = next(i for i in range(first) if any(isinstance(x, str) and "crude oil, average" in x.lower() for x in rs[i]))
                names, un = rs[hdr], rs[hdr + 1]
            for j, n in enumerate(names):
                if j and n:
                    k = re.sub(r"\s+", " ", str(n)).replace("**", "").strip().lower()
                    units[k] = str(un[j] or "").strip("() ")
                    out[k] = {f"{r[0][:4]}-{r[0][5:7]}": f(r[j]) for r in rs[first:] if r and r[0] and re.match(r"^\d{4}M\d{2}$", str(r[0]))}
            wi = wbk["Monthly Indices"]
            ri = list(wi.iter_rows(values_only=True))
            fi = next(i for i, r in enumerate(ri) if r and re.match(r"^\d{4}M\d{2}$", str(r[0] or "")))
            width = max(len(r) for r in ri[:fi + 1])
            head = [" / ".join(str(ri[i][j]).strip() for i in range(max(0, fi - 7), fi) if j < len(ri[i]) and ri[i][j]) for j in range(1, width)]
            log("  pink index header", head)
            if "total" not in head[0].lower() or width < 17:
                raise RuntimeError("index sheet changed: " + str(head)[:200])
            for j, k in enumerate(INDEX, 1):   # the sheet always lists its sixteen indexes in this order
                idx[k] = {f"{r[0][:4]}-{r[0][5:7]}": f(r[j]) for r in ri[fi:] if r and r[0] and j < len(r) and re.match(r"^\d{4}M\d{2}$", str(r[0]))}
            return u, out, units, idx
        except Exception as e:  # noqa
            err = e
            log("  pink", u[-90:], str(e)[:160])
    raise RuntimeError(f"pink sheet: {err}")


USGS = "https://raw.githubusercontent.com/datasets/world-mineral-production/main/data/mineral-statistics.csv"
MINERALS = {  # commodity -> (id, main measure to use, what it is used for, price series)
    "Lithium": ("li", None, "Batteries, ceramics", None), "Cobalt": ("co", "Mine production", "Batteries, superalloys", None), "Nickel": ("ni", "Mine production", "Stainless steel, batteries", "p_nickel"), "Copper": ("cu", "Mine production", "Wiring, motors, buildings", "p_copper"),
    "Rare Earths": ("ree", None, "Magnets, motors, electronics", None), "Graphite (Natural)": ("gr", None, "Battery anodes, steelmaking", None), "Manganese": ("mn", None, "Steel, batteries", None), "Gallium": ("ga", None, "Chips, LEDs, radar", None), "Tungsten": ("w", None, "Cutting tools, defense", None),
    "Antimony": ("sb", None, "Flame retardants, ammunition", None), "Tin": ("sn", None, "Solder, tinplate", "p_tin"), "Zinc": ("zn", "Mine production", "Galvanizing steel", "p_zinc"), "Lead": ("pb", "Mine production", "Car batteries", "p_lead"), "Silver": ("ag", None, "Solar panels, electronics", "p_silver"), "Gold": ("au", None, "Reserves, jewelry, electronics", "p_gold"),
    "Platinum": ("pt", None, "Catalysts, hydrogen", "p_plat"), "Palladium": ("pd", None, "Catalytic converters", None), "Bauxite": ("al", None, "Aluminum", "p_alu"), "Iron Ore": ("fe", "Mine production", "Steel", "p_iron"), "Chromium": ("cr", None, "Stainless steel", None), "Vanadium": ("v", None, "Steel, grid batteries", None), "Titanium Mineral Concentrates": ("ti", None, "Aerospace, pigment", None),
    "Molybdenum": ("mo", None, "Steel alloys", None), "Niobium (Columbium)": ("nb", None, "High-strength steel", None), "Tantalum": ("ta", None, "Capacitors", None), "Fluorspar": ("fl", None, "Steel, refrigerants, batteries", None), "Phosphate Rock": ("p", None, "Fertilizer", "p_phos"), "Potash": ("k", None, "Fertilizer", "p_potash"), "Zirconium": ("zr", None, "Ceramics, reactors", None), "Boron": ("b", None, "Glass, magnets", None), "Barite": ("ba", None, "Drilling fluids", None), "Magnesium Metal": ("mg", None, "Light alloys", None), "Silicon": ("si", None, "Solar cells, alloys", None), "Bismuth": ("bi", None, "Medicines, alloys", None), "Helium": ("he", None, "MRI cooling, chips", None), "Indium": ("in", None, "Touch screens", None), "Tellurium": ("te", None, "Solar cells", None), "Beryllium": ("be", None, "Aerospace alloys", None), "Yttrium": ("y", None, "Phosphors, ceramics", None),
}


def minerals(m):
    rs = rows(text(USGS))
    out = []
    for com, (mid, prefer, use, price) in MINERALS.items():
        r = [x for x in rs if x["commodity"] == com]
        if not r:
            continue
        crit = r[0]["critical_mineral"] == "true"
        prod = [x for x in r if x["measure"] == "Production" and x["year"] == "2025"]
        if com == "Iron Ore": prod = [x for x in prod if "Usable" in x["detail"]]
        if com == "Titanium Mineral Concentrates": prod = [x for x in prod if "ilmenite and rutile" in x["detail"] or "world total" not in x["country"].lower()]
        dets = list(dict.fromkeys(x["detail"].split(":")[0] for x in prod))
        det = next((d for d in dets if prefer and prefer.lower() in d.lower()), next((d for d in dets if "mine" in d.lower()), dets[0] if dets else None))
        if det is None:
            continue
        P, tot = {}, None
        num = lambda x: f(re.sub(r"^[>~<≥]\s*", "", x["value"] or x["value_text"] or ""))
        for x in prod:
            if x["detail"].split(":")[0] != det:
                continue
            v = f(x["value"])
            if "world total" in x["country"].lower():
                tot = v
            elif v is not None and "other countries" not in x["country"].lower():
                P[x["country"]] = v
        res, rt, atleast = {}, None, False
        rdet = next((d for d in ("Reserves (million metric tons): Crude", "Reserves: ilmenite and rutile", "Reserves: K2O equivalent") if any(d in x["detail"] for x in r)), "")
        for x in r:
            if x["measure"] == "Reserves" and x["year"] == "2025" and rdet in x["detail"]:
                v = num(x)
                if "world total" in x["country"].lower() and str(x["value_text"]).startswith(">"): atleast = True
                if "world total" in x["country"].lower():
                    rt = v if v is not None else rt
                elif v is not None and "other countries" not in x["country"].lower():
                    res[x["country"]] = max(v, res.get(x["country"], 0))
        unit = prod[0]["unit"]
        ru = next((x["unit"] for x in r if x["measure"] == "Reserves" and rdet in x["detail"]), unit)
        if not tot:
            tot = sum(P.values()) or None
        if not tot:
            continue
        k = 1000.0 if ("thousand" in unit and "thousand" not in ru and "million" not in ru) else 1.0
        scale = {"thousand metric": 1e3, "million metric": 1e6, "metric": 1, "kilograms": 1e-3}
        if com == "Vanadium": ru = "thousand metric tons"   # the release labels these reserves in tons; the report gives thousand tons
        su, sr = next((v for a, v in scale.items() if unit.lower().startswith(a)), None), next((v for a, v in scale.items() if ru.lower().startswith(a)), None)
        yrs = (rt * sr) / (tot * su) if rt and su and sr else (rt / tot if rt and unit == ru else None)
        if com in ("Platinum", "Palladium"): rt, ru, yrs, atleast = 76e6, "kilograms", 76e6 / (170e3 + 190e3), True   # USGS reports reserves for the platinum group together
        top = sorted(P.items(), key=lambda z: -z[1])[:6]
        hhi = sum((v / tot) ** 2 for v in P.values()) * 1e4
        out.append(dict(id=mid, n=com.replace(" (Columbium)", "").replace(" (Natural)", "").replace(" Mineral Concentrates", ""), crit=crit, use=use, price=price, unit=unit, det=det, prod=tot, top=[[c, rnd(v / tot * 100, 1)] for c, v in top], hhi=round(hhi), res=rt, resu=ru, rtop=[[c, rnd(v / rt * 100, 1)] for c, v in sorted(res.items(), key=lambda z: -z[1])[:4]] if rt else [], yrs=rnd(yrs, 1) if yrs else None, min=atleast))
    if len(out) < 20:
        raise RuntimeError(f"only {len(out)} minerals")
    m.o["x"]["minerals"] = out
    m.src("usgs", "USGS Mineral Commodity Summaries 2026", "https://www.usgs.gov/centers/national-minerals-information-center/mineral-commodity-summaries", "2025 estimates", "U.S. Geological Survey, Mineral Commodity Summaries 2026, doi:10.3133/mcs2026")
    return f"{len(out)} minerals; reserves known for {sum(1 for x in out if x['yrs'])}"


EIA = {"crude": ("https://www.eia.gov/dnav/pet/hist_xls/WCESTUS1w.xls", "US commercial crude stocks", "million barrels", 1e-3), "spr": ("https://www.eia.gov/dnav/pet/hist_xls/WCSSTUS1w.xls", "US strategic petroleum reserve", "million barrels", 1e-3), "gasstk": ("https://www.eia.gov/dnav/pet/hist_xls/WGTSTUS1w.xls", "US gasoline stocks", "million barrels", 1e-3), "dist": ("https://www.eia.gov/dnav/pet/hist_xls/WDISTUS1w.xls", "US distillate stocks", "million barrels", 1e-3), "ngstore": ("https://www.eia.gov/dnav/ng/hist_xls/NW2_EPG0_SWO_R48_BCFw.xls", "US natural gas in storage", "billion cubic feet", 1), "crudeprod": ("https://www.eia.gov/dnav/pet/hist_xls/WCRFPUS2w.xls", "US crude oil production", "million barrels a day", 1e-3)}


def eia(m, sid):
    import xlrd
    url, name, unit, k = EIA[sid]
    b = xls(get(url, timeout=90))
    sh = b.sheet_by_name("Data 1")
    d = []
    for i in range(3, sh.nrows):
        a, v = sh.cell_value(i, 0), f(sh.cell_value(i, 1))
        if a and v is not None:
            dd = dt.date(*xlrd.xldate_as_tuple(a, b.datemode)[:3])
            if dd.year >= 2015:
                d.append((dd.isoformat(), v * k))
    m.series(sid, name, unit, "W", "eia", d, extra={"g": "Stocks & output"})
    return f"{len(d)} weeks to {d[-1][0]}"


ENERGY = "https://raw.githubusercontent.com/owid/energy-data/master/owid-energy-data.csv"


def energy(m):
    rs = rows(text(ENERGY, timeout=180))
    want = {"oil_production": ("e_oil", "Oil production", "TWh"), "gas_production": ("e_gas", "Gas production", "TWh"), "coal_production": ("e_coal", "Coal production", "TWh"), "renewables_share_energy": ("e_ren", "Renewables, share of energy", "%"), "fossil_share_energy": ("e_fos", "Fossil fuels, share of energy", "%"), "energy_per_capita": ("e_pc", "Energy use per person", "kWh"), "low_carbon_share_elec": ("e_lce", "Low-carbon share of electricity", "%"), "solar_share_elec": ("e_sol", "Solar share of electricity", "%")}
    for col, (cid, nm, u) in want.items():
        d = {}
        for r in rs:
            iso = r.get("iso_code") or ("WLD" if r["country"] == "World" else "")
            v = f(r.get(col))
            if iso and len(iso) == 3 and v is not None:
                d.setdefault(iso, {})[r["year"]] = v
        m.panel(cid, nm, u, "owidE", d, y0=1980)
    m.src("owidE", "Energy Institute Statistical Review and Ember, via Our World in Data", "https://github.com/owid/energy-data", max(r["year"] for r in rs))
    return "energy panels"


def run():
    m = Mod("comm")

    def b_pink():
        u, P, units, idx = pink()
        n = 0
        for k, (sid, nm, grp) in PINK.items():
            hit = next((c for c in P if c == k), None) or next((c for c in P if c.startswith(k)), None)
            if not hit:
                log("  pink missing", k)
                continue
            m.series(sid, nm, units.get(hit, "$"), "M", "pink", P[hit], extra={"g": grp})
            n += 1
        for k, sid in INDEX.items():
            m.series(sid, "World Bank index: " + k, "2010 = 100", "M", "pink", idx[k], extra={"g": "Price indexes"})
        last = max(k for d in P.values() for k, v in d.items() if v is not None)
        m.src("pink", "World Bank Commodity Price Data (The Pink Sheet)", "https://www.worldbank.org/en/research/commodity-markets", last)
        return f"{n} prices to {last}; idx {list(idx)[:16]}"
    m.block("pink", b_pink, ["s:" + v[0] for v in PINK.values()] + ["s:" + v for v in INDEX.values()] + ["src:pink"])

    def b_fut():
        got = yahoo([v[0] for v in FUT.values()], "3y")
        n = 0
        for sid, (sym, nm, u, grp) in FUT.items():
            if sym in got and len(got[sym]) > 60:
                m.series(sid, nm, u, "D", "yahoo", got[sym], extra={"g": grp, "sym": sym})
                n += 1
        if n < 10:
            raise RuntimeError(f"only {n} futures")
        m.src("yahoo", "Yahoo Finance, front-month futures", "https://finance.yahoo.com/commodities/", max(max(d) for d in got.values()))
        return f"{n} futures"
    m.block("futures", b_fut, ["s:" + k for k in FUT] + ["src:yahoo"])
    m.block("minerals", lambda: minerals(m), ["x:minerals", "src:usgs"])
    for sid in EIA:
        m.block("eia_" + sid, lambda sid=sid: eia(m, sid), ["s:" + sid])
    m.src("eia", "US Energy Information Administration, weekly reports", "https://www.eia.gov/petroleum/supply/weekly/", (m.o["s"].get("crude") or {}).get("t", [""])[-1])
    m.block("energy", lambda: energy(m), ["c:e_oil", "c:e_gas", "c:e_coal", "c:e_ren", "c:e_fos", "c:e_pc", "c:e_lce", "c:e_sol", "src:owidE"])
    for code, cid, nm, u in (("ER.H2O.FWST.ZS", "water", "Water stress: withdrawals, share of renewable supply", "%"), ("ER.H2O.INTR.PC", "waterpc", "Renewable fresh water per person", "m³"), ("NY.GDP.TOTL.RT.ZS", "rents", "Natural resource rents, share of GDP", "%"), ("EG.IMP.CONS.ZS", "eimp", "Net energy imports, share of energy use", "%"), ("TX.VAL.FUEL.ZS.UN", "fuelx", "Fuel exports, share of goods exports", "%"), ("TX.VAL.MMTL.ZS.UN", "metx", "Ores and metals, share of goods exports", "%")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1990)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators", "https://data.worldbank.org/")
    for slug, cid in (("years-of-fossil-fuel-reserves-left", "ffyears"), ("oil-proved-reserves", "oilres"), ("natural-gas-proved-reserves", "gasres"), ("coal-proved-reserves", "coalres")):
        def b_ow(slug=slug, cid=cid):
            d, info = owid(slug)
            m.o["x"][cid] = {"info": info["cols"], "d": {c: {k: sorted(v.items())[-1] for k, v in list(x.items())[:260]} for c, x in d.items()}}
            owid_src(m, "o_" + cid, info)
            return list(d)
        m.block("owid_" + cid, b_ow, ["x:" + cid])
    m.write()
