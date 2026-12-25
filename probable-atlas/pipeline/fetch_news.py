#!/usr/bin/env python3
"""Probable news: headlines from public feeds for the Atlas (economics and markets) and the Sports Lab, with whole articles from
the publishers that allow it.

Writes OUT_DIR/news-atlas.json and OUT_DIR/news-sports.json:
  {"asOf": ISO, "sources": [{"id", "name", "kind", "about", "n", "ok"}], "items": [{"id", "t", "u", "s", "src", "d", "x", "img", "tp", ...}]}
and OUT_DIR/news-full-atlas.json and news-full-sports.json (and news-full-gu-*.json with a Guardian key): {"a": {id: article}}, see fulltext.py.
A story is a headline, its link, the publisher, the time, the feed's own summary (trimmed) and the feed's picture. "fx" marks the
stories whose whole text is in the news-full file. Who is read, and on what terms, is in news_sources.py.
A feed that fails keeps its stories from the previous run (PREV_DIR), so one outage never empties the page.
Standard library only.
"""
import hashlib, html, json, os, re, sys, time, urllib.parse, urllib.request
from collections import Counter, namedtuple
from datetime import datetime, timedelta, timezone
from email.utils import parsedate_to_datetime
import xml.etree.ElementTree as ET
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fulltext as FT
import news_sources as SRC

OUT = os.environ.get('OUT_DIR', 'out')
PREV = os.environ.get('PREV_DIR', 'prev')
UA = 'ProbableNews/1.0 (portfolio project; +https://bsilva87921.github.io/)'
NOW = datetime.now(timezone.utc)

GOV = 'https://www.gov.uk/search/news-and-communications.atom?organisations[]='
DJ, NYT, CONV = 'https://feeds.content.dowjones.io/public/rss/', 'https://rss.nytimes.com/services/xml/rss/nyt/', 'https://theconversation.com/'
WB = 'https://search.worldbank.org/api/v2/news?format=json&rows=60&lang_exact=English&sort=lnchdt&order=desc'
# id, publisher, url (or a list of addresses to try in order), kind (official | outlet), topics the whole feed belongs to.
# Left out: BLS (refuses automated readers without a contact address), the IMF (rate-limits automated readers), AP and Reuters
# (no public feeds; both sell their text).
ATLAS_FEEDS = [
    ('fed-press', 'Federal Reserve', 'https://www.federalreserve.gov/feeds/press_all.xml', 'official', ['fed', 'policy']),
    ('fed-speech', 'Federal Reserve', 'https://www.federalreserve.gov/feeds/speeches.xml', 'official', ['fed', 'policy']),
    ('stlfed', 'St. Louis Fed', 'https://www.stlouisfed.org/rss/page%20resources/publications/blog-entries', 'official', ['growth', 'data']),
    ('ecb', 'European Central Bank', 'https://www.ecb.europa.eu/rss/press.xml', 'official', ['global', 'policy']),
    ('boc', 'Bank of Canada', 'https://www.bankofcanada.ca/content_type/press-releases/feed/', 'official', ['global', 'policy']),
    ('rba', 'Reserve Bank of Australia', 'https://www.rba.gov.au/rss/rss-cb-media-releases.xml', 'official', ['global', 'policy']),
    ('rba-speech', 'Reserve Bank of Australia', 'https://www.rba.gov.au/rss/rss-cb-speeches.xml', 'official', ['global', 'policy']),
    ('boe', 'Bank of England', 'https://www.bankofengland.co.uk/rss/news', 'official', ['global', 'policy']),
    ('bea', 'BEA', 'https://apps.bea.gov/rss/rss.xml', 'official', ['growth', 'data']),
    ('fdic', 'FDIC', 'https://public.govdelivery.com/topics/USFDIC_26/feed.rss', 'official', ['policy']),
    ('hmt', 'HM Treasury', GOV + 'hm-treasury', 'official', ['global', 'policy']),
    ('ec', 'European Commission', 'https://ec.europa.eu/commission/presscorner/api/rss?language=en&pagesize=60', 'official', ['global', 'policy']),
    ('wb', 'World Bank', WB, 'official', ['global', 'growth']),
    ('eia', 'EIA', 'https://www.eia.gov/rss/todayinenergy.xml', 'official', ['commodities']),
    ('wsj-econ', 'The Wall Street Journal', DJ + 'socialeconomyfeed', 'outlet', ['growth']),
    ('wsj-mkt', 'The Wall Street Journal', DJ + 'RSSMarketsMain', 'outlet', ['markets']),
    ('wsj-biz', 'The Wall Street Journal', DJ + 'WSJcomUSBusiness', 'outlet', []),
    ('nyt-econ', 'The New York Times', NYT + 'Economy.xml', 'outlet', ['growth']),
    ('nyt-biz', 'The New York Times', NYT + 'Business.xml', 'outlet', []),
    ('bbg-econ', 'Bloomberg', 'https://feeds.bloomberg.com/economics/news.rss', 'outlet', ['growth']),
    ('bbg-mkt', 'Bloomberg', 'https://feeds.bloomberg.com/markets/news.rss', 'outlet', ['markets']),
    ('bbg-crypto', 'Bloomberg', 'https://feeds.bloomberg.com/crypto/news.rss', 'outlet', ['crypto']),
    ('ft-econ', 'Financial Times', 'https://www.ft.com/global-economy?format=rss', 'outlet', ['global', 'growth']),
    ('ft-mkt', 'Financial Times', 'https://www.ft.com/markets?format=rss', 'outlet', ['markets']),
    ('ft-cmd', 'Financial Times', 'https://www.ft.com/commodities?format=rss', 'outlet', ['commodities']),
    ('eco-fin', 'The Economist', 'https://www.economist.com/finance-and-economics/rss.xml', 'outlet', ['growth']),
    ('cnbc-econ', 'CNBC', 'https://www.cnbc.com/id/20910258/device/rss/rss.html', 'outlet', ['growth']),
    ('cnbc-top', 'CNBC', 'https://www.cnbc.com/id/100003114/device/rss/rss.html', 'outlet', []),
    ('cnbc-fin', 'CNBC', 'https://www.cnbc.com/id/10000664/device/rss/rss.html', 'outlet', ['markets']),
    ('cnbc-mkt', 'CNBC', 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=20409666', 'outlet', ['markets', 'stocks']),
    ('cnbc-earn', 'CNBC', 'https://www.cnbc.com/id/15839135/device/rss/rss.html', 'outlet', ['earnings', 'stocks']),
    ('mw-top', 'MarketWatch', 'https://feeds.marketwatch.com/marketwatch/topstories', 'outlet', ['markets']),
    ('mw-bull', 'MarketWatch', 'https://feeds.marketwatch.com/marketwatch/bulletins', 'outlet', ['markets']),
    ('npr-econ', 'NPR', 'https://feeds.npr.org/1017/rss.xml', 'outlet', ['growth']),
    ('pbs-econ', 'PBS News', 'https://www.pbs.org/newshour/feeds/rss/economy', 'outlet', ['growth']),
    ('bbc-biz', 'BBC', 'https://feeds.bbci.co.uk/news/business/rss.xml', 'outlet', []),
    ('guardian-econ', 'The Guardian', 'https://www.theguardian.com/business/economics/rss', 'outlet', ['growth']),
    ('coindesk', 'CoinDesk', 'https://www.coindesk.com/arc/outboundfeeds/rss/', 'outlet', ['crypto']),
    ('conv-us', 'The Conversation', CONV + 'us/business/articles.atom', 'outlet', []),
    ('conv-uk', 'The Conversation', CONV + 'uk/business/articles.atom', 'outlet', []),
    ('conv-ca', 'The Conversation', CONV + 'ca/business/articles.atom', 'outlet', []),
    ('conv-au', 'The Conversation', CONV + 'au/business/articles.atom', 'outlet', []),
]
# what a story must mention to belong, for feeds that cover much more than the economy and markets
ECON = r'\b(econom|inflation|prices?|gdp|growth|recession|tariffs?|trade|exports?|imports?|jobs?|wages?|labou?r|unemploy|interest rates?|central bank|federal reserve|fed\b|bank(s|ing)?|budget|deficit|debt|tax(es)?|fiscal|investment|investors?|stocks?|markets?|shares|bonds?|currenc|dollar|euro|crypto|bitcoin|oil|gas|energy|housing|mortgage|financ|fund|industr|manufactur|supply chain|consumer|spending|productivity|pension|insur|competition|merger|antitrust|state aid|single market)'
ATLAS_GATE = {x: re.compile(ECON, re.I) for x in ('ec', 'wb', 'conv-us', 'conv-uk', 'conv-ca', 'conv-au', 'hmt', 'wsj-biz', 'nyt-biz', 'cnbc-top', 'fdic')}
# topic rules on headline + summary; the page groups these into its filters
RULES = {
    'fed': r'\b(fed|federal reserve|fomc|powell|rate cuts?|rate hikes?|interest rates?|central bank)\b',
    'inflation': r'\b(inflation|cpi|pce|consumer prices|price index|deflation|disinflation)\b',
    'jobs': r'\b(jobs?|payrolls?|unemployment|jobless|labou?r market|hiring|layoffs?|wages?)\b',
    'growth': r'\b(gdp|recession|economic growth|economy|economies|slowdown|soft landing)\b',
    'trade': r'\b(tariffs?|trade war|trade deal|exports?|imports?|sanctions)\b',
    'global': r'\b(china|chinese|europe|euro ?zone|ecb|japan|boj|imf|world bank|emerging markets?|india|britain|bank of england|germany|opec)\b',
    'stocks': r'\b(stocks?|s&p|nasdaq|dow|shares|equit(y|ies)|wall street|rally|sell-?off|ipo)\b',
    'bonds': r'\b(treasur(y|ies)|bonds?|yields?|10-year|credit spreads?|debt)\b',
    'commodities': r'\b(oil|crude|brent|gold|silver|copper|natural gas|commodit(y|ies)|wheat|opec)\b',
    'crypto': r'\b(bitcoin|crypto|ether(eum)?|stablecoins?|blockchain|btc)\b',
    'earnings': r'\b(earnings|quarterly (results|profit)|revenue|profit|guidance|eps|beats|misses)\b',
    'currency': r'\b(dollar|yen|euro|yuan|sterling|currenc(y|ies)|forex)\b',
}
RULES = {k: re.compile(v, re.I) for k, v in RULES.items()}
# publishers that may ask readers to subscribe
PAYWALLED = {'Financial Times', 'The Wall Street Journal', 'The New York Times', 'Bloomberg', 'The Economist', 'The Washington Post', 'The Athletic', 'STAT', 'Science', 'Scientific American', 'MIT Technology Review', 'MarketWatch', 'Nature'}

# Sports Lab leagues: id, ESPN path, label (tennis, golf and MMA included)
LEAGUES = [('nfl', 'football/nfl', 'NFL'), ('ncaaf', 'football/college-football', 'NCAAF'), ('mlb', 'baseball/mlb', 'MLB'), ('nba', 'basketball/nba', 'NBA'),
           ('wnba', 'basketball/wnba', 'WNBA'), ('nhl', 'hockey/nhl', 'NHL'), ('epl', 'soccer/eng.1', 'Premier League'), ('laliga', 'soccer/esp.1', 'LaLiga'),
           ('seriea', 'soccer/ita.1', 'Serie A'), ('bund', 'soccer/ger.1', 'Bundesliga'), ('ligue1', 'soccer/fra.1', 'Ligue 1'), ('mls', 'soccer/usa.1', 'MLS'),
           ('ucl', 'soccer/uefa.champions', 'Champions League'), ('tennis', 'tennis/atp', 'Tennis'), ('golf', 'golf/pga', 'Golf'), ('ufc', 'mma/ufc', 'UFC')]

NO_HOTLINK = re.compile(r'investing\.com/', re.I)
LABEL = {lg: label for lg, _, label in LEAGUES}

# Other sports outlets: id, publisher, url (or addresses to try in order), league id or 'soccer' (sorted into the lab's
# leagues by competition and club names), paywalled. Feeds that stop answering are simply skipped.
SPORTS_FEEDS = [
    ('cbs-nfl', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/nfl/', 'nfl', False),
    ('cbs-ncaaf', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/college-football/', 'ncaaf', False),
    ('cbs-mlb', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/mlb/', 'mlb', False),
    ('cbs-nba', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/nba/', 'nba', False),
    ('cbs-wnba', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/wnba/', 'wnba', False),
    ('cbs-nhl', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/nhl/', 'nhl', False),
    ('cbs-soccer', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/soccer/', 'soccer', False),
    ('cbs-golf', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/golf/', 'golf', False),
    ('cbs-mma', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/mma/', 'ufc', False),
    ('cbs-tennis', 'CBS Sports', 'https://www.cbssports.com/rss/headlines/tennis/', 'tennis', False),
    ('bbc-epl', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/football/premier-league/rss.xml', 'epl', False),
    ('bbc-ucl', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/football/champions-league/rss.xml', 'ucl', False),
    ('bbc-euro', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/football/european/rss.xml', 'soccer', False),
    ('bbc-nfl', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/american-football/rss.xml', 'nfl', False),
    ('bbc-nba', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/basketball/rss.xml', 'nba', False),
    ('bbc-tennis', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/tennis/rss.xml', 'tennis', False),
    ('bbc-golf', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/golf/rss.xml', 'golf', False),
    ('bbc-mma', 'BBC Sport', 'https://feeds.bbci.co.uk/sport/mixed-martial-arts/rss.xml', 'ufc', False),
    ('sky-epl', 'Sky Sports', 'https://www.skysports.com/rss/11661', 'epl', False),
    ('sky-football', 'Sky Sports', 'https://www.skysports.com/rss/11095', 'soccer', False),
    ('sky-nfl', 'Sky Sports', 'https://www.skysports.com/rss/12118', 'nfl', False),
    ('sky-tennis', 'Sky Sports', 'https://www.skysports.com/rss/12110', 'tennis', False),
    ('sky-golf', 'Sky Sports', 'https://www.skysports.com/rss/12176', 'golf', False),
    ('gu-epl', 'The Guardian', 'https://www.theguardian.com/football/premierleague/rss', 'epl', False),
    ('gu-ucl', 'The Guardian', 'https://www.theguardian.com/football/championsleague/rss', 'ucl', False),
    ('gu-laliga', 'The Guardian', 'https://www.theguardian.com/football/laligafootball/rss', 'laliga', False),
    ('gu-seriea', 'The Guardian', 'https://www.theguardian.com/football/serieafootball/rss', 'seriea', False),
    ('gu-bund', 'The Guardian', 'https://www.theguardian.com/football/bundesligafootball/rss', 'bund', False),
    ('gu-ligue1', 'The Guardian', 'https://www.theguardian.com/football/ligue1football/rss', 'ligue1', False),
    ('gu-mls', 'The Guardian', 'https://www.theguardian.com/football/mls/rss', 'mls', False),
    ('gu-nfl', 'The Guardian', 'https://www.theguardian.com/sport/nfl/rss', 'nfl', False),
    ('gu-nba', 'The Guardian', 'https://www.theguardian.com/sport/nba/rss', 'nba', False),
    ('gu-mlb', 'The Guardian', ['https://www.theguardian.com/sport/mlb/rss', 'https://www.theguardian.com/sport/baseball/rss'], 'mlb', False),
    ('gu-tennis', 'The Guardian', 'https://www.theguardian.com/sport/tennis/rss', 'tennis', False),
    ('gu-golf', 'The Guardian', 'https://www.theguardian.com/sport/golf/rss', 'golf', False),
    ('mlb-com', 'MLB.com', 'https://www.mlb.com/feeds/news/rss.xml', 'mlb', False),
    ('ath-nfl', 'The Athletic', 'https://www.nytimes.com/athletic/rss/nfl/', 'nfl', True),
    ('ath-nba', 'The Athletic', 'https://www.nytimes.com/athletic/rss/nba/', 'nba', True),
    ('ath-mlb', 'The Athletic', 'https://www.nytimes.com/athletic/rss/mlb/', 'mlb', True),
    ('ath-nhl', 'The Athletic', 'https://www.nytimes.com/athletic/rss/nhl/', 'nhl', True),
    ('ath-ncaaf', 'The Athletic', 'https://www.nytimes.com/athletic/rss/college-football/', 'ncaaf', True),
    ('ath-epl', 'The Athletic', 'https://www.nytimes.com/athletic/rss/premier-league/', 'epl', True),
    ('mmaf', 'MMA Fighting', ['https://www.mmafighting.com/rss/index.xml', 'https://www.mmafighting.com/rss/current'], 'ufc', False),
]
# soccer stories from general feeds: the competition named first wins, then the clubs (2025-26 top flights)
SOCCER = [(lg, re.compile(rx, re.I)) for lg, rx in [
    ('ucl', r'champions league|\bucl\b'),
    ('epl', r'premier league|arsenal|aston villa|bournemouth|brentford|brighton|burnley|chelsea|crystal palace|everton|fulham|leeds|liverpool|manchester city|man city|manchester united|man utd|man united|newcastle|nottingham forest|sunderland|tottenham|spurs|west ham|wolves|wolverhampton'),
    ('laliga', r'la ?liga|real madrid|barcelona|barça|barca\b|atl[eé]tico|sevilla|real sociedad|villarreal|real betis|athletic club|athletic bilbao|valencia|girona|celta|osasuna|mallorca|getafe|rayo vallecano|espanyol|alav[eé]s|elche|levante|real oviedo'),
    ('seriea', r'serie a|juventus|inter milan|internazionale|ac milan|napoli|\broma\b|lazio|atalanta|fiorentina|bologna|torino|udinese|genoa|lecce|cagliari|parma|hellas verona|sassuolo|cremonese'),
    ('bund', r'bundesliga|bayern|dortmund|leipzig|leverkusen|eintracht frankfurt|vfb stuttgart|wolfsburg|freiburg|mainz|gladbach|hoffenheim|werder bremen|union berlin|augsburg|heidenheim|st\.? pauli|hamburger sv|cologne|k[oö]ln'),
    ('ligue1', r'ligue 1|paris saint-germain|\bpsg\b|marseille|\blyon\b|as monaco|\blille\b|stade rennais|\brennes\b|nantes|strasbourg|toulouse|auxerre|le havre|lorient|paris fc'),
    ('mls', r'\bmls\b|inter miami|la galaxy|\blafc\b|sounders|atlanta united|red bulls|nycfc|columbus crew|fc cincinnati|orlando city|philadelphia union|toronto fc|whitecaps|portland timbers|austin fc|nashville sc|charlotte fc|st\.? louis city|real salt lake|minnesota united|sporting kansas city|houston dynamo|colorado rapids|earthquakes|chicago fire|d\.?c\.? united|new england revolution|cf montr[eé]al|san diego fc'),
]]
NBA_RE = re.compile(r'\bnba\b|hawks|celtics|brooklyn nets|hornets|chicago bulls|cavaliers|mavericks|nuggets|pistons|warriors|rockets|pacers|clippers|lakers|grizzlies|miami heat|bucks|timberwolves|pelicans|knicks|thunder|orlando magic|76ers|sixers|phoenix suns|trail blazers|sacramento kings|san antonio spurs|raptors|utah jazz|wizards|wembanyama|lebron', re.I)
FANTASY = re.compile(r'\bfantasy\b', re.I)


# whole articles about sport that may be shown here: The Conversation's sports pages
SPORT_FULL = [('conv-sports', CONV + 'topics/sports-4768/articles.atom'), ('conv-sport', CONV + 'topics/sport-480/articles.atom'), ('conv-football', CONV + 'topics/football-482/articles.atom'), ('conv-nfl', CONV + 'topics/american-football-4974/articles.atom')]
SPORT_OF = [(lg, re.compile(rx, re.I)) for lg, rx in [('wnba', r'\bwnba\b'), ('ncaaf', r'college football|college athlet'), ('nfl', r'\bnfl\b|super bowl|american football|quarterback'), ('nba', r'\bnba\b'), ('mlb', r'\bmlb\b|baseball|world series'), ('nhl', r'\bnhl\b|ice hockey|stanley cup'), ('tennis', r'\btennis\b|wimbledon'), ('golf', r'\bgolf'), ('ufc', r'\bufc\b|\bmma\b|mixed martial')]]


def soccer_league(text):
    for lg, rx in SOCCER:
        if rx.search(text):
            return lg
    return None


NS = {'media': 'http://search.yahoo.com/mrss/', 'content': 'http://purl.org/rss/1.0/modules/content/', 'atom': 'http://www.w3.org/2005/Atom', 'dc': 'http://purl.org/dc/elements/1.1/'}


def get(url, timeout=25):
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept': 'application/rss+xml, application/atom+xml, application/xml, application/json, text/xml, */*'})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def clean(s, n=280):
    s = html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))
    s = re.sub(r'The post .{0,160} appeared first on .{0,80}$', '', s.strip())
    s = re.sub(r'\s+', ' ', s).strip()
    s = re.sub(r'(Continue reading|Read more|Click here).*$', '', s, flags=re.I).strip()
    if len(s) > n:
        s = s[:n].rsplit(' ', 1)[0].rstrip(',;:.-') + '…'
    return s


def when(s):
    if not s:
        return None
    s = s.strip()
    try:
        d = parsedate_to_datetime(s)
    except Exception:
        try:
            d = datetime.fromisoformat(s.replace('Z', '+00:00'))
        except Exception:
            return None
    if d.tzinfo is None:
        d = d.replace(tzinfo=timezone.utc)
    d = d.astimezone(timezone.utc)
    return None if d > NOW + timedelta(hours=2) else d


def sharper(u):
    # the BBC's image server serves any of its standard widths from the same path
    return re.sub(r'(ichef\.bbci\.co\.uk/(?:ace|news)/(?:standard|ws)/)\d+/', r'\g<1>800/', u) if u else u


def img_of(el, desc):
    best, bw = None, -1
    for tag in ('media:content', 'media:thumbnail'):
        for m in el.findall(tag, NS):
            u, typ, w = m.get('url'), (m.get('type') or m.get('medium') or ''), m.get('width')
            wi = int(w) if w and w.isdigit() else 0
            if u and u.startswith('http') and ('image' in typ or not typ or re.search(r'\.(jpe?g|png|webp)', u, re.I)) and not (w and wi < 120) and wi > bw:
                best, bw = u, wi
    if best:
        return sharper(best)
    for m in el.findall('media:group/media:content', NS):
        if m.get('url', '').startswith('http'):
            return m.get('url')
    e = el.find('enclosure')
    if e is not None and (e.get('type') or '').startswith('image') and (e.get('url') or '').startswith('http'):
        return e.get('url')
    m = re.search(r'<img[^>]+src=["\'](https?://[^"\']+)', desc or '')
    if m and not re.search(r'(pixel|1x1|feeds\.feedburner|tracking)', m.group(1), re.I):
        return html.unescape(m.group(1))
    return None


def tidy_xml(raw):
    """Feeds are sometimes not quite XML: HTML names for characters, stray control characters, blank lines before the first tag."""
    s = raw.decode('utf-8', 'replace') if isinstance(raw, bytes) else raw
    s = re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f]', '', s).lstrip('\ufeff \t\r\n')
    s = re.sub(r'&(?!(?:amp|lt|gt|quot|apos);)([A-Za-z][A-Za-z0-9]*);', lambda m: html.unescape(m[0]) if html.unescape(m[0]) != m[0] else '&amp;' + m[1] + ';', s)
    s = re.sub(r'&(?!#?[A-Za-z0-9]+;)', '&amp;', s)   # a bare "and" sign
    return re.sub(r'^<\?xml[^>]*\?>', '', s).encode('utf-8')


def feed_root(raw):
    raw = re.sub(rb'\sxmlns=["\']http://purl\.org/rss/1\.0/["\']', b'', raw)   # RSS 1.0 puts every tag in a namespace
    try:
        return ET.fromstring(raw)
    except ET.ParseError:
        return ET.fromstring(tidy_xml(raw))


# a story as a feed gives it: headline, link, summary, time, picture, the article's HTML when the feed carries it, byline, categories
Row = namedtuple('Row', 't u desc d img body by cats')


def loose(raw):
    """Items from a feed too broken for an XML reader: each tag is found by its name."""
    s, out = raw.decode('utf-8', 'replace'), []
    def tag(x, name):
        m = re.search(rf'<{name}\b[^>]*>(.*?)</{name}>', x, re.S | re.I)
        if not m: return ''
        v = m[1].strip(); c = re.fullmatch(r'<!\[CDATA\[(.*?)\]\]>', v, re.S)
        return c[1].strip() if c else html.unescape(v)
    for x in re.findall(r'<item\b[^>]*>.*?</item>', s, re.S | re.I):
        desc, body = tag(x, 'description'), tag(x, 'content:encoded')
        im = re.search(r'<(?:media:content|media:thumbnail|enclosure)[^>]+url=["\']([^"\']+\.(?:jpe?g|png|webp)[^"\']*)', x, re.I) or re.search(r'<img[^>]+src=["\'](https?://[^"\']+)', body or desc)
        out.append(Row(html.unescape(tag(x, 'title')), tag(x, 'link') or tag(x, 'guid'), desc or body, when(tag(x, 'pubDate') or tag(x, 'dc:date')), html.unescape(im[1]) if im else None, body, tag(x, 'dc:creator'), re.findall(r'<category[^>]*>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?</category>', x, re.S)))
    return out


def worldbank(raw):
    j, out = json.loads(raw), []
    g = lambda v: (v.get('cdata!') if isinstance(v, dict) else v) or ''
    for d in (j.get('documents') or {}).values():
        if not isinstance(d, dict) or not d.get('url'): continue
        kind = g(d.get('conttype'))
        if kind not in ('Press Release', 'Feature Story', 'Speeches and Transcripts', 'Statement', 'Factsheet', 'Results', 'Results Briefs', 'Blogs', 'Immersive Story', 'Story'): continue
        body = g(d.get('content')); u = d['url'].replace('http://', 'https://')
        out.append(Row(g(d.get('title')), u, g(d.get('descr')) or body[:400], when(d.get('lnchdt')), None, body, '', [kind]))
    return out


def parse_feed(raw):
    if raw.lstrip()[:1] == b'{': return worldbank(raw)
    try: root = feed_root(raw)
    except ET.ParseError:
        out = loose(raw)
        if out: return out
        raise
    out = []
    txt = lambda e: re.sub(r'\s+', ' ', ''.join(e.itertext())).strip() if e is not None else ''
    items = list(root.iter('item'))
    if items or root.find('channel') is not None:
        for it in items:
            t, u = txt(it.find('title')), (it.findtext('link') or '').strip() or (it.findtext('guid') or '').strip()
            body = it.findtext('content:encoded', namespaces=NS) or ''; desc = it.findtext('description') or body
            d = when(it.findtext('pubDate') or it.findtext('dc:date', namespaces=NS))
            out.append(Row(t, u, desc, d, img_of(it, desc + body), body or desc, '; '.join(x.text.strip() for x in it.findall('dc:creator', NS) if x.text) or (it.findtext('author') or ''), [txt(c) for c in it.findall('category')]))
    else:  # Atom
        for en in root.findall('atom:entry', NS):
            u = ''
            for l in en.findall('atom:link', NS):
                if l.get('rel', 'alternate') == 'alternate' and l.get('href'):
                    u = l.get('href'); break
            body = en.findtext('atom:content', namespaces=NS) or ''; desc = en.findtext('atom:summary', namespaces=NS) or body
            d = when(en.findtext('atom:published', namespaces=NS) or en.findtext('atom:updated', namespaces=NS))
            out.append(Row(txt(en.find('atom:title', NS)), u, desc, d, img_of(en, desc + body), body, '; '.join(x.text.strip() for x in en.findall('atom:author/atom:name', NS) if x.text), [c.get('term', '') for c in en.findall('atom:category', NS)]))
    return out


def topics_of(text, base):
    tp = list(base)
    for k, rx in RULES.items():
        if k not in tp and rx.search(text):
            tp.append(k)
    return tp


# headlines that are not news about the subject: advice columns, letters, cartoons, galleries, puzzles, holiday filler
SOFT = re.compile(r"\b(moneyist|cartoons?|in pictures|slideshow|photos? of the (day|week)|image of the day|quiz|crossword|horoscope|wordle|recipes?|secret santa|norad|santa|father christmas|gift guide|best deals|sponsored|podcast|newsletter|inside science|top 10 stories|daily news \d|weekly meetings|(top|weekly|commission) (events|agenda|appointments)|calendar of|most[- ]read|editors[\u2019'] picks|favou?rite stories)\b|\| letters?$|^apod\b|^(watch|video|listen|live|opinion|editorial|commentary|letters?|column|review|quiz|podcast)\s*[:|]|hurricane season (runs|begins|starts|officially)|no tropical cyclones", re.I)
ADVICE = re.compile(r"^[\u2018\u201c'\"]?(i|i[\u2019']m|i[\u2019']ve|my|we|we[\u2019']re|our)\s.*\?$|^(is it (fair|ok|okay|wrong|rude|wise|too late)|should (i|you|we)|can i|am i|do i|how (do|can|should) i|what should i)\b.*\?$|\bdo this\b.*\b(before|when) you\b", re.I)   # an advice column
FOREIGN = re.compile(r'\b(dans|aux|pour|avec|rapport de|situation humanitaire|janvier|f[e\u00e9]vrier|d[e\u00e9]cembre|informe|para|una|por|uma|n[a\u00e3]o|und|nicht)\b', re.I)
# opinion pages, left out for every publisher alike, and pages that are not articles
OPINION = re.compile(r'/(opinions?|commentisfree|commentary|editorials?|op-?eds?|columns?|columnists?|letters|leaders|by-invitation|voices|perspectives?|viewpoints?|guest-essays?|premium/opinion|in_focus|restoring-america|beltway-confidential|community-family|videos?|audio|podcasts?|live-updates|picture-gallery|newsletters?)(/|$)', re.I)
OPCAT = re.compile(r'^(opinions?|commentary|editorials?|op-?ed|columns?|letters|podcasts?|videos?|newsletters?)$', re.I)


def soft(t, u='', cats=()):
    """True for a story to leave out: opinion, advice, filler, too short to say anything, or not in English."""
    return bool(SOFT.search(t) or ADVICE.search(t) or OPINION.search(urllib.parse.urlparse(u).path if u else '') or any(OPCAT.match(c.strip()) for c in cats)) or len(t.split()) < 4 or len(FOREIGN.findall(t)) >= 1


def iid(u, t):
    return hashlib.sha1((u or t).encode('utf-8')).hexdigest()[:12]


def previous(name):
    try:
        with open(os.path.join(PREV, name), encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return {'items': [], 'sources': []}


def rows_of(url):
    """A feed's stories, from the first of its addresses that answers."""
    err = None
    for cand in ([url] if isinstance(url, str) else url):
        try:
            r = parse_feed(fetch_once(cand))
            if r: return r
        except Exception as e:
            err = e
    raise err or ValueError('empty feed')


ONCE = {}


def fetch_once(url, timeout=25):
    """The same feed serves several lists: read it once a run."""
    if url not in ONCE:
        try: ONCE[url] = get(url, timeout)
        except Exception as e: ONCE[url] = e
    if isinstance(ONCE[url], Exception): raise ONCE[url]
    return ONCE[url]


def story(r, fid, name, kind, tp):
    """One list entry from a feed row, or None when it is not news."""
    t = re.sub(r'\s+\d{6,}$', '', clean(r.t, 200)); t = re.sub(r'^(STAT\+|WATCH|EXCLUSIVE|Press [Rr]elease)\s*[:-]\s*', '', t)
    if not t or not r.u.startswith('http') or soft(t, r.u, r.cats): return None
    x = clean(r.desc)
    if x.lower().startswith(t.lower()[:40]): x = clean(x[len(t):]) if len(x) > len(t) + 20 else ''
    it = {'id': iid(r.u, t), 't': t, 'u': r.u, 's': name, 'src': fid, 'k': kind, 'd': (r.d or NOW).isoformat(timespec='seconds'), 'x': x, 'img': None if r.img and NO_HOTLINK.search(r.img) else r.img, 'tp': tp(t + ' ' + x)}
    if name in PAYWALLED: it['pw'] = True
    if SRC.policy(name):
        by = FT.clean_by(r.by, name)
        if by: it['by'] = by
        if r.body: it['_h'] = r.body
    return it


def finish(items, keep_days, cap, official_days=21, official_cap=40, per=None, each=22):
    """Newest first, nothing twice, nothing stale. Publishers that share whole articles keep theirs longer, up to their own limit."""
    seen, out, full, n = set(), [], [], Counter()
    for it in sorted(items, key=lambda x: x.get('d') or '', reverse=True):
        k = re.sub(r'[^a-z0-9]+', '', (it.get('t') or '').lower())[:80]
        if not it.get('t') or not it.get('u') or it['u'] in seen or k in seen: continue
        pol = SRC.policy(it['s']); shared = pol and pol['how'] != 'guardian'
        days = official_days if shared or it.get('k') == 'official' else keep_days
        if it.get('d') and it['d'] < (NOW - timedelta(days=days)).isoformat(): continue
        if n[it['s']] >= (per or {}).get(it['s'], pol['cap'] if shared else each): continue
        n[it['s']] += 1; seen.add(it['u']); seen.add(k)
        (full if shared else out).append(it)
    return sorted(out[:cap] + full[:official_cap], key=lambda x: x.get('d') or '', reverse=True)


PREV_TEXT = {}


def previous_text():
    """Every article text saved by the last run, by story."""
    if not PREV_TEXT and os.path.isdir(PREV):
        for f in os.listdir(PREV):
            if f.startswith('news-full-') and not f.startswith('news-full-gu'): PREV_TEXT.update((previous(f) or {}).get('a') or {})
    return PREV_TEXT


def save(name, j):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        json.dump(j, f, ensure_ascii=False, separators=(',', ':'))


def whole_only(items):
    """Publishers that share whole articles are listed when the text is there; without it, only official sources stay as headlines."""
    return [it for it in items if it.get('fx') or it.get('k') == 'official' or not SRC.policy(it['s']) or it['s'] == 'The Guardian']


def mostly(items, floor=20, ratio=.67):
    """Most of a list should be readable right here, so headlines from publishers that keep their articles on their own site never
    outnumber the whole articles: about two for every three, publishers taking turns, newest first. A quiet list keeps at least
    `floor` headlines, so the news is never missing."""
    full = [i for i in items if i.get('fx')]; heads = [i for i in items if not i.get('fx')]
    turn = Counter(); ranked = []
    for i in heads: turn[i['s']] += 1; ranked.append((turn[i['s']], i))
    ranked.sort(key=lambda p: p[1].get('d') or '', reverse=True); ranked.sort(key=lambda p: (p[0] - 1) // 2)
    keep = [i for _, i in ranked[:max(floor, round(len(full) * ratio))]]
    return sorted(full + keep, key=lambda x: x.get('d') or '', reverse=True)


def sources_row(fid, name, kind, n, ok):
    return {'id': fid, 'name': name, 'kind': kind, 'about': SRC.ABOUT.get(name, ''), 'n': n, 'ok': ok, **({'full': 1} if SRC.policy(name) and SRC.policy(name)['how'] != 'guardian' else {})}


def gather(feeds, prev, topics, gates):
    """All feeds of one list: (stories, sources). A feed that fails keeps its stories from the last run."""
    items, sources = [], []
    for fid, name, url, kind, base in feeds:
        if not SRC.allowed(name): continue
        try:
            n = 0; g = gates.get(fid)
            for r in rows_of(url)[:60]:
                it = story(r, fid, name, kind, lambda x: topics(x, base))
                if not it or (g and not g.search(it['t'] + ' ' + it['x'])): continue
                items.append(it); n += 1
            sources.append(sources_row(fid, name, kind, n, True)); print(f'  {fid:14s} {n:3d} items')
        except Exception as e:
            old = [{k: v for k, v in it.items() if k not in ('body', 'full', 'credit')} for it in prev.get('items', []) if it.get('src') == fid]
            items.extend(old); sources.append(sources_row(fid, name, kind, len(old), False))
            print(f'  {fid:14s} failed ({type(e).__name__}: {str(e)[:80]}); kept {len(old)} previous')
    return items, sources


def atlas(gu):
    prev = previous('news-atlas.json')
    items, sources = gather(ATLAS_FEEDS, prev, topics_of, ATLAS_GATE)
    items = gu.merge('atlas', items, prev, 'guardian-econ', lambda x: topics_of(x, ['growth']))
    out = finish(items, 5, 160, 24, 130, {'CoinDesk': 8, 'MarketWatch': 8, 'The Economist': 8, 'The Conversation': 16}, 16)
    recs = FT.attach(out, previous_text(), fetch_once, 80)
    return {'asOf': NOW.isoformat(timespec='seconds'), 'sources': sources, 'items': mostly(whole_only(out), 30)}, recs


# ---------- The Guardian, once there is a key (repository secret GUARDIAN_API_KEY) ----------
class Guardian:
    """Guardian stories with their text. Read at most once in 50 minutes, because the free key allows 500 calls a day. Its terms allow
    a copy for 24 hours, so the text sits in its own file (news-full-<tag>.json), with an expiry on every article, which the site
    never stores on a reader's device."""
    def __init__(self, tag, jobs):
        self.tag, self.rows, self.text, self.keep, self.at = tag, {}, {}, False, NOW.isoformat(timespec='seconds')
        key = os.environ.get('GUARDIAN_API_KEY', '').strip(); self.on = bool(key) and not SRC.COMMERCIAL
        if not self.on: return
        p = previous(f'news-full-{tag}.json')
        if p.get('at') and datetime.fromisoformat(p['at']) > NOW - timedelta(minutes=50):
            self.keep, self.at, self.text = True, p['at'], {k: v for k, v in (p.get('a') or {}).items() if v.get('exp', '') > self.at}
        else: self.rows = FT.guardian(key, jobs)

    def merge(self, k, items, prev, fid, tp, extra=None):
        """Swaps the feed's Guardian headlines for the same stories with their text."""
        if not self.on: return items
        if self.keep: out = [i for i in prev.get('items', []) if i.get('ff') == self.tag and i['id'] in self.text]
        else:
            out = []
            for r in self.rows.get(k) or []:
                it = story(Row(r['t'], r['u'], r['x'], when(r['d']), r['img'], '', '', []), fid, 'The Guardian', 'outlet', tp)
                if not it or (extra and not extra(it, r)): continue
                if r['by']: it['by'] = r['by']
                t = FT.guardian_text(it, r['_h'], r['_exp'])
                if t: self.text[it['id']] = t; it['fx'] = 1; it['ff'] = self.tag; it['rt'] = FT.minutes(t['b'])
                out.append(it)
        have = {i['u'] for i in out}
        return out + [i for i in items if i['u'] not in have]

    def save(self):
        if self.on: save(f'news-full-{self.tag}.json', {'at': self.at, 'a': self.text})


GU_LEAGUE = {'sport/nfl': 'nfl', 'sport/nba': 'nba', 'sport/mlb': 'mlb', 'sport/nhl': 'nhl', 'sport/wnba': 'wnba', 'sport/tennis': 'tennis', 'sport/golf': 'golf', 'sport/ufc': 'ufc', 'sport/mma': 'ufc', 'sport/college-football': 'ncaaf',
             'football/premierleague': 'epl', 'football/championsleague': 'ucl', 'football/laligafootball': 'laliga', 'football/serieafootball': 'seriea', 'football/bundesligafootball': 'bund', 'football/ligue1football': 'ligue1', 'football/mls': 'mls'}


def in_league(it, r):
    lg = next((GU_LEAGUE[t] for t in r.get('tags', []) if t in GU_LEAGUE), None)
    if not lg: return False
    it.update(lg=lg, lgName=LABEL.get(lg, lg), tm=[], pl=[], tp=[lg]); return True


def sports(gu):
    prev = previous('news-sports.json')
    items, sources = [], []
    for lg, path, label in LEAGUES:
        try:
            j = json.loads(get(f'https://site.api.espn.com/apis/site/v2/sports/{path}/news?limit=30'))
            n = 0
            for a in j.get('articles', []):
                t = (a.get('headline') or '').strip()
                u = (((a.get('links') or {}).get('web') or {}).get('href') or '').strip()
                if not t or not u.startswith('http') or a.get('type') == 'Media' and not a.get('description'):
                    continue
                if FANTASY.search(t + ' ' + (a.get('description') or '')):
                    continue
                ims = [i for i in (a.get('images') or []) if (i.get('url') or '').startswith('http')]
                im = next((i['url'] for i in ims if (i.get('width') or 0) >= 400), ims[0]['url'] if ims else None)
                teams = [c.get('description') for c in (a.get('categories') or []) if c.get('type') == 'team' and c.get('description')]
                athletes = [c.get('description') for c in (a.get('categories') or []) if c.get('type') == 'athlete' and c.get('description')][:4]
                d = when(a.get('published') or a.get('lastModified'))
                items.append({'id': iid(u, t), 't': clean(t, 200), 'u': u, 's': 'ESPN', 'src': 'espn-' + lg, 'k': 'outlet', 'd': (d or NOW).isoformat(timespec='seconds'),
                              'x': '' if clean(a.get('description') or '').lower() == clean(t, 200).lower() else clean(a.get('description') or ''), 'img': im, 'lg': lg, 'lgName': label, 'tm': teams[:4], 'pl': athletes, 'tp': [lg]})
                n += 1
            sources.append({'id': 'espn-' + lg, 'name': 'ESPN', 'kind': 'outlet', 'n': n, 'ok': True})
            print(f'  espn {lg:7s} {n:3d} items')
        except Exception as e:
            old = [it for it in prev.get('items', []) if it.get('src') == 'espn-' + lg]
            items.extend(old)
            sources.append({'id': 'espn-' + lg, 'name': 'ESPN', 'kind': 'outlet', 'n': len(old), 'ok': False})
            print(f'  espn {lg:7s} failed ({type(e).__name__}: {str(e)[:80]}); kept {len(old)} previous')
        time.sleep(0.25)
    for fid, name, url, lg0, paywall in SPORTS_FEEDS:
        try:
            rows, err = None, None
            for cand in ([url] if isinstance(url, str) else url):
                try:
                    rows = parse_feed(get(cand))
                    if rows:
                        break
                except Exception as e:
                    err = e
            if not rows:
                raise err or ValueError('empty feed')
            n = 0
            for t, u, desc, d, im in (r[:5] for r in rows[:30]):
                if not t or not u.startswith('http') or OPINION.search(urllib.parse.urlparse(u).path):
                    continue
                t = re.sub(r'\s+\d{6,}$', '', t)
                x = clean(desc)
                if x.lower().startswith(t.lower()[:40]):
                    x = clean(x[len(t):]) if len(x) > len(t) + 20 else ''
                text = t + ' ' + x
                if FANTASY.search(text):
                    continue
                lg = soccer_league(text) if lg0 == 'soccer' else lg0
                if not lg or (fid == 'bbc-nba' and not NBA_RE.search(text)):
                    continue
                if im and NO_HOTLINK.search(im):
                    im = None
                it = {'id': iid(u, t), 't': clean(t, 200), 'u': u, 's': name, 'src': fid, 'k': 'outlet', 'd': (d or NOW).isoformat(timespec='seconds'),
                      'x': x, 'img': im, 'lg': lg, 'lgName': LABEL.get(lg, lg), 'tm': [], 'pl': [], 'tp': [lg]}
                if paywall:
                    it['pw'] = True
                items.append(it)
                n += 1
            sources.append({'id': fid, 'name': name, 'kind': 'outlet', 'n': n, 'ok': True})
            print(f'  {fid:14s} {n:3d} items')
        except Exception as e:
            old = [it for it in prev.get('items', []) if it.get('src') == fid]
            items.extend(old)
            sources.append({'id': fid, 'name': name, 'kind': 'outlet', 'n': len(old), 'ok': False})
            print(f'  {fid:14s} failed ({type(e).__name__}: {str(e)[:80]}); kept {len(old)} previous')
        time.sleep(0.25)
    items = gu.merge('sport', gu.merge('football', items, prev, 'gu-football', lambda x: [], in_league), prev, 'gu-sport', lambda x: [], in_league)
    whole = []
    for fid, url in SPORT_FULL:
        try:
            n = 0
            for r in parse_feed(get(url))[:40]:
                it = story(r, fid, 'The Conversation', 'outlet', lambda x: [])
                if not it: continue
                text = it['t'] + ' ' + it['x']; lg = next((k for k, rx in SPORT_OF if rx.search(text)), None) or soccer_league(text) or 'depth'
                it.update(lg=lg, lgName=LABEL.get(lg, 'In depth'), tm=[], pl=[], tp=[lg]); whole.append(it); n += 1
            sources.append(sources_row(fid, 'The Conversation', 'outlet', n, True)); print(f'  {fid:14s} {n:3d} items')
        except Exception as e:
            sources.append(sources_row(fid, 'The Conversation', 'outlet', 0, False)); print(f'  {fid:14s} failed ({type(e).__name__}: {str(e)[:80]})')
        time.sleep(0.25)
    whole = finish(whole, 60, 0, 60, 30, {'The Conversation': 30})
    recs = FT.attach(whole, previous_text(), fetch_once, 0)
    for it in whole:
        if it.get('fx'): it['ff'] = 'sports'
    out = balance(finish(items, 10, 100000, each=10 ** 6), 480) + [i for i in whole if i.get('fx')]
    return {'asOf': NOW.isoformat(timespec='seconds'), 'sources': sources, 'items': sorted(out, key=lambda x: x.get('d') or '', reverse=True)}, recs


PER_PUB = {'The Athletic': 45, 'MLB.com': 30, 'MMA Fighting': 25}   # others: 160


def balance(items, cap, floor=14, recent_days=4):
    """Newest first, a ceiling per publisher, and every league's newest `floor` stories kept whatever the cap (from
    the last ten days, so quieter leagues still show); beyond those, only stories from the last `recent_days`."""
    pub, kept = Counter(), []
    for it in items:
        if pub[it['s']] >= PER_PUB.get(it['s'], 160):
            continue
        pub[it['s']] += 1
        kept.append(it)
    lg, must, rest = Counter(), [], []
    for it in kept:
        if lg[it.get('lg')] < floor:
            lg[it.get('lg')] += 1
            must.append(it)
        else:
            rest.append(it)
    cut = (NOW - timedelta(days=recent_days)).isoformat()
    rest = [it for it in rest if (it.get('d') or '') >= cut]
    out = must + rest[:max(0, cap - len(must))]
    return sorted(out, key=lambda x: x.get('d') or '', reverse=True)


def main():
    os.makedirs(OUT, exist_ok=True)
    gu = Guardian('gu-a', [('atlas', {'section': 'business'}), ('football', {'section': 'football'}), ('sport', {'tag': '|'.join(t for t in GU_LEAGUE if t.startswith('sport/'))})])
    print('Atlas feeds')
    a, recs = atlas(gu)
    print('Sports leagues')
    s, srecs = sports(gu)
    for name, j in (('news-atlas.json', a), ('news-sports.json', s)):
        if not j['items']:  # never publish an empty file over a good one
            old = previous(name)
            if old.get('items'):
                j = old
        save(name, j)
        print(f'{name}: {len(j["items"])} stories, {sum(1 for x in j["items"] if x.get("fx"))} to read in full, from {sum(1 for x in j["sources"] if x.get("ok"))}/{len(j["sources"])} sources')
    save('news-full-atlas.json', {'a': recs}); save('news-full-sports.json', {'a': srecs}); gu.save()
    return 0


if __name__ == '__main__':
    sys.exit(main())
