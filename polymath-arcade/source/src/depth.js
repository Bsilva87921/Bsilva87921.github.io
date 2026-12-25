/* =====================================================================
   Pictures. Each still life was modeled and lit for this app, shot twice
   (on stone for the light themes, on ink for the dark one) and saved with a
   depth map. The shader below walks through that depth, so the objects shift
   like real things when you scroll, move the pointer or tilt the phone.
   One WebGL context draws them all; everything falls back to the plain photo.
   ===================================================================== */
const PIC_DIR = 'pics/';
const isDark = () => effectiveTheme() === 'dark';
const picSrc = (id, small, dark = isDark()) => `${PIC_DIR}${id}-${dark ? 'n' : 'd'}${small ? 's' : ''}.webp`;
const picBlur = id => { const b = typeof PICS !== 'undefined' && PICS[id]; return b ? `url("${b[isDark() ? 1 : 0]}")` : 'none'; };
function picEl(id, o = {}) {
  const p = h('span', { class: 'pic ' + (o.cls || ''), 'data-pic': id, 'data-small': o.small === false ? null : '1', 'data-live': o.live || null });
  paintPic(p, null, o.eager); return p;
}
function paintPic(p, ready, eager) {
  const id = p.dataset.pic, src = picSrc(id, !!p.dataset.small); p.style.setProperty('--pb', picBlur(id));
  const old = p.querySelector('img'); if (old && old.getAttribute('src') === src) return;
  let img = ready && ready.get(src);
  if (img && img.parentNode) img = null;   // already used for another copy of the same picture
  if (!img) { img = new Image(); img.decoding = 'async'; if (!eager && !old) img.loading = 'lazy'; img.addEventListener('load', () => { img.classList.add('ld'); if (p.dataset.live) Depth.refresh(p); }); img.addEventListener('error', () => img.remove()); img.src = src; }
  else img.classList.add('ld');
  img.alt = ''; img.draggable = false;
  if (old) old.replaceWith(img); else p.prepend(img);
}
/* before the theme flips: fetch the other shot of everything on screen, so the new picture is there from the first frame */
function readyPics(dark) {
  const m = new Map(), jobs = [];
  $$('.pic').forEach(p => {
    const r = p.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80 || !r.width) return;
    const src = picSrc(p.dataset.pic, !!p.dataset.small, dark), img = new Image(); img.src = src; if (!m.has(src)) m.set(src, img); jobs.push(img.decode ? img.decode().catch(() => {}) : Promise.resolve());
  });
  return Promise.race([Promise.all(jobs), new Promise(r => setTimeout(r, 420))]).then(() => { m.forEach((img, k) => { if (!img.complete || !img.naturalWidth) m.delete(k); }); return m; });
}
function repaintPics(ready) { $$('.pic').forEach(p => paintPic(p, ready)); $$('[data-pb]').forEach(e => e.style.setProperty('--pb', picBlur(e.dataset.pb))); Depth.reset(); }

const Depth = (() => {
  let gl = null, cv = null, U = null, ok = null, raf = 0, last = 0, slow = 0, frames = 0, tilt = null, ptr = null;
  const tex = new Map(), live = new Map(), MAX = 1180;
  const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;varying vec2 v;uniform sampler2D I,D;uniform vec2 o;uniform vec4 c;uniform vec2 m;
float d(vec2 q){return texture2D(D,q).r;}
void main(){vec2 u=((v-.5)*.955+.5)*c.xy+c.zw;float h=1.,s=1./16.;vec2 q=u;
for(int i=0;i<16;i++){q=u+o*(h-.45);if(d(q)>=h)break;h-=s;}
float a=h,b=min(1.,h+s);for(int i=0;i<4;i++){float k=(a+b)*.5;q=u+o*(k-.45);if(d(q)>=k)a=k;else b=k;}
gl_FragColor=vec4(texture2D(I,u+o*(a-.45)).rgb,1.);}`;
  function init() {
    if (ok !== null) return ok;
    ok = false;
    if (reduceMotion() || S.still) return ok;
    try {
      cv = document.createElement('canvas'); cv.width = MAX; cv.height = MAX;
      gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); if (!gl) return ok;
      const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader'); return s; };
      const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) throw new Error('link');
      gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
      U = { I: gl.getUniformLocation(pr, 'I'), D: gl.getUniformLocation(pr, 'D'), o: gl.getUniformLocation(pr, 'o'), c: gl.getUniformLocation(pr, 'c') };
      gl.uniform1i(U.I, 0); gl.uniform1i(U.D, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      cv.addEventListener('webglcontextlost', e => { e.preventDefault(); ok = false; live.forEach(L => L.c.classList.remove('on')); });
      ok = true;
    } catch (e) { ok = false; }
    return ok;
  }
  function upload(key, img) {
    let t = tex.get(key); if (t) { t.used = performance.now(); return t; }
    try {
      const g = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, g); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      t = { g, w: img.naturalWidth, h: img.naturalHeight, used: performance.now() }; tex.set(key, t);
      if (tex.size > 44) { let old = null; tex.forEach((x, k) => { if (!old || x.used < tex.get(old).used) old = k; }); gl.deleteTexture(tex.get(old).g); tex.delete(old); }
      return t;
    } catch (e) { return null; }
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => { es.forEach(e => { const L = live.get(e.target); if (L) L.vis = e.isIntersecting; }); wake(); }, { rootMargin: '40px' }) : null;
  function attach(p, o = {}) {
    if (!init() || !io || live.has(p)) return;
    const c = h('canvas', { 'aria-hidden': 'true' }); p.append(c);
    const L = { p, c, x: c.getContext('2d'), mode: o.mode || 'scroll', amp: o.amp || 0.026, pos: o.pos || [0.5, 0.5], ox: 0, oy: 0, px: 9, py: 9, vis: false, z: null, key: '' };
    live.set(p, L); io.observe(p); depthFor(L);
  }
  function depthFor(L) { const img = new Image(); img.onload = () => { L.z = img; wake(); }; img.src = `${PIC_DIR}${L.p.dataset.pic}-z.webp`; }
  function refresh(p) { const L = live.get(p); if (L) { L.px = 9; L.dirty = true; wake(); } }
  function reset() { live.forEach((L, p) => { if (!p.isConnected) { io.unobserve(p); live.delete(p); } else { L.dirty = true; } }); wake(); }
  function draw(L, ox, oy) {
    const img = L.p.querySelector('img'); if (!img || !img.classList.contains('ld') || !L.z || !img.naturalWidth) return false;
    const r = L.p.getBoundingClientRect(), dpr = Math.min(L.mode === 'sway' ? 2.5 : 2, window.devicePixelRatio || 1); let w = Math.round(r.width * dpr), hh = Math.round(r.height * dpr); if (!w || !hh) return false;
    const k = Math.min(1, (L.mode === 'sway' ? MAX : 480) / Math.max(w, hh)); w = Math.round(w * k); hh = Math.round(hh * k);
    if (L.c.width !== w || L.c.height !== hh) { L.c.width = w; L.c.height = hh; }
    const key = img.getAttribute('src'), I = upload(key, img), D = upload('z' + L.p.dataset.pic, L.z); if (!I || !D) return false;
    const ai = I.w / I.h, ae = w / hh, sx = ae > ai ? 1 : ae / ai, sy = ae > ai ? ai / ae : 1;
    gl.viewport(0, 0, w, hh); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, I.g); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, D.g);
    gl.uniform2f(U.o, ox * L.amp, oy * L.amp); gl.uniform4f(U.c, sx, sy, (1 - sx) * L.pos[0], (1 - sy) * (1 - L.pos[1])); gl.drawArrays(gl.TRIANGLES, 0, 3);
    L.x.drawImage(cv, 0, MAX - hh, w, hh, 0, 0, w, hh); L.c.classList.add('on'); return true;
  }
  function tick(t) {
    raf = 0; if (!ok || document.hidden) return;
    let again = false; const vh = innerHeight, t0 = performance.now(), top = SH ? SH.root : CUR ? $('#game') : null; let n = 0;   // pictures under a sheet or a game rest, to spare the battery
    live.forEach((L, p) => {
      if (!p.isConnected) { io.unobserve(p); live.delete(p); return; }
      if (!L.vis || !L.z || (top && !top.contains(p))) return;
      const r = p.getBoundingClientRect(); let tx = 0, ty = 0;
      if (L.mode === 'sway') { tx = Math.sin(t / 2600) * 0.62; ty = Math.cos(t / 3500) * 0.4 - (r.top + r.height / 2 - vh * 0.4) / vh * 0.9; }
      else ty = -((r.top + r.height / 2) / vh - 0.5) * 1.5;
      if (tilt) { tx += tilt[0]; ty += tilt[1]; }
      if (ptr && ptr.x >= r.left && ptr.x <= r.right && ptr.y >= r.top && ptr.y <= r.bottom) { tx = -((ptr.x - r.left) / r.width - 0.5) * 2.2; ty = ((ptr.y - r.top) / r.height - 0.5) * 2; }
      const e = L.mode === 'sway' ? 0.07 : 0.16; L.ox += (clamp(tx, -1.2, 1.2) - L.ox) * e; L.oy += (clamp(ty, -1.2, 1.2) - L.oy) * e;
      const moving = Math.abs(L.ox - L.px) + Math.abs(L.oy - L.py) > 0.006;
      if (moving || L.dirty) { if (draw(L, L.ox, L.oy)) { L.px = L.ox; L.py = L.oy; L.dirty = false; n++; } }
      if (L.mode === 'sway' || moving) again = true;
    });
    if (n) { const ms = performance.now() - t0, gap = last ? t - last : 16; frames++; slow += gap > 42 || ms > 14 ? 1 : 0; if (frames > 60) { if (slow > 34) { live.forEach(L => { if (L.mode === 'scroll') L.vis = false; }); } frames = slow = 0; } }
    last = t; if (again) raf = requestAnimationFrame(tick); else last = 0;
  }
  function wake() { if (ok && !raf && live.size) raf = requestAnimationFrame(tick); }
  addEventListener('scroll', wake, { passive: true }); addEventListener('resize', () => { live.forEach(L => { L.dirty = true; }); wake(); });
  document.addEventListener('visibilitychange', wake);
  if (window.matchMedia && matchMedia('(hover: hover)').matches) { addEventListener('pointermove', e => { ptr = e.pointerType === 'mouse' ? { x: e.clientX, y: e.clientY } : null; wake(); }, { passive: true }); document.addEventListener('pointerleave', () => { ptr = null; wake(); }); }
  let base = null;
  const onTilt = e => { if (e.gamma == null) return; if (!base) base = [e.gamma, e.beta]; base[0] += (e.gamma - base[0]) * 0.01; base[1] += (e.beta - base[1]) * 0.01; tilt = [clamp((e.gamma - base[0]) / 16, -1, 1), clamp((e.beta - base[1]) / 18, -1, 1)]; wake(); };
  async function tiltOn(ask) {
    const E = window.DeviceOrientationEvent; if (!E || reduceMotion() || matchMedia('(hover: hover)').matches) return false;
    try { if (typeof E.requestPermission === 'function') { if (!ask) return false; if (await E.requestPermission() !== 'granted') return false; } addEventListener('deviceorientation', onTilt); return true; } catch (e) { return false; }
  }
  return { attach, refresh, reset, wake, tiltOn, tiltOff() { removeEventListener('deviceorientation', onTilt); tilt = null; base = null; }, get ok() { return ok; }, needsAsk: () => !!(window.DeviceOrientationEvent && typeof DeviceOrientationEvent.requestPermission === 'function') };
})();
