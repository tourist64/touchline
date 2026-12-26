# Touchline

An 11 v 11 football game for the browser. The football is played by Google's engine, Google Research Football (C++), compiled to WebAssembly; the stadium, player models, cameras, menus, sound and career mode around it are this project's own. The clubs and players are real, with the ratings of EA SPORTS FC 27.

This is an unofficial fan project. It is not connected with or endorsed by EA, Google, or any club, league or player. Badges, shirt sponsors and faces are our own designs, not the real ones.

## Run it

```bash
npm install
npm start
```

Then open the address it prints. `npm test` plays matches, six career seasons and a set of awkward situations without graphics.

## What you can do

- **Clubs**: 115 real clubs with 2,942 players: the Premier League, La Liga, Serie A, the Bundesliga, Ligue 1, and big clubs from the rest of the world.
- **Kick Off**: any two clubs, five difficulty levels, a draw or extra time and penalties.
- **Weather**: clear, rain or snow. It changes the look of the match, not how it plays.
- **Accessibility**: high contrast colours, pitch colour, shadows, and commentary subtitles.
- **Career**: the 32 strongest clubs in two divisions of 16, with promotion and relegation, a cup, transfers, offers, injuries, fitness, ageing, board targets and new jobs. It saves in the browser.
- **Cup**, **Training** (finishing, one on one, attack against defence, free kicks, penalties, corners), **Two players** (against each other or on the same side) and computer against computer.
- **Clubs and squads**: change any line-up, formation, player or kit, or create a club with any players.
- **Import squads** (under Clubs and squads): load a CSV or JSON player list from your own computer. One row per player with at least `name`, `club`, `position` and `rating`; detailed attributes are used when present. The file is read in the browser and never uploaded. No real clubs or players ship with the game.
- **Tactics**: nineteen formations, a build-up style, how high the defensive line stands, mentality, and a focus for each player (hold, balanced, get forward).
- **Set pieces**: free kicks, corners and penalties have a marker to move, a line that shows the flight, bend (Space and the arrows), a power bar with a good part, and a choice of taker (Q). Penalties have a ring to time; against one, you choose where to dive. Once a corner is aimed, you run a man in the box until it is taken. Goal kicks and throw-ins: point, then press the key shown on screen.
- **Style of play** (pause menu): balanced, possession, direct, wings or counter. Computer sides pick one that suits their squad.
- **Commentary and crowd**: a commentator and an analyst who follow the match and name the players, and a home crowd that sings, groans, whistles and roars. Each has its own volume in Settings.
- **On the grass**: a ring under your player, one line to the team-mate the pass key would find, and a target where a high ball comes down.
- **Two cameras** (Settings, or T during a match): Tele Broadcast and Co-op, with height and zoom. Grounds come in three sizes, by how strong the home club is.

| Key | With the ball | Without it |
| --- | --- | --- |
| WASD or arrows | move and aim | move |
| Space | sprint | sprint |
| J | pass | standing tackle |
| L | lob; from the wing a cross: longer goes deeper, the arrows choose the post | sliding tackle |
| L twice, from the wing | low drilled cross | |
| K | shoot: hold for pace and height, arrows pick the side| |
| F held with K | finesse shot: curls | |
| O, or K again during the swing | low driven shot | |
| I | chip | |
| U | power shot: faster, slower to hit, harder to place | |
| ; | through ball | |

Press J, L or K while the ball is in the air to head or volley it. Marking, containing and changing player happen by themselves (Q changes player too). Every menu works with the keyboard or the mouse, and takes your club's colours.

## Where things are

- `engine/`: Google Research Football. `engine/src` is Google's C++ (the match, ball, players, animation, team AI, referee), with small changes marked `Touchline`; `engine/data` is its animations. `engine/bridge.cpp` is the thin layer the page talks to. `engine/build.sh` compiles it with Emscripten and `node tools/engine.mjs <output folder>` packs it into `site/engine.wasm`. Both results are in the repository, so the game builds without a C++ compiler.
- `src/google.js`: loads the engine and passes numbers in and out. `src/match.js`: turns the keys into the engine's buttons and its state into score, clock, events, halves, shoot-outs and training. `src/deadball.js`: free kicks, corners and penalties. `src/tactics.js`: styles of play as settings of the engine's own team AI.
- `src/view.js`, `src/anim.js`, `src/human.js`, `src/scene.js`, `src/pitchside.js`, `src/guides.js`: cameras and replays, the engine's joints fitted to our player models, the stadium and everything round the pitch, and the marks on the grass.
- `src/clubs.js` holds the clubs and squads. `node tools/clubs.mjs <folder>` writes it from `tools/clubs.txt` (names, kits, grounds) and the player lists of EA's public ratings pages. `src/roster.js` packs players, `src/looks.js` picks skin and hair.
- `src/teams.js`, `src/squads.js`, `src/db.js`, `src/store.js`: clubs and formations, the squad importer, and saving in the browser.
- `src/career.js`: career mode, no graphics. `src/screens.js`: every menu outside a match. `src/style.js`: how the menus and the match overlay look.
- `src/ui.js`, `src/input.js`, `src/audio.js`, `src/commentary.js`, `src/main.js`: menu parts, controls, sound, what the commentators say, game flow.
- `site/`: what gets hosted. `npm run build` writes `site/touchline.js`. `site/players.wasm` is a data pack of player models, not code; the extension is only there so every host serves it. `site/sound.wasm` is the same kind of pack for voices and crowd; the game starts without waiting for it.
- `tools/lines.json` holds the commentary script; `tools/voices.py`, `tools/crowd.py` and `tools/soundpack.mjs` turn it into `sound.wasm`. The other tools build `players.wasm` from source data kept in a work folder (`TL_WORK`), which is not in this repository.

## Hosting

`.github/workflows/pages.yml` builds and deploys `site/` to GitHub Pages on every push to `main`. It needs a public repository (or a paid plan) and Settings > Pages > Source set to GitHub Actions. It skips itself while the repository is private.

## Credits

three.js (MIT). Player names, positions and ratings: EA SPORTS FC 27 ratings database (ea.com). Sofia Sans and Barlow Condensed (SIL Open Font License). Body shapes from MakeHuman (CC0). Standing in the menus from the CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217. The football itself (movement, animation, ball, tackles, keepers, team AI, referee) is Google Research Football (Copyright 2019 Google LLC & Bastiaan Konings, Apache 2.0), built on GameplayFootball by Bastiaan Konings Schuiling (public domain); see `NOTICE`. The feature list was guided by the public FC 26 gameplay notes; the game is not connected with EA. Commentary spoken by the Kokoro voice model (Apache 2.0) through sherpa-onnx (Apache 2.0). The crowd is synthesised.
