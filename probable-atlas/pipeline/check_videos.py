#!/usr/bin/env python3
"""Asks YouTube, from the build machine, which channels publish a public feed and which videos may be played inside another site.
Uses only the two open doors YouTube offers for this: channel and playlist feeds, and oEmbed. Prints; saves nothing.
  check_videos.py channels <file>     lines: name | channel_id, user:<name> or list:<playlist id>
  check_videos.py ids <file>          lines: video id | anything
  check_videos.py entries <file>      as for channels, but prints every video in the feed; a leading * asks for the most watched"""
import json, re, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
UA = {'User-Agent': 'Mozilla/5.0 (compatible; ProbableAtlas/1.0; +https://bsilva87921.github.io/probable-atlas/)', 'Accept-Language': 'en-US,en;q=0.9'}


def get(u, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=20) as r: return r.status, r.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404) or i == tries - 1: return e.code, ''
            time.sleep(6 * (i + 1))   # 503: asked too fast
        except Exception as e:
            if i == tries - 1: return 0, str(e)[:80]
        time.sleep(1.5)


def feed_url(q): return 'https://www.youtube.com/feeds/videos.xml?' + ('user=' + q[5:] if q.startswith('user:') else 'playlist_id=' + q[5:] if q.startswith('list:') else 'channel_id=' + q)


def feed(q):
    s, t = get(feed_url(q)); out = []
    for e in re.findall(r'<entry>(.*?)</entry>', t, re.S):
        g = lambda p: (re.search(p, e, re.S) or [None, ''])[1]
        out.append(dict(id=g(r'<yt:videoId>(.*?)<'), t=g(r'<title>(.*?)</title>'), d=g(r'<published>(.*?)<')[:16], u=g(r'<link rel="alternate" href="(.*?)"'), v=g(r'views="(\d+)"')))
    head = t.split('<entry>')[0]; return s, (re.search(r'<yt:channelId>(.*?)<', head) or [None, ''])[1], (re.search(r'<title>(.*?)</title>', head) or [None, ''])[1], out


def oembed(i):
    s, t = get(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json')
    if s != 200: return s, {}
    try: return s, json.loads(t)
    except ValueError: return 0, {}


if __name__ == '__main__':
    mode, path = sys.argv[1:3]; L = [l.strip() for l in open(path, encoding='utf-8') if l.strip() and not l.startswith('#')]
    if mode == 'channels':
        def one(l):
            n, q = [x.strip() for x in l.split('|')[:2]]; s, cid, name, E = feed(q); sh = sum('/shorts/' in e['u'] for e in E)
            c = (cid if cid.startswith('UC') else 'UC' + cid) if cid else ''; a = ['', '']; time.sleep(.8)
            return f"{'OK ' if E else 'NO '} {n} | {q} | {s} | {c} | {name} | {len(E)} videos, {sh} shorts | long list {a[0]}, shorts list {a[1]} | newest {E[0]['d'] if E else ''} | {(E[0]['t'] if E else '')[:70]}"
        with ThreadPoolExecutor(2) as ex:
            for r in ex.map(one, L): print(r, flush=True)
    elif mode == 'entries':
        for l in L:
            n, q = [x.strip() for x in l.split('|')[:2]]; top = q.startswith('*'); q = q.lstrip('*')
            if top and q.startswith('user:'): q = feed(q)[1]; q = q if q.startswith('UC') else 'UC' + q; time.sleep(1)
            s, cid, name, E = feed('list:UULP' + q[2:] if top else q); print(f'## {n} | {q} | {s} | {len(E)}', flush=True)
            for e in E: print(f"{e['id']} | {e['t'][:84]} | {e['d'][:4]}", flush=True)
            time.sleep(1.2)
    else:
        def one(l):
            i = l.split('|')[0].strip(); s, j = oembed(i); return f"{s} | {i} | {j.get('title', '')} | {j.get('author_name', '')} | {j.get('width', '')}x{j.get('height', '')} | {'|'.join(l.split('|')[1:]).strip()[:60]}"
        with ThreadPoolExecutor(6) as ex:
            for r in ex.map(one, L): print(r, flush=True)
