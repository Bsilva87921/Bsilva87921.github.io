"""Shared helpers for the Probable Atlas module pipelines (all sources are public and need no keys).

Every module writes one compact file, m-<key>.json:
  at   when it was built (UTC)
  src  {id: {n: name, u: link, asof: latest date, c: citation}}
  s    {id: {n, u: unit, f: 'M'|'Q'|'A'|'W'|'D', s: src id, t0: first period, v: [...]}}   evenly spaced series
       (weekly and daily series carry their own dates in t instead of t0)
  c    {id: {n, u, s, y0, d: {ISO3: [...]}}}                                              country panels, yearly
  x    everything that does not fit those shapes
A source that fails keeps its previous copy, so a page never goes blank."""
import csv, datetime as dt, gzip, io, json, os, re, threading, time, urllib.error, urllib.parse, urllib.request, zipfile

OUT = os.environ.get("OUT_DIR", "out")
PREV = os.environ.get("PREV_DIR", "prev")
UA = "ProbableAtlas/2.0 (portfolio project; +https://bsilva87921.github.io/probable-atlas/)"
NOW = dt.datetime.now(dt.timezone.utc)
TODAY = NOW.date()
YEAR = TODAY.year
LOG, _lk = [], threading.Lock()


def log(*a):
    s = " ".join(str(x) for x in a)
    with _lk:
        print(s, flush=True)
        LOG.append(s[:600])


_host_locks = {}


def get(url, tries=3, timeout=60, headers=None, data=None, gap=0.0):
    """Download bytes. `gap` spaces out calls to one host (seconds)."""
    host = urllib.parse.urlparse(url).netloc
    err = None
    for i in range(tries):
        if gap:
            with _lk:
                lk = _host_locks.setdefault(host, threading.Lock())
            with lk:
                time.sleep(gap)
        try:
            h = {"User-Agent": UA, "Accept": "*/*", "Accept-Encoding": "gzip"}
            h.update(headers or {})
            req = urllib.request.Request(url, headers=h, data=data)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                b = r.read()
                if (r.headers.get("Content-Encoding") or "").lower() == "gzip":
                    b = gzip.decompress(b)
                return b
        except urllib.error.HTTPError as e:
            err = e
            if e.code in (400, 401, 403, 404, 410):
                break
        except Exception as e:  # noqa
            err = e
        time.sleep(1.5 + 3 * i)
    raise RuntimeError(f"{url[:160]} -> {err}")


def text(url, **k):
    return get(url, **k).decode("utf-8", "replace")


def jget(url, **k):
    return json.loads(get(url, **k).decode("utf-8", "replace"))


def rows(txt, delim=","):
    return list(csv.DictReader(io.StringIO(txt.lstrip("\ufeff")), delimiter=delim))


def f(x):
    """A float, or None for blanks and markers."""
    if x is None:
        return None
    if isinstance(x, (int, float)):
        return float(x) if x == x and abs(x) != float("inf") else None
    x = str(x).strip().replace(",", "").replace("%", "")
    if x in ("", ".", "..", "...", "-", "NA", "N/A", "NaN", "nan", "null", "None", "***", "W", "—", "…"):
        return None
    try:
        v = float(x)
        return v if v == v and abs(v) != float("inf") else None
    except Exception:
        return None


def rnd(x, nd=None):
    if x is None:
        return None
    x = float(x)
    if x != x:
        return None
    if nd is not None:
        r = round(x, nd)
    else:
        a = abs(x)
        r = round(x) if a >= 1e5 else round(x, 1) if a >= 1000 else round(x, 2) if a >= 10 else round(x, 3) if a >= 0.1 else round(x, 5)
    return int(r) if r == int(r) and abs(r) < 1e15 else r


def ym(y, m):
    return f"{int(y):04d}-{int(m):02d}"


def ymadd(s, k):
    y, m = int(s[:4]), int(s[5:7])
    t = y * 12 + m - 1 + k
    return ym(t // 12, t % 12 + 1)


def monthly(d, nd=None):
    """{'YYYY-MM': v} -> (t0, [v...]) evenly spaced, gaps as null."""
    ks = sorted(k for k, v in d.items() if v is not None)
    if not ks:
        return None, []
    a, b = ks[0], ks[-1]
    n = (int(b[:4]) - int(a[:4])) * 12 + int(b[5:7]) - int(a[5:7])
    return a, [rnd(d.get(ymadd(a, i)), nd) for i in range(n + 1)]


def yearly(d, nd=None, y0=None):
    ks = sorted(int(k) for k, v in d.items() if v is not None and (y0 is None or int(k) >= y0))
    if not ks:
        return None, []
    a, b = ks[0], ks[-1]
    g = {int(k): v for k, v in d.items()}
    return a, [rnd(g.get(y), nd) for y in range(a, b + 1)]


class Mod:
    """Collects one module's data; each block is isolated so one bad source cannot sink the file."""

    def __init__(self, key):
        self.key, self.o = key, {"at": NOW.strftime("%Y-%m-%dT%H:%MZ"), "src": {}, "s": {}, "c": {}, "x": {}}
        self.status = {}
        try:
            with open(os.path.join(PREV, f"m-{key}.json")) as fh:
                self.prev = json.load(fh)
        except Exception:
            self.prev = {}

    def src(self, sid, name, url, asof="", cite=""):
        self.o["src"][sid] = {k: v for k, v in dict(n=name, u=url, asof=str(asof or ""), c=cite).items() if v}

    def series(self, sid, name, unit, freq, src, d, nd=None, extra=None):
        """d: {'YYYY-MM': v} (M), {year: v} (A), {'YYYY-Qn': v} (Q) or [(date, v)] (W, D)."""
        if freq == "M":
            t0, v = monthly(d, nd)
        elif freq == "A":
            t0, v = yearly(d, nd)
        elif freq == "Q":
            g = {}
            for k, x in d.items():
                g[int(k[:4]) * 4 + int(k[-1]) - 1] = x
            ks = sorted(k for k, x in g.items() if x is not None)
            t0, v = (f"{ks[0] // 4}-Q{ks[0] % 4 + 1}", [rnd(g.get(i), nd) for i in range(ks[0], ks[-1] + 1)]) if ks else (None, [])
        else:
            p = sorted((str(a), b) for a, b in (d.items() if isinstance(d, dict) else d) if b is not None)
            if not p:
                raise RuntimeError("empty series " + sid)
            self.o["s"][sid] = dict(n=name, u=unit, f=freq, s=src, t=[a for a, _ in p], v=[rnd(b, nd) for _, b in p], **(extra or {}))
            return
        if not v:
            raise RuntimeError("empty series " + sid)
        self.o["s"][sid] = dict(n=name, u=unit, f=freq, s=src, t0=t0, v=v, **(extra or {}))

    def panel(self, cid, name, unit, src, d, y0=None, nd=None, min_countries=5, extra=None):
        """d: {ISO3: {year: v}}."""
        cap = {"rd": 12, "tax": 100}.get(cid, 10000 if unit == "%" else None)   # the source sometimes publishes impossible shares
        if cap: d = {i: {y: (v if v is None or abs(v) <= cap else None) for y, v in s.items()} for i, s in d.items()}
        yrs = [int(y) for s in d.values() for y, v in s.items() if v is not None and (y0 is None or int(y) >= y0)]
        if len(d) < min_countries or not yrs:
            raise RuntimeError(f"thin panel {cid}: {len(d)}")
        a = min(yrs)
        out = {}
        for iso, s in d.items():
            g = {int(y): v for y, v in s.items() if v is not None and int(y) >= a}
            if not g:
                continue
            b = max(g)
            out[iso] = [rnd(g.get(y), nd) for y in range(a, b + 1)]
        self.o["c"][cid] = dict(n=name, u=unit, s=src, y0=a, d=out, **(extra or {}))

    def block(self, name, fn, keeps=()):
        """Run one source. On failure keep the previous copy of the ids in `keeps` ('s:gold', 'c:gini', 'x:cities', 'src:pink')."""
        t = time.time()
        try:
            r = fn()
            self.status[name] = "ok"
            log(f"[{self.key}] {name}: ok {time.time() - t:.0f}s", "" if r is None else str(r)[:300])
            return True
        except Exception as e:  # noqa
            n = 0
            for k in keeps:
                a, b = k.split(":", 1)
                if b in (self.prev.get(a) or {}):
                    self.o[a][b] = self.prev[a][b]
                    n += 1
            self.status[name] = f"failed ({n} kept): {str(e)[:220]}"
            log(f"[{self.key}] {name}: FAILED {time.time() - t:.0f}s {str(e)[:400]} (kept {n})")
            return False

    def write(self):
        # fall back to the whole previous part when a part came out empty
        for a in ("s", "c", "x", "src"):
            for k, v in (self.prev.get(a) or {}).items():
                if k not in self.o[a] and self.status and any(str(x).startswith("failed") for x in self.status.values()):
                    self.o[a].setdefault(k, v)
        self.o["ok"] = self.status
        p = os.path.join(OUT, f"m-{self.key}.json")
        b = json.dumps(self.o, separators=(",", ":"), ensure_ascii=False)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(b)
        log(f"[{self.key}] wrote {len(b) / 1024:.0f} KB: {len(self.o['s'])} series, {len(self.o['c'])} panels, {list(self.o['x'])}")


# ---------------------------------------------------------------- generic sources
AGG = {"World": "WLD", "OWID_WRL": "WLD"}


def owid(slug, tries=3):
    """One Our World in Data chart: ({column: {code or name: {year or date: v}}}, info)."""
    q = "?v=1&csvType=full&useColumnShortNames=true"
    txt = text(f"https://ourworldindata.org/grapher/{slug}.csv{q}", tries=tries, timeout=120)
    rs = csv.reader(io.StringIO(txt.lstrip("\ufeff")))
    head = next(rs)
    low = [h.lower() for h in head]
    ic, iy = low.index("code") if "code" in low else None, low.index("year") if "year" in low else low.index("day")
    ie = low.index("entity")
    cols = [i for i in range(len(head)) if i not in (ic, iy, ie)]
    out = {head[i]: {} for i in cols}
    for r in rs:
        if len(r) < len(head):
            continue
        code = (r[ic] if ic is not None else "") or r[ie]
        code = AGG.get(code, code)
        for i in cols:
            v = f(r[i])
            if v is not None:
                out[head[i]].setdefault(code, {})[r[iy]] = v
    info = {"slug": slug, "cols": {}, "title": slug}
    try:
        m = jget(f"https://ourworldindata.org/grapher/{slug}.metadata.json{q}", tries=2)
        info["title"] = (m.get("chart") or {}).get("title") or slug
        for k, c in (m.get("columns") or {}).items():
            info["cols"][c.get("shortName") or k] = {"t": c.get("titleShort") or c.get("titleLong"), "u": c.get("unit"), "cite": c.get("citationShort"), "upd": c.get("lastUpdated"), "span": c.get("timespan")}
    except Exception as e:  # noqa
        log("  owid metadata", slug, str(e)[:120])
    return out, info


def owid_iso(d):
    """Only real countries (3-letter codes) plus the world."""
    return {k: v for k, v in d.items() if (len(k) == 3 and k.isupper()) or k == "WLD"}


def owid_src(m, sid, info, col=None):
    c = (info["cols"].get(col) if col else None) or (next(iter(info["cols"].values())) if info["cols"] else {})
    cite = (c or {}).get("cite") or ""
    who = re.sub(r"\s*[–-]\s*(with (major|minor) processing by|processed by).*$", "", cite, flags=re.I).strip()
    m.src(sid, (who + ", via Our World in Data") if who else "Our World in Data", f"https://ourworldindata.org/grapher/{info['slug']}", (c or {}).get("upd"), cite)


def wb(code, y0=1960, source=None):
    """A World Bank indicator: {ISO3: {year: v}} (aggregates kept under their World Bank codes)."""
    out, page, pages = {}, 1, 1
    while page <= pages:
        u = f"https://api.worldbank.org/v2/country/all/indicator/{code}?format=json&per_page=20000&page={page}&date={y0}:{YEAR}" + (f"&source={source}" if source else "")
        j = jget(u, tries=4, timeout=90)
        if not isinstance(j, list) or len(j) < 2 or not j[1]:
            raise RuntimeError(f"{code}: {str(j)[:160]}")
        pages = j[0].get("pages", 1)
        for r in j[1]:
            iso = r.get("countryiso3code") or ""
            v = r.get("value")
            if iso and v is not None:
                out.setdefault(iso, {})[r["date"]] = v
        page += 1
    return out


def fred(sid, start="1960-01-01"):
    """A FRED series as {'YYYY-MM-DD': v}."""
    t = text(f"https://fred.stlouisfed.org/graph/fredgraph.csv?id={sid}&cosd={start}", tries=4, timeout=60)
    out = {}
    for r in csv.reader(io.StringIO(t)):
        if len(r) >= 2 and r[0][:4].isdigit():
            v = f(r[1])
            if v is not None:
                out[r[0]] = v
    if not out:
        raise RuntimeError(sid + ": no rows")
    return out


def to_month(d, how="mean"):
    g = {}
    for k, v in d.items():
        g.setdefault(k[:7], []).append((k, v))
    out = {}
    for k, l in g.items():
        l.sort()
        vs = [x for _, x in l]
        out[k] = vs[-1] if how == "last" else sum(vs) / len(vs)
    return out


def unzip(b, want=None):
    z = zipfile.ZipFile(io.BytesIO(b))
    names = z.namelist()
    if want is None:
        return z, names
    for n in names:
        if re.search(want, n, re.I):
            return z.read(n)
    raise RuntimeError(f"{want} not in {names[:12]}")


def xlsx(b):
    import openpyxl
    return openpyxl.load_workbook(io.BytesIO(b), read_only=True, data_only=True)


def xls(b):
    import xlrd
    return xlrd.open_workbook(file_contents=b)


def yahoo(symbols, period="3y", interval="1d"):
    """{symbol: {'YYYY-MM-DD': close}} from Yahoo Finance."""
    import yfinance as yf
    out = {}
    for sym in symbols:
        for i in range(3):
            try:
                h = yf.Ticker(sym).history(period=period, interval=interval, auto_adjust=False)
                d = {str(ix)[:10]: float(v) for ix, v in h["Close"].items() if v == v}
                if d:
                    out[sym] = d
                    break
            except Exception as e:  # noqa
                if i == 2:
                    log("  yahoo", sym, str(e)[:140])
            time.sleep(1.2 + i)
        time.sleep(0.25)
    return out
