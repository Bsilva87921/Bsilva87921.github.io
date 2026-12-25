#!/usr/bin/env python3
"""Headlines for Atlas modules 3 to 12, one small file per module (news-m-<key>.json) and a short mix for the home page
(news-suite.json). Uses the same readers, filters and rules as fetch_news.py. Feeds that stop answering are skipped and their
last stories kept."""
import json, os, re, sys, time
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch_news as N

O, P = 'official', 'outlet'
# id, publisher, url or urls, kind, topics of the whole feed
FEEDS = {
    'comm': [('eia', 'EIA', 'https://www.eia.gov/rss/todayinenergy.xml', O, ['energy']), ('eia-press', 'EIA', 'https://www.eia.gov/rss/press_rss.xml', O, ['energy']), ('mining', 'Mining.com', 'https://www.mining.com/feed/', P, ['metals']), ('oilprice', 'OilPrice.com', 'https://oilprice.com/rss/main', P, ['energy']), ('cnbc-energy', 'CNBC', 'https://www.cnbc.com/id/19836768/device/rss/rss.html', P, ['energy']), ('g-energy', 'The Guardian', 'https://www.theguardian.com/environment/energy/rss', P, ['energy']), ('usgs', 'USGS', 'https://www.usgs.gov/news/national-news-release/feed', O, ['scarcity']), ('g-water', 'The Guardian', 'https://www.theguardian.com/environment/water/rss', P, ['scarcity']), ('mc', 'Mining Weekly', 'https://www.miningweekly.com/page/home/feed', P, ['metals'])],
    'wx': [('nasa-eo', 'NASA Earth Observatory', ['https://earthobservatory.nasa.gov/feeds/image-of-the-day.rss', 'https://earthobservatory.nasa.gov/feeds/earth-observatory.rss'], O, ['science']), ('nhc', 'National Hurricane Center', 'https://www.nhc.noaa.gov/index-at.xml', O, ['storms']), ('noaa', 'NOAA', ['https://www.noaa.gov/rss.xml', 'https://www.climate.gov/feeds/news-features/highlights.rss'], O, ['science']), ('cbrief', 'Carbon Brief', 'https://www.carbonbrief.org/feed/', P, ['climate']), ('icn', 'Inside Climate News', 'https://insideclimatenews.org/feed/', P, ['climate']), ('ycc', 'Yale Climate Connections', 'https://yaleclimateconnections.org/feed/', P, ['climate']), ('g-climate', 'The Guardian', 'https://www.theguardian.com/environment/climate-crisis/rss', P, ['climate']), ('g-weather', 'The Guardian', 'https://www.theguardian.com/world/extreme-weather/rss', P, ['storms']), ('wmo', 'WMO', 'https://wmo.int/rss.xml', O, ['climate']), ('bbc-sci', 'BBC', 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', P, [])],
    'ag': [('fao', 'FAO', 'https://www.fao.org/newsroom/rss/en', O, ['food']), ('usda', 'USDA', 'https://www.usda.gov/rss/latest-releases.xml', O, ['policy']), ('farmdoc', 'farmdoc daily', 'https://farmdocdaily.illinois.edu/feed', P, ['crops']), ('worldgrain', 'World-Grain', 'https://www.world-grain.com/rss/articles', P, ['crops']), ('fdive', 'Food Dive', 'https://www.fooddive.com/feeds/news/', P, ['food']), ('agdive', 'Agriculture Dive', 'https://www.agriculturedive.com/feeds/news/', P, ['crops']), ('civil', 'Civil Eats', 'https://civileats.com/feed/', P, ['food']), ('g-farm', 'The Guardian', 'https://www.theguardian.com/environment/farming/rss', P, ['crops']), ('modern', 'Modern Farmer', 'https://modernfarmer.com/feed/', P, ['crops'])],
    'hunger': [('un-aid', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/humanitarian-aid/feed/rss.xml', O, ['aid']), ('wfp', 'World Food Programme', ['https://www.wfp.org/rss.xml', 'https://www.wfp.org/news/rss.xml'], O, ['hunger']), ('tnh', 'The New Humanitarian', 'https://www.thenewhumanitarian.org/rss/all.xml', P, ['aid']), ('g-dev', 'The Guardian', 'https://www.theguardian.com/global-development/rss', P, []), ('ifpri', 'IFPRI', 'https://www.ifpri.org/feed/', P, ['hunger']), ('relief', 'ReliefWeb', 'https://reliefweb.int/updates/rss.xml?search=theme.name%3A%22Food+and+Nutrition%22', O, ['hunger']), ('devex', 'Devex', 'https://www.devex.com/news/feed.rss', P, ['aid']), ('conv-hung', 'The Conversation', 'https://theconversation.com/topics/food-security-3233/articles.atom', P, ['hunger'])],
    'wealth': [('ineq', 'Inequality.org', 'https://inequality.org/feed/', P, ['inequality']), ('g-ineq', 'The Guardian', 'https://www.theguardian.com/inequality/rss', P, ['inequality']), ('wbblog', 'World Bank Blogs', ['https://blogs.worldbank.org/en/rss.xml', 'https://blogs.worldbank.org/rss.xml'], O, ['poverty']), ('census', 'US Census Bureau', 'https://www.census.gov/content/census/en/newsroom/press-releases.xml/_jcr_content.feed', O, ['income']), ('pew', 'Pew Research Center', 'https://www.pewresearch.org/feed/', P, []), ('cbpp', 'Center on Budget', 'https://www.cbpp.org/rss/feeds/all.xml', P, ['policy']), ('taxf', 'Tax Foundation', 'https://taxfoundation.org/feed/', P, ['policy']), ('conv-ineq', 'The Conversation', 'https://theconversation.com/topics/inequality-1392/articles.atom', P, ['inequality']), ('cnbc-pf', 'CNBC', 'https://www.cnbc.com/id/21324812/device/rss/rss.html', P, ['income'])],
    'tech': [('ars', 'Ars Technica', 'https://feeds.arstechnica.com/arstechnica/index', P, []), ('mittr', 'MIT Technology Review', 'https://www.technologyreview.com/feed/', P, []), ('verge', 'The Verge', 'https://www.theverge.com/rss/index.xml', P, []), ('tc', 'TechCrunch', 'https://techcrunch.com/feed/', P, ['startups']), ('nature', 'Nature', 'https://www.nature.com/nature.rss', P, ['science']), ('mitnews', 'MIT News', 'https://news.mit.edu/rss/feed', P, ['science']), ('quanta', 'Quanta Magazine', 'https://www.quantamagazine.org/feed/', P, ['science']), ('ieee', 'IEEE Spectrum', 'https://spectrum.ieee.org/feeds/feed.rss', P, []), ('nasa', 'NASA', 'https://www.nasa.gov/feed/', O, ['space']), ('phys', 'Phys.org', 'https://phys.org/rss-feed/technology-news/', P, [])],
    'conflict': [('un-peace', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/peace-and-security/feed/rss.xml', O, ['peace']), ('bbc-world', 'BBC', 'https://feeds.bbci.co.uk/news/world/rss.xml', P, []), ('aljaz', 'Al Jazeera', 'https://www.aljazeera.com/xml/rss/all.xml', P, []), ('g-world', 'The Guardian', 'https://www.theguardian.com/world/rss', P, []), ('npr-world', 'NPR', 'https://feeds.npr.org/1004/rss.xml', P, []), ('icg', 'International Crisis Group', 'https://www.crisisgroup.org/rss.xml', P, ['peace']), ('un-mig', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/migrants-and-refugees/feed/rss.xml', O, ['displaced']), ('dw', 'DW', 'https://rss.dw.com/xml/rss-en-world', P, [])],
    'pol': [('npr-pol', 'NPR', 'https://feeds.npr.org/1014/rss.xml', P, ['us']), ('hill', 'The Hill', 'https://thehill.com/news/feed/', P, ['us']), ('politico', 'Politico', 'https://rss.politico.com/politics-news.xml', P, ['us']), ('fox-pol', 'Fox News', 'https://moxie.foxnews.com/google-publisher/politics.xml', P, ['us']), ('cbs-pol', 'CBS News', 'https://www.cbsnews.com/latest/rss/politics', P, ['us']), ('g-pol', 'The Guardian', 'https://www.theguardian.com/politics/rss', P, ['world']), ('bbc-pol', 'BBC', 'https://feeds.bbci.co.uk/news/politics/rss.xml', P, ['world']), ('rollcall', 'Roll Call', 'https://rollcall.com/feed/', P, ['congress']), ('wash-ex', 'Washington Examiner', 'https://www.washingtonexaminer.com/feed', P, ['us']), ('pol-eu', 'Politico Europe', 'https://www.politico.eu/feed/', P, ['world']), ('idea', 'International IDEA', ['https://www.idea.int/rss.xml', 'https://www.idea.int/news/rss'], P, ['democracy'])],
    'health': [('who', 'WHO', 'https://www.who.int/rss-feeds/news-english.xml', O, ['global']), ('cdc', 'CDC', ['https://tools.cdc.gov/api/v2/resources/media/132608.rss', 'https://www.cdc.gov/media/rss.xml'], O, ['outbreaks']), ('fda', 'FDA', 'https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml', O, ['drugs']), ('nih', 'NIH', 'https://www.nih.gov/news-releases/feed.xml', O, ['research']), ('stat', 'STAT', 'https://www.statnews.com/feed/', P, []), ('kffhn', 'KFF Health News', 'https://kffhealthnews.org/feed/', P, ['policy']), ('npr-h', 'NPR', 'https://feeds.npr.org/1128/rss.xml', P, []), ('bbc-h', 'BBC', 'https://feeds.bbci.co.uk/news/health/rss.xml', P, []), ('cidrap', 'CIDRAP', 'https://www.cidrap.umn.edu/news/rss.xml', P, ['outbreaks']), ('sd-h', 'ScienceDaily', 'https://www.sciencedaily.com/rss/health_medicine.xml', P, ['research'])],
}
RULES = {
    'comm': {'energy': r'\b(oil|crude|brent|opec|natural gas|lng|gasoline|diesel|coal|electricity|power|solar|wind|nuclear|uranium|refiner)', 'metals': r'\b(gold|silver|copper|lithium|nickel|cobalt|zinc|alumin|iron ore|steel|rare earth|mine|mining|miner)', 'crops': r'\b(wheat|corn|soy|coffee|cocoa|sugar|cotton|palm oil|grain)', 'scarcity': r'\b(shortage|scarc|supply (chain|cut|risk)|critical mineral|reserve|drought|water)', 'prices': r'\b(price|rally|slump|surge|futures)'},
    'wx': {'storms': r'\b(hurricane|typhoon|cyclone|tornado|storm|flood|blizzard|snow)', 'heat': r'\b(heat|hottest|warmest|record temperature|wildfire|fire|drought)', 'climate': r'\b(climate|emission|carbon|warming|net zero|cop\d\d|methane)', 'science': r'\b(satellite|study|research|scientist|el ni|la ni|ocean|ice)', 'energy': r'\b(solar|wind power|renewable|electric)'},
    'ag': {'crops': r'\b(corn|wheat|soy|rice|harvest|crop|yield|planting|grain|farmer)', 'livestock': r'\b(cattle|beef|pork|hog|poultry|egg|dairy|bird flu|livestock)', 'policy': r'\b(usda|farm bill|tariff|subsid|trade|regulat|snap)', 'food': r'\b(food price|grocery|food|restaurant|nutrition)', 'weather': r'\b(drought|rain|flood|heat|frost|weather|climate)'},
    'hunger': {'hunger': r'\b(hunger|famine|malnutrition|food insecur|starv|food crisis|nutrition)', 'aid': r'\b(aid|humanitarian|funding|donor|relief|unicef|wfp)', 'conflict': r'\b(war|conflict|gaza|sudan|yemen|ukraine|siege|fighting)', 'children': r'\b(child|children|infant|school)', 'climate': r'\b(drought|flood|climate|cyclone|el ni)'},
    'wealth': {'inequality': r'\b(inequal|wealth gap|billionaire|richest|top 1)', 'poverty': r'\b(poverty|poor|low-income|homeless|hunger)', 'income': r'\b(income|wage|pay|salary|earning|saving|retire)', 'policy': r'\b(tax|minimum wage|benefit|medicaid|welfare|child credit|social security)', 'housing': r'\b(rent|housing|mortgage|home price|homeowner)'},
    'tech': {'ai': r'\b(ai|a\.i\.|artificial intelligence|openai|anthropic|gemini|chatgpt|llm|machine learning|robot|agent)', 'chips': r'\b(chip|semiconductor|nvidia|tsmc|intel|gpu|quantum)', 'space': r'\b(space|rocket|nasa|spacex|satellite|moon|mars|telescope)', 'science': r'\b(study|scientist|research|physic|biolog|gene|crispr)', 'startups': r'\b(startup|raises|funding|valuation|ipo|acqui)', 'security': r'\b(hack|breach|cyber|malware|privacy|vulnerab)'},
    'conflict': {'war': r'\b(war|strike|attack|troops|offensive|missile|drone|shelling|killed|ukraine|gaza|sudan)', 'peace': r'\b(ceasefire|peace|talks|truce|negotiat|mediat|peacekeep)', 'displaced': r'\b(refugee|displaced|migrant|asylum|flee|fled)', 'defense': r'\b(nato|defen[cs]e|military spending|nuclear|arms|army)', 'diplomacy': r'\b(un security council|sanction|diplomat|summit|treaty|minister)'},
    'pol': {'elections': r'\b(election|vote|voter|ballot|poll|campaign|candidate|primary|runoff)', 'congress': r'\b(congress|senate|house|speaker|lawmaker|bill|shutdown|committee)', 'courts': r'\b(supreme court|judge|ruling|court|lawsuit|justice department)', 'whitehouse': r'\b(white house|president|executive order|administration|cabinet)', 'world': r'\b(parliament|prime minister|european|eu|coalition|chancellor|president of)', 'democracy': r'\b(democra|corruption|rule of law|protest|press freedom|civil liberties)'},
    'health': {'outbreaks': r'\b(outbreak|flu|covid|measles|bird flu|h5n1|ebola|mpox|cholera|virus|vaccin|rsv)', 'drugs': r'\b(drug|fda|approv|trial|therapy|pill|pharma|glp-1|recall)', 'policy': r'\b(medicare|medicaid|insur|hospital|aca|cost|bill|congress)', 'research': r'\b(study|research|scientist|gene|cancer|alzheimer|risk of)', 'global': r'\b(who|global health|africa|malaria|tuberculosis|hiv|polio)', 'mind': r'\b(mental|depress|anxiety|sleep|suicid|addict|overdose)'},
}
RX = {k: {t: re.compile(p, re.I) for t, p in v.items()} for k, v in RULES.items()}
# what a story must mention to belong, for feeds that cover much more than the module
GATE = {('conflict', x): r'\b(war|strike|attack|troops|missile|drone|ceasefire|peace talks|conflict|military|rebels?|militia|refugee|nato|gaza|israel|ukrain|russia|sudan|syria|iran|yemen|congo|myanmar|taiwan|sanction|coup|insurg|hostage|armed|defen[cs]e|nuclear)' for x in ('bbc-world', 'aljaz', 'g-world', 'npr-world', 'dw')}
GATE.update({('wealth', 'pew'): r'\b(income|poverty|econom|wealth|wage|class|afford|job|inequal|financ)', ('wealth', 'census'): r'\b(income|poverty|household|housing|econom|business|population)', ('wealth', 'cbpp'): r'.', ('comm', 'usgs'): r'\b(mineral|critical|lithium|copper|rare earth|water|energy|resource|mining)', ('hunger', 'g-dev'): r'\b(hunger|famine|food|aid|malnutrition|crisis|humanitarian|drought|poverty|starv)', ('hunger', 'devex'): r'\b(food|hunger|famine|aid|nutrition|humanitarian|wfp|usaid)', ('hunger', 'tnh'): r'.', ('wx', 'bbc-sci'): r'\b(climate|weather|storm|flood|heat|ocean|carbon|temperature|ice|el ni|drought|wildfire|emission)'})
GATE = {k: re.compile(v, re.I) for k, v in GATE.items()}


def one(k, f, prev):
    fid, name, url, kind, base = f
    try:
        rows, err = None, None
        for cand in ([url] if isinstance(url, str) else url):
            try:
                rows = N.parse_feed(N.get(cand))
                if rows: break
            except Exception as e: err = e
        if not rows: raise err or ValueError('empty feed')
        out, g = [], GATE.get((k, fid))
        for t, u, desc, d, im in rows[:36]:
            t = re.sub(r'^STAT\+:\s*', '', N.clean(t, 200))
            if not t or not u.startswith('http') or N.soft(t): continue
            x = N.clean(desc)
            if x.lower().startswith(t.lower()[:40]): x = N.clean(x[len(t):]) if len(x) > len(t) + 20 else ''
            if g and not g.search(t + ' ' + x): continue
            tp = list(base) + [a for a, rx in RX[k].items() if a not in base and rx.search(t + ' ' + x)]
            out.append({'id': N.iid(u, t), 't': t, 'u': u, 's': name, 'src': fid, 'k': kind, 'd': (d or N.NOW).isoformat(timespec='seconds'), 'x': x, 'img': None if im and N.NO_HOTLINK.search(im) else im, 'tp': tp})
        return out, {'id': fid, 'name': name, 'kind': kind, 'n': len(out), 'ok': True}
    except Exception as e:  # noqa
        old = [it for it in prev.get('items', []) if it.get('src') == fid]
        print(f'  {k}/{fid}: failed ({type(e).__name__}: {str(e)[:70]}); kept {len(old)}')
        return old, {'id': fid, 'name': name, 'kind': kind, 'n': len(old), 'ok': False}


def mod(k):
    prev, items, src = N.previous(f'news-m-{k}.json'), [], []
    for f in FEEDS[k]:
        a, b = one(k, f, prev); items += a; src.append(b); time.sleep(0.15)
    per = {}
    keep = []
    for it in N.finish(items, 9, 170, 30, 40):
        per[it['s']] = per.get(it['s'], 0) + 1
        if per[it['s']] <= 26: keep.append(it)
    return k, {'asOf': N.NOW.isoformat(timespec='seconds'), 'sources': src, 'items': keep[:130]}


def pick(k, items, seen, n=7):
    """The home mix: recent, on topic, with a picture where there is one, no story twice and at most three from one publisher."""
    out, per = [], {}
    rx = RX.get(k)
    def key(t): return re.sub(r'[^a-z0-9]+', '', t.lower())[:60]
    def on(x): return not rx or any(r.search(x['t'] + ' ' + (x.get('x') or '')) for r in rx.values())
    for want in (lambda x: x.get('img') and on(x), on, lambda x: True):
        for x in items[:60]:
            if len(out) >= n: return out
            q = key(x['t'])
            if q in seen or x['u'] in seen or N.soft(x['t']) or per.get(x['s'], 0) >= 3 or not want(x): continue
            seen.update((q, x['u'])); per[x['s']] = per.get(x['s'], 0) + 1; out.append(x)
    return out


def main():
    os.makedirs(N.OUT, exist_ok=True)
    with ThreadPoolExecutor(5) as ex: res = dict(ex.map(mod, FEEDS))
    suite, seen = [], set()
    for k, j in res.items():
        if not j['items']: j = N.previous(f'news-m-{k}.json')
        if j.get('items'):
            json.dump(j, open(os.path.join(N.OUT, f'news-m-{k}.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
            suite += [dict(x, mod=k) for x in pick(k, j['items'], seen)]
        print(f"{k}: {len(j.get('items', []))} stories from {sum(1 for x in j.get('sources', []) if x.get('ok'))}/{len(j.get('sources', []))} feeds")
    base = os.path.join(N.OUT, 'news-atlas.json')
    if os.path.exists(base):
        a = json.load(open(base, encoding='utf-8'))
        MK = {'markets', 'stocks', 'bonds', 'earnings', 'crypto', 'commodities', 'currency'}
        for k, test in (('fin', lambda x: MK & set(x.get('tp') or [])), ('econ', lambda x: not MK & set(x.get('tp') or []) and x.get('tp'))):
            suite += [dict({q: x.get(q) for q in ('id', 't', 'u', 's', 'src', 'k', 'd', 'x', 'img', 'tp')}, mod=k) for x in pick(k, [y for y in a['items'] if test(y)], seen)]
    # news-pulse: the newest of everything, for World Pulse
    suite.sort(key=lambda x: x.get('d') or '', reverse=True)
    json.dump({'asOf': N.NOW.isoformat(timespec='seconds'), 'sources': [], 'items': suite}, open(os.path.join(N.OUT, 'news-suite.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('suite', len(suite))
    return 0


if __name__ == '__main__':
    sys.exit(main())
