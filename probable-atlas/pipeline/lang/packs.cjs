#!/usr/bin/env node
/* Puts the finished parts together. The branch lang-data keeps one file for each language (every sentence by its short name) under all/, and
   the packs the pages fetch: <code>/common.json for what several pages share, <code>/<page>.json for the rest, <code>/gloss.json.
   node packs.cjs <app> <all.json> <hand.json> <old lang-data folder> <folder with parts> <out folder> <language> */
const fs = require('fs'), path = require('path'); const [, , APP, ALL, HAND, OLD, PARTS, OUT, LG] = process.argv, J = f => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return {}; } };
const all = J(ALL), hand = J(HAND)[LG] || {}, T = J(path.join(OLD, APP, 'all', LG + '.json')); let n = 0; for (const f of fs.existsSync(PARTS) ? fs.readdirSync(PARTS) : []) if (f.startsWith(`${LG}-`) && f.endsWith('.json')) { const p = J(path.join(PARTS, f)); Object.assign(T, p); n += Object.keys(p).length; }
Object.assign(T, hand); const P = { common: {}, gloss: {} }; let miss = 0;
for (const o of all) { const t = T[o.i]; if (t == null) { miss++; continue; } const p = o.p.filter(x => x !== 'gloss'); if (o.p.includes('gloss')) P.gloss[o.i] = t; if (p.length > 2) P.common[o.i] = t; else p.forEach(k => { (P[k] = P[k] || {})[o.i] = t; }); } for (const i in hand) P.common[i] = hand[i];
const D = path.join(OUT, APP); fs.mkdirSync(path.join(D, 'all'), { recursive: true }); fs.mkdirSync(path.join(D, LG), { recursive: true }); fs.writeFileSync(path.join(D, 'all', LG + '.json'), JSON.stringify(T)); let kb = 0; for (const k in P) { const s = JSON.stringify(P[k]); kb += s.length / 1024; fs.writeFileSync(path.join(D, LG, k + '.json'), s); }
console.log(`${LG}: ${n} new, ${all.length - miss} of ${all.length} sentences (${Math.round((1 - miss / all.length) * 100)}%), ${Object.keys(P).length} packs, ${Math.round(kb)} KB`);
