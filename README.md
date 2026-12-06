<div align="center">

<a href="https://bigo47025.github.io/playstation-platinum-guides/"><img src="docs/hero.png" alt="PlayStation Platinum Guides screenshot" width="100%"></a>

# PlayStation Platinum Guides

**Written platinum trophy roadmaps with missable warnings, a saved checklist and a write-your-own-guide mode.**

<a href="https://bigo47025.github.io/playstation-platinum-guides/"><img alt="Live demo" src="https://img.shields.io/badge/Live_demo-open-3b82f6?style=for-the-badge&logo=githubpages&logoColor=white"></a>
<img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black">
<img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
<img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white">
<a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/License-MIT-3fb950?style=for-the-badge"></a>

### [Open the live site →](https://bigo47025.github.io/playstation-platinum-guides/)

</div>

**PlayStation platinum trophy roadmaps for PS4 and PS5 games.** Each game gets a written player guide in our own words: an overview, a step-by-step roadmap, every missable with when and how to avoid it, tips for the tricky trophies and a common-mistakes box. A checklist remembers your progress, and a **Write your own guide** mode lets you make and export one for any game.

> **Unofficial fan project.** Not affiliated with, endorsed by, or connected to Sony Interactive Entertainment or any game publisher. "PlayStation", "PS4", "PS5" and game names are trademarks of their owners and appear only to say which games the guides are about. The trophy tier icons are our own drawings. Nothing here is copied from Sony or from other trophy guide sites.

## Features

- **Five seeded PlayStation games**, each with a platinum: **Elden Ring** (the deep showcase), God of War (2018), Marvel's Spider-Man, Ghost of Tsushima and Grand Theft Auto V.
- **A real written guide per game**: overview (difficulty, hours, playthroughs, online needs), "Before you start" warnings, a staged roadmap with a *When* line on every missable, a "Missables at a glance" box, tips for the tricky trophies, and a Common mistakes box.
- **Elden Ring in depth**: the three endings and how to get them all in one New Game+ cycle with a save backup, the nine legendary armaments, six ashen remains, seven sorceries and incantations, eight talismans, the 30 boss trophies by region, a missable-timing table and a New Game+ plan.
- **Write your own guide**: a form for any PS4/PS5 game, in the same format. Export as Markdown, print it, save it as JSON, or edit it later.
- **Trophy tiers** (Platinum, Gold, Silver, Bronze) with our own icons and colors.
- **Checklist with saved progress** (localStorage only, never sent anywhere), per-stage progress bars, a progress ring and "hours left".
- **Spoiler-safe notes**, hide-completed, titles-only, a print stylesheet, Copy Markdown and Save `.md`.

![The guide panels: warnings, navigation and missables at a glance](docs/screenshots/guide.png)

| Trophy tips | Elden Ring deep dive |
|---|---|
| ![Trophy tips and common mistakes](docs/screenshots/tips.png) | ![Legendary armaments](docs/screenshots/deep.png) |

| Write your own guide | On a phone |
|---|---|
| ![Builder dialog](docs/screenshots/builder.png) | ![Mobile layout](docs/screenshots/mobile.png) |

![Progress ring and hours left after ticking a few tasks](docs/screenshots/progress.png)

## How it works

### Write your own guide

Open **+ Write your own guide** and fill in what you know; only one roadmap line is required. Roadmap lines look like this:

```
[stage:] title | note | hours | when  #missable #grind #spoiler #online
```

- Stages: `prep`, `story`, `missable`, `cleanup`, `grind`. With no stage, a line goes to Cleanup, or to Missables or Grind if it carries that tag. Anything in the Missables stage is flagged as missable.
- Warnings, one per line: start with `missable:` or `info:`.
- Trophy tips: `Trophy name | p/g/s/b | tip` (the tier letter is optional).
- Extra sections: `## Title`, an intro line, then `- heading | text` lines.
- **Fill an example** shows every field.

## Tech

- JavaScript
- HTML
- CSS
- No build step, no framework, no server: static files on GitHub Pages

## Run locally

```sh
git clone https://github.com/Bigo47025/playstation-platinum-guides.git
cd playstation-platinum-guides
```

### Run it

It is a static site with no build step and no dependencies.

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

### Tests

```bash
node tests/roadmap.test.js          # 17 unit tests for the core logic and the guide data, no install needed
npm i puppeteer-core                # for the browser test, plus a local Chrome
node tests/browser.test.js http://localhost:8000/
```

The unit tests also check the guide data (every game has warnings, tips and mistakes; Elden Ring's list counts; the 30 boss names) and `buildGuide`. The browser test covers game switching, saved progress, spoiler-safe mode, the guide panels, nav links, writing, editing, exporting and deleting your own guide, the platinum state at 100%, reset, the print layout, and console errors.

## Project structure

```text
playstation-platinum-guides/
├── assets/
│   ├── css/  # styles
│   │   └── styles.css  # The page, tier icons and print stylesheet.
│   ├── img/  # icons and images
│   │   └── icon.svg
│   └── js/  # app code
│       ├── app.js  # The interface and localStorage.
│       ├── games.js  # The five seeded games: trophy counts and the staged roadmap.
│       ├── guides.js  # The written guide content: warnings, trophy tips, common mistakes,…
│       └── roadmap.js  # Core logic with no DOM: progress, text parsers, buildGuide,…
├── docs/
│   ├── screenshots/  # screenshots used in this README
│   │   ├── builder.png
│   │   ├── deep.png
│   │   ├── guide.png
│   │   ├── mobile.png
│   │   ├── overview.png
│   │   ├── progress.png
│   │   └── tips.png
│   ├── hero.png  # README hero image
│   └── social-preview.png  # 1280×640 link preview image
├── tests/  # Unit and browser tests.
│   ├── browser.test.js
│   └── roadmap.test.js
├── index.html  # the page (GitHub Pages serves it from the repo root)
├── LICENSE  # MIT
└── README.md
```

## Credits and sources

### About the data and sources

Trophy lists and "can this be missed" facts were cross-checked against several public community resources, then written up in our own words (no text copied). Elden Ring: Fextralife's trophy list, Eldenpedia, PowerPyx, GameSpot, SteelSeries and Game8 guides. GTA V: PlayStationTrophies.org and PowerPyx. The other games: PSNProfiles, PowerPyx and PlayStationTrophies.org guides. Trophy rules can change with patches, and **difficulty and time are our own estimates**, so always confirm on your console's trophy list. Corrections welcome via an issue.

## License

Released under the [MIT License](LICENSE).

MIT. See [LICENSE](LICENSE).
