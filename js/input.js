// --- Input: mouse, touch, keyboard, hold-to-stream, gamepad ---
Game.input = (function() {
  const canvas = Game.physics.canvas;

  function toCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (Game.physics.WIDTH / rect.width),
      y: (e.clientY - rect.top) * (Game.physics.HEIGHT / rect.height)
    };
  }

  // Classic mode only needs the X half of this (aimY sits unused at
  // whatever default it started at) — space/particle modes place freely, so
  // it tracks the full pointer position.
  function aimAt(e) {
    const pos = toCanvasCoords(e);
    const radius = Game.physics.marbleRadius(Game.state.TIERS[Game.state.currentTier]);
    Game.state.aimX = Game.physics.clampAimX(pos.x, radius);
    Game.state.aimY = Game.physics.clampAimY(pos.y, radius);
  }
  canvas.addEventListener('pointermove', (e) => {
    // With two fingers down it's a gesture, not aiming
    if (!Game.state.isModalOpen && gesture !== 'two' && gesture !== 'done') aimAt(e);
  });

  // Classic, bouncy and chaos all drop from the fixed top chute; the floating modes
  // (space/particle/orbit/poles) place the marble at rest wherever
  // aimX/aimY currently point, and let their own forces (physics.js) carry
  // it from there — no velocity involved. Every input path below (click,
  // hold-to-stream, Shift, gamepad) goes through this one dispatcher instead
  // of calling dropMarble directly, so every floating mode gets the exact
  // same controls for free.
  function fireCurrent() {
    if (Game.physics.isFloatingMode(Game.state.marbleMode)) {
      Game.core.placeMarble(Game.state.aimX, Game.state.aimY);
    } else {
      Game.core.dropMarble();
    }
  }

  // --- Press-and-hold streaming (Shift key or mouse/pointer held down) ---
  // The longer you hold, the faster it fires — ramping from the normal
  // cooldown down to a capped minimum, so it speeds up but never runs away.
  let holdSources = new Set();
  let holdTimer = null;
  let holdStartTime = 0;

  const DROP_COOLDOWN_BASE = 380;
  const DROP_COOLDOWN_MIN = 90;
  const HOLD_ACCEL_RAMP_MS = 3000; // time held before hitting max speed

  function currentDropCooldown() {
    if (holdSources.size === 0) return DROP_COOLDOWN_BASE;
    const held = performance.now() - holdStartTime;
    const t = Math.min(1, held / HOLD_ACCEL_RAMP_MS);
    const eased = t * t; // ease-in so the speed-up feels like it's building momentum
    return DROP_COOLDOWN_BASE - (DROP_COOLDOWN_BASE - DROP_COOLDOWN_MIN) * eased;
  }

  function scheduleNextHoldDrop() {
    if (holdSources.size === 0) return;
    holdTimer = setTimeout(() => {
      fireCurrent();
      scheduleNextHoldDrop();
    }, currentDropCooldown());
  }

  // `source`: 'mouse', 'touch', 'gamepad' or a key's code
  function startHold(source) {
    const wasIdle = holdSources.size === 0;
    holdSources.add(source);
    if (wasIdle) {
      holdStartTime = performance.now();
      Game.achievements.note('fire', { source });
      fireCurrent();
      scheduleNextHoldDrop();
    }
  }

  function stopHold(source) {
    holdSources.delete(source);
    if (holdSources.size === 0 && holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  // Used by modal-opening code elsewhere so a hold in progress doesn't keep
  // streaming in the background while a dialog is up.
  function cancelHold() {
    clearTimeout(restTimer);
    if (gesture) gesture = 'done';
    holdSources.clear();
    if (holdTimer) {
      clearTimeout(holdTimer);
      holdTimer = null;
    }
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      Game.screens.back();
      return;
    }
    if (Game.state.isModalOpen || e.ctrlKey || e.metaKey || e.altKey) return;
    // Let a focused button have its own Space and Enter
    if ((e.code === 'Space' || e.key === 'Enter') && e.target.closest('button')) return;

    const radius = Game.physics.marbleRadius(Game.state.TIERS[Game.state.currentTier]);
    const step = 20;

    if (e.key === 'Shift' || e.code === 'Space') {
      e.preventDefault();
      if (!e.repeat) startHold(e.code);
    } else if (e.key.toLowerCase() === 'x') {
      if (!e.repeat) Game.core.triggerShake();
    } else if (e.key.toLowerCase() === 's') {
      if (!e.repeat) Game.looks.cycle();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      Game.state.aimX = Game.physics.clampAimX(Game.state.aimX - step, radius);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      Game.state.aimX = Game.physics.clampAimX(Game.state.aimX + step, radius);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      // Only meaningful in space/particle mode's free 2D placement —
      // harmless no-op effect in classic mode, where aimY isn't read for
      // anything.
      Game.state.aimY = Game.physics.clampAimY(Game.state.aimY - step, radius);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      Game.state.aimY = Game.physics.clampAimY(Game.state.aimY + step, radius);
    } else if (e.key.toLowerCase() === 'r') {
      e.preventDefault();
      Game.core.restartGame();
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      // Keyboard equivalent of the gamepad's D-pad-left binding below —
      // "Backspace" so it works with the key labeled delete on a Mac
      // keyboard (which reports as Backspace, not Delete) as well as a
      // full-size keyboard's forward-delete key.
      e.preventDefault();
      Game.core.deleteSmallestMarbles();
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.key === 'Shift' || e.code === 'Space') stopHold(e.code);
  });

  window.addEventListener('blur', () => {
    cancelHold();
  });

  canvas.addEventListener('pointerdown', (e) => {
    if (Game.state.isModalOpen || e.button !== 0 || e.pointerType !== 'mouse') return;
    aimAt(e);
    startHold('mouse');
  });

  window.addEventListener('pointerup', () => stopHold('mouse'));
  window.addEventListener('pointercancel', () => stopHold('mouse'));

  // --- Touch ---
  // One finger: slide to aim, lift to drop, or rest it to stream. Two fingers:
  // tap to shake, swipe left to clear the smallest pieces. A pen counts as a
  // finger.
  const REST_MS = 450; // finger still this long: start streaming
  const SLIDE_PX = 10; // moving more than this is aiming, not resting
  const TWO_FINGER_TAP_MS = 350;
  const TWO_FINGER_SWIPE_PX = 60;
  const fingers = new Map(); // pointerId: { startX, startY, x, y }
  let gesture = null; // 'aim' | 'stream' | 'two' | 'done', until every finger is up
  let gestureStart = 0;
  let restTimer = null;

  function endGesture() {
    clearTimeout(restTimer);
    stopHold('touch');
    gesture = 'done';
  }

  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' || Game.state.isModalOpen) return;
    fingers.set(e.pointerId, { startX: e.clientX, startY: e.clientY, x: e.clientX, y: e.clientY });
    if (fingers.size === 1) {
      aimAt(e);
      gesture = 'aim';
      gestureStart = performance.now();
      restTimer = setTimeout(() => {
        gesture = 'stream';
        startHold('touch');
      }, REST_MS);
    } else if (fingers.size === 2 && gesture === 'aim') {
      clearTimeout(restTimer);
      gesture = 'two';
    } else endGesture();
  });

  canvas.addEventListener('pointermove', (e) => {
    const finger = fingers.get(e.pointerId);
    if (!finger) return;
    finger.x = e.clientX;
    finger.y = e.clientY;
    if (Math.hypot(finger.x - finger.startX, finger.y - finger.startY) > SLIDE_PX) clearTimeout(restTimer);
    if (gesture === 'two' && [...fingers.values()].every(f => f.startX - f.x > TWO_FINGER_SWIPE_PX)) {
      endGesture();
      Game.core.deleteSmallestMarbles();
    }
  });

  window.addEventListener('pointerup', (e) => {
    const finger = fingers.get(e.pointerId);
    if (!finger) return;
    if (gesture === 'aim' && !Game.state.isModalOpen) {
      endGesture();
      aimAt(e);
      Game.achievements.note('fire', { source: 'touch' });
      fireCurrent();
    } else if (gesture === 'two') {
      const isTap = performance.now() - gestureStart < TWO_FINGER_TAP_MS
        && [...fingers.values()].every(f => Math.hypot(f.x - f.startX, f.y - f.startY) < SLIDE_PX * 2);
      if (isTap) {
        endGesture();
        Game.core.triggerShake();
      } else if (fingers.size === 1) endGesture();
    } else endGesture();
    fingers.delete(e.pointerId);
    if (fingers.size === 0) gesture = null;
  });

  // The system took over (an edge swipe, an app switch): drop nothing
  window.addEventListener('pointercancel', (e) => {
    if (!fingers.delete(e.pointerId)) return;
    endGesture();
    if (fingers.size === 0) gesture = null;
  });

  // A finger has nothing to hover with, and would leave the last button it
  // touched looking hovered. A mouse or trackpad turns hover back on.
  function noteHover(e) {
    document.body.classList.toggle('can-hover', e.pointerType === 'mouse');
  }
  window.addEventListener('pointermove', noteHover, true);
  window.addEventListener('pointerdown', noteHover, true);
  document.addEventListener('touchstart', () => {}, { passive: true }); // Safari only shows :active with a listener

  // --- Gamepad menu navigation ---
  // Everything a mouse can click also needs to be reachable from a switch
  // controller, so we drive a virtual focus cursor over the same buttons
  // and modal contents a mouse would hit. Navigation is spatial (nearest
  // focusable element in the pressed direction, by on-screen position)
  // rather than assuming any fixed grid/list shape, so it keeps working as
  // the state-picker grid reflows at different widths.
  // Includes Collection pieces still to find: they do nothing, but moving
  // through them is how a controller scrolls the page.
  const FOCUSABLE_SELECTOR = 'button:not(:disabled), [tabindex="0"], .citem';
  let gamepadFocusEl = null;

  // The game itself is played with dedicated buttons (Y, +, -, stick), so
  // there's nothing to focus while a round is live and the stick stays
  // dedicated to aiming. Everywhere else, focus moves within whatever is on
  // top: a dialog, the game over panel, or the current screen.
  function getFocusRoots() {
    return [Game.screens.focusRoot()];
  }

  function getFocusableEls() {
    const els = [];
    getFocusRoots().filter(Boolean).forEach(root => {
      root.querySelectorAll(FOCUSABLE_SELECTOR).forEach(el => {
        if (el.offsetParent !== null) els.push(el);
      });
    });
    return els;
  }

  function setGamepadFocus(el, shouldScroll = true) {
    if (gamepadFocusEl) gamepadFocusEl.classList.remove('gamepad-focused');
    gamepadFocusEl = el;
    if (el) {
      el.classList.add('gamepad-focused');
      if (shouldScroll) el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function clearGamepadFocus() {
    setGamepadFocus(null);
  }

  // Left and right step along the row, then carry on to the next or previous
  // one like reading a page, so they never stick or leap somewhere unrelated.
  // Up and down take the closest thing that way, favoring what's lined up.
  // Returns false when there's nothing that way.
  function moveGamepadFocus(dir) {
    const els = getFocusableEls();
    if (els.length === 0) return false;

    if (!gamepadFocusEl || !els.includes(gamepadFocusEl)) {
      setGamepadFocus(els[0]);
      return true;
    }

    const cur = gamepadFocusEl.getBoundingClientRect();
    const midX = r => r.left + r.width / 2;
    const midY = r => r.top + r.height / 2;
    const isSideways = dir === 'left' || dir === 'right';
    let best = null;
    let bestScore = Infinity;

    els.forEach(el => {
      if (el === gamepadFocusEl) return;
      const r = el.getBoundingClientRect();
      // Has to lie fully past the current center: a wide button above isn't
      // "right" of a narrow one just because its middle is.
      const isPast = { right: r.left > midX(cur), left: r.right < midX(cur), down: r.top > midY(cur), up: r.bottom < midY(cur) }[dir];
      if (!isPast) return;

      let score;
      if (isSideways) {
        if (r.top >= cur.bottom || r.bottom <= cur.top) return; // another row
        score = Math.abs(midX(r) - midX(cur)) + Math.abs(midY(r) - midY(cur)) * 0.1;
      } else {
        // Drift is the gap between the two elements' edges, so a wide button
        // counts as lined up with everything directly under it. Sharing a left
        // edge or a middle settles ties.
        const gap = Math.max(0, r.left - cur.right, cur.left - r.right);
        score = Math.abs(midY(r) - midY(cur)) + (gap > 0 ? 200 + gap * 2.2 : 0)
          + Math.min(Math.abs(r.left - cur.left), Math.abs(midX(r) - midX(cur))) * 0.1;
      }
      if (score < bestScore) { bestScore = score; best = el; }
    });

    if (!best && isSideways) best = els[els.indexOf(gamepadFocusEl) + (dir === 'right' ? 1 : -1)];
    if (best) setGamepadFocus(best);
    return Boolean(best);
  }

  // Activating a focused element normally just clicks it, but the
  // state-picker grid tiles are plain divs with their own toggle logic
  // (see ui.js) — they stash that logic on the element itself so this stays
  // a single, generic entry point.
  function activateGamepadFocus() {
    if (!gamepadFocusEl) return;
    if (typeof gamepadFocusEl._gamepadActivate === 'function') gamepadFocusEl._gamepadActivate();
    else {
      gamepadFocusEl.focus({ preventScroll: true }); // so closing a dialog comes back here
      gamepadFocusEl.click();
    }
  }

  // --- Gamepad support (Switch Pro Controller / paired Joy-Cons) ---
  // Chrome/Edge expose these over Bluetooth or USB as a standard-mapping
  // gamepad once a button is pressed, so no extra library is needed. The
  // Gamepad API only fires connect/disconnect events (no press events), so
  // button state has to be polled every frame and diffed against the last
  // frame to detect edges (just-pressed / just-released).
  let activeGamepadIndex = null;
  let gamepadPrevButtons = [];
  const GAMEPAD_STICK_DEADZONE = 0.25;
  const GAMEPAD_AIM_SPEED = 9; // px/frame at full stick deflection, ~matches held-arrow-key speed

  // --- Holding a direction in menus ---
  // The first push moves once, then a held direction repeats and speeds up.
  // Where there's nothing left to move to (Achievements, Credits, the foot of a
  // page), up and down scroll instead.
  const REPEAT_DELAY = 320, REPEAT_SLOW = 110, REPEAT_FAST = 45, FAST_AFTER = 1000; // ms
  const SCROLL_SPEED = 1.1; // px per ms
  let held = null; // { dir, age, nextAt, lastAt, isScrolling, isSpent }

  const STICK_PUSH = 0.35, STICK_RELEASE = 0.2, STICK_TURN = 1.8;
  let stickDir = null;

  function menuDirection(pad) {
    const button = [['up', 12], ['down', 13], ['left', 14], ['right', 15]].find(([, i]) => pad.buttons[i] && pad.buttons[i].pressed);
    if (button) return button[0];
    // A stick rarely goes perfectly straight or all the way, so a light push
    // counts, and once it's going one way it takes a clear turn or a near
    // release to change that.
    const x = pad.axes[0] || 0, y = pad.axes[1] || 0;
    const isStickHeld = stickDir !== null;
    const wasVertical = stickDir === 'up' || stickDir === 'down';
    if (Math.max(Math.abs(x), Math.abs(y)) <= (isStickHeld ? STICK_RELEASE : STICK_PUSH)) return stickDir = null;
    const lean = !isStickHeld ? 1 : wasVertical ? STICK_TURN : 1 / STICK_TURN;
    const isVertical = Math.abs(y) * lean >= Math.abs(x);
    return stickDir = isVertical ? (y < 0 ? 'up' : 'down') : (x < 0 ? 'left' : 'right');
  }

  function scrollMenu(distance) {
    const root = Game.screens.focusRoot();
    const box = root.classList.contains('modal') ? root.firstElementChild : document.scrollingElement;
    box.scrollTop += distance;
  }

  function followHeldDirection(dir) {
    const now = performance.now();
    if (!dir) { held = null; return; }
    if (!held || held.dir !== dir) held = { dir, age: 0, nextAt: 0, lastAt: now };
    if (held.isSpent) return;

    // Capped, so a stutter can't turn a quick press into a hold
    const elapsed = Math.min(50, now - held.lastAt);
    held.age += elapsed;
    held.lastAt = now;

    if (held.isScrolling) {
      scrollMenu((dir === 'up' ? -1 : 1) * SCROLL_SPEED * elapsed);
    } else if (held.age >= held.nextAt) {
      const hasMoved = moveGamepadFocus(dir);
      held.isScrolling = !hasMoved && (dir === 'up' || dir === 'down');
      held.nextAt = held.age + (held.age === 0 ? REPEAT_DELAY : held.age < FAST_AFTER ? REPEAT_SLOW : REPEAT_FAST);
    }
  }

  // Whichever was used last, mouse and keys or controller, gets to show what
  // it's on (see "Hover" in styles.css).
  function setUsingGamepad(isOn) {
    document.body.classList.toggle('using-gamepad', isOn);
  }
  // A mouse left resting on a button doesn't count as pointing at it until it
  // moves again, so the highlight can go to what has focus.
  function setMouseStill(isStill) {
    document.body.classList.toggle('mouse-still', isStill);
  }
  // For a screen that has just put focus somewhere new
  function followFocus() {
    clearGamepadFocus(); // the next poll picks up the focused element
    setMouseStill(true);
  }
  window.addEventListener('keydown', () => { setUsingGamepad(false); setMouseStill(true); }, true);
  window.addEventListener('pointerdown', () => setUsingGamepad(false), true);
  window.addEventListener('pointermove', (e) => {
    // Browsers also send a move when the page scrolls under a still mouse
    if (e.movementX || e.movementY) { setUsingGamepad(false); setMouseStill(false); }
  }, true);

  window.addEventListener('gamepadconnected', (e) => {
    activeGamepadIndex = e.gamepad.index;
  });

  window.addEventListener('gamepaddisconnected', (e) => {
    if (e.gamepad.index === activeGamepadIndex) {
      activeGamepadIndex = null;
      stopHold('gamepad');
      clearGamepadFocus();
    }
  });

  window.addEventListener('blur', () => {
    clearGamepadFocus();
  });

  function pollGamepad() {
    requestAnimationFrame(pollGamepad);
    if (!navigator.getGamepads) return;

    const pads = navigator.getGamepads();
    const pad = (activeGamepadIndex !== null && pads[activeGamepadIndex])
      ? pads[activeGamepadIndex]
      : Array.prototype.find.call(pads, p => p);
    if (!pad) return;
    activeGamepadIndex = pad.index;

    const prev = gamepadPrevButtons;
    const isPressed = (i) => !!(pad.buttons[i] && pad.buttons[i].pressed);
    const justPressed = (i) => isPressed(i) && !prev[i];

    const wasUsingGamepad = document.body.classList.contains('using-gamepad');
    const direction = menuDirection(pad);
    if (direction || pad.buttons.some(b => b.pressed)) Game.achievements.noteActive();
    if (!wasUsingGamepad && (direction || pad.buttons.some((b, i) => justPressed(i)))) setUsingGamepad(true);

    const modalOpen = Game.state.isModalOpen;
    // Neither a menu nor a round yet: the page is still loading
    if (!modalOpen && !Game.state.round) return;

    if (!modalOpen) {
      // Nothing to focus mid-round — Shake/Restart/Menu are
      // reachable only via their own buttons (Y/+/-) below, never via
      // D-pad/stick navigation, so the stick stays exclusively dedicated to
      // aiming. This also drops any focus left over from a modal that closed
      // through a path that didn't clear it (e.g. a mouse click elsewhere).
      if (gamepadFocusEl) clearGamepadFocus();
      // A stick still held from aiming shouldn't move a menu that opens over it
      held = direction && { dir: direction, isSpent: true };
    } else {
      // A screen or dialog grabs focus as soon as it's open (however it was opened) so
      // there's always something highlighted to act on, instead of requiring
      // a direction press first.
      if (!gamepadFocusEl || !getFocusableEls().includes(gamepadFocusEl)) {
        const els = getFocusableEls();
        // Picking an option redraws its group and focuses the new copy, so stay
        // with that. Otherwise start on the main action, so A keeps moving
        // forward through Setup.
        if (els.length) setGamepadFocus(els.find(el => el === document.activeElement) || els.find(el => el.classList.contains('main')) || els[0], false);
      }

      // D-pad and the left stick drive menu focus only while a modal is
      // open — this is the sole role the stick plays outside of aiming.
      followHeldDirection(direction);
    }

    // A: activate the focused control if there is one, otherwise fire (held
    // for a stream, same as Shift/mouse) like before.
    if (justPressed(1)) {
      // After using the mouse, the first press only shows where you are
      if (gamepadFocusEl) { if (wasUsingGamepad) activateGamepadFocus(); }
      else if (!modalOpen) startHold('gamepad');
    }
    if (!isPressed(1) && prev[1] && !gamepadFocusEl && !modalOpen) stopHold('gamepad');

    // B: back out — close the open modal, or drop menu focus and return to aim.
    if (justPressed(0)) {
      if (modalOpen) { clearGamepadFocus(); Game.screens.back(); }
      else if (gamepadFocusEl) clearGamepadFocus();
    }

    // -: pause menu, same as Esc.
    if (justPressed(8)) { clearGamepadFocus(); Game.screens.togglePause(); }

    if (!modalOpen) {
      // Aim: left stick only. X-axis steers left/right in all modes;
      // Y-axis additionally steers up/down in space/particle mode's free 2D
      // placement (a harmless no-op in classic mode, where aimY isn't
      // read for anything) — same split the mouse and arrow keys use.
      const radius = Game.physics.marbleRadius(Game.state.TIERS[Game.state.currentTier]);
      const aimSpeed = GAMEPAD_AIM_SPEED * Game.physics.WIDTH / Game.config.BOARD.width; // as quick to cross a big board
      const stickX = pad.axes[0] || 0;
      if (Math.abs(stickX) > GAMEPAD_STICK_DEADZONE) {
        Game.state.aimX = Game.physics.clampAimX(Game.state.aimX + stickX * aimSpeed, radius);
      }
      const stickY = pad.axes[1] || 0;
      if (Math.abs(stickY) > GAMEPAD_STICK_DEADZONE) {
        Game.state.aimY = Game.physics.clampAimY(Game.state.aimY + stickY * aimSpeed, radius);
      }

      // Shake: Y button (standard mapping button 2)
      if (justPressed(2)) Game.core.triggerShake();

      // Restart: + / Start button (standard mapping button 9)
      if (justPressed(9)) Game.core.restartGame();

      // D-pad left: sweep the smallest tier currently on the board — a
      // quick way to clear clutter, same action as the Backspace/Delete key
      // above. D-pad left/right have no other job while aiming (the stick
      // handles that), so this is free real estate.
      if (justPressed(14)) Game.core.deleteSmallestMarbles();

      // D-pad up: Home, where the round waits behind Resume.
      if (justPressed(12)) Game.screens.show('home');
    }

    gamepadPrevButtons = pad.buttons.map(b => b.pressed);
  }

  requestAnimationFrame(pollGamepad);

  return { currentDropCooldown, cancelHold, followFocus };
})();
