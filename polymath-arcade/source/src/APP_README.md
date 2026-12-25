# Probable: Polymath Arcade

A Probable app by **Bruno Silva**: 42 games with 50 levels each across 10 subjects (brain training, math, physics, the real world, coding, science, finance, economics, business and English).

**Live:** https://bsilva87921.github.io/polymath-arcade/ · light, warm and dark themes · installs as an app · works offline

## What's inside
- **42 games.** Among them: Sudoku with a generator that only deals puzzles plain logic can finish, Laser Lab, Mental Rotation with solid 3D shapes, Map Pin on a zoomable world map, Query Quest with real SQL, Life Budget, The Trust Game (seven personalities), Balance It (50 chemical reactions), Word Hunt and Robot Coder.
- **2,100 levels.** Ten chapters of five stages in every game. The chapter sets how hard the material is, and the stage changes how you play: Warm-up, Steady, Sharp, Swift, Summit. Quick play adapts to the player instead.
- **A plan for each day.** The Daily Challenge (one question from every subject, the same for everyone), a four-game workout chosen from what you need most, and Smart Review, which brings missed questions back after 1, 3, 7, 14 and 30 days.
- **Honest science.** Each game says what research shows about its kind of practice and what it doesn't, with a link to the study.
- **Players.** Several people can share one device, each with their own levels, streak and review pile.
- **One calm look.** Navy, stone, bone and a little brass. Green and brick red mean right and wrong and nothing else.

## How it's made
- **No frameworks.** One HTML page with its styles and scripts inside, plus the pictures.
- **Pictures.** 44 original still lifes, modeled and rendered in Blender from Python scripts, each shot twice (daylight and dark) with a depth map. A small WebGL shader uses the depth to move you around them.
- **Motion.** Sheets run on a spring simulation, so a flick carries its speed. Everything respects "reduce motion" and "reduce transparency".
- **Sound.** Synthesized as you play.

## Install
- **iPhone or iPad (Safari):** tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the **You** tab and tap **Install**, or use the browser menu.
- **Desktop (Chrome or Edge):** click the install icon in the address bar.

## Files
| File | What it is |
| --- | --- |
| `index.html` | The app: games, styles, fonts and code |
| `pics/` | The pictures, small and large, day and night, with their depth maps |
| `manifest.webmanifest`, `sw.js` | Install details, offline play and updates |
| `icons/`, `og-image.jpg`, `screenshots/` | App icons, the link-preview card and install-dialog images |
| `source/` | Source code, build script, picture tools and tests |

## Build and test
```bash
cd source
PA_APP_DIR=.. python3 build.py            # writes index.html, manifest, sw.js and this README
node test/run_logic.js                    # generators, puzzles, simulations and question banks
python3 -m http.server 8765 -d ../..      # then, in another terminal:
python3 test/smoke.py all 1,23,50 both    # plays every game to the end, winning and losing
```
Third-party material (typefaces, coastlines, word list) is listed in `source/LICENSES.md`.
