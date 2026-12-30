"""Parts of the request that slipped into an answer: '"about": "fin, live", "items": [...', 'econ, en vivo, items: ...', 'tech, comment ; tech, apprendre ; ...'."""
import re
MARK = re.compile(r'\{[a-z]\d+\}|</?\d+/?>'); SEP = re.compile(r'[,;\u060c\u061b\uff0c\uff1b\u3001]')
PAGE = r'(?:home|econ|fin|comm?|wx|ag|hunger|wealth|tech|conflict|pol|health|pulse|hub|learn|lab|films|glossary|guide)'
def leak(s, t):
    a, b = MARK.sub('', s), MARK.sub('', t)
    if ('[' in b or ']' in b) and '[' not in a: return True
    if re.search(r'\b(items|about|notes)\b["\']?\s*[:\uff1a]', b, re.I) and not re.search(r'\b(items|about|notes)\b\s*:', a, re.I): return True
    if '": "' in b or '", "' in b or '```' in b or re.search(r'</?[a-z]+>', b, re.I): return True
    if re.match(PAGE + r'\.?\s*[,;\u060c\uff0c\u3001]', b.strip().lower()) and not re.match(PAGE + r'\b', a.strip().lower()): return True
    return False
# the first words of a translation, when it has more commas than the English: check.py compares them with these names of pages and sections
PLACES = 'learn|live|how it works|menu|guide|finance|economy|economics|hub|center|pulse|films|movies|community|communication|comments|weather|climate|history|news|data|charts|markets|start|explore|hunger|conflict|technology|wealth|health|politics|agriculture|farming|commodities|home|what if|indicators|recommendations|models|glossary|search|tour|now'.split('|')
def first(t):
    m = SEP.search(t); return re.sub(r'\s+', ' ', MARK.sub(' ', t[:m.start()])).strip(' "') if m and m.start() <= 26 else ''
def spare(s, t):   # how many more commas and semicolons than the English has: a list of places in front of the sentence
    return len(SEP.findall(MARK.sub('', t))) - len(SEP.findall(MARK.sub('', s)))
