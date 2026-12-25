"""Turns an article's HTML into plain, safe blocks the reader can draw, for the publishers in news_sources.FULL.

Nothing from a publisher's page is ever passed through as HTML. An article becomes a list of blocks:
  "text"                      a paragraph
  ["p", piece, ...]           a paragraph with links, bold or italics
  ["h", "text"]               a heading
  ["ul"|"ol", item, ...]      a list; an item is "text" or [piece, ...]
  ["q", piece, ...]           a quotation
  ["t", [cell, ...], ...]     a small table, first row the headings
where a piece is "text", ["a", "text", "https://..."], ["b", "text"] or ["i", "text"].

An article is kept whole or not at all: licences that forbid changes also forbid trimming. Pictures, charts and video stay with the
publisher (most have rights of their own), and the reader says so and links to the original. Standard library only."""
import html, json, re, time, urllib.parse, urllib.request
from datetime import datetime, timedelta, timezone
from html.parser import HTMLParser
from news_sources import FULL, LICENCE, policy

MIN, MAX = 480, 42000   # characters; shorter is a notice, longer is a report
VOID = {'br', 'img', 'hr', 'meta', 'link', 'input', 'source', 'wbr', 'area', 'col', 'embed', 'param', 'track', 'base'}
SKIP = {'script', 'style', 'nav', 'aside', 'form', 'noscript', 'button', 'svg', 'select', 'figure', 'figcaption', 'iframe', 'object', 'audio', 'video', 'canvas', 'template', 'textarea', 'label', 'dialog', 'picture', 'math', 'footer'}
CLOSES_P = {'address', 'article', 'aside', 'blockquote', 'details', 'div', 'dl', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'main', 'menu', 'nav', 'ol', 'p', 'pre', 'section', 'table', 'ul'}
FURNITURE = re.compile(r'(?:^|[\s_-])(?:share|sharing|social|newsletters?|sign-?up|subscribe|subscription|related|promos?|adverts?|advertisement|ads?|sponsor|donat\w*|comments?|breadcrumbs?|toolbar|nav|menu|pagination|pager|cookie|modal|popup|captions?|credits?|gallery|slideshow|carousel|sidebar|recirc\w*|read-?more|readnext|recommend\w*|republish\w*|syndicat\w*|(?<!fine-)print|feedback|survey|sr-only|screen-reader(?:-text)?|visually-?hidden|jp-relatedposts|wp-block-embed|tweet|instagram|post-tags|tag-?list|topics|byline|dateline|tooltips?|popover|footnote-(?:text|content|popup)|author-?bio|usa-banner|back-to-top|skip|next-prev|post-navigation|smd-next-prev\w*)(?:$|[\s_-])', re.I)
OUTSIDE = [re.compile(r'\bthis\s+(?:\w+\s+){0,2}(?:story|article|piece|post|essay|interview|investigation|commentary|op-ed|feature|dispatch|report|reporting|project|version)\b[^.]{0,90}\b(?:originally|first (?:published|appeared|ran)|republished|reprinted|co-published|cross-posted|produced by|published (?:by|in partnership|on|with)|appeared (?:on|in))\b[^.]{0,220}', re.I),
           re.compile(r'(?:[Oo]riginally|[Ff]irst) (?:published|appeared|reported|ran) (?:in|on|by|at) (?:the |The )?[A-Z][^.]{0,120}'),
           re.compile(r'(?:content[- ]sharing|media partnership|partnership) agreement[^.]{0,120}|republished (?:here )?(?:from|with permission)[^.]{0,120}', re.I)]
RSS_TAIL = re.compile(r'^the post .{0,300} (?:appeared first|first appeared) on .{0,90}$', re.I)
BOILER = re.compile(r'^(?:last update|for release|for immediate release|(?:for )?(?:media|press) (?:contact|inquiries|enquiries|office)|media contacts?|contacts?:|back to top|share|print|related (?:links|information|content)|implementation note|subscribe|accessible version|return to text|footnotes?|follow us|connect with us|view (?:all|more)|download image|principal contributors?|tags?:|#+$|\d+ off$)\b|\[email[^\]]*protected\]', re.I)
DATELINE = re.compile(r'^(?:[A-Z][\w .\'-]{2,40}, )?\d{1,2} [A-Z][a-z]+ \d{4}\.?$|^[A-Z][a-z]+ \d{1,2}, \d{4}$')


class Node:
    __slots__ = ('tag', 'a', 'kids', 'up', 'n')

    def __init__(self, tag, a=None, up=None):
        self.tag, self.a, self.kids, self.up, self.n = tag, a or {}, [], up, 0

    def names(self):
        return (self.a.get('class') or '') + ' ' + (self.a.get('id') or '')


class Tree(HTMLParser):
    """A forgiving little document tree: closes what browsers close, ignores stray end tags."""
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = self.cur = Node('root')

    def _open(self, *tags):
        n = self.cur
        while n is not self.root:
            if n.tag in tags: return n
            if n.tag in ('td', 'th', 'table') and 'table' not in tags: return None
            n = n.up
        return None

    def handle_starttag(self, tag, attrs):
        a = {k: (v or '') for k, v in attrs}
        if tag in CLOSES_P:
            p = self._open('p')
            if p: self.cur = p.up
        if tag == 'li':
            li = self._open('li', 'ul', 'ol')
            if li and li.tag == 'li': self.cur = li.up
        elif tag in ('dt', 'dd'):
            d = self._open('dt', 'dd', 'dl')
            if d and d.tag != 'dl': self.cur = d.up
        elif tag == 'tr':
            r = self._row('tr', 'table')
            if r and r.tag == 'tr': self.cur = r.up
        elif tag in ('td', 'th'):
            c = self._row('td', 'th', 'tr', 'table')
            if c and c.tag in ('td', 'th'): self.cur = c.up
        n = Node(tag, a, self.cur); self.cur.kids.append(n)
        if tag not in VOID: self.cur = n

    def _row(self, *tags):
        n = self.cur
        while n is not self.root:
            if n.tag in tags: return n
            n = n.up
        return None

    def handle_startendtag(self, tag, attrs):
        self.handle_starttag(tag, attrs)
        if tag not in VOID and self.cur.tag == tag: self.cur = self.cur.up

    def handle_endtag(self, tag):
        n = self.cur
        while n is not self.root:
            if n.tag == tag: self.cur = n.up; return
            n = n.up

    def handle_data(self, d): self.cur.kids.append(d)


SUP = str.maketrans('0123456789+-\u2212', '\u2070\u00b9\u00b2\u00b3\u2074\u2075\u2076\u2077\u2078\u2079\u207a\u207b\u207b')


def sups(n):
    """Raised text: a footnote mark (and a note that pops up from one) is dropped; km\u00b2, 10\u2079 and 21st keep theirs."""
    last = ''
    for i, k in enumerate(n.kids):
        if isinstance(k, str): last = k; continue
        sups(k)
        if k.tag == 'sup':
            t = plain(k).strip()
            if re.fullmatch(r'[23]', t) and re.search(r'(?:^|[\s\d/(])[kcm\u00b5]?m$', last) or re.search(r'10$', last) and re.fullmatch(r'[-\u2212+]?\d{1,2}', t): n.kids[i] = t.translate(SUP)
            elif re.fullmatch(r'st|nd|rd|th|TM|\u2122|\u00ae', t): n.kids[i] = t
            else: n.kids[i] = ''
        last = plain(n.kids[i]) or last


def tree(src):
    t = Tree()
    try: t.feed(src); t.close()
    except Exception: pass
    sups(t.root); measure(t.root, False); return t.root


def measure(n, inp):
    """Characters of running text under a node, leaving out page furniture and the short entries of menus."""
    if n.tag in SKIP or n.tag == 'li' and len(plain(n).strip()) < 60: n.n = 0; return 0
    inp = inp or n.tag in ('p', 'li', 'blockquote', 'td', 'dd')
    n.n = sum(len(k.strip()) if isinstance(k, str) and inp else 0 if isinstance(k, str) else measure(k, inp) for k in n.kids)
    return n.n


def body_of(root, raw, at=None):
    """The element that holds the article on a full page; `at` names it for publishers whose pages hide it well."""
    best = None
    def find(n, ok):
        nonlocal best
        for k in n.kids:
            if isinstance(k, Node):
                if ok(k) and (best is None or k.n > best.n): best = k
                find(k, ok)
    if at:
        rx = re.compile(r'(?:^|\s)(?:' + at + r')(?:\s|$)'); find(root, lambda k: rx.search(k.a.get('class') or ''))
        if best and best.n > 200: return best
        best = None
    for ok in (lambda k: k.a.get('itemprop') == 'articleBody', lambda k: k.tag == 'article', lambda k: k.tag == 'main' or k.a.get('role') == 'main'):
        find(root, ok)
        if best and best.n >= .45 * root.n and best.n > 300: break
        best = None
    n = best or root
    while True:   # go down while one child holds nearly all of it
        c = max((k for k in n.kids if isinstance(k, Node)), key=lambda k: k.n, default=None)
        if not c or c.n < .86 * n.n or c.tag in ('p', 'ul', 'ol', 'li', 'table', 'tbody', 'blockquote'): return n
        n = c


def plain(n):
    if isinstance(n, str): return n
    if n.tag in SKIP: return ''
    return ' ' if n.tag == 'br' else ''.join(plain(k) for k in n.kids)


def squeeze(s): return re.sub(r'\s+', ' ', s.replace('\u200b', '').replace('\ufeff', ''))


def tidy(pieces):
    """Joins neighbours of the same kind and trims the ends; a plain paragraph comes back as one string."""
    out = []
    for p in pieces:
        if isinstance(p, str):
            p = squeeze(p)
            if not p: continue
            if out and isinstance(out[-1], str): out[-1] = squeeze(out[-1] + p); continue
        else:
            p = [p[0], squeeze(p[1])] + p[2:]
            if not p[1].strip():
                if out and isinstance(out[-1], str): out[-1] = squeeze(out[-1] + ' ')
                elif p[1]: out.append(' ')
                continue
            if out and isinstance(out[-1], list) and out[-1][0] == p[0] and out[-1][2:] == p[2:]: out[-1][1] = squeeze(out[-1][1] + p[1]); continue
        out.append(p)
    def cut(i, f):
        if out:
            if isinstance(out[i], str): out[i] = f(out[i])
            else: out[i][1] = f(out[i][1])
            if not (out[i] if isinstance(out[i], str) else out[i][1]): out.pop(i); cut(i, f)
    cut(0, str.lstrip); cut(-1, str.rstrip)
    return out


def words_of(b): return b if isinstance(b, str) else ' '.join(words_of(x) for x in (b[1:] if b and b[0] in ('p', 'h', 'ul', 'ol', 'q', 't') else b[1:2] if b and b[0] in ('a', 'b', 'i') else b))


def blocks(node, base):
    """The blocks under a node. Furniture (sharing bars, sign-up boxes, captions) is dropped only when it is a small part of the whole."""
    out, cur, total = [], [], max(node.n, 1)

    def flush(kind='p'):
        nonlocal cur
        p = tidy(cur); cur = []
        if not p: return
        out.append(p[0] if kind == 'p' and len(p) == 1 and isinstance(p[0], str) else [kind] + p)

    def furniture(k):
        if 'hidden' in k.a or k.a.get('aria-hidden') == 'true' or re.search(r'display:\s*none', k.a.get('style', '')): return True
        return bool(k.names().strip() and FURNITURE.search(k.names()) and (k.n < .2 * total and k.n < 1500))

    def inline(n, fmt, into):
        for k in n.kids:
            if isinstance(k, str): into.append([fmt, k] if fmt else k); continue
            t = k.tag
            if t == 'br': into.append(' ')
            elif t in SKIP or t in VOID or furniture(k): continue
            elif t == 'a':
                u = urllib.parse.urljoin(base, (k.a.get('href') or '').strip()); s = squeeze(plain(k))
                if re.match(r'https?://', u) and s.strip() and not k.a.get('href', '').startswith('#'): into.append(['a', s, u[:600]])
                else: inline(k, fmt, into)
            elif t in ('b', 'strong'): inline(k, 'b', into)
            elif t in ('i', 'em', 'cite'): inline(k, 'i', into)
            else: inline(k, fmt, into)

    def items(n):
        L = []
        for li in n.kids:
            if isinstance(li, str): continue
            if li.tag != 'li':
                if li.tag not in SKIP: L += items(li)
                continue
            inner, subs = [], []
            holder = Node('li', li.a, li.up)
            for k in li.kids:
                if isinstance(k, Node) and k.tag in ('ul', 'ol'): subs += items(k)
                else: holder.kids.append(k)
            inline(holder, None, inner); p = tidy(inner)
            if p: L.append(p[0] if len(p) == 1 and isinstance(p[0], str) else p)
            L += subs
        return L

    def table(n):
        rows = []
        def go(m):
            for k in m.kids:
                if isinstance(k, str): continue
                if k.tag == 'tr':
                    r = [squeeze(plain(c)).strip() for c in k.kids if isinstance(c, Node) and c.tag in ('td', 'th')]
                    if any(r): rows.append(r)
                elif k.tag not in SKIP: go(k)
        go(n)
        w = max((len(r) for r in rows), default=0)
        if w < 2 or len(rows) < 2:   # a table used for layout: its text is ordinary text
            walk(n); return
        out.append(['t'] + [r + [''] * (w - len(r)) for r in rows[:80]])

    def walk(n):
        for k in n.kids:
            if isinstance(k, str): cur.append(k); continue
            t = k.tag
            if t in SKIP or furniture(k): continue
            if t == 'br': cur.append(' ')
            elif t in VOID: continue
            elif t in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
                flush(); s = squeeze(plain(k)).strip()
                if s and t != 'h1': out.append(['h', s])
            elif t in ('ul', 'ol', 'menu'):
                flush(); L = items(k)
                if L: out.append(['ol' if t == 'ol' else 'ul'] + L)
            elif t == 'blockquote':
                flush(); inner = [x for x in k.kids if isinstance(x, Node) and x.tag in ('p', 'div')]
                for x in inner or [k]: inline(x, None, cur); flush('q')
            elif t == 'table': flush(); table(k); flush()
            elif t == 'p' or t in ('pre', 'dd', 'address'): flush(); inline(k, None, cur); flush()
            elif t == 'dt': flush(); cur.append(['b', plain(k)]); flush()
            elif t in ('a', 'b', 'strong', 'i', 'em', 'cite', 'span', 'sup', 'sub', 'u', 's', 'small', 'mark', 'code', 'abbr', 'time', 'q', 'font', 'ins', 'del', 'kbd', 'var', 'bdi', 'data'):
                if any(isinstance(x, Node) and x.tag in CLOSES_P for x in k.kids): flush(); walk(k); flush()
                else: h = Node('x'); h.kids = [k]; inline(h, None, cur)
            else: flush(); walk(k); flush()
    walk(node); flush()
    return out


def outside(text, own):
    """True when a story says it first appeared somewhere else: then it is not this publisher's to pass on."""
    for rx in OUTSIDE:
        for m in rx.finditer(text):
            if not any(o.lower() in m[0].lower() for o in own): return True
    return False


def clean_by(s, name=''):
    """A byline worth printing: real names, once each, not mail addresses, login names or the publisher itself."""
    s = squeeze(html.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip(' ,;|')
    s = re.sub(r'^by\s+', '', s, flags=re.I); s = re.sub(r'\s*\|\s*', ', ', s)
    if not s or '@' in s or len(s) > 1400 or re.fullmatch(r'[a-z0-9._-]+|[A-Z][A-Za-z]*[A-Z][a-z]+', s) or s.lower() in ('staff', 'admin', 'editor', 'rss feed', 'guest contributor', 'web editor', 'newsroom', 'editorial team', name.lower()): return ''
    parts = [x.strip() for x in s.split(';') if x.strip()]
    keep = [x for i, x in enumerate(parts) if not any(j != i and x.lower() in y.lower() and (len(y) > len(x) or j < i) for j, y in enumerate(parts))]
    return '; '.join(keep)


def trim(bl, pol):
    """Only the article: page furniture around it goes, by the publisher's own markers. Texts that may be changed lose a little more."""
    stop, cut, out = pol.get('stop') and re.compile(pol['stop'], re.I), pol.get('cut') and re.compile(pol['cut'], re.I), []
    free = pol['lic'] in ('pd', 'ogl', 'perm', 'perm-nc') and pol['how'] in ('page', 'feed')
    if pol.get('heads'):   # one long paragraph with its headings inside
        bl = [q for b in bl for q in ([x.strip() if i % 2 == 0 else ['h', x] for i, x in enumerate(re.split(pol['heads'], b))] if isinstance(b, str) and re.search(pol['heads'], b) else [b]) if q]
    for b in bl:
        s = squeeze(words_of(b)).strip()
        if not s or RSS_TAIL.match(s): continue
        if stop and stop.search(s): break
        if re.fullmatch(r'\d\d\.\d\d\.\d{4}', s) and out and isinstance(out[-1], list) and out[-1][0] == 'h': out.pop(); break   # cards for other stories
        if cut and cut.search(s): continue
        if free and (isinstance(b, str) or b[0] in ('p', 'h')) and len(s) < 160 and (BOILER.search(s) or DATELINE.match(s)): continue
        out.append(b)
    if free:   # tags and stray labels after the last sentence
        while len(out) > 1 and (isinstance(out[-1], str) or out[-1][0] == 'p') and len(words_of(out[-1])) < 60 and not re.search(r'[.!?:\u201d"\')\d]\s*$', words_of(out[-1])): out.pop()
    return out


def finish(bl, name, pol, by):
    """Last checks on an article: furniture off the ends, everything there, and really this publisher's own."""
    out = trim(bl, pol)
    while out and isinstance(out[-1], list) and out[-1][0] == 'h': out.pop()      # a heading with nothing under it
    text = '\n'.join(words_of(b) for b in out)
    if not (300 if pol['lic'] in ('pd', 'ogl', 'perm', 'by4') else MIN) <= len(text) <= MAX or text.count('\ufffd') > 4: return None
    if outside(text[:700] + '\n' + text[-1100:], (name,) + tuple(pol.get('own', ()))): return None
    org = re.search(r'(?:,| for| /) ?([A-Z][\w&. ]+)$', by) if name in ('Stateline', 'Florida Phoenix', 'Votebeat', 'Healthbeat') else None
    if org and not any(o.lower() in org[1].lower() for o in (name,) + tuple(pol.get('own', ()))): return None
    return out


def record(it, bl, by, pol, px=None, tail=None):
    lic, lu, _ = LICENCE[pol['lic']]
    r = {'b': bl, 'lic': lic}
    if lu: r['lu'] = lu
    if by: r['by'] = by
    if px: r['px'] = px
    end = [x for x in (tail or []) if x] + ([pol['end']] if pol.get('end') else [])
    if pol.get('stl'):   # the wording the St. Louis Fed asks for
        end.append(f"This article is reprinted here with permission from the Federal Reserve Bank of St. Louis: {by + ', ' if by else ''}“{it['t']},” On the Economy, {nice(it['d'])}. © {it['d'][:4]} by the Federal Reserve Bank of St. Louis. All views expressed herein are those of the author(s) and not necessarily those of the Federal Reserve Bank of St. Louis or the Federal Reserve System.")
    if end: r['end'] = end
    return r


def nice(d):
    try: x = datetime.fromisoformat(d); return f'{x:%b} {x.day}, {x.year}'
    except Exception: return ''


def minutes(bl): return max(1, round(sum(len(words_of(b).split()) for b in bl) / 230))


# ---------- where the text comes from ----------
def from_html(it, src, pol, name, page):
    root = tree(src); node = body_of(root, src, pol.get('at')) if page or pol.get('at') and re.search(r'class=["\'][^"\']*(?:' + pol['at'] + ')', src) else root
    bl = blocks(node, it['u']); by, tail = it.get('by') or '', []
    for b in bl if name == 'EIA' else []:
        m = re.match(r'Principal contributors?:\s*(.+)', squeeze(words_of(b)).strip())
        if m: by = clean_by(m[1]); bl.remove(b); break
    if name == 'The Conversation':   # the closing note says who funds the authors: kept, in small type
        while bl and re.search(r'(?:does|do) not work for, consult|receives? funding|is affiliated|has (?:never )?received|nothing to disclose|disclosed no relevant', words_of(bl[-1])): tail.insert(0, words_of(bl.pop()))
    if page and not by:
        m = re.search(r'<meta[^>]+(?:name|property)=["\'](?:author|article:author|citation_author|dc\.creator)["\'][^>]+content=["\']([^"\']{3,120})', src, re.I); by = clean_by(m[1], name) if m else ''
    if bl and isinstance(bl[0], str) and it.get('t') and squeeze(bl[0]).strip().lower() == it['t'].strip().lower(): bl.pop(0)
    bl = finish(bl, name, pol, by)
    if not bl: return None
    px = re.search(pol['px'], html.unescape(src)) if pol.get('px') else None
    if pol.get('px') and not px: return None   # the counter is a condition: no counter, no article
    return record(it, bl, by, pol, px[0] if px else None, tail)


def govuk(it, get, pol, name):
    j = json.loads(get('https://www.gov.uk/api/content' + urllib.parse.urlparse(it['u']).path)); src = (j.get('details') or {}).get('body') or ''
    bl = finish(blocks(tree(src), 'https://www.gov.uk/'), name, pol, '')
    who = ', '.join(o.get('title', '') for o in ((j.get('links') or {}).get('speaker') or [])[:2])   # a speech has a speaker; a press release has no byline
    return record(it, bl, who, pol) if bl else None


def ec(it, get, pol, name):
    m = re.search(r'/detail/en/([a-z]+)_(\d\d)_(\d+)', it['u'])
    if not m: return None
    j = json.loads(get(f'https://ec.europa.eu/commission/presscorner/api/documents?reference={m[1].upper()}/{m[2]}/{m[3]}&language=en'))
    bl = finish(blocks(tree((j.get('docuLanguageResource') or {}).get('htmlContent') or ''), 'https://ec.europa.eu/'), name, pol, '')
    return record(it, bl, '', pol) if bl else None


def attach(items, prev, get, budget=26, log=print):
    """Gives every item that may be shown in full its text. Returns {id: record}; items get 'rt' (minutes to read) and, when a
    text was found, 'fx'. Texts already read are carried over from the previous run, so each run reads only what is new."""
    now, recs, read, kept, lost = datetime.now(timezone.utc), {}, 0, 0, {}
    for it in items:
        src, name = it.pop('_h', None), it['s']; pol = policy(name)
        if not pol or pol['how'] == 'guardian': continue
        if pol.get('wait') and it.get('d') and datetime.fromisoformat(it['d']) > now - timedelta(hours=pol['wait']): continue
        r = None; old = prev.get(it['id'])
        try:
            if pol['how'] in ('feed', 'worldbank') and src: r = from_html(it, src, pol, name, False)
            elif old: r = dict(old, b=trim(old['b'], pol)); kept += 1
            elif pol['how'] in ('page', 'govuk', 'ec') and read < budget:
                read += 1; time.sleep(.25)
                if pol['how'] == 'govuk': r = govuk(it, get, pol, name)
                elif pol['how'] == 'ec': r = ec(it, get, pol, name)
                else:
                    raw = get(it['u'], 20)
                    if raw.lstrip(b'\xef\xbb\xbf \t\r\n')[:1] == b'<': r = from_html(it, raw.decode('utf-8', 'replace'), pol, name, True)
            if not r and old: r = old
        except Exception as e:
            lost[name] = f'{type(e).__name__} {str(e)[:50]}'; r = old
        if r:
            recs[it['id']] = r; it['fx'] = 1; it['rt'] = minutes(r['b'])
            if r.get('by'): it['by'] = r['by']
        else: lost.setdefault(name, 'no whole text')
    log(f'  full articles: {len(recs)} of {len(items)} stories ({read} pages read now, {kept} kept)' + (f'; without text: {", ".join(f"{k} ({v})" for k, v in list(lost.items())[:9])}' if lost else ''))
    return recs


# ---------- The Guardian, with a free key ----------
def guardian(key, jobs, log=print):
    """Guardian stories with their text, for each (list, query) in jobs. The key is free for non-commercial use, allows 500 calls a
    day, and its terms say a copy may be kept for 24 hours at most, so every record carries the moment it expires."""
    out, stop = {}, (datetime.now(timezone.utc) + timedelta(hours=23, minutes=30)).isoformat(timespec='seconds')
    for k, q in jobs:
        try:
            u = 'https://content.guardianapis.com/search?' + urllib.parse.urlencode({**q, 'show-fields': 'body,byline,trailText,thumbnail', 'show-tags': 'keyword', 'page-size': 30, 'order-by': 'newest', 'api-key': key})
            req = urllib.request.Request(u, headers={'User-Agent': 'ProbableNews/1.0 (portfolio project; +https://bsilva87921.github.io/)', 'Accept': 'application/json'})
            with urllib.request.urlopen(req, timeout=25) as r: res = json.loads(r.read())['response']['results']
            rows = []
            for a in res:
                f = a.get('fields') or {}
                if a.get('type') != 'article' or a.get('pillarName') == 'Opinion' or not f.get('body'): continue
                rows.append({'t': html.unescape(a['webTitle']), 'u': a['webUrl'], 'd': a['webPublicationDate'].replace('Z', '+00:00'), 'x': squeeze(html.unescape(re.sub(r'<[^>]+>', ' ', f.get('trailText') or ''))).strip(), 'img': f.get('thumbnail'), 'by': clean_by(f.get('byline')), 'tags': [t.get('id') for t in a.get('tags') or []], '_h': f['body'], '_exp': stop})
            out[k] = rows; log(f'  guardian {k}: {len(rows)} stories')
        except Exception as e: log(f'  guardian {k}: failed ({type(e).__name__})')
        time.sleep(1.1)
    return out


def guardian_text(it, src, exp):
    pol = FULL['The Guardian']; bl = finish(blocks(tree(src), it['u']), 'The Guardian', pol, it.get('by') or '')
    return dict(record(it, bl, it.get('by') or '', pol), exp=exp) if bl else None
