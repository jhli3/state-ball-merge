# State Ball Merge

A little merge game: drop pieces, merge two of the same U.S. state together, and watch them grow into the next-biggest state, all the way up to the largest one on your ladder. Find states to fill your passport.

Built as a static site (plain HTML/CSS/JS, no build step, no dependencies to install).

## Running it

Play it live: **https://jhli3.github.io/state-ball-merge/**

Or run it locally — it's a static site, so just open `index.html` directly in a browser, or serve the folder however you like.

## How to play

Play starts a round with your last choices. Setup starts over each time and walks through theme, mode and map, with Start at the end; leaving early keeps your last choices.

| Action | Mouse / touch | Keyboard | Gamepad |
|---|---|---|---|
| Aim | Move or drag | `←` / `→` (all four arrows in Place anywhere modes) | Left stick |
| Drop | Click; hold to stream. Touch: slide to aim, lift to drop, rest to stream | `Space` or `Shift`; hold to stream | A |
| Shake | Shake button, or a two-finger tap | `X` | Y |
| Menu / pause | Menu button | `Esc` | - |
| Home | Home button | | D-pad up, during a round |
| Next theme | Menu | `S` | In the menu |
| Restart | Restart button | `R` | + |
| Clear the smallest pieces | "Clear from board" on a found state's card, or a two-finger swipe left | `Backspace` | D-pad left |
| Move in menus | | `Tab`, `Enter` | Left stick or D-pad, hold to go faster; A selects, B goes back |

Merge two of the same state and they combine into the next-largest one. Reach the top of the ladder and you get a success screen; you can keep playing, and merging two of the biggest piece makes it a little bigger each time.

## Features

- **Themes** (called looks in the code) change every piece, screen and sound, at any time, without touching the board. All but Flag marbles have their own art for each of the 50 states, and show the flag for provinces and Mexican states:
  - **Passport**: a stamp with the state's bird, flower and capitol.
  - **License plates**: the state's current plate, redrawn simply and numbered with its letters and statehood year.
  - **Fair ribbons**: a prize rosette in the state's own color, with a gold badge showing a symbol from its seal and its motto.
  - **Park patches**: an embroidered patch with a stitched scene of the state.
  - **Stamp postcards**: a hand-carved rubber stamp of a place in the state.
  - **Flag marbles**: the original theme, with a choice of marble, hexagon, star or real state outline. Each shape is a real collision shape, not a re-skin.
- **Modes**: Classic, Bouncy, Space, Chaos, Particle, Orbit and Poles.
- **Ending**: Can lose (the pile stays above the line, or in the other modes the board gets too full) or Endless.
- **Map**: U.S., Canada or Mexico, each with ready-made ladders plus Pick, where you choose any three or more.
- **Collection**: every piece there is, with a tab per theme. States you've found are in color and open a fact card; the rest are grey shapes. Each theme is its own collection: a state only counts where you were playing when you found it. Flipping tabs doesn't change the theme you play in.
- **Achievements**: hidden until you stumble on them, then a small pop-up. The page lists only what you've earned and never says how many there are. (Spoilers in `js/achievements.js`.)
- **Credits**: a screen on Home with every source, in step with `CREDITS.md`.
- **Sound**: browsers keep a page silent until a click, tap or key press, and a controller button doesn't count. If that's what is holding the sound back, a note on screen says so.
- **Scores**: your top 5. The score in the side panel shrinks to fit as it grows.
- **Big screens**: from 1500x940 up (a TV, or a large monitor in full screen) the drop box is wider and taller, with about twice the room. A round started there keeps its big box if the window shrinks.
- **Saves automatically** in `localStorage`: a reload offers to resume the round. Rounds saved by the older version resume as Endless.
- **Sound**: a merge sound and a quieter bump per theme, and optional ambient music, all synthesized.

## Debug profile

Add `?debug` to the address (`index.html?debug`) to test without touching the real saves. It has its own achievements, finds, scores, settings and round, and a small "Debug profile" tag in the corner. Start over clears only the debug profile. Move real progress here resets the real game's achievements, finds and round and puts them in the debug profile, replacing what was there; scores and settings stay. Leave goes back to the real game. Anything new that gets saved has to go through `Game.storage` to stay separate.

## Tech

- [Matter.js](https://brm.io/matter-js/) for the physics
- Canvas 2D for rendering (all art is drawn in code except the flags, which are SVGs)
- Web Audio API for all sound — no audio files, everything is synthesized

## Files

- `index.html` — markup only
- `css/styles.css` — all styles
- `js/` — game logic, one file per concern, loaded in this order:
  - `state.js`: the shared `Game.state` object for the live round
  - `storage.js`: every read and write of saved data, and the `?debug` profile
  - `config.js`: places per country, ladders, region presets, piece sizes
  - `state-shapes.js`: real outlines, generated by `download-state-shapes.js`, never hand-edited
  - `state-facts.js`: six fun facts per U.S. state, one per theme
  - `place-facts.js`: the same for the Canadian provinces and Mexican states, plus their capitals
  - `state-info.js`: capitals, mottos, colors and stamp details for the 50 states; edit by hand
  - `setup.js`: what the next round will be (look, mode, ending, map) and which states have been found in each look
  - `scoring.js`: points, top 5
  - `audio.js`: synthesized sounds per look, and ambient music
  - `art-kit.js`: small drawing helpers shared by the art files below
  - `art-passport.js`, `art-plates.js`, `art-ribbons.js`, `art-patches.js`, `art-postcards.js`: one look's art each, with its table of what each state shows
  - `looks.js`: the list of looks, switching, and cached piece drawings
  - `physics.js`: Matter.js engine, walls, collision shapes, forces for each mode
  - `chart.js`: the side panel of found states
  - `render.js`: draws the board, aim preview and pieces, and the flag marble art
  - `art-awards.js`: the achievement icons, as small SVGs
  - `theme-awards.js`: the achievements that belong to one theme
  - `achievements.js`: the list, the rule for each one, the pop-up and the page; other files call `Game.achievements.note(event)`
  - `game.js`: drop and merge rules, game over, save and resume
  - `controls.js`: the pictures in How to play; update it when a control changes
  - `input.js`: mouse, touch, keyboard, gamepad
  - `picker.js`: the Pick states dialog
  - `screens.js`: Home, Setup, Game, Collection, Achievements, Credits and the dialogs
  - `main.js`: starts everything
- `assets/` — SVG flag images for each state and province (ASCII filenames — accents stripped, e.g. `nuevo_leon.svg`)
- `download-flags.js` — one-off script used to fetch the flag assets
- `download-state-shapes.js` — one-off script that builds `js/state-shapes.js` from public state and province boundary data (projects, centers, and simplifies each outline down to a physics-friendly point count; the high-resolution Mexico data gets an extra smoothing pass)
- `CREDITS.md`: sources for facts, art references, fonts and code; add a line whenever something new comes in

### Adding an achievement

Add an entry to `LIST` in `achievements.js` and an icon under the same id in `art-awards.js`, then call `earn(id)` from the matching event in `EVENTS`. Some need no rule, only a field: `together: [...]` for states that must share the board, `total` and `goal` for a running total, `score` for points in one round, `all` and `in` for finding a whole country, in one theme if `in` is given (`in` also limits a `together` set to one theme).

When a new one counts: anything about playing is earned the next time it happens, never from old saves, so it pops up during a round. Anything that only depends on the Collection goes in `checkCollection()`, which also runs when the game loads. The 25, 50, 100 and up ones count every achievement, discoveries included. `idle` ones are earned on the first touch after the game was left alone. Birthdays (`birthday:Ohio`) come from `Game.stateBirthdays` and `Game.provinceBirthdays` in `state-info.js`. `streak` is that many days in a row. Each state's discoveries (`find:Ohio`, `find:Ohio:plate`) are the first kind: they're earned when the state comes up in play, even if it's already in the Collection.

### Adding a theme

1. Write a draw function in its own file (see `art-passport.js`).
2. Add an entry to `LOOKS` in `looks.js`.
3. Add a `body[data-look=…]` block of color and font tokens in `styles.css`.
4. Add its sounds to `LOOK_SOUNDS` and `LOOK_TAPS` in `audio.js`, its fonts to the Google Fonts link in `index.html`, and its sources to `CREDITS.md` and the Credits screen.

Each `js/` file attaches its public functions to a shared `Game` namespace (e.g. `Game.audio`, `Game.core`) instead of using bare globals, so it's a clear seam to extend — a `Game.net` module for multiplayer, for instance, would slot in the same way. Everything loads as plain `<script>` tags (no ES modules, no bundler), so `index.html` still opens directly from disk.
