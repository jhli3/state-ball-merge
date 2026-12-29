// --- Fair ribbons look: a one-color rosette per state ---
// Jen's tuned art from the Dec 28 design handoff (HANDOFF section 7c): soft
// scalloped folds, a gold badge and two streamers. The badge holds one symbol
// from the state's seal, redrawn simply, with the motto under it. It is never
// the official seal, because several states restrict how theirs is used.
Game.artRibbons = (function() {
  const { mix, lum, contrast, fitText, tracePoly, star, outline, flag, colorOf } = Game.artKit;
  const DISPLAY = ['"Rye",Georgia,serif', 400], UI = ['"Nunito",sans-serif', 700], UI_BOLD = ['"Nunito",sans-serif', 800];

  // Which seal symbol each state shows, see SYMBOLS
  const SEAL = {
    'Rhode Island': 'anchor', 'Delaware': 'wheat', 'Connecticut': 'vines', 'New Jersey': 'plows', 'New Hampshire': 'ship',
    'Vermont': 'pinecow', 'Massachusetts': 'star', 'Hawaii': 'sun', 'Maryland': 'calvert', 'West Virginia': 'rock',
    'South Carolina': 'palmetto', 'Maine': 'pinestar', 'Indiana': 'bison', 'Kentucky': 'handshake', 'Tennessee': 'numeral',
    'Virginia': 'spears', 'Ohio': 'wheatArrows', 'Pennsylvania': 'plow', 'Mississippi': 'eagle', 'Louisiana': 'pelican',
    'Alabama': 'riverMap', 'Arkansas': 'sword', 'North Carolina': 'horn', 'New York': 'mountainSun', 'Iowa': 'libertyCap',
    'Illinois': 'eagleRock', 'Wisconsin': 'badger', 'Florida': 'sabal', 'Missouri': 'bear', 'Oklahoma': 'fivePoints',
    'Washington': 'portrait', 'Georgia': 'archway', 'Michigan': 'elk', 'North Dakota': 'treeSheaves', 'South Dakota': 'steamboat',
    'Nebraska': 'anvil', 'Kansas': 'starsHills', 'Idaho': 'elkShield', 'Utah': 'beehive', 'Minnesota': 'loon',
    'Wyoming': 'lamps', 'Oregon': 'wagon', 'Colorado': 'eye', 'Nevada': 'oreCart', 'Arizona': 'pickShovel',
    'New Mexico': 'twoEagles', 'Montana': 'falls', 'California': 'helmet', 'Texas': 'starBranches', 'Alaska': 'northernLights'
  };

  // Symbols are solid black silhouettes about 1.5s tall around (0, 0); the gold
  // is applied afterwards. k: small helpers bound to the canvas and size.
  function helpers(t, s) {
    const at = pts => pts.map(([x, y]) => [x * s, y * s]);
    const h = {
      P(...pts) { t.beginPath(); tracePoly(t, at(pts)); t.fill(); },
      L(w, ...pts) { t.lineWidth = w * s; t.beginPath(); at(pts).forEach(([x, y]) => t.lineTo(x, y)); t.stroke(); },
      C(x, y, r) { t.beginPath(); t.arc(x * s, y * s, r * s, 0, 7); t.fill(); },
      E(x, y, rx, ry, a = 0) { t.beginPath(); t.ellipse(x * s, y * s, rx * s, ry * s, a, 0, 7); t.fill(); },
      S(x, y, R) { star(t, x * s, y * s, R * s, '#000'); },
      R(x, y, w, hh) { t.fillRect(x * s, y * s, w * s, hh * s); },
      Q(w, x0, y0, cx, cy, x1, y1) { t.lineWidth = w * s; t.beginPath(); t.moveTo(x0 * s, y0 * s); t.quadraticCurveTo(cx * s, cy * s, x1 * s, y1 * s); t.stroke(); },
      cut(fn) { t.globalCompositeOperation = 'destination-out'; fn(); t.globalCompositeOperation = 'source-over'; },
      place(x, y, a, k, fn) { t.save(); t.translate(x * s, y * s); t.rotate(a); t.scale(k, k); fn(); t.restore(); },
      pine(x, y, z) { for (let j = 0; j < 4; j++) { const w = z * (0.16 + j * 0.09), yy = y - z * 0.5 + j * z * 0.22; h.P([x, yy - z * 0.14], [x + w, yy + z * 0.12], [x - w, yy + z * 0.12]); } h.R(x - z * 0.04, y + z * 0.32, z * 0.08, z * 0.16); },
      sheaf(x, y, z) { for (let j = -3; j <= 3; j++) { h.L(z * 0.05, [x + j * z * 0.05, y + z * 0.75], [x, y + z * 0.15], [x + j * z * 0.14, y - z * 0.45]); for (let q = 0; q < 4; q++) h.E(x + j * z * 0.15, y - z * (0.48 + q * 0.11), z * 0.04, z * 0.075, j * 0.12); } h.R(x - z * 0.2, y + z * 0.12, z * 0.4, z * 0.09); },
      rays(x, y, r0, r1, n, w) { for (let q = 0; q < n; q++) { const a = Math.PI + q * Math.PI / (n - 1); h.L(w, [x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r1, y + Math.sin(a) * r1]); } },
      sun(x, y, r) { t.beginPath(); t.arc(x * s, y * s, r * s, Math.PI, 0); t.fill(); },
      shield(w) { t.lineWidth = w * s; t.beginPath(); t.moveTo(-0.62 * s, -0.7 * s); t.lineTo(0.62 * s, -0.7 * s); t.lineTo(0.62 * s, 0.05 * s); t.quadraticCurveTo(0.55 * s, 0.55 * s, 0, 0.8 * s); t.quadraticCurveTo(-0.55 * s, 0.55 * s, -0.62 * s, 0.05 * s); t.closePath(); t.stroke(); },
      eagle() {
        for (const m of [-1, 1]) { h.P([0, -0.2], [m * 0.35, -0.62], [m * 0.85, -0.72], [m * 0.78, -0.45], [m * 0.7, -0.4], [m * 0.68, -0.2], [m * 0.55, -0.18], [m * 0.5, 0], [m * 0.36, 0], [m * 0.15, 0.25]); h.L(0.07, [m * 0.1, 0.3], [m * 0.22, 0.52]); }
        h.E(0, 0.05, 0.2, 0.36); h.C(0.02, -0.42, 0.13); h.P([0.1, -0.5], [0.3, -0.4], [0.1, -0.34]); h.P([-0.1, 0.3], [0.1, 0.3], [0.2, 0.72], [-0.2, 0.72]);
      },
      elkHead() {
        h.P([-0.17, -0.1], [0.17, -0.1], [0.12, 0.3], [0.08, 0.5], [-0.08, 0.5], [-0.12, 0.3]);
        for (const m of [-1, 1]) { h.P([m * 0.14, -0.08], [m * 0.4, -0.14], [m * 0.16, 0.06]); h.Q(0.075, m * 0.09, -0.1, m * 0.62, -0.2, m * 0.5, -0.82); h.L(0.06, [m * 0.36, -0.22], [m * 0.24, -0.5]); h.L(0.06, [m * 0.48, -0.4], [m * 0.3, -0.66]); h.L(0.06, [m * 0.45, -0.32], [m * 0.72, -0.46]); h.L(0.06, [m * 0.52, -0.56], [m * 0.72, -0.72]); }
      },
      quadruped(o) { // body, legs and head for bison, bear, badger
        h.E(0.08, 0.02, o.len, o.fat); h.E(-0.26, -0.06 - o.hump, 0.3, 0.27 + o.hump); h.E(-0.6, o.headY, o.head, o.head * 0.95);
        for (const x of [-0.36, -0.2, 0.26, 0.42]) h.P([x - 0.07, 0.1], [x + 0.08, 0.1], [x + 0.06, o.foot], [x - 0.07, o.foot]);
      }
    };
    return h;
  }

  const SYMBOLS = {
    anchor(t, s) {
      t.lineWidth = s * 0.12; t.beginPath(); t.arc(0, -s * 0.68, s * 0.13, 0, 7); t.moveTo(0, -s * 0.55); t.lineTo(0, s * 0.62); t.moveTo(-s * 0.32, -s * 0.3); t.lineTo(s * 0.32, -s * 0.3); t.moveTo(-s * 0.6, s * 0.15); t.quadraticCurveTo(-s * 0.45, s * 0.7, 0, s * 0.62); t.quadraticCurveTo(s * 0.45, s * 0.7, s * 0.6, s * 0.15); t.stroke();
      for (const m of [-1, 1]) { t.beginPath(); tracePoly(t, [[m * s * 0.7, s * 0.05], [m * s * 0.5, s * 0.12], [m * s * 0.62, s * 0.28]]); t.fill(); }
    },
    wheat(t, s, h) { h.sheaf(0, 0, 1); },
    vines(t, s, h) {
      for (const x of [-0.5, 0, 0.5]) { h.L(0.06, [x, 0.75], [x, -0.6]); h.L(0.035, ...Array.from({ length: 21 }, (_, q) => [x + Math.sin(q * 0.8) * 0.12, 0.6 - q * 0.06])); for (let q = 0; q < 6; q++) h.C(x + 0.1 + (q % 2) * 0.07 - (q > 3 ? 0.04 : 0), -0.05 + Math.floor(q / 2) * 0.08, 0.045); }
    },
    plows(t, s, h) { h.shield(0.08); for (const [y, z] of [[-0.3, 0.4], [0.05, 0.4], [0.38, 0.34]]) { h.L(z * 0.12, [-0.18 - z * 0.5, y - z * 0.45], [-0.18 + z * 0.1, y + z * 0.1], [-0.18 + z * 0.55, y + z * 0.1]); h.P([-0.18, y + z * 0.05], [-0.18 + z * 0.35, y + z * 0.05], [-0.18 + z * 0.15, y + z * 0.35]); } },
    ship(t, s, h) {
      h.P([-0.75, 0.3], [0.75, 0.3], [0.55, 0.58], [-0.6, 0.58]);
      for (const x of [-0.38, 0, 0.38]) { h.L(0.05, [x, 0.3], [x, -0.72]); for (let q = 0; q < 3; q++) h.R(x - 0.24 + q * 0.04, -0.62 + q * 0.3, 0.48 - q * 0.08, 0.2); }
      h.L(0.03, ...Array.from({ length: 21 }, (_, q) => [-0.85 + q * 0.085, 0.72 + Math.sin(q) * 0.04]));
    },
    pinecow(t, s, h) { h.pine(-0.05, -0.12, 1.2); h.E(0.42, 0.5, 0.24, 0.13); h.E(0.68, 0.4, 0.09, 0.07); for (const x of [0.25, 0.33, 0.5, 0.58]) h.L(0.05, [x, 0.55], [x, 0.75]); for (let j = -2; j <= 2; j++) h.L(0.035, [-0.6, 0.75], [-0.6 + j * 0.07, 0.3]); },
    star(t, s, h) { h.S(0, 0, 0.85); },
    sun(t, s, h) { h.R(-0.85, 0.3, 1.7, 0.08); h.sun(0, 0.3, 0.4); h.rays(0, 0.3, 0.5, 0.8, 9, 0.06); h.S(0, -0.68, 0.14); },
    calvert(t, s, h) {
      h.shield(0.07); t.save(); t.beginPath(); t.moveTo(-0.6 * s, -0.7 * s); t.lineTo(0.6 * s, -0.7 * s); t.lineTo(0.6 * s, 0.05 * s); t.quadraticCurveTo(0.55 * s, 0.55 * s, 0, 0.8 * s); t.quadraticCurveTo(-0.55 * s, 0.55 * s, -0.6 * s, 0.05 * s); t.closePath(); t.clip();
      for (let q = 1; q < 6; q += 2) h.R(-0.6 + q * 0.2, -0.7, 0.2, 1.6); t.globalCompositeOperation = 'xor'; h.P([-0.6, -0.2], [0.6, 0.5], [0.6, 0.25], [-0.6, -0.45]); t.restore();
    },
    rock(t, s, h) {
      t.beginPath(); t.moveTo(-s * 0.75, s * 0.6); t.quadraticCurveTo(-s * 0.8, -s * 0.3, -s * 0.3, -s * 0.55); t.quadraticCurveTo(s * 0.4, -s * 0.75, s * 0.72, -s * 0.2); t.quadraticCurveTo(s * 0.9, s * 0.3, s * 0.75, s * 0.6); t.closePath(); t.fill();
      h.cut(() => { t.textAlign = 'center'; t.textBaseline = 'middle'; t.font = `800 ${s * 0.24}px sans-serif`; t.fillText('JUNE 20', 0, -s * 0.08); t.fillText('1863', 0, s * 0.24); });
    },
    palmetto(t, s, h) { h.R(-0.05, -0.35, 0.1, 0.95); for (let q = 0; q < 9; q++) h.place(0, -0.38, -Math.PI + q * Math.PI / 8, 1, () => h.E(0.3, 0, 0.32, 0.07)); h.place(0, 0.62, -0.12, 1, () => h.R(-0.75, -0.06, 1.5, 0.12)); },
    pinestar(t, s, h) { h.pine(0, 0.12, 1.2); h.S(0, -0.82, 0.14); },

    bison(t, s, h) {
      h.quadruped({ len: 0.52, fat: 0.25, hump: 0.12, headY: 0.12, head: 0.2, foot: 0.52 }); h.P([-0.74, 0.18], [-0.5, 0.2], [-0.6, 0.46]); h.Q(0.05, -0.62, -0.04, -0.72, -0.12, -0.66, -0.22); h.Q(0.045, 0.56, -0.06, 0.76, 0, 0.7, 0.26); h.R(-0.85, 0.54, 1.7, 0.06);
      h.sun(0.5, -0.34, 0.16); h.rays(0.5, -0.34, 0.22, 0.34, 7, 0.035);
    },
    handshake(t, s, h) {
      h.place(0, 0, 0, 1, () => { h.P([-0.88, -0.26], [-0.56, -0.32], [-0.5, 0.18], [-0.84, 0.24]); h.P([0.88, -0.26], [0.56, -0.32], [0.5, 0.18], [0.84, 0.24]); h.P([-0.52, -0.24], [-0.08, -0.26], [0.2, -0.2], [0.52, -0.24], [0.48, 0.12], [0.26, 0.3], [0.06, 0.36], [-0.2, 0.28], [-0.48, 0.1]); });
      h.cut(() => { h.L(0.035, [-0.04, -0.14], [0.14, -0.02], [0.34, 0.16]); for (const x of [-0.18, -0.03, 0.12]) h.L(0.03, [x + 0.05, 0.08], [x + 0.14, 0.28]); h.L(0.035, [-0.55, -0.3], [-0.49, 0.18]); h.L(0.035, [0.55, -0.3], [0.49, 0.18]); }); h.S(0, -0.62, 0.15); h.S(0, 0.66, 0.15);
    },
    numeral(t, s, h) { t.textAlign = 'center'; t.textBaseline = 'middle'; t.font = `700 ${s * 0.72}px Georgia,serif`; t.fillText('XVI', 0, -s * 0.02); h.R(-0.75, -0.48, 1.5, 0.07); h.R(-0.75, 0.4, 1.5, 0.07); h.S(0, -0.72, 0.13); h.S(-0.3, 0.68, 0.11); h.S(0.3, 0.68, 0.11); h.S(0, 0.68, 0.11); },
    spears(t, s, h) { h.place(0, 0, 0.6, 1, () => { h.R(-0.035, -0.5, 0.07, 1.3); h.P([0, -0.92], [0.13, -0.6], [0, -0.46], [-0.13, -0.6]); }); h.place(0, 0, -0.6, 1, () => { h.P([0, -0.92], [0.08, -0.78], [0.08, 0.3], [-0.08, 0.3], [-0.08, -0.78]); h.R(-0.24, 0.3, 0.48, 0.08); h.R(-0.045, 0.36, 0.09, 0.3); h.C(0, 0.7, 0.08); }); },
    wheatArrows(t, s, h) { h.sun(0, -0.12, 0.3); h.rays(0, -0.12, 0.38, 0.62, 9, 0.045); h.L(0.05, [-0.85, -0.06], [0.85, -0.06]); h.sheaf(0.4, 0.45, 0.48); for (let j = -2; j <= 2; j++) { h.L(0.035, [-0.42 + j * 0.05, 0.78], [-0.42 + j * 0.1, 0.12]); h.P([-0.42 + j * 0.1, 0.02], [-0.37 + j * 0.1, 0.16], [-0.47 + j * 0.1, 0.16]); } h.R(-0.56, 0.44, 0.28, 0.07); },
    plow(t, s, h) { h.Q(0.09, -0.8, -0.42, -0.3, -0.3, 0.05, 0.3); h.Q(0.07, -0.7, -0.18, -0.3, -0.1, -0.05, 0.34); h.L(0.09, [-0.12, 0.05], [0.8, -0.12]); h.P([-0.12, 0.26], [0.5, 0.34], [0.32, 0.56], [-0.18, 0.52]); h.C(0.66, 0.2, 0.17); h.cut(() => h.C(0.66, 0.2, 0.09)); h.L(0.05, [0.66, 0.2], [0.66, -0.1]); h.R(-0.8, 0.62, 1.6, 0.06); },
    eagle(t, s, h) { h.eagle(); h.cut(() => h.P([-0.2, -0.12], [0.2, -0.12], [0.2, 0.12], [0, 0.32], [-0.2, 0.12])); h.P([-0.15, -0.07], [0.15, -0.07], [0.15, 0.1], [0, 0.25], [-0.15, 0.1]); },
    pelican(t, s, h) { h.E(0.12, 0.12, 0.4, 0.28, 0.2); h.Q(0.13, -0.14, 0.1, -0.42, -0.2, -0.16, -0.52); h.C(-0.14, -0.55, 0.12); h.P([-0.2, -0.62], [-0.52, -0.1], [-0.3, -0.12], [-0.12, -0.44]); h.P([0.12, -0.05], [0.3, -0.62], [0.72, -0.5], [0.52, 0.16]); h.P([-0.62, 0.5], [0.62, 0.5], [0.42, 0.74], [-0.42, 0.74]); for (const x of [-0.42, -0.2, 0.02]) { h.C(x, 0.42, 0.09); h.P([x - 0.02, 0.28], [x + 0.04, 0.4], [x - 0.08, 0.4]); } },
    riverMap(t, s, h) { if (outline(t, 'Alabama', 0, 0, s * 1.6, s * 1.6)) t.fill(); h.cut(() => { h.L(0.045, [-0.12, 0.6], [-0.1, 0.3], [-0.22, 0.05], [-0.2, -0.25], [-0.02, -0.45]); h.L(0.04, [-0.1, 0.3], [0.08, 0.14], [0.2, 0.08], [0.24, -0.18]); h.L(0.045, [-0.42, -0.52], [-0.1, -0.6], [0.1, -0.68], [0.26, -0.76]); }); },
    sword(t, s, h) { h.P([0, -0.88], [0.1, -0.7], [0.08, 0.3], [-0.08, 0.3], [-0.1, -0.7]); h.R(-0.4, 0.3, 0.8, 0.1); h.R(-0.06, 0.38, 0.12, 0.32); h.C(0, 0.76, 0.1); for (const m of [-1, 1]) { h.Q(0.05, m * 0.12, 0.2, m * 0.7, 0, m * 0.56, -0.62); for (let q = 0; q < 5; q++) h.E(m * (0.4 + q * 0.055), 0.02 - q * 0.15, 0.14, 0.055, m * (-0.5 - q * 0.12)); } },
    horn(t, s, h) { t.beginPath(); t.moveTo(-0.8 * s, -0.5 * s); t.quadraticCurveTo(-0.72 * s, 0.4 * s, 0.1 * s, 0.5 * s); t.lineTo(0.28 * s, -0.12 * s); t.quadraticCurveTo(-0.42 * s, -0.02 * s, -0.62 * s, -0.56 * s); t.closePath(); t.fill(); h.cut(() => { for (const [a, b, c, d] of [[-0.64, 0.1, -0.44, -0.18], [-0.4, 0.34, -0.2, -0.05], [-0.12, 0.48, 0.02, -0.08]]) h.L(0.035, [a, b], [c, d]); }); h.E(0.2, 0.2, 0.1, 0.34, 0.28); for (const [x, y, r] of [[0.42, 0.02, 0.13], [0.5, 0.28, 0.15], [0.72, 0.12, 0.12], [0.74, 0.4, 0.13], [0.4, 0.5, 0.12], [0.6, 0.56, 0.1]]) h.C(x, y, r); },
    mountainSun(t, s, h) { h.sun(0, -0.05, 0.34); h.rays(0, -0.05, 0.44, 0.76, 11, 0.05); h.cut(() => h.P([-0.9, 0.36], [-0.4, -0.2], [-0.1, 0.08], [0.2, -0.26], [0.9, 0.36])); h.P([-0.85, 0.32], [-0.4, -0.14], [-0.1, 0.14], [0.2, -0.2], [0.85, 0.32]); for (const y of [0.44, 0.6]) h.L(0.06, [-0.7 + y * 0.3, y], [0.7 - y * 0.3, y]); },
    libertyCap(t, s, h) { h.L(0.08, [0, 0.85], [0, -0.3]); t.beginPath(); t.moveTo(-0.34 * s, -0.2 * s); t.quadraticCurveTo(-0.38 * s, -0.8 * s, 0.08 * s, -0.82 * s); t.quadraticCurveTo(0.5 * s, -0.8 * s, 0.44 * s, -0.42 * s); t.quadraticCurveTo(0.32 * s, -0.56 * s, 0.32 * s, -0.2 * s); t.closePath(); t.fill(); h.R(-0.4, -0.2, 0.78, 0.12); h.sheaf(-0.48, 0.38, 0.44); h.sheaf(0.48, 0.38, 0.44); },
    eagleRock(t, s, h) { h.place(0, -0.16, 0, 0.88, () => h.eagle()); h.P([-0.6, 0.78], [-0.46, 0.44], [-0.1, 0.34], [0.34, 0.4], [0.62, 0.78]); h.cut(() => h.L(0.04, [-0.5, 0.6], [-0.1, 0.52], [0.5, 0.62])); },
    badger(t, s, h) { h.quadruped({ len: 0.56, fat: 0.22, hump: -0.06, headY: 0.08, head: 0.17, foot: 0.36 }); h.P([-0.7, -0.02], [-0.92, 0.18], [-0.66, 0.24]); h.C(-0.54, -0.1, 0.06); h.P([0.55, -0.1], [0.85, 0.06], [0.55, 0.14]); h.cut(() => h.L(0.045, [-0.86, 0.14], [-0.6, 0.0], [-0.24, -0.1])); h.R(-0.85, 0.42, 1.7, 0.07); h.S(0, -0.52, 0.17); },
    sabal(t, s, h) { h.P([-0.07, 0.7], [-0.04, -0.2], [0.04, -0.2], [0.07, 0.7]); for (let q = 0; q < 12; q++) h.place(0, -0.32, q * Math.PI / 6, 1, () => { h.L(0.03, [0, 0], [0.32, 0]); for (let f = -2; f <= 2; f++) h.L(0.035, [0.24, 0], [0.46 - Math.abs(f) * 0.03, f * 0.055]); }); h.R(-0.5, 0.68, 1, 0.07); h.sun(0.56, 0.42, 0.15); },
    bear(t, s, h) { h.quadruped({ len: 0.56, fat: 0.28, hump: 0.04, headY: -0.1, head: 0.19, foot: 0.5 }); h.P([-0.68, -0.18], [-0.9, -0.02], [-0.66, 0.06]); h.C(-0.52, -0.28, 0.07); h.R(-0.85, 0.54, 1.7, 0.07); h.S(-0.24, -0.66, 0.12); h.S(0.06, -0.72, 0.15); h.S(0.36, -0.66, 0.12); },
    fivePoints(t, s, h) { h.S(0, 0.02, 0.82); h.cut(() => { h.C(0, 0.02, 0.24); }); h.S(0, 0.02, 0.18); for (let k = 0; k < 5; k++) for (const d of [-0.16, 0, 0.16]) { const a = -Math.PI / 2 + Math.PI / 5 + k * Math.PI * 0.4 + d; h.C(Math.cos(a) * 0.74, 0.02 + Math.sin(a) * 0.74, 0.045); } },
    portrait(t, s, h) { t.beginPath(); t.moveTo(-0.3 * s, -0.3 * s); t.bezierCurveTo(-0.28 * s, -0.86 * s, 0.4 * s, -0.86 * s, 0.4 * s, -0.3 * s); t.lineTo(0.5 * s, 0.12 * s); t.lineTo(0.26 * s, 0.1 * s); t.lineTo(0.24 * s, 0.34 * s); t.lineTo(0.66 * s, 0.56 * s); t.lineTo(0.72 * s, 0.8 * s); t.lineTo(-0.6 * s, 0.8 * s); t.lineTo(-0.5 * s, 0.54 * s); t.lineTo(-0.12 * s, 0.36 * s); t.lineTo(-0.14 * s, 0.22 * s); t.lineTo(-0.28 * s, 0.2 * s); t.lineTo(-0.3 * s, 0.04 * s); t.lineTo(-0.35 * s, 0); t.lineTo(-0.44 * s, -0.08 * s); t.closePath(); t.fill(); h.cut(() => { h.Q(0.04, -0.08, -0.62, 0.02, -0.3, 0.22, -0.12); h.L(0.035, [-0.12, 0.4], [0, 0.62], [0.2, 0.36]); }); },
    archway(t, s, h) { t.lineWidth = s * 0.17; t.beginPath(); t.arc(0, s * 0.02, s * 0.6, Math.PI * 1.08, Math.PI * 1.92); t.stroke(); for (const x of [-0.5, 0, 0.5]) { h.R(x - 0.085, -0.06, 0.17, 0.64); h.R(x - 0.14, -0.14, 0.28, 0.1); h.R(x - 0.14, 0.56, 0.28, 0.08); } h.R(-0.78, 0.66, 1.56, 0.1); },
    elk(t, s, h) { h.place(0, 0.16, 0, 1.05, () => h.elkHead()); },
    treeSheaves(t, s, h) { h.R(-0.06, -0.1, 0.12, 0.7); for (const [x, y, r] of [[0, -0.5, 0.28], [-0.28, -0.32, 0.22], [0.28, -0.32, 0.22], [0, -0.22, 0.24]]) h.C(x, y, r); for (const x of [-0.46, 0.46]) h.sheaf(x, 0.42, 0.42); h.R(-0.7, 0.74, 1.4, 0.06); },
    steamboat(t, s, h) { h.P([-0.85, 0.28], [0.75, 0.28], [0.68, 0.5], [-0.74, 0.5]); h.R(-0.62, 0.02, 1.1, 0.2); h.R(-0.48, -0.2, 0.72, 0.16); for (const x of [-0.42, -0.24]) { h.R(x, -0.62, 0.09, 0.42); h.R(x - 0.03, -0.66, 0.15, 0.07); } h.E(-0.05, -0.74, 0.18, 0.07); h.E(0.26, -0.7, 0.14, 0.05); h.C(0.66, 0.22, 0.24); h.cut(() => { h.C(0.66, 0.22, 0.17); for (let k = 0; k < 7; k++) h.R(-0.55 + k * 0.14, 0.07, 0.07, 0.09); }); for (let k = 0; k < 4; k++) h.place(0.66, 0.22, k * Math.PI / 4, 1, () => h.R(-0.2, -0.02, 0.4, 0.04)); h.L(0.045, [-0.85, 0.66], [-0.5, 0.62], [-0.2, 0.68], [0.15, 0.62], [0.5, 0.68], [0.85, 0.62]); },
    anvil(t, s, h) { h.P([-0.8, -0.06], [-0.34, -0.14], [0.6, -0.14], [0.6, 0.12], [0.2, 0.2], [0.18, 0.4], [0.42, 0.62], [-0.38, 0.62], [-0.14, 0.4], [-0.16, 0.18], [-0.5, 0.1]); h.place(0.12, -0.42, -0.5, 1, () => { h.R(-0.05, -0.06, 0.7, 0.09); h.R(-0.17, -0.2, 0.2, 0.38); }); h.R(-0.6, 0.68, 1.2, 0.08); },
    starsHills(t, s, h) { for (let r = 0; r < 4; r++) for (let k = 0; k < 7 - r % 2; k++) h.S(-0.6 + k * 0.2 + (r % 2) * 0.1, -0.66 + r * 0.17, 0.075); h.sun(0.2, 0.3, 0.22); h.P([-0.85, 0.3], [-0.4, 0.14], [0, 0.3], [0.4, 0.24], [0.85, 0.32], [0.85, 0.42], [-0.85, 0.42]); for (const y of [0.52, 0.64, 0.76]) h.L(0.05, [-0.78 + (y - 0.5) * 0.7, y], [0.78 - (y - 0.5) * 0.7, y]); },
    elkShield(t, s, h) { h.place(0, -0.32, 0, 0.66, () => h.elkHead()); h.P([-0.42, 0.1], [0.42, 0.1], [0.42, 0.42], [0, 0.84], [-0.42, 0.42]); h.cut(() => { h.P([-0.34, 0.44], [-0.1, 0.24], [0.04, 0.36], [0.18, 0.2], [0.34, 0.44], [0, 0.74]); }); h.P([-0.05, 0.7], [0.0, 0.44], [0.1, 0.52], [0.05, 0.7]); },
    beehive(t, s, h) { for (let k = 0; k < 6; k++) { const w = [0.18, 0.34, 0.46, 0.54, 0.58, 0.6][k]; t.beginPath(); t.roundRect(-w * s, (-0.72 + k * 0.21) * s, w * 2 * s, 0.18 * s, 0.09 * s); t.fill(); } h.cut(() => { h.sun(0, 0.52, 0.14); h.R(-0.14, 0.42, 0.28, 0.2); }); h.R(-0.76, 0.58, 1.52, 0.09); for (const [x, y] of [[-0.68, -0.4], [0.66, -0.52], [0.74, -0.06]]) { h.E(x, y, 0.08, 0.05); h.E(x - 0.02, y - 0.07, 0.03, 0.055, 0.4); h.E(x + 0.04, y - 0.07, 0.03, 0.055, -0.2); } },
    loon(t, s, h) { h.E(0.12, 0.2, 0.56, 0.2, -0.05); h.Q(0.17, -0.3, 0.2, -0.5, 0, -0.34, -0.2); h.C(-0.34, -0.26, 0.13); h.P([-0.42, -0.34], [-0.78, -0.24], [-0.42, -0.18]); h.P([0.6, 0.1], [0.82, 0.04], [0.62, 0.28]); h.cut(() => { for (let r = 0; r < 2; r++) for (let k = 0; k < 6; k++) h.C(-0.06 + k * 0.1 + r * 0.05, 0.12 + r * 0.09, 0.024); h.C(-0.38, -0.28, 0.028); }); for (const y of [0.48, 0.62]) h.L(0.05, [-0.7 + y * 0.2, y], [0.7 - y * 0.2, y]); star(t, 0.3 * s, -0.5 * s, 0.26 * s, '#000', 4, 0.28); },
    lamps(t, s, h) { for (const m of [-1, 1]) { const x = m * 0.48; h.R(x - 0.09, -0.28, 0.18, 0.88); h.R(x - 0.16, -0.36, 0.32, 0.09); h.R(x - 0.17, 0.58, 0.34, 0.1); h.E(x, -0.44, 0.17, 0.07); h.P([x, -0.82], [x + 0.08, -0.6], [x, -0.48], [x - 0.08, -0.6]); } h.S(0, -0.02, 0.27); h.L(0.06, [-0.4, 0.4], [-0.1, 0.34], [0.12, 0.42], [0.4, 0.34]); h.R(-0.8, 0.7, 1.6, 0.07); },
    wagon(t, s, h) { t.beginPath(); t.moveTo(-0.66 * s, 0.1 * s); t.quadraticCurveTo(-0.92 * s, -0.5 * s, -0.5 * s, -0.56 * s); t.quadraticCurveTo(0, -0.42 * s, 0.5 * s, -0.56 * s); t.quadraticCurveTo(0.88 * s, -0.5 * s, 0.62 * s, 0.1 * s); t.closePath(); t.fill(); h.cut(() => { for (const x of [-0.32, 0, 0.32]) h.Q(0.035, x, 0.08, x * 1.4, -0.24, x * 1.1, -0.52); }); h.P([-0.7, 0.15], [0.66, 0.15], [0.56, 0.36], [-0.6, 0.36]); for (const x of [-0.4, 0.38]) { t.lineWidth = 0.06 * s; t.beginPath(); t.arc(x * s, 0.44 * s, 0.24 * s, 0, 7); t.stroke(); for (let k = 0; k < 4; k++) h.place(x, 0.44, k * Math.PI / 4, 1, () => h.R(-0.22, -0.02, 0.44, 0.04)); } h.L(0.05, [0.6, 0.3], [0.9, 0.4]); },
    eye(t, s, h) { h.P([0, -0.8], [0.72, 0.52], [-0.72, 0.52]); h.cut(() => h.P([0, -0.62], [0.56, 0.42], [-0.56, 0.42])); h.E(0, 0.1, 0.3, 0.16); h.cut(() => h.C(0, 0.1, 0.13)); h.C(0, 0.1, 0.075); for (const [x, y, a] of [[-0.62, -0.42, 0.6], [0.62, -0.42, -0.6], [-0.86, 0.02, 0.2], [0.86, 0.02, -0.2]]) h.place(x, y, a, 1, () => h.R(-0.13, -0.025, 0.26, 0.05)); h.L(0.05, [-0.5, 0.7], [0.5, 0.7]); },
    oreCart(t, s, h) { h.P([-0.62, -0.08], [0.62, -0.08], [0.46, 0.4], [-0.46, 0.4]); for (const [x, y, r] of [[-0.36, -0.18, 0.16], [-0.1, -0.24, 0.19], [0.18, -0.2, 0.17], [0.4, -0.16, 0.13]]) h.C(x, y, r); h.cut(() => { h.L(0.04, [-0.56, 0.04], [0.56, 0.04]); for (const x of [-0.24, 0.24]) h.L(0.04, [x, 0.06], [x * 0.85, 0.36]); }); for (const x of [-0.3, 0.3]) { h.C(x, 0.52, 0.14); h.cut(() => h.C(x, 0.52, 0.05)); } h.R(-0.85, 0.68, 1.7, 0.07); h.P([-0.85, -0.42], [-0.5, -0.76], [-0.3, -0.58], [0, -0.86], [0.3, -0.58], [0.52, -0.74], [0.85, -0.42], [0.5, -0.56], [0.3, -0.46], [0, -0.66], [-0.3, -0.46], [-0.5, -0.58]); },
    pickShovel(t, s, h) { h.place(0, 0.02, 0.7, 1, () => { h.R(-0.045, -0.6, 0.09, 1.35); h.Q(0.12, -0.5, -0.42, 0, -0.86, 0.5, -0.42); }); h.place(0, 0.02, -0.7, 1, () => { h.R(-0.045, -0.4, 0.09, 1.0); h.R(-0.14, 0.62, 0.28, 0.08); h.P([-0.18, -0.36], [0.18, -0.36], [0.18, -0.68], [0, -0.92], [-0.18, -0.68]); }); },
    twoEagles(t, s, h) { h.place(0.14, -0.1, 0, 0.92, () => h.eagle()); h.cut(() => h.place(-0.44, 0.42, 0, 0.5, () => h.eagle())); h.place(-0.44, 0.42, 0, 0.42, () => h.eagle()); h.R(-0.8, 0.76, 1.5, 0.06); },
    falls(t, s, h) { h.P([-0.85, -0.12], [-0.5, -0.66], [-0.26, -0.36], [0.06, -0.8], [0.36, -0.34], [0.56, -0.56], [0.85, -0.12]); h.R(-0.85, -0.04, 0.42, 0.62); h.R(0.43, -0.04, 0.42, 0.62); for (const x of [-0.34, -0.2, -0.06, 0.08, 0.22, 0.34]) h.L(0.07, [x, 0], [x, 0.5]); for (const y of [0.68, 0.8]) h.L(0.05, [-0.6, y], [-0.2, y - 0.03], [0.2, y + 0.02], [0.6, y]); },
    helmet(t, s, h) { t.beginPath(); t.moveTo(-0.42 * s, 0.1 * s); t.bezierCurveTo(-0.5 * s, -0.64 * s, 0.4 * s, -0.7 * s, 0.42 * s, 0.02 * s); t.lineTo(0.5 * s, 0.6 * s); t.lineTo(0.14 * s, 0.44 * s); t.lineTo(-0.02 * s, 0.1 * s); t.lineTo(-0.2 * s, 0.12 * s); t.lineTo(-0.28 * s, 0.56 * s); t.lineTo(-0.44 * s, 0.4 * s); t.closePath(); t.fill(); t.lineWidth = 0.2 * s; t.beginPath(); t.arc(0.02 * s, 0, 0.66 * s, Math.PI * 1.1, Math.PI * 2.12); t.stroke(); h.cut(() => { for (let k = 0; k < 14; k++) { const a = Math.PI * 1.12 + k * 0.23; h.L(0.022, [0.02 + Math.cos(a) * 0.6, Math.sin(a) * 0.6], [0.02 + Math.cos(a) * 0.78, Math.sin(a) * 0.78]); } }); },
    starBranches(t, s, h) { h.S(0, -0.12, 0.5); for (const m of [-1, 1]) { h.Q(0.045, 0, 0.76, m * 0.8, 0.6, m * 0.7, -0.3); for (let q = 0; q < 7; q++) { const u = q / 7, x = m * (0.24 + 0.52 * Math.sin(u * 1.7)), y = 0.68 - u * 0.95; h.E(x + m * 0.1, y, 0.12, 0.045, m * (-0.9 + u * 0.2)); h.E(x - m * 0.06, y - 0.05, 0.11, 0.04, m * (-1.5 - u * 0.4)); } } },
    northernLights(t, s, h) { h.rays(0, 0.1, 0.42, 0.86, 13, 0.05); h.P([-0.85, 0.3], [-0.5, -0.1], [-0.3, 0.06], [0, -0.36], [0.28, 0.04], [0.5, -0.14], [0.85, 0.3]); h.cut(() => h.P([-0.1, -0.1], [0, -0.26], [0.12, -0.08], [0.04, -0.12], [0, -0.04])); h.R(-0.85, 0.36, 1.7, 0.06); for (const y of [0.52, 0.66, 0.8]) h.L(0.05, [-0.7 + (y - 0.5) * 0.8, y], [0.7 - (y - 0.5) * 0.8, y]); }
  };

  // Light gold on dark ribbons, dark bronze on light ones, whichever reads
  // better. Ribbon colors are picked so this always reaches 4.5:1.
  const GOLD_LIGHT = '#f1d27a', GOLD_DARK = '#4a3206';
  const usesDarkGold = c => contrast(GOLD_DARK, c) > contrast(GOLD_LIGHT, c);
  const goldInk = c => usesDarkGold(c) ? GOLD_DARK : GOLD_LIGHT;
  function goldGradient(g, r, c) {
    const gg = g.createLinearGradient(-r, -r, r, r);
    (usesDarkGold(c) ? ['#5c3f0b', '#3e2904', '#54390a'] : ['#f8e7a2', '#e9c65a', '#f3d77e']).forEach((col, i) => gg.addColorStop(i / 2, col));
    return gg;
  }

  function arcText(g, text, rad, size, col, isBottom) {
    g.save(); g.font = `700 ${size}px ${UI[0]}`; g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    const widths = [...text].map(ch => g.measureText(ch).width), total = widths.reduce((a, b) => a + b, 0) * 1.08;
    const span = total / rad; let used = 0;
    [...text].forEach((ch, k) => {
      const mid = (used + widths[k] / 2) * 1.08 / rad; used += widths[k];
      g.save(); g.rotate(isBottom ? Math.PI / 2 + span / 2 - mid : -Math.PI / 2 - span / 2 + mid); g.translate(rad, 0); g.rotate(isBottom ? -Math.PI / 2 : Math.PI / 2); g.fillText(ch, 0, 0); g.restore();
    });
    g.restore();
  }

  function fluted(g, ro, ri, col, n) {
    g.beginPath();
    for (let k = 0; k < n; k++) { const a0 = k / n * Math.PI * 2, a1 = (k + 1) / n * Math.PI * 2, am = (a0 + a1) / 2; if (!k) g.moveTo(Math.cos(a0) * ro, Math.sin(a0) * ro); g.quadraticCurveTo(Math.cos(am) * ro * 1.06, Math.sin(am) * ro * 1.06, Math.cos(a1) * ro, Math.sin(a1) * ro); }
    g.closePath();
    const base = g.createRadialGradient(0, 0, ri, 0, 0, ro * 1.05); base.addColorStop(0, mix(col, '#000000', 0.18)); base.addColorStop(0.35, col); base.addColorStop(1, mix(col, '#ffffff', 0.12)); g.fillStyle = base; g.fill();
    g.save(); g.clip(); g.fillStyle = lum(col) > 0.8 ? 'rgba(120,100,70,.12)' : 'rgba(0,0,0,.16)';
    for (let k = 0; k < n; k++) { const a = (k + 1) / n * Math.PI * 2, w = Math.PI / n * 0.5; g.beginPath(); tracePoly(g, [[a - w * 0.3, ri], [a - w, ro * 1.1], [a + w, ro * 1.1], [a + w * 0.3, ri]].map(([b, d]) => [Math.cos(b) * d, Math.sin(b) * d])); g.fill(); }
    g.restore();
  }

  function streamer(g, x, angle, w, L, col, lines) {
    g.save(); g.translate(x, 0); g.rotate(angle);
    const gr = g.createLinearGradient(-w / 2, 0, w / 2, 0); gr.addColorStop(0, mix(col, '#000000', 0.12)); gr.addColorStop(0.45, mix(col, '#ffffff', 0.1)); gr.addColorStop(1, mix(col, '#000000', 0.18));
    g.fillStyle = gr; g.beginPath(); g.moveTo(-w / 2, 0); g.lineTo(w / 2, 0); g.lineTo(w / 2, L); for (let k = 0; k <= 6; k++) g.lineTo(w / 2 - k * w / 6, L - (k % 2 ? w * 0.12 : 0)); g.closePath(); g.fill();
    g.fillStyle = goldInk(col); g.textAlign = 'center'; g.textBaseline = 'middle';
    let y = L * 0.64; lines.forEach(line => { const fs = fitText(g, line, w * 0.84, w * 0.22, UI_BOLD); g.fillText(line, 0, y); y += fs * 1.35; });
    g.restore();
  }

  // Draws the symbol on its own canvas, then floods it with gold
  function emblem(g, name, s, col) {
    const c = document.createElement('canvas'), size = Math.ceil(s * 2.4), k = 3;
    c.width = c.height = size * k;
    const t = c.getContext('2d'); t.scale(k, k); t.translate(size / 2, size / 2); t.fillStyle = t.strokeStyle = '#000'; t.lineCap = t.lineJoin = 'round';
    SYMBOLS[SEAL[name]](t, s, helpers(t, s));
    t.globalCompositeOperation = 'source-in'; t.fillStyle = goldGradient(t, s, col); t.fillRect(-size / 2, -size / 2, size, size);
    g.drawImage(c, -size / 2, -size / 2, size, size);
  }

  function draw(g, place, r) {
    const { info } = place, col = colorOf(place), ink = goldInk(col), big = r >= 44, mid = r >= 28;
    const w = r * 0.46, L = r * 1.7;
    const second = String(info ? info.year : `No. ${place.number}`);
    streamer(g, -r * 0.16, 0.1, w, L, col, big ? ['PRIZE', 'RIBBON'] : []);
    streamer(g, r * 0.16, -0.1, w, L * 0.94, col, big ? [place.abbr, second] : []);
    fluted(g, r * 0.92, r * 0.3, col, Math.max(14, Math.round(r * 0.32)));
    const satin = g.createLinearGradient(-r, -r, r * 0.6, r * 0.6); satin.addColorStop(0, 'rgba(255,255,255,.28)'); satin.addColorStop(0.45, 'rgba(255,255,255,0)'); satin.addColorStop(1, 'rgba(0,0,0,.1)'); g.fillStyle = satin; g.beginPath(); g.arc(0, 0, r * 0.94, 0, 7); g.fill();

    const br = r * 0.46;
    g.save(); g.shadowColor = 'rgba(0,0,0,.3)'; g.shadowBlur = r * 0.05; g.shadowOffsetY = r * 0.02;
    const button = g.createRadialGradient(-br * 0.3, -br * 0.35, br * 0.1, 0, 0, br); button.addColorStop(0, mix(col, '#ffffff', 0.08)); button.addColorStop(1, mix(col, '#000000', 0.06)); g.fillStyle = button; g.beginPath(); g.arc(0, 0, br, 0, 7); g.fill(); g.restore();

    const ring = (k, lw) => { g.strokeStyle = ink; g.lineWidth = lw; g.beginPath(); g.arc(0, 0, br * k, 0, 7); g.stroke(); };
    if (!mid) {
      ring(0.86, Math.max(0.6, br * 0.05)); g.fillStyle = ink; g.textAlign = 'center'; g.textBaseline = 'middle';
      fitText(g, place.abbr, br * 1.3, br * 0.62, DISPLAY); g.fillText(place.abbr, 0, br * 0.05); return;
    }
    ring(0.9, Math.max(0.8, br * 0.035)); ring(0.6, Math.max(0.8, br * 0.035));
    const around = (text, isBottom) => { const max = br * 0.75 * Math.PI * 0.88 / 1.08; arcText(g, text, br * 0.75, fitText(g, text, max, br * 0.16, UI), ink, isBottom); };
    around(place.name.toUpperCase(), false);
    around(info ? (info.motto || String(info.year)).toUpperCase() : Game.config.COUNTRIES[place.country].label.toUpperCase(), true);
    if (info) emblem(g, place.name, br * 0.42, col);
    else { g.save(); g.beginPath(); g.arc(0, 0, br * 0.55, 0, 7); g.clip(); flag(g, place.flag, 0, 0, br * 1.1, br * 1.1, 'cover'); g.restore(); }
  }

  return { draw };
})();
