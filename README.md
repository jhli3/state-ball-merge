# State Ball Merge

A zen little merge game: drop balls, merge two of the same U.S. state together, and watch them grow into the next-biggest state — all the way up to the largest one you've selected.

Built as a static site (plain HTML/CSS/JS, no build step, no dependencies to install).

## Running it

Play it live: **https://jhli3.github.io/state-ball-merge/**

Or run it locally — it's a static site, so just open `index.html` directly in a browser, or serve the folder however you like.

## How to play

- **Aim**: mouse, or `←` / `→`
- **Drop**: click, or `Shift` — hold either one down to drop in a stream that gradually speeds up
- **Shake**: `Space`, or the Shake Container button — nudges everything to help stuck balls settle
- **Restart**: `R`, or the Restart button

Merge two balls of the same state and they combine into the next-largest state. Reach the largest state in your set and you'll get a success screen — merging two of the biggest ball keeps working past that point too, just growing it a little bigger each time instead of upgrading further.

## Features

- **Country** — play with U.S. states, Canadian provinces & territories, or Mexican states (Settings → Country). Switching restarts the game; each country remembers its own selection, and every shape mode (including the real outlines) works for both.
- **Choose States / Provinces** — pick any subset of the current country's 50 states, 13 provinces & territories, or 31 states + Mexico City to play with (or use a region preset: Northeast, Midwest, South, West / Atlantic, Prairies, Provinces, Territories / Northwest, Northeast, West, Center, South, Yucatán). Click-and-drag across the picker to bulk select/deselect.
- **Discovered chart** — a sidebar grid tracking every state you've unlocked so far. Click a discovered state to clear all of its balls off the board.
- **Scoring** — points for every merge (bigger merges are worth a lot more), with your session score and all-time best both on screen.
- **Leaderboard** — tracks your top 5 scores across completed runs, locally in `localStorage`. A run's score is banked to the board whenever you restart.
- **Marble shape** *(prototype, this branch only)* — cycle through the default glass-marble look, a flat 2D hexagon, a rounded star, or each state's own real geographic outline (solid-colored, no flag art); the choice persists across reloads. This is a real physics swap, not just a re-skin: every non-sphere mode spawns an actual polygon collision shape (a state's outline included — simplified and decomposed into convex parts via poly-decomp), so they roll, settle, and stack differently than the circular marbles — switching the toggle mid-game rebuilds every marble on the board in place.
- **Space mode** *(prototype, this branch only)* — toggle from Container to Space to turn off gravity: aim anywhere in the box (mouse, or `←→↑↓`/left stick) and the same controls as dropping (click, Shift, hold to stream, gamepad) place the marble at rest right there, instead of dropping it from a fixed top chute. Marbles float and bounce off the walls — sealed on all four sides so nothing can drift out of view the way container mode's shake-peek can. Every marble gently pulls on every other one, more strongly the closer their sizes are, so same-size marbles cluster and merge fastest while everything else still feels some pull; a separate, gentle pull toward the center keeps re-gathering the board too, so switching in mid-game from a gravity-piled Container board doesn't leave things stuck wherever they landed. Round marbles only — switching to Space mode forces the shape back to Marble and locks the shape toggle until you switch back.
- **Bouncy mode** — Classic's gravity and drop chute, but marbles are nearly elastic (high restitution, low friction) and any marble that comes to rest gets an occasional random hop, so the pile never fully settles. More bouncing means far more marble-on-marble contact, which gives same-state pairs many more chances to find each other and merge. Works with every shape.
- **Progress saves automatically** — your board, score, and discovered states persist in `localStorage`, so a reload picks up right where you left off.
- **Ambient audio** — an optional generative background of soft chord pads and a wandering bell melody, in the same pentatonic scale as the merge/drop sound effects.

## Tech

- [Matter.js](https://brm.io/matter-js/) for the physics
- Canvas 2D for rendering (state flag SVGs clipped into circles)
- Web Audio API for all sound — no audio files, everything is synthesized

## Files

- `index.html` — markup only
- `css/styles.css` — all styles
- `js/` — game logic, one file per concern, loaded in this order:
  - `state.js` — the shared `Game.state` object (the only state modules pass between each other)
  - `config.js` — per-country state/province lists, region presets, tier construction
  - `state-shapes.js` — each state's and province's real outline, simplified and normalized to a circumradius of 1; generated by `download-state-shapes.js`, never hand-edited
  - `scoring.js` — points, high-score, and leaderboard persistence
  - `audio.js` — the synthesized sound effects and ambient music
  - `physics.js` — Matter.js engine/renderer/walls, marble spawning (circle/hexagon/star collision body per `Game.state.marbleShape`), gravity toggle, size-weighted attraction and center pull for Space mode
  - `chart.js` — the "Discovered" sidebar
  - `game.js` — drop/merge rules, save/load, reset
  - `input.js` — mouse, keyboard, hold-to-stream, gamepad
  - `render.js` — canvas drawing (ghost marble, flag art, glass highlight, marble/hexagon shape toggle)
  - `ui.js` — country picker, Choose States modal, success screen, how-to modal, viewport scaling
  - `main.js` — boots the game once everything above is loaded
- `assets/` — SVG flag images for each state and province (ASCII filenames — accents stripped, e.g. `nuevo_leon.svg`)
- `download-flags.js` — one-off script used to fetch the flag assets
- `download-state-shapes.js` — one-off script that builds `js/state-shapes.js` from public state and province boundary data (projects, centers, and simplifies each outline down to a physics-friendly point count; the high-resolution Mexico data gets an extra smoothing pass)

Each `js/` file attaches its public functions to a shared `Game` namespace (e.g. `Game.audio`, `Game.core`) instead of using bare globals, so it's a clear seam to extend — a `Game.net` module for multiplayer, for instance, would slot in the same way. Everything loads as plain `<script>` tags (no ES modules, no bundler), so `index.html` still opens directly from disk.
