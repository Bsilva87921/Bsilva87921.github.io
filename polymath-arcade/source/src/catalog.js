/* =====================================================================
   The catalog: subjects, the 42 games, what the research says about each
   kind of practice, badges, ranks, and how the 50 levels are built
   ===================================================================== */
const DOMAINS = {
  brain: 'Brain', math: 'Math', physics: 'Physics', world: 'Real World', coding: 'Coding',
  science: 'Science', finance: 'Finance', econ: 'Economics', business: 'Business', english: 'English', mix: 'All subjects'
};
const DOMAIN_ORDER = ['brain', 'math', 'physics', 'world', 'coding', 'science', 'finance', 'econ', 'business', 'english'];
/* ev: the evidence note (EVIDENCE below). m: minutes for a round. star: a line for the level sheet. */
const GAMES = [
  { id: 'memory', name: 'Memory Matrix', domain: 'brain', m: 2, ev: 'wm', desc: 'Tiles light up for a moment. Tap the pattern back from memory as the grid grows.', how: ['Watch which tiles light up.', 'Tap the same tiles from memory.', 'A perfect round adds a tile. A wrong tap costs one of 3 lives.'], skills: 'Working memory, visual attention' },
  { id: 'echo', name: 'Echo', domain: 'brain', m: 2, ev: 'wm', desc: 'Is this the same spot as two steps ago? And the same letter? Hold both in mind.', how: ['A tile lights up with a letter in it, one after another.', 'Tap Place when the spot matches the one from N steps back, and Letter when the letter does.', 'Higher levels look further back and move faster.'], skills: 'Updating working memory, focus' },
  { id: 'orbs', name: 'Track the Orbs', domain: 'brain', m: 2, ev: 'attention', desc: 'A few orbs glow, then blend into a moving crowd. Keep your eye on every one.', how: ['Remember the orbs that glow at the start.', 'Follow them while they all move and look alike.', 'When they stop, tap the ones that glowed.'], skills: 'Divided attention, tracking' },
  { id: 'glance', name: 'Quick Glance', domain: 'brain', m: 3, ev: 'speed', desc: 'A flash of a second or less. What was in the middle, and where was the one at the edge?', how: ['Keep your eyes on the center.', 'Two things flash at once: one in the middle, one out at the edge.', 'Say what was in the middle, then tap where the other one was. The flash gets shorter as you improve.'], skills: 'Processing speed, wide attention' },
  { id: 'switch', name: 'Task Switch', domain: 'brain', m: 1, ev: 'attention', desc: 'The rule changes without warning. Odd or even? High or low? Switch and answer.', how: ['The label asks one of two things: is it odd or even, or is it above or below 5?', 'Answer with the left or right button (or ← and →).', 'The label keeps changing. Speed counts, but wrong answers cost you.'], skills: 'Flexible thinking, self-control' },
  { id: 'clash', name: 'Color Clash', domain: 'brain', m: 1, ev: 'attention', desc: 'Does the word match the color? Your brain reads faster than it thinks.', how: ['Compare a word’s meaning with an ink color, as the rule says.', 'Tap Yes or No, or press → and ←.', 'Streaks multiply your points.'], skills: 'Attention control, processing speed' },
  { id: 'rotate', name: 'Mental Rotation', domain: 'brain', m: 3, ev: 'spatial', desc: 'Turn a solid shape in your mind. Which of these is the same one?', how: ['Study the shape on top.', 'Find the same shape turned to a new angle. The others are mirror images or near misses.', 'After each answer the shape turns so you can see why. Drag it to turn it yourself.'], skills: 'Spatial reasoning, 3D thinking' },
  { id: 'pattern', name: 'Pattern Pro', domain: 'brain', m: 1, ev: 'reason', desc: 'Find the rule behind a number sequence and pick what comes next.', how: ['Study the sequence.', 'Pick the next number.', 'Wrong answers cost you, so think before you tap.'], skills: 'Logical reasoning, pattern recognition' },
  { id: 'matrix', name: 'Shape Matrix', domain: 'brain', m: 4, ev: 'reason', desc: 'Nine squares, one missing. Work out the rules that run across and down.', how: ['Look along each row and down each column.', 'Work out how shape, number, shade or angle changes.', 'Pick the tile that finishes the pattern.'], skills: 'Abstract reasoning' },
  { id: 'tower', name: 'Ring Tower', domain: 'brain', m: 4, ev: 'reason', desc: 'Move the rings to match the picture in as few moves as you can. Plan before you touch.', how: ['Tap a peg to lift its top ring, then tap the peg to put it on.', 'A bigger ring can never sit on a smaller one.', 'Match the goal. Fewer moves earn more stars.'], skills: 'Planning, thinking ahead' },

  { id: 'sprint', name: 'Math Sprint', domain: 'math', m: 1, ev: 'retrieval', desc: 'Mental math against the clock. Type the answer and it locks in on its own.', how: ['Solve the problem in your head.', 'Type it on the keypad or keyboard. A correct answer locks in instantly.', 'Build streaks for bigger multipliers.'], skills: 'Mental arithmetic, percentages, order of operations' },
  { id: 'target', name: 'Target Number', domain: 'math', m: 2, ev: 'reason', desc: 'Combine the numbers with + − × ÷ to hit the target exactly.', how: ['Tap a number, an operator, then another number to combine them.', 'Use every number once and finish on the target.', 'Stuck? Skip to see a solution.'], skills: 'Number sense, planning, flexible thinking' },
  { id: 'fraction', name: 'Fraction Line', domain: 'math', m: 2, ev: 'fraction', desc: 'Where does 5/8 live between 0 and 1? Drop fractions, decimals and percents on the line.', how: ['Read the number.', 'Slide the marker to where it belongs on the line.', 'The closer you land, the more you score. The true spot shows after each try.'], skills: 'Fractions, decimals, number sense' },
  { id: 'sudoku', name: 'Sudoku', domain: 'math', m: 6, ev: 'reason', desc: 'Pure logic, no guessing. From gentle 4 by 4 grids to full nine by nine puzzles.', how: ['Fill the grid so every row, column and box has each number once.', 'Tap a square, then a number. Use Notes to pencil in options.', 'Every puzzle has exactly one solution. Leave any time: your puzzle waits for you.'], skills: 'Deduction, patience, working memory' },

  { id: 'launch', name: 'Planet Launch', domain: 'physics', m: 3, ev: 'practice', desc: 'Set angle and speed to land shots on targets under real planetary gravity.', how: ['Pick a launch angle and speed.', 'Land on the target pad. Gravity changes on every world.', 'Hit 3 targets with 12 shots. Fewer shots earn more stars.'], skills: 'Projectile motion, gravity, estimation' },
  { id: 'formula', name: 'Formula Frenzy', domain: 'physics', m: 4, ev: 'retrieval', desc: 'Force, energy, circuits and motion. Real formulas, real units.', how: ['Read the problem and pick the right formula.', 'Work it out and choose the answer.', 'Each answer comes with the worked solution.'], skills: 'F = ma, energy, Ohm’s law, kinematics' },
  { id: 'laser', name: 'Laser Lab', domain: 'physics', m: 3, ev: 'spatial', desc: 'Turn the mirrors until the beam lands. Light always leaves at the angle it came in.', how: ['Tap a mirror to turn it.', 'Bounce the beam around the walls and into every target.', 'Fewer turns earn more stars.'], skills: 'Reflection, spatial planning' },
  { id: 'torque', name: 'Balance Beam', domain: 'physics', m: 3, ev: 'practice', desc: 'A small weight far out can lift a big one close in. Find the spot that balances.', how: ['Weight times distance gives the turning force on each side.', 'Tap the notch where your weight should hang.', 'Let go and watch the beam settle, or tip.'], skills: 'Levers, turning force, proportional reasoning' },

  { id: 'estimate', name: 'Estimation Station', domain: 'world', m: 3, ev: 'practice', desc: 'How far is the Moon? How much does $100 a month grow to? Guess close to score.', how: ['Slide or type your best guess.', 'Points depend on how close you get.', 'A near-perfect guess is a bullseye.'], skills: 'Estimation, orders of magnitude, number sense' },
  { id: 'shopper', name: 'Smart Shopper', domain: 'world', m: 4, ev: 'finance', desc: 'Unit prices, stacked discounts, tips, taxes and paychecks: everyday math.', how: ['Read the situation.', 'Pick the right number or the better deal.', 'Each answer shows the quick way to work it out.'], skills: 'Percentages, unit rates, money sense' },
  { id: 'globe', name: 'Globe Trotter', domain: 'world', m: 1, ev: 'retrieval', desc: 'Match countries and capitals, and dodge the famous traps.', how: ['Pick the capital, or the country.', 'Watch for traps like Sydney and Toronto.', 'Streaks multiply your points.'], skills: 'World geography' },
  { id: 'pin', name: 'Map Pin', domain: 'world', m: 3, ev: 'retrieval', desc: 'Drop a pin on cities and landmarks around the world. How close can you get?', how: ['Read the place.', 'Tap the map to drop your pin. Pinch or use + to zoom, and drag to move.', 'Press Lock it in. The closer you land, the more you score.'], skills: 'World geography, spatial memory' },
  { id: 'timeline', name: 'Timeline', domain: 'world', m: 3, ev: 'retrieval', desc: 'Printing press, Moon landing, first email. Put history in order.', how: ['Read the events.', 'Tap them from earliest to latest.', 'The dates appear once you check your order.'], skills: 'History, cause and effect' },

  { id: 'robot', name: 'Robot Coder', domain: 'coding', m: 3, ev: 'practice', desc: 'Program a robot with commands, functions and loops to collect every gem.', how: ['Tap commands to build the program.', 'Press Run and watch the robot follow your code exactly.', 'Shorter programs earn more stars. P1 is a function you can reuse, or call from itself.'], skills: 'Sequencing, functions, loops and recursion' },
  { id: 'tracer', name: 'Code Tracer', domain: 'coding', m: 4, ev: 'retrieval', desc: 'Read real Python and JavaScript and predict exactly what it prints.', how: ['Trace the code line by line in your head.', 'Pick the exact output.', 'Each answer comes with a walkthrough.'], skills: 'Code reading, loops, conditions, functions' },
  { id: 'bits', name: 'Bit Flip', domain: 'coding', m: 1, ev: 'practice', desc: 'Flip the switches to build a number in binary, the way a computer stores it.', how: ['Each switch is worth 1, 2, 4, 8 and so on.', 'Turn on the ones that add up to the target.', 'Later levels bring hexadecimal and AND, OR and XOR.'], skills: 'Binary, hexadecimal, logic' },
  { id: 'query', name: 'Query Quest', domain: 'coding', m: 4, ev: 'retrieval', desc: 'Read real SQL and tap the rows it returns. Filters, sorting, grouping and joins.', how: ['Read the query and the table.', 'Tap the rows it returns, or pick the result.', 'Each answer walks through the query.'], skills: 'SQL, data reasoning' },

  { id: 'elements', name: 'Element Match', domain: 'science', m: 1, ev: 'retrieval', desc: 'Element names and symbols at speed. Na for sodium? Learn why.', how: ['Match the element to its symbol, or the symbol to its name.', 'Streaks multiply your points.', 'Harder levels reach deeper into the table.'], skills: 'Chemistry basics, memory' },
  { id: 'science', name: 'Science Snap', domain: 'science', m: 3, ev: 'retrieval', desc: 'Biology, chemistry, Earth and space science in quick questions.', how: ['Read the question.', 'Pick the best answer.', 'Each answer explains the science.'], skills: 'Scientific literacy' },
  { id: 'reaction', name: 'Balance It', domain: 'science', m: 4, ev: 'practice', desc: 'Atoms never vanish. Balance chemical reactions until both sides match.', how: ['Tap + and − to change how many of each molecule there are.', 'Watch the atom count until every row matches.', 'Use the smallest whole numbers.'], skills: 'Chemistry, proportional reasoning' },

  { id: 'market', name: 'Market Mayhem', domain: 'finance', m: 4, ev: 'finance', desc: 'Invest $10,000 through years of headlines. Can you beat a simple 60/40 portfolio?', how: ['Read the year’s headline.', 'Split your money across stocks, bonds, cash and crypto.', 'Run the year and see what happened. Changing your mix costs a small fee.'], skills: 'Risk and return, diversification, inflation' },
  { id: 'money', name: 'Money Math', domain: 'finance', m: 4, ev: 'finance', desc: 'Compound interest, the Rule of 72, credit cards, budgets and paychecks.', how: ['Read the money situation.', 'Pick the answer.', 'Each answer shows the formula or rule behind it.'], skills: 'Personal finance, compounding, percentages' },
  { id: 'budget', name: 'Life Budget', domain: 'finance', m: 4, ev: 'finance', desc: 'One year, one paycheck, plenty of surprises. Clear the debt, build a cushion, enjoy your life.', how: ['Choose how you live: home, food, getting around and fun.', 'Each month, decide where the leftover money goes.', 'Handle what life throws at you. Finish with less debt, more savings and a good mood.'], skills: 'Budgeting, trade-offs, emergency funds' },

  { id: 'econ', name: 'Econ Shock', domain: 'econ', m: 4, ev: 'retrieval', desc: 'A frost hits the orange crop. What happens next? Predict the ripple effects.', how: ['Read the scenario.', 'Predict what happens to prices, jobs or markets.', 'Each answer explains the economics.'], skills: 'Supply and demand, incentives, macroeconomics' },
  { id: 'trust', name: 'The Trust Game', domain: 'econ', m: 4, ev: 'practice', desc: 'Share or keep? Play the classic game of trust against strangers with habits of their own.', how: ['Each round you both choose at the same time: share or keep.', 'Sharing pays off for both. Keeping pays more, once.', 'Work out how each stranger thinks, then play your best answer to it.'], skills: 'Game theory, reading people, long-term thinking' },

  { id: 'tycoon', name: 'Pop-Up Tycoon', domain: 'business', m: 4, ev: 'practice', desc: 'Run a lemonade stand for a week. Set prices, stock cups and read the weather.', how: ['Check the forecast and any events.', 'Set your price, how many cups to make, and your ad budget.', 'Open the stand. Leftover cups are wasted and selling out loses customers. You’re scored against par: what a perfect planner would earn with the same weather.'], skills: 'Pricing, inventory, profit and loss' },
  { id: 'breakeven', name: 'Break-Even', domain: 'business', m: 4, ev: 'retrieval', desc: 'Margins, markups, break-even points and runway. Think like a founder.', how: ['Read the business situation.', 'Pick the answer.', 'Each answer shows the business math.'], skills: 'Unit economics, margins, cash flow' },
  { id: 'charts', name: 'Chart Detective', domain: 'business', m: 4, ev: 'practice', desc: 'Read the chart, spot the trend, catch the one that’s trying to fool you.', how: ['Study the chart.', 'Answer the question, or say what’s misleading about it.', 'Each answer shows where to look.'], skills: 'Data literacy, percent change, critical reading' },

  { id: 'scramble', name: 'Word Scramble', domain: 'english', m: 2, ev: 'retrieval', desc: 'Unscramble the letters using the clue. Builds vocabulary and spelling.', how: ['Read the clue.', 'Tap letters (or type) to spell the word.', 'Hints cost points; skips break your streak.'], skills: 'Vocabulary, spelling' },
  { id: 'lexicon', name: 'Lexicon', domain: 'english', m: 3, ev: 'retrieval', desc: 'Vocabulary, grammar and spelling, with a quick explanation every time.', how: ['Read the question.', 'Pick the best answer.', 'Learn from each explanation.'], skills: 'Vocabulary, grammar, spelling' },
  { id: 'proof', name: 'Proofreader', domain: 'english', m: 3, ev: 'retrieval', desc: 'Their, there or they’re? Find the slips hiding in ordinary sentences.', how: ['Read each passage carefully.', 'Tap every word that’s wrong.', 'Press Done. Each slip comes with the rule behind it.'], skills: 'Grammar, attention to detail' },
  { id: 'hunt', name: 'Word Hunt', domain: 'english', m: 2, ev: 'attention', desc: 'Slide through touching letters to find as many words as you can.', how: ['Drag from letter to letter in any direction. Tapping works too.', 'Use each tile once per word, three letters or more.', 'Longer words score much more.'], skills: 'Vocabulary, visual search' }
];
const DAILY_META = { id: 'daily', name: 'Daily Challenge', domain: 'mix' };
const REVIEW_META = { id: 'review', name: 'Smart Review', domain: 'mix' };
const GAME_BY_ID = Object.fromEntries(GAMES.concat([DAILY_META, REVIEW_META]).map(g => [g.id, g]));
const IMPL = {};   // game id -> { play(ctx) }
const QGEN = {};   // one question from each subject, for the Daily Challenge

/* What the research shows about each kind of practice, and what it doesn't. n: how strong the evidence is, 1 to 3. */
const SRC = {
  coe: ['Coe et al., 2026, Alzheimer’s & Dementia: TRCI', 'https://www.nih.gov/news-events/news-releases/cognitive-speed-training-over-weeks-may-delay-diagnosis-dementia-over-decades'],
  simons: ['Simons et al., 2016, Psychological Science in the Public Interest', 'https://doi.org/10.1177/1529100616661983'],
  melby: ['Melby-Lervåg et al., 2016, Perspectives on Psychological Science', 'https://doi.org/10.1177/1745691616635612'],
  uttal: ['Uttal et al., 2013, Psychological Bulletin', 'https://doi.org/10.1037/a0028446'],
  dunlosky: ['Dunlosky et al., 2013, Psychological Science in the Public Interest', 'https://doi.org/10.1177/1529100612453266'],
  roediger: ['Roediger & Karpicke, 2006, Psychological Science', 'https://doi.org/10.1111/j.1467-9280.2006.01693.x'],
  cepeda: ['Cepeda et al., 2006, Psychological Bulletin', 'https://doi.org/10.1037/0033-2909.132.3.354'],
  rohrer: ['Rohrer et al., 2020, Journal of Educational Psychology', 'https://doi.org/10.1037/edu0000367'],
  siegler: ['Siegler et al., 2012, Psychological Science', 'https://doi.org/10.1177/0956797612440101'],
  kaiser: ['Kaiser et al., 2022, Journal of Financial Economics', 'https://doi.org/10.1016/j.jfineco.2021.09.022'],
  wilson: ['Wilson et al., 2019, Nature Communications', 'https://doi.org/10.1038/s41467-019-12552-4'],
  singh: ['Singh et al., 2025, British Journal of Sports Medicine', 'https://doi.org/10.1136/bjsports-2024-108589'],
  balban: ['Balban et al., 2023, Cell Reports Medicine', 'https://doi.org/10.1016/j.xcrm.2022.100895'],
  ftc: ['U.S. Federal Trade Commission, 2016', 'https://www.ftc.gov/news-events/news/press-releases/2016/01/lumosity-pay-2-million-settle-ftc-deceptive-advertising-charges-its-brain-training-program']
};
const EVIDENCE = {
  speed: { n: 3, h: 'The best-tested kind of brain training', t: 'In a trial of 2,802 adults aged 65 and over, people given speed training plus later booster sessions were diagnosed with dementia less often over the next 20 years: 40% against 49% with no training. Memory and reasoning training showed no such difference. The trial used its own supervised program, so this game borrows the idea and can’t promise the result.', s: 'coe' },
  wm: { n: 1, h: 'You get better at this kind of remembering', t: 'A review of 87 papers found that memory training improves memory tasks like this one. It found no convincing carry-over to intelligence, reading or math.', s: 'melby' },
  attention: { n: 1, h: 'You get better at this kind of focus', t: 'The largest review of brain training found plenty of evidence that people improve at the tasks they practice, and little that it spreads to everyday life. Play it because it’s a good challenge.', s: 'simons' },
  reason: { n: 1, h: 'You get better at puzzles like this', t: 'Practice sharpens the strategies you use here. No study has shown that puzzles like this raise general intelligence.', s: 'simons' },
  spatial: { n: 3, h: 'Spatial skill can be trained', t: 'Across 217 studies, practice improved spatial skills by about half a standard deviation. The gains lasted, and carried over to spatial tasks people hadn’t practiced.', s: 'uttal' },
  retrieval: { n: 3, h: 'Testing yourself makes knowledge stick', t: 'Pulling an answer from memory helps you keep it far better than reading it again. Practice testing is one of only two study methods rated highly useful in a review of ten.', s: 'dunlosky' },
  practice: { n: 2, h: 'Practice with instant feedback', t: 'You try, see what happened and adjust. Practice with feedback reliably builds the exact skill you practice, so what you gain here is skill in this topic.', s: 'simons' },
  fraction: { n: 2, h: 'Fractions matter more than they look', t: 'In U.S. and U.K. data, how well 10-year-olds knew fractions and division predicted their high school math, even after allowing for IQ and family income. That is a link, not proof that a game causes it.', s: 'siegler' },
  finance: { n: 3, h: 'Financial education works', t: 'Across 76 randomized experiments with more than 160,000 people, financial education improved what people knew about money and how they handled it, on average.', s: 'kaiser' }
};
const EV_LABEL = ['', 'Limited evidence', 'Reasonable evidence', 'Strong evidence'];

const BADGES = [
  ['first', '1', 'First steps', 'Finish your first round'],
  ['stars3', '★★★', 'Superstar', 'Earn 3 stars in any game'],
  ['combo10', '×10', 'On a roll', 'Answer 10 in a row correctly'],
  ['perfect', '100', 'Flawless', 'Get every question right in a round of 10 or more'],
  ['explorer', '5', 'Explorer', 'Play 5 different games'],
  ['voyager', '20', 'Voyager', 'Play 20 different games'],
  ['polymath', 'All', 'True polymath', 'Play every game at least once'],
  ['streak3', '3d', 'Habit builder', 'Play 3 days in a row'],
  ['streak7', '7d', 'One full week', 'Play 7 days in a row'],
  ['streak30', '30d', 'A month strong', 'Play 30 days in a row'],
  ['daily', 'D', 'Daily grinder', 'Complete a Daily Challenge'],
  ['workout', 'W', 'Full workout', 'Finish a daily workout'],
  ['lvl5', 'L5', 'Rising star', 'Reach player level 5'],
  ['lvl10', 'L10', 'Elite mind', 'Reach player level 10'],
  ['tier2', 'II', 'Second wind', 'Clear 10 levels in one game'],
  ['tier5', 'V', 'Halfway up', 'Clear 25 levels in one game'],
  ['tier10', 'X', 'Summit', 'Clear all 50 levels in one game'],
  ['hundred', 'C', 'Century', 'Clear 100 levels in all'],
  ['recall', '30', 'Long memory', 'Carry a missed question through its 30-day review'],
  ['memory', '10', 'Photographic', 'Recall a 10-tile pattern in Memory Matrix'],
  ['make24', '24', 'Number wizard', 'Solve 5 puzzles in one Target Number round'],
  ['bullseye', '◎', 'Sharpshooter', 'Hit a Planet Launch target on the first shot'],
  ['estimator', '≈', 'Human calculator', 'Score 3 bullseyes in one Estimation round'],
  ['robot', 'R', 'Robot whisperer', 'Clear 10 Robot Coder levels'],
  ['investor', '60', 'Patient investor', 'Beat the 60/40 portfolio in Market Mayhem'],
  ['tycoon', '$', 'Lemonade mogul', 'Reach 82% of par profit in Pop-Up Tycoon'],
  ['flash', '⅛', 'Eagle eye', 'Catch a flash of an eighth of a second in Quick Glance'],
  ['nine', '9×9', 'Grid master', 'Solve a full nine by nine Sudoku with no mistakes'],
  ['trust', '⇄', 'Good judge', 'Read every stranger correctly in The Trust Game']
];

/* ---------- Player levels and ranks ---------- */
function levelInfo(xp) { let lvl = 1, base = 0, need = 120; while (xp >= base + need) { base += need; lvl++; need = 120 + (lvl - 1) * 60; } return { lvl, into: xp - base, need, frac: (xp - base) / need }; }
const RANKS = ['Rookie', 'Apprentice', 'Thinker', 'Scholar', 'Strategist', 'Analyst', 'Expert', 'Mastermind', 'Genius', 'Polymath'];
const rankName = lvl => RANKS[Math.min(RANKS.length - 1, Math.floor((lvl - 1) / 3))];
const domainLevel = xp => 1 + Math.floor((xp || 0) / 150);

/* ---------- The journey: 50 levels in every game ----------
   Ten chapters of five stages. The chapter sets how hard the material is; the stage changes how you play it.
   Each level is dealt from its own fixed seed, so level 12 is the same level 12 for everyone. */
const CHAPTERS = ['Foundations', 'Footing', 'Momentum', 'Craft', 'Depth', 'Precision', 'Command', 'Insight', 'Mastery', 'Polymath'];
const STAGES = [
  { name: 'Warm-up', note: 'A little extra time to find your feet', kT: 1.2, kG: 0.8, dq: -2 },
  { name: 'Steady', note: 'The standard round', kT: 1, kG: 0.9, dq: 0 },
  { name: 'Sharp', note: 'Accuracy first: three misses and it’s over', kT: 1.15, kG: 0.9, dq: 0, lives: 3 },
  { name: 'Swift', note: 'Less time on the clock', kT: 0.75, kG: 0.75, dq: 0 },
  { name: 'Summit', note: 'Longer and a step harder', kT: 1.2, kG: 1.15, dq: 2, up: 1 }
];
/* what each stage changes, for games where the usual rule doesn't fit */
const STAGE_NOTES = {
  memory: ['Smaller patterns to start', , , 'The pattern shows for less time', 'Bigger patterns'], echo: ['A shorter, slower run', , 'Six slips and it’s over', 'Quicker steps'], orbs: ['A shorter round', , , 'Faster orbs'], glance: ['A shorter round', , 'Distractors on every flash', 'Starts with a shorter flash'],
  tower: ['Four puzzles to start', , 'One spare move per puzzle, and no undo', 'Beat the clock', 'Six puzzles, a step harder'], target: [, , 'Three skips and it’s over'], fraction: ['Eight numbers to start', , 'Three far misses and it’s over', 'Beat the clock', 'Twelve numbers, a step harder'], sudoku: ['A few extra numbers filled in', 'The standard grid', 'Three mistakes and it’s over', 'Beat the target time for three stars', 'Fewer numbers filled in'],
  launch: ['Two extra shots', 'Twelve shots', 'Only eight shots', 'Ten shots and a tighter par', 'A step harder'], laser: ['Four puzzles to start', , 'Only two spare turns per puzzle', 'Beat the clock', 'Six puzzles on a bigger board'], torque: ['Six beams to start', , , 'Beat the clock', 'Ten beams, a step harder'],
  estimate: ['Seven questions to start', , 'Closer guesses needed for every point', 'Beat the clock', 'Nine questions, a step harder'], pin: ['Eight places to start', , 'Coastlines only: the borders are hidden', 'Beat the clock', 'Twelve places, a step harder'], timeline: ['Five rounds to start', , 'Three wrong orders and it’s over', 'Beat the clock', 'Seven rounds, a step harder'],
  robot: ['A hand-made puzzle to learn from', 'A fresh puzzle', 'Three runs to get it right', 'Beat the clock', 'A longer route'], bits: [, , 'Three wasted flips and it’s over'], reaction: ['Four reactions to start', , 'No atom counter, and only two wrong checks allowed', 'Beat the clock', 'Six reactions, a step harder'],
  market: ['A short run of six years', 'Eight years of headlines', 'Ten years, with longer to go wrong', 'Seven years, and high goals', 'Twelve years, start to finish'], budget: ['Six months to start', 'Ten months', 'Ten months on a tighter paycheck', 'Seven months to turn it around', 'A full year, with more surprises'], trust: ['Take your time', 'The standard table', 'Only five rounds to read each stranger', 'Beat the clock', 'Now and then a hand slips, theirs or yours'],
  tycoon: ['Five days to start', 'A full week', 'A full week, and the forecast is often wrong', 'Six days, and high goals', 'Nine days, a step harder'], scramble: [, , 'Three skips and it’s over'], hunt: [, , 'Four letters or more']
};
const stageNote = (id, si) => (STAGE_NOTES[id] && STAGE_NOTES[id][si]) || STAGES[si].note;
const LEVELS = 50, TOTAL_LEVELS = LEVELS * GAMES.length;
const Journey = {
  str: id => S.levels[id] || '',
  stars: (id, n) => +((S.levels[id] || '')[n - 1] || 0),
  done: id => { let k = 0; for (const c of S.levels[id] || '') if (c > '0') k++; return k; },
  /* the first level not yet passed, or further along if quick play shows you're past the basics */
  next(id) { const s = S.levels[id] || ''; let k = 1; while (k <= LEVELS && s[k - 1] > '0') k++; const head = Math.max(k, ((S.games[id] || {}).diff || 1) * 5 - 4); if (head > k && !(s[head - 1] > '0')) return Math.min(LEVELS, head); return Math.min(LEVELS, k); },
  open(id) { const s = S.levels[id] || ''; let last = 0; for (let i = 0; i < s.length; i++) if (s[i] > '0') last = i + 1; return Math.min(LEVELS, Math.max(last + 1, ((S.games[id] || {}).diff || 1) * 5 - 4)); },
  set(id, n, stars) { const a = (S.levels[id] || '').padEnd(n, '0').split(''); a[n - 1] = String(Math.max(+a[n - 1] || 0, stars)); S.levels[id] = a.join(''); },
  total: () => Object.keys(S.levels).reduce((t, id) => t + Journey.done(id), 0),
  info(n) { const chap = Math.floor((n - 1) / 5), st = STAGES[(n - 1) % 5]; return { n, chap, tier: chap + 1, chapter: CHAPTERS[chap], stage: st, si: (n - 1) % 5, diff: clamp(chap + 1 + (st.up || 0), 1, 10) }; }
};
