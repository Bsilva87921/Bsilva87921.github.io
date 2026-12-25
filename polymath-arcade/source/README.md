# Polymath Arcade: source

Plain HTML, CSS and JavaScript, no frameworks. `build.py` puts everything into one `index.html` and writes the installable app next to it.

```bash
PA_APP_DIR=.. python3 build.py            # builds into polymath-arcade/ (index.html, manifest, sw.js, README.md)
node test/run_logic.js                    # generators, puzzles, simulations, question banks
python3 -m http.server 8765 -d ../..      # serve the site, then in another terminal:
python3 test/smoke.py all 1,23,50 both    # plays every game to the end, winning and losing (needs Playwright)
python3 test/app_test.py                  # install files, offline play, routes, layout in three themes
```

| Path | What it is |
| --- | --- |
| `src/index.html`, `sw.js`, `APP_README.md` | Page shell, service worker template, the app README |
| `src/tokens.css`, `base.css`, `shell.css`, `play.css`, `games2.css`, `tour.css`, `app.css` | Design system (light, warm, dark), page styles, game styles |
| `src/core.js` | Utilities, saved state, players, sound, particles, icons |
| `src/catalog.js` | The 42 games, evidence notes and sources, badges, chapters and stages |
| `src/fx.js`, `depth.js`, `glass.js` | Springs and transitions, the depth-map shader, sheets and themes |
| `src/host.js` | The frame around every game: levels, scoring, results, the quiz engine |
| `src/learn.js`, `views.js`, `science.js`, `tour.js`, `brand.js`, `app.js`, `boot.js` | Smart Review and the daily workout, Today/Games/You, the science page, tour, About, install and routes, start-up |
| `src/games_*.js` | The first 21 games |
| `src/g_*.js` | The newer 21 games |
| `src/banks.js`, `words.js`, `atlas.js`, `pics.js`, `fonts.css` | Extra questions, the Word Hunt dictionary, the world map, picture placeholders, fonts (the last four are generated) |
| `tools/pics/` | Blender scenes for every picture (`scenes.py`, `more.py`, `hero.py` on `rig.py`) and `pack.py`, which turns renders into `pics/` |
| `tools/make_fonts.py`, `make_words.py`, `make_atlas.py`, `make_icons.py`, `make_store_shots.py` | Fonts, dictionary, map, icons and share card, install screenshots |
| `test/players.js`, `clock.js` | Automated players for all 42 games, and the clock they run on |

Add a game: an entry in `GAMES` (catalog.js), an `IMPL.<id> = { play(ctx) {…} }`, a still life in `tools/pics/more.py`, and a player in `test/players.js`.
Third-party material is listed in `LICENSES.md`.
