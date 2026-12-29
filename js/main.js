// --- Bootstrap ---
// Everything else just defines behavior; this is what actually starts the
// game once all modules have loaded.
(function() {
  // A round from last time waits behind Home's Resume button.
  Game.core.loadGameState();
  Game.looks.apply(Game.setup.choice.look);
  Game.screens.show('home');
  Game.achievements.checkCollection();

  // Keep progress saved as you play, so a reload brings the board back as-is
  setInterval(() => { if (!Game.state.isModalOpen) Game.core.saveGameState(); }, 2000);
  window.addEventListener('beforeunload', Game.core.saveGameState);
  // Tablets close pages without a beforeunload
  window.addEventListener('pagehide', Game.core.saveGameState);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    Game.input.cancelHold();
    Game.core.saveGameState();
  });
})();
