// --- Saves, and the debug profile ---
// Everything the game saves goes through here. Adding ?debug to the address
// opens a second profile with its own achievements, finds, scores, settings
// and round, so testing never touches the real ones.
Game.storage = (function() {
  const PREFIX = 'debug:';
  const isDebug = new URLSearchParams(window.location.search).has('debug');
  const keyFor = (key) => isDebug ? PREFIX + key : key;
  // What's been unlocked: achievements and their running totals, finds (and
  // where older versions kept them), and the round on the board.
  const PROGRESS_KEYS = ['sbm-app-achievements', 'sbm-app-tally', 'sbm-app-finds', 'sbm-app-found', 'smm-game-progress'];
  const RESET_KEY = 'sbm-app-reset'; // tells other open tabs
  let isClosed = false; // once a profile is cleared, so leaving the page saves nothing

  // These throw when storage is unavailable, like localStorage itself.
  function getItem(key) { return localStorage.getItem(keyFor(key)); }
  function setItem(key, value) { if (!isClosed) localStorage.setItem(keyFor(key), value); }

  function clearDebug() {
    Object.keys(localStorage).filter(key => key.startsWith(PREFIX)).forEach(key => localStorage.removeItem(key));
    reopen();
  }
  function reopen() {
    isClosed = true;
    window.location.reload();
  }

  // Hands the real game's progress to the debug profile, leaving the real game
  // new. Scores and settings stay where they are.
  function moveRealToDebug() {
    const moving = PROGRESS_KEYS.map(key => [key, localStorage.getItem(key)]).filter(([, value]) => value !== null);
    // Every copy is made before anything is removed
    moving.forEach(([key, value]) => localStorage.setItem(PREFIX + key, value));
    moving.forEach(([key]) => localStorage.removeItem(key));
    localStorage.setItem(RESET_KEY, String(Date.now()));
    reopen();
  }
  // The real game open in another tab would save its old progress again
  window.addEventListener('storage', (e) => {
    if (e.key === RESET_KEY && !isDebug) reopen();
  });

  if (isDebug) {
    document.title = `Debug: ${document.title}`;
    const tag = document.createElement('div');
    tag.className = 'debug-tag';
    tag.innerHTML = '<b>Debug profile</b><button type="button" data-clear>Start over</button><button type="button" data-move>Move real progress here</button><a>Leave</a>';
    tag.querySelector('[data-clear]').addEventListener('click', clearDebug);
    tag.querySelector('[data-move]').addEventListener('click', (e) => {
      if (e.target.dataset.move) moveRealToDebug();
      e.target.dataset.move = 'sure';
      e.target.textContent = 'Reset the real game?';
    });
    tag.querySelector('a').href = window.location.pathname;
    document.body.append(tag);
  }

  return { getItem, setItem, isDebug };
})();
