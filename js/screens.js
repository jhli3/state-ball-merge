// --- Screens and dialogs: home, setup, game, collection, pause, game over ---
Game.screens = (function() {
  const $ = id => document.getElementById(id);
  const { setup } = Game;
  const STEPS = [
    { name: 'Theme', title: 'Choose a theme', body: renderLookStep },
    { name: 'Mode', title: 'Choose a mode', body: renderModeStep },
    { name: 'Map', title: 'Choose a map', body: renderMapStep }
  ];
  let step = 0;
  let collectionCountry = setup.choice.country;
  let browsedLooks = new Set();
  let awardsFrom = 'home';
  let creditsTimer = null;

  // --- Navigation ---
  function show(id) {
    document.querySelectorAll('.modal.on').forEach(m => closeModal(m.id));
    const isLeavingSetup = Game.state.screen === 'setup' && id !== 'setup';
    Game.state.screen = id;
    if (isLeavingSetup) {
      if (id === 'home') Game.achievements.note('leftSetup');
      setup.cancel();
      Game.physics.rebuildBodies(); // a round waiting there may have a new theme
    }
    document.body.classList.toggle('shared-type', id !== 'home' && id !== 'game');
    if (id !== 'collection') Game.looks.endPreview();
    clearTimeout(creditsTimer);
    if (id === 'credits') creditsTimer = setTimeout(() => Game.achievements.note('readCredits'), 8000);
    document.querySelectorAll('.screen').forEach(s => s.classList.toggle('on', s.id === `${id}-screen`));
    render();
    sync();
    window.scrollTo(0, 0);
  }

  function openModals() {
    return Array.from(document.querySelectorAll('.modal.on'));
  }
  function hasLiveRound() {
    return !!Game.state.round && !Game.state.isGameOver;
  }

  // The board only runs, and only takes input, when it's what's on screen.
  function sync() {
    const isPlaying = Game.state.screen === 'game' && hasLiveRound() && openModals().length === 0;
    Game.state.isModalOpen = !isPlaying;
    Game.physics.setRunning(isPlaying);
    if (!isPlaying) Game.input.cancelHold();
    $('app').inert = openModals().length > 0; // keeps Tab inside the dialog
    Game.achievements.updatePopup();
  }

  const openers = {}; // what had focus before each dialog opened
  function openModal(id) {
    openers[id] = document.activeElement;
    $(id).classList.add('on');
    if (id === 'pause-modal' && hasLiveRound()) Game.achievements.note('pause');
    if (id === 'howto-modal') {
      Game.controls.render();
      Game.achievements.note('manual');
    }
    sync();
    const first = $(id).querySelector('.main:not([hidden])') || $(id).querySelector('button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeModal(id) {
    if (!$(id).classList.contains('on')) return;
    $(id).classList.remove('on');
    sync();
    const opener = openers[id];
    if (opener && opener.isConnected) {
      // Back in a live round, a focused button would swallow Space
      if (Game.state.isModalOpen) opener.focus({ preventScroll: true });
      else opener.blur();
    }
  }

  // Esc and the gamepad's B: close the top dialog, else step back.
  function back() {
    const top = openModals().pop();
    if (top) closeModal(top.id);
    else if (Game.state.screen === 'game') Game.state.isGameOver ? show('home') : openModal('pause-modal');
    else if (Game.state.screen === 'setup' && step > 0) goToStep(step - 1);
    else if (Game.state.screen === 'awards') show(awardsFrom);
    else if (Game.state.screen !== 'home') show('home');
  }
  function togglePause() {
    if ($('pause-modal').classList.contains('on')) closeModal('pause-modal');
    else if (!Game.state.isModalOpen) openModal('pause-modal');
  }

  // What gamepad focus moves around in (see input.js).
  function focusRoot() {
    const top = openModals().pop();
    if (top) return top;
    return Game.state.screen === 'game' && Game.state.isGameOver ? $('over') : $(`${Game.state.screen}-screen`);
  }

  function start() {
    setup.commit();
    const { mode, country, ladder, ending } = setup.choice;
    const round = { mode, country, ladder, ending };
    Game.core.startRound(round, setup.namesFor(round));
    show('game');
  }

  // --- Rendering ---
  // Some of the themes' fonts draw this dot off-center, so it gets its own
  function setDotted(id, text) {
    $(id).innerHTML = text.replaceAll(' · ', '<i class="dot"> · </i>');
  }

  function render() {
    const look = Game.looks.current();
    $('over').classList.toggle('on', Game.state.isGameOver);
    $('pause-looks').innerHTML = chips(Game.looks.LOOKS, look.id, 'look');
    ({ home: renderHome, setup: renderSetup, game: renderGame, collection: renderCollection, awards: renderAwards, credits() {} })[Game.state.screen]();
  }

  function chips(items, activeId, key) {
    return items.map(i => `<button type="button" data-${key}="${i.id}" aria-pressed="${i.id === activeId}">${i.name}</button>`).join('');
  }

  // [place in the ladder, x%, y%, tilt, width%] back to front
  const PILE = [[10, 52, 82, -8, 32], [8, 25, 88, 6, 26], [6, 79, 87, -14, 26], [9, 50, 54, 10, 23], [4, 24, 62, -4, 20], [3, 76, 60, 12, 20], [5, 36, 34, -10, 17], [2, 64, 34, 8, 14], [1, 48, 17, 0, 12]];

  function renderHome() {
    const look = Game.looks.current();
    $('tagline').textContent = look.tagline;
    setDotted('play-summary', `${look.name} · ${setup.title(setup.choice)}`);
    $('home-resume').hidden = !hasLiveRound();
    if (hasLiveRound()) setDotted('resume-summary', `${setup.title(Game.state.round)} · ${Game.state.currentScore.toLocaleString()} points`);
    const everywhere = Object.values(Game.config.COUNTRIES).flatMap(c => c.names);
    $('collection-summary').textContent = `${everywhere.filter(n => setup.found[n]).length} of ${everywhere.length} in this theme`;
    const { names } = Game.config.COUNTRIES[setup.choice.country];
    $('pile').innerHTML = PILE.map(([i, x, y, tilt, width], k) =>
      `<span style="left:${x}%;top:${y}%;width:${width}%;--tilt:${tilt}deg;--delay:${k * 70}ms">${Game.looks.pieceHTML(names[i], 110)}</span>`).join('');
    Game.looks.paint($('pile'));
  }

  function option(key, item, isActive, body) {
    return `<button type="button" class="opt" data-${key}="${item.id}" aria-pressed="${isActive}">${body}</button>`;
  }

  function renderLookStep() {
    const { choice } = setup;
    const active = Game.looks.current();
    const names = Game.config.COUNTRIES[choice.country].names;
    const sample = [names[0], names[4], names[8]];
    const isLocked = Game.physics.isFloatingMode(choice.mode);
    const cards = Game.looks.LOOKS.map(look => option('look', look, look === active,
      `<span class="swatch" data-swatch="${look.id}">${sample.map(n => Game.looks.pieceHTML(n, 60, look.id)).join('')}</span><b>${look.name}</b><span>${look.desc}</span>`)).join('');
    const shapes = active.shape !== 'marble' ? '' : `
      <h3 class="sub">Piece shape</h3>
      <div class="chips">${setup.SHAPES.map(s => `<button type="button" data-shape="${s.id}" aria-pressed="${s.id === (isLocked ? 'sphere' : choice.shape)}" ${isLocked ? 'disabled' : ''}>${s.name}</button>`).join('')}</div>
      ${isLocked ? `<p class="note">${setup.modeOf(choice.mode).name} always uses marbles.</p>` : ''}`;
    return `<div class="opts looks">${cards}</div>${shapes}`;
  }

  function renderModeStep() {
    const { choice } = setup;
    const usesLine = setup.modeOf(choice.mode).line;
    const cards = setup.MODES.map(m => option('mode', m, m.id === choice.mode,
      `<svg viewBox="0 0 44 44" fill="currentColor" aria-hidden="true">${m.icon}</svg><b>${m.name}</b><span>${m.desc}</span><span class="tag">${m.drop ? 'Drop from top' : 'Place anywhere'}</span>`)).join('');
    const hint = choice.ending === 'endless' ? ''
      : usesLine ? 'The round ends when the pile stays above the line.'
      : 'The round ends when the board gets too full.';
    // Only Flag marbles has shapes to lose
    const losesShape = Game.looks.current().shape === 'marble' && choice.shape !== 'sphere' && Game.physics.isFloatingMode(choice.mode);
    return `<div class="opts">${cards}</div>
      ${losesShape ? `<p class="note">${setup.modeOf(choice.mode).name} always uses marbles.</p>` : ''}
      <h3 class="sub">Ending</h3>
      <div class="chips">${chips([{ id: 'lose', name: 'Can lose' }, { id: 'endless', name: 'Endless' }], choice.ending, 'ending')}</div>
      ${hint && `<p class="note">${hint}</p>`}`;
  }

  function renderMapStep() {
    const { choice } = setup;
    const countries = Object.entries(Game.config.COUNTRIES).map(([id, c]) => ({ id, name: c.label }));
    const cards = setup.laddersFor(choice.country).map(l => {
      const names = setup.namesFor({ country: choice.country, ladder: l.id });
      const saysCount = /\d/.test(l.name); // "Smallest 11" needs no "11 pieces"
      return option('ladder', l, l.id === choice.ladder,
        `<b>${l.name}</b>${l.desc ? `<span>${l.desc}</span>` : ''}${saysCount ? '' : `<span class="tag">${names.length} pieces</span>`}`);
    }).join('');
    return `<h3 class="sub">Country</h3><div class="chips">${chips(countries, choice.country, 'country')}</div>
      <h3 class="sub">Ladder</h3><div class="opts">${cards}</div>`;
  }

  function renderSetup() {
    const { choice } = setup;
    const isLast = step === STEPS.length - 1;
    // Finished steps show what was picked, and can be reopened from here.
    const picked = [Game.looks.current().name, setup.modeOf(choice.mode).name];
    $('progress').innerHTML = STEPS.map((s, i) => `<li${i === step ? ' aria-current="step"' : ''}>${i < step
      ? `<button type="button" data-step="${i}" aria-label="${s.name}: ${picked[i]}"><i>✓</i>${picked[i]}</button>` : `<span><i>${i + 1}</i>${s.name}</span>`}</li>`).join('');
    $('step-title').textContent = STEPS[step].title;
    $('step-body').innerHTML = STEPS[step].body();
    Game.looks.paint($('step-body'));
    $('setup-back').hidden = step === 0;
    $('setup-next').hidden = isLast;
    if (!isLast) $('setup-next').textContent = `Next: ${STEPS[step + 1].name}`;
    $('setup-start').hidden = !isLast;
    $('setup-warning').hidden = !isLast || !hasLiveRound();
  }

  function goToStep(i) {
    step = i;
    render();
    window.scrollTo(0, 0);
    focusFirstOption();
  }

  // Each step starts on its first option, for mouse, keys and controller alike
  function focusFirstOption() {
    $('step-body').querySelector('button:not(:disabled)').focus({ preventScroll: true });
    Game.input.followFocus();
  }

  function renderGame() {
    const look = Game.looks.current();
    $('panel-title').textContent = look.panel;
    $('over-title').textContent = look.full;
    Game.core.refreshPanel();
    Game.chart.renderFind();
  }

  // Every piece there is in the open tab's look, which is a collection of its
  // own. Ones still to find are
  // grey shapes. Opening a tab only dresses this screen; it doesn't change the look
  // you play in.
  function renderCollection() {
    const { names } = Game.config.COUNTRIES[collectionCountry];
    const look = Game.looks.current();
    const countIn = lookId => names.filter(n => setup.foundIn(lookId)[n]).length;
    browsedLooks.add(look.id);
    if (browsedLooks.size === Game.looks.LOOKS.length) Game.achievements.note('browsedAll');
    $('collection-title').textContent = `${look.panel}: ${countIn(look.id)} of ${names.length} found`;
    $('collection-countries').innerHTML = chips(Object.entries(Game.config.COUNTRIES).map(([id, c]) => ({ id, name: c.label })), collectionCountry, 'country');
    $('collection-looks').innerHTML = Game.looks.LOOKS.map(l =>
      `<button type="button" data-look="${l.id}" aria-pressed="${l === look}">${Game.looks.pieceHTML(names[0], 30, l.id)}${l.name}<small>${countIn(l.id)} of ${names.length}</small></button>`).join('');
    $('collection-grid').innerHTML = names.map(n => setup.found[n]
      ? `<button type="button" class="citem" data-name="${n}">${Game.looks.pieceHTML(n)}<span>${n}</span></button>`
      : `<div class="citem missing">${Game.looks.pieceHTML(n, 60, '', true)}<span>${n}<span class="sr-only">, not found yet</span></span></div>`).join('');
    Game.looks.paint($('collection-screen'));
  }

  function renderAwards() {
    $('awards-back').textContent = awardsFrom === 'game' ? 'Back to game' : 'Home';
    Game.achievements.render();
  }

  function showGameOver() {
    $('over-text').textContent = `Score ${Game.state.currentScore.toLocaleString()}. You reached ${Game.state.TIERS[Math.max(...Game.state.unlockedSet)].name}.`;
    $('over').classList.add('on');
    sync();
    $('over-again').focus({ preventScroll: true });
  }

  function showSuccess() {
    const top = Game.state.TIERS[Game.state.TIERS.length - 1];
    const seconds = Math.floor((performance.now() - Game.state.gameStartTime) / 1000);
    const art = $('success-art');
    $('success-title').textContent = `You made it to ${top.name}!`;
    art.innerHTML = Game.looks.pieceHTML(top.name, 110);
    Game.looks.paint(art);
    setDotted('success-stats', `${Game.state.currentScore.toLocaleString()} points · ${Game.state.dropCount} drops · ${Game.state.mergeCount} merges · ${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`);
    openModal('success-modal');
  }

  // --- Wiring ---
  const on = (id, fn) => $(id).addEventListener('click', fn);
  // Clicks on a group of generated buttons: fn(value, button) for data-<key>
  function onChoose(id, key, fn) {
    on(id, e => {
      const btn = e.target.closest(`button[data-${key}]`);
      if (btn) fn(btn.dataset[key]);
    });
  }
  // Re-rendering replaces the pressed button, so put focus back on its twin
  function choose(key, changes) {
    return value => {
      changes(value);
      render();
      const twin = $('step-body').querySelector(`[data-${key}="${value}"]`);
      if (twin) twin.focus({ preventScroll: true });
    };
  }

  function openSetup() {
    step = 0;
    setup.begin();
    show('setup');
    focusFirstOption();
  }
  function openAwards() { awardsFrom = Game.state.screen; Game.achievements.note('visit'); show('awards'); }

  on('home-play', start);
  on('home-resume', () => {
    Game.achievements.note('resume');
    show('game');
  });
  on('home-setup', openSetup);
  on('home-collection', () => {
    collectionCountry = setup.choice.country;
    browsedLooks = new Set();
    show('collection');
  });
  on('home-awards', openAwards);
  on('game-awards', openAwards);
  on('awards-back', () => show(awardsFrom));
  on('home-howto', () => openModal('howto-modal'));
  on('home-credits', () => show('credits'));
  on('credits-back', () => show('home'));
  on('setup-home', () => show('home'));
  on('setup-start', start);
  on('setup-next', () => goToStep(step + 1));
  on('setup-back', () => goToStep(step - 1));
  on('collection-back', () => show('home'));
  on('game-home', () => show('home'));
  on('game-menu', () => openModal('pause-modal'));
  on('shake-btn', e => { Game.core.triggerShake(); e.currentTarget.blur(); });
  on('restart-btn', e => { e.currentTarget.blur(); Game.core.restartGame(); });
  on('over-again', () => Game.core.restartGame());
  on('over-home', () => show('home'));
  on('pause-resume', () => closeModal('pause-modal'));
  on('pause-howto', () => openModal('howto-modal'));
  on('pause-restart', () => Game.core.restartGame());
  on('success-restart', () => Game.core.restartGame());

  onChoose('progress', 'step', i => goToStep(Number(i)));
  onChoose('step-body', 'look', choose('look', id => Game.looks.apply(id)));
  onChoose('step-body', 'shape', choose('shape', id => Game.looks.setShape(id)));
  onChoose('step-body', 'mode', choose('mode', mode => setup.set({ mode })));
  onChoose('step-body', 'ending', choose('ending', ending => setup.set({ ending })));
  onChoose('step-body', 'country', choose('country', country => setup.set({ country })));
  onChoose('step-body', 'ladder', id => {
    if (setup.laddersFor(setup.choice.country).find(l => l.id === id).names) choose('ladder', ladder => setup.set({ ladder }))(id);
    else Game.picker.open();
  });
  onChoose('pause-looks', 'look', id => {
    Game.looks.apply(id);
    $('pause-looks').querySelector(`[data-look="${id}"]`).focus({ preventScroll: true });
  });
  onChoose('collection-looks', 'look', id => {
    Game.looks.preview(id);
    $('collection-looks').querySelector(`[data-look="${id}"]`).focus({ preventScroll: true });
  });
  onChoose('collection-countries', 'country', id => {
    collectionCountry = id;
    Game.achievements.note('abroad', { country: id });
    render();
    $('collection-countries').querySelector(`[data-country="${id}"]`).focus({ preventScroll: true });
  });
  onChoose('collection-grid', 'name', name => Game.chart.openCard(name));

  // Close buttons, and clicks on the dimmed area around a dialog
  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal || e.target.closest('[data-close]')) closeModal(modal.id);
    });
  });

  return { show, refresh: render, openModal, closeModal, back, togglePause, focusRoot, showGameOver, showSuccess };
})();
