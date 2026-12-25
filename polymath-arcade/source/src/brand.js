/* =====================================================================
   Probable suite branding: the footer line and the About sheet
   ===================================================================== */
const SUITE = {
  product: 'Polymath Arcade', suite: 'Probable', author: 'Bruno Silva', version: '3.0', released: 'December 2026',
  links: [['Live Sports Lab', 'https://bsilva87921.github.io/live-sports-lab/'], ['Probable Atlas', 'https://bsilva87921.github.io/probable-atlas/'], ['Portfolio', 'https://bsilva87921.github.io/'], ['GitHub', 'https://github.com/Bsilva87921'], ['LinkedIn', 'https://www.linkedin.com/in/brunosilva1987']]
};
const suiteLinks = () => SUITE.links.map(([l, u]) => h('a', { href: u, target: '_blank', rel: 'noopener' }, l));
function footEl() {
  return h('footer', { class: 'foot' }, h('span', null, h('b', null, SUITE.product), `, a ${SUITE.suite} app by `, h('b', null, SUITE.author)), h('nav', { 'aria-label': 'More from Probable' }, h('button', { type: 'button', onclick: openAbout }, 'About'), h('button', { type: 'button', onclick: () => openScience() }, 'The science'), suiteLinks().slice(0, 3)));
}
function openAbout() {
  openModal(h('div', { class: 'prose' }, Mark.el(96, { cls: 'about-mark', spin: 0.5 }), h('h2', null, SUITE.product), h('p', { class: 'lede' }, `${GAMES.length} games and ${fmt(TOTAL_LEVELS)} levels across ${DOMAIN_ORDER.length} subjects, for minds that like a bit of everything.`),
    h('div', { class: 'gs-stats' }, [['Games', GAMES.length], ['Subjects', DOMAIN_ORDER.length], ['Levels', fmt(TOTAL_LEVELS)], ['Version', SUITE.version]].map(([k, v]) => h('div', null, h('small', null, k), h('b', null, v)))),
    h('h3', null, 'Made by ' + SUITE.author), h('p', null, 'Polymath Arcade is part of Probable, his suite of data, statistics and learning apps, alongside Live Sports Lab and Probable Atlas.'),
    h('h3', null, 'How it’s made'), h('p', null, 'Every still life was modeled and lit for this app, then saved with a depth map so a small shader can move you around it. Sounds are synthesized as you play, questions come from thousands of lines of generators, and it all runs in one page with no frameworks. It installs like an app and works offline.'),
    h('p', { class: 'note', style: 'margin-top:12px' }, 'Type: Inter by Rasmus Andersson. Coastlines: Natural Earth. Word list: SCOWL by Kevin Atkinson.'),
    h('div', { class: 'foot', style: 'margin-top:22px' }, h('nav', null, suiteLinks())), h('p', { class: 'note' }, `Version ${SUITE.version}, ${SUITE.released}. © ${new Date().getFullYear()} ${SUITE.author}`)),
  { label: 'About Polymath Arcade', foot: [h('button', { class: 'btn', type: 'button', onclick: () => { closeModal(); setTimeout(() => Tour.start(), 260); } }, 'Take the tour'), h('button', { class: 'btn primary', type: 'button', onclick: closeModal }, 'Close')] });
}
