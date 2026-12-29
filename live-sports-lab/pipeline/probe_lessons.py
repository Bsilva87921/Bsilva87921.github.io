"""Names and makers of the lesson videos under consideration, asked from oEmbed, plus the first fifteen entries of a few playlists."""
import json, re, sys, time
sys.path.insert(0, 'live-sports-lab/pipeline'); sys.argv = ['x', '/dev/null']
import probe_channels as P
IDS = open('live-sports-lab/pipeline/lessons-try.txt', encoding='utf-8').read().split()
for i in IDS:
    if i[0] == '=':
        s, n, c, E = P.feed('user=' + i[1:]); c = c if c.startswith('UC') or not c else 'UC' + c; print(f'== {i} {n} {c} {s} {len(E)}', flush=True)
        if c and E:
            _, _, _, F = P.feed('playlist_id=UULP' + c[2:])
            for v, t_, d in F: print(f'   * {v} | {d} | {n} | {t_[:120]}', flush=True)
        continue
    if i.startswith(('PL', 'UU')):
        s, n, c, E = P.feed('playlist_id=' + i); print(f'== {i} {n} {s} {len(E)}', flush=True)
        s, t = P.get('https://www.youtube.com/feeds/videos.xml?playlist_id=' + i)
        ch = re.findall(r'<entry>.*?<yt:videoId>(.*?)</yt:videoId>.*?<yt:channelId>(.*?)</yt:channelId>', t, re.S)
        for (v, t_, d), (_, cc) in zip(E, ch): print(f'   * {v} | {d} | {cc} | {t_[:120]}', flush=True)
        continue
    s, t = P.get(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json')
    try: j = json.loads(t)
    except Exception: j = {}
    print(f"lesson {i} | {s} | {j.get('author_name')} | {j.get('author_url', '').split('/')[-1]} | {j.get('width')}x{j.get('height')} | {j.get('title')}", flush=True)
