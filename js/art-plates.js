// --- License plates look: every state's current plate, redrawn simply ---
// Jen's tuned art from the Dec 28 design handoff (HANDOFF section 7b). Colors,
// layout and slogans follow each state's standard plate as Wikipedia describes
// it; every graphic is our own simple drawing, never traced, because some
// states claim rights to their plate art. The number is always the state's
// letters plus its statehood year. States whose plate has no slogan of its own
// (marked `nick`) show their nickname instead.
Game.artPlates = (function() {
  const { mix, fitText, tracePoly, star, outline, flag, colorOf } = Game.artKit;
  const NUM = ['"Oswald",Impact,sans-serif', 700], UI = ['"Overpass",sans-serif', 700];
  const WHITE = ['#ffffff', '#f1f3f6'];

  // bg: top and bottom of the background. num/name: lettering colors. own: a
  // GRAPHICS entry. sep: state outline between letters and year (true, or
  // 'star'). bar: color band behind the name. side: art fills the left, so the
  // number moves right. fit: how much of the width the number may take.
  const PLATES = {
    'Rhode Island': { bg: ['#cfe6f5', '#9fcbe8'], num: '#1b2f5c', slogan: 'OCEAN STATE', own: 'waves' },
    'Delaware': { bg: ['#1b2a4a', '#1b2a4a'], num: '#e8c35a', slogan: 'THE FIRST STATE' },
    'Connecticut': { bg: ['#8fb8e0', '#ffffff'], num: '#1b2f5c', slogan: 'CONSTITUTION STATE', own: 'cornerOutline' },
    'New Jersey': { bg: ['#fbe9a0', '#e9c44e'], num: '#111111', slogan: 'GARDEN STATE', sep: true },
    'New Hampshire': { bg: ['#ffffff', '#eef3ee'], num: '#1f6b3a', slogan: 'LIVE FREE OR DIE', own: 'cliff', side: 1 },
    'Vermont': { bg: ['#2f6b3a', '#2a5f34'], num: '#ffffff', slogan: 'GREEN MOUNTAIN STATE', own: 'tree' },
    'Massachusetts': { bg: ['#ffffff', '#eef0f3'], num: '#c8102e', name: '#1f3f86', slogan: 'THE SPIRIT OF AMERICA', script: 1 },
    'Hawaii': { bg: ['#ffffff', '#f3f3f3'], num: '#111111', slogan: 'ALOHA STATE', own: 'rainbow' },
    'Maryland': { bg: ['#ffffff', '#f1f1f1'], num: '#111111', slogan: 'MARYLAND PROUD', own: 'mdflag', side: 1 },
    'West Virginia': { bg: WHITE, num: '#1d3f86', name: '#ffffff', slogan: 'WILD, WONDERFUL', bar: '#1b2a5c', sep: true },
    'South Carolina': { bg: ['#ffffff', '#f2f2f2'], num: '#111111', slogan: 'WHERE THE REVOLUTIONARY WAR WAS WON', own: 'scflag', side: 1 },
    'Maine': { bg: WHITE, num: '#1d3f86', slogan: 'VACATIONLAND', own: 'pinestar', side: 1 },
    'Indiana': { bg: ['#cfe4f2', '#f6f1dc'], num: '#1b2f5c', slogan: 'HOOSIER STATE', nick: 1, own: 'coveredBridge' },
    'Kentucky': { bg: ['#a9cdea', '#eaf4fb'], num: '#1b2f5c', slogan: 'BLUEGRASS STATE', nick: 1, sep: true },
    'Tennessee': { bg: ['#1c3a6e', '#17305c'], num: '#ffffff', slogan: 'THE VOLUNTEER STATE', own: 'tristar' },
    'Virginia': { bg: WHITE, num: '#1d3f86', slogan: 'VIRGINIA IS FOR LOVERS' },
    'Ohio': { bg: ['#f7c98a', '#fdf0cf'], num: '#1b2f5c', slogan: 'BIRTHPLACE OF AVIATION', own: 'sunriseHills' },
    'Pennsylvania': { bg: WHITE, num: '#1d3f86', slogan: 'LET FREEDOM RING', own: 'bell' },
    'Mississippi': { bg: ['#ffffff', '#eef2f8'], num: '#1b2f5c', slogan: 'MAGNOLIA STATE', nick: 1, sep: 'magnolia' },
    'Louisiana': { bg: WHITE, num: '#1d3f86', slogan: "SPORTSMAN'S PARADISE", sep: 'star', sepColor: '#c8102e' },
    'Alabama': { bg: ['#8fc3e6', '#fbf0d8'], num: '#12305c', slogan: 'HEART OF DIXIE', own: 'bay' },
    'Arkansas': { bg: ['#ffffff', '#e4e8ee'], num: '#111111', slogan: 'THE NATURAL STATE', own: 'diamond' },
    'North Carolina': { bg: WHITE, num: '#1d3f86', name: '#b8232f', slogan: 'FIRST IN FLIGHT', own: 'flyer' },
    'New York': { bg: WHITE, num: '#152a5c', slogan: 'EXCELSIOR', own: 'nySkyline', sep: true },
    'Iowa': { bg: ['#6fb1de', '#d8ecf6'], num: '#111111', slogan: 'HAWKEYE STATE', nick: 1, own: 'iowaFarm' },
    'Illinois': { bg: ['#8fbbe2', '#ffffff'], num: '#b01c2e', name: '#111111', slogan: 'LAND OF LINCOLN', sloganColor: '#1b2f5c', own: 'lincoln', side: 1 },
    'Wisconsin': { bg: WHITE, num: '#111111', name: '#b8232f', slogan: "AMERICA'S DAIRYLAND", own: 'dairy' },
    'Florida': { bg: WHITE, num: '#1f6b3a', slogan: 'SUNSHINE STATE', own: 'oranges' },
    'Missouri': { bg: WHITE, num: '#1b2f5c', slogan: 'SHOW-ME STATE', own: 'moWaves' },
    'Oklahoma': { bg: ['#b8232f', '#a01c28'], num: '#ffffff', slogan: 'IMAGINE THAT', sep: 'star', sepColor: '#ffffff' },
    'Washington': { bg: WHITE, num: '#1b2f5c', name: '#b8232f', slogan: 'EVERGREEN STATE', own: 'rainier' },
    'Georgia': { bg: WHITE, num: '#111111', slogan: 'PEACH STATE', own: 'peach' },
    'Michigan': { bg: ['#ffffff', '#eef4f9'], num: '#1b3f7a', slogan: 'PURE MICHIGAN', sloganColor: '#ffffff', own: 'blueWave' },
    'North Dakota': { bg: ['#a9d3ee', '#fbd99a'], num: '#111111', slogan: 'PEACE GARDEN STATE', own: 'bison' },
    'South Dakota': { bg: ['#dcebf5', '#ffffff'], num: '#1d3f86', slogan: 'GREAT FACES. GREAT PLACES.', own: 'granite' },
    'Nebraska': { bg: WHITE, num: '#1b2f5c', slogan: 'CORNHUSKER STATE', nick: 1, own: 'mosaic' },
    'Kansas': { bg: ['#a9cdea', '#f0c95a'], mid: '#ffffff', num: '#111111', slogan: 'TO THE STARS', own: 'kansasStars' },
    'Idaho': { bg: ['#e78a86', '#ffffff'], num: '#111111', slogan: 'FAMOUS POTATOES', sloganColor: '#ffffff', own: 'blueRange' },
    'Utah': { bg: ['#bfe0f2', '#fdeccb'], num: '#152a5c', slogan: 'LIFE ELEVATED', own: 'arch' },
    'Minnesota': { bg: ['#d5eaf6', '#ffffff'], num: '#111111', slogan: '10,000 LAKES', sloganColor: '#ffffff', own: 'lake' },
    'Wyoming': { bg: ['#1f3564', '#1a2c54'], num: '#ffffff', slogan: 'EQUALITY STATE', nick: 1, own: 'redBorder' },
    'Oregon': { bg: ['#cfe3f1', '#f3ecf4'], num: '#1b2f5c', slogan: 'BEAVER STATE', nick: 1, own: 'fir' },
    'Colorado': { bg: ['#ffffff', '#ffffff'], num: '#1f5a3a', name: '#ffffff', slogan: 'CENTENNIAL STATE', nick: 1, sloganColor: '#1f5a3a', own: 'rockies' },
    'Nevada': { bg: ['#9fd0ee', '#d9eef8'], num: '#111111', slogan: 'HOME MEANS NEVADA', sloganColor: '#ffffff', own: 'nvRange', sep: true },
    'Arizona': { bg: ['#7fcfd0', '#fbe6c2'], num: '#1f5a3a', slogan: 'GRAND CANYON STATE', sloganColor: '#ffffff', own: 'desert' },
    'New Mexico': { bg: ['#fbd64a', '#f5c62e'], num: '#b8232f', slogan: 'LAND OF ENCHANTMENT', own: 'yucca', fit: 0.7 },
    'Montana': { bg: ['#1f4f8f', '#1a427a'], num: '#ffffff', slogan: 'TREASURE STATE', own: 'bigOutline' },
    'California': { bg: ['#ffffff', '#f4f4f6'], num: '#1b2f6c', name: '#c8102e', slogan: 'GOLDEN STATE', nick: 1, sloganColor: '#c8102e', script: 1 },
    'Texas': { bg: ['#ffffff', '#f2f2f2'], num: '#111111', slogan: 'THE LONE STAR STATE', own: 'cornerStar', fit: 0.68 },
    'Alaska': { bg: ['#f8cf4a', '#f0bd2c'], num: '#1b2f6c', slogan: 'THE LAST FRONTIER', own: 'dipper' }
  };

  function conifer(g, x, y, s, col) {
    g.fillStyle = col;
    for (let k = 0; k < 3; k++) { g.beginPath(); tracePoly(g, [[x, y - s * (0.5 - k * 0.12)], [x + s * (0.22 + k * 0.08), y - s * (0.18 - k * 0.16)], [x - s * (0.22 + k * 0.08), y - s * (0.18 - k * 0.16)]]); g.fill(); }
    g.fillRect(x - s * 0.04, y + s * 0.12, s * 0.08, s * 0.12);
  }

  // Each graphic draws on a plate w x h centered on (0, 0). P(points, color)
  // fills a polygon given in fractions: x 0-1 left to right, y 0-1 top to bottom.
  const tools = (g, w, h) => {
    const X = x => (x - 0.5) * w, Y = y => (y - 0.5) * h;
    return {
      X, Y,
      P(pts, col) { g.beginPath(); tracePoly(g, pts.map(([x, y]) => [X(x), Y(y)])); g.fillStyle = col; g.fill(); },
      // a smooth ridge from edge to edge, filled down to the bottom
      ridge(y0, amp, freq, phase, col) { g.beginPath(); g.moveTo(X(0), Y(1)); for (let k = 0; k <= 30; k++) { const x = k / 30; g.lineTo(X(x), Y(y0 - Math.sin(x * freq + phase) * amp)); } g.lineTo(X(1), Y(1)); g.closePath(); g.fillStyle = col; g.fill(); },
      dot(x, y, r, col) { g.beginPath(); g.arc(X(x), Y(y), r * h, 0, 7); g.fillStyle = col; g.fill(); },
      oval(x, y, rx, ry, a, col) { g.beginPath(); g.ellipse(X(x), Y(y), rx * h, ry * h, a, 0, 7); g.fillStyle = col; g.fill(); },
      L(pts, lw, col) { g.strokeStyle = col; g.lineWidth = lw * h; g.lineCap = g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, y]) => g.lineTo(X(x), Y(y))); g.stroke(); }
    };
  };
  const GRAPHICS = {
    waves(g, w, h, t, p) {
      g.strokeStyle = '#2f6fa8'; g.lineWidth = h * 0.035;
      for (let k = 0; k < 5; k++) { g.beginPath(); for (let x = 0; x <= 40; x++) g.lineTo(-w / 2 + x * w / 40, h * 0.18 + k * h * 0.055 + Math.sin(x * 0.6 + k) * h * 0.02); g.globalAlpha = 0.35 + k * 0.12; g.stroke(); }
      g.globalAlpha = 1;
      const ax = t.X(0.13), ay = t.Y(0.25), s = h * 0.16;
      g.strokeStyle = p.num; g.lineWidth = s * 0.18; g.lineCap = 'round'; g.beginPath(); g.arc(ax, ay - s * 0.7, s * 0.18, 0, 7);
      g.moveTo(ax, ay - s * 0.5); g.lineTo(ax, ay + s * 0.6); g.moveTo(ax - s * 0.35, ay - s * 0.2); g.lineTo(ax + s * 0.35, ay - s * 0.2);
      g.moveTo(ax - s * 0.5, ay + s * 0.2); g.quadraticCurveTo(ax - s * 0.3, ay + s * 0.7, ax, ay + s * 0.6); g.quadraticCurveTo(ax + s * 0.3, ay + s * 0.7, ax + s * 0.5, ay + s * 0.2); g.stroke();
    },
    cornerOutline(g, w, h, t, p) { t.P([[0, 0.06], [1, 0], [1, 0.6], [0.55, 0.78], [0.14, 1], [0, 0.9]].map(([x, y]) => [0.06 + x * 0.13, 0.06 + y * 0.14]), p.num); },
    cliff(g, w, h, t) {
      t.P([[0.05, 0.78], [0.06, 0.3], [0.1, 0.26], [0.12, 0.34], [0.17, 0.36], [0.15, 0.44], [0.19, 0.5], [0.16, 0.58], [0.2, 0.64], [0.24, 0.78]], '#8c8f8a');
      for (let k = 0; k < 4; k++) conifer(g, t.X(0.06 + k * 0.05), t.Y(0.76), h * 0.16, '#2f6b3a');
    },
    tree(g, w, h, t) { conifer(g, t.X(0.1), t.Y(0.24), h * 0.22, '#ffffff'); },
    rainbow(g, w, h) {
      g.lineWidth = h * 0.045; g.globalAlpha = 0.55;
      ['#d62a2a', '#f08a1a', '#f2c81c', '#3fa14a', '#2a6fd6', '#7a3fb0'].forEach((c, k) => { g.strokeStyle = c; g.beginPath(); g.arc(0, h * 0.55, w * 0.42 - k * h * 0.045, Math.PI * 1.08, Math.PI * 1.92); g.stroke(); });
      g.globalAlpha = 1;
    },
    mdflag(g, w, h, t) {
      const fx = t.X(0.06), fy = t.Y(0.3), fw = w * 0.2, fh = h * 0.36;
      g.save(); g.beginPath(); g.rect(fx, fy, fw, fh); g.clip();
      for (const [qx, qy, isCalvert] of [[0, 0, 1], [1, 1, 1], [1, 0, 0], [0, 1, 0]]) {
        const x = fx + qx * fw / 2, y = fy + qy * fh / 2, ww = fw / 2, hh = fh / 2;
        if (isCalvert) {
          for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#111' : '#e3b21b'; g.fillRect(x + k * ww / 6, y, ww / 6 + 0.5, hh); }
          g.fillStyle = 'rgba(227,178,27,.9)'; g.beginPath(); tracePoly(g, [[x, y + hh], [x + ww, y], [x + ww, y + hh * 0.25], [x + ww * 0.25, y + hh]]); g.fill();
        } else {
          g.fillStyle = '#fff'; g.fillRect(x, y, ww, hh); g.fillStyle = '#c8102e'; g.fillRect(x, y, ww / 2, hh / 2); g.fillRect(x + ww / 2, y + hh / 2, ww / 2, hh / 2); g.fillRect(x + ww * 0.42, y + hh * 0.1, ww * 0.16, hh * 0.8);
          g.fillStyle = '#fff'; g.fillRect(x + ww * 0.1, y + hh * 0.42, ww * 0.8, hh * 0.16);
        }
      }
      g.restore(); g.strokeStyle = '#888'; g.lineWidth = 0.6; g.strokeRect(fx, fy, fw, fh);
    },
    scflag(g, w, h, t) {
      const fx = t.X(0.06), fy = t.Y(0.28), fw = w * 0.17, fh = h * 0.4;
      g.fillStyle = '#1f3a6e'; g.fillRect(fx, fy, fw, fh);
      g.fillStyle = '#fff'; g.beginPath(); g.arc(fx + fw * 0.25, fy + fh * 0.2, fw * 0.1, 0.3, Math.PI + 0.3); g.fill();
      g.fillRect(fx + fw * 0.48, fy + fh * 0.35, fw * 0.05, fh * 0.5);
      for (let k = 0; k < 7; k++) { g.save(); g.translate(fx + fw * 0.505, fy + fh * 0.36); g.rotate(-1.6 + k * 0.53); g.beginPath(); g.ellipse(fw * 0.13, 0, fw * 0.14, fw * 0.035, 0, 0, 7); g.fill(); g.restore(); }
    },
    pinestar(g, w, h, t) { conifer(g, t.X(0.12), t.Y(0.6), h * 0.42, '#1d5a3a'); star(g, t.X(0.19), t.Y(0.26), h * 0.07, '#1d3f86', 4, 0.3); },

    coveredBridge(g, w, h, t) {
      t.ridge(0.74, 0.05, 5, 0.4, '#b9cf9a'); t.ridge(0.86, 0.03, 7, 2, '#8fb06a');
      t.P([[0.06, 0.8], [0.06, 0.64], [0.25, 0.64], [0.25, 0.8]], '#a5402e'); t.P([[0.04, 0.65], [0.08, 0.55], [0.23, 0.55], [0.27, 0.65]], '#5a4a44');
      t.P([[0.2, 0.8], [0.2, 0.69], [0.24, 0.69], [0.24, 0.8]], '#3a2a24');
    },
    tristar(g, w, h, t) {
      g.globalAlpha = 0.45; t.dot(0.5, 0.52, 0.3, '#b8232f'); g.strokeStyle = '#ffffff'; g.lineWidth = h * 0.02; g.beginPath(); g.arc(0, h * 0.02, h * 0.3, 0, 7); g.stroke();
      [[-0.4, 0.11], [1.7, 0.11], [3.8, 0.11]].forEach(([a, s]) => star(g, Math.cos(a) * h * 0.15, h * 0.02 + Math.sin(a) * h * 0.15, h * s, '#ffffff')); g.globalAlpha = 1;
    },
    sunriseHills(g, w, h, t) {
      g.globalAlpha = 0.8; t.dot(0.5, 0.74, 0.2, '#f6a13a'); g.globalAlpha = 0.35; for (let k = 0; k < 9; k++) { const a = Math.PI + (k + 0.5) * Math.PI / 9; t.L([[0.5 + Math.cos(a) * 0.14, 0.74 + Math.sin(a) * 0.25], [0.5 + Math.cos(a) * 0.42, 0.74 + Math.sin(a) * 0.74]], 0.03, '#f6b35a'); }
      g.globalAlpha = 1; t.ridge(0.76, 0.04, 6, 1, '#a9c47a'); t.ridge(0.84, 0.03, 4, 3, '#dcb94e'); t.P([[0.09, 0.8], [0.095, 0.62], [0.115, 0.62], [0.12, 0.8]], '#5a3a22'); t.oval(0.105, 0.56, 0.12, 0.11, 0, '#3f7a3a');
    },
    bell(g, w, h, t) {
      g.globalAlpha = 0.28; t.P([[0.4, 0.74], [0.43, 0.62], [0.44, 0.38], [0.47, 0.28], [0.53, 0.28], [0.56, 0.38], [0.57, 0.62], [0.6, 0.74]], '#2f62a8'); t.P([[0.44, 0.26], [0.44, 0.2], [0.56, 0.2], [0.56, 0.26]], '#2f62a8'); t.dot(0.5, 0.77, 0.045, '#2f62a8');
      g.globalAlpha = 0.7; t.L([[0.525, 0.73], [0.517, 0.64], [0.53, 0.57], [0.522, 0.48]], 0.014, '#ffffff'); g.globalAlpha = 1;
    },
    bay(g, w, h, t) {
      t.dot(0.8, 0.28, 0.11, '#fff3b8'); t.P([[0, 0.72], [1, 0.72], [1, 1], [0, 1]], '#7fb7cf'); t.P([[0, 0.86], [0.4, 0.8], [1, 0.9], [1, 1], [0, 1]], '#f3dfae');
      for (const [x, y] of [[0.1, 0.77], [0.4, 0.755], [0.72, 0.79]]) t.L([[x, y], [x + 0.08, y]], 0.012, '#e6f4fa');
      for (const x of [0.08, 0.1, 0.125]) t.L([[x, 0.92], [x + (x - 0.1), 0.66]], 0.014, '#6a8a4a');
    },
    diamond(g, w, h, t) {
      g.globalAlpha = 0.55; t.P([[0.38, 0.4], [0.44, 0.26], [0.56, 0.26], [0.62, 0.4], [0.5, 0.76]], '#c4d9ea'); g.globalAlpha = 0.8;
      for (const L of [[[0.38, 0.4], [0.62, 0.4]], [[0.44, 0.26], [0.47, 0.4], [0.5, 0.76]], [[0.56, 0.26], [0.53, 0.4], [0.5, 0.76]], [[0.38, 0.4], [0.44, 0.26], [0.56, 0.26], [0.62, 0.4], [0.5, 0.76], [0.38, 0.4]]]) t.L(L, 0.012, '#8fb0c8'); g.globalAlpha = 1;
    },
    flyer(g, w, h, t) {
      g.globalAlpha = 0.5; const c = '#c98a3a';
      for (const y of [0.24, 0.36]) t.L([[0.14, y + 0.02], [0.5, y], [0.86, y + 0.02]], 0.022, c); for (let k = 0; k <= 6; k++) t.L([[0.16 + k * 0.113, 0.25], [0.16 + k * 0.113, 0.37]], 0.009, c);
      t.L([[0.4, 0.4], [0.6, 0.4]], 0.018, c); t.P([[0, 0.8], [0.3, 0.76], [0.7, 0.8], [1, 0.75], [1, 1], [0, 1]], '#f0dcae');
      for (const x of [0.06, 0.09, 0.93, 0.96]) t.L([[x, 0.86], [x + 0.015, 0.7]], 0.012, '#8fa05a'); g.globalAlpha = 1;
    },
    nySkyline(g, w, h, t) {
      const c = '#2f6fb8'; g.globalAlpha = 0.6; t.P([[0, 1], [0, 0.76], [0.05, 0.72], [0.1, 0.76], [0.16, 0.7], [0.24, 0.8], [0.3, 0.76], [0.34, 1]], c);
      for (const [x, y, d] of [[0.42, 0.78, 0.03], [0.46, 0.73, 0.025], [0.5, 0.76, 0.03], [0.54, 0.7, 0.02], [0.57, 0.78, 0.04], [0.62, 0.74, 0.025]]) t.P([[x, 1], [x, y], [x + d, y], [x + d, 1]], c); t.L([[0.55, 0.7], [0.55, 0.64]], 0.01, c);
      t.P([[0.36, 1], [0.365, 0.8], [0.385, 0.8], [0.39, 1]], c); t.L([[0.38, 0.8], [0.395, 0.71]], 0.014, c); t.P([[0.88, 1], [0.89, 0.72], [0.915, 0.72], [0.925, 1]], c); t.P([[0.7, 1], [0.76, 0.88], [1, 0.86], [1, 1]], c); g.globalAlpha = 1;
      t.P([[0, 1], [0, 0.82], [1, 0.82], [1, 1]], 'rgba(255,255,255,.72)');
    },
    iowaFarm(g, w, h, t) {
      for (const [x, y, d] of [[0.62, 0.6, 0.03], [0.66, 0.54, 0.03], [0.7, 0.62, 0.04], [0.75, 0.57, 0.025], [0.79, 0.64, 0.04]]) t.P([[x, 0.8], [x, y], [x + d, y], [x + d, 0.8]], 'rgba(255,255,255,.85)');
      t.L([[0.4, 0.8], [0.4, 0.52]], 0.014, '#ffffff'); for (const a of [0.3, 2.4, 4.5]) t.L([[0.4, 0.52], [0.4 + Math.cos(a) * 0.05, 0.52 + Math.sin(a) * 0.09]], 0.014, '#ffffff');
      t.P([[0.14, 0.8], [0.14, 0.68], [0.18, 0.61], [0.22, 0.68], [0.22, 0.8]], '#ffffff'); t.P([[0.23, 0.8], [0.23, 0.58], [0.26, 0.58], [0.26, 0.8]], '#ffffff'); t.ridge(0.78, 0.02, 5, 0, '#6fa84e');
    },
    lincoln(g, w, h, t) {
      g.globalAlpha = 0.6; for (const [x, y, d] of [[0.3, 0.7, 0.04], [0.36, 0.62, 0.03], [0.4, 0.68, 0.04], [0.47, 0.56, 0.03], [0.52, 0.66, 0.05], [0.6, 0.6, 0.03], [0.66, 0.69, 0.05], [0.74, 0.63, 0.03], [0.8, 0.7, 0.06]]) t.P([[x, 0.82], [x, y], [x + d, y], [x + d, 0.82]], '#ffffff'); g.globalAlpha = 1;
      const c = '#6b7480'; t.P([[0.085, 0.36], [0.09, 0.2], [0.175, 0.2], [0.18, 0.36]], c); t.P([[0.065, 0.39], [0.065, 0.355], [0.2, 0.355], [0.2, 0.39]], c);
      t.oval(0.132, 0.48, 0.085, 0.13, 0, '#c9ced4'); t.P([[0.09, 0.5], [0.105, 0.56], [0.16, 0.56], [0.175, 0.5], [0.165, 0.65], [0.132, 0.69], [0.1, 0.65]], c); t.P([[0.04, 0.84], [0.06, 0.72], [0.11, 0.67], [0.155, 0.67], [0.205, 0.72], [0.225, 0.84]], c);
    },
    dairy(g, w, h, t) {
      g.globalAlpha = 0.75; t.ridge(0.32, 0.03, 7, 0, 'rgba(120,180,220,.28)'); t.ridge(0.8, 0.02, 6, 1, '#a8c98a');
      t.P([[0.76, 0.32], [0.76, 0.22], [0.8, 0.15], [0.84, 0.22], [0.84, 0.32]], '#b8322a'); t.P([[0.855, 0.32], [0.855, 0.14], [0.885, 0.14], [0.885, 0.32]], '#c9ced4');
      t.L([[0.1, 0.32], [0.18, 0.32]], 0.02, '#4a6f9c'); t.P([[0.135, 0.3], [0.135, 0.14], [0.17, 0.3]], '#4a6f9c'); g.globalAlpha = 1;
    },
    oranges(g, w, h, t) {
      g.fillStyle = 'rgba(80,160,90,.22)'; if (outline(g, 'Florida', 0, 0, w * 0.55, h * 0.62)) g.fill();
      for (const a of [-2.7, -0.4]) t.oval(0.5 + Math.cos(a) * 0.05, 0.4 + Math.sin(a) * 0.05, 0.1, 0.045, a, '#5a9a4a'); t.dot(0.475, 0.5, 0.115, '#f4952a'); t.dot(0.535, 0.54, 0.115, '#f7a53a'); for (let k = 0; k < 5; k++) t.oval(0.505 + Math.cos(k * 1.257) * 0.017, 0.39 + Math.sin(k * 1.257) * 0.034, 0.035, 0.02, k * 1.257, '#ffffff');
    },
    moWaves(g, w, h, t) {
      for (const [y, c] of [[0, '#b8323a'], [0.035, '#ffffff'], [0.055, '#2f5a9c']]) t.ridge(0.74 + y, 0.015, 9, 0, c);
      t.ridge(0.83, 0.015, 9, 0, '#ffffff'); g.beginPath(); g.moveTo(t.X(0), t.Y(0)); for (let k = 0; k <= 30; k++) g.lineTo(t.X(k / 30), t.Y(0.24 - Math.sin(k * 0.3) * 0.02)); g.lineTo(t.X(1), t.Y(0)); g.closePath(); g.fillStyle = 'rgba(47,90,156,.14)'; g.fill();
    },
    rainier(g, w, h, t) { t.P([[0.1, 0.82], [0.3, 0.55], [0.4, 0.34], [0.46, 0.27], [0.54, 0.26], [0.61, 0.35], [0.72, 0.56], [0.92, 0.82]], '#c3dcef'); t.P([[0.36, 0.42], [0.46, 0.27], [0.54, 0.26], [0.64, 0.41], [0.58, 0.46], [0.53, 0.39], [0.47, 0.5], [0.43, 0.41]], '#eef6fb'); },
    peach(g, w, h, t) { g.globalAlpha = 0.6; t.dot(0.485, 0.54, 0.19, '#f6a26a'); t.dot(0.52, 0.54, 0.19, '#f9b27c'); t.L([[0.5, 0.36], [0.515, 0.52], [0.505, 0.7]], 0.014, '#e07f4a'); t.oval(0.55, 0.33, 0.11, 0.045, -0.35, '#7fb05a'); g.globalAlpha = 1; },
    blueWave(g, w, h, t) { t.ridge(0.79, 0.045, 4.5, 2.6, '#7fb4dc'); t.ridge(0.82, 0.045, 4.5, 2.9, '#1b5a9c'); },
    bison(g, w, h, t) {
      t.dot(0.8, 0.74, 0.13, '#f6a13a'); t.ridge(0.77, 0.02, 5, 1, '#c9a24a'); t.ridge(0.85, 0.015, 8, 0, '#e6c878');
      t.P([[0.06, 0.6], [0.09, 0.51], [0.14, 0.48], [0.2, 0.57], [0.25, 0.6], [0.26, 0.7], [0.24, 0.8], [0.225, 0.8], [0.22, 0.71], [0.14, 0.72], [0.135, 0.8], [0.12, 0.8], [0.11, 0.7], [0.07, 0.72], [0.05, 0.67]], '#4a3324');
    },
    granite(g, w, h, t) {
      t.P([[0, 0.82], [0.04, 0.5], [0.14, 0.32], [0.3, 0.26], [0.48, 0.3], [0.62, 0.25], [0.8, 0.31], [0.92, 0.46], [1, 0.82]], '#c4d2de'); g.globalAlpha = 0.5;
      for (const x of [0.2, 0.36, 0.54, 0.72]) { t.oval(x, 0.47, 0.1, 0.14, 0, '#dfe8ef'); t.L([[x - 0.03, 0.42], [x + 0.03, 0.42]], 0.02, '#93a7b8'); t.L([[x, 0.43], [x - 0.006, 0.52], [x + 0.012, 0.52]], 0.014, '#93a7b8'); } g.globalAlpha = 1;
    },
    mosaic(g, w, h, t) {
      g.globalAlpha = 0.3; for (let ring = 0; ring < 5; ring++) for (let k = 0; k < 12 + ring * 6; k++) { const a = k / (12 + ring * 6) * Math.PI * 2, r = h * (0.09 + ring * 0.055); g.save(); g.translate(Math.cos(a) * r, h * 0.02 + Math.sin(a) * r); g.rotate(a); g.fillStyle = ['#d49a2a', '#2f6fb8', '#b8472f'][(ring + (k % 3 === 0 ? 1 : 0)) % 3]; g.fillRect(-h * 0.022, -h * 0.018, h * 0.044, h * 0.036); g.restore(); } g.globalAlpha = 1;
    },
    kansasStars(g, w, h, t) { g.strokeStyle = 'rgba(70,78,88,.55)'; g.lineWidth = h * 0.03; g.strokeRect(t.X(0.055), t.Y(0.21), w * 0.89, h * 0.58); for (const [x, y, s] of [[0.09, 0.3, 0.05], [0.91, 0.3, 0.05], [0.09, 0.7, 0.05], [0.91, 0.7, 0.05]]) star(g, t.X(x), t.Y(y), h * s, '#46606e'); },
    blueRange(g, w, h, t) { t.P([[0, 1], [0, 0.72], [0.1, 0.62], [0.18, 0.7], [0.3, 0.57], [0.4, 0.69], [0.52, 0.6], [0.64, 0.7], [0.76, 0.58], [0.88, 0.7], [1, 0.62], [1, 1]], '#8fb0d8'); t.ridge(0.8, 0.02, 9, 0, '#1f3f7c'); },
    arch(g, w, h, t) { const c = '#d98a4e'; t.P([[0, 1], [0, 0.82], [0.3, 0.8], [0.7, 0.84], [1, 0.8], [1, 1]], '#efc48a'); g.globalAlpha = 0.5; t.L([[0.4, 0.84], [0.405, 0.55], [0.43, 0.36], [0.5, 0.29], [0.565, 0.36], [0.59, 0.55], [0.6, 0.84]], 0.12, c); g.globalAlpha = 1; },
    lake(g, w, h, t) { t.ridge(0.36, 0.02, 9, 0, '#a9c9b0'); for (let k = 0; k < 16; k++) if (k < 5 || k > 10) conifer(g, t.X(0.03 + k * 0.063), t.Y(0.34 - (k % 3) * 0.02), h * 0.2, '#5f8f6a'); t.P([[0, 0.42], [1, 0.42], [1, 0.8], [0, 0.8]], '#e6f2f8'); t.P([[0, 0.79], [1, 0.79], [1, 1], [0, 1]], '#2f6f9c'); },
    redBorder(g, w, h, t) { g.strokeStyle = '#ffffff'; g.lineWidth = h * 0.075; g.strokeRect(-w / 2, -h / 2, w, h); g.strokeStyle = '#b8232f'; g.lineWidth = h * 0.05; g.strokeRect(-w / 2, -h / 2, w, h); g.globalAlpha = 0.35; t.P([[0.05, 0.8], [0.2, 0.5], [0.3, 0.62], [0.42, 0.36], [0.55, 0.6], [0.68, 0.46], [0.95, 0.8]], '#8f9cb0'); g.globalAlpha = 1; },
    fir(g, w, h, t) { t.P([[0, 0.82], [0.16, 0.58], [0.3, 0.7], [0.44, 0.5], [0.6, 0.7], [0.76, 0.54], [1, 0.82]], '#b9a9d0'); t.P([[0, 1], [0, 0.8], [1, 0.8], [1, 1]], '#d7e2c8'); g.globalAlpha = 0.6; conifer(g, 0, t.Y(0.58), h * 0.7, '#3f7a54'); g.globalAlpha = 1; },
    rockies(g, w, h, t) { t.P([[0, 0], [1, 0], [1, 0.3], [0.93, 0.24], [0.84, 0.31], [0.74, 0.22], [0.64, 0.3], [0.52, 0.25], [0.42, 0.32], [0.3, 0.22], [0.2, 0.3], [0.1, 0.23], [0, 0.31]], '#2f6b4a'); },
    nvRange(g, w, h, t) { t.P([[0, 1], [0, 0.7], [0.12, 0.6], [0.25, 0.72], [0.4, 0.62], [0.56, 0.72], [0.7, 0.6], [0.85, 0.7], [1, 0.62], [1, 1]], '#c9a2c4'); t.P([[0, 1], [0, 0.76], [0.2, 0.7], [0.36, 0.78], [0.55, 0.72], [0.75, 0.79], [1, 0.72], [1, 1]], '#e39a5a'); t.ridge(0.81, 0.012, 8, 0, '#6a4a7c'); },
    desert(g, w, h, t) {
      t.P([[0, 1], [0, 0.66], [0.14, 0.64], [0.16, 0.56], [0.28, 0.56], [0.3, 0.68], [0.5, 0.7], [0.62, 0.62], [0.74, 0.62], [0.77, 0.7], [1, 0.66], [1, 1]], '#a586bc'); t.ridge(0.81, 0.01, 6, 0, '#7a4a78');
      for (const [x, s] of [[0.075, 1], [0.93, 0.85]]) { const c = '#3f7a54'; t.L([[x, 0.86], [x, 0.86 - 0.38 * s]], 0.045, c); t.L([[x - 0.028 * s, 0.86 - 0.28 * s], [x - 0.028 * s, 0.86 - 0.17 * s], [x, 0.86 - 0.17 * s]], 0.03, c); t.L([[x + 0.028 * s, 0.86 - 0.32 * s], [x + 0.028 * s, 0.86 - 0.21 * s], [x, 0.86 - 0.21 * s]], 0.03, c); }
    },
    // The real plate also has the Zia sun. It's sacred to Zia Pueblo, so it's left out.
    yucca(g, w, h, t) { for (const x of [0.085, 0.915]) { for (let k = -3; k <= 3; k++) t.L([[x, 0.78], [x + k * 0.016, 0.52 + Math.abs(k) * 0.05]], 0.025, '#1f9a94'); t.L([[x, 0.6], [x, 0.26]], 0.016, '#1f9a94'); for (let k = 0; k < 4; k++) for (const s of [-1, 1]) t.dot(x + s * 0.012, 0.28 + k * 0.065, 0.026, '#1f9a94'); } },
    bigOutline(g, w, h) { g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = h * 0.02; if (outline(g, 'Montana', 0, h * 0.02, w * 0.86, h * 0.56)) g.stroke(); },
    cornerStar(g, w, h, t) { star(g, t.X(0.11), t.Y(0.25), h * 0.12, '#111111'); },
    dipper(g, w, h, t) { g.globalAlpha = 0.85; for (const [x, y, s] of [[0.36, 0.62, 0.05], [0.42, 0.56, 0.05], [0.49, 0.6, 0.05], [0.55, 0.64, 0.05], [0.56, 0.76, 0.05], [0.65, 0.74, 0.05], [0.66, 0.6, 0.05], [0.8, 0.25, 0.09]]) star(g, t.X(x), t.Y(y - 0.06), h * s, '#fdf0b8'); g.globalAlpha = 1; }
  };

  // What sits between the letters and the year, centered on (x, y)
  function separator(g, place, plate, x, y, size) {
    if (plate.sep === 'star') { star(g, x, y, size * 0.36, plate.sepColor); return; }
    if (plate.sep === 'magnolia') {
      g.fillStyle = '#5f93c8'; g.beginPath(); g.arc(x, y, size * 0.4, 0, 7); g.fill();
      for (let k = 0; k < 7; k++) { const a = k * Math.PI * 2 / 7; g.beginPath(); g.ellipse(x + Math.cos(a) * size * 0.19, y + Math.sin(a) * size * 0.19, size * 0.18, size * 0.1, a, 0, 7); g.fillStyle = k % 2 ? '#fffaf0' : '#f0e6d4'; g.fill(); }
      g.fillStyle = '#d8b04a'; g.beginPath(); g.arc(x, y, size * 0.08, 0, 7); g.fill(); return;
    }
    g.fillStyle = plate.num;
    if (outline(g, place.name, x, y, size * 0.72, size * 0.62)) g.fill();
  }

  function draw(g, place, r) {
    const { info } = place;
    const color = colorOf(place);
    const p = info ? PLATES[place.name] : { bg: ['#ffffff', mix(color, '#ffffff', 0.85)], num: color, slogan: Game.config.COUNTRIES[place.country].label.toUpperCase(), side: 1, fit: 0.52 };
    const w = r * 2.2, h = r * 1.25, big = r >= 30, tail = info ? String(info.year) : `No. ${place.number}`;
    const nameColor = p.name || p.num;
    const t = tools(g, w, h);
    const edge = inset => { g.beginPath(); g.roundRect(-w / 2 + inset, -h / 2 + inset, w - inset * 2, h - inset * 2, r * 0.16 - inset * 0.5); };

    g.save();
    const bg = g.createLinearGradient(0, -h / 2, 0, h / 2);
    bg.addColorStop(0, p.bg[0]); if (p.mid) bg.addColorStop(0.5, p.mid); bg.addColorStop(1, p.bg[1]);
    g.fillStyle = bg; edge(0); g.fill(); g.clip();
    if (p.bar) { g.fillStyle = p.bar; g.fillRect(-w / 2, -h / 2, w, h * 0.24); }
    if (big && p.own) GRAPHICS[p.own](g, w, h, t, p);
    if (big && !info) { const f = flag(g, place.flag, t.X(0.17), t.Y(0.5), w * 0.24, h * 0.44); if (f) { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = 0.6; g.strokeRect(t.X(0.17) - f.w / 2, t.Y(0.5) - f.h / 2, f.w, f.h); } }
    // pressed rim and bolt holes
    g.strokeStyle = 'rgba(0,0,0,.18)'; g.lineWidth = Math.max(0.8, r * 0.025); edge(r * 0.06); g.stroke();
    g.fillStyle = 'rgba(0,0,0,.28)';
    for (const x of [-w * 0.38, w * 0.38]) for (const y of [-h * 0.39, h * 0.39]) { g.beginPath(); g.ellipse(x, y, r * 0.09, r * 0.05, 0, 0, 7); g.fill(); }

    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (big) {
      const name = p.script ? place.name : place.name.toUpperCase();
      fitText(g, name, w * (p.script ? 0.55 : 0.5), h * (p.script ? 0.2 : 0.16), p.script ? ['"Zilla Slab",Georgia,serif', 700, 'italic'] : NUM);
      g.fillStyle = nameColor; g.fillText(name, 0, -h * 0.37);
      fitText(g, p.slogan, w * 0.64, h * 0.1, UI);
      g.fillStyle = p.sloganColor || (p.script ? nameColor : p.num); g.fillText(p.slogan, 0, h * 0.39);
    }
    // the number, pressed out of the metal: a light edge, a dark edge, then the face
    const isSide = big && p.side, cx = isSide ? w * (info ? 0.1 : 0.16) : 0, y = h * 0.04, hasSep = big && p.sep;
    const size = fitText(g, `${place.abbr}${hasSep ? 'MM' : ' '}${tail}`, w * (big && p.fit || (isSide ? 0.62 : 0.82)), h * (big ? 0.42 : 0.52), NUM);
    const wa = g.measureText(place.abbr).width, wt = g.measureText(tail).width, gap = hasSep ? size * 0.84 : g.measureText(' ').width, x0 = cx - (wa + gap + wt) / 2;
    g.textAlign = 'left';
    const isDark = Game.artKit.lum(p.num) > 0.6;
    for (const [d, col] of [[-1, isDark ? 'rgba(0,0,0,.25)' : 'rgba(255,255,255,.7)'], [1.4, 'rgba(0,0,0,.3)'], [0, p.num]]) {
      const o = d * Math.min(1, r / 44); g.fillStyle = col; g.fillText(place.abbr, x0 + o, y + o); g.fillText(tail, x0 + wa + gap + o, y + o);
    }
    if (hasSep) separator(g, place, p, x0 + wa + gap / 2, y, size);
    g.restore();
  }

  return { draw };
})();
