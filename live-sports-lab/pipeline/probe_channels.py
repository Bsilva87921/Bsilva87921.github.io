"""Which YouTube channel belongs to a name (Wikidata says), what its public feeds hold, and whether its clips play inside this site.
One line per name in channels-try.txt: a plain name is looked up in Wikidata, UC... is a channel, =name is an old YouTube user name.
A * in front also prints the channel's most watched long videos, to pick lessons from."""
import html, json, re, sys, time, urllib.error, urllib.parse, urllib.request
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
    E = [(g(r'<yt:videoId>(.*?)<', e), re.sub(r'\s+', ' ', g(r'<title>(.*?)</title>', e)), g(r'<published>(.*?)<', e)[:10]) for e in re.findall(r'<entry>(.*?)</entry>', t, re.S)]
    return s, g(r'<author>\s*<name>(.*?)</name>'), g(r'<yt:channelId>(.*?)</yt:channelId>'), E
def wikidata(name):
    s, t = get('https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&language=en&limit=5&search=' + urllib.parse.quote(name))
    ids = [x['id'] for x in json.loads(t).get('search', [])] if s == 200 else []
    if not ids: return []
    s, t = get('https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims|labels&languages=en&ids=' + '|'.join(ids)); out = []
    for i in ids:
        x = json.loads(t)['entities'].get(i, {}) if s == 200 else {}
        for c in x.get('claims', {}).get('P2397', []):
            v = c.get('mainsnak', {}).get('datavalue', {}).get('value')
            if v: out.append((v, x.get('labels', {}).get('en', {}).get('value', '')))
    return out[:4]
test = []
for l in open(sys.argv[1], encoding='utf-8').read().split('\n'):
    l = l.strip()
    if not l or l[0] == '#': continue
    star = l[0] == '*'; l = l.lstrip('*').strip()
    C = [(l, '')] if l.startswith('UC') and len(l) == 24 else []
    if l[0] == '=':
        s, n, c, E = feed('user=' + l[1:])
        if s == 200 and E: C = [(c if c.startswith('UC') else 'UC' + c, l)]
        else: print(f'-- {l}: {s}, {len(E)}', flush=True); continue
    if not C: C = wikidata(l)
    if not C: print(f'-- {l}: no channel in Wikidata', flush=True); continue
    for c, lab in C:
        s, n, _, E = feed('playlist_id=UULF' + c[2:]); s2, _, _, S = feed('playlist_id=UUSH' + c[2:])
        if not n: s3, n, _, _ = feed('channel_id=' + c)
        print(f"{l} = {n} | {c} | {lab} | long {len(E)} newest {E[0][2] if E else '-'} oldest {E[-1][2] if E else '-'} | shorts {len(S)} newest {S[0][2] if S else '-'} | " + ' ; '.join(e[1][:80] for e in E[:5]) + ' || ' + ' ; '.join(e[1][:50] for e in S[:2]), flush=True)
        if E: test.append((n, E[min(1, len(E) - 1)][0], E[min(1, len(E) - 1)][1]))
        if star:
            s, n, _, P = feed('playlist_id=UULP' + c[2:])
            for i, t, d in P: print(f'   * {i} | {d} | {t[:140]}', flush=True)
if test: json.dump(test, open('/tmp/test.json', 'w'))
