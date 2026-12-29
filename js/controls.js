// The pictures in How to play: a merge, touch gestures, controller buttons,
// keycaps and a mouse.
Game.controls = (function() {
  const icon = (name, art) => `<svg class="pad-button" viewBox="0 0 40 40" role="img" aria-label="${name}">${art}</svg>`;
  const button = (label, name = label) => icon(name, `<circle cx="20" cy="20" r="17" fill="#33373e"/><text x="20" y="26.5" text-anchor="middle" font-size="19" font-weight="700" fill="#fff">${label}</text>`);
  const STICK = icon('Left stick', '<circle cx="20" cy="20" r="11" fill="#33373e"/><path d="M20 2l5 5H15zM20 38l5-5H15zM2 20l5-5v10zM38 20l-5-5v10z" fill="#33373e"/><text x="20" y="25" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">L</text>');
  // The D-pad, with the arm to press filled in
  const dpad = (name, turn) => icon(name, `<g transform="rotate(${turn} 20 20)"><path d="M14 4h12v10h10v12H26v10H14V26H4V14h10z" fill="#fff" stroke="#33373e" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 4h12v10l-6 6-6-6z" fill="#33373e"/><path d="M20 7l4 5h-8z" fill="#fff"/></g>`);
  const PAD = [
    { icons: STICK, does: 'Aim' },
    { icons: button('A'), does: 'Drop', more: 'hold to stream' },
    { icons: button('Y'), does: 'Shake' },
    { icons: button('B'), does: 'Back' },
    { icons: button('−', 'Minus'), does: 'Menu' },
    { icons: button('+', 'Plus'), does: 'Restart' },
    { icons: dpad('D-pad up', 0), does: 'Home' },
    { icons: dpad('D-pad left', -90), does: 'Clear smallest' }
  ];

  const mouse = (extra) => `<svg class="mouse" viewBox="0 0 44 40" aria-hidden="true"><rect x="12" y="3" width="20" height="33" rx="10" fill="#fff" stroke="currentColor" stroke-width="2.5"/>${extra}</svg>`;
  const MOVE = mouse('<path d="M22 9v6M7 15l-5 5 5 5M37 15l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>');
  const CLICK = mouse('<path d="M22 3a10 10 0 0 0-10 10v5h10z" fill="currentColor"/><path d="M12 18h20" stroke="currentColor" stroke-width="2.5"/>');
  const key = (label, name = '') => `<kbd${name ? ` aria-label="${name}"` : ''}>${label}</kbd>`;
  const KEYS = [
    { icons: MOVE + key('←', 'Left arrow') + key('→', 'Right arrow'), does: 'Aim' },
    { icons: CLICK + key('Space'), does: 'Drop', more: 'hold to stream' },
    { icons: key('X'), does: 'Shake' },
    { icons: key('Esc'), does: 'Menu, Back' },
    { icons: key('R'), does: 'Restart' },
    { icons: key('S'), does: 'Next theme' },
    { icons: key('⌫', 'Backspace'), does: 'Clear smallest' }
  ];

  // A fingertip is a filled dot; its rings and arrows show what it does
  const touch = (name, art) => icon(name, `<g fill="none" stroke="#33373e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${art}</g>`);
  const tip = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#33373e" stroke="none"/>`;
  const TOUCH = [
    { icons: touch('Slide a finger', `${tip(20, 20)}<path d="M9 14l-6 6 6 6M31 14l6 6-6 6"/>`), does: 'Aim', more: 'slide' },
    { icons: touch('Lift your finger', `${tip(20, 31)}<path d="M20 20V4M13 11l7-7 7 7"/>`), does: 'Drop', more: 'lift, or just tap' },
    { icons: touch('Rest a finger', `${tip(20, 20)}<circle cx="20" cy="20" r="11"/><circle cx="20" cy="20" r="16.5" stroke-dasharray="3 5"/>`), does: 'Stream', more: 'rest your finger' },
    { icons: touch('Tap with two fingers', `${tip(13, 22)}${tip(27, 22)}<path d="M4 15a11 11 0 0 1 9-6M36 15a11 11 0 0 0-9-6"/>`), does: 'Shake', more: 'two-finger tap' },
    { icons: touch('Swipe left with two fingers', `${tip(31, 12, 5)}${tip(31, 28, 5)}<path d="M21 12H5M21 28H5M10 7l-5 5 5 5M10 23l-5 5 5 5"/>`), does: 'Clear smallest', more: 'two-finger swipe left' }
  ];

  const text = ({ does, more }) => `<span>${does}${more ? `<small>${more}</small>` : ''}</span>`;
  const list = (items) => `<ul class="keys">${items.map(k => `<li><span class="icons">${k.icons}</span>${text(k)}</li>`).join('')}</ul>`;

  // Drawn on opening, so the merge uses the current theme's pieces.
  function render() {
    const names = Game.config.COUNTRIES.us.names;
    const piece = i => Game.looks.pieceHTML(names[i], 60);
    const el = document.getElementById('howto-body');
    // On a tablet or phone, touch comes first and the keyboard only shows if
    // there's a trackpad, which usually means there's a keyboard too
    const isTouch = matchMedia('(pointer: coarse)').matches;
    const hasMouse = matchMedia('(any-pointer: fine)').matches;
    const sections = [
      isTouch && ['Touch', TOUCH], ['Controller', PAD], (!isTouch || hasMouse) && ['Mouse and keyboard', KEYS]
    ].filter(Boolean);
    el.innerHTML = `
      <div class="merge"><div class="merge-art" aria-hidden="true">${piece(3)}<b>+</b>${piece(3)}<b>=</b>${piece(4)}</div>
        <p>Two of the same state merge into the next size up. If the round can be lost, don't let the pile reach the line or the board fill up.</p></div>
      ${sections.map(([title, items]) => `<h3>${title}</h3>${list(items)}`).join('')}`;
    Game.looks.paint(el);
  }

  return { render };
})();
