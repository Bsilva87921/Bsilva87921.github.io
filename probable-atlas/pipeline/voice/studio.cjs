#!/usr/bin/env node
/* The voices of the explainer films: Chris, Eric and Roger, three studio voices by ElevenLabs, made through the owner's vidIQ account and
   taking turns. Each recording holds several films one after another, and studio.json says where every line starts. This cuts a recording
   into one clip per line, named by its English words like the narrator's own clips, and marks them so that the speech job leaves them alone.
     node studio.cjs <voice-data folder> */
const fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process'); const VD = process.argv[2], R = path.join(__dirname, '..', '..'), J = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const LANG = new Function('window', fs.readFileSync(path.join(R, 'source', 'src', 'kit-lang.js'), 'utf8') + ';return LANG')({ LANG_CONF: {} }), id = s => LANG.id(s.replace(/\s+/g, ' ').trim()), TXT = { atlas: path.join(R, 'source', 'learn', 'talk.txt'), sports: path.join(R, '..', 'live-sports-lab', 'source', 'words', 'talk.txt') };
const talk = f => { const F = {}; let k = null; for (const l of fs.readFileSync(f, 'utf8').split('\n')) { if (!l.trim() || l[0] === '#') continue; if (l[0] === '@') F[k = l.slice(2).trim()] = []; else F[k].push(l.trim()); } return F; };
(async () => {
  for (const r of J(path.join(__dirname, 'studio.json'), [])) {
    const T = talk(TXT[r.app]), lines = r.films.flatMap(f => T[f] || []), f = path.join(VD, r.app, 'en.json'), P = J(f, { c: {} }); P.own = P.own || {}; P.by = P.by || {}; if (lines.length !== r.starts.length) { console.log('!!', r.voice, r.app, lines.length, 'lines but', r.starts.length, 'starts'); continue; }
    if (lines.every(l => P.by[id(l)] === r.voice && fs.existsSync(path.join(VD, r.app, 'en', id(l) + '.m4a')))) { console.log(r.voice, r.app, 'ready'); continue; }
    const q = await fetch(r.url, { signal: AbortSignal.timeout(120000) }); if (!q.ok) { console.log('!!', r.voice, r.app, 'answered', q.status); continue; }
    const t = fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), a = path.join(t, 'a.mp3'), w = path.join(t, 'a.wav'); fs.writeFileSync(a, Buffer.from(await q.arrayBuffer())); execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', a, '-af', 'highpass=f=55,loudnorm=I=-17:TP=-1.5:LRA=11', '-ar', '44100', '-ac', '1', w]); fs.mkdirSync(path.join(VD, r.app, 'en'), { recursive: true });
    lines.forEach((l, k) => { const o = path.join(VD, r.app, 'en', id(l) + '.m4a'), s = r.starts[k], d = (r.starts[k + 1] || r.end) - s; execFileSync('ffmpeg', ['-v', 'error', '-y', '-ss', String(s), '-t', String(d), '-i', w, '-af', `afade=t=in:d=0.02,afade=t=out:st=${Math.max(0, d - 0.05).toFixed(3)}:d=0.05`, '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', o]); P.c[id(l)] = Math.round(d * 100) / 100; P.own[id(l)] = 1; P.by[id(l)] = r.voice; });
    fs.writeFileSync(f, JSON.stringify(P)); fs.rmSync(t, { recursive: true, force: true }); console.log(r.voice, r.app, lines.length, 'clips');
  }
})();
