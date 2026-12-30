#!/usr/bin/env node
/* What the narrator still has to read. Takes the lines collected by lang/crawl.py (narr.json in the branch lang-data) and the translations,
   and writes parts of about a quarter of an hour for the speech job. A line is named by its English words, as kit-voice.js looks it up.
   node plan.cjs <app> <lang-data folder> <voice-data folder> <out folder>
   It also tidies the voice folder: clips of lines that left the pages three days ago go, and script/<language>.tsv lists every line with its
   name, for a person who wants to record some of them (see ../../recordings/README.md). */
const fs = require('fs'), path = require('path'); const [, , APP, LD, VD, OUT] = process.argv, R = path.join(__dirname, '..', '..'), J = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const src = fs.readFileSync(path.join(R, 'source', 'src', 'kit-lang.js'), 'utf8'), kit = () => new Function('window', src + ';return LANG')({ LANG_CONF: APP === 'sports' ? { nocountry: 1 } : {} });
const N = J(path.join(LD, APP, 'narr.json'), []), RANK = { start: 0, tour: 0, concept: 0, film: 1, insight: 1, term: 2, panel: 3 }, LG = 'en es pt fr de it ru zh ja ko hi ar'.split(' '), FULLY = new Set(['en', 'es', 'pt']);
/* the glossary and the cards' explanations are recorded in three languages (the device reads them in the others), which keeps the site under
   GitHub's size limit; lines with today's numbers are renewed daily in those three and on Mondays in the rest */
const monday = new Date().getUTCDay() === 1, today = Math.floor(Date.now() / 864e5), LIMIT = +(process.env.PART_SECONDS || 840), MAX = +(process.env.MAX_PARTS || 120), parts = [], seen = {}; fs.mkdirSync(OUT, { recursive: true }); if (!N.length) { fs.writeFileSync(path.join(OUT, 'plan.json'), '[]'); console.log(APP, 'has no lines yet'); process.exit(0); }
/* what a clip says is noted next to the scripts: when the translation of a line changes, its clip goes and the line is read again. Lines in
   other languages wait until lang/check.py has compared them with the English */
const CHECKED = J(path.join(LD, APP, 'all', '_checked.json'), {}), sum = s => require('crypto').createHash('md5').update(s).digest('hex').slice(0, 6);
const MON = { Jan: 'January', Feb: 'February', Mar: 'March', Apr: 'April', Jun: 'June', Jul: 'July', Aug: 'August', Sep: 'September', Sept: 'September', Oct: 'October', Nov: 'November', Dec: 'December' }, long = x => x.replace(/\b(Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept?|Oct|Nov|Dec)\b\.?/g, m => MON[m.replace('.', '')]);
const dir = path.join(VD, APP); fs.mkdirSync(path.join(dir, 'script'), { recursive: true }); const last = J(path.join(dir, 'last.json'), {}); { const L = kit(); for (const [, e] of N) last[L.id(e.replace(/\s+/g, ' ').trim())] = today; } for (const i in last) if (last[i] < today - 3) delete last[i]; fs.writeFileSync(path.join(dir, 'last.json'), JSON.stringify(last));
for (const l of LG) {
  const L = kit(), T = J(path.join(LD, APP, 'all', l + '.json'), {}), P = J(path.join(dir, l + '.json'), { c: {} }), V = P.c, todo = [], script = []; L.as(l); L.use(T); let gone = 0; const own = P.own || {}, OKS = (CHECKED[l] || {}).ok || {}, SAID = J(path.join(dir, 'script', l + '.json'), {});
  for (const i in V) if (!(i in last) && !own[i]) { delete V[i]; gone++; fs.rmSync(path.join(dir, l, i + '.m4a'), { force: true }); } if (gone) fs.writeFileSync(path.join(dir, l + '.json'), JSON.stringify(P));
  if (l !== 'en' && Object.keys(T).length < 800) { seen[l] = [Object.keys(V).length, 0, 0, gone]; continue; }   /* not translated yet */
  const have = new Set(Object.keys(V)), done = new Set(), first = have.size < 900, said = {}; let stale = 0;
  for (const [k, e] of N) {
    const i = L.id(e.replace(/\s+/g, ' ').trim()); if (done.has(i)) continue; done.add(i); let ok = true;
    const t = e.split(/(?<=[.!?][”"’)]?) (?=[A-Z0-9$“"(<])/).map(s => { const [q, v] = L.split(s); const id_ = L.id(q); if (l !== 'en' && T[id_] && !(id_ in OKS)) { ok = false; return ''; } const r = l === 'en' ? q : T[id_] || (/[A-Za-z]{2}/.test(q.replace(/\{[a-z]\d+\}/g, '')) ? null : q); if (r == null) { ok = false; return ''; } return r.replace(/<\/?\d+\/?>/g, '').replace(/\{([a-z])(\d+)\}/g, (_, a, n) => { const x = v[n]; if (!x) return ''; if (a === 'n') return `⟦${x[1].replace(/,/g, '')}⟧`; if (l === 'en') return long(x[1]); return a === 'q' ? L.t(x[1].slice(1, -1)) : /[dm]/.test(a) ? L.t(long(x[1])) : L.t(x[1]); }); }).join(l === 'zh' || l === 'ja' ? '' : ' ');
    if (!ok || !t.trim()) continue; if (l !== 'en') { if (have.has(i) && SAID[i] !== sum(t)) { have.delete(i); delete V[i]; stale++; fs.rmSync(path.join(dir, l, i + '.m4a'), { force: true }); } said[i] = sum(t); } script.push([i, k, t.replace(/[⟦⟧]/g, '')].join('\t')); if (have.has(i)) continue; if (!FULLY.has(l) && ((RANK[k] ?? 2) > 1 || (!first && !monday && (k === 'film' || k === 'insight')))) continue;
    todo.push({ i, k, t, r: RANK[k] ?? 2 });
  }
  fs.writeFileSync(path.join(dir, 'script', l + '.tsv'), script.join('\n') + '\n'); if (l !== 'en') { for (const i in V) if (!said[i] && !own[i]) { delete V[i]; stale++; fs.rmSync(path.join(dir, l, i + '.m4a'), { force: true }); } fs.writeFileSync(path.join(dir, 'script', l + '.json'), JSON.stringify(said)); if (stale) { fs.writeFileSync(path.join(dir, l + '.json'), JSON.stringify(P)); console.log(APP, l, stale, 'clips no longer match their text'); } }
  todo.sort((a, b) => a.r - b.r); const cps = /^(zh|ja|ko)$/.test(l) ? 5.5 : 14; let cur = [], sec = 0, n = 0; const put = () => { if (!cur.length) return; const id = `${l}-${n}`; fs.writeFileSync(path.join(OUT, `say-${id}.json`), JSON.stringify(cur)); parts.push({ app: APP, lang: l, id, n: n++, r: cur[0].r, sec: Math.round(sec) }); cur = []; sec = 0; };
  for (const o of todo) { cur.push(o); sec += o.t.length / cps + 0.4; if (sec > LIMIT) put(); } put(); seen[l] = [have.size, todo.length, n, gone];
}
parts.sort((a, b) => a.r - b.r || (a.lang === 'en' ? -1 : 0) - (b.lang === 'en' ? -1 : 0) || a.n - b.n || LG.indexOf(a.lang) - LG.indexOf(b.lang)); fs.writeFileSync(path.join(OUT, 'plan.json'), JSON.stringify(parts.slice(0, MAX)));
console.log(`${APP}: ${N.length} lines; ${parts.length} parts, about ${(parts.reduce((s, p) => s + p.sec, 0) / 3600).toFixed(1)} hours of speech to make; this run takes ${Math.min(MAX, parts.length)}`); for (const l in seen) console.log(`  ${l}: ${seen[l][0]} clips ready, ${seen[l][1]} to make in ${seen[l][2]} parts, ${seen[l][3]} old ones removed`);
