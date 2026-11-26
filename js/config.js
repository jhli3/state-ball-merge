// Master state/province lists, region presets, and tier construction.
// Nothing in here depends on the game being in progress — it's pure data +
// data-shaping.
Game.config = (function() {
  const US_STATE_NAMES = [
    "Rhode Island", "Delaware", "Connecticut", "New Jersey", "New Hampshire",
    "Vermont", "Massachusetts", "Hawaii", "Maryland", "West Virginia",
    "South Carolina", "Maine", "Indiana", "Kentucky", "Tennessee",
    "Virginia", "Ohio", "Pennsylvania", "Mississippi", "Louisiana",
    "Alabama", "Arkansas", "North Carolina", "New York", "Iowa",
    "Illinois", "Wisconsin", "Florida", "Missouri", "Oklahoma",
    "Washington", "Georgia", "Michigan", "North Dakota", "South Dakota",
    "Nebraska", "Kansas", "Idaho", "Utah", "Minnesota",
    "Wyoming", "Oregon", "Colorado", "Nevada", "Arizona",
    "New Mexico", "Montana", "California", "Texas", "Alaska"
  ];

  // Canada's 10 provinces + 3 territories, smallest to largest by total
  // area (the same ordering the U.S. list uses). No name collides with a
  // U.S. state, so every name-keyed table (flag assets, edge colors,
  // state-shapes.js outlines) can hold both countries side by side.
  const CA_PROVINCE_NAMES = [
    "Prince Edward Island", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador",
    "Yukon", "Manitoba", "Saskatchewan", "Alberta", "British Columbia",
    "Ontario", "Northwest Territories", "Quebec", "Nunavut"
  ];

  // Mexico's 31 states + Mexico City, smallest to largest by total area.
  // "State of Mexico" (not plain "México") keeps it distinct from the
  // country itself and from New Mexico.
  const MX_STATE_NAMES = [
    "Mexico City", "Tlaxcala", "Morelos", "Aguascalientes", "Colima",
    "Querétaro", "Hidalgo", "State of Mexico", "Tabasco", "Nayarit",
    "Guanajuato", "Puebla", "Yucatán", "Quintana Roo", "Sinaloa",
    "Campeche", "Michoacán", "San Luis Potosí", "Guerrero", "Nuevo León",
    "Baja California", "Veracruz", "Chiapas", "Baja California Sur", "Zacatecas",
    "Jalisco", "Tamaulipas", "Oaxaca", "Durango", "Coahuila",
    "Sonora", "Chihuahua"
  ];

  // Backdrop color for each flag, used by render.js to fill the hexagon's cut
  // corners / star's concave notches when a shape's outline clips outside the
  // flag artwork. Sampled once (the exact pixel at each flag SVG's top-left
  // corner) rather than computed at runtime: doing this with canvas
  // getImageData against a file://-loaded image throws a SecurityError in
  // Chrome (each local file gets its own opaque origin, which taints the
  // canvas), so a live version of this lookup silently fell back to the
  // tier's rainbow hue instead — this static table sidesteps that entirely,
  // the same way it works whether the page is opened from disk or served.
  const FLAG_EDGE_COLORS = {
    "Rhode Island": "#ffffff", "Delaware": "#669ca4", "Connecticut": "#0c2d83",
    "New Jersey": "#f0c568", "New Hampshire": "#002a86", "Vermont": "#003366",
    "Massachusetts": "#ffffff", "Hawaii": "#d54b61", "Maryland": "#000000",
    "West Virginia": "#00205b", "South Carolina": "#041e42", "Maine": "#002664",
    "Indiana": "#000f5d", "Kentucky": "#000066", "Tennessee": "#cc0000",
    "Virginia": "#364f87", "Ohio": "#2f1a50", "Pennsylvania": "#00205b",
    "Mississippi": "#ba0c2f", "Louisiana": "#01447b", "Alabama": "#b10021",
    "Arkansas": "#bf0a30", "North Carolina": "#00205b", "New York": "#002d72",
    "Iowa": "#0a1f62", "Illinois": "#ffffff", "Wisconsin": "#002986",
    "Florida": "#c60013", "Missouri": "#bf0a30", "Oklahoma": "#0073cf",
    "Washington": "#00843d", "Georgia": "#00205b", "Michigan": "#0a3383",
    "North Dakota": "#00386f", "South Dakota": "#0074a8", "Nebraska": "#002a86",
    "Kansas": "#00205b", "Idaho": "#003776", "Utah": "#071d49",
    "Minnesota": "#002d5d", "Wyoming": "#bf0a30", "Oregon": "#01017f",
    "Colorado": "#00205b", "Nevada": "#0033ab", "Arizona": "#bf0a30",
    "New Mexico": "#ffd700", "Montana": "#002a86", "California": "#ffffff",
    "Texas": "#00205b", "Alaska": "#0f204b",

    "Prince Edward Island": "#d54040", "Nova Scotia": "#0047b6", "New Brunswick": "#c8102e",
    "Newfoundland and Labrador": "#ffffff", "Yukon": "#187b01", "Manitoba": "#c8102e",
    "Saskatchewan": "#076a21", "Alberta": "#0d3692", "British Columbia": "#d22630",
    "Ontario": "#c8102e", "Northwest Territories": "#2a317d", "Quebec": "#003da5",
    "Nunavut": "#fdd500",

    "Mexico City": "#ffffff", "Tlaxcala": "#cc0000", "Morelos": "#ffffff",
    "Aguascalientes": "#ffffff", "Colima": "#ffffff", "Querétaro": "#ffffff",
    "Hidalgo": "#ffffff", "State of Mexico": "#ffffff", "Tabasco": "#ffffff",
    "Nayarit": "#ffffff", "Guanajuato": "#eac102", "Puebla": "#ffffff",
    "Yucatán": "#006847", "Quintana Roo": "#ffffff", "Sinaloa": "#ffffff",
    "Campeche": "#ffffff", "Michoacán": "#ffffff", "San Luis Potosí": "#ffffff",
    "Guerrero": "#ffffff", "Nuevo León": "#ffffff", "Baja California": "#ffffff",
    "Veracruz": "#ffffff", "Chiapas": "#ffffff", "Baja California Sur": "#ffffff",
    "Zacatecas": "#ffffff", "Jalisco": "#003896", "Tamaulipas": "#ffffff",
    "Oaxaca": "#ffffff", "Durango": "#ffffff", "Coahuila": "#ffffff",
    "Sonora": "#ffffff", "Chihuahua": "#ffffff"
  };

  const STATE_REGIONS = {
    Northeast: ["Connecticut", "Maine", "Massachusetts", "New Hampshire", "New Jersey", "New York", "Pennsylvania", "Rhode Island", "Vermont"],
    Midwest: ["Illinois", "Indiana", "Iowa", "Kansas", "Michigan", "Minnesota", "Missouri", "Nebraska", "North Dakota", "Ohio", "South Dakota", "Wisconsin"],
    South: ["Alabama", "Arkansas", "Delaware", "Florida", "Georgia", "Kentucky", "Louisiana", "Maryland", "Mississippi", "North Carolina", "Oklahoma", "South Carolina", "Tennessee", "Texas", "Virginia", "West Virginia"],
    West: ["Alaska", "Arizona", "California", "Colorado", "Hawaii", "Idaho", "Montana", "Nevada", "New Mexico", "Oregon", "Utah", "Washington", "Wyoming"]
  };

  // Every preset needs at least MIN_SELECTED_STATES entries, or picking it
  // would leave Apply disabled — which is why Ontario/Quebec aren't their own
  // two-province "Central" preset.
  const PROVINCE_REGIONS = {
    Atlantic: ["Prince Edward Island", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador"],
    Prairies: ["Manitoba", "Saskatchewan", "Alberta"],
    Provinces: CA_PROVINCE_NAMES.filter(n => !["Yukon", "Northwest Territories", "Nunavut"].includes(n)),
    Territories: ["Yukon", "Northwest Territories", "Nunavut"]
  };

  const MX_STATE_REGIONS = {
    Northwest: ["Baja California", "Baja California Sur", "Sonora", "Sinaloa", "Chihuahua", "Durango"],
    Northeast: ["Coahuila", "Nuevo León", "Tamaulipas"],
    West: ["Jalisco", "Nayarit", "Colima", "Michoacán", "Aguascalientes", "Zacatecas", "Guanajuato", "Querétaro", "San Luis Potosí"],
    Center: ["Mexico City", "State of Mexico", "Hidalgo", "Morelos", "Puebla", "Tlaxcala"],
    South: ["Guerrero", "Oaxaca", "Chiapas", "Veracruz", "Tabasco"],
    Yucatán: ["Campeche", "Yucatán", "Quintana Roo"]
  };

  // One entry per playable country. `noun`/`nounPlural` label the
  // selection UI ("Choose Provinces", "Select at least 3 provinces") and the
  // outline shape option. Each country remembers its own selection under
  // its own storage key — the U.S. one keeps the original key so existing
  // players' saved picks carry over.
  const COUNTRIES = {
    us: {
      label: 'U.S.',
      emoji: '🇺🇸',
      noun: 'State',
      nounPlural: 'States',
      names: US_STATE_NAMES,
      regions: STATE_REGIONS,
      selectionStorageKey: 'smm-selected-states'
    },
    canada: {
      label: 'Canada',
      emoji: '🇨🇦',
      noun: 'Province',
      nounPlural: 'Provinces',
      names: CA_PROVINCE_NAMES,
      regions: PROVINCE_REGIONS,
      selectionStorageKey: 'smm-selected-provinces'
    },
    mexico: {
      label: 'Mexico',
      emoji: '🇲🇽',
      noun: 'State',
      nounPlural: 'States',
      names: MX_STATE_NAMES,
      regions: MX_STATE_REGIONS,
      selectionStorageKey: 'smm-selected-mx-states'
    }
  };

  const COUNTRY_STORAGE_KEY = 'smm-country';
  const MIN_SELECTED_STATES = 3;

  // --- Canvas size: computed once at load from the available viewport, so
  // the box the marbles live in makes full use of the screen instead of
  // always rendering at a fixed 900x720 regardless of monitor size.
  // physics.js reads WIDTH/HEIGHT from here (this module loads first) and
  // uses them as-is; buildTiers() below uses REFERENCE_WIDTH to scale marble
  // radii to match, so the size-to-box ratio stays the same across screens.
  // Clamped to a sane range so it never gets too cramped to read tier art,
  // or so huge that physics tuned for the reference size starts feeling
  // sluggish/floaty.
  const REFERENCE_WIDTH = 900;
  const CHART_PANEL_WIDTH = 300; // .chart-panel: 260 + 32 padding + ~2 border, rounded up
  const SIDE_PANEL_WIDTH = 210;  // .side-panel: 200 + a little slack for its cards' own borders
  const COLUMN_GAP_TOTAL = 48;   // .app-layout gap:24px between its 3 children, twice
  const CONTROLS_HEIGHT = 70;    // .controls margin-top + the button row beneath the canvas
  const SAFETY_MARGIN = 40;      // breathing room so the box isn't flush against the browser edge

  function computeCanvasSize() {
    const availableWidth = window.innerWidth - CHART_PANEL_WIDTH - SIDE_PANEL_WIDTH - COLUMN_GAP_TOTAL - SAFETY_MARGIN;
    const availableHeight = window.innerHeight - CONTROLS_HEIGHT - SAFETY_MARGIN;
    return {
      WIDTH: Math.round(Math.min(1400, Math.max(480, availableWidth))),
      HEIGHT: Math.round(Math.min(1100, Math.max(420, availableHeight)))
    };
  }

  const { WIDTH, HEIGHT } = computeCanvasSize();

  function loadCountry() {
    try {
      const saved = localStorage.getItem(COUNTRY_STORAGE_KEY);
      if (COUNTRIES[saved]) return saved;
    } catch (e) { /* ignore */ }
    return 'us';
  }

  function saveCountry(country) {
    try { localStorage.setItem(COUNTRY_STORAGE_KEY, country); } catch (e) { /* ignore */ }
  }

  // The current country's entry in COUNTRIES — every caller that used to
  // read the one U.S.-only master list now goes through this.
  function activeCountry() {
    return COUNTRIES[Game.state.country];
  }

  function loadSelectedStateNames(country) {
    const { names, selectionStorageKey } = COUNTRIES[country];
    try {
      const raw = localStorage.getItem(selectionStorageKey);
      if (raw) {
        const saved = JSON.parse(raw).filter(name => names.includes(name));
        if (saved.length >= MIN_SELECTED_STATES) return new Set(saved);
      }
    } catch (e) { /* ignore malformed storage */ }
    return new Set(names);
  }

  function saveSelectedStateNames(set) {
    try {
      localStorage.setItem(activeCountry().selectionStorageKey, JSON.stringify([...set]));
    } catch (e) { /* ignore */ }
  }

  // Flag asset filename for a name — accents stripped so every file in
  // assets/ is plain ASCII ("Nuevo León" -> nuevo_leon.svg). Must match
  // normalizeName() in download-flags.js.
  function fileNameFor(name) {
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '_') + '.svg';
  }

  // The current selection in smallest-to-largest order — what buildTiers()
  // expects, since a Set only remembers insertion order.
  function selectedNamesInOrder() {
    return activeCountry().names.filter(name => Game.state.selectedStateNames.has(name));
  }

  // Growth curve for tier radii: a lower exponent than the original 1.35
  // spreads the size increase more evenly across tiers instead of loading
  // most of it onto the last several merges, which is what made the late
  // game balloon in size so fast it got hard to maneuver around. Dropped
  // further (1.1 -> 0.85 -> 0.75) and MAX_RADIUS_ADD trimmed twice more
  // (110 -> 90 -> 65) after each pass still wasn't gentle enough — the
  // largest tier was still ~5.5x the smallest, so even with the flatter
  // curve the last few merges needed a marble more than a fifth of the
  // canvas wide to line up. Both are in REFERENCE_WIDTH-px terms and get
  // scaled by the actual canvas width below, so the curve's *shape* (and
  // therefore difficulty) is the same regardless of screen size — only the
  // absolute pixel sizes change.
  const GROWTH_EXPONENT = 0.75;
  const MAX_RADIUS_ADD = 65;
  const MIN_RADIUS = 20;

  // Build TIERS (small -> large) from whichever states are currently selected
  function buildTiers(names) {
    const maxIndex = Math.max(1, names.length - 1);
    const scale = WIDTH / REFERENCE_WIDTH;
    return names.map((name, index) => {
      const radius = Math.round((MIN_RADIUS + Math.pow(index / maxIndex, GROWTH_EXPONENT) * MAX_RADIUS_ADD) * scale);
      const hue = Math.round((index / maxIndex) * 330);
      const color = `hsl(${hue}, 75%, 55%)`;
      const edgeColor = FLAG_EDGE_COLORS[name] || color;
      const fileName = fileNameFor(name);

      const imgObj = new Image();
      imgObj.src = `assets/${fileName}`;

      return { level: index, radius, name, fileName, color, edgeColor, imgObj };
    });
  }

  return {
    COUNTRIES,
    MIN_SELECTED_STATES,
    WIDTH,
    HEIGHT,
    loadCountry,
    saveCountry,
    activeCountry,
    loadSelectedStateNames,
    saveSelectedStateNames,
    selectedNamesInOrder,
    fileNameFor,
    buildTiers
  };
})();

Game.state.country = Game.config.loadCountry();
Game.state.selectedStateNames = Game.config.loadSelectedStateNames(Game.state.country);
