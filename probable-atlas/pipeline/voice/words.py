"""Writes numbers, signs and short forms out in words, so that the narrator says them as a person would. Numbers arrive between ⟦ and ⟧."""
import re
USD = dict(en='dollars', es='dólares', pt='dólares', fr='dollars', de='Dollar', it='dollari', ru='долларов', zh='美元', ja='ドル', ko='달러', hi='डॉलर', ar='دولار')
OF = dict(es='de ', pt='de ', fr='de ', it='di ')
PCT = dict(en=' percent', es=' por ciento', pt=' por cento', fr=' pour cent', de=' Prozent', it=' per cento', ru=' процентов', ja='パーセント', ko='퍼센트', hi=' प्रतिशत', ar=' في المئة')
MINUS = dict(en='minus ', es='menos ', pt='menos ', fr='moins ', de='minus ', it='meno ', ru='минус ', zh='负', ja='マイナス', ko='마이너스 ', hi='माइनस ', ar='سالب ')
SCALE = r'(\s?(?:mila miliardi|mil millones|триллион\w*|миллиард\w*|quadrillion|mil milhões|Milliarden|миллион\w*|Millionen|Milliarde|milliards|Billionen|billions|millones|millions|miliardo|billones|milliard|miliardi|trillion|trilhões|thousand|Million|bilhões|Tausend|milione|Billion|milioni|billion|million|milhões|trilhão|billón|milhão|millón|bilhão|тыс\.?|млрд|трлн|mila|mil|млн|万亿|亿|만|万|조|兆|億|억)(?![a-zа-я]))?'
UNIT = [(r'\bpts\b', 'points'), (r'\bpt\b', 'point'), (r'\bkm²', 'square kilometers'), (r'\bkWh\b', 'kilowatt hours'), (r'\bTWh\b', 'terawatt hours'), (r'\bGWh\b', 'gigawatt hours'), (r'\bMWh\b', 'megawatt hours'), (r'\bGW\b', 'gigawatts'), (r'\bkg\b', 'kilos'), (r'\bMt\b', 'million tonnes'), (r'\bGt\b', 'billion tonnes'), (r'\bbbl\b', 'barrels'), (r'\bmb/d\b', 'million barrels a day'), (r'(?<=⟧) ?t\b', ' tonnes'), (r'(?<=⟧) ?°F', ' degrees Fahrenheit'), (r'(?<=⟧) ?°C', ' degrees Celsius'), (r'(?<=⟧) ?ppm\b', ' parts per million'), (r'(?<=⟧)×', ' times'), (r'(?<=⟧) ?mm\b', ' millimeters'), (r'(?<=⟧) ?cm\b', ' centimeters'), (r'(?<=⟧) ?ha\b', ' hectares'), (r'\bt/ha\b', 'tonnes per hectare'), (r'/person\b', ' per person'), (r'/ha\b', ' per hectare'), (r'\bkm/h\b', 'kilometers an hour'), (r'\bmph\b', 'miles an hour'), (r'¢', ' cents'), (r'\bper US\$', 'per U.S. dollar'), (r'/MWh\b', ' per megawatt hour'), (r'\bvs\.?(?= )', 'versus'), (r' \(([^()=]+) = ⟦?100⟧?\)', r', where \1 is ⟦100⟧'), (r'\bUS\b', 'U.S.'), (r'\bAI\b', 'A.I.'), (r'CO₂', 'C O 2')]

POWER = dict(en='times ten to the power of {}', es='por diez elevado a {}', pt='vezes dez elevado a {}', fr='fois dix puissance {}', de='mal zehn hoch {}', it='per dieci alla {}', ru='умножить на десять в степени {}', zh='乘以10的{}次方', ja='かける10の{}乗', ko='곱하기 10의 {}제곱', hi='गुणा 10 की घात {}', ar='ضرب 10 أس {}')
SUP = str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789'); MONTH = 'January|February|March|April|May|June|July|August|September|October|November|December'


def words(n, LG):
    if LG in ('zh', 'ja', 'ko', 'hi', 'ar'): return n
    from num2words import num2words
    g = {'pt': 'pt_BR'}.get(LG, LG)
    try:
        if re.fullmatch(r'(1[5-9]|20)\d\d', n): return num2words(int(n), lang='en', to='year') if LG == 'en' else num2words(int(n), lang=g)
        return num2words(float(n) if '.' in n else int(n), lang=g).replace(',', '')
    except Exception: return n


def ordinal(n):
    from num2words import num2words
    return num2words(int(n), to='ordinal')


def speech(t, LG):
    t = re.sub(r'×\s?⟦?10⟧?([⁰¹²³⁴⁵⁶⁷⁸⁹]+)', lambda m: POWER[LG].format('⟦' + m[1].translate(SUP) + '⟧'), t)
    if LG == 'en':
        t = re.sub(r'⟦?((?:1[5-9]|20)\d\d)⟧?[–-]⟦?(\d{2,4})⟧?(?!\d)', lambda m: f"{m[1]} to {m[1][:2] + m[2] if len(m[2]) == 2 else m[2]}", t); t = re.sub(r'⟦?((?:19|20)\d\d)⟧?/⟦?(\d\d)⟧?(?!\d)', lambda m: f'{m[1]} to {m[1][:2] + m[2]}', t); t = re.sub(r'(?<=⟧)–(?=⟦)', ' to ', t)
        t = re.sub(rf'\b({MONTH}) ⟦?([1-3]?\d)⟧?(?=[,.\s]|$)(?! ?%)', lambda m: f'{m[1]} {ordinal(m[2])}', t)
        t = re.sub(r'(⟦[\d.]+⟧)([TBMk])\b', lambda m: m[1] + dict(T=' trillion', B=' billion', M=' million', k=' thousand')[m[2]], t); t = re.sub(r'\bQ([1-4]) (?=(?:19|20)\d\d)', lambda m: 'the ' + ['first', 'second', 'third', 'fourth'][int(m[1]) - 1] + ' quarter of ', t)
        for a, b in UNIT: t = re.sub(a, b, t)
        t = re.sub(r'(?:⟦((?:1[5-9]|20)\d0)⟧|\b((?:1[5-9]|20)\d0))s\b', lambda m: re.sub(r'y$', 'ie', words(m[1] or m[2], LG)) + 's', t)
    t = re.sub(r'(?<!\w)[−-](?=\s?[$€£]?⟦)', MINUS[LG], t); t = re.sub(r'\+(?=\$?⟦)', '', t); t = re.sub(r'(?:\bUS)?\$\s?⟦([\d.]+)⟧' + SCALE, lambda m: f"⟦{m[1]}⟧{m[2] or ''}{'' if LG in ('zh', 'ja') else ' '}{OF.get(LG, '') if m[2] and re.search('[oa]n|lh|ll', m[2]) else ''}{USD[LG]}", t); t = re.sub(r'(⟦[\d.]+⟧' + SCALE + r')\s?(?:US)?\$', lambda m: f"{m[1]} {OF.get(LG, '') if m[2] and re.search('[oa]n|lh|ll', m[2]) else ''}{USD[LG]}", t)
    t = re.sub(r'⟦([\d.]+)⟧\s?%', lambda m: f'百分之⟦{m[1]}⟧' if LG == 'zh' else f'⟦{m[1]}⟧{PCT[LG]}', t); t = re.sub(r'⟦([\d.]+)⟧', lambda m: words(m[1], LG), t)
    if LG == 'en': t = re.sub(r'\b(1[5-9]|20)\d\d\b', lambda m: words(m[0], LG), t); t = re.sub(r'\b\d+(?:\.\d+)?\b', lambda m: words(m[0], LG), t)
    t = t.replace('CO₂', 'CO2').replace('&', {'en': 'and', 'es': 'y', 'pt': 'e', 'fr': 'et', 'de': 'und', 'it': 'e'}.get(LG, '&')); return re.sub(r'\s+', ' ', t).strip()
