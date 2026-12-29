// --- Pick states: the dialog behind the Pick ladder on the Map step ---
Game.picker = (function() {
  const country = () => Game.config.COUNTRIES[Game.setup.choice.country];
  const modalGrid = document.getElementById('modal-grid');
  const modalSelectedCount = document.getElementById('modal-selected-count');
  const modalWarning = document.getElementById('modal-warning');
  const applyStatesBtn = document.getElementById('apply-states-btn');

  let pendingSelection = new Set();

  function refreshModalFooter() {
    modalSelectedCount.textContent = `${pendingSelection.size} selected`;
    const tooFew = pendingSelection.size < Game.config.MIN_SELECTED_STATES;
    applyStatesBtn.disabled = tooFew;
    const noun = country().nounPlural.toLowerCase();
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
    country().names.forEach(name => {
      const fileName = Game.config.fileNameFor(name);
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

  function open() {
    document.getElementById('state-modal-title').textContent = `Pick ${country().nounPlural.toLowerCase()}`;
    pendingSelection = new Set(Game.config.loadSelectedStateNames(Game.setup.choice.country));
    buildPresetButtons();
    buildStateModalGrid();
    Game.screens.openModal('state-modal');
  }

  document.getElementById('select-all-btn').addEventListener('click', () => {
    pendingSelection = new Set(country().names);
    buildStateModalGrid();
  });

  document.getElementById('select-none-btn').addEventListener('click', () => {
    pendingSelection = new Set();
    buildStateModalGrid();
  });

  // Rebuilt on open, since each country has its own regions.
  const presetsRow = document.getElementById('modal-presets');

  function buildPresetButtons() {
    presetsRow.querySelectorAll('.preset-btn').forEach(btn => btn.remove());
    Object.entries(country().regions).forEach(([region, names]) => {
      const btn = document.createElement('button');
      btn.className = 'preset-btn';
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
    const { choice } = Game.setup;
    Game.config.saveSelectedStateNames(choice.country, pendingSelection);
    Game.setup.set({ ladder: Game.setup.laddersFor(choice.country).find(l => !l.names).id });
    Game.screens.closeModal('state-modal');
    Game.screens.refresh();
  });

  return { open };
})();
