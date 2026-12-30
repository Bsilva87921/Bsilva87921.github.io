#!/usr/bin/env python3
"""Videos for the Probable Sports Lab: the newest highlights, best plays and analysis for each sport, from the leagues' and tours' own
channels and the broadcasters that hold the rights, and a check that every lesson still plays.

Reads only what YouTube offers for the purpose, with the Atlas's own reader (probable-atlas/pipeline/videos.py): each channel's public
feed, and oEmbed, which says whether a video may be played on other sites. The videos stay on YouTube and play in its own player.

Writes OUT_DIR/videos-sports.json:
  {"at", "ch": {key: [name, kind]}, "m": {sport: {"v": [[id, title, channel key, time, sport, league, kind, opens elsewhere], ...], "s": [shorts]}}, "home": {...}, "bad": [lesson ids]}
kind: h a game, match or fight in short; b the best plays; f a whole game; t analysis and stories. No betting tips, no gossip, no live streams."""
import json, os, re, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, '..', '..', 'probable-atlas', 'pipeline')); sys.dont_write_bytecode = True
import videos as V
OUT, PREV, NOW = os.environ.get('OUT_DIR', 'out'), os.environ.get('PREV_DIR', 'prev'), datetime.now(timezone.utc)

# key, name, channel, sport (empty: the title decides), league, days a clip stays, 1 where the maker lets its clips play only on YouTube, 2 where its match clips are for one country
CH = [('nfl', 'NFL', 'UCDVYQ4Zhbm3S2dlz7P1GBDg', 'football', 'nfl', 14, 1), ('espncfb', 'ESPN College Football', 'UCzRWWsFjqHk1an4OnVPsl9g', 'football', 'ncaaf', 21, 0), ('sec', 'SEC', 'UC60q_WUDde_NK-ze3frvtiA', '', '', 45, 0), ('acc', 'ACC Digital Network', 'UC0hy7TcR1gGD8nQBqrF2FaA', '', '', 14, 0), ('btn', 'Big Ten Network', 'UC4LeRw7pIZ_kseS4Krn_DQA', '', '', 21, 0),
      ('nba', 'NBA', 'UCWJ2lWNubArHWmf3FIHbfcQ', 'basketball', 'nba', 14, 0), ('wnba', 'WNBA', 'UCO9a_ryN_l7DIDS-VIt-zmw', 'basketball', 'wnba', 60, 0), ('fiba', 'FIBA', 'UCtInrnU3QbWqFGsdKT1GZtg', 'basketball', 'intl', 30, 0),
      ('mlb', 'MLB', 'UCoLrcjPV5PbUrUyXq5mjc_A', 'baseball', 'mlb', 90, 0), ('mlbn', 'MLB Network', 'UCnfdlSStduhKXE9Qp9-edsA', 'baseball', 'mlb', 60, 0), ('hof', 'Baseball Hall of Fame', 'UCqZkk0G1C5w1E1CTVVzqLFA', 'baseball', 'mlb', 120, 0),
      ('nhl', 'NHL', 'UCqFMzb-4AUf6WAIbl132QKA', 'hockey', 'nhl', 14, 0), ('usah', 'USA Hockey', 'UCat0Y6HKq1G6D84vvN3hAQw', 'hockey', 'intl', 45, 0), ('hcan', 'Hockey Canada', 'UCZEOp9k-6Q6ncW96ntKubHA', 'hockey', 'intl', 45, 0),
      ('epl', 'Premier League', 'UCG5qGWdu8nIRZqJ_GgDwQ-w', 'soccer', 'epl', 30, 0), ('laliga', 'LaLiga', 'UCTv-XvfzLX3i4IGWAm4sbmA', 'soccer', 'laliga', 21, 1), ('seriea', 'Serie A', 'UCBJeMCIeLQos7wacox4hmLQ', 'soccer', 'seriea', 21, 0), ('bund', 'Bundesliga', 'UC6UL29enLNe4mqwTfAyeNuw', 'soccer', 'bund', 21, 0), ('ligue1', 'Ligue 1', 'UCQsH5XtIc9hONE1BQjucM0g', 'soccer', 'ligue1', 30, 1),
      ('mls', 'Major League Soccer', 'UCSZbXT5TLLW_i-5W8FZpFsg', 'soccer', 'mls', 45, 0), ('uefa', 'UEFA', 'UCyGa1YEx9ST66rYrJTGIKOw', 'soccer', 'ucl', 45, 1), ('fifa', 'FIFA', 'UCpcTrCXblq78GZrTUTLWeBw', 'soccer', 'intl', 30, 1), ('facup', 'The FA Cup', 'UCChcWqwYXCEs657MQ00qVWA', 'soccer', 'cup', 45, 0), ('foxs', 'FOX Soccer', 'UCooTLkxcpnTNx6vfOovfBFA', 'soccer', '', 60, 0), ('ussoc', 'U.S. Soccer', 'UCk1pcWQ5E19g0Cgp4c1eI1w', 'soccer', 'intl', 45, 0), ('nwsl', 'NWSL', 'UCL4xu08EDu0ZFZsBJUB0chw', 'soccer', 'nwsl', 60, 0), ('conc', 'Concacaf', 'UCqn7r-so0mBLaJTtTms9dAQ', 'soccer', 'intl', 30, 0),
      ('golazo', 'CBS Sports Golazo', 'UCET00YnetHT7tOpu12v8jxg', 'soccer', '', 14, 0), ('tntf', 'TNT Sports', 'UC4i_9WvfPRTuRWEaWyfKuFw', 'soccer', '', 21, 2), ('espnfc', 'ESPN FC', 'UC6c1z7bA__85CIWZ_jpCK-Q', 'soccer', '', 10, 0), ('tifo', 'Tifo Football', 'UCGYYNGmyhZ_kwBF_lqqXdAQ', 'soccer', '', 60, 0),
      ('atp', 'ATP Tour', 'UCY_5h5zaSwN7Or4kIJDYNXA', 'tennis', 'atp', 60, 0), ('ttv', 'Tennis TV', 'UCbcxFkd6B9xUU54InHv4Tig', 'tennis', 'atp', 60, 0), ('wta', 'WTA', 'UCaBIVVpHjq6j3tSyxwTE-8Q', 'tennis', 'wta', 60, 0), ('ao', 'Australian Open', 'UCeTKJSW1NTAkf27nNmjWt5A', 'tennis', 'slam', 60, 0), ('rg', 'Roland-Garros', 'UCF3K1Jf8hjFW8qliei8fQ3A', 'tennis', 'slam', 90, 0), ('wim', 'Wimbledon', 'UCNa8NxMgSm7m4Ii9d4QGk1Q', 'tennis', 'slam', 180, 0), ('uso', 'US Open Tennis', 'UCXbboag48Qlr78zzz6SkzkQ', 'tennis', 'slam', 90, 0), ('tch', 'Tennis Channel', 'UCDitdIjOjS9Myza9I21IqzQ', 'tennis', '', 45, 0), ('itf', 'World Tennis', 'UCsyvlpbK0BTEc3jec6nhPyQ', 'tennis', 'cup', 45, 0),
      ('pga', 'PGA Tour', 'UCKwGZZMrhNYKzucCtTPY2Nw', 'golf', 'pga', 45, 0), ('mast', 'The Masters', 'UCSZxaHGo1OEs06vQumIooug', 'golf', 'major', 270, 0), ('randa', 'The Open', 'UCZ5fOnOmQunH18xZGhu9f_Q', 'golf', 'major', 200, 0), ('usga', 'USGA', 'UCsZsn_S93Zs8JOdKMRbklmg', 'golf', 'major', 120, 0), ('gch', 'Golf Channel', 'UC5igJFdBQVqg7hXFI7075OQ', 'golf', '', 45, 0), ('gdig', 'Golf Digest', 'UCkMOtD7MMYs1H55XH6CkWEw', 'golf', '', 90, 0),
      ('ufc', 'UFC', 'UCvgfXK4nTYKudb0rFR6noLA', 'ufc', 'ufc', 45, 0), ('espnmma', 'ESPN MMA', 'UCO4AcsPKEkIqDmbeiZLfd1A', 'ufc', '', 60, 0), ('pfl', 'PFL', 'UCPrONRG9hO1f-OrxW-WH-xg', 'ufc', 'pfl', 45, 0),
      ('espn', 'ESPN', 'UCiWLfSweyRNmLpgEHekhoAg', '', '', 10, 0), ('cbs', 'CBS Sports', 'UCja8sZ2T4ylIqjggA1Zuukg', '', '', 10, 0), ('nbc', 'NBC Sports', 'UCqZQlzSHbVJrwrn5XvzrzcA', '', '', 14, 0), ('fox', 'FOX Sports', 'UCwNqHDsnBCKT-olwJwIFyfg', '', '', 21, 0), ('skys', 'Sky Sports', 'UCTU_wC79Dgi9rh4e9-baTqA', '', '', 30, 0), ('bbc', 'BBC Sport', 'UCW6-BQWFA70Dyyc7ZpZ9Xlg', '', '', 45, 0), ('br', 'Bleacher Report', 'UC9-OpMMVoNP5o10_Iyq7Ndw', '', '', 10, 0), ('tsn', 'TSN', 'UC--i2rV5NCxiEIPefr3l-zQ', '', '', 10, 0), ('ncaa', 'NCAA', 'UCYbbpwosQ0a2d3ygPpruJ1w', '', '', 30, 0), ('sbn', 'Secret Base', 'UCDRmGMSgrtZkOsh_NQl4_xw', '', '', 120, 0), ('oly', 'Olympics', 'UCTl3QQTvqHFjurroKxexy2Q', '', '', 30, 0)]
SPORTS = ['football', 'basketball', 'baseball', 'hockey', 'soccer', 'tennis', 'golf', 'ufc']

# which game a title is about: the league's name first, then the teams
W = lambda s: re.compile(r'\b(?:' + s + r')(?!\w)', re.I)
IS = [('football', 'ncaaf', W(r"college football|cfp|heisman|(?:SEC|ACC|Big Ten|Big 12) football|(?:rose|sugar|orange|cotton|fiesta|peach|alamo|citrus|gator|pop-tarts|sun|liberty|holiday|music city|las vegas) bowl|bowl season|(?:playoff|cfp) (?:quarterfinals?|semifinals?)")), ('football', 'nfl', W(r"nfl|super bowl|sunday night football|monday night football|thursday night football|touchdowns?|quarterbacks?|qbs?|afc|nfc")),
      ('basketball', 'wnba', W(r'wnba')), ('basketball', 'cbb', W(r"college basketball|(?:men|women)['’]s basketball|march madness|ncaa tournament|final four")), ('basketball', 'nba', W(r"nba|triple-double|dunks?|buzzer-?beater|lebron|wembanyama|curry|jokic|giannis|doncic|luka")),
      ('baseball', 'mlb', W(r"mlb|world series|home runs?|homers?|no-hitter|baseball|pitch(?:er|ers|ing)|ohtani")), ('hockey', 'intl', W(r"world juniors|iihf|4 nations|(?:men|women)['’]s ice hockey")), ('hockey', 'nhl', W(r"nhl|stanley cup|winter classic|hockey|power play|hat trick by .* (?:oilers|leafs)")),
      ('soccer', 'ucl', W(r"champions league|ucl|europa league|conference league")), ('soccer', 'epl', W(r"premier league|epl|pl")), ('soccer', 'laliga', W(r"la ?liga|el cl[aá]sico")), ('soccer', 'seriea', W(r"serie a")), ('soccer', 'bund', W(r"bundesliga")), ('soccer', 'ligue1', W(r"ligue 1")), ('soccer', 'mls', W(r"mls|major league soccer")), ('soccer', 'nwsl', W(r'nwsl')),
      ('soccer', 'intl', W(r"world cup|usmnt|uswnt|nations league|euro 20\d\d|copa am[eé]rica|gold cup")), ('soccer', 'cup', W(r"fa cup|carabao cup|efl|copa del rey|soccer")), ('tennis', '', W(r"atp|wta|tennis|wimbledon|roland-garros|french open|australian open|davis cup|sinner|alcaraz|djokovic|sabalenka|swiatek|gauff")), ('golf', '', W(r"pga|lpga|golf|ryder cup|the masters|scheffler|mcilroy|tiger woods|hole-in-one")), ('ufc', 'ufc', W(r"ufc|mma|octagon|dana white|submission|bellator|pfl"))]
T = lambda s: [x for x in re.split(r'\s*,\s*', s) if x]
TEAMS = {('football', 'nfl'): T('Bills,Dolphins,Patriots,Jets,Ravens,Bengals,Browns,Steelers,Texans,Colts,Jaguars,Titans,Broncos,Chiefs,Raiders,Chargers,Cowboys,Giants,Eagles,Commanders,Bears,Lions,Packers,Vikings,Falcons,Panthers,Saints,Buccaneers,Bucs,Cardinals,Rams,49ers,Niners,Seahawks'),
         ('basketball', 'nba'): T('Celtics,Nets,Knicks,76ers,Sixers,Raptors,Bulls,Cavaliers,Cavs,Pistons,Pacers,Bucks,Hawks,Hornets,Heat,Magic,Wizards,Nuggets,Timberwolves,Wolves,Thunder,Trail Blazers,Blazers,Jazz,Warriors,Clippers,Lakers,Suns,Kings,Mavericks,Mavs,Rockets,Grizzlies,Pelicans,Spurs'),
         ('baseball', 'mlb'): T('Orioles,Red Sox,Yankees,Rays,Blue Jays,White Sox,Guardians,Tigers,Royals,Twins,Astros,Angels,Athletics,Mariners,Rangers,Braves,Marlins,Mets,Phillies,Nationals,Cubs,Reds,Brewers,Pirates,Cardinals,Diamondbacks,D-backs,Rockies,Dodgers,Padres,Giants'),
         ('hockey', 'nhl'): T('Bruins,Sabres,Red Wings,Panthers,Canadiens,Senators,Lightning,Maple Leafs,Leafs,Hurricanes,Blue Jackets,Devils,Islanders,Rangers,Flyers,Penguins,Capitals,Blackhawks,Avalanche,Stars,Wild,Predators,Blues,Mammoth,Jets,Ducks,Flames,Oilers,Kings,Sharks,Kraken,Canucks,Golden Knights'),
         ('soccer', 'epl'): T('Arsenal,Aston Villa,Bournemouth,Brentford,Brighton,Burnley,Chelsea,Crystal Palace,Everton,Fulham,Leeds,Liverpool,Man City,Manchester City,Man United,Man Utd,Manchester United,Newcastle,Nottingham Forest,Sunderland,Tottenham,West Ham,Hull City,Ipswich,Southampton,Coventry'),
         ('soccer', 'laliga'): T('Real Madrid,Barcelona,Barca,Atletico Madrid,Sevilla,Valencia,Villarreal,Real Sociedad,Athletic Club,Real Betis,Girona'), ('soccer', 'seriea'): T('Juventus,AC Milan,Inter Milan,Napoli,Roma,Lazio,Atalanta,Fiorentina,Como'), ('soccer', 'bund'): T('Bayern,Dortmund,Leverkusen,Leipzig,Frankfurt,Stuttgart,Schalke'), ('soccer', 'ligue1'): T('PSG,Paris Saint-Germain,Marseille,Monaco,Lyon,Lille')}
RT = {k: re.compile(r'\b(?:' + '|'.join(map(re.escape, v)) + r')\b') for k, v in TEAMS.items()}
VS = r'(?:vs?\.?|at|@|–|-|\d+\s?[-–]\s?\d+)'
GAME = re.compile(r"highlights?\b|\brecap\b|condensed|extended|\bin (?:\d+|five|ten) minutes\b|game in \d+|key moments|full overtime|final (?:round|minutes)|match reaction|\b\d+\s?[-–]\s?\d+\b.*\b(?:league|cup|liga|serie|bundesliga)\b", re.I)
WHOLE = re.compile(r"full (?:game|match(?:es)?|fight|event|replay|broadcast)(?! (?:highlights?|recap))|free fight|broadcast\b|full-?length|official film|marathon", re.I)
BEST = re.compile(r"\b(?:top|best|greatest|every|all|most|craziest|wildest|insane|incredible|unreal|biggest)\b.*\b(?:goals?|plays?|saves?|dunks?|shots?|points?|rallies|assists?|moments?|finishes|knockouts?|submissions?|catches|home runs?|homers?|touchdowns?|throws?|endings?|comebacks?|wins?|fights?|birdies|aces?|putts?|blocks?|steals?|performances?|games?|of 20\d\d)\b|of the (?:week|year|month|season|day)\b|season highlights|road to the title", re.I)
NOT = re.compile(r"\b(?:bets?|betting|picks?|parlays?|odds|props?|sportsbook|draftkings|fanduel|gambl\w*|wager\w*|prize ?picks|locks?|dfs|fantasy|fpl|podcast|hour \d|callers?|live\b(?! arm)|livestream|watch party|reacts?|reaction|quiz|trivia|trailer|merch|giveaway|unbox\w*|what'?s in the box|gift\w*|christmas|holiday|santa|x-?mas|fightmas|wishes|song|music video|rap\b|2k2\d|madden|fc ?2\d|nhl 2\d|video game|fortnite|roblox|trading cards?|"
                 r"(?<!grand )slams|destroys|epic rant|rips|torches|roasts|calls? out|beef|fires? back|claps back|heated|drama|feud|girlfriend|wife|wedding|proposes?|gender reveal|arrest\w*|charged|lawsuit|sued|death|dies|died|dead|killed|tribute|funeral|murder|shooting (?:at|in|near)|assault|domestic|allegations?|gruesome|horrific|injury update|stretcher|boobs|streaker|naked|sexy|"
                 r"presented by|sponsored|powered by|subscribe|ticket\w*|season pass|coming soon|save the date|shop|sale|press conference|media availability|presser|full interview|sermon|politic\w*|trump|biden|election|boxing(?! day)|wrestl\w*|wwe|aew|volleyball|gymnast\w*|softball|lacrosse|track and field|swim\w*|formula 1|f1|nascar|indycar|motogp|cricket|rugby|darts|snooker|netball|figure skat\w*|curling|olympic torch|tokyo 2020|pop up|podium|440oons|442oons|refcam|en directo|torneo|directo)\b", re.I)
CAPS = set('NFL NBA WNBA MLB NHL MLS UFC PGA LPGA ATP WTA PFL MMA NCAA CFP SEC ACC USC UCLA LSU TCU BYU SMU UCF UCONN UNLV UTEP UTSA USA USMNT USWNT NWSL EPL UCL UEFA FIFA FIBA IIHF USGA MVP PSG BVB TKO KO QB RB TD OT PPR ERA HR RBI DPOY OPOY GOAT NFC AFC CBA LIV GSW NPB PNC EFL NPOY JSN SGA KAT CMC USMNT FC II III IV OT TV'.split())
EMO = re.compile('[\U0001F000-\U0001FAFF\u2190-\u21FF\u2300-\u27BF\u2B00-\u2BFF\uFE0F\u200d\u20e3]')
DROP = re.compile(r"^(?:ESPN(?: FC| MMA| College Football| College Basketball)?|NBC Sports|CBS Sports(?: Golazo(?: America)?| HQ)?|FOX S(?:occer|ports)|Golf Channel|Golf Digest|TSN|Sky Sports.*|TNT Sports.*|B/R.*|Bleacher Report|Tennis Channel|UFC|WNBA|NBA|NFL(?: 20\d\d.*| Highlights 20\d\d)?|NHL|MLB|The Athletic|Big Ten (?:Basketball|Football|Network)|20\d\d SEC (?:Football|Basketball).*|20\d\d(?:-\d\d)? ACC.*|(?:Jan|Feb|Mar|Apr|May|June?|July?|Aug|Sept?|Oct|Nov|Dec)[a-z]*\.? \d{1,2}(?:, ?20\d\d)?|\d{1,2}/\d{1,2}/\d{2,4}|20\d\d/\d\d|l|Full Highlights|SFX|A Football Life|Scattered|Big Deal|Beef History|Collapse|Dorktown|Weird Rules|Hot Stove|MLB Tonight|Get Up|First Take|SportsCenter|PTI|The Sit.*|Mind Games.*|The Game Plan.*|The Real Deal|Golf IQ|Digit.*)$", re.I)


def tidy(t):
    """the maker's title in calm type: no emoji, hashtags or shouting, and without the show's and the channel's name"""
    t = re.sub('[‼⁉]️?', '!', t.replace('🆚', 'vs.')); t = re.sub(r'(?<=[\w)\]])\s*' + '(?:' + EMO.pattern + r')[\s!]*(?=[\w(])', '. ', re.sub(r'[#@][\w.]+', '', t)); t = EMO.sub('', t); P = [p.strip(' -–—!.,:;') for p in re.split(r'\s*(?:\||\bl\b(?= [A-Z])|⎜|•|/{2})\s*', t)]; P = [p for p in P if p]
    keep = [p for i, p in enumerate(P) if i == 0 or not DROP.match(p)]; s = ', '.join(keep[:3]) if keep else ''
    s = re.sub(r"\b[A-Z][A-Z'’]{2,}\b", lambda m: m[0] if m[0].rstrip("'’S") in CAPS or m[0] in CAPS else m[0][0] + m[0][1:].lower(), s); s = re.sub(r'\b(Vs?|V)\b\.?(?= )', 'vs.', s); s = re.sub(r'!{1,}|\?!+', lambda m: '?' if '?' in m[0] else '', s); s = re.sub(r'\s*\([^()]*(?:via|IG|TT|ft\.)[^()]*\)', '', s)
    return re.sub(r'\s+([,.?])', r'\1', re.sub(r'\s+', ' ', s)).strip(' -–—,:;')


def about(t, sp, lg):
    """(sport, league) of a title; a channel that covers one sport keeps it"""
    hit = [(a, b) for a, b, rx in IS if rx.search(t)]; n = {k: len(set(rx.findall(t))) for k, rx in RT.items()}; best = sorted((k for k in n if n[k]), key=lambda k: -n[k])
    if sp:
        if lg: return sp, lg
        h = [b for a, b in hit if a == sp and b] or [k[1] for k in best if k[0] == sp]; return sp, (h[0] if h else '')
    if hit: a, b = hit[0]; return a, b
    if best and (n[best[0]] >= 2 or (len(best) == 1 and re.search(VS, t))): return best[0]
    return None


NAMES = re.compile(r"[A-Z0-9][\w.'’&/-]+(?: [A-Z][\w.'’&/-]+){0,4} (?:vs?\.?|[Vv]) (?:No\. \d+ )?[A-Z0-9]")
TALK = re.compile(r"\b(?:preview|predict\w*|how|can|will|who|why|should|takeaways|rankings?|breakdown|analysis|explained|behind the scenes)\b|\?", re.I)


def kind(t, raw, c):
    if WHOLE.search(raw): return 'f'
    if GAME.search(raw) and not BEST.search(raw): return 'h'
    if BEST.search(raw) or GAME.search(raw): return 'b'
    return 'h' if NAMES.search(t) and not TALK.search(t) else 't'


def fits(t, raw):
    if len(t) < 9 or len(t) > 130 or NOT.search(raw) or V.LIVE.search(raw): return False
    if sum(1 for ch in t if ord(ch) > 0x24F and not 0x2010 <= ord(ch) <= 0x2030) > 1 or len(V.ABROAD.findall(t)) >= 2: return False
    return True


def pick(L, cap, mix=True):
    """newest first, no clip twice, and no more than a few in a row from one maker until everyone has had a turn"""
    L = sorted(L, key=lambda x: x['d'], reverse=True); out, seen, per = [], set(), Counter()
    for lim in ((4, 9, 99) if mix else (99,)):
        for x in L:
            k = re.sub(r'[^a-z0-9]+', '', x['h'].lower())[:52]
            if len(out) >= cap: break
            if x in out or k in seen or per[x['c']] >= lim: continue
            seen.add(k); per[x['c']] += 1; out.append(x)
    return sorted(out, key=lambda x: x['d'], reverse=True)


def main():
    os.makedirs(OUT, exist_ok=True); prev, chk = {}, {}
    for n in ('videos-sports-all.json', 'video-check-sports.json'):
        try: j = json.load(open(os.path.join(PREV, n), encoding='utf-8')); prev, chk = (j, chk) if n == 'videos-sports-all.json' else (prev, j)
        except Exception: pass
    C = {c[0]: dict(n=c[1], id=c[2], sp=c[3], lg=c[4], days=c[5], x=c[6]) for c in CH}; pool = {x[0]: dict(i=x[0], t=x[1], c=x[2], d=x[3], s=x[4]) for x in prev.get('all', []) if x[2] in C}; ok = Counter()
    def one(j):
        good, E = V.feed(j[1]); return j[0], good, [dict(e, s=int('UUSH' in j[1])) for e in E]
    with ThreadPoolExecutor(4) as ex: got = list(ex.map(one, [(k, f'playlist_id={p}{c["id"][2:]}') for k, c in C.items() for p in ('UULF', 'UUSH')]))
    for k, good, E in got:
        ok['ok' if good else 'no'] += 1
        for e in E: pool[e['i']] = dict(i=e['i'], t=e['t'], c=k, d=e['d'], s=e['s'])
    edge = {k: (NOW - timedelta(days=c['days'])).isoformat()[:16] for k, c in C.items()}; pool = {i: x for i, x in pool.items() if x['d'] >= edge[x['c']]}
    for x in pool.values():
        x['h'] = tidy(x['t']); a = about(x['t'], C[x['c']]['sp'], C[x['c']]['lg']) if fits(x['h'], x['t']) else None; x['m'], x['l'] = a or (None, ''); x['k'] = kind(x['h'], x['t'], x['c'])
        if C[x['c']]['x'] == 2 and x['k'] in 'hf': x['m'] = None
        if C[x['c']]['x'] == 1: x['m'] = None   # its maker lets it play only on YouTube: the page links to the channel instead, and every clip shown plays right here
    good = lambda x: chk.get(x['i'], [200])[0] == 200; M = {}
    for m in SPORTS:
        L = [x for x in pool.values() if x['m'] == m and good(x)]; lo = [x for x in L if not x['s']]; M[m] = {'v': pick([x for x in lo if x['k'] == 'h'], 34) + pick([x for x in lo if x['k'] == 'b'], 20) + pick([x for x in lo if x['k'] == 'f'], 12) + pick([x for x in lo if x['k'] == 't'], 16), 's': pick([x for x in L if x['s']], 36)}
    # may each one be played here? asked once per video, and again for the lessons, a few dozen a run
    ids = list(dict.fromkeys(x['i'] for a in M.values() for L in a.values() for x in L if x['i'] not in chk)); lessons = []
    try: lessons = [l.lstrip('+').split('|')[0] for l in open(os.path.join(HERE, '..', 'source', 'words', 'lessons.txt'), encoding='utf-8') if l.strip() and l[0] not in '#@']
    except OSError: pass
    today = NOW.strftime('%Y%m%d'); old = sorted(lessons, key=lambda i: chk.get(i, [0, ''])[1])[:60]
    def ask(i): s, t = V.get(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json', 2); return i, s
    with ThreadPoolExecutor(4) as ex:
        for i, s in ex.map(ask, ids[:520] + old):
            if s in (200, 400, 401, 403, 404):
                p = chk.get(i, [200, '', 0]); chk[i] = [s if s == 200 or i not in lessons or p[0] != 200 or (len(p) > 2 and p[2] == 9) else 200, today, 9 if s != 200 else 0]
    row = lambda x: [x['i'], x['h'], x['c'], x['d'], x['m'], x['l'], x['k']]; keepers = lambda L: [row(x) for x in L if chk.get(x['i'], [0])[0] == 200]
    M = {m: {k: keepers(L) for k, L in a.items()} for m, a in M.items()}; home = {}
    for k, cap in (('v', 28), ('s', 32)):   # the front page: the newest game clips, one sport after the other
        out, seen, r = [], set(), 0
        while len(out) < cap and r < 8:
            for m in SPORTS:
                L = sorted((x for x in M[m][k] if x[0] not in seen and len(x) < 8 and (k == 's' or x[6] in 'hb')), key=lambda x: x[3], reverse=True)
                if L and len(out) < cap: seen.add(L[0][0]); out.append(L[0])
            r += 1
        home[k] = sorted(out, key=lambda x: x[3], reverse=True)
    live = {x[0] for a in M.values() for L in a.values() for x in L}; keep = live | set(lessons) | set(pool); bad = [i for i in lessons if chk.get(i, [200])[0] != 200]
    J = {'at': NOW.isoformat(timespec='minutes').replace('+00:00', 'Z'), 'ch': {k: [c['n'], 'news'] for k, c in C.items()}, 'm': M, 'home': home, 'yt': {m: [[c['n'], c['id']] for c in C.values() if c['x'] == 1 and c['sp'] == m] for m in SPORTS}, 'bad': bad}
    json.dump({'all': [[x['i'], x['t'], x['c'], x['d'], x['s']] for x in pool.values()]}, open(os.path.join(OUT, 'videos-sports-all.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    json.dump(J, open(os.path.join(OUT, 'videos-sports.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    json.dump({i: v for i, v in chk.items() if i in keep}, open(os.path.join(OUT, 'video-check-sports.json'), 'w'), separators=(',', ':'))
    print(f"feeds {dict(ok)}; kept {len(pool)} videos, {sum(1 for x in pool.values() if x['m'])} about a sport; lessons {len(lessons)}, not playable {bad}")
    for m, a in M.items(): print(f"{m:11s}{len(a['v'])} videos {dict(Counter(x[6] for x in a['v']))} {dict(Counter(x[5] for x in a['v']))}, {len(a['s'])} shorts"); [print('   ', x[6], x[5] or '-', x[2], '|', x[1][:100]) for x in a['v'][:60:3]]
    lost = [x for x in pool.values() if not x['m']]; print('left out, for example:'); [print('   -', x['c'], '|', x['t'][:110]) for x in lost[:60]]
    return 0


if __name__ == '__main__': sys.exit(main())
