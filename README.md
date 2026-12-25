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
- **Two ways to play** (match setup, or Settings: Gameplay): Authentic has real weight, tired legs and bounces that fall where they fall; Competitive has quicker touches and turns, less luck, and the player you control never tires. Sliders cover header, interception and deflection error and tackle assistance.
- **Weather**: wind bends a high ball, rain and snow make the grass quicker or slicker underfoot.
- **Accessibility**: high contrast colours, pitch colour, shadows, commentary subtitles and one-button skill moves.
- **Career**: two divisions of 16 with promotion and relegation, a cup, transfers, offers, injuries, fitness, ageing, board targets and new jobs. It saves in the browser.
- **Cup**, **Training** (finishing, one on one, four against three, free kicks, penalties, corners), **Two players** (against each other or on the same side) and computer against computer.
- **Clubs and squads**: change any line-up, formation, player or kit, or create a club with any players.
- **Import squads** (under Clubs and squads): load a CSV or JSON player list from your own computer. One row per player with at least `name`, `club`, `position` and `rating`; detailed attributes are used when present. The file is read in the browser and never uploaded. No real clubs or players ship with the game.
- **Set pieces**: corner and free-kick routines (far post, near post, penalty spot, crowd the keeper, edge of the box, short), an aiming marker, curled, dipping and knuckling free kicks over a wall that jumps, run-ups, markers and quick throw-ins. H changes the taker. The controls for each one show on screen.
- **Style of play** (pause menu): balanced, possession, direct, wings or counter. Computer sides pick one that suits their squad and change their approach with the score and the clock.
- **Commentary and crowd**: a commentator and an analyst who follow the match and name the players, and a home crowd that sings, groans, whistles and roars. Each has its own volume in Settings.
- **On-pitch guides** (Settings: Off, Simple, Full): who you control and where the stick points, who a pass would reach, where a high ball lands, runs you call, and a ball trail.
- **Two cameras** (Settings, or T during a match): Tele Broadcast and Co-op, with height and zoom. Grounds come in three sizes, by how strong the home club is.

Controls, on the main menu, has the full list of keys. Every menu works with the keyboard or the mouse, and takes your club's colours.

## Where things are

- `src/sim.js`: the match itself, no graphics, 60 steps a second. `src/ball.js`: the ball as a rigid body (grass, air, wind, spin, skid, bounce, net). `src/body.js`: how a man runs, turns, tires and barges, the two feels and PlayStyles. `src/touch.js`: dribbling and first touch; the ball is free between touches. `src/options.js`: match options and accessibility. `src/contact.js`: bodies and the ball meeting. `src/setpieces.js`: every restart. `src/tactics.js`: styles of play. `src/brain.js`: team AI (shape, marking, support, runs, decisions). `src/command.js`: what the buttons mean (pass target, where a shot is aimed) and tackles. `src/stride.js`: plays the engine's running and dribbling clips for the steps being taken.
- `src/pitchside.js`: stewards, photographers, benches and cameras round the pitch. `src/scene.js`, `src/human.js`, `src/anim.js`, `src/moves.js`, `src/view.js`, `src/guides.js`: stadium, players, movement, cameras and replays.
- `src/teams.js`, `src/squads.js`, `src/db.js`, `src/store.js`: clubs and formations, the squad importer, and saving in the browser.
- `src/career.js`: career mode, no graphics. `src/screens.js`: every menu outside a match. `src/style.js`: how the menus and the match overlay look.
- `src/ui.js`, `src/input.js`, `src/audio.js`, `src/commentary.js`, `src/main.js`: menu parts, controls, sound, what the commentators say, game flow.
- `site/`: what gets hosted. `npm run build` writes `site/touchline.js`. `site/players.wasm` is a data pack of player models and movement, not code; the extension is only there so every host serves it. `site/sound.wasm` is the same kind of pack for voices and crowd; the game starts without waiting for it.
- `tools/simtest.mjs 10 2` plays ten computer matches and prints averages, `tools/humantest.mjs 6 1` puts a scripted person on the controls, `tools/keepertest.mjs` measures save rates from different spots, `tools/feel.mjs` measures acceleration, turning and ball control. `tools/settest.mjs 200 corner` plays one kind of set piece many times. `tools/lines.json` holds the commentary script; `tools/voices.py`, `tools/crowd.py` and `tools/soundpack.mjs` turn it into `sound.wasm`. `tools/moves.mjs` converts the GameplayFootball movements, running included. The other tools build `players.wasm` from source data kept in a work folder (`TL_WORK`), which is not in this repository.

## Hosting

`.github/workflows/pages.yml` builds and deploys `site/` to GitHub Pages on every push to `main`. It needs a public repository (or a paid plan) and Settings > Pages > Source set to GitHub Actions. It skips itself while the repository is private.

## Credits

three.js (MIT). Sofia Sans and Barlow Condensed (SIL Open Font License). Body shapes from MakeHuman (CC0). Walking and standing from the CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217. Ball physics, running steps, dribbling touches, first touch, collisions, tackles, pass and shot aiming, team AI and movement off the ball are adapted from Google Research Football (Copyright 2019 Google LLC & Bastiaan Konings, Apache 2.0), with step data from the clips in League-Soccer (Apache 2.0). How the body changes a kick is adapted from the same engine and from zocram4cc's GameplayFootball fork (Apache 2.0); see `NOTICE` for which files and what changed. The feature list was guided by the public FC 26 gameplay notes; the game is not connected with EA. Football movements (running, turning, dribbling, kicks, tackles, saves, falls) adapted from GameplayFootball by Bastiaan Konings Schuiling (public domain), the engine behind Google Research Football. Commentary spoken by the Kokoro voice model (Apache 2.0) through sherpa-onnx (Apache 2.0). The crowd is synthesised.
