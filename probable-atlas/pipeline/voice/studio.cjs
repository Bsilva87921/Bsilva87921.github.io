#!/usr/bin/env node
/* The voice of the explainer films: Eric, a studio voice by ElevenLabs, made through the owner's vidIQ account. A recording holds several films
   one after another, and studio.json says where every scene starts. This cuts a recording into one clip per scene, named by its English words
   like the narrator's own clips, finds in the pauses where each caption starts, and marks the clips so that the speech job leaves them alone.
     node studio.cjs <voice-data folder>
     node studio.cjs --lines <atlas|sports> [film ...]     what to record: the scenes as he says them, for the films without a recording
     node studio.cjs --tell <atlas|sports>                 the same for the films about a number: one line each, with its name
   An entry of studio.json has "films" (from talk.txt) or "lines" (the names of lines from kit/tell.json), in the order he reads them. */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync, spawnSync } = require('child_process'), R = path.join(__dirname, '..', '..'), J = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const LANG = new Function('window', fs.readFileSync(path.join(R, 'source', 'src', 'kit-lang.js'), 'utf8') + ';return LANG')({ LANG_CONF: {} }), id = s => LANG.id(s.replace(/\s+/g, ' ').trim()), TXT = { atlas: path.join(R, 'source', 'learn', 'talk.txt'), sports: path.join(R, '..', 'live-sports-lab', 'source', 'words', 'talk.txt') };
/* the scripts, the way build_suite.py reads them: film -> scenes -> captions, each as it stands on the screen and as he says it */
const talk = f => { const F = {}; let k = null; for (let l of fs.readFileSync(f, 'utf8').split('\n')) { l = l.trim(); if (!l || l[0] === '#') continue; if (l[0] === '@') { F[k = l.slice(2).trim()] = [[]]; continue; } if (l === '-') { F[k].push([]); continue; } l = l.replace(/^~\.?\d* /, ''); const C = F[k]; C[C.length - 1].push([l.replace(/\{([^|}]*)\|([^}]*)\}/g, '$1'), l.replace(/\{([^|}]*)\|([^}]*)\}/g, '$2')]); } return F; };
/* figures the way a person says them: $1,000 a thousand dollars, 3% three percent, 1945 nineteen forty-five, 84th eighty-fourth */
const ONE = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), TEN = '- - twenty thirty forty fifty sixty seventy eighty ninety'.split(' '), below = n => n < 20 ? ONE[n] : TEN[Math.floor(n / 10)] + (n % 10 ? '-' + ONE[n % 10] : '');
const num = n => n < 100 ? below(n) : n < 1000 ? (n < 200 ? 'a' : ONE[Math.floor(n / 100)]) + ' hundred' + (n % 100 ? ' and ' + below(n % 100) : '') : n < 1e6 ? (n < 2000 ? 'a' : num(Math.floor(n / 1000))) + ' thousand' + (n % 1000 ? (n % 1000 < 100 ? ' and ' : ' ') + num(n % 1000).replace(/^a /, 'one ') : '') : String(n);
const nth = n => num(n).replace(/(\w+)$/, x => ({ one: 'first', two: 'second', three: 'third', five: 'fifth', eight: 'eighth', nine: 'ninth', twelve: 'twelfth' })[x] || (x.endsWith('y') ? x.slice(0, -1) + 'ieth' : x + 'th')), int = x => +x.replace(/,/g, '');
const words = t => t.replace(/\b(1[89]|20)(\d\d)s\b/g, (_, a, b) => `${below(+a)} ${below(+b).replace(/y$/, 'ies')}`).replace(/\$(\d[\d,]*) (million|billion)/g, (_, a, b) => `${num(int(a))} ${b} dollars`).replace(/\$(\d[\d,]*\d|\d)/g, (_, a) => `${num(int(a))} dollar${int(a) === 1 ? '' : 's'}`).replace(/(\d[\d,]*\d|\d)%/g, (_, a) => `${num(int(a))} percent`).replace(/\b(\d+)(st|nd|rd|th)\b/g, (_, a) => nth(+a))
  .replace(/\b(1[89]|20)(\d\d)\b(?!,\d)/g, (_, a, b) => +b ? `${below(+a)} ${+b < 10 ? 'oh ' : ''}${below(+b)}` : `${below(+a)} hundred`).replace(/\d[\d,]*\d|\d/g, a => num(int(a))).replace(/\b(every|those|these|per|the|last|first|same|your|my|this|that) a (hundred|thousand)/gi, '$1 $2').replace(/(^|[.!?] )([a-z])/g, (_, a, b) => a + b.toUpperCase());
/* what he says about a number: every line of kit/tell.json by its name, cut into captions */
const TELL = { atlas: path.join(R, 'kit', 'tell.json'), sports: path.join(R, '..', 'live-sports-lab', 'kit', 'tell.json') }, tells = app => { const j = J(TELL[app], { g: {}, m: {} }), A = new Map(), add = x => { const S = x.split(' / ').map(c => [c, c.replace(/CO₂/g, 'C O 2').replace(/\bGDP\b/g, 'G D P')]); A.set(id(screen(S)), S); }; Object.values(j.g).forEach(add); for (const m in j.m) for (const e of j.m[m]) [e.hook, e.look, e.read, e.why].forEach(add); return A; };
const screen = S => S.map(c => c[0]).join(' '), said = S => words(S.map(c => c[1]).join(' ')), REC = J(process.env.STUDIO || path.join(__dirname, 'studio.json'), []);
/* where the captions start inside a scene: he pauses between sentences, so each start is a pause near the place where the words before it end */
function starts(file, S, d) {
  if (S.length < 2) return [0]; const log = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'silencedetect=noise=-38dB:d=0.12', '-f', 'null', '-']).stderr.toString(), A = [...log.matchAll(/silence_start: ([\d.-]+)/g)].map(m => +m[1]), Z = [...log.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map(m => [+m[1], +m[2]]).filter((z, i) => A[i] > 0.4 && z[0] < d - 0.4);
  const w = S.map(c => words(c[1]).length + 4), all = w.reduce((a, b) => a + b, 0); let c = 0; const want = w.slice(0, -1).map(x => (c += x) / all * d); if (Z.length < want.length) return [0, ...want].map(x => Math.round(x * 100) / 100);
  let B = Z.map(z => [Math.abs(z[0] - want[0]) - 2.5 * z[1], [z[0]]]); for (let k = 1; k < want.length; k++) { let m = [1e9, null]; B = Z.map((z, i) => { const o = m; if (B[i][0] < m[0]) m = B[i]; return o[1] ? [o[0] + Math.abs(z[0] - want[k]) - 2.5 * z[1], [...o[1], z[0]]] : [1e9, null]; }); }
  const b = B.reduce((a, x) => x[0] < a[0] ? x : a); return [0, ...(b[1] || want).map(x => Math.max(0, x - 0.06))].map(x => Math.round(x * 100) / 100);
}
if (process.argv[2] === '--lines') { const [, , , app, ...F] = process.argv, T = talk(TXT[app]), done = new Set(REC.filter(r => r.app === app).flatMap(r => r.films || [])); for (const f of F.length ? F : Object.keys(T).filter(f => !done.has(f))) console.log(JSON.stringify([f, T[f].map(said)])); process.exit(0); }
if (process.argv[2] === '--tell') { const app = process.argv[3], done = new Set(REC.filter(r => r.app === app).flatMap(r => r.lines || [])); for (const [i, S] of tells(app)) if (!done.has(i)) console.log(JSON.stringify([i, said(S)])); process.exit(0); }
const VD = process.argv[2]; (async () => {
  for (const app in TXT) {
    const T = talk(TXT[app]), A = tells(app), f = path.join(VD, app, 'en.json'), P = J(f, { c: {} }), dir = path.join(VD, app, 'en'), want = new Set([...Object.values(T).flat().map(S => id(screen(S))), ...A.keys()]); for (const k of ['own', 'by', 'b', 'old']) P[k] = P[k] || {}; fs.mkdirSync(dir, { recursive: true });
    /* clips of an older script stay two more days, for the pages that still ask for them */
    let gone = 0; const day = Math.floor(Date.now() / 864e5); for (const i in P.by) { if (want.has(i)) { delete P.old[i]; continue; } P.old[i] = P.old[i] || day; if (day - P.old[i] < 2) continue; for (const k of ['c', 'own', 'by', 'b', 'old']) delete P[k][i]; fs.rmSync(path.join(dir, i + '.m4a'), { force: true }); gone++; } if (gone) console.log(app, gone, 'clips of older scripts removed');
    for (const r of REC.filter(r => r.app === app)) {
      const L = r.lines ? r.lines.map(i => A.get(i) || null) : r.films.flatMap(x => T[x] || []), nm = r.lines ? `${r.lines.length} lines about numbers` : r.films.join(', '); if (L.length !== r.starts.length) { console.log('!!', app, nm, L.length, 'scenes but', r.starts.length, 'starts'); continue; }
      if (L.every(S => !S || P.by[id(screen(S))] === r.voice && P.b[id(screen(S))] && fs.existsSync(path.join(dir, id(screen(S)) + '.m4a')))) continue;
      let raw; if (r.url[0] === '/') raw = fs.readFileSync(r.url); else { const q = await fetch(r.url, { signal: AbortSignal.timeout(120000) }); if (!q.ok) { console.log('!!', app, nm, 'answered', q.status); continue; } raw = Buffer.from(await q.arrayBuffer()); }
      const t = fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), a = path.join(t, 'a.mp3'), w = path.join(t, 'a.wav'); fs.writeFileSync(a, raw); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', a, '-af', 'highpass=f=55,loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-ac', '1', w]);
      L.forEach((S, k) => { if (!S) return; const i = id(screen(S)), o = path.join(dir, i + '.m4a'), s = r.starts[k], d = (r.starts[k + 1] || r.end) - s; execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(s), '-t', String(d), '-i', w, '-af', `afade=t=in:d=0.02,afade=t=out:st=${Math.max(0, d - 0.05).toFixed(3)}:d=0.05`, '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', o]); P.c[i] = Math.round(d * 100) / 100; P.own[i] = 1; P.by[i] = r.voice; P.b[i] = starts(o, S, d); });
      fs.rmSync(t, { recursive: true, force: true }); console.log(app, nm, L.filter(Boolean).length, 'clips');
    }
    fs.writeFileSync(f, JSON.stringify(P));
  }
})();
