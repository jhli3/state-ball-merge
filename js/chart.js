// --- Collection: the in-game panel, the "Latest find" card and fact cards ---
Game.chart = (function() {
  const slotsEl = document.getElementById('slots');
  const findEl = document.getElementById('find');
  const cardEl = document.getElementById('fact-card-body');
  const clearBtn = document.getElementById('fact-clear');
  let cardName = null;

  // One slot per piece in this round's ladder. Found ones show the piece and
  // open its card; the rest show their place in the ladder.
  function renderChart(newName) {
    const { TIERS } = Game.state;
    slotsEl.classList.toggle('long', TIERS.length > 16);
    slotsEl.innerHTML = TIERS.map((tier, i) => {
      if (!Game.setup.found[tier.name]) return `<div class="slot" title="Not found yet">${i + 1}</div>`;
      return `<button type="button" class="slot got${tier.name === newName ? ' new' : ''}" data-name="${tier.name}" title="${tier.name}" aria-label="${tier.name}">
        ${Game.looks.pieceHTML(tier.name, Game.looks.current().thumb)}<span class="ink" style="--tilt:${(i * 37 % 30) - 15}deg"></span></button>`;
    }).join('');
    Game.looks.paint(slotsEl);
  }

  // The date a state was found only shows in the Collection, not mid-game.
  // artSize: the radius to draw the piece at, bigger for the full card.
  function cardHTML(name, artSize) {
    const look = Game.looks.current();
    const place = Game.looks.placeFor(name);
    const { info } = place;
    const country = Game.config.COUNTRIES[place.country];
    const rows = info
      ? [['Statehood', info.year], ['Capital', info.capital], ['Bird', info.bird.n], ['Flower', info.flower.n]]
      : [['Country', country.label], ['Size rank', `${place.number} of ${place.total}, smallest first`]];
    const extra = info && look.extra && look.extra(place);
    if (extra) rows.push(extra);
    const fact = info && Game.stateFacts[name][look.id];
    return `
      ${Game.state.screen === 'collection' ? `<span class="found-stamp">${look.found} ${Game.setup.found[name]}</span>` : ''}
      ${look.card && `<div class="card-kind">${look.card}</div>`}
      <div class="card-layout">
        <div class="card-art">${Game.looks.pieceHTML(name, artSize)}</div>
        <div>
          <h3>${name}</h3>${info ? `<div class="nick">The ${info.nick}</div>` : ''}
          <dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
          ${fact ? `<p>${fact}</p>` : ''}
        </div>
      </div>`;
  }

  function renderFind(name = Game.setup.lastFind()) {
    const isFound = Boolean(name && Game.setup.found[name]);
    findEl.hidden = !isFound; // nothing to show until the first find
    findEl.innerHTML = isFound ? cardHTML(name, 90) : '';
    Game.looks.paint(findEl);
  }

  // A place found for the first time in this look: stamp its slot and show its card.
  function showNewFind(name) {
    renderChart(name);
    renderFind(name);
    const slot = slotsEl.querySelector('.new');
    if (slot) slotsEl.scrollTop = slot.offsetTop - slotsEl.clientHeight / 2;
  }

  function openCard(name) {
    cardName = name;
    cardEl.innerHTML = cardHTML(name, 170);
    // Mid-round, the card doubles as the way to sweep a state off the board.
    clearBtn.hidden = Game.state.screen !== 'game' || tierOnBoard(name) === -1;
    Game.screens.openModal('fact-modal');
    Game.looks.paint(cardEl); // once it's showing, so the art is sized to fit
    Game.achievements.note('card', { name });
  }

  function tierOnBoard(name) {
    const tier = Game.state.TIERS.findIndex(t => t.name === name);
    return Matter.Composite.allBodies(Game.physics.engine.world).some(b => b.gameTier === tier) ? tier : -1;
  }

  // Sweeps every piece of one state off the board. It stays found.
  function clearStateFromBoard(tierIndex, isSmallest = false) {
    const engine = Game.physics.engine;
    const toRemove = Matter.Composite.allBodies(engine.world).filter(b => b.gameTier === tierIndex);
    if (toRemove.length === 0) return;
    Matter.Composite.remove(engine.world, toRemove);
    Game.achievements.note('clear', { pieces: toRemove, tier: tierIndex, isSmallest });

    const popCount = Math.min(toRemove.length, 10);
    for (let i = 0; i < popCount; i++) {
      const delay = i * (30 + Math.random() * 45);
      const pitch = 0.85 + Math.random() * 0.4;
      setTimeout(() => Game.audio.playPopSound(pitch), delay);
    }

    Game.core.saveGameState();
  }

  slotsEl.addEventListener('click', (e) => {
    const slot = e.target.closest('[data-name]');
    if (slot) openCard(slot.dataset.name);
  });
  clearBtn.addEventListener('click', () => {
    const tier = tierOnBoard(cardName);
    Game.screens.closeModal('fact-modal');
    if (tier !== -1) clearStateFromBoard(tier);
  });

  return { renderChart, renderFind, showNewFind, openCard, clearStateFromBoard };
})();
