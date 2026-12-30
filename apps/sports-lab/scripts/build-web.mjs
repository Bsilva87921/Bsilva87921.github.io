// Copies the whole Sports Lab (the lab, Learn and, once it exists, the data hub) into www/ for the native app, keeping the site's folder layout
// so every link works. The shared parts come from the Atlas's kit. Scores come from ESPN's feeds as on the website; the clips, the news, the
// track record, the translations and the narrator's voices are read from the live site, which refreshes them on a schedule.
import fs from 'node:fs';
import path from 'node:path';
const HERE = path.dirname(new URL(import.meta.url).pathname), APPDIR = path.resolve(HERE, '..'), SITE = path.resolve(APPDIR, '../..');
const WWW = path.join(APPDIR, 'www'), LAB = 'live-sports-lab', LIVE = 'https://bsilva87921.github.io/live-sports-lab/';
fs.rmSync(WWW, { recursive: true, force: true }); fs.mkdirSync(path.join(WWW, 'assets/probable-3d'), { recursive: true });
const boot = `<script>window.PROBABLE_NATIVE = true; window.ATLAS_DATA_BASE = "${LIVE}data/"; window.SPORTS_TRACK_URL = "${LIVE}data/track.json"; window.SPORTS_NEWS_URL = "${LIVE}data/news.json"; window.LANG_BASE = "${LIVE}lang/"; window.VOICE_BASE = "${LIVE}voice/";</script>`;
let n = 0;
for (const s of ['', 'learn/', 'hub/']) {
  const src = path.join(SITE, LAB, s, 'index.html'); if (!fs.existsSync(src)) { if (s === 'hub/') continue; throw new Error('Missing page: ' + src); }
  const h = fs.readFileSync(src, 'utf8').replace(/<link rel="manifest"[^>]*>/, '').replace('</title>', '</title>' + boot);
  fs.mkdirSync(path.join(WWW, LAB, s), { recursive: true }); fs.writeFileSync(path.join(WWW, LAB, s, 'index.html'), h); n++;
}
const copy = (dir, keep) => { const src = path.join(SITE, dir), dst = path.join(WWW, dir); fs.mkdirSync(dst, { recursive: true }); for (const f of fs.readdirSync(src)) { const p = path.join(src, f); if (fs.statSync(p).isDirectory()) copy(path.join(dir, f), keep); else if (keep.test(f)) fs.copyFileSync(p, path.join(dst, f)); } };
copy(LAB + '/kit', /\.(css|js|json)$/); copy(LAB + '/pics', /\.(avif|webp)$/); copy(LAB + '/icons', /\.png$/); copy('probable-atlas/kit/fonts', /\.(woff2|txt)$/); copy('assets/photos', /\.(avif|webp)$/); copy('assets/renders', /\.(avif|webp)$/);
for (const f of ['probable-atlas/kit/atlas.css', 'probable-atlas/kit/atlas.js', 'probable-atlas/ai-config.js', 'assets/probable-3d/probable-3d.js']) fs.copyFileSync(path.join(SITE, f), path.join(WWW, f));
fs.writeFileSync(path.join(WWW, 'index.html'), `<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${LAB}/index.html"><script>location.replace("${LAB}/index.html")</script>`);
const size = d => fs.readdirSync(d).reduce((t, f) => { const p = path.join(d, f), s = fs.statSync(p); return t + (s.isDirectory() ? size(p) : s.size); }, 0);
console.log(`www ready: ${n} pages, ${(size(WWW) / 1e6).toFixed(1)} MB`);
