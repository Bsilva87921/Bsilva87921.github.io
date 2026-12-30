#!/usr/bin/env python3
"""The reading lists and the list of sources, from reads.txt and sources.txt, for kit/reads.json.

Only reads that pipeline/reads/check.py confirmed go in: reads-ok.json holds what the registers say (branch reads-data; take() copies it
here). The register's own spelling, year, volume and pages win over the list's."""
import difflib, html, json, os, re, subprocess, unicodedata
R = os.path.dirname(os.path.abspath(__file__)); norm = lambda s: re.sub(r'[^a-z0-9 ]+', ' ', unicodedata.normalize('NFKD', html.unescape(s or '')).encode('ascii', 'ignore').decode().lower()).split(); like = lambda a, b: difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()


def rows(f):
    for l in open(f, encoding='utf-8'):
        l = l.rstrip('\n')
        if l.strip() and l[0] != '#': yield l


def take(app, folder):
    """bring the result of the last check into the source folder: reads-ok.json (the registers' answers) and wiki-ok.json (word: article)"""
    j = json.loads(subprocess.check_output(['git', 'show', f'origin/reads-data:reads-{app}.json'], cwd=R)); json.dump(dict(at=j['at'], r=j['reads']), open(os.path.join(folder, 'reads-ok.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True); json.dump({k: v[0] for k, v in j['wiki']['ok'].items()}, open(os.path.join(folder, 'wiki-ok.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True); return j


def reads(folder):
    p = os.path.join(folder, 'reads-ok.json'); ok = json.load(open(p, encoding='utf-8')) if os.path.exists(p) else dict(at='', r={}); out, left = [], []
    for l in rows(os.path.join(folder, 'reads.txt')):
        if l[0] == '@': continue
        k, m, lv, t, au, y, wh, i, why = l.split('|'); r = ok['r'].get(t, {}); b = dict(k=k, m=m.split(','), l=int(lv), t=t, by=au, y=int(y), w=wh, s=why)
        if not r.get('ok'): left.append((t, 'not confirmed' if r else 'not checked')); continue
        if k == 'paper':
            if like(t, r['title']) < 0.62: left.append((t, 'the register says: ' + r['title'])); continue
            b.update(doi=i, y=r['y'] or int(y), v=r.get('v') or '', i=r.get('i') or '', p=r.get('p') or ''); b.pop('i') if not b['i'] else None
            if r.get('oa') and 'doi.org' not in r['oa']: b['oa'] = r['oa']
        elif k == 'book': b['key'] = r['key']
        else: b['u'] = i
        if 'i' in b: b['n'] = b.pop('i')
        out.append(b)
    return ok['at'], out, left


def sources(folder, lessons, clips):
    S, g = {}, None
    for l in rows(os.path.join(folder, 'sources.txt')):
        if l[0] == '@' and l[1] == ' ': g, note = l[2:].split('|'); S[g] = [note, []]
        elif l == '=lessons': S[g][1] += [[n, '', f'{c} ' + ('lesson' if c == 1 else 'lessons') if c else '', ''] for n, c in lessons]
        elif l == '=clips': S[g][1] += [[n, '', w, ''] for n, w in clips]
        else: S[g][1].append(l.split('|'))
    return S


def build(folder, lessons=(), clips=()):
    at, b, left = reads(folder); return json.dumps(dict(at=at, b=b, src=sources(folder, lessons, clips)), ensure_ascii=False, separators=(',', ':')), left
