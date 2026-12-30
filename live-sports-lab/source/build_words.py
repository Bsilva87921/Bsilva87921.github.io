"""The words of the Sports Lab, built with the Atlas's own checkers: the glossary (words/terms), the lessons (words/lessons.txt), what each
measure in the data hub means (words/metrics.txt), what the narrator says about it (words/tell.txt), the plain words of each page (words/plain) and what the columns of the tables mean
(words/cols.txt)."""
import json, os, re, sys, hashlib
HERE = os.path.dirname(os.path.abspath(__file__)); W = os.path.join(HERE, 'words'); LEARN = os.path.join(HERE, '..', '..', 'probable-atlas', 'source', 'learn'); sys.path.insert(0, LEARN)
sys.path.insert(0, os.path.join(LEARN, '..'))
import build_learn as L, build_plain as P, build_tell as TL
SPORTS = 'football basketball baseball hockey soccer tennis golf ufc'.split(); PAGES = ['lab', 'learn', 'hub']


def cols(err):
    """@ sport or *, then: LABEL ~ what it means. A label that means different things in different sports is written under each."""
    out, at = {}, '*'
    f = os.path.join(W, 'cols.txt')
    if not os.path.exists(f): return out
    for n, l in enumerate(open(f, encoding='utf-8').read().split('\n'), 1):
        l = l.strip()
        if not l or l[0] == '#': continue
        if l[0] == '@': at = l[1:].strip(); continue
        a, _, b = l.partition(' ~ ')
        if not b or not re.search(r'[.!?]$', b): err.append(f'cols.txt:{n} needs a sentence')
        if re.search('[·→←—]', b): err.append(f'cols.txt:{n} uses a sign the site avoids')
        for sp in at.split():
            for x in a.split(' | '): out.setdefault(sp, {})[x.strip()] = b.strip()
    return out


def adapt(k, text):
    """Learn and the data hub are the Atlas's own pages; only their words about countries and subjects change."""
    if k == 'learn': return text
    return text


def build():
    err = []; L.R, L.MODS = W, SPORTS; L.CH = json.load(open(os.path.join(W, 'channels.json'), encoding='utf-8')) if os.path.exists(os.path.join(W, 'channels.json')) else {}
    L.PLAIN = set(open(os.path.join(W, 'unmarked.txt'), encoding='utf-8').read().split('\n')) if os.path.exists(os.path.join(W, 'unmarked.txt')) else set(); L.OWN = {}
    if os.path.exists(os.path.join(W, 'own.txt')):
        for l in open(os.path.join(W, 'own.txt'), encoding='utf-8'):
            if ':' in l: s, _, r = l.partition(':'); L.OWN.update({w.strip(): s.strip() for w in r.split(',') if w.strip()})
    for f in ('lessons.txt', 'metrics.txt'):
        if not os.path.exists(os.path.join(W, f)): open(os.path.join(W, f), 'w').close()
    gloss, less, _ = L.build(); terms = {t['n'] for t in L.terms()[0]}; P.R, P.KEYS = os.path.join(W, 'plain'), PAGES; plain, _ = P.build(terms); C = cols(err)
    tell = TL.build(os.path.join(W, 'tell.txt'), True)
    import build_reads as RD, build_suite as BS; reads, left = RD.build(W, lessons=BS.channels(less), clips=BS.clips(os.path.join(HERE, '..', 'pipeline', 'videos.py')))
    if left: print(len(left), 'reads left out:', [x for x in left if x[1] != 'not checked'][:12])
    if err: sys.exit('Columns:\n  ' + '\n  '.join(err[:40]))
    book = {k: {'q': p['s']['q'], 'what': p['s'].get('what', ''), 'tab': p['s']['tab']} for k, p in plain.items()}
    return dict(files={'glossary.json': gloss, 'lessons.json': less, 'tell.json': tell, 'reads.json': reads}, vers=dict(learn=hashlib.sha1((gloss + less + tell).encode()).hexdigest()[:8], reads=hashlib.sha1(reads.encode()).hexdigest()[:8]), plain=plain, book=book, cols=C, adapt=adapt, terms=terms)


if __name__ == '__main__':
    r = build(); g = json.loads(r['files']['glossary.json']); print(len(g['t']), 'terms,', len(json.loads(r['files']['lessons.json'])['l']), 'lessons,', sum(len(v) for v in r['cols'].values()), 'columns,', {k: len(p['h']) for k, p in r['plain'].items()}, 'headings')
