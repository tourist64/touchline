# Touchline

An original 11 v 11 football game for the browser, with its own engine, clubs, players, look and sound.

## Run it

```bash
npm install
npm start
```

Then open the address it prints. `npm test` plays matches, six career seasons and a set of awkward situations without graphics.

## What you can do

- **Kick Off**: any two clubs, five difficulty levels, a draw or extra time and penalties.
- **Career**: two divisions of 16 with promotion and relegation, a cup, transfers, offers, injuries, fitness, ageing, board targets and new jobs. It saves in the browser.
- **Cup**, **Training** (finishing, one on one, four against three, free kicks, penalties, corners), **Two players** (against each other or on the same side) and computer against computer.
- **Clubs and squads**: change any line-up, formation, player or kit, or create a club with any players.
- **Import squads** (under More): load a CSV or JSON player list from your own computer. One row per player with at least `name`, `club`, `position` and `rating`; detailed attributes are used when present. The file is read in the browser and never uploaded. No real clubs or players ship with the game.
- **On-pitch guides** (Settings: Off, Simple, Full): who you control and where the stick points, who a pass would reach, where a high ball lands, runs you call, and a ball trail.
- **Seven cameras** (Settings, or T during a match): TV, Wide, Close, High, Tactical, End to end and Player, with height and zoom. Grounds come in three sizes, by how strong the home club is.

The full list of controls is under More, then Controls. Keyboard, gamepad and touch all work in every menu.

## Where things are

- `src/sim.js`, `src/ball.js`: the match itself, no graphics, 60 steps a second.
- `src/scene.js`, `src/human.js`, `src/anim.js`, `src/view.js`, `src/guides.js`: stadium, players, movement, cameras and replays.
- `src/teams.js`, `src/squads.js`, `src/db.js`, `src/store.js`: clubs and formations, the squad importer, and saving in the browser.
- `src/career.js`: career mode, no graphics. `src/screens.js`: every menu outside a match.
- `src/ui.js`, `src/input.js`, `src/audio.js`, `src/main.js`: menu parts, controls, sound, game flow.
- `site/`: what gets hosted. `npm run build` writes `site/touchline.js`. `site/players.wasm` is a data pack of player models and movement, not code; the extension is only there so every host serves it.
- `tools/simtest.mjs 10 2` plays ten computer matches and prints averages, `tools/humantest.mjs 6 1` puts a scripted person on the controls, `tools/keepertest.mjs` measures save rates from different spots, `tools/feel.mjs` measures acceleration, turning and ball control. The other tools build `players.wasm` from source data kept in a work folder (`TL_WORK`), which is not in this repository.

## Hosting

`.github/workflows/pages.yml` builds and deploys `site/` to GitHub Pages on every push to `main`. It needs a public repository (or a paid plan) and Settings > Pages > Source set to GitHub Actions. It skips itself while the repository is private.

## Credits

three.js (MIT). Barlow Condensed (SIL Open Font License). Body shapes from MakeHuman (CC0). Movement from the CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217.
