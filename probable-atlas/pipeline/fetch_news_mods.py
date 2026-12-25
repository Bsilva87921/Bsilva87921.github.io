#!/usr/bin/env python3
"""News for Atlas modules 3 to 12: one small list per module (news-m-<key>.json), the whole articles their publishers let us show
(news-full-<key>.json), and a short mix for the home page (news-suite.json). Uses the same readers, filters and rules as
fetch_news.py. Feeds that stop answering are skipped and their last stories kept."""
import os, re, sys
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch_news as N
import fulltext as FT
import json

O, P = 'official', 'outlet'
C, G, DJ, NYT, GU = N.CONV, N.GOV, N.DJ, N.NYT, 'https://www.theguardian.com/'
CB, GV, ME, DE, SD = ('Carbon Brief', 'https://www.carbonbrief.org/feed/'), ('Global Voices', 'https://globalvoices.org/feed/'), ('Mongabay', 'https://news.mongabay.com/feed/'), ('Dialogue Earth', 'https://dialogue.earth/en/feed/'), ('SciDev.Net', 'https://www.scidev.net/global/feed/')
WB, OW, FU, FAO, SL = ('World Bank', N.WB), ('Our World in Data', 'https://ourworldindata.org/atom.xml'), ('Futurity', 'https://www.futurity.org/feed/'), ('FAO', 'https://www.fao.org/feeds/fao-newsroom-rss'), ('Stateline', 'https://stateline.org/feed/')
CV = 'The Conversation'
# id, publisher, url or urls, kind, topics of the whole feed
FEEDS = {
    'comm': [('eia', 'EIA', 'https://www.eia.gov/rss/todayinenergy.xml', O, ['energy']), ('eia-press', 'EIA', 'https://www.eia.gov/rss/press_rss.xml', O, ['energy']), ('usgs', 'USGS', 'https://www.usgs.gov/news/national-news-release/feed', O, ['scarcity']), ('desnz', 'UK Department for Energy', G + 'department-for-energy-security-and-net-zero', O, ['energy']),
             ('ft-cmd', 'Financial Times', 'https://www.ft.com/commodities?format=rss', P, []), ('nyt-energy', 'The New York Times', NYT + 'EnergyEnvironment.xml', P, ['energy']), ('mining', 'Mining.com', 'https://www.mining.com/feed/', P, ['metals']), ('mc', 'Mining Weekly', 'https://www.miningweekly.com/page/home/feed', P, ['metals']), ('cnbc-energy', 'CNBC', 'https://www.cnbc.com/id/19836768/device/rss/rss.html', P, ['energy']), ('g-energy', 'The Guardian', GU + 'environment/energy/rss', P, ['energy']), ('g-water', 'The Guardian', GU + 'environment/water/rss', P, ['scarcity']),
             ('conv-energy', CV, C + 'topics/energy-662/articles.atom', P, ['energy']), ('conv-env', CV, C + 'us/environment/articles.atom', P, []), ('de', *DE, P, []), ('mongabay', *ME, P, []), ('cbrief', *CB, P, ['energy']), ('gv', *GV, P, []), ('scidev', *SD, P, [])],
    'wx': [('noaa', 'NOAA', 'https://www.noaa.gov/rss.xml', O, ['science']), ('nhc', 'National Hurricane Center', 'https://www.nhc.noaa.gov/index-at.xml', O, ['storms']), ('wmo', 'WMO', 'https://wmo.int/rss.xml', O, ['climate']), ('nist', 'NIST', 'https://www.nist.gov/news-events/news/rss.xml', O, ['science']),
           ('nyt-climate', 'The New York Times', NYT + 'Climate.xml', P, ['climate']), ('bbc-sci', 'BBC', 'https://feeds.bbci.co.uk/news/science_and_environment/rss.xml', P, []), ('npr-clim', 'NPR', 'https://feeds.npr.org/1167/rss.xml', P, ['climate']), ('icn', 'Inside Climate News', 'https://insideclimatenews.org/feed/', P, ['climate']), ('g-climate', 'The Guardian', GU + 'environment/climate-crisis/rss', P, ['climate']), ('g-weather', 'The Guardian', GU + 'world/extreme-weather/rss', P, ['storms']),
           ('cbrief', *CB, P, ['climate']), ('eos', 'Eos', 'https://eos.org/feed', P, ['science']), ('ycc', 'Yale Climate Connections', 'https://yaleclimateconnections.org/feed/', P, ['climate']), ('conv-env', CV, C + 'us/environment/articles.atom', P, []), ('conv-ukenv', CV, C + 'uk/environment/articles.atom', P, []), ('mongabay', *ME, P, []), ('de', *DE, P, []), ('gv', *GV, P, []), ('scidev', *SD, P, []), ('futurity', *FU, P, ['science'])],
    'ag': [('fao', *FAO, O, ['food']), ('defra', 'Defra', G + 'department-for-environment-food-rural-affairs', O, ['policy']), ('ars', 'USDA research', 'https://www.ars.usda.gov/news-events/news/rss', O, ['crops']),
           ('farmdoc', 'farmdoc daily', 'https://farmdocdaily.illinois.edu/feed', P, ['crops']), ('worldgrain', 'World-Grain', 'https://www.world-grain.com/rss/articles', P, ['crops']), ('fdive', 'Food Dive', 'https://www.fooddive.com/feeds/news/', P, ['food']), ('agdive', 'Agriculture Dive', 'https://www.agriculturedive.com/feeds/news/', P, ['crops']), ('civil', 'Civil Eats', 'https://civileats.com/feed/', P, ['food']), ('invmw', 'Investigate Midwest', 'https://www.investigatemidwest.org/rss/', P, ['crops']), ('g-farm', 'The Guardian', GU + 'environment/farming/rss', P, ['crops']),
           ('de', *DE, P, []), ('mongabay', *ME, P, []), ('scidev', *SD, P, []), ('conv-food', CV, C + 'topics/food-security-3233/articles.atom', P, ['food']), ('conv-env', CV, C + 'us/environment/articles.atom', P, []), ('conv-africa', CV, C + 'africa/articles.atom', P, []), ('conv-ukenv', CV, C + 'uk/environment/articles.atom', P, []), ('stateline', *SL, P, []), ('gv', *GV, P, []), ('cbrief', *CB, P, []), ('wb', *WB, O, [])],
    'hunger': [('un-aid', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/humanitarian-aid/feed/rss.xml', O, ['aid']), ('wfp', 'World Food Programme', ['https://www.wfp.org/rss.xml', 'https://www.wfp.org/news/rss.xml'], O, ['hunger']), ('fao', *FAO, O, []), ('wb', *WB, O, []), ('relief', 'ReliefWeb', 'https://reliefweb.int/updates/rss.xml?search=theme.name%3A%22Food+and+Nutrition%22', O, ['hunger']),
               ('tnh', 'The New Humanitarian', 'https://www.thenewhumanitarian.org/rss/all.xml', P, ['aid']), ('g-dev', 'The Guardian', GU + 'global-development/rss', P, []), ('devex', 'Devex', 'https://www.devex.com/news/feed.rss', P, ['aid']), ('npr-h', 'NPR', 'https://feeds.npr.org/1004/rss.xml', P, []),
               ('scidev', *SD, P, []), ('gv', *GV, P, []), ('conv-hung', CV, C + 'topics/food-security-3233/articles.atom', P, ['hunger']), ('conv-africa', CV, C + 'africa/articles.atom', P, []), ('conv-world', CV, C + 'us/world/articles.atom', P, []), ('de', *DE, P, []), ('mongabay', *ME, P, []), ('kffhn', 'KFF Health News', 'https://kffhealthnews.org/feed/', P, []), ('stateline', *SL, P, []), ('owid', *OW, P, [])],
    'wealth': [('wb', *WB, O, []), ('stlfed', 'St. Louis Fed', 'https://www.stlouisfed.org/rss/page%20resources/publications/blog-entries', O, []), ('census', 'US Census Bureau', 'https://www.census.gov/newsroom/press-releases.xml', O, ['income']),
               ('wsj-econ', 'The Wall Street Journal', DJ + 'socialeconomyfeed', P, []), ('nyt-econ', 'The New York Times', NYT + 'Economy.xml', P, []), ('npr-econ', 'NPR', 'https://feeds.npr.org/1017/rss.xml', P, []), ('pew', 'Pew Research Center', 'https://www.pewresearch.org/feed/', P, []), ('cbpp', 'Center on Budget', 'https://www.cbpp.org/rss/feeds/all.xml', P, ['policy']), ('g-ineq', 'The Guardian', GU + 'inequality/rss', P, ['inequality']), ('cnbc-pf', 'CNBC', 'https://www.cnbc.com/id/21324812/device/rss/rss.html', P, ['income']),
               ('taxf', 'Tax Foundation', 'https://taxfoundation.org/feed/', P, ['policy']), ('ineq', 'Inequality.org', 'https://inequality.org/feed/', P, ['inequality']), ('conv-ineq', CV, C + 'topics/inequality-1392/articles.atom', P, ['inequality']), ('conv-us', CV, C + 'us/business/articles.atom', P, []), ('conv-uk', CV, C + 'uk/business/articles.atom', P, []), ('owid', *OW, P, []), ('stateline', *SL, P, []), ('kffhn', 'KFF Health News', 'https://kffhealthnews.org/feed/', P, []), ('scidev', *SD, P, [])],
    'tech': [('nasa', 'NASA', 'https://www.nasa.gov/feed/', O, ['space']), ('nist', 'NIST', 'https://www.nist.gov/news-events/news/rss.xml', O, ['science']), ('dsit', 'UK Department for Science', G + 'department-for-science-innovation-and-technology', O, ['policy']),
             ('nyt-tech', 'The New York Times', NYT + 'Technology.xml', P, []), ('wsj-tech', 'The Wall Street Journal', DJ + 'RSSWSJD', P, []), ('bbg-tech', 'Bloomberg', 'https://feeds.bloomberg.com/technology/news.rss', P, []), ('ars', 'Ars Technica', 'https://feeds.arstechnica.com/arstechnica/index', P, []), ('mittr', 'MIT Technology Review', 'https://www.technologyreview.com/feed/', P, []), ('verge', 'The Verge', 'https://www.theverge.com/rss/index.xml', P, []), ('tc', 'TechCrunch', 'https://techcrunch.com/feed/', P, ['startups']), ('nature', 'Nature', 'https://www.nature.com/nature.rss', P, ['science']), ('science', 'Science', 'https://www.science.org/rss/news_current.xml', P, ['science']), ('quanta', 'Quanta Magazine', 'https://www.quantamagazine.org/feed/', P, ['science']), ('ieee', 'IEEE Spectrum', 'https://spectrum.ieee.org/feeds/feed.rss', P, []),
             ('mitnews', 'MIT News', 'https://news.mit.edu/rss/feed', P, ['science']), ('conv-tech', CV, C + 'us/technology/articles.atom', P, []), ('futurity', *FU, P, ['science']), ('eff', 'EFF', 'https://www.eff.org/rss/updates.xml', P, ['security']), ('scidev', *SD, P, []), ('gv', *GV, P, [])],
    'conflict': [('un-peace', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/peace-and-security/feed/rss.xml', O, ['peace']), ('un-mig', 'UN News', 'https://news.un.org/feed/subscribe/en/news/topic/migrants-and-refugees/feed/rss.xml', O, ['displaced']), ('ukmod', 'UK Ministry of Defence', G + 'ministry-of-defence', O, ['defense']), ('ukfcdo', 'UK Foreign Office', G + 'foreign-commonwealth-development-office', O, ['diplomacy']), ('ec', 'European Commission', 'https://ec.europa.eu/commission/presscorner/api/rss?language=en&pagesize=60', O, ['diplomacy']), ('war', 'US War Department', 'https://www.war.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=945&max=20', O, ['defense']),
                 ('nyt-world', 'The New York Times', NYT + 'World.xml', P, []), ('wsj-world', 'The Wall Street Journal', DJ + 'RSSWorldNews', P, []), ('wapo-world', 'The Washington Post', 'https://feeds.washingtonpost.com/rss/world', P, []), ('bbc-world', 'BBC', 'https://feeds.bbci.co.uk/news/world/rss.xml', P, []), ('aljaz', 'Al Jazeera', 'https://www.aljazeera.com/xml/rss/all.xml', P, []), ('g-world', 'The Guardian', GU + 'world/rss', P, []), ('npr-world', 'NPR', 'https://feeds.npr.org/1004/rss.xml', P, []), ('dw', 'DW', 'https://rss.dw.com/xml/rss-en-world', P, []), ('f24', 'France 24', 'https://www.france24.com/en/rss', P, []), ('icg', 'International Crisis Group', 'https://www.crisisgroup.org/rss.xml', P, ['peace']),
                 ('gv', *GV, P, []), ('conv-world', CV, C + 'us/world/articles.atom', P, []), ('conv-glob', CV, C + 'global/articles.atom', P, []), ('conv-africa', CV, C + 'africa/articles.atom', P, [])],
    'pol': [('gao', 'GAO', 'https://www.gao.gov/rss/reports.xml', O, ['congress']), ('cbo', 'CBO', 'https://www.cbo.gov/publications/all/rss.xml', O, ['congress']),
            ('nyt-pol', 'The New York Times', NYT + 'Politics.xml', P, ['us']), ('wsj-pol', 'The Wall Street Journal', DJ + 'socialpoliticsfeed', P, ['us']), ('wapo-pol', 'The Washington Post', 'https://feeds.washingtonpost.com/rss/politics', P, ['us']), ('npr-pol', 'NPR', 'https://feeds.npr.org/1014/rss.xml', P, ['us']), ('pbs-pol', 'PBS News', 'https://www.pbs.org/newshour/feeds/rss/politics', P, ['us']), ('fox-pol', 'Fox News', 'https://moxie.foxnews.com/google-publisher/politics.xml', P, ['us']), ('cbs-pol', 'CBS News', 'https://www.cbsnews.com/latest/rss/politics', P, ['us']), ('abc-pol', 'ABC News', 'https://abcnews.go.com/abcnews/politicsheadlines', P, ['us']), ('hill', 'The Hill', 'https://thehill.com/news/feed/', P, ['us']), ('politico', 'Politico', 'https://rss.politico.com/politics-news.xml', P, ['us']), ('wash-ex', 'Washington Examiner', 'https://www.washingtonexaminer.com/section/news/feed', P, ['us']), ('rollcall', 'Roll Call', 'https://rollcall.com/feed/', P, ['congress']), ('g-pol', 'The Guardian', GU + 'politics/rss', P, ['world']), ('bbc-pol', 'BBC', 'https://feeds.bbci.co.uk/news/politics/rss.xml', P, ['world']), ('pol-eu', 'Politico Europe', 'https://www.politico.eu/feed/', P, ['world']), ('idea', 'International IDEA', ['https://www.idea.int/rss.xml', 'https://www.idea.int/news/rss'], P, ['democracy']),
            ('stateline', *SL, P, ['us']), ('flphoenix', 'Florida Phoenix', 'https://floridaphoenix.com/feed/', P, ['us']), ('votebeat', 'Votebeat', 'https://www.votebeat.org/arc/outboundfeeds/rss/', P, ['elections']), ('conv-pol', CV, C + 'us/politics/articles.atom', P, ['us']), ('conv-ukpol', CV, C + 'uk/politics/articles.atom', P, ['world']), ('gv', *GV, P, ['world'])],
    'health': [('cdc', 'CDC', 'https://tools.cdc.gov/api/v2/resources/media/132608.rss', O, ['outbreaks']), ('fda', 'FDA', 'https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml', O, ['drugs']), ('who', 'WHO', 'https://www.who.int/rss-feeds/news-english.xml', O, ['global']), ('ukhsa', 'UK Health Security Agency', G + 'uk-health-security-agency', O, ['outbreaks']), ('dhsc', 'UK Department of Health', G + 'department-of-health-and-social-care', O, ['policy']),
               ('nyt-health', 'The New York Times', NYT + 'Health.xml', P, []), ('stat', 'STAT', 'https://www.statnews.com/feed/', P, []), ('npr-h', 'NPR', 'https://feeds.npr.org/1128/rss.xml', P, []), ('pbs-h', 'PBS News', 'https://www.pbs.org/newshour/feeds/rss/health', P, []), ('bbc-h', 'BBC', 'https://feeds.bbci.co.uk/news/health/rss.xml', P, []), ('cidrap', 'CIDRAP', 'https://www.cidrap.umn.edu/news/rss.xml', P, ['outbreaks']),
               ('kffhn', 'KFF Health News', 'https://kffhealthnews.org/feed/', P, ['policy']), ('healthbeat', 'Healthbeat', 'https://www.healthbeat.org/arc/outboundfeeds/rss/?outputType=xml', P, ['policy']), ('conv-health', CV, C + 'us/health/articles.atom', P, []), ('futurity', *FU, P, ['research']), ('scidev', *SD, P, []), ('owid', *OW, P, []), ('stateline', *SL, P, []), ('gao', 'GAO', 'https://www.gao.gov/rss/reports.xml', O, ['policy'])],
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
WAR = r'\b(war|strikes?|attack|troops|missile|drone|ceasefire|peace talks|conflict|military|rebels?|militia|refugee|nato|gaza|israel|ukrain|russia|sudan|syria|iran|yemen|congo|myanmar|taiwan|sanction|coup|insurg|hostage|armed|defen[cs]e|nuclear|displaced|airspace)'
FARM = r'\b(farm|crop|agricultur|harvest|livestock|cattle|beef|pork|poultry|dairy|egg|grain|wheat|corn|maize|rice|soy|coffee|cocoa|palm oil|fertili[sz]er|pesticide|irrigat|soil|seed|food (price|suppl|system|secur|production)|fisher|aquacultur|bird flu|orchard|pastoral)'
HUNGRY = r'\b(hunger|hungry|famine|food (aid|crisis|secur|insecur|price|bank|stamp|assistance|system|suppl)|malnutrition|malnourish|starv|nutrition|humanitarian|drought|displaced|school meals?|snap benefits?|stunting|harvest|smallholder|aid (cuts?|agenc|worker|convoy|deliver))'
RICH = r'\b(income|poverty|poor\b|wealth|billionaire|inequal|wages?|paychecks?|pay gap|low-income|minimum wage|salar|affordab|rent(s|ers|al)?\b|housing|homeless|homeowner|mortgage|household|savings|debt|social security|medicaid|safety net|child (tax credit|poverty)|middle class|cost of living|jobs?\b|retire|tax(es)?\b|benefits)'
EARTH = r'\b(climate|weather|storms?|flood|heat ?waves?|heat\b|hottest|warming|ocean|carbon|temperature|ice\b|glacier|el ni|la ni|drought|wildfire|emission|hurricane|typhoon|cyclone|monsoon|rainfall|snow|sea level|methane|atmospher|tornado|landslide)'
RES = r'\b(oil|gas\b|lng|coal|energy|electric|power (plant|grid|suppl|price)|grid\b|solar|wind (farm|power)|nuclear|uranium|mining|mine\b|mines\b|miner|mineral|lithium|copper|cobalt|nickel|gold\b|silver|steel|alumin|rare earth|hydrogen|batter|fuel|water (short|scarc|suppl|crisis|right)|commodit|timber|palm oil|coffee|cocoa|fertili[sz]er)'
TECH = r'\b(ai\b|a\.i\.|artificial intelligence|machine learning|robot|chips?\b|semiconductor|quantum|comput|software|algorithm|internet|online|digital|cyber|data cent|satellite|space|nasa|moon|mars|telescope|battery|engineer|physic|gene\b|genetic|crispr|tech(nolog)?|app\b|apps\b|smartphone|social media|drone|patent|innovation|material)'
WELL = r'\b(health|disease|virus|flu\b|covid|measles|malaria|tubercul|hiv|cancer|vaccin|drug|medicine|medical|hospital|doctor|nurse|patient|mental|sleep|diet|nutrition|pregnan|mortality|death|outbreak|ebola|mpox|cholera|antibiotic|infection|therapy|diabetes|obesity|alzheimer|dementia|heart|brain|medicaid|medicare|insur|abortion|opioid|overdose|life expectancy)'
VOTE = r'\b(election|vote|voter|ballot|parliament|president|prime minister|government|democra|protest|opposition|court|law\b|constitution|minister|party|campaign|censor|press freedom|civil society|human rights|authoritarian|coup|corruption|policy)'
HEAVY = {'bbc-world': WAR, 'aljaz': WAR, 'g-world': WAR, 'npr-world': WAR, 'dw': WAR, 'nyt-world': WAR, 'wsj-world': WAR, 'wapo-world': WAR, 'f24': WAR, 'ec': WAR + r'|\b(security|ukraine|enlargement|foreign)\b'}
GATE = {k: {} for k in FEEDS}
for k, rx, ids in (('comm', RES, 'conv-energy conv-env de mongabay cbrief gv scidev usgs nyt-energy'), ('wx', EARTH, 'bbc-sci nist conv-env conv-ukenv mongabay de gv scidev futurity eos'), ('ag', FARM, 'de mongabay scidev conv-food conv-env conv-africa conv-ukenv stateline gv cbrief wb defra invmw'),
                   ('hunger', HUNGRY, 'fao wb g-dev devex npr-h scidev gv conv-hung conv-africa conv-world de mongabay kffhn stateline owid'), ('wealth', RICH, 'wb stlfed wsj-econ nyt-econ npr-econ pew conv-ineq conv-us conv-uk owid stateline kffhn scidev'),
                   ('tech', TECH, 'nist futurity scidev gv conv-tech mitnews'), ('conflict', WAR, 'gv conv-world conv-glob conv-africa ukfcdo'), ('pol', VOTE, 'gv conv-ukpol'), ('health', WELL, 'futurity scidev owid stateline gao conv-health')):
    for i in ids.split(): GATE[k][i] = re.compile(rx, re.I)
for i, rx in HEAVY.items(): GATE['conflict'][i] = re.compile(rx, re.I)
# a story must be mainly about the module, so the feeds shared by several lists look at the headline and the first words only
PER = {'pol': {'Fox News': 14, 'Washington Examiner': 14, 'The Hill': 14, 'NPR': 14, 'The Guardian': 14, 'BBC': 14}, 'conflict': {'UN News': 16, 'Al Jazeera': 14, 'The Guardian': 14}, 'tech': {'TechCrunch': 12, 'The Verge': 12}}


def topics(k):
    return lambda text, base: list(base) + [a for a, rx in RX[k].items() if a not in base and rx.search(text)]


def mod(k, gu):
    prev = N.previous(f'news-m-{k}.json')
    print(k)
    items, src = N.gather(FEEDS[k], prev, topics(k), GATE[k])
    items = gu.merge(k, items, prev, 'gu-' + k, lambda x: topics(k)(x, []))
    out = N.finish(items, 7, 62, 24, 84, PER.get(k), 12)
    recs = FT.attach(out, N.previous_text(), N.fetch_once, 24)
    return k, {'asOf': N.NOW.isoformat(timespec='seconds'), 'sources': src, 'items': N.whole_only(out)}, recs


def pick(k, items, seen, n=7):
    """The home mix: recent, on topic, stories that can be read here first, pictures where there are some, no story twice and at most
    two from one publisher."""
    out, per = [], {}
    rx = RX.get(k)
    def key(t): return re.sub(r'[^a-z0-9]+', '', t.lower())[:60]
    def on(x): return not rx or any(r.search(x['t'] + ' ' + (x.get('x') or '')) for r in rx.values())
    for most, want in ((4, lambda x: x.get('fx') and x.get('img') and on(x)), (n, lambda x: x.get('img') and on(x)), (n, on), (n, lambda x: True)):
        for x in items[:70]:
            if len(out) >= most: break
            q = key(x['t'])
            if q in seen or x['u'] in seen or per.get(x['s'], 0) >= 2 or not want(x): continue
            seen.update((q, x['u'])); per[x['s']] = per.get(x['s'], 0) + 1; out.append(x)
    return out


def main():
    os.makedirs(N.OUT, exist_ok=True)
    gu = N.Guardian('gu-m', [('comm', {'tag': 'environment/energy'}), ('wx', {'tag': 'environment/climate-crisis'}), ('ag', {'tag': 'environment/farming'}), ('hunger', {'section': 'global-development'}), ('wealth', {'tag': 'inequality/inequality'}), ('tech', {'section': 'technology'}), ('conflict', {'section': 'world'}), ('pol', {'section': 'us-news|politics', 'tag': 'tone/news'}), ('health', {'tag': 'society/health'})])
    N.previous_text()
    with ThreadPoolExecutor(3) as ex: res = list(ex.map(lambda k: mod(k, gu), FEEDS))
    suite, seen, share = [], set(), Counter()
    small = lambda x, k, ff: dict({q: x[q] for q in ('id', 't', 'u', 's', 'src', 'k', 'd', 'x', 'img', 'tp', 'pw', 'fx', 'rt', 'by') if x.get(q)}, mod=k, **({'ff': x.get('ff') or ff} if x.get('fx') else {}))
    for k, j, recs in res:
        if not j['items']: j, recs = N.previous(f'news-m-{k}.json'), (N.previous(f'news-full-{k}.json') or {}).get('a') or {}
        if j.get('items'):
            N.save(f'news-m-{k}.json', j); N.save(f'news-full-{k}.json', {'a': recs})
            suite += [small(x, k, k) for x in pick(k, j['items'], seen)]
        whole = sum(1 for x in j.get('items', []) if x.get('fx'))
        print(f"{k}: {len(j.get('items', []))} stories, {whole} to read in full, from {sum(1 for x in j.get('sources', []) if x.get('ok'))}/{len(j.get('sources', []))} feeds")
        if not whole: print(f'::warning::{k} has no whole articles')
    base = os.path.join(N.OUT, 'news-atlas.json')
    if os.path.exists(base):
        a = json.load(open(base, encoding='utf-8'))
        MK = {'markets', 'stocks', 'bonds', 'earnings', 'crypto', 'commodities', 'currency'}
        for k, test in (('fin', lambda x: MK & set(x.get('tp') or [])), ('econ', lambda x: not MK & set(x.get('tp') or []) and x.get('tp'))):
            suite += [small(x, k, 'atlas') for x in pick(k, [y for y in a['items'] if test(y)], seen)]
    # news-suite: the newest of everything, for the home page and World Pulse
    suite.sort(key=lambda x: x.get('d') or '', reverse=True)
    N.save('news-suite.json', {'asOf': N.NOW.isoformat(timespec='seconds'), 'sources': [], 'items': suite}); gu.save()
    print('suite', len(suite), 'stories,', sum(1 for x in suite if x.get('fx')), 'to read in full')
    return 0


if __name__ == '__main__':
    sys.exit(main())
