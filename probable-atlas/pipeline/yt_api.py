"""YouTube's own Data API, for the sites' video lists. It is used when the repository has a key for it (the secret YOUTUBE_API_KEY: free,
10,000 units a day) and says exactly what the player will do before a clip is ever shown: whether its maker lets it play on other sites,
whether it plays in the United States, and whether it asks for a sign-in because of its age limit. One question covers fifty clips and costs
one unit. It also reads a channel's last fifty uploads instead of the fifteen in its public feed.
Without a key everything works as before: oEmbed answers the first of those questions, one clip at a time, and the player on the page passes
over whatever still refuses. The key is never written to a log or to a page."""
import json, os, re, urllib.error, urllib.parse, urllib.request
KEY = os.environ.get('YOUTUBE_API_KEY', '').strip()
HOME = 'US'          # the country that a clip must play in
spent, off = 0, ''   # units used, and why the key stopped working


def ask(what, **q):
    global spent, off
    if not KEY or off: return None
    spent += 1; u = f'https://www.googleapis.com/youtube/v3/{what}?' + urllib.parse.urlencode(dict(q, key=KEY))
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'ProbableAtlas/1.0', 'Referer': 'https://bsilva87921.github.io/'}), timeout=30) as r: return json.loads(r.read().decode('utf-8'))
    except urllib.error.HTTPError as e:
        try: why = json.loads(e.read().decode('utf-8'))['error']['errors'][0].get('reason', '')
        except Exception: why = ''
        if e.code in (400, 401, 403) and why != 'playlistNotFound': off = f'{e.code} {why}'.strip()   # a wrong key or a used-up day: the public feeds do the work again
        return None
    except Exception: return None


def verdict(v):
    """200 plays here, 401 its maker or its privacy setting says no, 451 not in this country, 418 needs a sign-in for its age limit, 409 live or not started"""
    st, cd, sn = v.get('status', {}), v.get('contentDetails', {}), v.get('snippet', {}); rr = cd.get('regionRestriction') or {}
    if not st.get('embeddable', True) or st.get('privacyStatus', 'public') != 'public' or st.get('uploadStatus', 'processed') != 'processed': return 401
    if ('allowed' in rr and HOME not in rr['allowed']) or HOME in rr.get('blocked', []): return 451
    if (cd.get('contentRating') or {}).get('ytRating') == 'ytAgeRestricted': return 418
    if sn.get('liveBroadcastContent', 'none') != 'none': return 409
    return 200


def secs(t):
    m = re.match(r'P(?:(\d+)D)?T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$', t or ''); return sum(int(x or 0) * k for x, k in zip(m.groups(), (86400, 3600, 60, 1))) if m else 0


def check(ids):
    """{id: (verdict, seconds)} for as many clips as the key allows; a clip that YouTube does not know any more is 404"""
    out = {}; ids = list(dict.fromkeys(ids))
    for i in range(0, len(ids), 50):
        part = ids[i:i + 50]; j = ask('videos', part='status,contentDetails,snippet', id=','.join(part), maxResults=50, fields='items(id,status(embeddable,privacyStatus,uploadStatus),contentDetails(duration,regionRestriction,contentRating/ytRating),snippet/liveBroadcastContent)')
        if j is None: break
        got = {v['id']: v for v in j.get('items', [])}
        for k in part: out[k] = (verdict(got[k]), secs(got[k].get('contentDetails', {}).get('duration'))) if k in got else (404, 0)
    return out


def uploads(channel, kind):
    """the last fifty of a channel: kind UULF for ordinary videos, UUSH for shorts"""
    j = ask('playlistItems', part='snippet,contentDetails', playlistId=kind + channel[2:], maxResults=50, fields='items(snippet(title),contentDetails(videoId,videoPublishedAt))')
    return None if j is None else [dict(i=x['contentDetails']['videoId'], t=re.sub(r'\s+', ' ', x['snippet'].get('title', '')).strip(), d=x['contentDetails'].get('videoPublishedAt', '')[:16] + 'Z', s=int(kind == 'UUSH')) for x in j.get('items', []) if x['contentDetails'].get('videoPublishedAt')]
