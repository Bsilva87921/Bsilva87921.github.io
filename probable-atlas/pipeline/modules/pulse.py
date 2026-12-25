"""Module 12: World Pulse. Monthly stress readings from every corner of the Atlas, on one clock."""
from common import *


def run():
    m = Mod("pulse")
    for sid, nm, u, how, g in (("VIXCLS", "Stock-market fear (VIX)", "index", "mean", "Markets"), ("BAA10Y", "Corporate credit spread (Baa over 10-year)", "%", "mean", "Markets"), ("NFCI", "US financial conditions (Chicago Fed)", "index", "mean", "Markets"), ("T10Y3M", "Yield curve: 10-year minus 3-month", "%", "mean", "Economy"), ("UNRATE", "US unemployment", "%", "last", "Economy"), ("INDPRO", "US industrial production", "2017 = 100", "last", "Economy"), ("CPIAUCSL", "US consumer prices", "1982–84 = 100", "last", "Economy"), ("ICSA", "US new jobless claims", "claims", "mean", "Economy"), ("DGS10", "US 10-year Treasury yield", "%", "mean", "Markets"), ("DTWEXBGS", "US dollar, broad", "index", "mean", "Markets"), ("DCOILBRENTEU", "Brent crude oil", "$/bbl", "mean", "Energy"), ("PALLFNFINDEXM", "All commodity prices (IMF)", "2016 = 100", "last", "Energy"), ("PFOODINDEXM", "Food prices (IMF)", "2016 = 100", "last", "Food"), ("PNRGINDEXM", "Energy prices (IMF)", "2016 = 100", "last", "Energy"), ("USEPUINDXD", "US policy uncertainty", "index", "mean", "Politics"), ("GEPUCURRENT", "Global policy uncertainty", "index", "last", "Politics"), ("STLFSI4", "St. Louis Fed financial stress", "index", "mean", "Markets"), ("CFNAI", "US national activity (Chicago Fed)", "index", "last", "Economy"), ("XTEXVA01CNM667S", "China goods exports", "$", "last", "Trade"), ("TSIFRGHT", "US freight volumes", "2000 = 100", "last", "Trade")):
        def b(sid=sid, nm=nm, u=u, how=how, g=g):
            d = fred(sid, "1986-01-01"); m.series(sid.lower(), nm, u, "M", "fred", to_month(d, how), extra={"g": g}); return max(d)
        m.block("fred_" + sid, b, ["s:" + sid.lower()])
    m.src("fred", "Federal Reserve Bank of St. Louis (FRED)", "https://fred.stlouisfed.org/", TODAY)

    def b_gscpi():
        for u in ("https://www.newyorkfed.org/medialibrary/research/interactives/gscpi/downloads/gscpi_data.xlsx", "https://www.newyorkfed.org/medialibrary/research/interactives/gscpi/downloads/gscpi_data.xls"):
            try:
                b = get(u, tries=2); d = {}
                if b[:2] == b"PK":
                    ws = xlsx(b); ws = ws[next((n for n in ws.sheetnames if "GSCPI" in n), ws.sheetnames[0])]
                    for r in ws.iter_rows(values_only=True):
                        if r and hasattr(r[0], "strftime") and len(r) > 1 and f(r[1]) is not None: d[r[0].strftime("%Y-%m")] = f(r[1])
                else:
                    import xlrd
                    w = xls(b); sh = next((s for s in w.sheets() if "GSCPI" in s.name), w.sheet_by_index(0))
                    for i in range(sh.nrows):
                        a, v = sh.cell_value(i, 0), f(sh.cell_value(i, 1)) if sh.ncols > 1 else None
                        if v is None: continue
                        if isinstance(a, float) and a > 20000: q = xlrd.xldate_as_tuple(a, w.datemode); d[ym(q[0], q[1])] = v
                        else:
                            try: q = dt.datetime.strptime(str(a), "%d-%b-%Y"); d[ym(q.year, q.month)] = v
                            except Exception: pass  # noqa
                if len(d) > 200: m.series("gscpi", "Global supply-chain pressure", "std. deviations", "M", "nyfed", d, 2, extra={"g": "Trade"}); m.src("nyfed", "New York Fed Global Supply Chain Pressure Index", "https://www.newyorkfed.org/research/policy/gscpi", max(d)); return max(d)
            except Exception as e:  # noqa
                log("  gscpi", str(e)[:140])
        raise RuntimeError("no gscpi")
    m.block("gscpi", b_gscpi, ["s:gscpi", "src:nyfed"])
    m.write()
