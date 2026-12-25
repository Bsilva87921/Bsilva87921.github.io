/* =====================================================================
   The science page: what each part of the app borrows from research, how
   strong that research is, and what no brain game has been shown to do
   ===================================================================== */
const srcLink = k => h('a', { href: SRC[k][1], target: '_blank', rel: 'noopener' }, SRC[k][0]);
function openScience() {
  const sec = (t, p, keys) => [h('h3', null, t), h('p', null, p), h('p', { class: 'src' }, keys.flatMap((k, i) => [i ? ', ' : '', srcLink(k)]))];
  const groups = Object.keys(EVIDENCE).sort((a, b) => EVIDENCE[b].n - EVIDENCE[a].n).map(k => { const e = EVIDENCE[k], gs = GAMES.filter(g => g.ev === k); return h('details', { class: 'review' }, h('summary', null, h('span', { class: 'ev-h' }, h('span', { class: 'meter', 'aria-hidden': 'true' }, [1, 2, 3].map(q => h('i', { class: q <= e.n ? 'on' : '' }))), e.h)), h('div', { style: 'padding:0 17px 15px' }, h('p', { class: 'note' }, e.t), h('p', { class: 'src', style: 'margin-top:6px' }, srcLink(e.s)), h('p', { class: 'note', style: 'margin-top:8px' }, h('b', null, 'Games: '), gs.map(g => g.name).join(', ')))); });
  openModal(h('div', { class: 'prose' }, h('h2', null, 'What the science says'), h('p', { class: 'lede' }, 'Polymath Arcade is built on methods that are known to help people learn. Here is what that means, and where the evidence stops.'),
    sec('You answer before you see', 'Pulling an answer out of your own memory strengthens it far more than reading it again. That’s why almost everything here is a question.', ['roediger', 'dunlosky']),
    sec('What you miss comes back', 'Missed questions return after 1, 3, 7, 14 and 30 days in Smart Review. Spacing practice out beats cramming across hundreds of experiments.', ['cepeda']),
    sec('Subjects are mixed on purpose', 'The Daily Challenge and the workout jump between topics. In a trial with 787 seventh graders, mixed math practice led to 61% on a later test, against 38% for one topic at a time.', ['rohrer']),
    sec('It stays just hard enough', 'Quick play adjusts to you, and levels climb in small steps. Models of learning suggest progress is fastest at around 85% right.', ['wilson']),
    h('h3', null, 'How strong is it, game by game?'), h('div', { style: 'display:grid;gap:8px;margin-top:10px' }, groups),
    h('h3', null, 'What it can’t promise'), h('p', null, 'You will get better at what you practice here. No brain game, this one included, has been shown to raise your IQ, and playing is not a treatment for any condition. In 2016 the company behind Lumosity paid $2 million to settle U.S. charges over claims like those.'), h('p', { class: 'src' }, srcLink('simons'), ', ', srcLink('ftc')),
    h('p', null, 'One result does stand out. In a long trial with adults 65 and older, speed training with later boosters was linked to fewer dementia diagnoses over 20 years. Quick Glance is modeled on that kind of task, but only the program in the trial was tested.'), h('p', { class: 'src' }, srcLink('coe')),
    sec('What helps most is off the screen', 'Exercise of almost any kind improves thinking and memory a little to a moderate amount, at every age. A walk between rounds is a good trade.', ['singh'])),
  { label: 'The science', foot: [h('button', { class: 'btn', type: 'button', onclick: openBreathe }, 'Take a breather'), h('button', { class: 'btn primary', type: 'button', onclick: closeModal }, 'Done')] });
}
/* ---------- A one-minute reset: cyclic sighing ---------- */
function openBreathe() {
  const orb = h('div', { class: 'br-orb' }), word = h('div', { class: 'br-word' }, 'Ready?'), left = h('p', { class: 'note' }, 'Two breaths in through the nose, one long breath out through the mouth.'); let live = false, t0 = 0, raf = 0, last = '';
  const LEN = 60, CY = 9, btn = h('button', { class: 'btn primary', type: 'button' }, 'Begin');
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x), size = p => p < 2.6 ? 0.46 + 0.4 * ease(p / 2.6) : p < 3.8 ? 0.86 + 0.14 * ease((p - 2.6) / 1.2) : 1 - 0.54 * ease((p - 3.8) / 5);
  const step = t => { if (!live || !orb.isConnected) { live = false; return; } const s = (t - t0) / 1000, p = s % CY, w = p < 2.6 ? 'Breathe in' : p < 3.8 ? 'A little more' : 'Let it go'; orb.style.transform = `scale(${size(p).toFixed(3)})`; if (w !== last) { last = w; word.textContent = w; if (w !== 'A little more') buzz(8); } const rem = Math.max(0, Math.ceil(LEN - s)); left.textContent = `${rem} second${rem === 1 ? '' : 's'} left`; if (s >= LEN) { live = false; word.textContent = 'Nice'; left.textContent = 'Shoulders down. Ready when you are.'; btn.textContent = 'One more minute'; btn.disabled = false; return; } raf = requestAnimationFrame(step); };
  btn.addEventListener('click', () => { live = true; t0 = performance.now(); last = ''; btn.disabled = true; btn.textContent = 'Breathing'; cancelAnimationFrame(raf); raf = requestAnimationFrame(step); });
  openModal(h('div', null, h('h2', null, 'Take a breather'), h('div', { class: 'breathe' }, h('div', { class: 'br-stage' }, h('div', { class: 'br-ring' }), orb, word), left), h('p', { class: 'note' }, 'In a month-long study, five minutes a day of this pattern lifted mood more than the same time spent on mindfulness meditation. ', srcLink('balban'), '.')), { label: 'Breathing break', foot: [btn] });
}
