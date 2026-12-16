# The Gilded Greenhouse

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tanakatsu33/makefun-spot-the-difference-20261216/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/tanakatsu33/makefun-spot-the-difference-20261216/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**A little mischief. A little magic. A whole garden of things to notice.**

At dawn, Ada winds the conservatory’s sunwheel and opens the misting valves. Her cheerful brass beetles tend the beds all night—but their idea of gardening includes repainting watering cans, borrowing hats, and adjusting the clock. Join Ada for her morning rounds and discover what changed.

An original, unhurried spot-the-difference game for the [make.fun competition](https://make.fun/c/best-spot-the-difference-game-20261216-0400). Every leaf, pane, orchid engine, creature, and ornament is illustrated with canvas paths. No image assets, dependencies, downloads, or prerecorded audio are used by the game.

## Visit the conservatory

Requires Node 22.18+ (or Node 24), with native TypeScript support:

```sh
node serve.ts
```

Open **http://localhost:8080**. `PORT=9000 node serve.ts` chooses another port. Alternatively, serve `game/` with any static HTTP server. No install or build step; the game works offline after the local files load. The desktop layout shows both pictures side by side; narrow phones stack them.

## Three morning rounds

1. **The Sunwheel Atrium** — terracotta pots, ferns, a wooden workbench, and Ada herself. Find **7** changes in **3 minutes**.
2. **The Orchid Engine** — a copper irrigation machine surrounded by pink orchids and seed books. Find **8** changes in **3 minutes 10 seconds**.
3. **The Moonflower Gallery** — a moonflower arbor, lily pond, and cabinet of seed jars. Find **9** changes in **3 minutes 20 seconds**.

Each room randomly selects changes from twelve possible differences. Another morning reshuffles the hunt; unchanged objects are identical in both pictures. All difference hit areas accept taps within **48 picture-space pixels** of the target, even beyond the visible change. A found object gets a ring and check mark on **both** pictures, a little shower of gold, and a rising chime.

## How to play

Compare the pictures and click or tap the changed object in **either** one. The large counter always tells you how many differences remain; gold beads track your finds.

| Control | Action |
| --- | --- |
| Arrow keys / WASD | Move the visible reticle in both pictures |
| Hold Shift | Move faster |
| Space / Enter | Examine under the reticle |
| H / “A little nudge” | Use one of three hints per room |
| P / Escape / Pause | Pause and cover both pictures; repeat to resume |
| M / Sound | Toggle the synthesised soundscape |

Hints glow near an unfound difference for six seconds. Pausing freezes the clock and covers the pictures. Leaving the tab also pauses a normal game. Nothing makes a sound until an interaction unlocks WebAudio. Chimes, wooden knocks, and the quiet filtered-noise greenhouse hush are synthesised live. Reduced-motion preferences suppress find particles.

When time runs out, all missed changes get dashed gold rings for four seconds. Then the journey continues: there is **no failure screen**.

## Points, stars, and keeper’s titles

- **100 points** for a find. Finds within twelve seconds of the previous find add **20 combo points** per link, up to an additional 100.
- A wrong guess costs **20 points and 4 seconds**. Scores never go below zero. Clicking an already-found difference has no penalty.
- A hint costs **40 points** and resets the combo.
- Finishing before time runs out earns **3 points per whole second left**.
- Clean-play bonus: **250** with no misses; otherwise `max(0, 150 − 30 × misses)`.
- **Three stars** for a completed room with at most one miss and at most one hint; **two** for another completed room; **one** when daylight expires.

Your final title is **Keeper of the Golden Dawn** at 4,500 points; **Master of Little Wonders** at 3,000; **Friend of the Brass Beetles** at 1,600; otherwise **Tender of New Beginnings**. Your best total is saved locally in your browser. Storage being unavailable never prevents play.

## Screenshot views

The captured screenshots are in `screenshots/`. `shots.json` documents the viewport, filenames, and capture URLs:

- `/?shot=start&seed=1893` — welcoming title over the dawn atrium.
- `/?shot=play&seed=1893` — three finds ringed in both pictures, four still hidden, a clear remaining counter.
- `/?shot=end&seed=1893` — the final keeper celebration.

Shot views freeze the countdown, suppress automatic background-tab pausing, and do not require input. They are stable regardless of prior saved scores. The JPEGs were captured at **1280 × 1000**; wait at least 700 ms after loading to reproduce them. Screenshots must be at most **256 KiB each**. The first by filename is the cover.

### The gates
![The Gilded Greenhouse title screen](screenshots/01-start.jpg)

### The hunt
![Three discoveries in the Sunwheel Atrium](screenshots/02-play.jpg)

### A keeper by nature
![The final celebration and keeper’s title](screenshots/03-end.jpg)

## Hand in

To prepare the hand-in:

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

The entry program copies `game/` and `screenshots/` to the chosen output directory (default `/output`) and writes `dossier.json` using the unchanged vendored `buildDossier` library. It deliberately refuses to produce a dossier without a screenshot. Nothing is captured or submitted automatically.

## Verification

An optional browser smoke test (requires your own local Playwright installation) covers the three-room journey, screenshot modes, a 45-pixel off-center find, matching rings, pause covers, hints, keyboard controls, timeout, replay, and mobile overflow. It takes no screenshots:

```sh
# Keep node serve.ts running in another terminal.
PLAYWRIGHT_PATH=/absolute/path/to/playwright/index.mjs \
CHROMIUM_PATH=/absolute/path/to/chrome node tests/smoke.mjs
```

If Playwright is already resolvable locally and its Chromium is installed, `node tests/smoke.mjs` is sufficient.

## Files

- `game/art.js` — original procedural, hand-composed canvas illustration.
- `game/game.js` — hunt selection, input, sound synthesis, scoring, screens, persistence.
- `game/index.html`, `game/style.css` — accessible controls and responsive conservatory stationery.
- `serve.ts`, `main.ts` — standard-library-only local server and hand-in program.
- `vendor/makefun-game.ts` — unchanged competition dossier library.

MIT licensed. Built for slow mornings and curious eyes.
