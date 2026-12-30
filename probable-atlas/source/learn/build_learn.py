#!/usr/bin/env python3
"""The Learn data for Probable Atlas, from the text files beside this script.

  terms/*.txt     the glossary: Name|other names (*search only)|definition|why it matters|related terms
  lessons.txt     the lesson library: [+]YouTube id|modules|title|channel|terms it teaches   (+ marks a course lesson)
  metrics.txt     what each measure in the data hub means: pattern ~ terms ~ how to read it
  durations.json  lesson lengths in seconds, where known

build() checks all of it and returns two files for the page: glossary.json and lessons.json. Run alone it prints a report; with
a hub.json as argument it also lists the measures that no rule covers."""
import collections, glob, json, os, re, sys
R = os.path.dirname(os.path.abspath(__file__)); MODS = 'econ fin comm wx ag hunger wealth tech conflict pol health pulse'.split()
CH = dict(CC='CrashCourse', KA='Khan Academy', TE='TED-Ed', TT='TED', TX='TEDx Talks', KG='Kurzgesagt', BB='3Blue1Brown', SQ='StatQuest', MR='Marginal Revolution University', SF='St. Louis Fed', FR='Federal Reserve', BE='Bank of England', EC='European Central Bank', IM='IMF', WB='World Bank Group', WT='World Trade Organization',
          NG='NASA Goddard', NC='NASA Climate Change', NO='NOAA', SJ='NOAA SciJinks', MO='Met Office', GE='National Geographic', RS='The Royal Society', NI='National Cancer Institute', FD='FDA', NH='NIH', WH='World Health Organization', IA='IAEA', IC='Red Cross (ICRC)', ID='International IDEA', GA='GAO', CE='US Census Bureau', CS='CSIS',
          CF2='Council on Foreign Relations', CF='Canadian Foodgrains Bank', CP='The Canadian Press', CB='Carbon Brief', FA='FAO', WF='World Food Programme', WS='The Wall Street Journal', CN='CNBC International', BT='Bloomberg Television', CI='CNA Insider', AJ='Al Jazeera English', BC='BBC', GM='Gapminder Foundation', TG='THINK Global School',
          BR='Branch Education', FL='FRONTLINE PBS', VE='Veritasium', BS='Be Smart', RM='RMIT University', PI='Peterson Institute', SE='Student Energy', EE='Energy and Environmental Research Center', EF='Evan Fraser', DA='Principles by Ray Dalio', MW='MoneyWeek', GL='Geography Lessons', TS='Thomas Schwenke')
# everyday words: in the glossary and in search, but never marked in running text
PLAIN = set('''stock stocks share shares demand supply capital investment services average range mode sample return returns trial risk trend weather war income primary weights grade attention token tokens parameter parameters training
 citation asset assets liability wealth forecast forecasts benchmark climate drone drones virus bacteria cancer vaccine vaccines measles malaria senate congress house gold copper steel coal rubber timber wildfire flood floods storm tornado drought hurricane pest grain earnings coupon option options
 swap sector default maturity portfolio hedge factor beta alpha value growth momentum quality rotation bubble correction expansion depression exports imports shortage trade-off capital gain siege resilience asset runoff veto federalism constitution coalition poll polls primary corruption democracy patent
 battery satellite satellites encryption inference transformer distribution mean median variance residual probability simulation scenario uncertainty calibration calorie calories stockpile barrel hectare watt humidity precipitation glacier emissions fertilizer irrigation livestock refugee refugees displacement
 sanctions deterrence genocide insurgency terrorism ceasefire peacekeeping obesity diabetes hypertension overdose epidemic pandemic endemic polio placebo influenza inflation manufacturing infrastructure tariff tariffs dividend revision outlier interpolation freight contagion cascade equity interest'''.split())
# words that are marked only in the module they belong to, because elsewhere they usually mean something else
OWN = {'yield': 'ag', 'yields': 'ag', 'regime': 'fin', 'runoff': 'pol', 'poll': 'pol', 'polls': 'pol', 'the house': 'pol', 'the senate': 'pol', 'senate': 'pol', 'ipc': 'hunger', 'alpha': 'fin', 'beta': 'fin', 'default': 'fin', 'factor': 'fin', 'factors': 'fin', 'concentration': 'comm', 'parameter': 'tech', 'parameters': 'tech', 'token': 'tech', 'tokens': 'tech',
       'transformer': 'tech', 'inference': 'tech', 'training': 'tech', 'attention': 'tech', 'maturity': 'fin', 'coupon': 'fin', 'hedge': 'fin', 'leverage': 'fin', 'momentum': 'fin', 'drawdown': 'fin', 'correction': 'fin', 'primary': 'pol', 'veto': 'pol', 'incumbent': 'pol', 'displacement': 'conflict', 'deterrence': 'conflict', 'dividend': 'fin', 'dividends': 'fin',
       'pest': 'ag', 'hectare': 'ag', 'hectares': 'ag', 'bushel': 'ag', 'irrigation': 'ag', 'livestock': 'ag', 'fertilizer': 'ag', 'prevalence': 'health', 'incidence': 'health', 'endemic': 'health', 'pandemic': 'health', 'epidemic': 'health', 'stunting': 'hunger', 'wasting': 'hunger', 'famine': 'hunger', 'glacier': 'wx', 'glaciers': 'wx', 'albedo': 'wx', 'drought': 'wx',
       'battery': 'tech', 'satellite': 'tech', 'patent': 'tech', 'patents': 'tech', 'inequality': 'wealth', 'coalition': 'pol', 'populism': 'pol', 'corruption': 'pol', 'democracy': 'pol', 'polarization': 'pol', 'tariff': 'econ', 'tariffs': 'econ', 'inflation': 'econ', 'recession': 'econ', 'manufacturing': 'econ', 'freight': 'pulse', 'contagion': 'pulse', 'volatility': 'fin',
       'refinery': 'comm', 'stockpile': 'comm', 'barrel': 'comm', 'gigawatt': 'tech', 'variance': 'all', 'median': 'all', 'backtest': 'all'}


def rows(f):
    for n, l in enumerate(open(os.path.join(R, f), encoding='utf-8').read().split('\n'), 1):
        if l.strip(): yield n, l.rstrip()


def terms():
    T, err, mod, grp = [], [], '', ''
    for f in sorted(glob.glob(os.path.join(R, 'terms', '*.txt'))):
        for n, l in rows(f):
            at = f'{os.path.basename(f)}:{n}'
            if l[0] == '@': mod = l[1:].strip(); continue
            if l[0] == '#': grp = l[1:].strip(); continue
            q = l.split('|')
            if len(q) != 5: err.append(f'{at} has {len(q)} parts'); continue
            name, ali, d, why, rel = [x.strip() for x in q]
            if re.search('[·→←—]', d + why): err.append(f'{at} uses a sign the site avoids')
            if not d.endswith(('.', '!', '?', '"')): err.append(f'{at} {name}: definition does not end a sentence')
            if mod not in MODS + ['all']: err.append(f'{at} unknown module {mod}')
            T.append(dict(n=name, m=mod, g=grp, a=[x.strip() for x in ali.split(',') if x.strip()], d=d, w=why, r=[x.strip() for x in rel.split(';') if x.strip()]))
    by = {t['n']: i for i, t in enumerate(T)}
    if len(by) != len(T): err.append('twice: ' + ', '.join(k for k, v in collections.Counter(t['n'] for t in T).items() if v > 1))
    for t in T:
        for r in t['r']:
            if r not in by: err.append(f"{t['n']}: related term {r} does not exist")
    return T, by, err


def lessons(by):
    L, err, seen = [], [], set(); D = {}
    try: D = json.load(open(os.path.join(R, 'durations.json')))
    except OSError: pass
    for n, l in rows('lessons.txt'):
        if l[0] in '@#': continue
        core = l[0] == '+'; q = l.lstrip('+').split('|')
        if len(q) != 5: err.append(f'lessons.txt:{n} has {len(q)} parts'); continue
        i, m, t, c, tt = q; m = m.replace(',', ' ').split(); tt = [x.strip() for x in tt.split(';') if x.strip()]
        if i in seen: err.append(f'lesson twice: {i}'); continue
        seen.add(i)
        if c not in CH: err.append(f'lessons.txt:{n} unknown channel {c}')
        for x in m:
            if x not in MODS + ['all', 'hub']: err.append(f'lessons.txt:{n} unknown module {x}')
        for x in tt:
            if x not in by: err.append(f'lessons.txt:{n} unknown term {x}')
        L.append([i, ' '.join(m), t, c, [by[x] for x in tt if x in by], int(core), D.get(i, 0)])
    return L, err


def metrics(by):
    out, best, err, mod = [], {}, [], '*'
    for n, l in rows('metrics.txt'):
        if l[0] == '#': continue
        if l[0] == '@': mod = l[1:].strip(); continue
        if l[0] == '!':   # the best live figure for a word
            a, b = l[1:].split(' ~ ')
            for x in a.split(';'):
                x = x.strip()
                if x not in by: err.append(f'metrics.txt:{n} unknown term {x}'); continue
                best[by[x]] = [[y.strip().split(': ', 1)[0], y.strip().split(': ', 1)[1]] for y in b.split(';')]
            continue
        q = [x.strip() for x in l.split(' ~ ')]
        if len(q) != 3: err.append(f'metrics.txt:{n} has {len(q)} parts'); continue
        try: re.compile(q[0])
        except re.error as e: err.append(f'metrics.txt:{n} {e}')
        tt = [x.strip() for x in q[1].split(';')]
        for x in tt:
            if x not in by: err.append(f'metrics.txt:{n} unknown term {x}')
        if re.search('[·→←—]', q[2]) or not q[2].endswith('.'): err.append(f'metrics.txt:{n} check the sentence')
        out.append([mod, q[0], [by[x] for x in tt if x in by], q[2]])
    return out, best, err


def marks(T):
    """what to look for in running text: [text, term, own module or 0, exact case 0/1]"""
    out, used = [], {}
    for i, t in enumerate(T):
        base = re.sub(r'\s*\(.*?\)', '', t['n']); abbr = re.findall(r'\(([A-Z][A-Za-z]{1,5})\)', t['n'])
        for w in [base] + [a for a in t['a'] if not a.startswith('*')] + abbr:
            lo = w.lower(); acr = bool(re.fullmatch(r'[A-Z][A-Z0-9&-]{1,6}s?', w)) or bool(re.search(r'[a-z][A-Z]|^[A-Z]{2}|\d', w)); own = OWN.get(lo, 0)
            if lo in PLAIN and not own: continue
            if len(lo) < 3 and not acr: continue
            if (lo, own) in used: continue
            used[(lo, own)] = i; out.append([w if acr else lo, i, own, int(acr)])
    return out


def build(strict=True):
    T, by, e1 = terms(); L, e2 = lessons(by); M, best, e3 = metrics(by); err = e1 + e2 + e3
    if err and strict: sys.exit('Learn data:\n  ' + '\n  '.join(err[:40]))
    try: wiki = json.load(open(os.path.join(R, 'wiki-ok.json'), encoding='utf-8'))   # word: the title of its encyclopedia article, from pipeline/reads
    except OSError: wiki = {}
    G = dict(t=[[t['n'], t['m'], t['g'], t['a'], t['d'], t['w'], [by[r] for r in t['r'] if r in by]] + ([wiki[t['n']]] if wiki.get(t['n']) else []) for t in T], k=marks(T), x=M, p=best)
    used = sorted({l[3] for l in L})
    dump = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
    return dump(G), dump(dict(ch={c: CH[c] for c in used}, l=L)), err


if __name__ == '__main__':
    g, l, err = build(False); G = json.loads(g); V = json.loads(l); print(*err, sep='\n'); print(f"{len(G['t'])} terms, {len(G['k'])} marks, {len(G['x'])} measure rules, {len(V['l'])} lessons; glossary {len(g) // 1024} KB, lessons {len(l) // 1024} KB")
    if len(sys.argv) > 1:
        h = json.load(open(sys.argv[1])); X = [(m, re.compile(rx), t, s) for m, rx, t, s in G['x']]; miss, hit = [], collections.Counter()
        for e in h['s'] + h['c']:
            k = next((i for i, (m, rx, t, s) in enumerate(X) if m in (e['m'], '*') and rx.search(e['n'])), None)
            if k is None or X[k][0] == '*': miss.append(e['m'] + ': ' + e['n'])
            else: hit[k] += 1
        print(f"{sum(hit.values())} of {len(h['s'] + h['c'])} measures have their own explanation; general one only:", miss)
        N = {(e['m'], e['n']) for e in h['s'] + h['c']}; print('best figures that do not exist:', [y for v in G['p'].values() for y in v if tuple(y) not in N])
        print('rules never used:', [X[i][0] + ' ' + X[i][1].pattern for i in range(len(X)) if i not in hit and X[i][0] != '*'])
