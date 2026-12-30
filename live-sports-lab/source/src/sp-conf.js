/* Probable Sports Lab · what makes the shared Atlas parts a sports site: the name, the guide, the eight sports with their pictures and
   colors, the addresses, and where the lab's own markup differs. Read by probable-atlas/source/src/kit-suite.js and the other kits
   before they start. */
window.SUITE_CONF = (() => {
  const LIVE = 'https://bsilva87921.github.io/live-sports-lab/', NAT = !!window.PROBABLE_NATIVE, IX = NAT ? 'index.html' : '';
  /* which picture a page or a sport wears: the lab's own renders, made by tools/pics */
  const picKey = k => ({ home: 'lab', news: 'lab', mercator: 'scout' })[k] || (typeof SPORTS_BLUR !== 'undefined' && SPORTS_BLUR[k] ? k : 'lab'), PB = () => window.ATLAS_PICS_URL || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : './') + 'pics/';
  const mods = [
    { k: 'football', name: 'Football', full: 'Football', a: ['#b4ccba', '#33573f'], t: ['#28384a', '#0b1520'], blurb: 'The NFL and college football', q: 'Who is favored this week in the NFL?', f: [[66, 55, 1.4], [68, 28, 1.9], [67, 60, 2.1], [66, 84, 2.0]], lgs: ['nfl', 'ncaaf'] },
    { k: 'basketball', name: 'Basketball', full: 'Basketball', a: ['#dcc0a4', '#69482a'], t: ['#2c3646', '#0e141f'], blurb: 'The NBA and the WNBA', q: 'Which NBA games are close right now?', f: [[65, 45, 1.4], [65, 34, 2.1], [65, 68, 2.0], [80, 24, 1.8]], lgs: ['nba', 'wnba'] },
    { k: 'baseball', name: 'Baseball', full: 'Baseball', a: ['#d6c6a2', '#5e4e23'], t: ['#2a3746', '#0c141e'], blurb: 'Major League Baseball', q: 'Who wins the World Series?', f: [[62, 62, 1.4], [48, 67, 2.1], [77, 64, 2.1], [70, 50, 1.8]], lgs: ['mlb'] },
    { k: 'hockey', name: 'Hockey', full: 'Hockey', a: ['#acc9da', '#2d556c'], t: ['#2b3e52', '#0b1520'], blurb: 'The National Hockey League', q: 'Which NHL team is hottest?', f: [[58, 68, 1.4], [40, 78, 2.1], [82, 70, 2.0], [58, 40, 1.8]], lgs: ['nhl'] },
    { k: 'soccer', name: 'Soccer', full: 'Soccer', a: ['#b7ccb0', '#3f5a36'], t: ['#28394a', '#0b1620'], blurb: 'Europe\'s big leagues, the Champions League and MLS', q: 'Who is favored in the Premier League?', f: [[66, 55, 1.4], [66, 58, 2.0], [54, 26, 1.8], [88, 40, 1.9]], lgs: ['epl', 'laliga', 'seriea', 'bund', 'ligue1', 'mls', 'ucl'] },
    { k: 'tennis', name: 'Tennis', full: 'Tennis', a: ['#cdcea8', '#55582c'], t: ['#293a49', '#0b151f'], blurb: 'The men\'s and women\'s tours', q: 'Who is world number one?', f: [[62, 55, 1.4], [71, 25, 2.0], [54, 77, 2.1], [66, 60, 1.8]], ex: 'tennis' },
    { k: 'golf', name: 'Golf', full: 'Golf', a: ['#aecdbf', '#305b4b'], t: ['#273a48', '#0a151f'], blurb: 'The PGA Tour and the majors', q: 'Who is leading the tournament?', f: [[62, 60, 1.4], [63, 70, 2.2], [38, 78, 1.9], [84, 40, 1.8]], ex: 'golf' },
    { k: 'ufc', name: 'UFC', full: 'Mixed martial arts', a: ['#dcbab3', '#6c443d'], t: ['#2b3547', '#0d1320'], blurb: 'Fight cards, rankings and champions', q: 'What is the next fight card?', f: [[66, 52, 1.4], [66, 50, 2.1], [32, 55, 1.9], [80, 30, 1.8]], ex: 'ufc' }
  ];
  mods.forEach(m => { m.slug = '#sport-' + m.k; });
  const neutral = { a: ['#b1c6e2', '#1f3f6b'], t: ['#293747', '#0b1420'] }, extra = {
    lab: Object.assign({ k: 'lab', slug: '', name: 'Sports Lab', full: 'Live Sports Lab', blurb: 'Live scores, chances to win and what-ifs for 13 leagues, tennis, golf and UFC', q: 'Which games are close right now?', f: [[68, 50, 1.3], [69, 28, 1.9], [60, 70, 1.9], [84, 70, 2.1]] }, neutral),
    home: Object.assign({ k: 'home', slug: '', name: 'Scores', full: 'Probable Sports Lab', blurb: 'Every sport on one page', q: 'Which games are close right now?', f: [[62, 50, 1.3]] }, neutral),
    hub: { k: 'hub', slug: 'hub/', name: 'Data hub', full: 'Sports data hub', a: ['#bbcaac', '#445732'], t: ['#2a3848', '#0c1520'], blurb: 'Every league, team and season in numbers', q: 'What stands out in the numbers?', f: [[68, 48, 1.4], [88, 22, 1.9], [46, 58, 2.0], [70, 50, 1.8]] },
    learn: { k: 'learn', slug: 'learn/', name: 'Learn', full: 'Learn the games', a: ['#d8c6a3', '#5e4a20'], t: ['#2c384a', '#0d1520'], blurb: 'Every sport from zero, every word explained', q: 'How does a touchdown work?', f: [[66, 48, 1.4], [66, 38, 1.9], [44, 74, 2.0], [86, 68, 2.0]] },
    mercator: Object.assign({ k: 'mercator', name: 'Scout', f: [[66, 50, 1.4]] }, neutral)
  };
  const at = o => o.tab ? '#' + o.tab : o.at ? '#' + encodeURIComponent(o.at) : '';
  const ball = 'M3.6 11.2c5.500 3.200 19.300 3.200 24.800 0M3.600 20.800c5.500-3.200 19.300-3.200 24.800 0M16 2.800v26.400';
  return {
    ns: 'sports', brand: 'Probable Sports Lab', live: LIVE, scope: '/live-sports-lab/', themeKey: 'probable-theme', favKey: 'probable-sports-favs', savedAt: 'Find it under Highlights.', explainer: 'Sports Lab explainer',
    guide: { name: 'Scout', ask: 'Ask Scout', who: 'A scout watches the game closely and tells you what matters.' }, mods, extra, picKey, blur: k => (typeof SPORTS_BLUR !== 'undefined' && SPORTS_BLUR[picKey(k)]) || '', still: k => `${PB()}${picKey(k)}-w8.webp`, face: (window.ATLAS_ROOT || './') + 'pics/scout-face.webp',
    words: { subjects: 'Sports', subject: 'sport', homeLine: 'Every sport on one page', home: 'Scores', opening: 'Live scores, odds and what-ifs', all: 'All sports' },
    names: { all: 'Numbers and odds', hub: 'Numbers and odds' }, order: ['lab', 'learn', 'hub'],
    clips: { news: 'Highlights', one: 'Highlight', from: n => `From ${n} leagues, tours and broadcasters, newest first.`, lesFrom: 'Short lessons that explain the game, chosen by hand.' }, reels: { news: 'Highlights', world: 'Sports', clips: 'game highlights' },
    mark: `<svg class="ag-mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.2"/><path d="${ball}"/></svg>`,
    drawMark(c, x, y, r, ink) { const k = r / 13.2; c.translate(x - 16 * k, y - 16 * k); c.scale(k, k); c.lineWidth = 1.8; c.strokeStyle = ink; c.beginPath(); c.arc(16, 16, 13.2, 0, 7); c.stroke(); c.stroke(new Path2D(ball)); },
    tabic: { board: 'now', standings: 'table', stats: 'dist', lab: 'lab', highlights: 'video', news: 'news', learn: 'cap', hub: 'hub', method: 'book', places: 'cap' },
    url(m, o, root) {
      if (window.ATLAS_HOSTED) {   /* the copy inside Claude is one page: #lab, #learn and #hub, and a sport is a place on the lab */
        const hx = s => [...new TextEncoder().encode(s)].map(b => b.toString(16).padStart(2, '0')).join(''), k = m.k === 'learn' || m.k === 'hub' ? m.k : 'lab'; if (k === 'lab' && m.slug[0] === '#' && !o.tab && !o.ask) return document.documentElement.dataset.mod === 'lab' ? m.slug : '#lab--at-' + hx(m.slug.slice(1));
        return '#' + k + (o.ask ? '--ask-' + hx(o.ask) : o.at ? '--at-' + hx(o.at) : o.tab ? '--tab-' + o.tab : '');
      }
      const q = o.ask ? '?ask=' + encodeURIComponent(o.ask) : ''; if (m.k === 'learn' || m.k === 'hub') return root + m.slug + IX + q + at(o); if (m.slug[0] === '#') return root + IX + q + (o.tab ? `#${o.tab}` : m.slug); return (root + IX || './') + q + (at(o) || (root || IX || q ? '' : '#board')); },
    /* the guided tour: what to light up, a title and a sentence */
    tour: {
      lab: (ph, G) => [
        ['#agFind', 'Start with the headline', 'This is the main thing to know in sports right now. The boxes under it are the key numbers.'],
        ['#agReel', 'One fact on each card', 'Swipe left or right, or use the arrows. Tap a card to see it big.'],
        ['#plStart', 'The page in one minute', 'What this is, and the questions people ask. Tap one to go straight to the answer.'],
        ['#tabs', 'Eight parts, one site', 'Scores is what is on now. Stats goes deep. What if lets you change a game. Highlights has the clips.'],
        ['#spRail', 'Pick your sport', 'Tap a sport or a league and the whole page follows.'],
        ['#main .hero,#main .board .card', 'One card is one game', 'The two big numbers are each team\'s chance to win. Tap the card to open the game.'],
        ['#main .gl-t', 'Tap an underlined word', 'You see what it means, with a picture and a short lesson when there is one.'],
        ['#agWay .ag-wb', 'You always know where you are', 'This names the part of the site you are in. Tap it to jump to any other.'],
        [ph ? '.ag-dock .ask' : '.ag-ask', `Ask ${G} anything`, 'Use your own words, such as "Who is favored tonight?"', ph ? 22 : 0],
        [ph ? '.ag-dock [data-dock="more"]' : '.ag-switch', 'The menu goes everywhere', 'Every sport, every section and the settings.']],
      learn: (ph, G) => [
        ['#agFind', 'Learn any sport from zero', 'You do not need to know anything before you start.'],
        ['#tabs', 'Six ways to learn', 'Start shows each sport step by step. Words explains every term. The rest is videos, courses, books and games.'],
        ['#main .card', 'Pick a sport and read one card', 'Each card shows the field, how points are scored and what to watch.'],
        [ph ? '.ag-dock .ask' : '.ag-ask', `Ask ${G} anything`, 'Use your own words, such as "What is offside?"', ph ? 22 : 0],
        [ph ? '.ag-dock [data-dock="more"]' : '.ag-switch', 'The menu goes everywhere', 'Every sport, every section and the settings.']],
      hub: (ph, G) => [
        ['#agFind', 'Every number we keep', 'Every league and tour, season by season. The boxes count what is inside.'],
        ['.sh-lg', 'Pick a league', 'The whole page follows. Swipe the row to see the rest.'],
        ['#tabs', 'Ten plain questions', 'What wins? Who was lucky? Who will finish on top? Each part answers one of them.'],
        ['.sh-facts', 'Start with these facts', 'Tap one to see the chart it comes from.'],
        ['#main .gl-t', 'Tap an underlined word', 'You see what it means, with a picture and a short lesson when there is one.'],
        [ph ? '.ag-dock .ask' : '.ag-ask', `Ask ${G} anything`, 'Use your own words, such as "Who was lucky in baseball?"', ph ? 22 : 0],
        [ph ? '.ag-dock [data-dock="more"]' : '.ag-switch', 'The menu goes everywhere', 'Every sport, every section and the settings.']]
    },
    glSkip: '.sh-bars,.sh-lk,.sh-fc,.sh-ch,.sh-lg,.cy-bar,.an-pick,.trow,.card-foot,.card-top,.board,.hteam,.railbar,.tbl,.xrow,.lock,.legend,.quick,.scen,.arena,.sb,.fpick,.hero .side,.tiles,.howto,.kv,.probs,.cmp',
    /* where the lab's own pages keep their headings, notes and numbers, for the plain-words layer */
    heads: ',.sp .panel:not(.tile)>.eyebrow:first-child,.sp .ptool>b,.sp .xcard>h3',
    plain: {
      panel: 'spDrawer', skip: '.sp .card,.arena,.sb,.dr-head,.photo-credits', heads: ',.sp .panel:not(.tile)>.eyebrow:not([data-pl]),.sp .ptool>b:not([data-pl]),.sp .chart-side>.eyebrow:not([data-pl])', tab: r => r.id === 'spDrawer' ? 'game' : null,
      note(h) { const s = h.closest('.sec-h,.ptool'), a = s && s.querySelector(':scope > .aside,:scope > .note'); return a && !a.querySelector('button,select,input,a') && a.textContent.trim() ? a : null; },
      after(h) { return h.closest('.sec-h') || h.closest('.ptool') || h; },
      tiles: [['.sp .tile', '.eyebrow', '.val'], ['.sp .prob', '.k', '.v', 'end'], ['.sp .kv>div', '.k', '.v', 'end'], ['.sp .tk', 'span', 'b', 'end'], ['.sp .res', '.k', '.v', 'end'], ['.sp .range', '.rl', null, 'end'], ['.sp .fset>.lbl,.sp .fset>label.eyebrow,.sp .fset>span.eyebrow', null, null, 'end']]
    }
  };
})();
