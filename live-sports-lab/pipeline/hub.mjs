/* Probable Sports Lab · the data hub's collector. For every league: each season's standings and whole-league team statistics, the season's
   best players, and for the individual sports the rankings and season tables, all from ESPN's public feeds.
     node hub.mjs <folder>          finished seasons that are already in the folder are kept; the current and the last one are read again
   It writes <folder>/raw/<league>.json as the feeds have it. hub-build.mjs turns that into what the page reads. */
import fs from 'node:fs';
import path from 'node:path';
const OUT = process.argv[2] || 'out', H = 'https://site.web.api.espn.com/apis/', SITE = 'https://site.api.espn.com/apis/site/v2/sports/', UA = { 'User-Agent': 'ProbableSportsLab/1.0 (portfolio project)' }, Q = 'region=us&lang=en&contentorigin=espn', VER = 3; fs.mkdirSync(path.join(OUT, 'raw'), { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms)), NOW = new Date(), Y = NOW.getUTCFullYear(), M = NOW.getUTCMonth() + 1; let calls = 0, bad = 0;
async function get(u) { for (let i = 0; i < 4; i++) { calls++; try { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(40000) }); if (r.ok) return await r.json(); if (r.status === 404 || r.status === 400) return null; } catch (e) { /* again */ } await sleep(700 * (i + 1) ** 2); } bad++; return null; }
async function pool(L, n, fn) { const o = []; let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < L.length) { const k = i++; o[k] = await fn(L[k], k); await sleep(60); } })); return o; }
const num = v => typeof v === 'number' && isFinite(v) ? Math.round(v * 1e4) / 1e4 : null, has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
/* cur: the season that is being played, or was played last. NBA and NHL seasons carry the year they end, soccer's the year they begin */
const from = m => M >= m ? Y : Y - 1, SOC = ['soccer', 2003, from(8)];
const L = {
  nfl: { p: 'football/nfl', a: 1999, b: from(9), P: ['passing.passingYards', 'passing.passingTouchdowns', 'passing.QBRating', 'rushing.rushingYards', 'rushing.rushingTouchdowns', 'receiving.receptions', 'receiving.receivingYards', 'receiving.receivingTouchdowns', 'defensive.sacks', 'defensive.totalTackles', 'defensiveinterceptions.interceptions', 'scoring.totalPoints'] },
  ncaaf: { p: 'football/college-football', a: 2004, b: from(9), P: ['passing.passingYards', 'passing.passingTouchdowns', 'rushing.rushingYards', 'rushing.rushingTouchdowns', 'receiving.receivingYards', 'receiving.receivingTouchdowns', 'defensive.sacks', 'defensive.totalTackles', 'defensiveinterceptions.interceptions'] },
  nba: { p: 'basketball/nba', a: 1995, b: M >= 10 ? Y + 1 : Y, P: ['offensive.avgPoints', 'general.avgRebounds', 'offensive.avgAssists', 'defensive.avgSteals', 'defensive.avgBlocks', 'offensive.fieldGoalPct', 'offensive.threePointFieldGoalPct', 'offensive.freeThrowPct', 'offensive.avgThreePointFieldGoalsMade', 'general.doubleDouble', 'general.tripleDouble'] },
  wnba: { p: 'basketball/wnba', a: 2000, b: from(5), P: ['offensive.avgPoints', 'general.avgRebounds', 'offensive.avgAssists', 'defensive.avgSteals', 'defensive.avgBlocks', 'offensive.fieldGoalPct', 'offensive.threePointFieldGoalPct', 'offensive.freeThrowPct'] },
  mlb: { p: 'baseball/mlb', a: 1970, b: from(3), P: ['batting.homeRuns', 'batting.RBIs', 'batting.avg', 'batting.OPS', 'batting.hits', 'batting.stolenBases', 'batting.WARBR', 'pitching.ERA:asc', 'pitching.strikeouts', 'pitching.wins', 'pitching.saves', 'pitching.WHIP:asc', 'pitching.WARBR'] },
  nhl: { p: 'hockey/nhl', a: 2000, b: M >= 10 ? Y + 1 : Y, P: ['offensive.points', 'offensive.goals', 'offensive.assists', 'offensive.powerPlayGoals', 'offensive.shotsTotal', 'general.plusMinus', 'offensive.shootingPct'], G: ['general.wins', 'defensive.savePct', 'defensive.avgGoalsAgainst:asc', 'defensive.shutouts'] },
  epl: { p: 'soccer/eng.1', a: SOC[1], b: SOC[2], s: 1 }, laliga: { p: 'soccer/esp.1', a: SOC[1], b: SOC[2], s: 1 }, seriea: { p: 'soccer/ita.1', a: SOC[1], b: SOC[2], s: 1 }, bund: { p: 'soccer/ger.1', a: SOC[1], b: SOC[2], s: 1 }, ligue1: { p: 'soccer/fra.1', a: SOC[1], b: SOC[2], s: 1 }, mls: { p: 'soccer/usa.1', a: 2004, b: from(3), s: 1 }, ucl: { p: 'soccer/uefa.champions', a: SOC[1], b: from(9), s: 1 }
};
const ONLY = process.argv.slice(3);

function standings(j) {
  const out = []; const walk = (n, g) => { for (const e of (n.standings && n.standings.entries) || []) { const t = e.team || {}, s = {}; for (const x of e.stats || []) { const k = x.name || x.type; if (!k) continue; if (typeof x.value === 'number') s[k] = num(x.value); else if (x.summary || x.displayValue) s[k] = String(x.summary || x.displayValue).slice(0, 14); } out.push({ id: String(t.id || ''), a: t.abbreviation || '', n: t.displayName || t.name || '', sh: t.shortDisplayName || '', g, s }); } for (const c of n.children || []) walk(c, c.abbreviation || c.name || g); }; if (j) walk(j, j.abbreviation || ''); return out.filter(r => r.id);
}
function byteam(j) {   // the opponents' figures come as a second block with the same names
  if (!j || !j.teams) return null; const C = (j.categories || []).filter(c => (c.names || []).length), D = {}, T = {}; for (const c of C) c.names.forEach((k, i) => { D[c.name + '.' + k] = [c.displayNames[i], (c.descriptions || [])[i] || '', (c.labels || [])[i] || '']; });
  for (const t of j.teams) { const o = {}; for (const c of t.categories || []) { const d = C.find(x => x.name === c.name); if (!d) continue; const opp = c.splitId && String(c.splitId) !== '0' ? 'opp.' : ''; (c.values || []).forEach((v, i) => { const k = opp + c.name + '.' + d.names[i]; if (v != null && !has(o, k)) o[k] = num(v); }); } T[String(t.team.id)] = o; }
  return { D, T };
}
function athletes(j) {
  if (!j || !j.athletes) return null; const C = (j.categories || []).filter(c => (c.names || []).length), D = {}; for (const c of C) c.names.forEach((k, i) => { D[c.name + '.' + k] = [(c.displayNames || [])[i] || k, (c.descriptions || [])[i] || '', (c.labels || [])[i] || '']; });
  return { D, R: j.athletes.map(a => { const x = a.athlete || {}, o = {}; for (const c of a.categories || []) { const d = C.find(q => q.name === c.name); if (d) (c.values || []).forEach((v, i) => { const k = c.name + '.' + d.names[i]; if (v != null && !has(o, k)) o[k] = num(v); }); } return { id: String(x.id || ''), n: x.displayName || '', t: x.teamShortName || (x.teams && x.teams[0] && x.teams[0].abbreviation) || '', ti: String(x.teamId || ''), pos: (x.position && x.position.abbreviation) || '', age: x.age || null, s: o }; }) };
}
const ath = (p, y, sort, n, page = 1) => { const [k, d] = sort.split(':'); return get(`${H}common/v3/sports/${p}/statistics/byathlete?${Q}&isqualified=true&page=${page}&limit=${n}&sort=${k}:${d || 'desc'}&season=${y}&seasontype=2`); };

async function league(id) {
  const c = L[id], f = path.join(OUT, 'raw', id + '.json'); let O = { v: VER, S: {}, D: {}, PD: {}, T: {} }; try { const o = JSON.parse(fs.readFileSync(f, 'utf8')); if (o.v === VER) O = o; } catch (e) { /* first run */ }
  const ys = []; for (let y = c.a; y <= c.b; y++) if (!O.S[y] || y >= c.b - 1) ys.push(y); const lj = await get(`${SITE}${c.p}/teams?limit=${id === 'ncaaf' ? '500&groups=80' : '100'}`), LT = lj && lj.sports && lj.sports[0].leagues[0].teams || []; for (const { team: t } of LT) O.T[t.id] = [t.abbreviation, t.displayName, t.shortDisplayName, t.color || '', t.alternateColor || ''];
  await pool(ys, 4, async y => {
    const o = { st: standings(await get(`${H}v2/sports/${c.p}/standings?season=${y}&${Q}${id === 'ncaaf' ? '&group=80' : ''}`)) };
    if (!c.s) { const b = byteam(await get(`${H}common/v3/sports/${c.p}/statistics/byteam?${Q}&season=${y}&seasontype=2&limit=200`)); if (b) { Object.assign(O.D, b.D); o.b = b.T; }
      o.p = {}; for (const [q, pre] of [[c.P || [], ''], [c.G || [], '&category=goaltending']]) for (const k of q) { const key = k.split(':')[0], a = athletes(pre ? await get(`${H}common/v3/sports/${c.p}/statistics/byathlete?${Q}&isqualified=true&page=1&limit=8&sort=${k.includes(':') ? k : k + ':desc'}&season=${y}&seasontype=2${pre}`) : await ath(c.p, y, k, 8)); if (a) { Object.assign(O.PD, a.D); o.p[key] = a.R.filter(r => r.s[key] != null).slice(0, 8).map(r => [r.n, r.t, r.s[key], r.pos, r.ti]); } }
    } else { const g = await get(`${SITE}${c.p}/statistics?season=${y}`), q = (g && (g.stats || (g.leaders && g.leaders.categories))) || []; o.p = {}; for (const s of q) o.p[s.name] = (s.leaders || []).slice(0, 25).map(l => [l.athlete && l.athlete.displayName, (l.athlete && l.athlete.team && l.athlete.team.abbreviation) || (l.team && l.team.abbreviation) || '', num(l.value), l.shortDisplayValue || l.displayValue || '', String((l.athlete && l.athlete.team && l.athlete.team.id) || '')]); }
    if (o.st.length || (o.b && Object.keys(o.b).length)) O.S[y] = o;
  });
  // everybody who qualifies this season, with every figure
  if (!c.s) { const y = Object.keys(O.S).map(Number).sort((a, b) => b - a)[0], R = new Map(), DD = {}; for (const k of [c.P[0]].concat(id === 'mlb' ? ['pitching.strikeouts'] : id === 'nfl' || id === 'ncaaf' ? ['rushing.rushingYards', 'receiving.receivingYards', 'defensive.totalTackles'] : [])) for (let pg = 1; pg <= (id === 'ncaaf' ? 1 : 3); pg++) { const a = athletes(await ath(c.p, y, k, 100, pg)); if (!a || !a.R.length) break; Object.assign(DD, a.D); a.R.forEach(r => R.set(r.id, r)); if (a.R.length < 100) break; } O.A = { y, D: DD, R: [...R.values()] }; }
  O.at = new Date().toISOString().slice(0, 16) + 'Z'; fs.writeFileSync(f, JSON.stringify(O)); const S = Object.keys(O.S); console.log(id, S.length, 'seasons', S[0], S[S.length - 1], '| new', ys.length, '| stats', Object.keys(O.D).length, '| teams last', O.S[c.b] ? O.S[c.b].st.length : 0, '| players', O.A ? O.A.R.length : 0, '| boards', Object.keys((O.S[c.b] || {}).p || {}).length, '|', (fs.statSync(f).size / 1024 | 0) + ' KB');
}

/* ---------- the sports without teams ---------- */
async function single() {
  const f = path.join(OUT, 'raw', 'single.json'); let O = { v: VER, golf: {} }; try { const o = JSON.parse(fs.readFileSync(f, 'utf8')); if (o.v === VER) O = o; } catch (e) { /* first run */ }
  for (const t of ['atp', 'wta']) { const j = await get(`${SITE}tennis/${t}/rankings?region=us&lang=en`), r = j && j.rankings && j.rankings[0]; if (r) O[t] = { at: r.update || j.date || '', R: (r.ranks || []).map(x => ({ r: x.current, was: x.previous, pts: num(x.points), n: x.athlete && x.athlete.displayName, id: String((x.athlete && x.athlete.id) || ''), c: (x.athlete && (x.athlete.citizenshipCountry || (x.athlete.flag && x.athlete.flag.alt) || x.athlete.citizenship)) || '', age: (x.athlete && x.athlete.age) || null })) }; }
  const last = M >= 2 ? Y : Y - 1; for (let y = 2002; y <= last; y++) if (!O.golf[y] || y >= last - 1) { const a = athletes(await get(`${H}common/v3/sports/golf/pga/statistics/byathlete?${Q}&season=${y}&sort=general.amount:desc&limit=150&page=1`)); if (a && a.R.length) { O.gd = Object.assign(O.gd || {}, a.D); O.golf[y] = a.R.map(r => [r.n, r.s, r.id]); } }
  const g = await get(`${SITE}golf/leaderboard?league=pga`), w = await get(`${SITE}golf/pga/rankings`); O.owgr = w && w.rankings && w.rankings[0] ? w.rankings[0].ranks.slice(0, 200).map(x => [x.current, x.athlete && x.athlete.displayName, num(x.points), x.previous]) : null; O.gkeys = g ? Object.keys(g) : null;
  const u = await get(`${SITE}mma/ufc/rankings`); if (u && u.rankings) O.ufc = u.rankings.map(r => ({ n: r.name, w: r.weightClass || null, R: (r.ranks || []).map(x => [x.current, x.athlete && x.athlete.displayName, x.recordSummary || (x.athlete && x.athlete.record) || '', x.previous, String((x.athlete && x.athlete.id) || '')]) }));
  O.at = new Date().toISOString().slice(0, 16) + 'Z'; fs.writeFileSync(f, JSON.stringify(O)); console.log('single: atp', O.atp && O.atp.R.length, 'wta', O.wta && O.wta.R.length, 'golf', Object.keys(O.golf).length, 'seasons', O.gd ? Object.keys(O.gd).length : 0, 'stats, owgr', O.owgr && O.owgr.length, 'ufc', O.ufc && O.ufc.length);
}
for (const id of Object.keys(L)) if (!ONLY.length || ONLY.includes(id)) { try { await league(id); } catch (e) { console.log('!!', id, e.message, e.stack.split('\n')[1]); bad++; } }
if (!ONLY.length || ONLY.includes('single')) { try { await single(); } catch (e) { console.log('!! single', e.message, e.stack.split('\n')[1]); bad++; } }
console.log(calls, 'calls,', bad, 'failed'); if (bad > 40) process.exit(1);
