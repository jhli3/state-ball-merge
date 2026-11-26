// --- UI: viewport fit, country picker, Choose States modal, success screen, how-to modal ---
Game.ui = (function() {
  // --- Fit whole layout inside the viewport ---
  const appLayout = document.querySelector('.app-layout');

  function fitToViewport() {
    appLayout.style.transform = 'scale(1)';
    const rect = appLayout.getBoundingClientRect();
    const scale = Math.min(1, window.innerWidth / rect.width, window.innerHeight / rect.height) * 0.98;
    appLayout.style.transform = `scale(${scale})`;
  }

  window.addEventListener('resize', fitToViewport);
  fitToViewport();

  // --- Choose States Modal ---
  const modalBackdrop = document.getElementById('state-modal-backdrop');
  const modalGrid = document.getElementById('modal-grid');
  const modalSelectedCount = document.getElementById('modal-selected-count');
  const modalWarning = document.getElementById('modal-warning');
  const applyStatesBtn = document.getElementById('apply-states-btn');

  let pendingSelection = new Set(Game.state.selectedStateNames);

  function refreshModalFooter() {
    modalSelectedCount.textContent = `${pendingSelection.size} selected`;
    const tooFew = pendingSelection.size < Game.config.MIN_SELECTED_STATES;
    applyStatesBtn.disabled = tooFew;
    const noun = Game.config.activeCountry().nounPlural.toLowerCase();
    modalWarning.textContent = tooFew ? `Select at least ${Game.config.MIN_SELECTED_STATES} ${noun}` : '';
  }

  // Click-and-drag bulk select/deselect: mousedown on an item toggles it and starts
  // a drag "paint" of that same checked value onto every item the pointer enters.
  let isDragSelecting = false;
  let dragSelectValue = true;

  function setItemChecked(item, name, checked) {
    if (checked) pendingSelection.add(name);
    else pendingSelection.delete(name);
    item.classList.toggle('checked', checked);
    item.querySelector('input').checked = checked;
    refreshModalFooter();
  }

  function buildStateModalGrid() {
    modalGrid.innerHTML = '';
    Game.config.activeCountry().names.forEach(name => {
      const fileName = name.toLowerCase().replace(/ /g, '_') + '.svg';
      const isChecked = pendingSelection.has(name);

      const item = document.createElement('div');
      item.className = `modal-state-item ${isChecked ? 'checked' : ''}`;
      item.tabIndex = 0;
      item.innerHTML = `
        <input type="checkbox" tabindex="-1" ${isChecked ? 'checked' : ''} />
        <div class="modal-state-flag" style="background-image: url('assets/${fileName}');"></div>
        <span class="modal-state-name">${name}</span>
      `;

      item.addEventListener('mousedown', (e) => {
        e.preventDefault();
        isDragSelecting = true;
        dragSelectValue = !pendingSelection.has(name);
        setItemChecked(item, name, dragSelectValue);
      });

      item.addEventListener('mouseenter', () => {
        if (isDragSelecting) setItemChecked(item, name, dragSelectValue);
      });

      // Keyboard (Enter/Space) support alongside the gamepad's own activation
      // hook below — both toggle the same way a click would.
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setItemChecked(item, name, !pendingSelection.has(name));
        }
      });

      // Consumed by the gamepad focus system (input.js) — these tiles are
      // divs, not buttons, so a plain .click() wouldn't toggle them.
      item._gamepadActivate = () => setItemChecked(item, name, !pendingSelection.has(name));

      modalGrid.appendChild(item);
    });
    refreshModalFooter();
  }

  window.addEventListener('mouseup', () => { isDragSelecting = false; });

  function openStateModal() {
    closeSettingsModal();
    Game.input.cancelHold();
    pendingSelection = new Set(Game.state.selectedStateNames);
    buildStateModalGrid();
    modalBackdrop.classList.add('open');
    Game.state.isModalOpen = true;
  }

  function closeStateModal() {
    modalBackdrop.classList.remove('open');
    Game.state.isModalOpen = false;
  }

  document.getElementById('customize-btn').addEventListener('click', openStateModal);
  document.getElementById('modal-close-btn').addEventListener('click', closeStateModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeStateModal();
  });

  document.getElementById('select-all-btn').addEventListener('click', () => {
    pendingSelection = new Set(Game.config.activeCountry().names);
    buildStateModalGrid();
  });

  document.getElementById('select-none-btn').addEventListener('click', () => {
    pendingSelection = new Set();
    buildStateModalGrid();
  });

  // Rebuilt per country (see applyCountryLabels) since each one has its own
  // regions.
  const presetsRow = document.getElementById('modal-presets');

  function buildPresetButtons() {
    presetsRow.querySelectorAll('.preset-btn').forEach(btn => btn.remove());
    Object.entries(Game.config.activeCountry().regions).forEach(([region, names]) => {
      const btn = document.createElement('button');
      btn.className = 'modal-toolbar-btn preset-btn';
      btn.textContent = region;
      btn.addEventListener('click', () => {
        pendingSelection = new Set(names);
        buildStateModalGrid();
      });
      presetsRow.appendChild(btn);
    });
  }

  applyStatesBtn.addEventListener('click', () => {
    if (pendingSelection.size < Game.config.MIN_SELECTED_STATES) return;
    Game.state.selectedStateNames = new Set(pendingSelection);
    Game.config.saveSelectedStateNames(Game.state.selectedStateNames);
    Game.core.resetGame(Game.config.selectedNamesInOrder());
    closeStateModal();
  });

  // --- Country picker (Settings) ---
  // Switching country swaps in that country's own remembered selection and
  // restarts right away (banking the current score to the leaderboard, the
  // same as any restart) — a board of U.S. marbles can't carry over into a
  // Canadian tier list. Every shape mode keeps working unchanged: flags,
  // edge colors and outlines are all looked up by name, and both countries'
  // names live side by side in those tables.
  const countryPicker = document.getElementById('country-picker');

  Object.entries(Game.config.COUNTRIES).forEach(([key, country]) => {
    const btn = document.createElement('button');
    btn.className = 'picker-option';
    btn.type = 'button';
    btn.dataset.country = key;
    btn.innerHTML = `
      <span class="picker-option-icon">${country.emoji}</span>
      <span class="picker-option-name">${country.label}</span>
    `;
    btn.addEventListener('click', () => setCountry(key));
    countryPicker.appendChild(btn);
  });

  function setCountry(key) {
    if (key === Game.state.country) return;
    Game.state.country = key;
    Game.config.saveCountry(key);
    Game.state.selectedStateNames = Game.config.loadSelectedStateNames(key);
    refreshCountryUI();
    Game.core.resetGame(Game.config.selectedNamesInOrder());
  }

  // Everything whose wording or contents depends on the active country.
  function refreshCountryUI() {
    const country = Game.config.activeCountry();
    countryPicker.querySelectorAll('.picker-option').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.country === Game.state.country);
    });
    document.querySelector('#customize-btn .btn-label').textContent = `Choose ${country.nounPlural}`;
    document.getElementById('state-modal-title').textContent = `Choose ${country.nounPlural}`;
    document.getElementById('shape-outline-name').textContent = country.noun;
    buildPresetButtons();
  }

  refreshCountryUI();

  // --- Success Screen ---
  const successBackdrop = document.getElementById('success-modal-backdrop');

  function formatElapsed(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2, '0')}`;
  }

  function showSuccessScreen() {
    const finalTier = Game.state.TIERS[Game.state.TIERS.length - 1];

    document.getElementById('success-state-name').textContent = finalTier.name;
    const flagEl = document.getElementById('success-flag');
    flagEl.style.backgroundImage = `url('assets/${finalTier.fileName}')`;
    flagEl.style.backgroundColor = finalTier.color;

    const elapsed = formatElapsed(performance.now() - Game.state.gameStartTime);
    const scoreLine = Game.state.currentScore >= Game.state.highScore
      ? `${Game.state.currentScore.toLocaleString()} pts (new best!)`
      : `${Game.state.currentScore.toLocaleString()} pts`;
    document.getElementById('success-stats').textContent =
      `${scoreLine} · ${Game.state.dropCount} drops · ${Game.state.mergeCount} merges · ${Game.state.unlockedSet.size}/${Game.state.TIERS.length} discovered · ${elapsed}`;

    Game.input.cancelHold();

    successBackdrop.classList.add('open');
    Game.state.isModalOpen = true;
  }

  function closeSuccessScreen() {
    successBackdrop.classList.remove('open');
    Game.state.isModalOpen = false;
  }

  document.getElementById('success-continue-btn').addEventListener('click', closeSuccessScreen);
  document.getElementById('success-restart-btn').addEventListener('click', () => Game.core.restartGame());

  // --- How to Play Modal ---
  const howtoBackdrop = document.getElementById('howto-modal-backdrop');

  function openHowToModal() {
    closeSettingsModal();
    Game.input.cancelHold();
    howtoBackdrop.classList.add('open');
    Game.state.isModalOpen = true;
  }

  function closeHowToModal() {
    howtoBackdrop.classList.remove('open');
    Game.state.isModalOpen = false;
  }

  document.getElementById('howto-btn').addEventListener('click', openHowToModal);
  document.getElementById('howto-close-btn').addEventListener('click', closeHowToModal);

  howtoBackdrop.addEventListener('click', (e) => {
    if (e.target === howtoBackdrop) closeHowToModal();
  });

  // --- Settings Modal (hub for How to Play, Ambient, Shape, Mode, Choose States) ---
  const settingsBackdrop = document.getElementById('settings-modal-backdrop');

  function openSettingsModal() {
    Game.input.cancelHold();
    settingsBackdrop.classList.add('open');
    Game.state.isModalOpen = true;
  }

  function closeSettingsModal() {
    settingsBackdrop.classList.remove('open');
    Game.state.isModalOpen = false;
  }

  document.getElementById('settings-btn').addEventListener('click', openSettingsModal);
  document.getElementById('settings-close-btn').addEventListener('click', closeSettingsModal);

  settingsBackdrop.addEventListener('click', (e) => {
    if (e.target === settingsBackdrop) closeSettingsModal();
  });

  return {
    fitToViewport,
    refreshCountryUI,
    openStateModal,
    closeStateModal,
    showSuccessScreen,
    closeSuccessScreen,
    openHowToModal,
    closeHowToModal,
    openSettingsModal,
    closeSettingsModal
  };
})();
