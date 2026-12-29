"""Asks YouTube's public channel feeds which channel a name or id belongs to, how fresh it is and whether its clips may play on other sites."""
import html, json, re, sys, time, urllib.error, urllib.request
UA = {'User-Agent': 'Mozilla/5.0 (compatible; ProbableSportsLab/1.0; +https://bsilva87921.github.io/live-sports-lab/)', 'Accept-Language': 'en-US,en;q=0.9'}
def get(u):
    for i in range(3):
        time.sleep(.25)
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=20) as r: return r.status, r.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404): return e.code, ''
        except Exception: pass
        time.sleep(2 * (i + 1))
    return 0, ''
def feed(q):
    s, t = get('https://www.youtube.com/feeds/videos.xml?' + q)
    if s != 200: return s, '', '', []
    g = lambda p, x=t: html.unescape((re.search(p, x, re.S) or [None, ''])[1])
    E = [(g(r'<yt:videoId>(.*?)<', e), g(r'<title>(.*?)</title>', e), g(r'<published>(.*?)<', e)[:10], '/shorts/' in g(r'<link rel="alternate" href="(.*?)"', e)) for e in re.findall(r'<entry>(.*?)</entry>', t, re.S)]
    return s, g(r'<author>\s*<name>(.*?)</name>'), g(r'<yt:channelId>(.*?)</yt:channelId>'), E
for l in open(sys.argv[1], encoding='utf-8').read().split('\n'):
    l = l.strip()
    if not l or l[0] == '#': continue
    s, n, c, E = feed(('channel_id=' if l.startswith('UC') else 'user=') + l)
    if s != 200 or not E: print(f'-- {l}: {s}, {len(E)} entries', flush=True); continue
    ok = []
    for i, *_ in E[:4]:
        q, t = get(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json'); ok.append(q)
    c = c if c.startswith('UC') else 'UC' + c
    print(f"{l} = {n} | {c} | newest {E[0][2]} | embed {ok} | shorts {sum(e[3] for e in E)} | " + ' ; '.join(e[1][:70] for e in E[:3]), flush=True)
