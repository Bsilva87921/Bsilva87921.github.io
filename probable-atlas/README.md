# Probable Atlas

The world in twelve modules, by Bruno Silva. Every module runs on live public data, shows how good its forecasts have been, names its
sources, and shares one design, one guide (**Mercator**) and one set of rules. Built on the approach of the
[Probable Sports Lab](../live-sports-lab/).

**Start here:** https://bsilva87921.github.io/probable-atlas/app/

| Module | Page | What it covers | Main sources |
|---|---|---|---|
| Home | [app/](https://bsilva87921.github.io/probable-atlas/app/) | Today's insight from each module, the module wall, one country across all twelve modules on a 3D globe, the daily five, what you follow and saved, the news | `insights.json`, written at each deploy |
| Economics | [/](https://bsilva87921.github.io/probable-atlas/) | 214 economies and 52 US series: growth, inflation, jobs, debt, recession odds, a GDP nowcast | World Bank, IMF, FRED |
| Finance | [finance/](https://bsilva87921.github.io/probable-atlas/finance/) | 61 markets and 34 rate series, regimes, volatility, correction risk, portfolio lab | Yahoo Finance, FRED, Shiller, Kenneth French |
| Commodities | [commodities/](https://bsilva87921.github.io/probable-atlas/commodities/) | Energy, metals, farm goods, water and critical minerals | World Bank Pink Sheet, USGS, EIA, Energy Institute |
| Weather | [weather/](https://bsilva87921.github.io/probable-atlas/weather/) | Climate records, El Niño, storms, and a forecast for any place | NASA, NOAA, NSIDC, Copernicus, Open-Meteo, EM-DAT |
| Agriculture | [agriculture/](https://bsilva87921.github.io/probable-atlas/agriculture/) | Harvests, stocks, trade, yields and drought in the breadbaskets | USDA, FAO, US Drought Monitor, NASA POWER |
| Hunger | [hunger/](https://bsilva87921.github.io/probable-atlas/hunger/) | Food crises, undernourishment, child nutrition and food prices | IPC and Cadre Harmonise, FAO, UNICEF via World Bank |
| Wealth | [wealth/](https://bsilva87921.github.io/probable-atlas/wealth/) | Poverty, inequality and who holds what | World Bank PIP, Federal Reserve DFA, US Census, WID |
| Technology | [tech/](https://bsilva87921.github.io/probable-atlas/tech/) | AI models and compute, research, patents, internet use, clean tech | Epoch AI, arXiv, GitHub, WIPO, OECD, IRENA |
| Conflict | [conflict/](https://bsilva87921.github.io/probable-atlas/conflict/) | Wars, deaths, displacement, aid funding and risk | UCDP, UNHCR, OCHA FTS, VIEWS, SIPRI, GPR index |
| Politics | [politics/](https://bsilva87921.github.io/probable-atlas/politics/) | Democracy, elections, the US Congress and how districts are drawn | V-Dem, Voteview, OECD, Federal Register, national electoral calendars |
| Health | [health/](https://bsilva87921.github.io/probable-atlas/health/) | Outbreaks, causes of death, medicine and what saves lives | CDC, WHO, openFDA, ClinicalTrials.gov, World Bank |
| World Pulse | [pulse/](https://bsilva87921.github.io/probable-atlas/pulse/) | One reading of world risk from forty measures, and how shocks spread between modules | All of the above, FRED, New York Fed |

Each module has the same eight tabs: Now, News, Explore, Models, What-if lab, What works, History, and How it works.

## What is on every page
- **An insights reel.** What stands out today, one card per insight. Tap to play full screen (tap or swipe to move, hold to pause),
  save, share as a picture, ask about it, or have it read aloud.
- **Mercator, the guide.** Answers from the page's data and models, and from the other modules when a question belongs there. With the
  proxy on, Claude answers with the page's data as tools; without it, a built-in analyst does ([`ai-proxy/`](ai-proxy/)). The name lives in
  one place: `GUIDE` in `source/src/kit-suite.js`. Any page opens with a question from a link: `?ask=Is%20a%20recession%20coming%3F`.
- **Glass over original pictures.** Fourteen scenes modeled and rendered for this project in Blender
  ([`source/tools/pics`](source/tools/pics/)), wide for desktops and tall for phones, served as AVIF with a WebP fallback and a blurred
  placeholder. Light and dark themes with a switch on every page.
- **Three.js views** loaded on demand: a data globe, a market skyline and a yield-curve terrain ([`assets/probable-3d`](../assets/probable-3d/)).
- **News** from established newsrooms, universities and official bodies, with most stories readable whole in the page. Publishers
  are shown in full only where their licence or written policy allows it, with the credit they ask for; everyone else keeps to a
  headline, a summary and a link. Who is read and on what terms is in [`pipeline/news_sources.py`](pipeline/news_sources.py). **Search** (`/` or Ctrl K), **follows** and alerts,
  keyboard shortcuts (`?`), share cards, pull to refresh, and everything still when the device asks for less motion.
- **Works offline** after the first visit, and installs as an app. The App Store and Google Play projects are in [`apps/atlas`](../apps/atlas/).

## How it is built
| Piece | Where |
|---|---|
| Pages | `python3 source/build_suite.py` writes the shared bundle (`kit/`), one small script per module, the thirteen pages and `sw.js` |
| Shell, reel, engine, guide | `source/src/kit-suite.js`, `kit-reel.js`, `atlas-engine.js`, `atlas-guide.js`; look in `glass.css` |
| Modules | `source/src/mod-*.js`: each defines its finding, readings, insights, models with backtests, lab, evidence cards, history and answers |
| Economics, Finance | `econ-*.js`, `views-*.js`, `app.js`; `fin-*.js` |
| Home | `source/src/home.html`, `home.js`, `home.css` |
| Shared kit | `source/src/kit-*.js`: statistics (OLS, probit, AUC, Brier, k-means, PCA), SVG charts, tables, chat, search, share cards |
| Data | `pipeline/`: `fetch_econ.py`, `fetch_markets.py`, `modules/*.py` (ten modules), `fetch_news.py`, `fetch_news_mods.py`; every failed source keeps its last good copy |
| Insights file | `pipeline/modules/insights.cjs` runs every module's own logic without a browser and writes `data/insights.json` at each deploy |
| Schedule | `.github/workflows/atlas-data.yml`, `atlas-modules.yml`, `news.yml`; data sits on single-commit branches and `deploy-site.yml` publishes it |

No frameworks beyond three.js. Every model runs in the browser on published data. Educational: not investment, medical or policy advice.

## Check a change

The tools in `source/tools/check` need Python with `playwright` and Node.

```
source/tools/check/data.sh                  # newest published data, assembled the way the deploy does it
python3 source/build_suite.py               # rebuild kit/, the thirteen pages and sw.js
python3 source/tools/check/smoke.py ml      # every tab of every page on a phone in light (dd = desktop dark)
python3 source/tools/check/qa.py all        # asks Mercator every question the pages suggest and flags odd answers
python3 source/tools/check/qa.py wx "Is climate change real?"
```
