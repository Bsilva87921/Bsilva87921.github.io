#!/usr/bin/env python3
"""Videos for Probable Atlas: the newest clips from established newsrooms and public bodies, sorted into the twelve modules, and a
check that every lesson in the library still plays.

Reads only what YouTube offers for the purpose: each channel's public feed, and oEmbed, which says whether a video may be played on
other sites; with a key, YouTube's Data API as well (yt_api.py), which also knows about countries and age limits. No page reading. The
videos themselves stay on YouTube and play in its own player. Every clip on the site is asked about again each day.

Writes OUT_DIR/videos.json:
  {"at", "ch": {key: [name, kind]}, "m": {module: {"v": [[id, title, channel key, time], ...], "s": [short ones]}}, "home": {"v", "s"}, "bad": [lesson ids]}
and OUT_DIR/video-check.json, what oEmbed last said about each video. A channel that does not answer keeps its videos from the last run.
The same rules hold for every newsroom: no opinion shows, no live streams, no full episodes, no shouting headlines."""
import html, json, os, re, sys, threading, time, urllib.error, urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import yt_api as Y
OUT, PREV, NOW = os.environ.get('OUT_DIR', 'out'), os.environ.get('PREV_DIR', 'prev'), datetime.now(timezone.utc)
UA = {'User-Agent': 'Mozilla/5.0 (compatible; ProbableAtlas/1.0; +https://bsilva87921.github.io/probable-atlas/)', 'Accept-Language': 'en-US,en;q=0.9'}

# key, name, channel. Newsrooms: long and short lists are read apart, since a busy channel fills one feed in an hour
NEWS = [('pbs', 'PBS News', 'UC6ZFN9Tx6xh-skXCuRHCDpQ'), ('bbc', 'BBC News', 'UC16niRr50-MSBwiO3YDb3RA'), ('reuters', 'Reuters', 'UChqUTb7kYRX8-EiaN3XFrSQ'), ('ap', 'Associated Press', 'UC52X5wxOL_s5yw0dQk7NtgA'), ('dw', 'DW News', 'UCknLrEdhRCp1aegoMqRaCZg'),
        ('aj', 'Al Jazeera English', 'UCNye-wNBqNL5ZzHSJj3l8Bg'), ('cnbc', 'CNBC', 'UCvJJ_dzjViJCoLf5uKUTwoA'), ('cnbctv', 'CNBC Television', 'UCrp_UI8XtuYfpiqluWLD7Lw'), ('cnbci', 'CNBC International', 'UCo7a6riBFJ3tkeHjvkXPn1g'), ('bbg', 'Bloomberg Television', 'UCIALMKvObZNtJ6AmdCLP7Lg'),
        ('bbgo', 'Bloomberg Originals', 'UCUMZ7gohGI9HcU9VNsr2FJQ'), ('ft', 'Financial Times', 'UCoUxsWakJucWg46KW5RsvPw'), ('econ', 'The Economist', 'UC0p5jTq6Xx_DosDFxVXnWaQ'), ('wsj', 'The Wall Street Journal', 'UCK7tptUDHh-RYDsdxO1-5QQ'), ('wsjn', 'WSJ News', 'UCMliswJ7oukCeW35GSayhRA'),
        ('nyt', 'The New York Times', 'UCqnbDFdCpuN8CMEg0VuEBqA'), ('wapo', 'The Washington Post', 'UCHd62-u_v4DvJ8TCFtpi4GA'), ('gu', 'Guardian News', 'UCIRYBXDze5krPDzAEOxFGVA'), ('abc', 'ABC News', 'UCBi2mrWuNuyYy4gbM6fU18Q'), ('nbc', 'NBC News', 'UCeY0bbntWzzVIaj2z3QigXg'),
        ('cbs', 'CBS News', 'UC8p1vwvWtl6T73JiExfWs1g'), ('cnn', 'CNN', 'UCupvZG-5ko_eiXAupbDfxWw'), ('fox', 'Fox News', 'UCXIJgqnII2ZOINSWNOGFThA'), ('foxb', 'Fox Business', 'UCCXoCcu9Rp7NPbTzIvogpZg'), ('nn', 'NewsNation', 'UCCjG8NtOig0USdrT5D1FpxQ'), ('sky', 'Sky News', 'UCoMdktPbSTixAyNGwb-UYkQ'),
        ('f24', 'France 24', 'UCQfwfsi5VrQ8yKZ-UWmAEFg'), ('cspan', 'C-SPAN', 'UCb--64Gl51jIEVE-GLDAVTg'), ('npr', 'NPR', 'UCJnS2EsPfv46u1JR8cnD0NA'), ('usat', 'USA TODAY', 'UCP6HGa63sBC7-KHtkme-p-g'), ('yf', 'Yahoo Finance', 'UCEAZeUIeJs0IjQiqTCdVSIg'), ('cbc', 'CBC News', 'UCuFFtHWoLl5fauMMD5Ww2jA'),
        ('abca', 'ABC News Australia', 'UCVgO39Bk5sMo66-6o6Spn6Q'), ('c4', 'Channel 4 News', 'UCTrQ7HXWRRxr7OsOtodr2_w'), ('eun', 'euronews', 'UCSrZ3UV4jOidv8ppoVuvW9Q'), ('cna', 'CNA', 'UC83jt4dlz1Gjl58fzQrrKZg'), ('nhk', 'NHK World Japan', 'UCSPEjw8F2nQDtmUKPFNF7_A')]
# public bodies and educators: name, channel, and the modules their videos belong to (none: the title decides)
LEARN = [('imf', 'IMF', 'UCIYhr3JsLYfKkCM7-W5B6DA', 'econ'), ('wb', 'World Bank Group', 'UCE9mrcoX-oE-2f1BL-iPPoQ', ''), ('un', 'United Nations', 'UC5O114-PQNYkurlTg6hekZw', ''), ('who', 'World Health Organization', 'UC07-dOwgza1IguKA86jqxNA', 'health'), ('fao', 'FAO', 'UCtu8MkufmVgxS8_Ocl7mMig', ''),
         ('wfp', 'World Food Programme', 'UCT-FJ4sgZ-0OCTmyf1tmKwQ', 'hunger'), ('unhcr', 'UN Refugee Agency', 'UC2ZDAoIMGP3m9tAgnniNEYw', 'conflict'), ('icrc', 'Red Cross (ICRC)', 'UCZyACOXbNnPs2RXA_Iv9pxA', 'conflict'), ('stl', 'St. Louis Fed', 'UCEz-5n2ShUnYBQ4SMiwSAaA', 'econ'), ('fed', 'Federal Reserve', 'UCAzhpt9DmG6PnHXjmJTvRGQ', 'econ'),
         ('atl', 'Atlanta Fed', 'UCRaZvHGHxLMtWDu1XAUuG-w', 'econ'), ('boe', 'Bank of England', 'UCY70MMJ8Rj4wtwt7bVN6hIA', 'econ'), ('ecb', 'European Central Bank', 'UCXB8fM4VyQubRu3UVGhd3wA', 'econ'), ('bis', 'Bank for International Settlements', 'UCM_UXHYYPreAnuT5cmCN5TA', 'econ'), ('wto', 'World Trade Organization', 'UCS3LJf8IInqTB0fjJeZpSFw', 'econ'),
         ('nasa', 'NASA', 'UCLA_DiR1FfKNvjuUpBHmylQ', 'tech'), ('gsfc', 'NASA Goddard', 'UCAY-SMFNfynqz1bdoaV8BeQ', 'tech'), ('noaa', 'NOAA', 'UCe9IxQeBttZIYl5c43ycf9g', 'wx'), ('ocean', 'NOAA Ocean Service', 'UCroWPW0Wg6zZPyt42N89P7g', 'wx'), ('nws', 'National Weather Service', 'UC9hQvMjzSxurMirYDgOMezw', 'wx'), ('met', 'Met Office', 'UC40Tw2tFuMzK305mi7nj8rg', 'wx'),
         ('usgs', 'USGS', 'UCeXH8GZyV3sVqAr45AvupOA', 'wx'), ('usda', 'USDA', 'UCPtmylrUkGoDkAAWMaUH91A', ''), ('cdc', 'CDC', 'UCiMg06DjcUk5FRiM3g5sqoQ', 'health'), ('nih', 'NIH', 'UC_NQ14VoXhmabaSZ4RWgKWw', 'health'), ('fda', 'FDA', 'UC_giJ3xlEL9jUF1YfJdzzuQ', 'health'), ('gao', 'GAO', 'UCmq2pG9uYmTvqaN5QIfZeyw', 'pol'),
         ('census', 'US Census Bureau', 'UCQP2vGchSQr_U81ID-E7DHQ', ''), ('cfr', 'Council on Foreign Relations', 'UCL_A4jkwvKuMyToAPy3FQKQ', ''), ('csis', 'CSIS', 'UCr5jq6MC_VCe1c5ciIZtk_w', ''), ('piie', 'Peterson Institute', 'UCRnLlxwOaxeplsJ8On583Vw', 'econ'), ('wef', 'World Economic Forum', 'UCw-kH-Od73XDAt7qtH9uBYA', ''),
         ('idea', 'International IDEA', 'UCB1YHxkQxNGYEAFxXcGBblw', 'pol'), ('iaea', 'IAEA', 'UCJjzF7cdxa0jZv_fDE_wm4A', ''), ('cc', 'CrashCourse', 'UCX6b17PVsYBQ0ip5gyeme-Q', ''), ('ted', 'TED-Ed', 'UCsooa4yRKGN_zEE8iknghZA', ''), ('khan', 'Khan Academy', 'UC4a-Gbdw7vOaccHmFo40b9g', ''), ('mru', 'Marginal Revolution University', 'UCnkEhPBMZcEO0QGu51fDFDg', 'econ'),
         ('kurz', 'Kurzgesagt', 'UCsXVk37bltHxD1rDPwtNM8Q', ''), ('b3', '3Blue1Brown', 'UCYO_jab_esuFRV4b17AJtAw', ''), ('sci', 'SciShow', 'UCZYTClx2T1of7BRZ86-8fow', ''), ('natgeo', 'National Geographic', 'UCpVm7bg6pXKo1Pr6k5kxG9A', ''), ('nature', 'Nature', 'UC7c8mE90qCtu11z47U0KErg', '')]

W = lambda s: re.compile(r'\b(?:' + s + r')', re.I)
# what a title must mention to belong to a module. Titles are short, so these are stricter than the rules for articles
IS = {
    'econ': W(r"econom(?:y|ic|ics|ies|ists?)\b|gdp\b|inflation|recession|jobs report|job market|unemploy|layoffs?\b|the fed\b|fed (?:chair|rate|cut|decision|meeting|official|policy)|federal reserve|powell\b|interest rates?|rate (?:cut|hike)s?|central bank|tariffs?\b|trade (?:war|deal|deficit|talks)|\bimf\b|consumer (?:price|spending|confidence)|cost of living|affordability|labou?r market|supply chain|budget deficit|national debt|housing market|home prices?"),
    'fin': W(r"stocks?\b|stock market|wall street|s&p\b|nasdaq|the dow\b|bitcoin|crypto|bond (?:market|yield|trader|investor)s?|treasur(?:y|ies)\b|yields?\b|investors?\b|investing\b|earnings\b|ipo\b|nvidia|hedge funds?|etfs?\b|gold (?:price|rall|record)|shares (?:jump|fall|surge|slide|soar|plunge|drop|rise)|market (?:rally|sell-?off|crash|bubble|outlook|today|open|close)\b|nikkei|sensex|nifty|ftse|markets? (?:rall|fall|drop|surge|wrap|jitters)|portfolio|bull market|bear market|dividend|berkshire|jpmorgan|goldman"),
    'comm': W(r"strait of hormuz|pump prices|fuel (?:price|shortage|cost)s?|heating bills?|power cuts?|blackouts?|oil tankers?|oil (?:price|market|suppl|tanker|field|gian|compan|export|import|demand|production|reserve|drill|spill)s?|crude\b|opec|natural gas|\blng\b|gas (?:price|pipeline|suppl)|gasoline|diesel\b|coal\b|power (?:grid|plant|outage|bill|demand)|electricity|energy (?:price|crisis|bill|market|suppl|transition|department|secretary)|nuclear (?:power|plant|energy|reactor)|uranium|solar (?:power|farm|panel|energy)|wind (?:farm|power|turbine)|mining\b|minerals?\b|lithium|copper\b|cobalt|nickel\b|rare earths?|gold mine|steel\b|alumin(?:um|ium)|water (?:shortage|crisis|scarcity|supply|rights)|colorado river|coffee price|cocoa"),
    'wx': W(r"hurricane|typhoon|cyclone|tornado|winter storm|storms?\b|flood|blizzard|snow(?:storm|fall|\b)|heat ?wave|extreme heat|wildfires?\b|drought|climate\b|global warming|warmest|hottest|coldest|weather\b|el ni[nñ]o|la ni[nñ]a|glaciers?\b|sea level|carbon emission|emissions\b|earthquake|volcano|tsunami|landslide|arctic\b|antarctic|king tides?|polar vortex|monsoon"),
    'ag': W(r"farm(?:s|er|ers|ing|land)?\b|crops?\b|harvest|agricultur|livestock|cattle|beef\b|poultry|dairy|egg prices?|wheat\b|\bcorn\b|soybeans?|coffee (?:crop|farm)|fertili[sz]er|bird flu|avian|food (?:price|suppl|system|production)|grocery|orchards\b|ranch(?:er|ers|es)?|agrifood|farm bill|meat ?pack\b"),
    'hunger': W(r"hunger\b|hungry\b|famine|starv|malnutrition|malnourish|food (?:aid|insecur|bank|crisis|shortage|stamp|assistance)|humanitarian (?:aid|crisis)|aid (?:convoy|cut|worker|agenc)|snap benefits|world food program|displaced families"),
    'wealth': W(r"poverty|inequality|billionaires?|millionaires?|wealth\b(?! management|'s|’s)|wealthy|wealthiest|minimum wage|wages?\b|low-income|middle class|homeless|rent(?:s|ers)? |housing (?:crisis|cost|affordab)|cost of living|paycheck|student (?:loan|debt)|social security|retire(?:ment|es)|savings\b|child care cost|universal basic income|household debt"),
    'tech': W(r"\bA\.?I\.?\b|artificial intelligence|chatgpt|openai|anthropic|deepmind|deepseek|robot|chips?\b|chipmaker|semiconductor|nvidia|quantum|cyber|hack(?:er|ers|ed|ing)\b|data cent(?:er|re)|spacex|starship|nasa\b|rocket|satellite|space station|moon (?:mission|landing)|mars\b|telescope|self-driving|robotaxi|smartphone|social media|electric (?:car|vehicle)|\bEVs?\b|gene editing|crispr|scientists\b|big tech|drone tech|algorithm"),
    'conflict': W(r"\bwar\b|ukrain|russia'?n? (?:strike|attack|drone|missile|force|troop|advance)|gaza|israel|hamas|hezbollah|iran\b|sudan|yemen|houthi|syria|ceasefire|cease-fire|air ?strikes?|missile|drone (?:strike|attack)|troops|militar|nato\b|pentagon|taiwan strait|refugees?\b|displaced|hostage|insurgen|rebels?\b|coup\b|peace (?:talk|deal|plan)|nuclear (?:weapon|warhead|arsenal|talks|test)|warship|myanmar|\bcongo\b|frontline"),
    'pol': W(r"election|midterm|voters?\b|voting\b|ballot|primary\b|congress|senat(?:e|or|ors)\b|house (?:vote|speaker|republican|democrat|passes|committee)|speaker johnson|supreme court|white house|president\b|governor|lawmakers?|shutdown|executive order|impeach|parliament|prime minister|chancellor|democracy|republicans?\b|democrats?\b|gop\b|cabinet\b|campaign|redistrict|gerrymander|coalition government|inaugurat"),
    'health': W(r"health\b|covid|flu\b|flu season|measles|vaccin|virus|outbreak|disease|cancer|alzheimer|dementia|diabetes|obesity|ozempic|wegovy|glp-1|hospital|doctors?\b|nurses?\b|patients?\b|fda\b|cdc\b|medicare|medicaid|obamacare|affordable care act|drug (?:price|trial|approval|overdose|shortage)s?|opioid|fentanyl|mental health|heart (?:attack|disease)|stroke\b|ebola|mpox|cholera|malaria|tuberculosis|polio|\brsv\b|norovirus|life expectancy|medical\b|abortion")}
# words that fool the rules above: a landslide win is not weather, and a fire in a retirement home is not about wealth
BUT = {
    'wx': W(r"election|elects|president|votes?\b|(?:by|in a) landslide|landslide (?:win|victory)|politic|snowboards?\b|brainstorm|storm(?:s|ed|ing) (?:the|into|out)|perfect storm"),
    'ag': W(r"murder|arrest|killed|crash|police|six men|trafficking|body farm|open on"),
    'wealth': W(r"wages? war|waging war|(?:retirement|nursing|care) home|fire\b|killed|speech\b|retires? (?:from|after)|announces? retirement"),
    'health': W(r"ceiling|brutal|charged\b|crash|collapse|taken to hospital|hospitali[sz]ed after|explosion|spousal|shot in\b|police say|rocket hits|computer virus"),
    'comm': W(r"flights?\b|travel|on board|kill at least|fire on|strikes? kill|deliberately cause"),
    'fin': W(r"weapons stock|stock(?:pile|holm|ton)|shares (?:her|his|baby|story|photo|video|satellite)|laughing stock|weapons (?:trader|investor)"),
    'econ': W(r"chess"), 'tech': W(r"baseball|potato chips?|season\.\.\."), 'hunger': W(r"hunger games"), 'pol': W(r"student council|class president")}
# never: opinion and talk shows, entertainment and sport, live streams, whole episodes, lists of the day
NOT = re.compile(r"\b(?:hannity|gutfeld|ingraham|the five\b|watters|bongino|mark levin|life, liberty|kudlow|maddow|morning joe|ari melber|o'donnell|the view\b|bill maher|joe rogan|tucker|megyn|the daily show|jimmy (?:kimmel|fallon)|stephen colbert|last week tonight|snl\b|opinion|op-ed|monologue|reacts? to|slams|destroys|epic|rips\b|torches|roasts|blasts\b|"
                 r"trailer|recipes?|oscars?|emmys?|grammys?|golden globes|box office|celebrit|kardashian|taylor swift|beyonc|red carpet|royal family|prince (?:harry|william)|queen camilla|king charles|kate middleton|meghan|netflix|maradona|lebron|nike\b|bear grylls|doctor strange|santa\b|christmas (?:book|tree|market|gift|meals|shopping|day grocery)|season'?s greetings|merry christmas|happy (?:holidays|new year)|movie|film review|actors?\b|actress|singer|rapper|album|concert|"
                 r"nfl|nba|mlb|nhl|super bowl|world cup|olympi|football|soccer|basketball|baseball|quarterback|touchdown|wrestl|ufc\b|formula (?:1|one)|tennis|golf\b|cricket|"
                 r"full (?:episode|show|broadcast|special|interview|speech|hearing|remarks|press)|complete special|marathon|top stories|news ?hour full|nightly news full|headlines? (?:for|of the)|this week in|morning news brief|podcast|the excerpt|newscast|evening news|good morning america|quiz|horoscope|lottery|round-?up|news wrap|washington today|extreme mortman|and more$|"
                 r"police (?:chase|bodycam)|bodycam|murder|stabb|sex\b|sexual|rape|naked|dead body|execution|suicide|killer\b|killing\b|serial|shooting|shoots?\b(?! down)|sentenc(?:ed|ing)|mangione|found guilty|manhunt|true crime|dateline|48 hours|20/20)\b", re.I)
LIVE = re.compile(r"^\W*(?:watch )?live\b|\blive[:!]|\blive ?(?:stream|blog|updates?|coverage|view|cam)\b|🔴|\bwatch live\b|24/7|\bLIVE\b", re.I)
ABROAD = re.compile(r"\b(?:el|la|los|las|del|de|en|y|al|su|con|para|una|une|les|des|du|et|au|aux|pour|avec|dans|der|die|das|und|mit|für|cómo|qué|por|sur|dos|uma|não|escuelas|jóvenes|ciclo|perspectives économiques)\b", re.I)
# conferences, office business and how-tos for data users: fine videos, but not for a general reader
OFFICE = re.compile(r"\b(?:forum|cycle of|webinar|seminar|symposium|conference|roundtable|colloquium|keynote|workshop|session|side event|launch event|high-level|remarks|opening statement|annual report|board of governors|wrapped|congratulat\w+|once-in-a-generation|refreshed strategy|population survey|clinicians?|zohu|data gem|data\.census\.gov|cube chats|conversation: |your fed, your voice|talking development|to (?:make an announcement|host)|tree lighting|librarian|podcast|episode|ep\.? ?\d|governing council|monetary policy decisions?|meet the|job opening|careers?|internship|award|ceremony|anniversary|statement (?:by|on)|day 20\d\d|at cop\d|\d{4} annual meeting\w*|compliance|requirements|submissions?|barcode|participates in)\b|^\W*:|^\d{1,2}\. \w+ \d{4}$", re.I)
CAPS = set('NASA NATO OPEC COVID UNICEF UNHCR UNESCO FEMA AIDS SNAP FOMC USDA CNBC CRISPR ASEAN BRICS AUKUS TSMC LGBTQ ICBM ISIS DACA NOAA PFAS SARS MERS DOGE FDIC FIFA MAGA SWIFT CHIPS GMOS NIMBY SCOTUS POTUS IRGC HIMARS WASDE IAEA'.split())
DAILY = re.compile(r"^\d{1,2}/\d{1,2}/|\b10 day trend\b|weather forecast (?:uk|for)|\baudio only\b|mad money|squawk pod|[-–] ?\d{1,2}/\d{1,2}/\d\d|fireside chat|panel discussion|^\W*[A-Z]{4,} 20\d\d\b|met office (?:weather )?forecast|deep dive\b.*\d|snow forecast|\bcall day\b|press (?:conference|briefing)|introductory statement|town hall|webinar|lecture \d|office hours|grade \d", re.I)
HOME = {k: m for k, _, _, m in LEARN}
lock, gap = threading.Lock(), [0.0]


def get(u, tries=3):
    for i in range(tries):
        with lock:   # one request every sixth of a second, from all threads together
            w = gap[0] - time.time(); gap[0] = max(time.time(), gap[0]) + .17
        if w > 0: time.sleep(w)
        try:
            with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=20) as r: return r.status, r.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as e:
            if e.code in (400, 401, 403, 404) or i == tries - 1: return e.code, ''
        except Exception:
            if i == tries - 1: return 0, ''
        time.sleep(4 * (i + 1))


AD = re.compile(r"(subscri|follow (us|the|our)|sign up|download|newsletter|watch (more|live|the full|cna|abc|cbs|nbc|fox)|for more|visit |shop |tickets|https?:|www\.|►|»|➡|➤|©|copyright|stay (up|connected|tuned)|check out|join (us|the)|like us|our (app|website)|get (the|your)|listen (to|on)|instagram|facebook|twitter|tiktok|patreon|sponsor|affiliate|terms of|chapters?:|\d{1,2}:\d\d)", re.I)
def said(x):
    """what a channel says about a clip, without the links and the advertising: read by the job that explains the clips (plain/plain.py)"""
    out = []
    for l in re.split(r'[\r\n]+', x or ''):
        l = re.sub(r'https?://\S+|#\w+|[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F]', '', l); l = re.sub(r'\s+', ' ', l).strip(' -–|•*')
        if AD.search(l): l = ' '.join(s for s in re.split(r'(?<=[.!?])\s+', l) if not AD.search(s))
        if len(l) > 24: out.append(l)
        if sum(map(len, out)) > 420: break
    return ' '.join(out)[:420]


def texts(name, E, live, prev=PREV, out=OUT):
    """keeps the descriptions of the clips that are on show"""
    try: T = json.load(open(os.path.join(prev, name), encoding='utf-8'))
    except Exception: T = {}
    T.update({e['i']: e['x'] for e in E if e.get('x')}); json.dump({i: t for i, t in T.items() if i in live}, open(os.path.join(out, name), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)


def feed(q):
    s, t = get('https://www.youtube.com/feeds/videos.xml?' + q); out = []
    for e in re.findall(r'<entry>(.*?)</entry>', t, re.S):
        g = lambda p: html.unescape(html.unescape((re.search(p, e, re.S) or [None, ''])[1]))
        out.append(dict(i=g(r'<yt:videoId>(.*?)<'), t=re.sub(r'\s+', ' ', g(r'<title>(.*?)</title>')).strip(), d=g(r'<published>(.*?)<')[:16] + 'Z', s=int('/shorts/' in g(r'<link rel="alternate" href="(.*?)"')), x=said(g(r'<media:description>(.*?)</media:description>'))))
    return s == 200, out


def tidy(t, c=''):   # hashtags, emoji and the show's own name off the title
    t = re.sub(r'#\w+', '', t); t = re.sub(r'[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F]', '', t); t = re.sub(r'\s+', ' ', t).strip()
    while True:   # "Headline | Show name": the headline is enough
        q = re.sub(r'\s*[|•]\s*[^|•]*$', '', t)
        if q == t or len(q) < 22: break
        t = q
    t = re.sub(r'\s*[–-]\s*(?:DW News|FRANCE 24.*|WSJ.*|BBC News|Reuters|CNBC.*|The Economist|Al Jazeera.*|ABC News|NBC News|CBS News|CNN|Sky News|USA TODAY|PBS News.*|Yahoo Finance|NHK.*|AP|euronews.*|CNA.*)\s*$', '', t, flags=re.I)
    if c == 'ted': t = re.sub(r'\s+-\s+[^-]{4,60}$', '', t)
    return re.sub(r'\s+', ' ', t).strip(' |-–')


def fit(t, news):
    if len(t) < 14 or len(t) > 130 or NOT.search(t) or LIVE.search(t) or DAILY.search(t): return False
    if sum(1 for c in t if ord(c) > 0x24F and not 0x2010 <= ord(c) <= 0x2030 and c != '₂') > 1 or len(ABROAD.findall(t)) >= 2: return False
    if not news and OFFICE.search(t): return False
    shout = [w for w in re.findall(r"\b[A-Z][A-Z']{3,}\b", t) if w not in CAPS]
    return not shout if news else len(shout) < 3


def mods_of(c, t):   # which modules a title belongs to
    own = HOME.get(c, '').split(); m = [a for a, rx in IS.items() if rx.search(t) and not (a in BUT and BUT[a].search(t))]
    return list(dict.fromkeys(own + m))


def sort_out(items, want_long, want_short):
    """newest first, no story twice, at most a few from one channel until everyone has had a turn"""
    res = {}
    for kind, cap in ((0, want_long), (1, want_short)):
        L = sorted((x for x in items if x['s'] == kind), key=lambda x: x['d'], reverse=True); out, seen, per = [], set(), Counter()
        for lim in (3, 6, 99):
            for x in L:
                k = re.sub(r'[^a-z0-9]+', '', x['h'].lower())[:44]
                if len(out) >= cap: break
                if x in out or k in seen or per[x['c']] >= lim: continue
                seen.add(k); per[x['c']] += 1; out.append(x)
        res['vs'[kind]] = sorted(out, key=lambda x: x['d'], reverse=True)
    return res


def playable(chk, shown, lessons, today, cap):
    """asks YouTube which clips may play here and writes the answers into chk: [status, day, 9 after a failure]. With a key all of them are asked
    in one go. Without one: the new clips first, then those not asked about today, then a few dozen lessons, one oEmbed question each."""
    G = Y.check(shown + lessons)
    for i, (v, sec) in G.items(): p = chk.get(i, [200, '', 0]); chk[i] = [v if v == 200 or i not in lessons or p[0] != 200 or (len(p) > 2 and p[2] == 9) else 200, today, 9 if v != 200 else p[2] if len(p) > 2 and p[2] != 9 else 0]
    rest = [i for i in shown if i not in G]; new = [i for i in rest if i not in chk][:cap]; again = sorted((i for i in rest if i in chk and chk[i][1] != today), key=lambda i: chk[i][1])[:max(0, cap - len(new))]; old = sorted((i for i in lessons if i not in G), key=lambda i: chk.get(i, [0, ''])[1])[:60]
    def ask(i): s, t = get(f'https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={i}&format=json', 2); return i, s, t
    with ThreadPoolExecutor(4) as ex:
        for i, s, t in ex.map(ask, new + again + old):
            if s in (200, 400, 401, 403, 404):
                w = 0
                try: w = json.loads(t) if s == 200 else 0; w = int(w['height'] > w['width']) if w else 0
                except Exception: pass
                p = chk.get(i, [200, '', 0]); chk[i] = [s if s == 200 or i not in lessons or p[0] != 200 or (len(p) > 2 and p[2] == 9) else 200, today, 9 if s != 200 else w]   # a lesson is dropped only when it fails twice in a row
    no = Counter(chk[i][0] for i in shown if i in chk and chk[i][0] != 200)
    print(f"may they play here? {len(G)} asked with the key ({Y.spent} units{', the key stopped: ' + Y.off if Y.off else ''}), {len(new)} new, {len(again)} again and {len(old)} lessons through oEmbed; refused {dict(no)}")


def deep(prev):   # with a key: are the long lists due? every four hours is plenty
    t = prev.get('deep', ''); return bool(Y.KEY) and (not t or datetime.fromisoformat(t.replace('Z', '+00:00')) < NOW - timedelta(hours=4))


def main():
    os.makedirs(OUT, exist_ok=True); prev, chk = {}, {}
    for n in ('videos-all.json', 'video-check.json'):
        try: j = json.load(open(os.path.join(PREV, n), encoding='utf-8')); prev, chk = (j, chk) if n == 'videos-all.json' else (prev, j)
        except Exception: pass
    pool = {x[0]: dict(i=x[0], t=x[1], c=x[2], d=x[3], s=x[4]) for x in prev.get('all', [])}; ok = Counter()
    jobs = [(k, f'playlist_id={p}{c[2:]}') for k, n, c in NEWS for p in ('UULF', 'UUSH')]
    slow = prev.get('slow', ''); due = not slow or datetime.fromisoformat(slow.replace('Z', '+00:00')) < NOW - timedelta(hours=3)   # public bodies post rarely: every three hours is plenty
    if due: jobs += [(k, 'channel_id=' + c) for k, n, c, m in LEARN]
    far = deep(prev)
    def one(j):
        q = Y.uploads('UC' + j[1][16:], j[1][12:16]) if far and 'playlist_id=' in j[1] else None
        if q: return j[0], True, q
        good, E = feed(j[1]); return j[0], good, [dict(e, s=int('UUSH' in j[1]) if 'playlist' in j[1] else e['s']) for e in E]
    with ThreadPoolExecutor(4) as ex: got = list(ex.map(one, jobs))
    for k, good, E in got:
        ok['ok' if good else 'no'] += 1
        for e in E: pool[e['i']] = dict(i=e['i'], t=e['t'], c=k, d=e['d'], s=e['s'])
    kinds = {k: 'news' for k, _, _ in NEWS}; kinds.update({k: 'learn' for k, _, _, _ in LEARN})
    edge = {'news': (NOW - timedelta(days=9)).isoformat()[:16], 'quiet': (NOW - timedelta(days=42)).isoformat()[:16], 'learn': (NOW - timedelta(days=120)).isoformat()[:16]}; pool = {i: dict(x, h=tidy(x['t'], x['c'])) for i, x in pool.items() if x['c'] in kinds and x['d'] >= edge['learn']}
    for x in pool.values(): x['m'] = mods_of(x['c'], x['h']) if fit(x['h'], kinds[x['c']] == 'news') and not (kinds[x['c']] == 'news' and NOT.search(x['t'])) else []
    # a clip stays nine days, or six weeks where fewer are made; public bodies' videos stay four months
    slow_m = {'comm', 'ag', 'hunger', 'wealth'}; pool = {i: x for i, x in pool.items() if x['d'] >= edge[kinds[x['c']]] or (x['d'] >= edge['quiet'] and slow_m & set(x['m']))}
    M = {m: sort_out([x for x in pool.values() if m in x['m'] and chk.get(x['i'], [200])[0] == 200], 46, 40) for m in IS}
    lessons = []
    try: lessons = [l.lstrip('+').split('|')[0] for l in open(os.path.join(HERE, '..', 'source', 'learn', 'lessons.txt'), encoding='utf-8') if l.strip() and l[0] not in '#@']
    except OSError: pass
    playable(chk, list(dict.fromkeys(x['i'] for a in M.values() for L in a.values() for x in L)), lessons, NOW.strftime('%Y%m%d'), 420)
    good = lambda x: chk.get(x['i'], [0])[0] == 200
    row = lambda x: [x['i'], x['h'], x['c'], x['d']]
    M = {m: {k: [row(x) for x in L if good(x)] for k, L in a.items()} for m, a in M.items()}
    # the front page: something from every module, newest first, news before background
    home = {}
    for k, cap in (('v', 24), ('s', 36)):
        out, seen, r = [], set(), 0
        while len(out) < cap and r < 12:
            for m in M:
                L = [x for x in M[m][k] if x[0] not in seen and kinds[x[2]] == 'news'] or [x for x in M[m][k] if x[0] not in seen]
                if L and len(out) < cap: seen.add(L[0][0]); out.append(L[0] + [m])
            r += 1
        home[k] = out
    live = {x[0] for a in M.values() for L in a.values() for x in L}; keep = live | set(lessons) | set(pool)
    bad = [i for i in lessons if chk.get(i, [200])[0] != 200]
    J = {'at': NOW.isoformat(timespec='minutes').replace('+00:00', 'Z'), 'slow': NOW.isoformat(timespec='minutes').replace('+00:00', 'Z') if due else slow, 'ch': {**{k: [n, 'news'] for k, n, _ in NEWS}, **{k: [n, 'learn'] for k, n, _, _ in LEARN}}, 'm': M, 'home': home, 'bad': bad}
    json.dump({'slow': J['slow'], 'deep': NOW.isoformat(timespec='minutes').replace('+00:00', 'Z') if far and not Y.off else prev.get('deep', ''), 'all': [[x['i'], x['t'], x['c'], x['d'], x['s']] for x in pool.values()]}, open(os.path.join(OUT, 'videos-all.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    json.dump(J, open(os.path.join(OUT, 'videos.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False); texts('videos-text.json', [e for _, _, E in got for e in E], live)
    json.dump({i: v for i, v in chk.items() if i in keep}, open(os.path.join(OUT, 'video-check.json'), 'w'), separators=(',', ':'))
    print(f"feeds {dict(ok)}; kept {len(pool)} videos, {sum(1 for x in pool.values() if x['m'])} in a module; lessons {len(lessons)}, not playable {bad}")
    for m, a in M.items(): print(f"{m:9s}{len(a['v'])} videos, {len(a['s'])} shorts |", '; '.join(f"{x[1][:60]} ({x[2]})" for x in a['v'][:4]), '| S:', '; '.join(f"{x[1][:50]} ({x[2]})" for x in a['s'][:3]))
    n = Counter(x[2] for a in M.values() for L in a.values() for x in L); print('channels:', dict(n.most_common()))
    return 0


if __name__ == '__main__': sys.exit(main())
