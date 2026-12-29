// Copies the whole Probable Atlas (the home screen, all twelve modules, the data hub and Learn) into www/ for the native app, keeping the site's
// folder layout so every link works. Data files, translations and the narrator's clips are read from the live site, which refreshes them on a schedule.
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname), APPDIR = path.resolve(HERE, '..'), SITE = path.resolve(APPDIR, '../..');
const WWW = path.join(APPDIR, 'www'), ATLAS = 'probable-atlas', LIVE = 'https://bsilva87921.github.io/probable-atlas/';
fs.rmSync(WWW, { recursive: true, force: true }); fs.mkdirSync(path.join(WWW, 'assets/probable-3d'), { recursive: true });
const boot = `<script>window.PROBABLE_NATIVE = true; window.ATLAS_DATA_BASE = "${LIVE}data/"; window.LANG_BASE = "${LIVE}lang/"; window.VOICE_BASE = "${LIVE}voice/";</script>`;
// every folder of the suite that holds a page: the module list lives in one place, source/src/kit-suite.js
const slugs = [...fs.readFileSync(path.join(SITE, ATLAS, 'source/src/kit-suite.js'), 'utf8').matchAll(/\{ k: '\w+', slug: '([^']*)', name:/g)].map(m => m[1]);
let n = 0;
for (const s of new Set([...slugs, 'app/'])) {
  const src = path.join(SITE, ATLAS, s, 'index.html'); if (!fs.existsSync(src)) throw new Error('Missing page: ' + src);
  // folder links ("../finance/") need the file name inside an app, where no server adds it
  const h = fs.readFileSync(src, 'utf8').replace(/<link rel="manifest"[^>]*>/, '').replace('</title>', '</title>' + boot);
  fs.mkdirSync(path.join(WWW, ATLAS, s), { recursive: true }); fs.writeFileSync(path.join(WWW, ATLAS, s, 'index.html'), h); n++;
}
const copy = (dir, keep) => { const src = path.join(SITE, dir), dst = path.join(WWW, dir); fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src)) { const p = path.join(src, f); if (fs.statSync(p).isDirectory()) copy(path.join(dir, f), keep); else if (keep.test(f)) fs.copyFileSync(p, path.join(dst, f)); } };
copy(ATLAS + '/kit', /\.(css|js|json|woff2|txt)$/); copy(ATLAS + '/pics', /\.(avif|webp)$/); copy(ATLAS + '/icons', /atlas-.*\.png$/);
fs.copyFileSync(path.join(SITE, ATLAS, 'ai-config.js'), path.join(WWW, ATLAS, 'ai-config.js'));
fs.copyFileSync(path.join(SITE, 'assets/probable-3d/probable-3d.js'), path.join(WWW, 'assets/probable-3d/probable-3d.js'));
fs.writeFileSync(path.join(WWW, 'index.html'), '<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=probable-atlas/app/index.html"><script>location.replace("probable-atlas/app/index.html")</script>');
const size = d => fs.readdirSync(d).reduce((t, f) => { const p = path.join(d, f), s = fs.statSync(p); return t + (s.isDirectory() ? size(p) : s.size); }, 0);
console.log(`www ready: ${n} pages, ${(size(WWW) / 1e6).toFixed(1)} MB`);
