# Platinum Guide Generator

**PlayStation platinum trophy roadmaps for PS4 and PS5 games.** Pick a game, or paste your own trophy list, and get a staged plan with missable warnings, a checklist that remembers your progress, and an hours estimate that updates as you tick things off.

**Live site:** https://bigo47025.github.io/platinum-guide-generator/

![Overview of the Elden Ring roadmap](docs/overview.png)

> **Unofficial fan project.** Not affiliated with, endorsed by, or connected to Sony Interactive Entertainment or any game publisher. "PlayStation", "PS4", "PS5" and game names are trademarks of their owners and appear only to say which games the guides are about. The trophy tier icons are our own drawings. Nothing here is copied from Sony or from other trophy guide sites.

## What you get

- **Five seeded PlayStation games**, each with a platinum: **Elden Ring** (the showcase), God of War (2018), Marvel's Spider-Man, Ghost of Tsushima and Grand Theft Auto V.
- **Trophy counts by tier**: Platinum, Gold, Silver and Bronze, with tier colors and icons.
- **Five stages** per roadmap: Prep, Story run, Missables, Cleanup and Grind.
- **Missable flags** on anything that can lock a trophy, plus `GRIND`, `SPOILER` and `ONLINE` chips.
- **Checklist with saved progress** (in your browser's localStorage, never sent anywhere), per-stage progress bars, a progress ring and "hours left".
- **Estimated difficulty (1 to 10) and hours.** These are our own rough estimates.
- **Spoiler-safe notes**: notes on spoiler-tagged tasks stay blurred until you click them.
- **Build your own**: paste a trophy list and it is sorted into stages for you.
- **Print it, copy it, keep it**: a print stylesheet, Copy Markdown, Save `.md`, and Export/Import `.json`.

| Missables, with spoilers blurred | Build your own |
|---|---|
| ![Missables stage](docs/missables.png) | ![Builder dialog](docs/builder.png) |

![Progress ring and hours left after ticking a few tasks](docs/progress.png)

## Build your own roadmap

One task per line:

```
stage: Task title | note | hours  #missable #grind #spoiler #online
```

- Stages: `prep`, `story`, `missable`, `cleanup`, `grind`. With no stage, a line goes to Cleanup, or to Missables or Grind if it carries that tag.
- Notes and hours are optional. Hours default to 1 (2 for grind).
- Example:

```
prep: Check which difficulty the trophies need | Some games lock trophies to one setting | 0.2
story: Finish the campaign | Take your time | 12
Don't skip the secret ending #missable | It only appears once per save | 1
Win 25 ranked matches #grind #online | About an hour a night | 10
```

## Run it

It is a static site with no build step and no dependencies.

```bash
git clone https://github.com/Bigo47025/platinum-guide-generator.git
cd platinum-guide-generator
python3 -m http.server 8000   # then open http://localhost:8000
```

## Tests

```bash
node tests/roadmap.test.js          # 11 unit tests for the core logic, no install needed
npm i puppeteer-core                # for the browser test, plus a local Chrome
node tests/browser.test.js http://localhost:8000/
```

The browser test covers game switching, saved progress across reloads, spoiler-safe mode, hide-completed, the Markdown export, the custom builder (create, persist, delete), the platinum state at 100%, reset, the print layout and PDF, and checks that there are no console errors.

## How it is organised

| File | What it does |
|---|---|
| `roadmap.js` | Core logic with no DOM: progress, difficulty labels, text parsing, Markdown export. Also runs in Node. |
| `games.js` | The five seeded games. Every word is original. |
| `app.js` | The interface and localStorage. |
| `index.html`, `styles.css` | The page, tier icons and print stylesheet. |
| `tests/` | Unit and browser tests. |

## About the data

Trophy counts and "can this be missed" facts were cross-checked against community trophy lists and guides, then written up in our own words. Trophy rules can change with patches, and difficulty and time are estimates, so **always confirm on your own console's trophy list**. Corrections welcome via an issue.

## License

MIT. See [LICENSE](LICENSE).
