// Master state/province lists, region presets, and tier construction.
// Nothing in here depends on the game being in progress — it's pure data +
// data-shaping. What the player picked lives in setup.js.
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
      selectionStorageKey: 'smm-selected-states',
      ladders: [
        { id: 'small11', name: 'Smallest 11', desc: 'Rhode Island up to South Carolina. A round you can finish.', names: US_STATE_NAMES.slice(0, 11) },
        { id: 'ne6', name: 'New England', desc: 'Quick rounds. Good for a first game.', names: ["Rhode Island", "Connecticut", "New Hampshire", "Vermont", "Massachusetts", "Maine"] },
        { id: 'all50', name: 'All 50', desc: 'The marathon: Rhode Island all the way to Alaska.', names: US_STATE_NAMES },
        { id: 'pick', name: 'Pick states' }
      ]
    },
    canada: {
      label: 'Canada',
      emoji: '🇨🇦',
      noun: 'Province',
      nounPlural: 'Provinces',
      names: CA_PROVINCE_NAMES,
      regions: PROVINCE_REGIONS,
      selectionStorageKey: 'smm-selected-provinces',
      ladders: [
        { id: 'ca-all', name: 'All 13', desc: 'Every province and territory, up to Nunavut.', names: CA_PROVINCE_NAMES },
        { id: 'ca-provinces', name: 'Provinces', desc: 'No territories.', names: PROVINCE_REGIONS.Provinces },
        { id: 'ca-pick', name: 'Pick provinces' }
      ]
    },
    mexico: {
      label: 'Mexico',
      emoji: '🇲🇽',
      noun: 'State',
      nounPlural: 'States',
      names: MX_STATE_NAMES,
      regions: MX_STATE_REGIONS,
      selectionStorageKey: 'smm-selected-mx-states',
      ladders: [
        { id: 'mx-small11', name: 'Smallest 11', desc: 'Mexico City up to Guanajuato. A round you can finish.', names: MX_STATE_NAMES.slice(0, 11) },
        { id: 'mx-all', name: 'All 32', desc: 'The marathon: Mexico City all the way to Chihuahua.', names: MX_STATE_NAMES },
        { id: 'mx-pick', name: 'Pick states' }
      ]
    }
  };

  // Postal/ISO letters for the places with no state-info.js row, used on the
  // stamp's letter badge.
  const ABBRS = {
    "Prince Edward Island": "PE", "Nova Scotia": "NS", "New Brunswick": "NB", "Newfoundland and Labrador": "NL",
    "Yukon": "YT", "Manitoba": "MB", "Saskatchewan": "SK", "Alberta": "AB", "British Columbia": "BC",
    "Ontario": "ON", "Northwest Territories": "NT", "Quebec": "QC", "Nunavut": "NU",
    "Mexico City": "CMX", "Tlaxcala": "TLA", "Morelos": "MOR", "Aguascalientes": "AGU", "Colima": "COL",
    "Querétaro": "QUE", "Hidalgo": "HID", "State of Mexico": "MEX", "Tabasco": "TAB", "Nayarit": "NAY",
    "Guanajuato": "GUA", "Puebla": "PUE", "Yucatán": "YUC", "Quintana Roo": "ROO", "Sinaloa": "SIN",
    "Campeche": "CAM", "Michoacán": "MIC", "San Luis Potosí": "SLP", "Guerrero": "GRO", "Nuevo León": "NLE",
    "Baja California": "BCN", "Veracruz": "VER", "Chiapas": "CHP", "Baja California Sur": "BCS", "Zacatecas": "ZAC",
    "Jalisco": "JAL", "Tamaulipas": "TAM", "Oaxaca": "OAX", "Durango": "DUR", "Coahuila": "COA",
    "Sonora": "SON", "Chihuahua": "CHH"
  };

  const MIN_SELECTED_STATES = 3;

  // --- Board size ---
  // Two logical sizes; CSS scales the canvas to fit the screen. BOARD is the
  // design handoff's 420x600 board at 1.5x, which keeps the per-mode forces in
  // physics.js (tuned in px on a roughly 900x720 box) at a sensible scale.
  const BOARD_SCALE = 1.5;
  const BOARD = { width: 420 * BOARD_SCALE, height: 600 * BOARD_SCALE };
  // For TVs: about twice the room, with pieces the same size on screen
  const BIG_BOARD = { width: 1000, height: 1110 };

  function loadSelectedStateNames(country) {
    const { names, selectionStorageKey } = COUNTRIES[country];
    try {
      const raw = Game.storage.getItem(selectionStorageKey);
      if (raw) {
        const saved = JSON.parse(raw).filter(name => names.includes(name));
        if (saved.length >= MIN_SELECTED_STATES) return new Set(saved);
      }
    } catch (e) { /* ignore malformed storage */ }
    return new Set(names);
  }

  function saveSelectedStateNames(country, set) {
    try {
      Game.storage.setItem(COUNTRIES[country].selectionStorageKey, JSON.stringify([...set]));
    } catch (e) { /* ignore */ }
  }

  // Flag asset filename for a name — accents stripped so every file in
  // assets/ is plain ASCII ("Nuevo León" -> nuevo_leon.svg). Must match
  // normalizeName() in download-flags.js.
  function fileNameFor(name) {
    return name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ /g, '_') + '.svg';
  }

  // --- Flag images, shared by the board, the state picker and every look ---
  const flagImages = {};

  function flagImage(name) {
    if (!flagImages[name]) {
      const img = new Image();
      // Anything drawn before the flag arrived used a stand-in; redraw it.
      img.onload = () => Game.looks.flagLoaded(name);
      img.src = `assets/${fileNameFor(name)}`;
      flagImages[name] = img;
    }
    return flagImages[name];
  }

  function countryOf(name) {
    return Object.keys(COUNTRIES).find(key => COUNTRIES[key].names.includes(name));
  }

  // Radii from the design handoff: each piece is up to 1.32x the last, topping
  // out at 92px on the 420x600 board. Long ladders use a gentler step so the
  // biggest piece is always the same size.
  const MIN_RADIUS = 16;
  const MAX_RADIUS = 92;
  const MAX_GROWTH = 1.32;

  // Build TIERS (small -> large) from a ladder's names
  function buildTiers(names) {
    const maxIndex = Math.max(1, names.length - 1);
    const growth = Math.min(MAX_GROWTH, Math.pow(MAX_RADIUS / MIN_RADIUS, 1 / maxIndex));
    return names.map((name, index) => {
      const color = `hsl(${Math.round((index / maxIndex) * 330)}, 75%, 55%)`;
      return {
        level: index,
        radius: Math.round(MIN_RADIUS * BOARD_SCALE * Math.pow(growth, index)),
        name,
        color,
        edgeColor: FLAG_EDGE_COLORS[name] || color,
        imgObj: flagImage(name)
      };
    });
  }

  return {
    COUNTRIES,
    ABBRS,
    FLAG_EDGE_COLORS,
    MIN_SELECTED_STATES,
    BOARD_SCALE,
    BOARD,
    BIG_BOARD,
    loadSelectedStateNames,
    saveSelectedStateNames,
    fileNameFor,
    flagImage,
    countryOf,
    buildTiers
  };
})();
