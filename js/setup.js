// --- Setup: what the player picked (look, mode, map, ending) ---
// Saved between visits. These are choices for the NEXT round; the round on the
// board keeps its own copy in Game.state.round until Start is pressed.
Game.setup = (function() {
  const STORAGE_KEY = 'sbm-app-setup';
  const FINDS_KEY = 'sbm-app-finds';
  const OLD_FOUND_KEY = 'sbm-app-found';
  const { COUNTRIES } = Game.config;

  // `line`: how a round can be lost when Can lose is on. Classic and Bouncy use
  // the line near the top; everything else uses the fill meter.
  const MODES = [
    { id: 'classic', name: 'Classic', desc: 'Stack, merge and work your way up.', drop: true, line: true, icon: '<rect x="8" y="10" width="28" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M22 4v14m-5-5 5 5 5-5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="17" cy="31" r="4"/><circle cx="27" cy="31" r="4"/>' },
    { id: 'bouncy', name: 'Bouncy', desc: 'Classic, but everything bounces.', drop: true, line: true, icon: '<circle cx="22" cy="14" r="6"/><path d="M6 38h32M12 36q4-16 10-16" fill="none" stroke="currentColor" stroke-width="3"/>' },
    { id: 'space', name: 'Space', desc: 'No gravity. Pieces drift together, similar sizes fastest.', icon: '<circle cx="22" cy="22" r="6"/><circle cx="8" cy="10" r="3"/><circle cx="36" cy="12" r="3"/><circle cx="34" cy="36" r="3"/><circle cx="9" cy="34" r="3"/>' },
    { id: 'chaos', name: 'Chaos', desc: 'Pieces that bump may copy themselves or vanish.', drop: true, icon: '<rect x="7" y="7" width="30" height="30" rx="6" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="15" cy="15" r="3"/><circle cx="29" cy="29" r="3"/><circle cx="22" cy="22" r="3"/><circle cx="29" cy="15" r="3"/><circle cx="15" cy="29" r="3"/>' },
    { id: 'particle', name: 'Particle', desc: 'Matching pieces attract. Everything else pushes apart.', icon: '<circle cx="10" cy="12" r="3"/><circle cx="24" cy="8" r="3"/><circle cx="34" cy="20" r="3"/><circle cx="16" cy="26" r="3"/><circle cx="28" cy="34" r="3"/>' },
    { id: 'orbit', name: 'Orbit', desc: 'Small pieces circle the next size up.', icon: '<ellipse cx="22" cy="22" rx="17" ry="8" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="22" cy="22" r="5"/><circle cx="37" cy="20" r="3"/>' },
    { id: 'poles', name: 'Poles', desc: 'Small pieces drift left, big ones drift right.', icon: '<path d="M4 22h14m-5-5 5 5-5 5M40 22H26m5-5-5 5 5 5" fill="none" stroke="currentColor" stroke-width="3"/>' }
  ];
  const SHAPES = [
    { id: 'sphere', name: 'Marble' }, { id: 'hexagon', name: 'Hexagon' },
    { id: 'star', name: 'Star' }, { id: 'state', name: 'State' }
  ];

  function read(key) {
    try { return JSON.parse(Game.storage.getItem(key)); } catch (e) { return null; }
  }
  function write(key, value) {
    try { Game.storage.setItem(key, JSON.stringify(value)); } catch (e) { /* storage unavailable — ignore */ }
  }
  function oldPref(key) {
    try { return Game.storage.getItem(key); } catch (e) { return null; }
  }

  // Players from before the setup screen keep their mode, country and shape.
  const saved = read(STORAGE_KEY) || {
    mode: oldPref('smm-marble-mode'), country: oldPref('smm-country'), shape: oldPref('smm-marble-shape')
  };
  const choice = {
    look: saved.look || 'passport',
    mode: MODES.some(m => m.id === saved.mode) ? saved.mode : 'classic',
    country: COUNTRIES[saved.country] ? saved.country : 'us',
    ladder: saved.ladder,
    ending: saved.ending === 'endless' ? 'endless' : 'lose',
    shape: SHAPES.some(s => s.id === saved.shape) ? saved.shape : 'sphere'
  };
  if (!laddersFor(choice.country).some(l => l.id === choice.ladder)) choice.ladder = laddersFor(choice.country)[0].id;
  Game.state.marbleShape = choice.shape;

  function laddersFor(country) { return COUNTRIES[country].ladders; }
  function modeOf(id) { return MODES.find(m => m.id === id) || MODES[0]; }
  function ladderOf(round) {
    return laddersFor(round.country).find(l => l.id === round.ladder) || laddersFor(round.country)[0];
  }

  // A ladder's names, smallest to largest. Pick ladders have no fixed list:
  // they use the player's saved selection for that country.
  function namesFor(round) {
    const fixed = ladderOf(round).names;
    if (fixed) return fixed;
    const picked = Game.config.loadSelectedStateNames(round.country);
    return COUNTRIES[round.country].names.filter(n => picked.has(n));
  }

  function set(changes) {
    Object.assign(choice, changes);
    if (changes.country) choice.ladder = laddersFor(changes.country)[0].id;
    // The theme changes for real as soon as it's picked; the rest is a draft
    // until Start.
    if (beforeSetup) write(STORAGE_KEY, { ...beforeSetup, look: choice.look });
    else save();
  }
  function save() {
    Game.state.marbleShape = choice.shape;
    write(STORAGE_KEY, choice);
  }

  // Setup starts over every time it's opened, keeping only the theme you're in.
  // Leaving without pressing Start puts the last choices back for Play.
  let beforeSetup = null;
  function begin() {
    if (!beforeSetup) beforeSetup = { ...choice };
    Object.assign(choice, { mode: 'classic', country: 'us', ladder: laddersFor('us')[0].id, ending: 'lose', shape: 'sphere' });
  }
  function cancel() {
    if (beforeSetup) Object.assign(choice, beforeSetup, { look: choice.look });
    beforeSetup = null;
  }
  function commit() {
    beforeSetup = null;
    save();
  }

  function ladderLabel(round) {
    const name = ladderOf(round).name;
    return round.country === 'us' ? name : `${COUNTRIES[round.country].label} ${name}`;
  }
  function title(round) {
    return [modeOf(round.mode).name, ladderLabel(round), round.ending === 'endless' ? 'Endless' : null].filter(Boolean).join(' · ');
  }

  // --- Found places: { look: { name: 'Dec 28' } } ---
  // Each look is its own collection, kept across rounds: New Jersey found in
  // Passport is still missing from License plates.
  let finds = read(FINDS_KEY);
  if (!finds) {
    // Finds used to be shared by every look, with no record of which one they
    // came from. They go to the look in use.
    finds = { [choice.look]: read(OLD_FOUND_KEY) || {} };
    write(FINDS_KEY, finds);
  }

  function foundIn(lookId) {
    return finds[lookId] || (finds[lookId] = {});
  }

  // Returns true the first time a place is found in that look.
  function markFound(name, lookId = Game.looks.current().id) {
    const found = foundIn(lookId);
    if (found[name]) return false;
    found[name] = new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    write(FINDS_KEY, finds);
    return true;
  }

  return {
    MODES, SHAPES, choice, set, begin, cancel, commit, read, write,
    laddersFor, modeOf, ladderOf, ladderLabel, namesFor, title, markFound, foundIn,
    // The current look's collection. Finds are added in order, so the last is the newest.
    get found() { return foundIn(Game.looks.current().id); },
    lastFind() { return Object.keys(this.found).pop(); }
  };
})();
