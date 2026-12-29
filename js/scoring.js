// Bigger merges are worth disproportionately more; mega-merges (past the
// largest state) keep paying out too, scaled by how big they've grown.
Game.scoring = (function() {
  function pointsForTier(tierIndex) {
    return (tierIndex + 1) * (tierIndex + 1) * 10;
  }

  function pointsForMegaMerge(megaScale) {
    return Math.round(megaScale * 500);
  }

  function addScore(points) {
    Game.state.currentScore += points;
    updateScoreDisplay();
  }

  function updateScoreDisplay() {
    scoreEl.textContent = Game.state.currentScore.toLocaleString();
    fitScore();
  }

  // Shrinks a long score until it fits the panel's width
  const scoreEl = document.getElementById('score-value');
  function fitScore() {
    scoreEl.style.fontSize = '';
    const { clientWidth, scrollWidth } = scoreEl;
    if (scrollWidth > clientWidth) scoreEl.style.fontSize = `${Math.floor(parseFloat(getComputedStyle(scoreEl).fontSize) * clientWidth / scrollWidth * 10) / 10}px`;
  }
  new ResizeObserver(fitScore).observe(scoreEl); // also when the game comes on screen
  document.fonts.addEventListener('loadingdone', fitScore);

  // --- Leaderboard: top 5 scores from completed runs, kept in localStorage ---
  const LEADERBOARD_STORAGE_KEY = 'smm-leaderboard';
  const LEADERBOARD_SIZE = 5;

  function loadLeaderboard() {
    try {
      const raw = Game.storage.getItem(LEADERBOARD_STORAGE_KEY);
      if (!raw) return [];
      const scores = JSON.parse(raw);
      if (!Array.isArray(scores)) return [];
      return scores.filter(n => Number.isFinite(n)).sort((a, b) => b - a).slice(0, LEADERBOARD_SIZE);
    } catch (e) {
      return [];
    }
  }

  // Called when a run ends (game over, or a new round starts) so the board reflects finished runs
  // rather than whatever the live in-progress score happens to be.
  function recordLeaderboardEntry(score) {
    if (!Number.isFinite(score) || score <= 0) return;
    const scores = loadLeaderboard();
    const isRecord = scores.length > 0 && score > scores[0];
    scores.push(score);
    scores.sort((a, b) => b - a);
    const top = scores.slice(0, LEADERBOARD_SIZE);
    try { Game.storage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(top)); } catch (e) { /* ignore */ }
    Game.achievements.note('banked', { isRecord, isFull: top.length === LEADERBOARD_SIZE });
  }

  function renderLeaderboard() {
    const list = document.getElementById('leaderboard-list');
    const scores = loadLeaderboard();

    if (scores.length === 0) {
      list.innerHTML = '<li class="leaderboard-empty">No scores yet</li>';
      return;
    }

    list.innerHTML = scores.map((score, i) => `
      <li class="leaderboard-row">
        <span class="leaderboard-rank">#${i + 1}</span>
        <span class="leaderboard-score">${score.toLocaleString()}</span>
      </li>
    `).join('');
  }

  return {
    pointsForTier,
    pointsForMegaMerge,
    addScore,
    updateScoreDisplay,
    recordLeaderboardEntry,
    renderLeaderboard
  };
})();
