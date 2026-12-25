"""Who the News pages read, and on what terms.

Every publisher here is an established news organisation, an official body, a university or research group, or a nonprofit
newsroom. The same rule holds for all of them, whatever their politics: named editors, a public corrections policy, news pages
only. Opinion pieces are left out for everyone (fetch_news.soft and fetch_news.OPINION).

Most publishers allow a headline, a short summary and a link. The ones in FULL also allow the whole article to be shown somewhere
else, under a licence or a written policy, and only those are shown in full. Their rules were read on 25 Dec 2026 with
check_sources.py; run it again now and then, because rules change.

If the site or the apps ever carry ads, charge money or belong to a business, set COMMERCIAL to True: every source whose terms are
for non-commercial use only then drops out by itself, headlines included where the feed's own terms say so."""

COMMERCIAL = False

# label, address of the licence, for non-commercial use only
LICENCE = {
    'pd': ('Public domain, US government', None, False),
    'ogl': ('Open Government Licence v3.0', 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/', False),
    'by4': ('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/', False),
    'by3': ('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/', False),
    'by': ('CC BY', 'https://creativecommons.org/licenses/by/4.0/', False),
    'by-nd4': ('CC BY-ND 4.0', 'https://creativecommons.org/licenses/by-nd/4.0/', False),
    'by-nc4': ('CC BY-NC 4.0', 'https://creativecommons.org/licenses/by-nc/4.0/', True),
    'by-nc-nd4': ('CC BY-NC-ND 4.0', 'https://creativecommons.org/licenses/by-nc-nd/4.0/', True),
    'by-nc-nd3': ('CC BY-NC-ND 3.0', 'https://creativecommons.org/licenses/by-nc-nd/3.0/us/', True),
    'cc3': ('Creative Commons 3.0', 'https://creativecommons.org/licenses/by-nc-nd/3.0/us/', True),
    'perm': ('With the publisher’s permission', None, False),
    'perm-nc': ('With the publisher’s permission', None, True),
    'guardian': ('Guardian Open Platform', 'https://open-platform.theguardian.com/', True),
}

# Publishers whose articles may be shown whole.
#   lic    licence, from LICENCE            how   where the text comes from: feed, page, govuk, ec, worldbank, guardian
#   rules  the page with the conditions     cap   newest stories kept per list (never everything a publisher puts out)
#   wait   hours to wait before showing it  end   a line the publisher asks for under the article
#   own    names that count as the publisher's own when a story says where it first appeared
#   px     the publisher's reading counter, which it asks republishers to keep
#   at     class of the element that holds the article        stop   the first line that is no longer the article
#   cut    lines of page furniture (never a line of the story: several licences do not allow changes)
FULL = {
    'The Conversation': dict(lic='by-nd4', how='feed', cap=8, px=r'https://counter\.theconversation\.com/content/\d+/count\.gif[^"\'\s>]*', rules='https://theconversation.com/us/republishing-guidelines'),
    'KFF Health News': dict(lic='by-nc-nd4', how='feed', cap=12, px=r'https://kffhealthnews\.org/\?republication-pixel=true[^"\'\s>]*', rules='https://kffhealthnews.org/syndication/'),
    'Stateline': dict(lic='by-nc-nd4', how='feed', cap=16, own=('States Newsroom', 'Stateline'), rules='https://stateline.org/republishing-guidelines/'),
    'Florida Phoenix': dict(lic='by-nc-nd4', how='feed', cap=12, own=('States Newsroom', 'Florida Phoenix'), rules='https://floridaphoenix.com/republishing-guidelines/'),
    'Votebeat': dict(lic='by-nc-nd4', how='feed', cap=12, rules='https://www.votebeat.org/pages/republishing/'),
    'Healthbeat': dict(lic='by-nc-nd4', how='feed', cap=12, rules='https://www.healthbeat.org/pages/republishing/'),
    'Carbon Brief': dict(lic='by-nc-nd4', how='feed', cap=10, cut=r'^(Article Contents|Expand menu|Collapse menu)$', rules='https://www.carbonbrief.org/about-us/'),
    'Global Voices': dict(lic='by3', how='feed', cap=10, cut=r'^Originally published on( Global Voices)?\b.{0,20}$', rules='https://globalvoices.org/about/global-voices-attribution-policy/'),
    'Dialogue Earth': dict(lic='by-nc-nd4', how='feed', cap=10, wait=48, rules='https://dialogue.earth/en/republishing/'),
    'Mongabay': dict(lic='by-nd4', how='page', cap=12, stop=r'^(Credits|Topics)$', cut=r'^(Banner|Header) image\b', rules='https://news.mongabay.com/copyright/creative-commons/'),
    'Our World in Data': dict(lic='by4', how='page', cap=8, rules='https://ourworldindata.org/faqs'),
    'EFF': dict(lic='by4', how='feed', cap=8, rules='https://www.eff.org/copyright'),
    'Eos': dict(lic='by-nc-nd3', how='feed', cap=12, cut=r'^Return to The Landslide Blog', rules='https://eos.org/'),
    'Futurity': dict(lic='by4', how='feed', cap=10, rules='https://www.futurity.org/about/'),
    'Yale Climate Connections': dict(lic='by-nc-nd4', how='page', cap=10, cut=r'^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[.,] [A-Z].{4,24}\d{4}$|^Republish our articles', px=r'https://yaleclimateconnections\.org/\?republication-pixel=true[^"\'\s>]*', rules='https://yaleclimateconnections.org/'),
    'Tax Foundation': dict(lic='by-nc4', how='page', cap=8, stop=r'^Stay informed on the tax|^Subscribe$', rules='https://taxfoundation.org/copyright-notice/'),
    'Inequality.org': dict(lic='cc3', how='page', cap=8, rules='https://inequality.org/about/'),
    'MIT News': dict(lic='perm', how='feed', cap=12, end='Reprinted with permission of MIT News, http://news.mit.edu/', rules='https://news.mit.edu/terms-of-use'),
    'St. Louis Fed': dict(lic='perm', how='page', cap=10, stl=True, rules='https://www.stlouisfed.org/about-us/legal-information'),
    'World Bank': dict(lic='perm-nc', how='worldbank', cap=12, rules='https://www.worldbank.org/en/about/legal/terms-and-conditions'),
    'FAO': dict(lic='perm', how='page', cap=12, stop=r'^(More on this topic|Contact)$', rules='https://www.fao.org/contact-us/terms/en/'),
    'Bank of Canada': dict(lic='perm', how='page', cap=5, rules='https://www.bankofcanada.ca/terms/'),
    'Reserve Bank of Australia': dict(lic='by4', how='page', cap=5, cut=r'^(Audio\b.*|Q&A Transcript|Transcript)$', stop=r'^(Enquiries|Underlying data)$', rules='https://www.rba.gov.au/copyright/'),
    'European Central Bank': dict(lic='perm', how='page', cap=12, stop=r'^(European Central Bank|CONTACT|Media contacts|Find out more about related content)$', rules='https://www.ecb.europa.eu/services/using-our-site/disclaimer/html/index.en.html'),
    'European Commission': dict(lic='by4', how='ec', cap=12, rules='https://commission.europa.eu/legal-notice_en'),
    'HM Treasury': dict(lic='ogl', how='govuk', cap=10), 'UK Ministry of Defence': dict(lic='ogl', how='govuk', cap=10), 'UK Foreign Office': dict(lic='ogl', how='govuk', cap=10),
    'UK Health Security Agency': dict(lic='ogl', how='govuk', cap=10), 'UK Department of Health': dict(lic='ogl', how='govuk', cap=8), 'Defra': dict(lic='ogl', how='govuk', cap=10),
    'UK Department for Energy': dict(lic='ogl', how='govuk', cap=10), 'UK Department for Science': dict(lic='ogl', how='govuk', cap=6),
    'Federal Reserve': dict(lic='pd', how='page', cap=18, stop=r'^For media inquiries'), 'BEA': dict(lic='pd', how='page', cap=14, cut=r'^(Next release|As part of ongoing efforts to modernize)'),
    'EIA': dict(lic='pd', how='page', cap=18, at='tie-article', stop=r'^More recent articles', cut=r'^(In-brief analysis|In-depth analysis|Data source|Note:)'), 'USGS': dict(lic='pd', how='page', cap=10),
    'NIST': dict(lic='pd', how='page', cap=10), 'CDC': dict(lic='pd', how='page', cap=10, at='cdc-dfe-body__center', stop=r'^###|^Sources and Page Info|^Content Source$', cut=r'^Release$|^CDC Media Relations|^\(\d{3}\) \d{3}|^https?://\S+$|^For immediate release'),
    'FDA': dict(lic='pd', how='page', cap=10, cut=r'^(For Immediate Release|Media|Consumer|Inquiries)\s*:|^#+$'), 'NASA': dict(lic='pd', how='feed', cap=10, at='entry-content', stop=r'^(Keep Exploring|Related Multimedia|Discover More Topics|Explore More|Share|Details|Related Terms|(News )?Media Contacts?)\b|^-end-$', cut=r'^\d+ min read$'),
    'NOAA': dict(lic='pd', how='feed', cap=8), 'GAO': dict(lic='pd', how='feed', cap=10, heads=r'(What GAO Found|Why GAO Did This Study|What GAO Recommends)'), 'FDIC': dict(lic='pd', how='feed', cap=10, stop=r'^MEDIA CONTACT'), 'USDA research': dict(lic='pd', how='feed', cap=8),
    'The Guardian': dict(lic='guardian', how='guardian', cap=40, rules='https://www.theguardian.com/open-platform/terms-and-conditions'),
}
# headline feeds whose own terms are for non-commercial use
FEED_NC = {'The New York Times', 'The Wall Street Journal', 'MarketWatch', 'Financial Times', 'The Economist', 'The Washington Post', 'Bloomberg', 'BBC', 'BBC Sport', 'The Guardian', 'NPR', 'CNBC'}

# what each publisher is, for the list of sources on the News page
ABOUT = {
    'The New York Times': 'Newspaper', 'The Wall Street Journal': 'Newspaper', 'The Washington Post': 'Newspaper', 'Financial Times': 'Newspaper', 'The Guardian': 'Newspaper', 'The Economist': 'Weekly newspaper',
    'Bloomberg': 'Business news service', 'CNBC': 'Business news channel', 'MarketWatch': 'Business news, Dow Jones', 'CoinDesk': 'Trade publication, digital assets',
    'BBC': 'Public broadcaster, UK', 'BBC Sport': 'Public broadcaster, UK', 'NPR': 'Public radio, US', 'PBS News': 'Public television, US', 'DW': 'Public broadcaster, Germany', 'France 24': 'Public broadcaster, France', 'Al Jazeera': 'Broadcaster, Qatar',
    'CBS News': 'Broadcaster, US', 'ABC News': 'Broadcaster, US', 'Fox News': 'Broadcaster, US', 'Politico': 'Political news', 'The Hill': 'Political news', 'Roll Call': 'Congress news', 'Washington Examiner': 'Political news',
    'The Conversation': 'Scholars, edited by journalists', 'KFF Health News': 'Nonprofit newsroom', 'Stateline': 'Nonprofit newsroom', 'Florida Phoenix': 'Nonprofit newsroom', 'Votebeat': 'Nonprofit newsroom', 'Healthbeat': 'Nonprofit newsroom', 'Carbon Brief': 'Nonprofit newsroom',
    'Global Voices': 'Nonprofit newsroom', 'Dialogue Earth': 'Nonprofit newsroom', 'Mongabay': 'Nonprofit newsroom', 'Inside Climate News': 'Nonprofit newsroom', 'The New Humanitarian': 'Nonprofit newsroom', 'Investigate Midwest': 'Nonprofit newsroom', 'Civil Eats': 'Nonprofit newsroom',
    'Yale Climate Connections': 'University news service', 'MIT News': 'University news', 'Futurity': 'Research news from universities', 'farmdoc daily': 'University of Illinois', 'Our World in Data': 'Research group, Oxford',
    'Eos': 'American Geophysical Union', 'Nature': 'Science journal', 'Science': 'Science journal', 'Scientific American': 'Science magazine', 'Quanta Magazine': 'Science magazine', 'IEEE Spectrum': 'Engineering magazine', 'MIT Technology Review': 'Technology magazine', 'Ars Technica': 'Technology news', 'The Verge': 'Technology news', 'TechCrunch': 'Technology news',
    'EFF': 'Digital rights group', 'STAT': 'Health and medicine news', 'Pew Research Center': 'Research group', 'Tax Foundation': 'Policy research group', 'Inequality.org': 'Policy research group', 'International Crisis Group': 'Conflict research group', 'International IDEA': 'Intergovernmental body', 'IFPRI': 'Research institute',
    'Mining Weekly': 'Trade publication', 'World-Grain': 'Trade publication', 'Food Dive': 'Trade publication', 'Agriculture Dive': 'Trade publication', 'Devex': 'Development news',
    'Federal Reserve': 'Central bank, US', 'European Central Bank': 'Central bank, euro area', 'Bank of Canada': 'Central bank', 'Reserve Bank of Australia': 'Central bank', 'Bank of England': 'Central bank', 'St. Louis Fed': 'Central bank research, US', 'New York Fed': 'Central bank research, US',
    'BEA': 'US statistics agency', 'US Census Bureau': 'US statistics agency', 'EIA': 'US energy statistics', 'USGS': 'US science agency', 'NASA': 'US space agency', 'NOAA': 'US weather and ocean agency', 'National Hurricane Center': 'US weather agency', 'NIST': 'US standards agency', 'CDC': 'US health agency', 'FDA': 'US food and drug regulator', 'GAO': 'Congress’s auditor, US', 'CBO': 'Congress’s budget office, US', 'FDIC': 'US bank regulator', 'USDA research': 'US farm science agency', 'US War Department': 'US government',
    'HM Treasury': 'UK government', 'UK Ministry of Defence': 'UK government', 'UK Foreign Office': 'UK government', 'UK Health Security Agency': 'UK government', 'UK Department of Health': 'UK government', 'Defra': 'UK government', 'UK Department for Energy': 'UK government', 'UK Department for Science': 'UK government',
    'European Commission': 'European Union', 'World Bank': 'Development bank', 'FAO': 'United Nations agency', 'UN News': 'United Nations', 'WHO': 'United Nations agency', 'ReliefWeb': 'United Nations service',
    'ESPN': 'Sports network', 'CBS Sports': 'Sports network', 'Sky Sports': 'Sports network, UK', 'MLB.com': 'League news', 'The Athletic': 'Sports news, New York Times', 'MMA Fighting': 'Sports news',
}


def allowed(name):
    """False for a publisher whose terms rule out commercial use, once the site is commercial."""
    return not COMMERCIAL or name not in FEED_NC


def policy(name):
    """The full-article terms for a publisher, or None when only the headline may be shown."""
    p = FULL.get(name)
    if not p or (COMMERCIAL and LICENCE[p['lic']][2]):
        return None
    return p
