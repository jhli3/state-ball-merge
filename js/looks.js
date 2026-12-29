// --- Looks: how pieces (and the whole app) are dressed ---
// Players see these as themes; the code calls each one a look.
// One entry per look. Colors, fonts and materials are CSS variables on
// body[data-look=<id>] in styles.css; this file owns the piece art, piece
// shape, sound and wording. To add a look: write its draw
// function, add an entry here, and add its CSS block.
Game.looks = (function() {
  // shape: 'square' | 'plate' | 'circle' | 'marble' ('marble' = the player's
  // pick of Marble/Hexagon/Star/State). Plates also give their height and
  // corner as a share of the radius. shadow: [alpha, blur] in board px.
  // spill: how far art hangs below the shape, as a share of the radius.
  // thumb: radius to draw at in small slots, where lettering is simplified.
  // extra: one more [label, value] row on a state's fact card.
  const LOOKS = [
    {
      id: 'passport', name: 'Passport', tagline: 'Collect every state in your passport.',
      desc: 'A stamp for every state: its bird, flower and capitol.',
      panel: 'Passport', card: 'Visa', found: 'Entered', full: 'Album full',
      shape: 'square', shadow: [0.35, 9], sound: 'thunk',
      line: 'rgba(200, 16, 46, 0.45)', guide: 'rgba(29, 53, 87, 0.25)', meter: '#1d3557',
      fonts: ['700 20px "Zilla Slab"', '600 20px "IBM Plex Sans Condensed"'],
      draw: (g, place, r) => Game.artPassport.draw(g, place, r)
    },
    {
      id: 'plate', name: 'License plates', tagline: 'Fill the garage wall, one plate at a time.',
      desc: "Each state's real plate design, numbered by statehood year.",
      panel: 'Plate wall', card: 'Registration', found: 'Registered', full: 'Garage full',
      thumb: 22, shape: 'plate', plateHeight: 1.25, plateCorner: 0.16, shadow: [0.25, 6], sound: 'triangle',
      line: 'rgba(31, 95, 191, 0.5)', guide: 'rgba(43, 43, 43, 0.25)', meter: '#1f5fbf',
      fonts: ['700 20px "Oswald"', '700 20px "Overpass"', 'italic 700 20px "Zilla Slab"'],
      extra: ({ info }) => ['Plate number', `${info.abbr} ${info.year}`],
      draw: (g, place, r) => Game.artPlates.draw(g, place, r)
    },
    {
      id: 'ribbon', name: 'Fair ribbons', tagline: 'Win a ribbon for every state at the fair.',
      desc: 'One-color prize rosettes with gold badges.',
      panel: 'Prize board', card: "Judge's card", found: 'Blue ribbon', full: "Fair's over",
      thumb: 22, shape: 'circle', spill: 0.8, shadow: [0.3, 9], sound: 'ding',
      line: 'rgba(200, 16, 46, 0.5)', guide: 'rgba(58, 42, 26, 0.25)', meter: '#c8102e',
      fonts: ['20px "Rye"', '700 20px "Nunito"', '800 20px "Nunito"'],
      extra: ({ info }) => info.motto && ['Motto', info.motto],
      draw: (g, place, r) => Game.artRibbons.draw(g, place, r)
    },
    {
      id: 'patch', name: 'Park patches', tagline: 'Earn a patch for every state on the trail.',
      desc: 'Embroidered souvenir patches with a stitched scene of each state.',
      panel: 'Patch vest', card: 'Ranger log', found: 'Earned', full: 'Pack full',
      thumb: 22, shape: 'circle', shadow: [0.1, 1.5], sound: 'plunk',
      line: 'rgba(120, 60, 20, 0.5)', guide: 'rgba(43, 42, 32, 0.3)', meter: '#27405f',
      fonts: ['20px "Patua One"', '700 20px "Karla"'],
      extra: ({ name }) => ['On the patch', Game.artPatches.sceneOf(name)],
      draw: (g, place, r) => Game.artPatches.draw(g, place, r)
    },
    {
      id: 'postcard', name: 'Stamp postcards', tagline: 'Send yourself a postcard from every state.',
      desc: 'Hand-carved rubber stamps of each state on aged paper.',
      panel: 'Travel journal', card: 'Field note', found: 'Mailed', full: 'Journal full',
      thumb: 22, shape: 'plate', plateHeight: 1.47, plateCorner: 0.03, shadow: [0.22, 6], sound: 'flick',
      line: 'rgba(241, 160, 130, 0.7)', guide: 'rgba(241, 232, 214, 0.35)', meter: '#f1e8d6',
      fonts: ['20px "Special Elite"'],
      extra: ({ name }) => ['On the stamp', Game.artPostcards.placeOf(name)],
      draw: (g, place, r) => Game.artPostcards.draw(g, place, r)
    },
    {
      id: 'flags', name: 'Flag marbles', tagline: 'Merge the flags, smallest state to largest.',
      desc: 'State flags on marbles, hexagons, stars or real state shapes.',
      panel: 'Discovered', card: '', found: 'Found', full: 'Box full',
      shape: 'marble', shadow: null, sound: null,
      line: 'rgba(255, 255, 255, 0.75)', guide: 'rgba(255, 255, 255, 0.55)', meter: '#ffffff',
      fonts: [],
      draw: (g, place, r) => Game.render.drawFlagPiece(g, place, r)
    }
  ];

  let current = LOOKS.find(l => l.id === Game.setup.choice.look) || LOOKS[0];
  const spriteCache = new Map();

  const isInSetup = () => Game.state.screen === 'setup';

  // The collision shape physics.js should build. Floating modes only work with
  // round marbles in the Flag marbles look (attraction and orbiting read as
  // planets), so its other shapes wait until a drop mode is back.
  function bodyShape(look = current) {
    if (look.shape !== 'marble') return look.shape;
    // Setup previews what's being picked, not what's on the board
    const [mode, shape] = isInSetup() ? [Game.setup.choice.mode, Game.setup.choice.shape] : [Game.state.marbleMode, Game.state.marbleShape];
    return Game.physics.isFloatingMode(mode) ? 'sphere' : shape;
  }

  // Outer size of a piece at a given radius.
  function box(r, look = current) {
    if (look.shape === 'square') return { width: r * 1.8, height: r * 1.8, corner: 3 };
    if (look.shape === 'plate') return { width: r * 2.2, height: r * look.plateHeight, corner: r * look.plateCorner };
    return { width: r * 2, height: r * 2, corner: 0 };
  }

  // Everything a draw function needs to know about a place.
  function placeFor(name) {
    const country = Game.config.countryOf(name);
    const names = Game.config.COUNTRIES[country].names;
    const index = names.indexOf(name);
    const tier = Game.state.TIERS.find(t => t.name === name);
    const info = Game.stateInfo[name];
    const color = tier ? tier.color : `hsl(${Math.round(index / names.length * 330)}, 75%, 55%)`;
    return {
      name, country, index, info, color,
      number: index + 1,
      total: names.length,
      abbr: info ? info.abbr : Game.config.ABBRS[name],
      edgeColor: Game.config.FLAG_EDGE_COLORS[name] || color,
      flag: Game.config.flagImage(name)
    };
  }

  // Pieces are drawn once per look + size and reused. The padding leaves room
  // for strokes and streamers that spill past the piece's edge.
  const SPRITE_PAD = 6;
  const SPRITE_SCALE = 2;

  function sprite(name, r, look = current) {
    const radius = Math.round(r * 10) / 10;
    const place = placeFor(name);
    const key = [look.id, bodyShape(look), place.color, name, radius].join('|');
    let c = spriteCache.get(key);
    if (!c) {
      const size = box(radius, look);
      c = document.createElement('canvas');
      c.boxWidth = size.width + SPRITE_PAD * 2;
      c.boxHeight = size.height + SPRITE_PAD * 2 + radius * (look.spill || 0);
      // Where the piece's center sits in the canvas
      c.centerX = c.boxWidth / 2;
      c.centerY = size.height / 2 + SPRITE_PAD;
      c.width = Math.ceil(c.boxWidth * SPRITE_SCALE);
      c.height = Math.ceil(c.boxHeight * SPRITE_SCALE);
      const g = c.getContext('2d');
      g.scale(SPRITE_SCALE, SPRITE_SCALE);
      g.translate(c.centerX, c.centerY);
      look.draw(g, place, radius);
      c.placeName = name;
      spriteCache.set(key, c);
    }
    return c;
  }

  // --- Pieces in the page ---
  // Markup asks for a piece with pieceHTML(), then paint() draws it. Canvases
  // rather than image URLs, because flags opened straight from disk (file://)
  // can be drawn to a canvas but not read back out as an image.
  // `lookId` pins a piece to one look instead of following the current one.
  // `isBlank` fills in its outline with plain grey, so the design stays a surprise.
  function pieceHTML(name, r = 60, lookId = '', isBlank = false) {
    return `<canvas class="piece${isBlank ? ' blank' : ''}" data-piece="${name}" data-r="${r}" data-in-look="${lookId}" aria-hidden="true"></canvas>`;
  }
  function paint(root = document) {
    paintAll(Array.from(root.querySelectorAll('canvas[data-piece]')));
  }
  // Browsers shrink a big canvas roughly, which chews up small lettering, so
  // each piece is redrawn at the size it's shown. Sizes are all read before
  // anything is drawn, to lay the page out only once.
  function paintAll(els) {
    const jobs = els.map(el => {
      const look = LOOKS.find(l => l.id === el.dataset.inLook) || current;
      const s = sprite(el.dataset.piece, Number(el.dataset.r), look);
      el.width = s.width;
      el.height = s.height;
      return { el, s };
    });
    const pixelRatio = window.devicePixelRatio || 1;
    jobs.forEach(job => {
      const { el } = job;
      const shown = Math.min(el.clientWidth / el.width, el.clientHeight / el.height) * pixelRatio;
      job.scale = shown > 0 ? Math.min(1, shown) : 1;
    });
    jobs.forEach(({ el, s, scale }) => {
      el.width = Math.round(s.width * scale);
      el.height = Math.round(s.height * scale);
      const g = el.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(s, 0, 0, el.width, el.height);
      if (el.classList.contains('blank')) {
        // Stack the see-through parts until they're solid (Ohio's flag has gaps)
        for (let i = 0; i < 10; i++) g.drawImage(el, 0, 0);
        g.globalCompositeOperation = 'source-in';
        g.fillStyle = '#8f8f8f';
        g.fillRect(0, 0, el.width, el.height);
      }
    });
  }

  // Only Flag marbles, and places with no art of their own, show a flag.
  function flagLoaded(name) {
    const hasArt = !!Game.stateInfo[name];
    spriteCache.forEach((s, key) => { if (s.placeName === name && !(hasArt && !key.startsWith('flags|'))) spriteCache.delete(key); });
    paintAll(Array.from(document.querySelectorAll(`canvas[data-piece="${name}"]`))
      .filter(el => !hasArt || (el.dataset.inLook || current.id) === 'flags'));
  }

  // Canvas text doesn't trigger web font loading by itself, so ask for the
  // look's fonts and redraw once they arrive.
  const hasFonts = new Set();
  function loadFonts(look) {
    if (!document.fonts || !look.fonts.length || hasFonts.has(look)) return;
    Promise.all(look.fonts.map(f => document.fonts.load(f))).then(() => {
      hasFonts.add(look);
      spriteCache.clear();
      paint();
    }, () => { /* offline: fallback fonts are fine */ });
  }

  // Re-dresses the app and swaps the pieces on the board in place, keeping
  // position, angle and speed.
  function apply(id) {
    const last = current;
    current = LOOKS.find(l => l.id === id) || LOOKS[0];
    Game.setup.set({ look: current.id });
    if (last && last !== current) Game.achievements.note('look');
    document.body.dataset.look = current.id;
    spriteCache.clear();
    if (!isInSetup()) Game.physics.rebuildBodies(); // screens.js does it on leaving Setup
    Game.screens.refresh();
    loadFonts(current);
  }

  // Dresses the page in a look without choosing it: the Collection's tabs. The
  // board is off screen then, so its pieces are left alone.
  function preview(id) {
    current = LOOKS.find(l => l.id === id);
    document.body.dataset.look = current.id;
    Game.screens.refresh();
    loadFonts(current);
  }
  function endPreview() {
    current = LOOKS.find(l => l.id === Game.setup.choice.look) || LOOKS[0];
    document.body.dataset.look = current.id;
  }

  function setShape(shape) {
    Game.setup.set({ shape });
    apply(current.id);
  }

  function cycle() {
    apply(LOOKS[(LOOKS.indexOf(current) + 1) % LOOKS.length].id);
  }

  // Paper grain for looks that use it (var(--grain) in styles.css).
  function makeGrain() {
    const c = document.createElement('canvas');
    c.width = c.height = 160;
    const g = c.getContext('2d');
    const pixels = g.createImageData(160, 160);
    for (let i = 0; i < pixels.data.length; i += 4) {
      pixels.data.fill(180 + Math.random() * 75, i, i + 3);
      pixels.data[i + 3] = 255;
    }
    g.putImageData(pixels, 0, 0);
    document.body.style.setProperty('--grain', `url(${c.toDataURL()})`);
  }
  makeGrain();

  return {
    LOOKS, current: () => current, apply, preview, endPreview, setShape, cycle,
    bodyShape, box, placeFor, sprite, pieceHTML, paint, flagLoaded
  };
})();
