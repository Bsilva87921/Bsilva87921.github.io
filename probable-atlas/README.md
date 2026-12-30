# Probable Atlas

The world in twelve subjects, by Bruno Silva. Every subject runs on live public data, explains each chart and number in plain words,
shows how good its forecasts have been, names its sources, and shares one design, one guide (**Mercator**) and one set of rules. Built on
the approach of the [Probable Sports Lab](../live-sports-lab/).

**Start here:** https://bsilva87921.github.io/probable-atlas/app/

| Subject | Page | What it covers | Main sources |
|---|---|---|---|
| Home | [app/](https://bsilva87921.github.io/probable-atlas/app/) | Questions people ask and where they are answered, today's insight from each subject, one country across all twelve on a 3D globe, the daily five, what you follow and saved, the news | `insights.json`, written at each deploy |
| Learn | [learn/](https://bsilva87921.github.io/probable-atlas/learn/) | 797 words explained, 442 short lessons from established teachers, 31 one-minute explainers, thirteen courses and quizzes | Definitions written for this site; lessons play in YouTube's player |
| Data hub | [hub/](https://bsilva87921.github.io/probable-atlas/hub/) | Every metric in the twelve subjects (about 880) with its chart, some thirty statistics, its links to the others, a tested forecast and a download; 201 countries side by side; a register of every model | Written from the modules' own data at each deploy |
| Economics | [/](https://bsilva87921.github.io/probable-atlas/) | 214 economies and 52 US series: growth, inflation, jobs, debt, recession odds, a GDP nowcast | World Bank, IMF, FRED |
| Finance | [finance/](https://bsilva87921.github.io/probable-atlas/finance/) | 61 markets and 34 rate series, regimes, volatility, correction risk, portfolio lab, and a page for any of about 18,700 stocks, funds, currencies, coins and futures, which every tool accepts | Yahoo Finance (partly through Defeat Beta's open dataset), FRED, Shiller, Kenneth French, Nasdaq Trader |
| Commodities | [commodities/](https://bsilva87921.github.io/probable-atlas/commodities/) | Energy, metals, farm goods, water and critical minerals | World Bank Pink Sheet, USGS, EIA, Energy Institute |
| Weather | [weather/](https://bsilva87921.github.io/probable-atlas/weather/) | Climate records, El Niño, storms, and a forecast for any place | NASA, NOAA, NSIDC, Copernicus, Open-Meteo, EM-DAT |
| Agriculture | [agriculture/](https://bsilva87921.github.io/probable-atlas/agriculture/) | Harvests, stocks, trade, yields and drought in the breadbaskets | USDA, FAO, US Drought Monitor, NASA POWER |
| Hunger | [hunger/](https://bsilva87921.github.io/probable-atlas/hunger/) | Food crises, undernourishment, child nutrition and food prices | IPC and Cadre Harmonise, FAO, UNICEF via World Bank |
| Wealth | [wealth/](https://bsilva87921.github.io/probable-atlas/wealth/) | Poverty, inequality and who holds what | World Bank PIP, Federal Reserve DFA, US Census, WID |
| Technology | [tech/](https://bsilva87921.github.io/probable-atlas/tech/) | AI models and compute, research, patents, internet use, clean tech | Epoch AI, arXiv, GitHub, WIPO, OECD, IRENA |
| Conflict | [conflict/](https://bsilva87921.github.io/probable-atlas/conflict/) | Wars, deaths, displacement, aid funding and risk | UCDP, UNHCR, OCHA FTS, VIEWS, SIPRI, GPR index |
| Politics | [politics/](https://bsilva87921.github.io/probable-atlas/politics/) | Democracy, elections, the US Congress and how districts are drawn | V-Dem, Voteview, OECD, Federal Register, national electoral calendars |
| Health | [health/](https://bsilva87921.github.io/probable-atlas/health/) | Outbreaks, causes of death, medicine and what saves lives | CDC, WHO, openFDA, ClinicalTrials.gov, World Bank |
| World Pulse | [pulse/](https://bsilva87921.github.io/probable-atlas/pulse/) | One reading of world risk from forty measures, and how shocks spread between subjects | All of the above, FRED, New York Fed |

Each subject has the same nine sections: Now, News, Explore, Forecasts, What if, What works, Learn, History, and How it works. The data
hub has nine of its own: Overview, Metrics, Charts, Statistics, Analytics, Advanced analytics, Predictive analytics, Countries, and Data.

## Made for a first-time reader
Nothing is left out of the Atlas to make it simple. The simple version sits on top, and the full version is one tap below it.

- **Every card says what it shows.** One plain sentence under the heading, then "How to read this", which opens how the chart works, why
  it matters, and the exact original description. A technical heading gets a simpler one, with the original kept in small type. Numbers,
  sliders, alerts and recommendations have a line of their own: "What cost $100 a year ago costs about $103 now."
- **Each subject in one minute.** A box at the top says what the subject is, why it matters, which words to know, and what people ask.
  A question goes straight to the card that answers it.
- **Tap any underlined word** for its meaning, today's figure and a short lesson. **Listen** reads an explanation aloud.
- **One calm voice that explains.** In each explainer film Eric takes one idea step by step: what every part of the drawing is, what it
  does, and why it matters. The words on the screen are his words and light up as he says them, and the drawing moves with them. His voice is
  made by computer, and the narrator's settings say so.
- **Every number explained, not just shown.** A film about a number says what it counts, shows today's figure as an everyday picture (4 of 100
  people, a price tag, a tank), puts it next to its own past, says how to read the line, how countries differ, what may come next and why it
  matters. The same words stand on the number's page, with today's figure in one plain sentence. They are in
  [`source/learn/tell.txt`](source/learn/tell.txt); a line never holds a figure that changes.
- **Effects that follow the drawing, and no music.** A line that draws itself carries a point of light, a number lands with a few sparks and a
  soft touch, and light sweeps by when the scene changes. The sounds stay far below the voice and can be switched off with one tap.
- **Pick a country anywhere.** Every tool with country data takes one, and Compare sets countries, stocks or metrics side by side.
- **Your language.** Eleven languages besides English are being added. A language appears in the settings by itself once nearly everything a
  reader meets has been translated and compared with the English (see *Languages*).
- **Where it comes from.** Every card has *Cite*, with its sources, the date and the reference in APA, MLA or Chicago style. Every subject has a
  list of recommended reads, checked against library records, and Learn has the full list of sources with their terms.
- **You always know where you are.** The header names the subject and the card on the screen, and opens one menu with every card,
  section and subject. Back returns to the place you left, scroll and all. Each section ends with the next one, and a nine-step tour
  shows the way round.
- **Your choice.** The menu switches between simple, everything open, and the original wording.

The sentences are plain text files in [`source/learn/plain`](source/learn/plain/), one for each subject. `build_plain.py` checks their
length, their signs, their glossary words and every question's link before they go into a page.

## What is on every page
- **An insights reel.** What stands out today, one card per insight. Tap to play full screen (tap or swipe to move, hold to pause),
  save, share as a picture, ask about it, or have it read aloud.
- **Mercator, the guide.** Answers from the page's data and models, explains the page or any chart, and turns to the other subjects when a question belongs there. With the
  proxy on, Claude answers with the page's data as tools; without it, a built-in analyst does ([`ai-proxy/`](ai-proxy/)). The name lives in
  one place: `GUIDE` in `source/src/kit-suite.js`. Any page opens with a question from a link: `?ask=Is%20a%20recession%20coming%3F`.
- **Reels and videos.** Short films drawn from today's numbers, clips from newsrooms and public bodies, and lessons, in one swipe feed.
- **Glass over original pictures.** Fifteen scenes modeled and rendered for this project in Blender
  ([`source/tools/pics`](source/tools/pics/)), wide for desktops and tall for phones, served as AVIF with a WebP fallback and a blurred
  placeholder. Light and dark themes with a switch on every page.
- **Three.js views** loaded on demand: a data globe, a market skyline and a yield-curve terrain ([`assets/probable-3d`](../assets/probable-3d/)).
- **News** from established newsrooms, universities and official bodies, with most stories readable whole in the page. Publishers
  are shown in full only where their licence or written policy allows it, with the credit they ask for; everyone else keeps to a
  headline, a summary and a link. Who is read and on what terms is in [`pipeline/news_sources.py`](pipeline/news_sources.py). **Search** (`/` or Ctrl K), **follows** and alerts,
  keyboard shortcuts (`?`), share cards, pull to refresh, and everything still when the device asks for less motion.
- **Works offline** after the first visit, and installs as an app. The App Store and Google Play projects are in [`apps/atlas`](../apps/atlas/).

## Every stock and asset
`pipeline/assets/fetch_assets.py` collects about 18,700 stocks, funds, currencies, coins and futures (`.github/workflows/asset-data.yml`, on
trading days) and keeps them on the branch `asset-data`: one small file for each, loaded when somebody opens it. US and Hong Kong prices and the
yearly figures of the companies come from the open dataset [yahoo-finance-data](https://huggingface.co/datasets/defeatbeta/yahoo-finance-data)
by Defeat Beta (ODC-BY 1.0), which collects them from Yahoo Finance; names of US listings come from Nasdaq Trader's symbol directory. The live
chart is TradingView's own widget in a frame. Yahoo's prices are for personal, noncommercial use: the site shows them for learning and never
offers them as a download. A paid version of the site would need a licensed price feed.

## Videos
`pipeline/videos.py` reads the feeds of newsrooms and public bodies and asks YouTube whether each clip may play on other sites; what may not is left
out, and every clip on the shelves is asked again once a day (`pipeline/yt_api.py`). With a free YouTube Data API key in the repository secret
`YOUTUBE_API_KEY` it also learns about age limits and countries. The player has a second way to play and passes over a clip that will not start.

## Languages
`source/src/kit-lang.js` swaps each sentence on the screen for its translation before the browser paints it. Numbers, dates, countries, cities and
names are taken out first, so one translation serves every day's figures. The nightly job (`.github/workflows/lang.yml`, `lang-sports.yml`) reads
every sentence the pages can show, translates new ones with an open model on GitHub's machines, compares each translation with the English using a
second model, and makes again what does not say the same. `pipeline/lang/ready.cjs` decides which languages are offered. Films and *Listen* get
their other-language voices (an open model, [`voice.yml`](../.github/workflows/voice.yml)) from checked text only.

## The data hub
`pipeline/modules/hub.cjs` runs every module's own page code in Node, finds each series and country table, gives it a plain name and a
topic, and keeps a metric once when several modules use it. It then works out, for every metric:

- **Topics:** 116 of them, each with its own list, charts and a short analysis: what rose, what stands at a record, which forecasts work.
- **Statistics:** averages, spread, shape, memory, trend with an error that allows for memory, seasonality, a test for return to normal,
  breaks in pace, records and unusual jumps.
- **Links:** every pair is compared by yearly change with the trend removed, at leads and lags. A pair is kept only if it clears a 5%
  false-discovery cut-off with the sample size adjusted for memory, and holds in both halves of the shared record. Near copies are listed
  apart. Principal components find the patterns that many metrics share.
- **Forecasts:** eight simple methods are replayed on up to 72 past dates. The older half of the tests picks the method, the newer half
  scores it against "no change", and the range is set from its own past misses. Where nothing beats "no change", the hub says so.
- **Countries:** ranks, spread, convergence, groups of alike countries (k-means) and regressions across countries.

The page runs the same code (`source/src/hub-core.js`) when a metric is opened, so lists and pages always agree. The files are `hub.json`
(the catalogue), `hub-x.json` (the grid of links), `hub-d-*.json` (the values) and `hub-s.json` (names and latest values, for the home page).

## How it is built
| Piece | Where |
|---|---|
| Pages | `python3 source/build_suite.py` writes the shared bundle (`kit/`), one small script per subject, the fifteen pages and `sw.js` |
| Shell, reel, engine, guide | `source/src/kit-suite.js`, `kit-reel.js`, `atlas-engine.js`, `atlas-guide.js`; look in `glass.css` |
| Modules | `source/src/mod-*.js`: each defines its finding, readings, insights, models with backtests, lab, evidence cards, history and answers |
| Plain words, start box, tour, navigation | `source/learn/plain/*.txt`, `learn/build_plain.py`, `src/kit-plain.js`, `kit-nav.js`, `plain.css` |
| Glossary, lessons, videos, Reels | `source/learn/terms`, `lessons.txt`, `metrics.txt`, `build_learn.py`; `src/kit-learn.js`, `kit-learnui.js`, `kit-video.js`, `kit-reels.js`, `kit-film.js`, `kit-metric.js` and `kit-say.js` (films about a number, from `source/learn/tell.txt`), `kit-fx.js` (light, motion and sounds), `kit-concepts.js`; `pipeline/videos.py` |
| Data hub | `source/src/hub-core.js`, `mod-hub*.js`, `hub.css`; the job is `pipeline/modules/hub.cjs` with `hub-find.js` and `hub-build.js` |
| Economics, Finance | `econ-*.js`, `views-*.js`, `app.js`; `fin-*.js` |
| Home | `source/src/home.html`, `home.js`, `home.css` |
| Shared kit | `source/src/kit-*.js`: statistics (OLS, probit, AUC, Brier, k-means, PCA), SVG charts, tables, chat, search, share cards |
| Data | `pipeline/`: `fetch_econ.py`, `fetch_markets.py`, `modules/*.py` (ten modules), `fetch_news.py`, `fetch_news_mods.py`; every failed source keeps its last good copy |
| Insights file | `pipeline/modules/insights.cjs` runs every module's own logic without a browser and writes `data/insights.json` at each deploy |
| Reads, sources, citations | `source/learn/reads.txt`, `sources.txt`, `wiki.txt`, `build_reads.py`; `src/kit-cite.js` |
| Narrator | `source/learn/talk.txt` (what is said in the films, line by line, and how far the drawing is by then), `pipeline/voice/` (`studio.json` lists Eric's recordings, `studio.cjs` cuts them), `src/kit-voice.js` |
| Schedule | `.github/workflows/atlas-data.yml`, `atlas-modules.yml`, `asset-data.yml`, `news.yml`, `lang.yml`, `voice.yml`; data sits on single-commit branches and `deploy-site.yml` publishes it |

No frameworks beyond three.js. Every model runs in the browser on published data. Educational: not investment, medical or policy advice.

## Check a change

The tools in `source/tools/check` need Python with `playwright` and Node.

```
source/tools/check/data.sh                  # newest published data, assembled the way the deploy does it
python3 source/build_suite.py               # rebuild kit/, the fifteen pages and sw.js
python3 source/tools/check/smoke.py ml      # every section of every page on a phone in light (dd = desktop dark): errors, sideways scroll, cards with no explanation
python3 source/tools/check/qa.py all        # asks Mercator every question the pages suggest and flags odd answers
python3 source/tools/check/qa.py wx "Is climate change real?"
```
