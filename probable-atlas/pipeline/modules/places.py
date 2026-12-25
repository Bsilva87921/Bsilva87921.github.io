"""Country names to ISO codes, and the small country table every module page shares (countries.json)."""
import unicodedata
from common import *

ALIAS = {
    "bolivia": "BOL", "bolivia plurinational state of": "BOL", "brunei": "BRN", "brunei darussalam": "BRN", "burma": "MMR", "myanmar burma": "MMR", "myanmar": "MMR", "cape verde": "CPV", "cabo verde": "CPV", "china": "CHN", "china mainland": "CHN", "congo brazzaville": "COG", "congo": "COG", "republic of the congo": "COG", "republic of congo": "COG", "congo rep": "COG", "congo kinshasa": "COD", "democratic republic of the congo": "COD", "dr congo": "COD", "drc": "COD", "congo dem rep": "COD", "dr congo zaire": "COD", "cote d'ivoire": "CIV", "ivory coast": "CIV",
    "czechia": "CZE", "czech republic": "CZE", "egypt": "EGY", "egypt arab rep": "EGY", "east timor": "TLS", "timor-leste": "TLS", "eswatini": "SWZ", "swaziland": "SWZ", "gambia": "GMB", "gambia the": "GMB", "the gambia": "GMB", "hong kong": "HKG", "china hong kong sar": "HKG", "hong kong sar china": "HKG", "iran": "IRN", "iran islamic republic of": "IRN", "iran islamic rep": "IRN", "korea south": "KOR", "south korea": "KOR", "korea republic of": "KOR", "republic of korea": "KOR", "korea rep": "KOR", "korea north": "PRK", "north korea": "PRK", "democratic people's republic of korea": "PRK", "korea dem people's rep": "PRK", "kyrgyzstan": "KGZ", "kyrgyz republic": "KGZ", "laos": "LAO", "lao pdr": "LAO", "lao people's democratic republic": "LAO", "macedonia": "MKD", "north macedonia": "MKD", "macao": "MAC", "china macao sar": "MAC", "macau": "MAC",
    "micronesia": "FSM", "moldova": "MDA", "republic of moldova": "MDA", "netherlands kingdom of the": "NLD", "netherlands": "NLD", "palestine": "PSE", "west bank and gaza": "PSE", "gaza strip and west bank": "PSE", "state of palestine": "PSE", "russia": "RUS", "russian federation": "RUS", "russia soviet union": "RUS", "slovakia": "SVK", "slovak republic": "SVK", "syria": "SYR", "syrian arab republic": "SYR", "taiwan": "TWN", "taiwan province of china": "TWN", "china taiwan province of": "TWN", "tanzania": "TZA", "united republic of tanzania": "TZA", "turkey": "TUR", "turkiye": "TUR", "united kingdom": "GBR", "uk": "GBR", "united kingdom of great britain and northern ireland": "GBR", "united states": "USA", "united states of america": "USA", "usa": "USA", "venezuela": "VEN", "venezuela bolivarian republic of": "VEN", "venezuela rb": "VEN", "vietnam": "VNM", "viet nam": "VNM", "yemen": "YEM", "yemen rep": "YEM", "yemen north yemen": "YEM", "yemen sanaa": "YEM", "yemen aden": "YEM",
    "bahamas": "BHS", "bahamas the": "BHS", "somalia": "SOM", "somalia fed rep": "SOM", "european union": "EUU", "eu": "EUU", "world": "WLD", "cambodia": "KHM", "cambodia kampuchea": "KHM", "bosnia-herzegovina": "BIH", "bosnia and herzegovina": "BIH", "serbia": "SRB", "serbia yugoslavia": "SRB", "madagascar": "MDG", "madagascar malagasy": "MDG", "zimbabwe": "ZWE", "zimbabwe rhodesia": "ZWE", "sri lanka": "LKA", "sri lanka ceylon": "LKA", "burkina": "BFA", "burkina faso": "BFA", "kosovo": "XKX", "curacao": "CUW", "saint lucia": "LCA", "st lucia": "LCA", "saint vincent and the grenadines": "VCT", "st vincent and the grenadines": "VCT", "saint kitts and nevis": "KNA", "st kitts and nevis": "KNA", "federated states of micronesia": "FSM", "micronesia fed sts": "FSM", "kingdom of eswatini swaziland": "SWZ", "nauru": "NRU", "czechoslovakia": "CZE", "german democratic republic": "DEU", "germany west germany": "DEU", "macedonia fyr": "MKD", "bahamas the": "BHS", "french guiana": "GUF", "western sahara": "ESH", "south sudan": "SSD", "sudan": "SDN", "trinidad & tobago": "TTO", "trinidad and tobago": "TTO", "sao tome and principe": "STP", "guinea-bissau": "GNB", "gaza": "PSE",
}
_names = {}
_plk = threading.Lock()


def norm(s):
    s = unicodedata.normalize("NFKD", str(s or "")).encode("ascii", "ignore").decode().lower()
    s = re.sub(r"[().,/]", " ", s).replace("’", "'")
    return re.sub(r"\s+", " ", s).strip()


def load():
    with _plk:
        return _load()


def _load():
    if _names:
        return _names
    try:
        j = jget("https://api.worldbank.org/v2/country?format=json&per_page=400", tries=5)[1]
        for r in j:
            _names[norm(r["name"])] = r["id"]
        load.meta = j
    except Exception as e:  # noqa
        log("country list", str(e)[:200])
        load.meta = []
    _names.update(ALIAS)
    return _names


def iso3(name):
    n = load()
    k = norm(name)
    return n.get(k) or n.get(re.sub(r"^the ", "", k)) or n.get(k.replace("&", "and"))


def countries():
    """iso, name, region, income group, capital's position, population and income: the table behind maps and pickers."""
    load()
    real = [r for r in load.meta if r["region"]["id"] != "NA"]
    pop, gdp = wb("SP.POP.TOTL", 2015), wb("NY.GDP.PCAP.PP.KD", 2012)
    last = lambda d, i: (sorted(d.get(i, {}).items())[-1][1] if d.get(i) else None)
    short = {"EGY": "Egypt", "IRN": "Iran", "RUS": "Russia", "SYR": "Syria", "VEN": "Venezuela", "YEM": "Yemen", "KOR": "South Korea", "PRK": "North Korea", "LAO": "Laos", "COD": "DR Congo", "COG": "Congo", "GMB": "Gambia", "BHS": "Bahamas", "HKG": "Hong Kong", "MAC": "Macao", "KGZ": "Kyrgyzstan", "SVK": "Slovakia", "TUR": "Türkiye", "PSE": "Palestinian territories", "BRN": "Brunei", "SOM": "Somalia", "CIV": "Côte d'Ivoire", "MAF": "St Martin", "VIR": "US Virgin Islands", "FSM": "Micronesia", "KNA": "St Kitts and Nevis", "LCA": "St Lucia", "VCT": "St Vincent", "CUW": "Curaçao", "STP": "São Tomé and Príncipe", "VNM": "Vietnam", "PRI": "Puerto Rico", "SXM": "Sint Maarten"}
    out = {}
    for r in real:
        i = r["id"]
        out[i] = [short.get(i, r["name"]), r["region"]["value"].strip(), {"High income": "H", "Upper middle income": "UM", "Lower middle income": "LM", "Low income": "L"}.get(r["incomeLevel"]["value"], ""), rnd(f(r["latitude"]), 1), rnd(f(r["longitude"]), 1), last(pop, i), rnd(last(gdp, i), 0) if last(gdp, i) else None]
    out.setdefault("TWN", ["Taiwan", "East Asia & Pacific", "H", 25.0, 121.5, 23400000, None])
    if len(out) < 180:
        raise RuntimeError("short country list")
    out["WLD"] = ["World", "", "", None, None, last(pop, "WLD"), rnd(last(gdp, "WLD"), 0)]
    with open(os.path.join(OUT, "countries.json"), "w", encoding="utf-8") as fh:
        json.dump(out, fh, separators=(",", ":"), ensure_ascii=False)
    log("countries", len(out))
