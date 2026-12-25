#!/usr/bin/env python3
"""Checks the publishers whose articles the News pages may show in full. For each one: does the feed answer, does it carry the
whole article, which licence and page counter does an article show, and what do the publisher's republishing rules say today?

Run it by hand from the news workflow ("Probable news", Run workflow, tick "check the sources") and read the log. Nothing is saved
or published. Standard library only."""
import html, os, re, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import fetch_news as N
import fulltext as FT
import xml.etree.ElementTree as ET

C = 'https://theconversation.com/'
GOV = 'https://www.gov.uk/search/news-and-communications.atom?organisations[]='
# id, publisher, feed addresses to try, pages with the republishing rules
CANDIDATES = [
    ('conv-econ', 'The Conversation', [C + 'us/economy/articles.atom', C + 'us/business/articles.atom'], [C + 'us/republishing-guidelines']),
    ('conv-pol', 'The Conversation', [C + 'us/politics/articles.atom'], []),
    ('conv-health', 'The Conversation', [C + 'us/health/articles.atom'], []),
    ('conv-tech', 'The Conversation', [C + 'us/technology/articles.atom'], []),
    ('conv-env', 'The Conversation', [C + 'us/environment/articles.atom'], []),
    ('conv-world', 'The Conversation', [C + 'us/world/articles.atom', C + 'global/articles.atom'], []),
    ('conv-food', 'The Conversation', [C + 'topics/food-security-3233/articles.atom'], []),
    ('conv-ineq', 'The Conversation', [C + 'topics/inequality-1392/articles.atom'], []),
    ('kffhn', 'KFF Health News', ['https://kffhealthnews.org/feed/'], ['https://kffhealthnews.org/syndication/']),
    ('stateline', 'Stateline', ['https://stateline.org/feed/'], ['https://stateline.org/republishing-guidelines']),
    ('flphoenix', 'Florida Phoenix', ['https://floridaphoenix.com/feed/'], ['https://floridaphoenix.com/republishing-guidelines/']),
    ('nfts', 'News From The States', ['https://www.newsfromthestates.com/rss.xml', 'https://www.newsfromthestates.com/feed'], ['https://www.newsfromthestates.com/node/314438']),
    ('cbrief', 'Carbon Brief', ['https://www.carbonbrief.org/feed/'], ['https://www.carbonbrief.org/about-us/']),
    ('gvoices', 'Global Voices', ['https://globalvoices.org/feed/'], ['https://globalvoices.org/about/global-voices-attribution-policy/']),
    ('mongabay', 'Mongabay', ['https://news.mongabay.com/feed/'], ['https://news.mongabay.com/copyright/creative-commons/']),
    ('dialogue', 'Dialogue Earth', ['https://dialogue.earth/en/feed/', 'https://dialogue.earth/feed/'], ['https://dialogue.earth/en/republishing/']),
    ('tnh', 'The New Humanitarian', ['https://www.thenewhumanitarian.org/rss/all.xml'], ['https://www.thenewhumanitarian.org/node/262713']),
    ('scidev', 'SciDev.Net', ['https://www.scidev.net/global/feed/'], ['https://www.scidev.net/global/terms-and-conditions/', 'https://www.scidev.net/global/copyright/']),
    ('ifpri', 'IFPRI', ['https://www.ifpri.org/feed/'], ['https://www.ifpri.org/copyright/', 'https://www.ifpri.org/terms-of-use/']),
    ('owid', 'Our World in Data', ['https://ourworldindata.org/atom.xml'], ['https://ourworldindata.org/faqs']),
    ('eff', 'EFF', ['https://www.eff.org/rss/updates.xml'], ['https://www.eff.org/copyright']),
    ('odem', 'openDemocracy', ['https://www.opendemocracy.net/en/rss.xml', 'https://www.opendemocracy.net/feeds/rss/'], ['https://www.opendemocracy.net/en/about/']),
    ('ycc', 'Yale Climate Connections', ['https://yaleclimateconnections.org/feed/'], ['https://yaleclimateconnections.org/republishing-guidelines/', 'https://yaleclimateconnections.org/about/']),
    ('invmw', 'Investigate Midwest', ['https://investigatemidwest.org/feed/'], ['https://investigatemidwest.org/republishing-guidelines/', 'https://investigatemidwest.org/republish/']),
    ('grist', 'Grist', ['https://grist.org/feed/'], ['https://grist.org/republish/', 'https://grist.org/about/republish/']),
    ('the19th', 'The 19th', ['https://19thnews.org/feed/'], ['https://19thnews.org/republishing-guidelines/', 'https://19thnews.org/republish/']),
    ('healthbeat', 'Healthbeat', ['https://www.healthbeat.org/arc/outboundfeeds/rss/'], ['https://www.healthbeat.org/republishing/']),
    ('votebeat', 'Votebeat', ['https://www.votebeat.org/arc/outboundfeeds/rss/'], ['https://www.votebeat.org/republishing/']),
    ('undark', 'Undark', ['https://undark.org/feed/'], ['https://undark.org/republishing/', 'https://undark.org/republish/']),
    ('knowable', 'Knowable Magazine', ['https://knowablemagazine.org/rss'], ['https://knowablemagazine.org/page/republishing-guidelines']),
    ('mitnews', 'MIT News', ['https://news.mit.edu/rss/feed'], ['https://news.mit.edu/terms', 'https://news.mit.edu/about', 'https://news.mit.edu/press-inquiries']),
    ('taxf', 'Tax Foundation', ['https://taxfoundation.org/feed/'], ['https://taxfoundation.org/copyright-notice/']),
    ('wef', 'World Economic Forum', ['https://www.weforum.org/stories/feed/', 'https://www.weforum.org/agenda/feed'], ['https://www.weforum.org/about/world-economic-forum-terms-of-use/']),
    ('futurity', 'Futurity', ['https://www.futurity.org/feed/'], ['https://www.futurity.org/about/']),
    ('eos', 'Eos', ['https://eos.org/feed'], ['https://eos.org/republishing', 'https://eos.org/about']),
    ('iea', 'IEA', ['https://www.iea.org/rss/news.xml', 'https://www.iea.org/rss/news'], ['https://www.iea.org/terms/creative-commons-cc-licenses', 'https://www.iea.org/terms']),
    ('ineq', 'Inequality.org', ['https://inequality.org/feed/'], ['https://inequality.org/about/']),
    ('wbblog', 'World Bank Blogs', ['https://blogs.worldbank.org/en/rss.xml', 'https://blogs.worldbank.org/rss.xml'], ['https://www.worldbank.org/en/about/legal/terms-and-conditions']),
    ('cgiar', 'CGIAR', ['https://www.cgiar.org/feed/'], ['https://www.cgiar.org/copyright/']),
    ('fao', 'FAO', ['https://www.fao.org/newsroom/rss/en'], ['https://www.fao.org/contact-us/terms/en/']),
    ('scifb', 'Science Feedback', ['https://science.feedback.org/feed/'], ['https://science.feedback.org/republishing-guidelines/']),
    ('civil', 'Civil Eats', ['https://civileats.com/feed/'], ['https://civileats.com/republishing/']),
    ('ensia', 'High Country News', ['https://www.hcn.org/feed/'], ['https://www.hcn.org/republishing/']),
    ('restof', 'Rest of World', ['https://restofworld.org/feed/latest', 'https://restofworld.org/feed/'], ['https://restofworld.org/about/']),
    ('icij', 'ICIJ', ['https://www.icij.org/feed/'], ['https://www.icij.org/about/republishing/']),
    ('un', 'UN News', ['https://news.un.org/feed/subscribe/en/news/all/rss.xml'], ['https://news.un.org/en/content/terms-of-use', 'https://www.un.org/en/about-us/copyright']),
    # governments: works of the US government have no copyright; GOV.UK is under the Open Government Licence; EU texts may be reused with credit
    ('ukhmt', 'HM Treasury', [GOV + 'hm-treasury'], ['https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/']),
    ('ukmod', 'UK Ministry of Defence', [GOV + 'ministry-of-defence'], []),
    ('ukfcdo', 'UK Foreign Office', [GOV + 'foreign-commonwealth-development-office'], []),
    ('ukhsa', 'UK Health Security Agency', [GOV + 'uk-health-security-agency'], []),
    ('ec', 'European Commission', ['https://ec.europa.eu/commission/presscorner/api/rss?language=en', 'https://ec.europa.eu/commission/presscorner/rss/en'], ['https://commission.europa.eu/legal-notice_en']),
    ('ep', 'European Parliament', ['https://www.europarl.europa.eu/rss/doc/press-releases/en.xml', 'https://www.europarl.europa.eu/rss/doc/top-stories/en.xml'], ['https://www.europarl.europa.eu/legal-notice/en/']),
    ('nasa', 'NASA', ['https://www.nasa.gov/feed/', 'https://www.nasa.gov/news-release/feed/'], ['https://www.nasa.gov/nasa-brand-center/images-and-media/']),
    ('nasa-eo', 'NASA Earth Observatory', ['https://earthobservatory.nasa.gov/feeds/earth-observatory.rss', 'https://earthobservatory.nasa.gov/feeds/image-of-the-day.rss', 'https://science.nasa.gov/earth/earth-observatory/feed/'], []),
    ('noaa', 'NOAA', ['https://www.noaa.gov/rss.xml', 'https://www.noaa.gov/media-releases/rss.xml', 'https://research.noaa.gov/feed/'], ['https://www.noaa.gov/disclaimer']),
    ('climgov', 'Climate.gov', ['https://www.climate.gov/feeds/news-features/highlights.rss'], []),
    ('usgs', 'USGS', ['https://www.usgs.gov/news/national-news-release/feed', 'https://www.usgs.gov/news/feed'], []),
    ('eia', 'EIA', ['https://www.eia.gov/rss/todayinenergy.xml'], ['https://www.eia.gov/about/copyrights_reuse.php']),
    ('doe', 'US Department of Energy', ['https://www.energy.gov/rss.xml', 'https://www.energy.gov/news/rss.xml'], []),
    ('census', 'US Census Bureau', ['https://www.census.gov/content/census/en/newsroom/press-releases.xml/_jcr_content.feed', 'https://www.census.gov/newsroom/press-releases.xml'], []),
    ('cbo', 'CBO', ['https://www.cbo.gov/publications/all/rss.xml', 'https://www.cbo.gov/rss.xml'], []),
    ('gao', 'GAO', ['https://www.gao.gov/rss/reports.xml'], ['https://www.gao.gov/copyright']),
    ('treas', 'US Treasury', ['https://home.treasury.gov/rss/press.xml', 'https://home.treasury.gov/news/press-releases/feed'], []),
    ('ftc', 'FTC', ['https://www.ftc.gov/feeds/press-release.xml'], []),
    ('fdic', 'FDIC', ['https://www.fdic.gov/news/press-releases/rss.xml', 'https://public.govdelivery.com/topics/USFDIC_26/feed.rss'], []),
    ('cftc', 'CFTC', ['https://www.cftc.gov/RSS/RSSGP/rssgp.xml', 'https://www.cftc.gov/rss/pressreleases.xml'], []),
    ('nist', 'NIST', ['https://www.nist.gov/news-events/news/rss.xml'], []),
    ('nsf', 'NSF', ['https://www.nsf.gov/rss/rss_www_news.xml', 'https://www.nsf.gov/rss/news.xml'], []),
    ('usda', 'USDA', ['https://www.usda.gov/rss/latest-releases.xml', 'https://www.usda.gov/about-usda/news/press-releases/rss.xml'], []),
    ('ers', 'USDA Economic Research Service', ['https://www.ers.usda.gov/rss/amber-waves', 'https://www.ers.usda.gov/amber-waves/rss', 'https://www.ers.usda.gov/rss-feeds/'], []),
    ('ars', 'USDA Agricultural Research Service', ['https://www.ars.usda.gov/rss/news/', 'https://www.ars.usda.gov/news-events/news/rss'], []),
    ('state', 'US State Department', ['https://www.state.gov/rss-feed/press-releases/feed/', 'https://www.state.gov/feed/'], []),
    ('dod', 'US Defense Department', ['https://www.war.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=945&max=20', 'https://www.defense.gov/DesktopModules/ArticleCS/RSS.ashx?ContentType=1&Site=945&max=20'], []),
    ('cdc', 'CDC', ['https://tools.cdc.gov/api/v2/resources/media/132608.rss', 'https://www.cdc.gov/media/rss.xml'], []),
    ('nih', 'NIH', ['https://www.nih.gov/news-releases/feed.xml', 'https://www.nih.gov/news-events/news-releases/rss.xml'], []),
    ('fda', 'FDA', ['https://www.fda.gov/about-fda/contact-fda/stay-informed/rss-feeds/press-releases/rss.xml'], []),
    ('nws', 'National Hurricane Center', ['https://www.nhc.noaa.gov/index-at.xml'], []),
    # second round: rules or feeds that the first look could not settle
    ('r-invmw', 'Investigate Midwest', ['https://www.investigatemidwest.org/rss/', 'https://investigatemidwest.org/feed/'], ['https://www.investigatemidwest.org/republish-our-work/']),
    ('r-grist', 'Grist', ['https://grist.org/feed/'], ['https://grist.org/terms/', 'https://grist.org/politics/california-governor-gavin-newsoms-complicated-climate-legacy/']),
    ('r-ycc', 'Yale Climate Connections', ['https://yaleclimateconnections.org/feed/'], ['https://yaleclimateconnections.org/2026/12/an-electric-bus-for-dogs-is-turning-heads-in-savannah-georgia/']),
    ('r-votebeat', 'Votebeat', ['https://www.votebeat.org/arc/outboundfeeds/rss/'], ['https://www.votebeat.org/pages/republishing/', 'https://www.votebeat.org/republish/texas/2026/12/23/trump-department-justice-request-texas-voter-roll-2026-election/']),
    ('r-healthbeat', 'Healthbeat', ['https://www.healthbeat.org/arc/outboundfeeds/rss/?outputType=xml', 'https://www.healthbeat.org/arc/outboundfeeds/rss/category/national/?outputType=xml'], []),
    ('r-mit', 'MIT News', ['https://news.mit.edu/rss/feed'], ['https://news.mit.edu/terms-of-use']),
    ('r-un', 'UN News', ['https://news.un.org/feed/subscribe/en/news/all/rss.xml'], ['https://www.un.org/en/about-us/copyright', 'https://www.un.org/en/about-us/terms-of-use']),
    ('r-fao', 'FAO', ['https://www.fao.org/newsroom/en/rss', 'https://www.fao.org/newsroom/rss-feeds/en', 'https://www.fao.org/news/rss-feed/en/', 'https://www.fao.org/feeds/fao-newsroom-rss', 'https://www.fao.org/newsroom/feed/en'], ['https://www.fao.org/newsroom/en']),
    ('r-scidev', 'SciDev.Net', ['https://www.scidev.net/global/feed/', 'https://www.scidev.net/global/news/feed/'], []),
    ('r-hcn', 'High Country News', ['https://www.hcn.org/feed/'], ['https://www.hcn.org/syndication/']),
    ('r-canary', 'Canary Media', ['https://www.canarymedia.com/rss.rss', 'https://www.canarymedia.com/feed', 'https://www.canarymedia.com/articles.rss'], ['https://www.canarymedia.com/republish', 'https://www.canarymedia.com/about']),
    ('r-yonder', 'The Daily Yonder', ['https://dailyyonder.com/feed/'], ['https://dailyyonder.com/republishing-guidelines/', 'https://dailyyonder.com/republish/']),
    ('r-floodl', 'Floodlight', ['https://floodlightnews.org/rss/'], ['https://floodlightnews.org/republish/']),
    ('r-sentient', 'Sentient', ['https://sentientmedia.org/feed/'], ['https://sentientmedia.org/republish/', 'https://sentientmedia.org/republishing-guidelines/']),
    ('r-nyfed', 'Liberty Street Economics', ['https://libertystreeteconomics.newyorkfed.org/feed/'], ['https://www.newyorkfed.org/privacy/termsofuse', 'https://www.newyorkfed.org/termsofuse', 'https://libertystreeteconomics.newyorkfed.org/about-the-blog/']),
    ('r-stlfed', 'St. Louis Fed', ['https://www.stlouisfed.org/rss/page%20resources/publications/blog-entries', 'https://www.stlouisfed.org/on-the-economy/rss'], ['https://www.stlouisfed.org/about-us/legal-information', 'https://www.stlouisfed.org/legal']),
    ('r-sffed', 'San Francisco Fed', ['https://www.frbsf.org/research-and-insights/publications/economic-letter/feed/', 'https://www.frbsf.org/feed/'], ['https://www.frbsf.org/terms-of-use/', 'https://www.frbsf.org/about-us/terms-of-use/']),
    ('r-dalfed', 'Dallas Fed', ['https://www.dallasfed.org/rss/research.xml', 'https://www.dallasfed.org/rss/news.xml'], ['https://www.dallasfed.org/terms', 'https://www.dallasfed.org/tools/terms']),
    ('r-rba', 'Reserve Bank of Australia', ['https://www.rba.gov.au/rss/rss-cb-media-releases.xml', 'https://www.rba.gov.au/rss/rss-cb-speeches.xml'], ['https://www.rba.gov.au/copyright/']),
    ('r-boc', 'Bank of Canada', ['https://www.bankofcanada.ca/content_type/press-releases/feed/', 'https://www.bankofcanada.ca/utility/news/feed/'], ['https://www.bankofcanada.ca/terms/']),
    ('r-boe', 'Bank of England', ['https://www.bankofengland.co.uk/rss/news', 'https://www.bankofengland.co.uk/rss/speeches'], ['https://www.bankofengland.co.uk/legal']),
    ('r-statcan', 'Statistics Canada', ['https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom', 'https://www150.statcan.gc.ca/n1/dai-quo/ssi/homepage/rel-com/all_subjects-eng.atom'], ['https://www.statcan.gc.ca/en/terms-conditions/open-licence']),
    ('r-ons', 'ONS', ['https://www.ons.gov.uk/releasecalendar?rss', 'https://www.ons.gov.uk/publications?rss'], []),
    ('r-beis', 'UK energy department', [GOV + 'department-for-energy-security-and-net-zero'], []),
    ('r-defra', 'Defra', [GOV + 'department-for-environment-food-rural-affairs'], []),
    ('r-dsit', 'UK science department', [GOV + 'department-for-science-innovation-and-technology'], []),
    ('r-no10', 'UK Prime Minister', [GOV + 'prime-ministers-office-10-downing-street'], []),
    ('r-dhsc', 'UK health department', [GOV + 'department-of-health-and-social-care'], []),
    ('r-nasa', 'NASA', ['https://www.nasa.gov/news-release/feed/', 'https://www.nasa.gov/technology/feed/'], []),
    ('r-voa', 'VOA', ['https://www.voanews.com/api/zq$omekvi_', 'https://www.voanews.com/api/z-$otevtiq'], ['https://www.voanews.com/p/5338.html']),
    ('r-convag', 'The Conversation', [C + 'topics/agriculture-1012/articles.atom', C + 'topics/farming-1101/articles.atom', C + 'topics/food-system-3103/articles.atom'], []),
    ('r-convmin', 'The Conversation', [C + 'topics/energy-662/articles.atom', C + 'topics/critical-minerals-41188/articles.atom', C + 'topics/mining-303/articles.atom'], []),
    ('r-convpov', 'The Conversation', [C + 'topics/poverty-498/articles.atom', C + 'topics/hunger-2091/articles.atom', C + 'topics/famine-4040/articles.atom', C + 'topics/humanitarian-aid-4044/articles.atom'], []),
    ('r-hill', 'The Texas Tribune', ['https://feeds.texastribune.org/feeds/main/', 'https://www.texastribune.org/feeds/main/'], ['https://www.texastribune.org/republishing-guidelines/']),
    ('r-capital', 'CalMatters', ['https://calmatters.org/feed/'], ['https://calmatters.org/republish/', 'https://calmatters.org/about/policies/republishing/']),
    ('r-markup', 'The Markup', ['https://themarkup.org/feeds/rss.xml'], ['https://themarkup.org/republish']),
    # third round: headline feeds of large, established outlets, and feeds in the older RSS 1.0 form
    ('h-wsj', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/RSSMarketsMain', 'https://feeds.a.dj.com/rss/RSSMarketsMain.xml'], []),
    ('h-wsj-biz', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/WSJcomUSBusiness', 'https://feeds.a.dj.com/rss/WSJcomUSBusiness.xml'], []),
    ('h-wsj-econ', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/socialeconomyfeed', 'https://feeds.content.dowjones.io/public/rss/RSSEconomy'], []),
    ('h-wsj-world', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/RSSWorldNews', 'https://feeds.a.dj.com/rss/RSSWorldNews.xml'], []),
    ('h-wsj-tech', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/RSSWSJD', 'https://feeds.a.dj.com/rss/RSSWSJD.xml'], []),
    ('h-wsj-pol', 'The Wall Street Journal', ['https://feeds.content.dowjones.io/public/rss/socialpoliticsfeed'], []),
    ('h-nyt-econ', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Economy.xml'], ['https://www.nytimes.com/rss', 'https://help.nytimes.com/hc/en-us/articles/115014893428-Terms-of-service']),
    ('h-nyt-biz', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Business.xml'], []),
    ('h-nyt-world', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/World.xml'], []),
    ('h-nyt-pol', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Politics.xml'], []),
    ('h-nyt-health', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Health.xml'], []),
    ('h-nyt-climate', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Climate.xml'], []),
    ('h-nyt-tech', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml'], []),
    ('h-nyt-sci', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/Science.xml'], []),
    ('h-nyt-energy', 'The New York Times', ['https://rss.nytimes.com/services/xml/rss/nyt/EnergyEnvironment.xml'], []),
    ('h-bbg-mkt', 'Bloomberg', ['https://feeds.bloomberg.com/markets/news.rss'], []),
    ('h-bbg-econ', 'Bloomberg', ['https://feeds.bloomberg.com/economics/news.rss'], []),
    ('h-bbg-pol', 'Bloomberg', ['https://feeds.bloomberg.com/politics/news.rss'], []),
    ('h-bbg-tech', 'Bloomberg', ['https://feeds.bloomberg.com/technology/news.rss'], []),
    ('h-bbg-crypto', 'Bloomberg', ['https://feeds.bloomberg.com/crypto/news.rss'], []),
    ('h-bbg-green', 'Bloomberg', ['https://feeds.bloomberg.com/green/news.rss'], []),
    ('h-econ-fin', 'The Economist', ['https://www.economist.com/finance-and-economics/rss.xml'], []),
    ('h-econ-biz', 'The Economist', ['https://www.economist.com/business/rss.xml'], []),
    ('h-econ-intl', 'The Economist', ['https://www.economist.com/international/rss.xml'], []),
    ('h-wapo-biz', 'The Washington Post', ['https://feeds.washingtonpost.com/rss/business'], []),
    ('h-wapo-world', 'The Washington Post', ['https://feeds.washingtonpost.com/rss/world'], []),
    ('h-wapo-pol', 'The Washington Post', ['https://feeds.washingtonpost.com/rss/politics'], []),
    ('h-ft-comm', 'Financial Times', ['https://www.ft.com/commodities?format=rss'], []),
    ('h-ft-world', 'Financial Times', ['https://www.ft.com/world?format=rss'], []),
    ('h-npr-econ', 'NPR', ['https://feeds.npr.org/1017/rss.xml', 'https://feeds.npr.org/1006/rss.xml'], []),
    ('h-npr-clim', 'NPR', ['https://feeds.npr.org/1167/rss.xml', 'https://feeds.npr.org/1025/rss.xml'], []),
    ('h-pbs-pol', 'PBS News', ['https://www.pbs.org/newshour/feeds/rss/politics'], []),
    ('h-pbs-econ', 'PBS News', ['https://www.pbs.org/newshour/feeds/rss/economy'], []),
    ('h-pbs-health', 'PBS News', ['https://www.pbs.org/newshour/feeds/rss/health'], []),
    ('h-f24', 'France 24', ['https://www.france24.com/en/rss'], []),
    ('h-abc-pol', 'ABC News', ['https://abcnews.go.com/abcnews/politicsheadlines'], []),
    ('h-we-pol', 'Washington Examiner', ['https://www.washingtonexaminer.com/section/news/feed', 'https://www.washingtonexaminer.com/category/news/feed', 'https://www.washingtonexaminer.com/feed'], []),
    ('h-dispatch', 'National Review', ['https://www.nationalreview.com/news/feed/'], []),
    ('h-sciam', 'Scientific American', ['http://rss.sciam.com/ScientificAmerican-Global', 'https://www.scientificamerican.com/platform/syndication/rss/'], []),
    ('h-science', 'Science', ['https://www.science.org/rss/news_current.xml'], []),
    ('h-natclim', 'Nature', ['https://www.nature.com/nclimate.rss'], []),
    ('h-eo', 'NASA Earth Observatory', ['https://science.nasa.gov/feed/?science_org=19791%2C11&content_types=content-types-image-article', 'https://earthobservatory.nasa.gov/feeds/image-of-the-day.rss', 'https://science.nasa.gov/earth/feed/'], []),
    ('h-nwsnews', 'NOAA', ['https://www.noaa.gov/media-releases/rss.xml', 'https://www.noaa.gov/feed/media-release', 'https://www.nesdis.noaa.gov/rss.xml', 'https://research.noaa.gov/feed/'], []),
    ('h-ap', 'Associated Press', ['https://apnews.com/index.rss', 'https://apnews.com/business.rss', 'https://apnews.com/hub/business.rss'], []),
    ('h-reuters', 'Reuters', ['https://www.reuters.com/arc/outboundfeeds/rss/?outputType=xml', 'https://www.reuters.com/arc/outboundfeeds/news-sitemap/?outputType=xml'], []),
    ('h-rba', 'Reserve Bank of Australia', ['https://www.rba.gov.au/rss/rss-cb-media-releases.xml'], []),
    ('h-rba-sp', 'Reserve Bank of Australia', ['https://www.rba.gov.au/rss/rss-cb-speeches.xml'], []),
    ('h-boc', 'Bank of Canada', ['https://www.bankofcanada.ca/content_type/press-releases/feed/'], []),
    ('h-boc-sp', 'Bank of Canada', ['https://www.bankofcanada.ca/content_type/speeches/feed/'], []),
    ('h-statcan', 'Statistics Canada', ['https://www150.statcan.gc.ca/n1/rss/dai-quo/0-eng.atom'], []),
    ('h-scidev', 'SciDev.Net', ['https://www.scidev.net/global/feed/'], []),
    ('h-stl', 'St. Louis Fed', ['https://www.stlouisfed.org/rss/page%20resources/publications/blog-entries'], ['https://www.stlouisfed.org/about-us/legal-information']),
    ('h-mit', 'MIT News', ['https://news.mit.edu/rss/feed'], ['https://news.mit.edu/terms-of-use']),
    ('h-convuk', 'The Conversation', [C + 'uk/business/articles.atom'], []),
    ('h-convau', 'The Conversation', [C + 'au/business/articles.atom'], []),
    ('h-convca', 'The Conversation', [C + 'ca/business/articles.atom'], []),
    ('h-convukpol', 'The Conversation', [C + 'uk/politics/articles.atom'], []),
    ('h-convukenv', 'The Conversation', [C + 'uk/environment/articles.atom'], []),
    ('h-convafrica', 'The Conversation', [C + 'africa/articles.atom'], []),
    ('h-convglob', 'The Conversation', [C + 'global/articles.atom'], []),
    ('h-ferc', 'Federal Reserve Bank of San Francisco', ['https://www.frbsf.org/feed/'], ['https://www.frbsf.org/terms/', 'https://www.frbsf.org/about-us/website-policies/']),
]
JSON_APIS = [
    ('EC press corner', 'https://ec.europa.eu/commission/presscorner/api/documents?reference=STATEMENT/26/2927&language=en'),
    ('World Bank news', 'https://search.worldbank.org/api/v2/news?format=json&rows=3&lang_exact=English&sort=lnchdt&order=desc'),
    ('GOV.UK content', 'https://www.gov.uk/api/content/government/news/over-150-defence-sites-become-anti-drone-zones-as-part-of-enhanced-base-security-measures'),
    ('CDC media', 'https://tools.cdc.gov/api/v2/resources/media/767280.json'),
]
WORDS = re.compile(r'licen[cs]|creative commons|republish|reproduc|automat|wholesale|systematic|scrap|\bbots?\b|pixel|counter|tracking|\bedit|commercial|\bfeeds?\b|\brss\b|\bapps?\b|aggregat|attribut|credit|public domain|copyright|reuse|re-use', re.I)
CCURL = re.compile(r'creativecommons\.org/(?:licenses|publicdomain)/[a-z-]+/[\d.]+', re.I)
PIXEL = re.compile(r'<(?:img|script)[^>]+src=["\']([^"\']*(?:count(?:er)?|pixel|ping|republish|1x1|beacon|track)[^"\']*)["\']', re.I)
RULES_LINK = re.compile(r'href=["\']([^"\']*(?:republish|reprint|syndicat|copyright|creative-commons|licen[cs]e|terms)[^"\']*)["\']', re.I)


def text(raw):
    s = re.sub(r'(?is)<(script|style|noscript|svg|nav|header|form)\b.*?</\1>', ' ', raw)
    s = re.sub(r'(?i)</(p|li|h\d|div|tr|section)>|<br[^>]*>', '\n', s)
    return html.unescape(re.sub(r'<[^>]+>', ' ', s))


def whole(url):
    """A rules page's text as it stands, for reading every condition."""
    try:
        t = re.sub(r'[ \t]+', ' ', text(N.get(url, 20).decode('utf-8', 'replace'))); t = re.sub(r'\s*\n\s*', '\n', t)
        i = min([m.start() for m in re.finditer(r'(?i)republish|reprint|syndicat|permission free of charge', t)] or [0])
        return f'\n== text {url}\n' + t[max(0, i - 700):i + 5200]
    except Exception as e:
        return f'\n== text {url}: {type(e).__name__} {str(e)[:80]}'


def rules(url):
    try:
        raw = N.get(url, 20).decode('utf-8', 'replace')
    except Exception as e:
        return f'   rules {url}: {type(e).__name__} {str(e)[:60]}'
    out, seen = [], set()
    for line in text(raw).split('\n'):
        for s in re.split(r'(?<=[.!?])\s+', re.sub(r'\s+', ' ', line).strip()):
            if 25 < len(s) < 420 and WORDS.search(s) and s not in seen:
                seen.add(s); out.append(s)
    return f'   rules {url} [{", ".join(sorted(set(CCURL.findall(raw)))[:4])}]\n' + '\n'.join('     - ' + s for s in out[:26])


def feed(url):
    raw = N.get(url, 25)
    root = N.feed_root(raw); rows = []
    for it in list(root.iter('item')) or root.findall('atom:entry', N.NS):
        if it.tag == 'item':
            u = (it.findtext('link') or it.findtext('guid') or '').strip(); body = it.findtext('content:encoded', namespaces=N.NS) or it.findtext('description') or ''
            by = it.findtext('dc:creator', namespaces=N.NS) or it.findtext('author') or ''; d = N.when(it.findtext('pubDate') or it.findtext('dc:date', namespaces=N.NS))
        else:
            u = next((l.get('href') for l in it.findall('atom:link', N.NS) if l.get('rel', 'alternate') == 'alternate' and l.get('href')), '')
            body = it.findtext('atom:content', namespaces=N.NS) or it.findtext('atom:summary', namespaces=N.NS) or ''
            by = ', '.join(x.text or '' for x in it.findall('atom:author/atom:name', N.NS)); d = N.when(it.findtext('atom:published', namespaces=N.NS) or it.findtext('atom:updated', namespaces=N.NS))
        e = it.find('title') if it.find('title') is not None else it.find('atom:title', N.NS); t = re.sub(r'\s+', ' ', ''.join(e.itertext())).strip() if e is not None else ''
        rows.append((t, u, body, by.strip(), d))
    return raw, rows


def one(c):
    fid, name, feeds, pages = c; out = [f'\n== {fid}  {name}']
    rows = None
    for f in feeds:
        try:
            raw, rows = feed(f)
            if rows: out.append(f'   feed {f}: {len(rows)} items'); break
            out.append(f'   feed {f}: empty')
        except Exception as e:
            out.append(f'   feed {f}: {type(e).__name__} {str(e)[:70]}')
    if rows:
        L = [len(re.sub(r'<[^>]+>', '', b)) for _, _, b, _, _ in rows]; new = max((d for *_, d in rows if d), default=None)
        px = [m for _, _, b, _, _ in rows for m in PIXEL.findall(b)]
        out.append(f'   newest {new.isoformat()[:16] if new else "?"}; text in the feed: median {sorted(L)[len(L) // 2]}, longest {max(L)}; bylines {sum(1 for r in rows if r[3])}/{len(rows)}; counters {len(px)}' + (f' e.g. {px[0][:120]}' if px else ''))
        out.append(f'   e.g. "{rows[0][0][:90]}" by {rows[0][3][:70] or "?"} | {rows[0][1][:140]}')
        tail = re.sub(r'\s+', ' ', re.sub(r'<(?!a |/a|img|script)[^>]+>', ' ', rows[0][2]))[-420:]
        out.append('   feed text ends: ' + tail)
        try:
            pg = N.get(rows[0][1], 20).decode('utf-8', 'replace'); body = [FT.words_of(x) for x in FT.blocks(FT.body_of(FT.tree(pg), pg), rows[0][1])]
            out.append(f'   article page: {len(pg) // 1000} KB, licences {sorted(set(CCURL.findall(pg)))[:3]}, "republish" x{len(re.findall("republish", pg, re.I))}, counters {[p[:110] for p in PIXEL.findall(pg)][:3]}, text found {len(body)} blocks ({sum(map(len, body))} characters)')
            links = sorted({urllib.parse.urljoin(rows[0][1], html.unescape(u)) for u in RULES_LINK.findall(pg)})
            out.append('   rules links: ' + ' | '.join(links[:7]))
        except Exception as e:
            out.append(f'   article page: {type(e).__name__} {str(e)[:70]}')
    for p in pages: out.append(rules(p))
    return '\n'.join(out)


def api(a):
    try:
        raw = N.get(a[1], 25).decode('utf-8', 'replace'); return f'\n== api {a[0]}: {len(raw)} characters\n   ' + re.sub(r'\s+', ' ', raw)[:1800]
    except Exception as e:
        return f'\n== api {a[0]}: {type(e).__name__} {str(e)[:80]}'


def outline(url):
    """How a page is built: the elements that hold its text, with their names, to help fulltext.py find the article."""
    try: raw = N.get(url, 25).decode('utf-8', 'replace')
    except Exception as e: return f'\n== page {url}: {type(e).__name__} {str(e)[:80]}'
    out = [f'\n== page {url}: {len(raw)} characters; authors {re.findall(r"<meta[^>]+(?:author|creator)[^>]*>", raw, re.I)[:3]}']
    if not raw.lstrip()[:15].lower().startswith(('<!doctype html', '<html')): return out[0] + '\n' + re.sub(r'\s+', ' ', raw)[:2600]
    root = FT.tree(raw)
    def go(n, d):
        for k in n.kids:
            if isinstance(k, FT.Node) and k.n > .03 * root.n and d < 14:
                if k.tag not in ('p', 'li', 'span', 'a', 'strong', 'em', 'td', 'tr', 'tbody'): out.append('   ' + '  ' * d + f'{k.tag}.{k.names().strip()[:80]} {k.n}')
                go(k, d + 1)
    go(root, 0); b = FT.body_of(root, raw); out.append(f'   picked: {b.tag}.{b.names().strip()[:90]} {b.n} of {root.n}')
    for x in FT.blocks(b, url)[:3]: out.append('   | ' + str(x)[:300])
    return '\n'.join(out[:70])


if __name__ == '__main__':
    only = set(sys.argv[1:])
    for a in sys.argv[1:]:
        if a.startswith('http'): print(outline(a), flush=True)
    if 'apis' in only:
        for a in JSON_APIS: print(api(a), flush=True)
    for a in sorted(only):   # text:<id> prints that publisher's rules in full
        if a.startswith('text:'):
            for c in CANDIDATES:
                if c[0] == a[5:]:
                    for u in c[3]: print(whole(u), flush=True)
    for x in ('r', 'h'):
        if 'round-' + x in only: only |= {c[0] for c in CANDIDATES if c[0].startswith(x + '-')}
    with ThreadPoolExecutor(8) as ex:
        for r in ex.map(one, [c for c in CANDIDATES if not only or c[0] in only]): print(r, flush=True)
