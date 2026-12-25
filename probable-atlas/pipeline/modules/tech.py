"""Module 8: technology and innovation."""
import re
from common import *


def epoch(m):
    r = None
    for u in ("https://epoch.ai/data/notable_ai_models.csv", "https://epoch.ai/data/epochdb/notable_ai_models.csv", "https://epoch.ai/data/all_ai_models.csv"):
        try:
            r = rows(text(u, tries=3, timeout=120)); log("  epoch", u, list(r[0])[:26], len(r)); break
        except Exception as e:  # noqa
            log("  epoch", u, str(e)[:120])
    if not r: raise RuntimeError("no epoch csv")
    k = {c.lower(): c for c in r[0]}
    g = lambda x, *n: next((x[k[q]] for q in n if q in k and x.get(k[q])), "")
    out = []
    for x in r:
        d = g(x, "publication date"); 
        if not re.match(r"^\d{4}-\d{2}", d): continue
        c, p = f(g(x, "training compute (flop)")), f(g(x, "parameters")); cost = f(g(x, "training compute cost (2023 usd)", "training compute cost (2020 usd)"))
        out.append([g(x, "model")[:44], d[:10], (g(x, "organization").split(",")[0])[:30], (g(x, "country (of organization)", "country (from organization)").split(",")[0])[:28], g(x, "domain").split(",")[0][:22], float(f"{c:.3g}") if c else None, float(f"{p:.3g}") if p else None, round(cost) if cost else None])
    out.sort(key=lambda z: z[1]); m.o["x"]["models"] = [z for z in out if z[1] >= "1950"]
    m.src("epoch", "Epoch AI, notable AI models", "https://epoch.ai/data/notable-ai-models", max(z[1] for z in out), "Epoch AI, CC BY 4.0")
    try:
        h = rows(text("https://epoch.ai/data/ml_hardware.csv", tries=2)); log("  hw", list(h[0])[:24]); m.o["x"]["hw"] = [{a: x.get(b) for a, b in (("n", next((c for c in h[0] if "name" in c.lower()), "")), ("d", next((c for c in h[0] if "release date" in c.lower()), "")))} for x in h][:5]
    except Exception as e:  # noqa
        log("  hw", str(e)[:100])
    return f"{len(out)} models to {out[-1][1]}"


def github(m):
    tok = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN"); H = {"Authorization": "Bearer " + tok, "Accept": "application/vnd.github+json"} if tok else {"Accept": "application/vnd.github+json"}
    S = lambda q: jget("https://api.github.com/search/repositories?" + urllib.parse.urlencode(q), headers=H, tries=3, gap=2.2)
    since = (TODAY - dt.timedelta(days=30)).isoformat()
    top = [dict(n=x["full_name"], d=(x["description"] or "")[:140], s=x["stargazers_count"], l=x["language"], c=x["created_at"][:10], u=x["html_url"]) for x in S({"q": f"created:>{since}", "sort": "stars", "order": "desc", "per_page": 24})["items"]]
    langs = {}
    for l in ("Python", "TypeScript", "JavaScript", "Java", "C++", "C#", "Go", "Rust", "PHP", "Swift", "Kotlin", "Ruby", "C", "Shell", "Dart", "R", "Julia"):
        v = []
        for y in range(YEAR - 6, YEAR + 1):
            a, b = f"{y}-10-01" if y < YEAR else f"{(TODAY - dt.timedelta(days=31)).isoformat()}", f"{y}-10-31" if y < YEAR else TODAY.isoformat()
            try: v.append(S({"q": f"language:{l} created:{a}..{b} stars:>=5", "per_page": 1})["total_count"])
            except Exception: v.append(None)  # noqa
        langs[l] = v
    m.o["x"]["github"] = {"top": top, "since": since, "langs": langs, "ly0": YEAR - 6}
    m.src("github", "GitHub Search API", "https://docs.github.com/en/rest/search", TODAY)
    return f"{len(top)} repos"


def arxiv(m):
    t = text("https://arxiv.org/stats/get_monthly_submissions", tries=3); d = {}
    for r in csv.reader(io.StringIO(t)):
        if r and re.match(r"^\d{4}-\d{2}$", r[0]): d[r[0]] = f(r[1])
    d.pop(max(d), None)
    m.series("arxiv", "New papers on arXiv", "papers a month", "M", "arxiv", d, 0, extra={"g": "Research"})
    cats = {}
    for c in ("cs.AI", "cs.LG", "cs.CL", "cs.CV", "cs.RO", "quant-ph", "q-bio.*"):
        v = []
        for y in range(2012, YEAR + 1):
            try:
                x = text(f"https://export.arxiv.org/api/query?search_query=cat:{c}+AND+submittedDate:[{y}01010000+TO+{y}12312359]&max_results=1", tries=2, gap=3.2); v.append(int(re.search(r"totalResults[^>]*>(\d+)<", x)[1]))
            except Exception: v.append(None)  # noqa
        cats[c] = v
    m.o["x"]["arxivcat"] = {"y0": 2012, "d": cats}
    m.src("arxiv", "arXiv submission statistics", "https://info.arxiv.org/help/stats/index.html", max(d))
    return f"{max(d)} {d[max(d)]}; {cats}"


def run():
    m = Mod("tech")
    for code, cid, nm, u in (("GB.XPD.RSDV.GD.ZS", "rd", "R&D spending, share of GDP", "%"), ("SP.POP.SCIE.RD.P6", "resr", "Researchers per million people", ""), ("IP.PAT.RESD", "pat", "Patent applications by residents", ""), ("IP.PAT.NRES", "patn", "Patent applications by non-residents", ""), ("IP.JRN.ARTC.SC", "papers", "Science and engineering papers", ""), ("TX.VAL.TECH.MF.ZS", "hitech", "High-tech share of manufactured exports", "%"), ("IT.NET.USER.ZS", "net", "Internet users, share of people", "%"), ("IT.CEL.SETS.P2", "cell", "Mobile subscriptions per 100 people", ""), ("IT.NET.BBND.P2", "bband", "Fixed broadband per 100 people", ""), ("BX.GSR.CCIS.ZS", "ict", "ICT services, share of service exports", "%"), ("SE.TER.ENRR", "tert", "Tertiary enrollment", "% gross"), ("NY.GDP.PCAP.PP.KD", "gdppc", "GDP per person", "2021 PPP $"), ("NY.GDP.MKTP.PP.KD", "gdpppp", "GDP", "2021 PPP $"), ("SP.POP.TOTL", "pop", "Population", "people")):
        m.block("wb_" + cid, lambda code=code, cid=cid, nm=nm, u=u: m.panel(cid, nm, u, "wb", wb(code, 1980)), ["c:" + cid])
    m.src("wb", "World Bank, World Development Indicators (UNESCO, WIPO, ITU data)", "https://data.worldbank.org/")
    m.block("epoch", lambda: epoch(m), ["x:models", "src:epoch"])
    m.block("github", lambda: github(m), ["x:github", "src:github"])
    m.block("arxiv", lambda: arxiv(m), ["s:arxiv", "x:arxivcat", "src:arxiv"])
    for slug in ("technology-adoption-by-households-in-the-united-states", "transistors-per-microprocessor", "solar-pv-prices", "average-battery-cell-price", "lithium-ion-battery-prices", "cost-of-sequencing-a-full-human-genome", "gpu-price-performance", "historical-cost-of-computer-memory-and-storage", "supercomputer-power-flops", "private-investment-in-artificial-intelligence", "newly-funded-artificial-intelligence-companies", "share-of-companies-using-artificial-intelligence", "share-companies-using-artificial-intelligence", "annual-industrial-robots-installed-top-five-countries", "annual-industrial-robots-installed-in-the-world", "solar-pv-cumulative-capacity", "installed-solar-pv-capacity", "electric-car-sales-share", "test-scores-ai-capabilities-relative-human-performance", "ai-adoption-businesses", "us-share-firms-using-ai", "share-of-us-firms-using-ai", "yearly-number-of-objects-launched-into-outer-space", "cost-space-launches-low-earth-orbit", "onshore-wind-cost-per-kilowatt", "share-of-us-workers-using-generative-ai", "electric-cars-share-sales-ev"):
        def b(slug=slug):
            d, info = owid(slug, tries=1); one = len(next(iter(d.values()))) if d else 0
            m.o["x"]["o_" + slug.replace("-", "_")] = {"cols": info["cols"], "t": info["title"], "d": {c: {e: [[a, rnd(v)] for a, v in sorted(s.items())[-160:]] for e, s in x.items() if one < 60 or e == "WLD" or e in ("USA", "CHN", "GBR", "DEU", "JPN", "KOR", "IND", "FRA", "NOR", "SWE") or len(e) != 3} for c, x in list(d.items())[:12]}}; owid_src(m, "o_" + slug.replace("-", "_"), info); return {c: len(x) for c, x in d.items()}
        m.block("owid_" + slug, b, ["x:o_" + slug.replace("-", "_"), "src:o_" + slug.replace("-", "_")])

    def b_hn():
        ids = jget("https://hacker-news.firebaseio.com/v0/topstories.json")[:24]; out = []
        for i in ids:
            x = jget(f"https://hacker-news.firebaseio.com/v0/item/{i}.json", tries=2)
            if x: out.append([x.get("title"), x.get("url") or f"https://news.ycombinator.com/item?id={i}", x.get("score"), x.get("descendants"), x.get("time"), i])
        m.o["x"]["hn"] = out; m.src("hn", "Hacker News", "https://news.ycombinator.com/", TODAY); return len(out)
    m.block("hn", b_hn, ["x:hn", "src:hn"])

    def b_btos():
        t = text("https://www.census.gov/hfp/btos/data_downloads", tries=2); l = re.findall(r'href="([^"]+\.(?:xlsx|csv))"', t); log("  btos", l[:30]); return l[:12]
    m.block("btos_probe", b_btos)
    m.write()
