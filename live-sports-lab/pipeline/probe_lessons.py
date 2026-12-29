"""Names and makers of the lesson videos under consideration, asked from oEmbed, plus the first fifteen entries of a few playlists."""
import json, re, sys, time
sys.path.insert(0, 'live-sports-lab/pipeline'); sys.argv = ['x', '/dev/null']
import probe_channels as P
IDS = open('live-sports-lab/pipeline/lessons-try.txt', encoding='utf-8').read().split()
for i in IDS:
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
# which game clips may play inside other sites
PICK = {'UCDVYQ4Zhbm3S2dlz7P1GBDg': '', 'UCja8sZ2T4ylIqjggA1Zuukg': 'NFL|Week', 'UCqZQlzSHbVJrwrn5XvzrzcA': 'NFL|Week', 'UCwNqHDsnBCKT-olwJwIFyfg': 'NFL|Week|Brady', 'UCiWLfSweyRNmLpgEHekhoAg': 'NFL|Week', 'UCTU_wC79Dgi9rh4e9-baTqA': 'NFL|Chiefs|Niners', 'UC9-OpMMVoNP5o10_Iyq7Ndw': 'NFL|Micah|Cowboys|Packers', 'UCDRmGMSgrtZkOsh_NQl4_xw': 'NFL|punt|Patriots|Davante',
        'UCzRWWsFjqHk1an4OnVPsl9g': 'Highlights', 'UC4LeRw7pIZ_kseS4Krn_DQA': '', 'UC60q_WUDde_NK-ze3frvtiA': '', 'UC6c1z7bA__85CIWZ_jpCK-Q': '', 'UCET00YnetHT7tOpu12v8jxg': 'Highlights|Champions', 'UC4i_9WvfPRTuRWEaWyfKuFw': '', 'UCG5qGWdu8nIRZqJ_GgDwQ-w': '', 'UCTv-XvfzLX3i4IGWAm4sbmA': '', 'UCBJeMCIeLQos7wacox4hmLQ': '', 'UC6UL29enLNe4mqwTfAyeNuw': '', 'UCQsH5XtIc9hONE1BQjucM0g': '', 'UCSZbXT5TLLW_i-5W8FZpFsg': '', 'UCyGa1YEx9ST66rYrJTGIKOw': '', 'UCpcTrCXblq78GZrTUTLWeBw': '', 'UCooTLkxcpnTNx6vfOovfBFA': '',
        'UCWJ2lWNubArHWmf3FIHbfcQ': '', 'UCO9a_ryN_l7DIDS-VIt-zmw': '', 'UCqFMzb-4AUf6WAIbl132QKA': '', 'UCoLrcjPV5PbUrUyXq5mjc_A': '', 'UCvgfXK4nTYKudb0rFR6noLA': '', 'UCO4AcsPKEkIqDmbeiZLfd1A': '', 'UCKwGZZMrhNYKzucCtTPY2Nw': '', 'UCbcxFkd6B9xUU54InHv4Tig': '', 'UCaBIVVpHjq6j3tSyxwTE-8Q': ''}
T = []
for c, rx in PICK.items():
    _, n, _, E = P.feed('channel_id=' + c); _, _, _, F = P.feed('playlist_id=UULF' + c[2:]); L = [e for e in F + E if not rx or re.search(rx, e[1])]
    for e in L[:3]: T.append((n, e[0], e[1]))
json.dump(T, open('/tmp/test.json', 'w')); [print('test', *t, flush=True) for t in T]
