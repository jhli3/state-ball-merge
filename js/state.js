// Shared namespace for every module in this game. Each file attaches one
// concern to it (Game.audio, Game.physics, Game.core, ...) and exposes only
// the functions other modules need — this is the seam a future feature
// (e.g. a Game.net module for multiplayer) would plug into.
window.Game = window.Game || {};

// Mutable state that more than one module needs to read or write. Anything
// that's only ever touched inside a single module stays local to that
// module's own file instead of living here.
Game.state = {
  TIERS: [],
  unlockedSet: new Set([0]),
  // What the round on the board was started with: { mode, country, ladder,
  // ending }. Null until one starts. Changing the setup never touches a round
  // in progress; Start copies the new choices here.
  round: null,
  screen: 'home', // 'home' | 'setup' | 'game' | 'collection' | 'awards' | 'credits'
  isGameOver: false,

  currentTier: 0,
  nextTier: 0,
  aimX: 0,
  aimY: 0, // only meaningful in space/particle mode — free 2D placement, not just the container chute's horizontal slide
  isCooldown: false,
  isModalOpen: false, // true whenever the board shouldn't take input: any other screen, a dialog, or game over

  dropCount: 0,
  mergeCount: 0,
  gameStartTime: 0,

  currentScore: 0,

  // 'sphere' | 'hexagon' | 'star' | 'state' — the Flag marbles look's shape.
  // Read through Game.looks.bodyShape(), which also covers the other looks.
  marbleShape: 'sphere',

  // 'classic' | 'space' | 'particle' | 'orbit' | 'poles' | 'bouncy' | 'chaos' — read by
  // physics.js (gravity/per-mode forces/walls, bouncy's restitution and hops, and Game.physics.isFloatingMode
  // for which of these count as "floating"), input.js
  // (drop-at-a-fixed-chute vs. place-anywhere), game.js (chaos's
  // collision-triggered duplicate/delete) and render.js (which aim preview
  // to draw).
  marbleMode: 'classic'
};
