#!/usr/bin/env python3
"""What the narrator says about a number, from tell.txt (Sports Lab: words/tell.txt). One entry for each measure, or for a family of them:

  @ econ fin                   the modules (in the Sports Lab the sports, and "*" for all)
  = ^US federal debt           which measures: a pattern on the name (in the Sports Lab on the id, such as nfl.f50)
  ? How much … ?               the question that opens the film
  : words                      what the number counts
  # bars | a = 100 | b = n     the picture he points at, and what goes into it (kit-metric.js, PIC)
  + words                      what the picture shows
  ~ words                      how to read the line: what it means when it climbs or falls
  * words                      why it matters
  $ sentence with {n}          today's figure in plain words. It stands on the screen and is never spoken

" / " starts a new caption. The spoken lines hold no figure that changes with the data, so each is recorded once. "@ ." holds the lines that
every film shares: "name = words"."""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); BAD = re.compile('[·→←—;]'); KIND = {'some': (4, 4), 'bars': (1, 3), 'grow': (2, 3), 'gap': (2, 2), 'dial': (2, 4), 'dots': (3, 4), 'tank': (1, 1), 'thermo': (1, 5), 'steps': (2, 2), 'days': (1, 1), 'swap': (2, 2)}
KEY = {'?': 'q', ':': 'hook', '#': 'pic', '+': 'look', '~': 'read', '*': 'why', '$': 'now'}
SHARED = 'now row top high5 high mid low low5 bottom up down flat up10 down10 flat10 ups downs flats line where next unsure since'.split()


def spoken(t, at, err):
    for cap in t.split(' / '):
        if len(cap) > 150: err.append(f'{at} caption of {len(cap)} characters: {cap[:60]}')
        for s in re.split(r'(?<=[.?!]) ', cap):
            if len(s.split()) > 25: err.append(f'{at} sentence of {len(s.split())} words: {s[:60]}')
    if BAD.search(t) or not re.search(r'[.?!]$', t): err.append(f'{at} check the sentence: {t[:70]}')
    if '{' in t: err.append(f'{at} a spoken line cannot hold a figure')


def build(path=os.path.join(HERE, 'tell.txt'), ids=False):
    G, M, mod, e, err = {}, {}, None, None, []
    def close():
        if e is None: return
        for k in ('q', 'hook', 'pic', 'look', 'read', 'why'):
            if not e.get(k): err.append(f"{e['at']} has no {k}")
        [M.setdefault(x, []).append({k: v for k, v in e.items() if k != 'at'}) for x in mod.split()]
    for n, l in enumerate(open(path, encoding='utf-8').read().split('\n'), 1):
        l = l.rstrip(); at = f'{os.path.basename(path)}:{n}'
        if not l.strip() or l.startswith('##'): continue
        c, r = l[0], l[1:].strip()
        if c == '@': close(); e = None; mod = r; continue
        if mod == '.':
            k, _, v = l.partition(' = '); G[k.strip()] = v.strip(); spoken(v.strip(), at, err); continue
        if c == '=':
            close(); e = dict(r=r, at=at)
            try: re.compile(r)
            except re.error as x: err.append(f'{at} {x}')
            continue
        if c not in KEY or e is None: err.append(f'{at} not understood: {l[:50]}'); continue
        if KEY[c] in e: err.append(f'{at} second {KEY[c]}')
        if c == '#':
            p = [x.strip() for x in r.split(' | ')]; lo, hi = KIND.get(p[0], (99, 0))
            if not lo <= len(p) - 1 <= hi: err.append(f'{at} picture {p[0]} with {len(p) - 1} parts')
            e['pic'] = p; continue
        if c in ':+~*': spoken(r, at, err)
        elif BAD.search(r): err.append(f'{at} check the characters')
        e[KEY[c]] = r
    close()
    for k in SHARED:
        if k not in G and k not in (('up', 'down', 'flat', 'up10', 'down10', 'flat10') if ids else ('ups', 'downs', 'flats')): err.append(f'{os.path.basename(path)} has no shared line "{k}"')
    if err: print('\n'.join(err[:60])); sys.exit(f'{len(err)} things to fix in {os.path.basename(path)}')
    o = dict(g=G, m=M)
    if ids: o['id'] = 1
    return json.dumps(o, ensure_ascii=False, separators=(',', ':'))


def lines(path=os.path.join(HERE, 'tell.txt')):
    """every line to record, once"""
    j = json.loads(build(path, 'words' in path)); L = list(j['g'].values()) + [e[k] for m in j['m'].values() for e in m for k in ('hook', 'look', 'read', 'why')]
    return list(dict.fromkeys(x.replace(' / ', ' ') for x in L))


if __name__ == '__main__':
    p = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'tell.txt'); L = lines(p); j = json.loads(build(p, 'words' in p)); print(len({e['r'] for m in j['m'].values() for e in m}), 'entries,', len(L), 'lines,', sum(map(len, L)), 'characters')
