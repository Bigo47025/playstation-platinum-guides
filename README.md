# Platinum Guide Generator

**PlayStation platinum trophy roadmaps for PS4 and PS5 games.** Each game gets a written player guide in our own words: an overview, a step-by-step roadmap, every missable with when and how to avoid it, tips for the tricky trophies and a common-mistakes box. A checklist remembers your progress, and a **Write your own guide** mode lets you make and export one for any game.

**Live site:** https://bigo47025.github.io/platinum-guide-generator/

![Overview of the Elden Ring roadmap](docs/overview.png)

> **Unofficial fan project.** Not affiliated with, endorsed by, or connected to Sony Interactive Entertainment or any game publisher. "PlayStation", "PS4", "PS5" and game names are trademarks of their owners and appear only to say which games the guides are about. The trophy tier icons are our own drawings. Nothing here is copied from Sony or from other trophy guide sites.

## What you get

- **Five seeded PlayStation games**, each with a platinum: **Elden Ring** (the deep showcase), God of War (2018), Marvel's Spider-Man, Ghost of Tsushima and Grand Theft Auto V.
- **A real written guide per game**: overview (difficulty, hours, playthroughs, online needs), "Before you start" warnings, a staged roadmap with a *When* line on every missable, a "Missables at a glance" box, tips for the tricky trophies, and a Common mistakes box.
- **Elden Ring in depth**: the three endings and how to get them all in one New Game+ cycle with a save backup, the nine legendary armaments, six ashen remains, seven sorceries and incantations, eight talismans, the 30 boss trophies by region, a missable-timing table and a New Game+ plan.
- **Write your own guide**: a form for any PS4/PS5 game, in the same format. Export as Markdown, print it, save it as JSON, or edit it later.
- **Trophy tiers** (Platinum, Gold, Silver, Bronze) with our own icons and colors.
- **Checklist with saved progress** (localStorage only, never sent anywhere), per-stage progress bars, a progress ring and "hours left".
- **Spoiler-safe notes**, hide-completed, titles-only, a print stylesheet, Copy Markdown and Save `.md`.

![The guide panels: warnings, navigation and missables at a glance](docs/guide.png)

| Trophy tips | Elden Ring deep dive |
|---|---|
| ![Trophy tips and common mistakes](docs/tips.png) | ![Legendary armaments](docs/deep.png) |

| Write your own guide | On a phone |
|---|---|
| ![Builder dialog](docs/builder.png) | ![Mobile layout](docs/mobile.png) |

![Progress ring and hours left after ticking a few tasks](docs/progress.png)

## Write your own guide

Open **+ Write your own guide** and fill in what you know; only one roadmap line is required. Roadmap lines look like this:

```
[stage:] title | note | hours | when  #missable #grind #spoiler #online
```

- Stages: `prep`, `story`, `missable`, `cleanup`, `grind`. With no stage, a line goes to Cleanup, or to Missables or Grind if it carries that tag. Anything in the Missables stage is flagged as missable.
- Warnings, one per line: start with `missable:` or `info:`.
- Trophy tips: `Trophy name | p/g/s/b | tip` (the tier letter is optional).
- Extra sections: `## Title`, an intro line, then `- heading | text` lines.
- **Fill an example** shows every field.

## Run it

It is a static site with no build step and no dependencies.

```bash
git clone https://github.com/Bigo47025/platinum-guide-generator.git
cd platinum-guide-generator
python3 -m http.server 8000   # then open http://localhost:8000
```

## Tests

```bash
node tests/roadmap.test.js          # 17 unit tests for the core logic and the guide data, no install needed
npm i puppeteer-core                # for the browser test, plus a local Chrome
node tests/browser.test.js http://localhost:8000/
```

The unit tests also check the guide data (every game has warnings, tips and mistakes; Elden Ring's list counts; the 30 boss names) and `buildGuide`. The browser test covers game switching, saved progress, spoiler-safe mode, the guide panels, nav links, writing, editing, exporting and deleting your own guide, the platinum state at 100%, reset, the print layout, and console errors.

## How it is organised

| File | What it does |
|---|---|
| `roadmap.js` | Core logic with no DOM: progress, text parsers, `buildGuide`, Markdown export. Also runs in Node. |
| `games.js` | The five seeded games: trophy counts and the staged roadmap. |
| `guides.js` | The written guide content: warnings, trophy tips, common mistakes, deep-dive sections. |
| `app.js` | The interface and localStorage. |
| `index.html`, `styles.css` | The page, tier icons and print stylesheet. |
| `tests/` | Unit and browser tests. |

## About the data and sources

Trophy lists and "can this be missed" facts were cross-checked against several public community resources, then written up in our own words (no text copied). Elden Ring: Fextralife's trophy list, Eldenpedia, PowerPyx, GameSpot, SteelSeries and Game8 guides. GTA V: PlayStationTrophies.org and PowerPyx. The other games: PSNProfiles, PowerPyx and PlayStationTrophies.org guides. Trophy rules can change with patches, and **difficulty and time are our own estimates**, so always confirm on your console's trophy list. Corrections welcome via an issue.

## License

MIT. See [LICENSE](LICENSE).
