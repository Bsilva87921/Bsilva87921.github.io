#!/usr/bin/env python3
"""Every stock, fund, index, future, currency and coin that the Finance page can open.

  fetch_assets.py <out folder> <last result, or -> <markets.json for the calendar>

US and Hong Kong listings come from the open dataset "yahoo-finance-data" by Defeat Beta (ODC-BY 1.0), the rest (world.txt) from the same
Yahoo Finance prices the markets job reads. What it writes, for the branch asset-data:
  index.json      the list: symbol, name, kind, industry, country, currency, last price and date, and a few figures for the screener
  h/<k>.bin       daily returns up to the end of last year (they never change), r/<k>.bin: this year's. Eight or so symbols to a file.
  f/<k>.json      sales, profit, cash and debt of US companies, five years and the last quarters
A return is the day's change with dividends put back, as a logarithm times 10,000 in two bytes. Days are US trading days since 1990; a
market that was closed that day keeps its price."""
import concurrent.futures as cf, datetime as dt, json, math, os, re, struct, sys, threading, time, urllib.parse, urllib.request
import duckdb
import numpy as np
OUT, PREV, MK = sys.argv[1], sys.argv[2], sys.argv[3]; HERE = os.path.dirname(os.path.abspath(__file__)); TMP = os.environ.get('TMPDIR_ASSETS', '/tmp/assets'); os.makedirs(TMP, exist_ok=True)
HF = 'https://huggingface.co/datasets/defeatbeta/yahoo-finance-data/resolve/main/data/'; UA = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'}; SH = 2048; T0 = time.time()
log = lambda *a: print(f'[{time.time() - T0:5.0f}s]', *a, flush=True); DAY = 86400; B36 = '0123456789abcdefghijklmnopqrstuvwxyz'


def get(u, tries=3, timeout=60):
    for k in range(tries):
        try: return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=timeout).read()
        except Exception as e:
            err = e
            if getattr(e, 'code', 0) in (400, 404): break
            time.sleep(2 + 6 * k)
    raise RuntimeError(f'{u[:90]}: {err}')


def big(path):
    f = os.path.join(TMP, path.replace('/', '_'))
    if not os.path.exists(f):
        for k in range(4):
            try:
                with urllib.request.urlopen(urllib.request.Request(HF + path, headers=UA), timeout=120) as r, open(f + '.part', 'wb') as o:
                    while (b := r.read(1 << 20)): o.write(b)
                os.replace(f + '.part', f); break
            except Exception as e: log('again', path, str(e)[:80]); time.sleep(5 + 10 * k)
        else: raise RuntimeError('could not load ' + path)
        log(path, f'{os.path.getsize(f) / 1e6:.0f} MB')
    return f


shard = lambda s: (lambda h: h % SH)(__import__('functools').reduce(lambda h, c: ((h ^ c) * 16777619) & 0xffffffff, s.encode(), 2166136261))
ordn = lambda iso: (dt.date.fromisoformat(iso) - dt.date(1970, 1, 1)).days; iso = lambda o: (dt.date(1970, 1, 1) + dt.timedelta(days=int(o))).isoformat()
# ------------------------------------------------------------------ the calendar
mk = json.load(open(MK))['cal']; c = [ordn(mk['d0'])]
for ch in mk['g']: c.append(c[-1] + B36.index(ch))
db = duckdb.connect(); db.execute("SET threads=4; SET preserve_insertion_order=false; SET memory_limit='10GB'"); P = big('US/stock_prices.parquet')
spy = [r[0] for r in db.execute(f"SELECT DISTINCT epoch(CAST(report_date AS DATE))::BIGINT // 86400 d FROM '{P}' WHERE symbol IN ('SPY', 'AAPL') ORDER BY 1").fetchall()]; c += [d for d in spy if d > c[-1]]
CAL = np.array(c, np.int64); N = len(CAL); Y0 = int(iso(CAL[-1])[:4]); H = int(np.searchsorted(CAL, ordn(f'{Y0}-01-01'))) - 1; log('calendar', iso(CAL[0]), iso(CAL[-1]), N, 'history to', iso(CAL[H]), 'dataset to', iso(spy[-1]))
miss = [iso(d) for d in spy if d >= CAL[0] and d not in set(c)][:8]; log('days in the prices but not in the calendar:', miss)
# ------------------------------------------------------------------ names
KIND = [('w', r'\bwarrants?\b|\brights?\b|\bunits?\b(?! of| trust)'), ('p', r'preferred|depositary shares? .*(interest|series)|\bnotes? due|% .*(notes|debentures|bonds)|subordinated')]
def clean(n):
    n = re.sub(r'\s+', ' ', n).strip(); n = re.sub(r' - (Class [A-Z] )?(Common|Capital|Ordinary|American|Depositary|Subordinate|Shares).*$', lambda m: ' ' + m[1].strip() if m[1] else '', n); n = re.sub(r',? (Class [A-Z] )?(Common Stock|Common Shares|Capital Stock|Ordinary Shares?|Common Units?|American Depositary (Shares|Receipts)|Subordinate Voting Shares).*$', lambda m: ' ' + m[1].strip() if m[1] else '', n); n = re.sub(r'\s*\((DE|MD|The|NV|New|Delaware|Maryland)\)', '', n); return re.sub(r'(?<=(?:Inc\.|orp\.)) New$', '', n.strip(' ,-'))
DIR, NOTE = {}, set()
for u in ('https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqtraded.txt', 'https://ftp.nasdaqtrader.com/dynamic/SymDir/nasdaqtraded.txt', 'https://www.nasdaqtrader.com/dynamic/symdir/nasdaqtraded.txt'):
    try:
        for l in get(u, tries=4, timeout=90).decode('latin1').splitlines()[1:]:
            f = l.split('|')
            if len(f) < 9 or f[7] == 'Y': continue
            DIR[re.sub(r'\$', '-P', f[1]).replace('.', '-').rstrip('-')] = (f[2], f[5] == 'Y', f[3])
    except Exception as e: log('directory', e)
    if len(DIR) > 5000: break
log('listed in the directory', len(DIR))
LAST = {}
if PREV != '-' and os.path.exists(os.path.join(PREV, 'index.json')):
    LAST = json.load(open(os.path.join(PREV, 'index.json')))
    if len(DIR) <= 5000 and sum(k == 'e' for k in LAST['k']) > 2000:   # the directory did not answer: what the last run knew is far better than nothing
        DIR = {s: (n, k == 'e', '') for s, n, k in zip(LAST['s'], LAST['n'], LAST['k']) if k in 'seo' and '.' not in s}; NOTE = {s for s, k in zip(LAST['s'], LAST['k']) if k == 'o'}; log('names and kinds taken from the last run', len(DIR))
try: TK = json.load(open(big('US/company_tickers.json')))
except Exception as e: TK = {}; log('tickers', e)
tk = list(TK.values()) if isinstance(TK, dict) else TK
try: hk = json.load(open(big('HK/company_tickers.json'))); hk = list(hk.values()) if isinstance(hk, dict) else hk; log('Hong Kong names', len(hk), str(hk[:1])[:300]); tk = tk + hk
except Exception as e: log('Hong Kong names', e)
NM, PLAIN, CURN = {}, {}, {}
for l in open(os.path.join(HERE, 'names.txt'), encoding='utf-8'):
    l = l.strip()
    if l and l[0] != '#': a, b = l.split(' ', 1); (CURN if a[0] == '$' else PLAIN)[a.lstrip('$')] = b
def plain(s, n, k):
    if s in PLAIN: return PLAIN[s]
    if k == 'x' and s.endswith('=X'): p = s[:-2]; a, b = (p[:3], p[3:]) if len(p) == 6 else ('USD', p); return f'{CURN.get(a, a)} in {re.sub("^(.)", lambda m: m[1], CURN.get(b, b))}{"s" if not CURN.get(b, b).endswith("s") and CURN.get(b) in ("US dollar", "Euro", "Swiss franc", "Australian dollar", "Canadian dollar", "New Zealand dollar") else ""}'
    return re.sub(r' USD$', '', n) if k == 'c' else n
for r in tk:
    if isinstance(r, dict):
        s = r.get('symbol') or r.get('ticker') or ''; n = r.get('title') or r.get('name') or r.get('company_name') or r.get('english_name') or ''
        if s and n: NM[s if re.search(r'\.[A-Z]{2}$', s) else s.replace('.', '-')] = n
# the Hong Kong list has short names in capitals ("CKH HOLDINGS"); a company's own description opens with its full name
FULL = [re.compile(r"^(?:The )?([A-Z0-9][^;]{2,74}?(?:Limited|Ltd\.?|plc|PLC|P\.L\.C\.|Inc\.?|Corporation|Corp\.?|S\.A\.|N\.V\.|SE|AG))(?=[\s,]|$)"), re.compile(r"^(?:The )?([A-Z0-9][^,;]{2,60}?(?:Group|Holdings?|Bank|Company|Trust|Fund|Co\.))(?=[\s,]|$)")]
def told(t):
    for rx in FULL:
        m = rx.match(re.sub(r'\s+', ' ', t or '').strip())
        if m and not re.search(r'\b(together|through|is|was|provides|engages|engaged|operates|its|an?|develops|manufactures|offers|invests|formerly)\b', m[1]): return m[1].rstrip('.') + ('.' if re.search(r'(Ltd|Inc|Corp|Co|S\.A|N\.V)\.$', m[1]) else '')
    return ''
prof = {}
for reg in ('US', 'HK'):
    try:
        f = big(f'{reg}/stock_profile.parquet'); log(reg, 'profile', db.execute(f"DESCRIBE SELECT * FROM '{f}'").fetchall()[:14])
        for s, ct, ind, sec, emp, say in db.execute(f"SELECT symbol, country, industry, sector, full_time_employees, left(long_business_summary, 140) FROM '{f}'").fetchall():
            prof[s] = (ct or '', ind or '', sec or '', emp or 0); w = told(say)
            if w and (reg == 'HK' or s not in NM): NM[s] = w
            elif reg == 'HK' and NM.get(s, '').isupper(): NM[s] = ' '.join(p if len(p) < 4 or '-' in p else p.capitalize() for p in NM[s].split())
    except Exception as e: log('profile', reg, e)
# ------------------------------------------------------------------ prices of US and Hong Kong listings
A, SER, DEAD = [], {}, []   # A: rows of the list; SER: symbol -> (first day, returns); DEAD: the same for stocks that no longer trade, for the tests only
def series(d, px, div):
    """days and closing prices (dividends on those days) -> first calendar day, returns in ten-thousandths, last price, its day"""
    k = np.isfinite(px) & (px > 0); d, px, div = d[k], px[k], div[k]
    if len(px) < 30: return None
    lr = np.log((px[1:] + div[1:]) / px[:-1]); bad = np.where((np.abs(lr[:-1]) > 1.2) & (np.abs(lr[:-1] + lr[1:]) < 0.35))[0] + 1   # one wrong price: up and straight back
    if len(bad): k = np.ones(len(px), bool); k[bad] = False; d, px, div = d[k], px[k], div[k]; lr = np.log((px[1:] + div[1:]) / px[:-1])
    L = np.concatenate([[0], np.cumsum(lr)]); a = int(np.searchsorted(CAL, d[0])); b = int(np.searchsorted(CAL, d[-1], side='right')) - 1
    if a > b or b - a < 25: return None
    ix = np.searchsorted(d, CAL[a:b + 1], side='right') - 1; q = np.rint(L[ix] * 1e4).astype(np.int64); r = np.diff(q)
    if len(r) and np.abs(r).max() > 32000:   # a jump too large for two bytes is spread over the next days
        c = 0; o = []
        for v in r: v += c; w = max(-32000, min(32000, int(v))); c = v - w; o.append(w)
        r = np.array(o)
    return a, r.astype(np.int16), float(px[-1]), int(d[-1]), int(len(bad))


def listings(reg):
    f = P if reg == 'US' else big('HK/stock_prices.parquet'); dv = big(f'{reg}/stock_dividend_events.parquet')
    try: sp = big(f'{reg}/stock_split_events.parquet'); log(reg, 'splits', db.execute(f"SELECT * FROM '{sp}' WHERE symbol IN ('AAPL','NVDA','0700.HK') LIMIT 6").fetchall())
    except Exception as e: log(e)
    db.execute(f"CREATE OR REPLACE TABLE ids AS SELECT symbol, (row_number() OVER (ORDER BY symbol))::INTEGER - 1 id FROM (SELECT DISTINCT symbol FROM '{f}')"); S = [r[0] for r in db.execute('SELECT symbol FROM ids ORDER BY id').fetchall()]
    D = {}
    for i, d, a in db.execute(f"SELECT i.id, epoch(CAST(report_date AS DATE))::BIGINT // 86400, amount::DOUBLE FROM '{dv}' v JOIN ids i USING (symbol) WHERE amount > 0").fetchall(): D.setdefault(i, []).append((d, a))
    q = db.execute(f"SELECT i.id id, (epoch(CAST(p.report_date AS DATE))::BIGINT // 86400)::INTEGER d, p.close::DOUBLE c, p.volume::DOUBLE v FROM '{f}' p JOIN ids i USING (symbol) WHERE p.report_date >= '1989-12-01' ORDER BY 1, 2").fetchnumpy(); I, d, px, vo = q['id'], np.asarray(q['d']).astype(np.int64), np.ma.filled(q['c'], np.nan).astype(float), np.ma.filled(q['v'], 0).astype(float)
    cut = np.searchsorted(I, np.arange(len(S) + 1)); log(reg, len(S), 'symbols', len(I), 'prices, last day', iso(d.max())); last, old, short, fixed, reuse = d.max(), 0, 0, 0, 0
    for i, s in enumerate(S):
        a, b = cut[i], cut[i + 1]
        if b - a < 30: short += 1; continue
        gone = last - d[b - 1] > 21; old += gone
        # a symbol that was handed to another company: a jump of more than 2.7 times and thirty times the trading from that day on
        with np.errstate(divide='ignore', invalid='ignore'): jump = np.where(np.abs(np.diff(np.log(px[a:b]))) > 1)[0] + 1
        for j in jump[::-1]:
            if j > 20 and b - a - j > 5:
                m0, m1 = np.nanmedian((px[a:b] * vo[a:b])[max(0, j - 60):j]), np.nanmedian((px[a:b] * vo[a:b])[j:j + 60])
                if m1 > 30 * max(m0, 2e3) and m1 > 1e6: a += j; reuse += 1; break
        if b - a < 30: short += 1; continue
        di, dd = np.zeros(b - a), D.get(i, [])
        for x, am in dd:
            j = a + np.searchsorted(d[a:b], x)
            if j < b and d[j] - x < 6 and am < px[j] * 0.6: di[j - a] += am
        z = series(d[a:b], px[a:b], di)
        if not z: short += 1; continue
        if gone: DEAD.append(z[:2]); continue
        fixed += z[4]; SER[s] = z[:2]; tv = float(np.nanmedian(px[max(a, b - 60):b] * vo[max(a, b - 60):b])); dy = sum(am for x, am in dd if x > last - 366); n, etf, ex = DIR.get(s, ('', False, '')); pr = prof.get(s, ('', '', '', 0)); nm = clean(n) or NM.get(s) or s; k = 'e' if etf else 's'
        if not etf:
            for t, rx in KIND:
                if s in NOTE or re.search(rx, n, re.I): k = 'o'; break
            if k == 's' and not pr[2] and not pr[1] and re.search(r'\b(fund|trust|etf|etn)\b', n + ' ' + nm, re.I): k = 'e'
        A.append(dict(s=s, n=nm, k=k, sec=pr[2], ind=pr[1], ct=pr[0] or ('Hong Kong' if reg == 'HK' else ''), cur='HKD' if reg == 'HK' else 'USD', p=z[2], d=z[3], tv=tv, dv=dy))
    log(reg, 'kept', len([1 for x in A if (x['cur'] == 'HKD') == (reg == 'HK')]), 'too short', short, 'no longer traded', old, 'single wrong prices left out', fixed, 'symbols that changed hands', reuse)


listings('US')
try: listings('HK')
except Exception as e: log('HK', type(e).__name__, e)
# ------------------------------------------------------------------ the rest of the world, one call a symbol
SUF = dict(L='United Kingdom', DE='Germany', PA='France', AS='Netherlands', BR='Belgium', SW='Switzerland', MI='Italy', MC='Spain', CO='Denmark', ST='Sweden', OL='Norway', HE='Finland', T='Japan', HK='Hong Kong', SS='China', SZ='China', KS='South Korea', TW='Taiwan', NS='India', AX='Australia', SI='Singapore', TO='Canada', SA='Brazil', MX='Mexico', BA='Argentina', JO='South Africa', SR='Saudi Arabia', IS='Turkey', TA='Israel', JK='Indonesia', BK='Thailand', KL='Malaysia', PS='Philippines', WA='Poland', LS='Portugal')
W, g = [], None
for l in open(os.path.join(HERE, 'world.txt'), encoding='utf-8'):
    l = l.strip()
    if not l or l[0] == '#': continue
    if l[0] == '@': g = l[2:].split('|')
    else: W += [(s, g[0], g[1]) for s in l.split()]
US = {a['s'] for a in A if a['cur'] == 'USD'}; W = [w for w in W if w[0] not in US]
ETF = [s for s, v in DIR.items() if v[1] and s not in US]; FULL = dt.date.today().weekday() == 5 or PREV == '-' or os.environ.get('ALL_FUNDS') == '1'; BIGF = []
try:
    pj = json.load(open(os.path.join(PREV, 'index.json'))); hadf = [x for x, k in zip(pj['s'], pj['k']) if k == 'e']; FULL = FULL or len(hadf) < 2000; BIGF = [x for x in hadf if x in set(ETF)][:700]
except Exception: FULL = True
W += [(s, 'e', 'Funds') for s in (ETF if FULL else BIGF)]; REST = [] if FULL else [s for s in ETF if s not in set(BIGF)]; log('funds in the directory', len(ETF), 'asked today', len(ETF) if FULL else len(BIGF)); W0, END, tick = {w[0] for w in W}, T0 + 60 * float(os.environ.get('WORLD_MINUTES', '35')), [0]; day = lambda x: x.toordinal() - 719163
import yfinance as yf
def chart(w):
    """the whole history of one symbol from Yahoo Finance, through the same library the markets job uses"""
    s, k, grp = w; tick[0] += 1; err = 'no time left'
    if tick[0] % 100 == 0: log(tick[0], 'of', len(W))
    for t in range(2):
        if time.time() > END: return s, None, 'no time left'
        try:
            T = yf.Ticker(s); df = T.history(start='1990-01-01', interval='1d', auto_adjust=False, actions=False)
            if df is None or len(df) < 30: raise RuntimeError('empty')
            m = T.history_metadata or {}; d = np.array([day(x.date()) for x in df.index], np.int64); cl = df['Close'].to_numpy(float); aj = df['Adj Close'].to_numpy(float) if 'Adj Close' in df else cl; vo = df['Volume'].to_numpy(float) if 'Volume' in df else np.zeros(len(d)); break
        except Exception as e: err = f'{type(e).__name__} {e}'; time.sleep(3 + 6 * t)
    else: return s, None, err[:80]
    u, ix = np.unique(d[::-1], return_index=True); ix = len(d) - 1 - ix; z = series(u, aj[ix], np.zeros(len(u)))
    if not z: return s, None, f'only {np.isfinite(aj).sum()} prices'
    ok = np.isfinite(cl); return s, dict(z=z, p=float(cl[ok][-1]), n=m.get('longName') or m.get('shortName') or s, cur=m.get('currency') or '', tv=float(np.nanmedian((cl * vo)[-60:])), k=k, g=grp), ''
# what the last run saved, for a symbol that does not answer today
OLD = {}
if PREV != '-' and os.path.exists(os.path.join(PREV, 'index.json')):
    try:
        j = json.load(open(os.path.join(PREV, 'index.json'))); OLD = {s: i for i, s in enumerate(j['s'])}; OJ = j
        def old(s):
            out = []
            for f in 'hr':
                p = os.path.join(PREV, f, f'{shard(s)}.bin')
                if not os.path.exists(p): continue
                b = open(p, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; h = json.loads(b[4:4 + n]); o = 0
                for k, (a, m) in h.items():
                    if k == s: out.append((a, np.frombuffer(b, '<i2', m, 4 + n + 2 * o)))
                    o += m
            return (out[0][0], np.concatenate([x[1] for x in out])) if out else None
        log('the last run had', len(OLD))
    except Exception as e: log('last run', e); OLD = {}
bad, kept = [], 0; have = {a['s']: a for a in A}
with cf.ThreadPoolExecutor(4) as ex:
    for (s, k, grp), (s2, r, e) in zip(W, ex.map(chart, W)):
        suf = s.rsplit('.', 1)[1] if '.' in s and k in 'wi' else ''
        if not r:
            if s in have: continue
            i = OLD.get(s); q = old(s) if i is not None else None
            if q and len(q[1]) > 25: kept += 1; SER[s] = q; A.append(dict(s=s, n=OJ['n'][i], k='s' if k == 'w' else k, sec='', ind='', ct=SUF.get(suf, '') if k == 'w' else '', cur=OJ['cur'][OJ['ui'][i]], p=OJ['p'][i], d=ordn(OJ['cal']['last']) - OJ['ld'][i], tv=1e6, dv=0, g=grp))
            else: bad.append((s, e))
            continue
        SER[s] = r['z'][:2]
        if s in have: have[s].update(p=r['p'], d=r['z'][3], tv=r['tv']); continue   # a big Hong Kong company: the same, with this week's prices
        A.append(dict(s=s, n=clean(DIR[s][0]) if k == 'e' and s in DIR else plain(s, clean(r['n']), k), k='s' if k == 'w' else k, sec='', ind='', ct=SUF.get(suf, '') if k == 'w' else '', cur=r['cur'], p=r['p'], d=r['z'][3], tv=r['tv'], dv=0, g=grp))
for s in REST:   # the smaller funds are read once a week; in between they keep Saturday's prices
    i = OLD.get(s); q = old(s) if i is not None else None
    if q and len(q[1]) > 25: kept += 1; SER[s] = q; A.append(dict(s=s, n=OJ['n'][i], k='e', sec='', ind='', ct='', cur='USD', p=OJ['p'][i], d=ordn(OJ['cal']['last']) - OJ['ld'][i], tv=1e5, dv=0, g='Funds'))
log('kept from the last run', kept)
try:   # the open dataset's Hong Kong file can be weeks old: add the days since, a hundred symbols at a time
    HK = [a for a in A if a['cur'] == 'HKD' and a['s'] not in W0 and CAL[-1] - a['d'] > 4]; n = 0
    for k in range(0, len(HK), 100):
        if time.time() > END + 600: break
        B_ = HK[k:k + 100]; t0 = min(a['d'] for a in B_); df = yf.download([a['s'] for a in B_], start=iso(t0 - 6), interval='1d', auto_adjust=False, group_by='ticker', threads=4, progress=False)
        for a in B_:
            try: x = df[a['s']].dropna(subset=['Close'])
            except KeyError: continue
            if len(x) < 2: continue
            d = np.array([day(q.date()) for q in x.index], np.int64); aj = x['Adj Close'].to_numpy(float); i = np.searchsorted(d, a['d'], side='right') - 1
            if i < 0 or i == len(d) - 1: continue
            s0, r = SER[a['s']]; L0 = int(r.astype(np.int64).sum()); e = s0 + len(r); b = int(np.searchsorted(CAL, d[-1], side='right')) - 1
            if b <= e: continue
            ix = np.searchsorted(d, CAL[e + 1:b + 1], side='right') - 1; q = np.rint(np.log(aj[np.maximum(ix, i)] / aj[i]) * 1e4).astype(np.int64); SER[a['s']] = (s0, np.concatenate([r, np.clip(np.diff(np.concatenate([[0], q])), -32000, 32000).astype(np.int16)])); a['p'] = float(x['Close'].iloc[-1]); a['d'] = int(d[-1]); n += 1
    log('Hong Kong brought up to date:', n, 'of', len(HK))
except Exception as e: log('Hong Kong top-up', type(e).__name__, e)
log('world', len(W), 'asked,', len(bad), 'without an answer:', bad[:60])
# ------------------------------------------------------------------ figures for the screener
FX = {a['s'][3:6]: a['p'] for a in A if a['k'] == 'x' and a['s'].startswith('USD')}; FX.update({a['s'][:3]: 1 / a['p'] for a in A if a['k'] == 'x' and a['s'][3:6] == 'USD'}); FX['USD'] = 1; FX['GBp'] = FX.get('GBP', 0.75) * 100; FX['ZAc'] = FX.get('ZAR', 18) * 100; FX['ILA'] = FX.get('ILS', 3.6) * 100
sh, eps = {}, {}
try: sh = dict(db.execute(f"SELECT symbol, arg_max(shares_outstanding, report_date)::DOUBLE FROM '{big('US/stock_shares_outstanding.parquet')}' GROUP BY 1").fetchall())
except Exception as e: log('shares', e)
try: eps = {s: (d, float(v)) for s, d, v in db.execute(f"SELECT symbol, max(report_date), arg_max(tailing_eps, report_date)::DOUBLE FROM '{big('US/stock_tailing_eps.parquet')}' WHERE tailing_eps IS NOT NULL GROUP BY 1").fetchall()}
except Exception as e: log('eps', e)
sp0, spr = SER['^GSPC'] if '^GSPC' in SER else SER['SPY']; SPX = np.full(N, np.nan); SPX[sp0:sp0 + len(spr) + 1] = np.concatenate([[0], np.cumsum(spr.astype(np.int64))]) / 1e4
wk = np.arange(N - 1, 0, -5)[:157][::-1]
def stats(a):
    s0, r = SER[a['s']]; L = np.concatenate([[0], np.cumsum(r.astype(np.int64))]) / 1e4; e = s0 + len(r); g = lambda n: (math.exp(L[-1] - L[-1 - n]) - 1) * 100 if len(L) > n else None; o = dict(d1=g(1), m1=g(21), m6=g(126), y1=g(252)); y0 = H - s0
    o['yt'] = (math.exp(L[-1] - L[y0]) - 1) * 100 if 0 <= y0 < len(L) else None
    for y in (3, 5, 10): v = g(252 * y); o[f'y{y}'] = ((1 + v / 100) ** (1 / y) - 1) * 100 if v is not None else None
    x = np.diff(L)[-252:]; o['vo'] = float(x.std() * math.sqrt(252) * 100) if len(x) > 120 else None; hi = np.maximum.accumulate(L); o['dd'] = (math.exp(L[-1] - hi[-1]) - 1) * 100; o['md'] = float((np.exp(L - hi)).min() - 1) * 100; w = wk[(wk >= s0) & (wk <= e)]
    if len(w) > 60: x, y = np.diff(L[w - s0]), np.diff(SPX[w]); k = np.isfinite(y); v = y[k].var(); o['be'] = float(np.cov(x[k], y[k])[0, 1] / v) if v else None
    if a['k'] in 'se' and a['p'] > 0 and a['dv']: o['dy'] = a['dv'] / a['p'] * 100
    q = eps.get(a['s'])
    if q and a['k'] == 's' and q[1] and ordn(str(q[0])[:10]) > CAL[-1] - 270: o['pe'] = a['p'] / q[1] if q[1] > 0 else -1
    if a['k'] == 's' and sh.get(a['s']): o['mc'] = sh[a['s']] * a['p'] / 1e6
    return o
order = {w[0]: i for i, w in enumerate(W)}
for a in A:
    a['z'] = stats(a); a['usd'] = a['tv'] / FX.get(a['cur'], 1e9 if a['cur'] else 1)
    if a['k'] in 'ifx': a['usd'] = 2e10 / (1 + order.get(a['s'], 999) / 4) if a['k'] == 'i' else 4e9 / (1 + order.get(a['s'], 999) / 40)   # what an index or a currency "trades" is not comparable: big ones by the order of the list
    if a['k'] == 's' and a['z'].get('mc'): a['usd'] = max(a['usd'], a['z']['mc'] * 1e6 / 400)
A.sort(key=lambda a: -a['usd']); log('figures done;', len(A), 'assets')
# ------------------------------------------------------------------ how far a price can be a year from now, learned from every past year of every series
try:
    mj = json.load(open(MK)); b3 = mj['s']['DGS3MO']; bill = np.full(N, 3.0); q = np.cumsum(b3['d']) / b3['k']; bill[b3['s']:b3['s'] + len(q)] = q; bill[b3['s'] + len(q):] = q[-1]; EDGE = [0.12, 0.2, 0.3, 0.45, 0.7, 99]; KS = {k: [SER[a['s']] for a in A if a['k'] == k] for k in 'seifxc'}; KS['s'] = KS['s'] + DEAD; BAND = {}
    for k, L_ in KS.items():
        V_, U_, T_ = [], [], []
        for s0, r in L_:
            n = len(r)
            if n < 560: continue
            x = r.astype(float) / 1e4; L = np.concatenate([[0], np.cumsum(x)]); C1, C2 = L, np.concatenate([[0], np.cumsum(x * x)]); t = np.arange(300, n - 252 + 1, 21)
            def vol(w): a0 = np.maximum(0, t - w); m = t - a0; return np.sqrt(np.maximum(0, (C2[t] - C2[a0]) - (C1[t] - C1[a0]) ** 2 / m) / (m - 1) * 252)
            v = np.sqrt((vol(252) ** 2 + vol(1260) ** 2) / 2); ok_ = v > 0.004; t, v = t[ok_], v[ok_]; rf = bill[np.minimum(N - 1, s0 + t)] / 100; V_.append(v); U_.append((L[t + 252] - L[t] - (rf - v * v / 2)) / v); T_.append(s0 + t)
        if not V_: continue
        v, u, t = map(np.concatenate, (V_, U_, T_)); cutd = N - 2520; tr = t + 252 < cutd; te = t >= cutd; rows, inside, nt = [], 0, 0
        for e0, e1 in zip([0] + EDGE, EDGE):
            m = (v > e0) & (v <= e1)
            if m.sum() < 300: continue
            rows.append([e1] + [round(float(x), 3) for x in np.quantile(u[m], [0.1, 0.5, 0.9])])
            if (m & tr).sum() > 200 and (m & te).sum() > 50: lo, hi = np.quantile(u[m & tr], [0.1, 0.9]); inside += int(((u[m & te] >= lo) & (u[m & te] <= hi)).sum()); nt += int((m & te).sum())
        if rows: BAND[k] = dict(b=rows, n=int(len(u)), m=len(L_), c=round(inside / nt, 3) if nt else None, t=nt)
        log('range', k, BAND.get(k))
except Exception as e: BAND = {}; log('range', type(e).__name__, e)
# ------------------------------------------------------------------ write
for f in ('h', 'r', 'f'): os.makedirs(os.path.join(OUT, f), exist_ok=True)
B = {}
for a in A: B.setdefault(shard(a['s']), []).append(a['s'])
def put(folder, k, parts):
    head = json.dumps({s: [int(a), len(r)] for s, a, r in parts}, separators=(',', ':')).encode(); head += b' ' * (-(len(head) + 4) % 2); open(os.path.join(OUT, folder, f'{k}.bin'), 'wb').write(struct.pack('<I', len(head)) + head + b''.join(r.astype('<i2').tobytes() for _, _, r in parts))
for k, S in B.items():
    h, n = [], []
    for s in sorted(S):
        a, r = SER[s]; m = max(0, min(len(r), H - a))
        if a < H: h.append((s, a, r[:m]))
        n.append((s, max(a, H), r[m:]))
    if h: put('h', k, h)
    put('r', k, n)
size = lambda f: sum(os.path.getsize(os.path.join(OUT, f, x)) for x in os.listdir(os.path.join(OUT, f))) / 1e6; log('history', f"{size('h'):.0f} MB in {len(os.listdir(os.path.join(OUT, 'h')))} files, this year {size('r'):.1f} MB")
def col(key, dp): return [None if a['z'].get(key) is None or not math.isfinite(a['z'][key]) else (round(a['z'][key], dp) if dp else int(round(a['z'][key]))) for a in A]
def idx(vals): u = sorted(set(vals)); m = {v: i for i, v in enumerate(u)}; return u, [m[v] for v in vals]
sig = lambda v: float(f'{v:.5g}'); secs, si = idx([a['sec'] for a in A]); inds, ii = idx([a['ind'] for a in A]); cts, ci = idx([a['ct'] for a in A]); curs, ui = idx([a['cur'] for a in A])
IX = dict(at=dt.datetime.now(dt.timezone.utc).strftime('%Y-%m-%dT%H:%MZ'), cal=dict(d0=mk['d0'], n=N, last=iso(CAL[-1]), h=H, g=''.join(B36[int(x)] for x in np.diff(CAL)[-400:])), sh=SH, s=[a['s'] for a in A], n=[a['n'] for a in A], k=''.join(a['k'] for a in A), sec=secs, si=si, ind=inds, ii=ii, ct=cts, ci=ci, cur=curs, ui=ui, p=[sig(a['p']) for a in A], ld=[int(CAL[-1] - a['d']) for a in A], a0=[int(SER[a['s']][0]) for a in A], band=BAND)
# a run that lost a good part of the list (a source that did not answer) must not replace a full one
if LAST and len(IX['s']) < 0.9 * len(LAST['s']) and os.environ.get('ACCEPT_LESS') != '1': log('only', len(IX['s']), 'assets, the last run had', len(LAST['s']), ': not saved'); sys.exit(1)
json.dump(IX, open(os.path.join(OUT, 'index.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
SC = dict(at=IX['at'], **{k: col(k, dp) for k, dp in (('d1', 1), ('m1', 1), ('m6', 0), ('yt', 1), ('y1', 0), ('y3', 1), ('y5', 1), ('y10', 1), ('vo', 0), ('dd', 0), ('md', 0), ('be', 2), ('dy', 1), ('pe', 1), ('mc', 0))}, em=[prof.get(a['s'], (0, 0, 0, 0))[3] or None for a in A]); json.dump(SC, open(os.path.join(OUT, 'screen.json'), 'w'), separators=(',', ':'))
log('index', os.path.getsize(os.path.join(OUT, 'index.json')) // 1024, 'KB, screener', os.path.getsize(os.path.join(OUT, 'screen.json')) // 1024, 'KB')
# ------------------------------------------------------------------ the companies' own figures
try:
    st = big('US/stock_statement.parquet'); log('statement', db.execute(f"SELECT finance_type, period_type, count(*), count(DISTINCT symbol) FROM '{st}' GROUP BY 1, 2 ORDER BY 3 DESC").fetchall()); log('items', [r[0] for r in db.execute(f"SELECT item_name, count(DISTINCT symbol) n FROM '{st}' GROUP BY 1 ORDER BY n DESC LIMIT 90").fetchall()]); log('sample', db.execute(f"SELECT * FROM '{st}' WHERE symbol = 'AAPL' AND item_name IN ('total_revenue', 'net_income_common_stockholders') ORDER BY report_date DESC LIMIT 12").fetchall())
    WANT = dict(total_revenue='r', gross_profit='g', operating_income='o', net_income_common_stockholders='n', net_income='n2', diluted_eps='e', free_cash_flow='f', total_debt='d', cash_cash_equivalents_and_short_term_investments='c', cash_and_cash_equivalents='c2', stockholders_equity='q', common_stock_equity='q2')
    F = {}; keep = {a['s'] for a in A if a['k'] == 's'}
    for s, d, it, v, per in db.execute(f"SELECT symbol, report_date, item_name, item_value::DOUBLE, period_type FROM '{st}' WHERE item_name IN ({','.join(repr(x) for x in WANT)}) AND item_value IS NOT NULL AND report_date >= '{Y0 - 7}'").fetchall():
        if s in keep and re.match(r'\d{4}-\d\d', str(d)): F.setdefault(s, {}).setdefault('a' if per.startswith('ann') else 'q', {}).setdefault(str(d)[:7], {})[WANT[it]] = v
    G, nc = {}, 0
    for s, J in F.items():
        o = {}
        for per, m in (('a', 5), ('q', 9)):
            ds = sorted(d for d, x in J.get(per, {}).items() if 'r' in x or 'n' in x or 'n2' in x)[-m:]
            if len(ds) < 2: continue
            q = dict(t=ds)
            for k, alt in (('r', 0), ('g', 0), ('o', 0), ('n', 'n2'), ('e', 0), ('f', 0), ('d', 0), ('c', 'c2'), ('q', 'q2')):
                v = [J[per][d].get(k, J[per][d].get(alt)) for d in ds]
                if any(x is not None for x in v): q[k] = [None if x is None else round(x, 2) if k == 'e' else round(x / 1e6, 1 if abs(x) < 1e8 else 0) for x in v]
            o[per] = q
        if o: G.setdefault(shard(s), {})[s] = o; nc += 1
    for k, o in G.items(): json.dump(o, open(os.path.join(OUT, 'f', f'{k}.json'), 'w'), separators=(',', ':'))
    log('companies with their own figures', nc, f"{size('f'):.1f} MB")
except Exception as e: log('statements', type(e).__name__, e)
# ------------------------------------------------------------------ is it right? a few against Yahoo's own adjusted prices
for s in ('AAPL', 'T', 'KO', 'NVDA', 'TSLA', 'GE', 'SPY', 'BRK-B', 'XOM', 'F', 'QQQ', 'VTI', '0700.HK', '0005.HK'):
    if s not in SER: log('check', s, 'missing'); continue
    q = chart((s, 'w', ''))[1]
    if not q: continue
    a, r = SER[s]; b, t = q['z'][0], q['z'][1]; m = min(len(r), len(t), 2520); x, y = r[-m:].astype(int).sum() / 1e4, t[-m:].astype(int).sum() / 1e4; log('check', s, f'ten years: {math.exp(x):.3f} times, Yahoo {math.exp(y):.3f}; from {iso(CAL[a])} and {iso(CAL[b])}')
log('kinds', {k: sum(a['k'] == k for a in A) for k in 'seoifxc'}, 'countries', len(cts)); log('first in the list', [(a['s'], a['n'], a['ct']) for a in A[:25]])
