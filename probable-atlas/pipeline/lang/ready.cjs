#!/usr/bin/env node
/* Which languages a site offers. A language is switched on by itself once nearly everything a reader meets first (headings, buttons, plain
   sentences) and most of the rest is translated and has passed the comparison with the English (check.py). It stays on while the site grows,
   as long as the share does not fall far.  node ready.cjs <folder with all.json, hand.json> <folder of one app in lang-data> */
const fs = require('fs'), path = require('path'); const [, , PLAN, DIR] = process.argv, crypto = require('crypto'), J = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const all = J(path.join(PLAN, 'all.json'), []), hand = J(path.join(PLAN, 'hand.json'), {}), st = J(path.join(DIR, 'all', '_checked.json'), {}), was = J(path.join(DIR, 'ready.json'), { on: [] }), sha = s => crypto.createHash('md5').update(s).digest('hex').slice(0, 4);
const share = {}, on = []; for (const f of fs.readdirSync(path.join(DIR, 'all'))) {
  const l = (/^([a-z]{2})\.json$/.exec(f) || [])[1]; if (!l) continue; const T = J(path.join(DIR, 'all', f), {}), ok = (st[l] || {}).ok || {}, h = hand[l] || {}, good = o => h[o.i] != null || (T[o.i] != null && ok[o.i] === sha(T[o.i]));
  const part = L => L.length ? L.filter(good).length / L.length : 0, first = part(all.filter(o => o.r < 2)), rest = part(all.filter(o => o.r === 2)), more = part(all.filter(o => o.r > 2)); share[l] = [first, rest, more].map(x => +x.toFixed(3));
  if (was.on.includes(l) ? first >= 0.88 && rest >= 0.75 : first >= 0.96 && rest >= 0.9) on.push(l);
}
fs.writeFileSync(path.join(DIR, 'ready.json'), JSON.stringify({ on, share, at: new Date().toISOString().slice(0, 16) })); console.log('offered:', on.join(' ') || 'none yet'); for (const l in share) console.log(' ', l, share[l].map(x => Math.round(x * 100) + '%').join(' '), '(what readers meet first, the rest, films and glossary)');
