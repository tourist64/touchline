# Touchline

An original 11 v 11 football game for the browser, with its own engine, clubs, players, look and sound.

## Run it

```bash
npm install
npm start
```

Then open the address it prints. `npm test` plays a full match and a shoot-out without graphics.

## Where things are

- `src/sim.js`, `src/ball.js`: the match itself, no graphics, 60 steps a second.
- `src/scene.js`, `src/human.js`, `src/anim.js`, `src/view.js`: stadium, players, movement, cameras and replays.
- `src/ui.js`, `src/input.js`, `src/audio.js`, `src/main.js`: menus, controls, sound, game flow.
- `site/`: what gets hosted. `npm run build` writes `site/touchline.js`. `site/players.wasm` is a data pack of player models and movement, not code; the extension is only there so every host serves it.
- `tools/simtest.mjs 10 2` plays ten computer matches and prints averages, `tools/humantest.mjs 6 1` puts a scripted person on the controls, `tools/feel.mjs` measures acceleration, turning and ball control. The other tools build `players.wasm` from source data kept in a work folder (`TL_WORK`), which is not in this repository.

## Hosting

`.github/workflows/pages.yml` builds and deploys `site/` to GitHub Pages on every push to `main`. It needs a public repository (or a paid plan) and Settings > Pages > Source set to GitHub Actions. It skips itself while the repository is private.

## Credits

three.js (MIT). Barlow Condensed (SIL Open Font License). Body shapes from MakeHuman (CC0). Movement from the CMU Graphics Lab Motion Capture Database, mocap.cs.cmu.edu, created with funding from NSF EIA-0196217.
