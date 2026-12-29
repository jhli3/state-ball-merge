// --- Achievement icons: one small picture of what each one was for ---
// Plain SVG on a round badge, 48 units across; keep drawings within about 17
// units of the center (24, 24). They look the same in every look. To add one,
// add an entry under the achievement's id: [badge color, drawing].
Game.artAwards = (function() {
  const C = '#fff6e0', K = '#22304a', R = '#d8412f', Y = '#f5c242', G = '#5fa052', B = '#5b9bd5', P = '#f2a0b5', W = '#a9703f';
  const NAVY = '#2c4a78', TEAL = '#1f7a78', PLUM = '#6b3f78', BRICK = '#a8402f', FOREST = '#2f6243', SLATE = '#4a5568', OCHRE = '#b9731c', SKY = '#3f86b8', ROSE = '#b84a6b';

  // --- Drawing shorthand ---
  const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;
  const line = (d, color = C, width = 2.5) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const box = (x, y, w, h, fill, corner = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${corner}" fill="${fill}"/>`;
  const turn = (deg, art, x = 24, y = 24) => `<g transform="rotate(${deg} ${x} ${y})">${art}</g>`;
  const at = (x, y, size, art) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
  const text = (s, y, size, fill = C, x = 24) => `<text x="${x}" y="${y}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="${size}" text-anchor="middle" fill="${fill}">${s}</text>`;
  const heart = (x, y, size, fill = R) => at(x, y, size, path('M0 5C-9-1-6-7-2.5-6-1-5.6 0-4 0-4S1-5.6 2.5-6C6-7 9-1 0 5z', fill));
  const star = (x, y, r, fill = Y) => path(Array.from({ length: 10 }, (_, i) => {
    const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${(x + Math.cos(a) * d).toFixed(1)} ${(y + Math.sin(a) * d).toFixed(1)}`;
  }).join('') + 'z', fill);
  // A state's real outline, centered at x, y
  const state = (name, x, y, r, fill = C) => path(Game.stateShapes[name].map((p, i) => `${i ? 'L' : 'M'}${(x + p.x * r).toFixed(1)} ${(y + p.y * r).toFixed(1)}`).join('') + 'z', fill);
  const face = (x, y, eye = 1.1, color = K) => dot(x - 2.5, y, eye, color) + dot(x + 2.5, y, eye, color);
  const smile = (x, y, color = K) => line(`M${x - 2.5} ${y}q2.5 2.5 5 0`, color, 1.2);
  const flag = (x, y, fill) => line(`M${x} ${y}v14`, C, 2) + path(`M${x} ${y}h9l-2.5 3 2.5 3h-9z`, fill);
  const ladder = line('M18 40V14M30 40V14M18 20h12M18 27h12M18 34h12');

  const clock = hands => dot(24, 25, 14, C) + line(hands, K, 2.5) + dot(24, 25, 1.5, K);
  const burst = (x, y, r, color) => Array.from({ length: 8 }, (_, i) => {
    const dx = Math.cos(i * Math.PI / 4), dy = Math.sin(i * Math.PI / 4);
    return line(`M${(x + dx * r * 0.4).toFixed(1)} ${(y + dy * r * 0.4).toFixed(1)}L${(x + dx * r).toFixed(1)} ${(y + dy * r).toFixed(1)}`, color, 1.8);
  }).join('');
  const calendar = (label, color = K, drop = 0) => box(13, 9 + drop / 2, 22, 19 + drop, C, 2) + box(13, 9 + drop / 2, 22, 5, R, 2) + line(`M18 ${7 + drop / 2}v4M30 ${7 + drop / 2}v4`, C, 2)
    + (label ? text(label, 32, 14, color) : [17, 22, 27, 31].map(x => dot(x, 18, 1.4, K) + dot(x, 24, 1.4, K)).join(''));

  const hex = (x, y, r, fill) => path(Array.from({ length: 6 }, (_, i) => `${i ? 'L' : 'M'}${(x + Math.cos((i / 3 + 1 / 6) * Math.PI) * r).toFixed(1)} ${(y + Math.sin((i / 3 + 1 / 6) * Math.PI) * r).toFixed(1)}`).join('') + 'z', fill);
  const podium = box(18, 27, 12, 12, C) + box(8, 32, 10, 7, C) + box(30, 34, 10, 5, C) + text('1', 36.5, 8, K);
  const broom = turn(35, box(22.8, 5, 2.6, 21, W, 1) + path('M18 26h12l3 13H15z', Y) + box(17.5, 24.5, 13, 3.5, R, 1) + line('M20 31l-1 6M24 31v6M28 31l1 6', W, 1.3));
  const bin = (x, y, size) => at(x, y, size, path('M-10-6H10L8 14H-8z', C) + box(-12, -10, 24, 4, C, 1) + box(-4, -13, 8, 3, C, 1) + line('M-4-1l.8 10M4-1l-.8 10M0-1v10', K, 1.6));

  // --- Milestones: one picture per kind, with the number on a pill ---
  const counted = (label, art) => art + box(9, 29.5, 30, 12, C, 6) + text(label, 39, 10, K);
  const rounds = line('M33 14a10.5 10.5 0 1 0 1.5 6', C, 3.2) + path('M36 8v9h-9z', C);
  const raindrops = [[14, 17, 1, Y], [24, 12, 1.25, C], [34, 17, 1, B]].map(([x, y, k, c]) => at(x, y, k, path('M0-7Q6 1 4.5 5T0 9 -4.5 5 0-7z', c))).join('');
  const pair = dot(18, 18, 8, Y) + dot(30, 18, 8, R) + path('M24 12.7a8 8 0 0 1 0 10.6a8 8 0 0 1 0-10.6z', C);
  const sad = dot(24, 17, 10, Y) + face(24, 15, 1.4) + line('M20 22q4-4 8 0', K, 1.6);
  const medal = path('M17 6h5l4 9h-5zM31 6h-5l-4 9h5z', R) + dot(24, 19, 8, Y) + star(24, 19, 5, C);
  const stamps = turn(-12, box(12, 9, 13, 16, P, 1)) + turn(10, box(22, 9, 14, 17, C, 1) + box(24, 11, 10, 9, B) + dot(31, 14, 1.5, Y));
  const coins = n => Array.from({ length: n }, (_, i) => {
    const x = 24 + (i - (n - 1) / 2) * 8;
    return Array.from({ length: i + 1 + (n === 1) * 2 }, (_, k) => `<ellipse cx="${x}" cy="${25 - k * 4}" rx="5.5" ry="2.8" fill="${Y}" stroke="${W}" stroke-width="1"/>`).join('');
  }).join('');

  const ICONS = {
    'first-merge': [TEAL, dot(18, 24, 8, Y) + dot(30, 24, 8, R) + path('M24 18.7a8 8 0 0 1 0 10.6a8 8 0 0 1 0-10.6z', C)],
    'chain-4': [NAVY, [[10, 0], [17, 12], [24, 26], [31, 42]].map(([x, a]) => turn(a, box(x, 16, 4, 17, C, 1) + dot(x + 2, 20, 1, K) + dot(x + 2, 29, 1, K), x + 2, 33)).join('') + line('M9 36h30', Y, 2)],
    'chain-7': [SLATE, [[12, 30, R, -8], [23, 24, Y, 14], [33, 31, B, -12]].map(([x, y, c, a]) => turn(a, path(`M${x - 4} ${y - 3}l2-4h6l2 4z`, C) + box(x - 7, y - 3, 14, 6, c, 2) + dot(x - 4, y + 3, 2, K) + dot(x + 4, y + 3, 2, K), x, y)).join('') + star(17, 17, 4) + star(31, 16, 3)],
    'last-one': [BRICK, path('M10 27h28v3H10z', C) + line('M24 30v9M18 39h12', C, 2.5) + dot(24, 20, 6, Y) + face(24, 19) + smile(24, 21.5)],
    'long-wait': [PLUM, dot(24, 28, 10, Y) + dot(24, 28, 6.5, PLUM) + path('M18 11h12l3 4-9 8-9-8z', C) + line('M15 15h18M21 11l3 12 3-12', B, 1)],
    'instant': [SKY, dot(24, 25, 13, C) + box(22, 7, 4, 5, C) + line('M24 25V16M24 25l5 3', K, 2.5) + line('M6 19h5M5 25h4M6 31h5', C, 2)],
    'close-shave': [TEAL, box(12, 13, 24, 8, C, 2) + box(14, 18, 20, 2.5, B) + box(22, 21, 4, 18, Y, 2) + line('M22 27h4M22 31h4', W, 1.5)],
    'shaken': [OCHRE, turn(-12, box(16, 14, 16, 20, C, 3) + dot(21, 28, 3.5, R) + dot(27, 28, 3.5, R)) + line('M9 18q-2 6 0 12M39 18q2 6 0 12', Y, 2) + star(33, 13, 4)],
    'top': [NAVY, ladder + star(24, 11, 6)],
    'top-still': [FOREST, path('M16 22q0-3 2-3t2 3v-6q0-2 2-2t2 2v-2q0-2 2-2t2 2v3q0-2 2-2t2 2v11q0 9-8 9-7 0-10-7l-3-6q2-3 5 1z', C) + line('M10 12h5M10 12v5M38 12h-5M38 12v5', Y, 2)],
    'top-fast': [BRICK, path('M24 8q8 7 6 21H18Q16 15 24 8z', C) + dot(24, 19, 3, B) + path('M18 23l-5 8 6-2zM30 23l5 8-6-2z', Y) + path('M20 30h8l-4 10z', Y)],
    'mega': [PLUM, dot(24, 26, 14, Y) + face(24, 24, 1.6) + line('M20 30q4 4 8 0', K, 1.8) + path('M16 13l-1-7 5 3 4-4 4 4 5-3-1 7z', C)],
    'same-spot': [SLATE, dot(24, 24, 15, C) + dot(24, 24, 10.5, R) + dot(24, 24, 6, C) + dot(24, 24, 2.5, R) + line('M24 24l11-11', K, 2)],
    'coast': [SKY, dot(24, 17, 6, Y) + line('M9 28h30M13 24l-4 4 4 4M35 24l4 4-4 4') + line('M10 37q3.5-3 7 0t7 0 7 0 7 0', C, 2)],
    'crowd': [TEAL, [[14, 18, R], [24, 15, Y], [34, 18, B], [12, 28, C], [21, 26, P], [30, 27, G], [37, 28, Y], [17, 36, B], [26, 36, C], [33, 35, R]].map(([x, y, c]) => dot(x, y, 5, c) + dot(x - 1.5, y - 0.5, 0.7, K) + dot(x + 1.5, y - 0.5, 0.7, K)).join('')],
    'patience': [OCHRE, line('M15 10h18M15 38h18', C, 3) + path('M17 12h14q0 8-6 12 6 4 6 12H17q0-8 6-12-6-4-6-12z', C) + path('M19.5 16h9q-1 4-4.5 6-3.5-2-4.5-6zM18.5 35q1-5 5.5-6 4.5 1 5.5 6z', Y)],
    'drops-1000': [SKY, turn(-25, path('M8 24q0-2.5 4-2.5h8L15 11h4l9 10.5h8q4 0 4 2.5t-4 2.5h-8L19 37h-4l5-10.5h-8l-3 4H7l2-5.5z', C))],
    'merges-500': [ROSE, line('M10 36L24 22', W, 3.5) + dot(25, 21, 4, R) + path('M25 24q-8-5-2-13 0 4 3 5 1-4 0-7 10 6 6 13-2 4-7 2z', Y) + heart(35, 32, 0.9, C)],
    'shakes': [SLATE, turn(20, path('M18 17h12l-1.5 20h-9z', C) + path('M19 9h10l1 7H18z', Y) + box(21.5, 6, 5, 3, Y, 1) + line('M19.5 26h9', B, 2)) + line('M10 17q-2 6 0 11M39 21q2 6 0 11', Y, 2)],
    'sweep': [FOREST, turn(30, box(22.5, 7, 3, 19, W, 1) + path('M17 26h14l3 12H14z', Y) + line('M20 30l-1 7M24 30v7M28 30l1 7', W, 1.2)) + star(35, 31, 3.5, C) + star(12, 19, 2.5, C)],
    'thousand': [PLUM, dot(24, 24, 14, C) + text('000', 29, 14, PLUM)],
    'score-10000': [BRICK, text('10K', 25, 16) + line('M12 32h24', Y, 3) + star(16, 38, 3) + star(24, 39, 3) + star(32, 38, 3)],
    'lose-fast': [SKY, path('M15 21q0-10 9-10t9 10v17l-3-3-3 3-3-3-3 3-3-3-3 3z', C) + dot(21, 21, 1.8, K) + dot(27, 21, 1.8, K) + `<ellipse cx="24" cy="27" rx="2" ry="2.8" fill="${K}"/>`],
    'lose-close': [SLATE, line('M18 40V19M30 40V19M18 24h12M18 31h12') + star(24, 11, 5) + line('M12 13l4 4M36 13l-4 4', R, 2.5) + dot(24, 21, 4, Y)],
    // A horseshoe
    'again': [FOREST, line('M15 36q-5-12-1-19 4-7 10-7t10 7q4 7-1 19', C, 7) + line('M12 37h7M29 37h7', C, 5) + [[13.5, 28], [13.5, 20], [18.5, 13], [29.5, 13], [34.5, 20], [34.5, 28]].map(([x, y]) => dot(x, y, 1.2, K)).join('') + star(24, 25, 5)],

    'four-corners': [BRICK, state('Utah', 16.5, 16.5, 8.5, Y) + state('Colorado', 32, 17, 9, C) + state('Arizona', 16.5, 32, 9, C) + state('New Mexico', 31.5, 32, 9, Y)],
    'dakotas': [FOREST, state('North Dakota', 24, 16, 13, C) + state('South Dakota', 24, 33, 13, Y) + face(24, 15) + smile(24, 17.5) + face(24, 32) + smile(24, 34.5)],
    'carolinas': [SKY, state('North Carolina', 23, 17, 15, C) + state('South Carolina', 24, 32, 10, Y) + line('M35 32v-8l4-1.5', C, 1.8) + dot(33.5, 32.5, 2, C)],
    'brand-new': [TEAL, turn(-18, path('M11 16h17l10 8-10 8H11z', C) + dot(32, 24, 2, TEAL) + text('NEW', 27, 7.5, R, 20.5)) + line('M35 18q3-6 6-3', Y, 1.5)],
    'new-england': [BRICK, path('M24 7l7 11H17z', C) + box(18, 18, 12, 20, C) + box(9, 25, 30, 13, C) + path('M8 25h32l-3-4H11z', K) + dot(24, 21.5, 2, K) + box(21.5, 31, 5, 7, W) + box(12, 29, 4, 5, B) + box(32, 29, 4, 5, B)],
    'hawaii': [SKY, dot(33, 16, 5, Y) + line('M22 37q-1-10 3-18', W, 3) + path('M25 19q-8-7-13 1 7-3 13-1zM25 19q-4-10-12-7 8 1 12 7zM25 19q2-9 10-7-6 1-10 7zM25 19q9-4 12 4-5-5-12-4z', G) + path('M10 38q14-7 28 0z', Y)],
    'texas': [TEAL, path('M8 28q4 3 8 2l2-12q1-5 6-3 5-2 6 3l2 12q4 1 8-2-2 9-16 9T8 28z', W) + line('M17 27q7 3 14 0', C, 2) + star(24, 22, 3)],

    'love': [ROSE, state('Nevada', 14.5, 27, 10, C) + state('Mississippi', 34, 27, 10, Y) + heart(24, 14, 1.2) + heart(17, 9.5, 0.45, C) + heart(31, 9.5, 0.45, C) + face(14, 23) + smile(14, 25.5) + face(34, 24) + smile(34, 26.5)],
    'naughty': [PLUM, path('M11 14q-4-1-3-6 2 4 7 3zM37 14q4-1 3-6-2 4-7 3z', R) + state('California', 14, 25, 11, Y) + state('Alabama', 34, 25, 10.5, C) + state('Rhode Island', 24, 34, 6.5, R) + face(13, 20) + line('M10 17.5l2.5 1M16.5 17.5l-2.5 1', K, 1.2) + smile(13, 22.5) + face(34, 21) + line('M30.5 18.5l2.5 1M37.5 18.5l-2.5 1', K, 1.2) + smile(34, 23.5) + dot(22.7, 33, 0.8, C) + dot(25, 33, 0.8, C)],
    'disney': [NAVY, box(17, 24, 14, 14, C) + box(11, 21, 6, 17, C) + box(31, 21, 6, 17, C) + box(21, 17, 6, 9, C) + path('M20 17l4-9 4 9zM10 21l4-8 4 8zM30 21l4-8 4 8z', B) + path('M21 38v-5q0-3 3-3t3 3v5z', NAVY) + star(12, 9.5, 2.5) + star(36, 9, 2.5) + star(30, 6.5, 1.8, P)],
    'swap': [TEAL, state('Kansas', 17, 16, 9, Y) + state('Hawaii', 32, 32, 9, C) + line('M30 13q7 1 7 8m-3-3 3 3 3-3M18 35q-7-1-7-8m-3 3 3-3 3 3', C, 2)],
    'scrambled': [OCHRE, path('M9 25h27q-1 11-13 11T9 25z', K) + line('M36 27l7-3', K, 3.5) + turn(-20, state('Colorado', 16, 20, 5, Y), 16, 20) + turn(25, state('Ohio', 24, 16, 5, C), 24, 16) + turn(15, state('Texas', 31, 21, 5.5, R), 31, 21) + line('M15 12q-2-2 0-4M32 12q-2-2 0-4', C, 1.8)],

    'found-10': [FOREST, path('M9 15l10-4 10 4 10-4v22l-10 4-10-4-10 4z', C) + line('M19 11v22M29 15v22', '#cdbf9c', 1.5) + line('M13 30q5-8 10-5t9-7', R, 2) + dot(33, 17, 2.5, R)],
    'found-us': [NAVY, text('50', 28, 19) + [12, 18, 24, 30, 36].map(x => star(x, 36, 2.5)).join('') + line('M12 11h24', R, 3)],
    'found-canada': [BRICK, path('M24 8l3 6 4-2-1 8 5-5 1 4 5 0-3 5 2 2-9 6 1 4-7-1v6h-2v-6l-7 1 1-4-9-6 2-2-3-5 5 0 1-4 5 5-1-8 4 2z', C)],
    'found-mexico': [FOREST, line('M24 39V12', G, 7) + line('M13 21v5q0 4 4 4h7M35 17v5q0 4-4 4h-7', G, 5) + line('M24 16v20', C, 1) + dot(24, 9, 2.5, P) + line('M12 40h24', Y, 2.5)],
    'countries': [SKY, flag(11, 15, R) + flag(21, 12, Y) + flag(31, 15, G) + line('M8 34q16-7 32 0', C, 2.5)],
    'modes': [PLUM, box(9, 19, 30, 16, C, 8) + line('M17 23v8M13 27h8', K, 2.5) + dot(29, 29, 2.2, R) + dot(33, 25, 2.2, B) + line('M24 19q0-6 5-7', C, 2)],
    'looks': [ROSE, path('M17 12l-9 6 4 6 3-2v15h18V22l3 2 4-6-9-6q-7 5-14 0z', C) + path('M17 24h14v4H17z', Y) + star(24, 33, 3, R)],
    'indecisive': [SLATE, line('M24 19v-2q4-1 4-4t-4-3-4 3', C, 2.5) + line('M24 19l15 11H9z', C, 2.5) + text('?', 42, 13, Y)],
    'clones': [TEAL, dot(17, 24, 9, C) + dot(31, 24, 9, Y) + face(17, 23) + smile(17, 26) + face(31, 23) + smile(31, 26)],
    'vanished': [PLUM, box(15, 13, 18, 19, K) + `<ellipse cx="24" cy="32" rx="14" ry="4" fill="${K}"/>` + `<ellipse cx="24" cy="13" rx="9" ry="2.5" fill="${SLATE}"/>` + box(15, 25, 18, 4, R) + star(12, 13, 3) + star(36, 17, 2.5) + star(35, 8, 2, C)],
    'night': [NAVY, line('M9 37h30', W, 3) + path('M14 16l2-6 5 3h6l5-3 2 6v11q0 9-10 9t-10-9z', W) + dot(19.5, 19, 4.5, C) + dot(28.5, 19, 4.5, C) + dot(19.5, 19, 2, K) + dot(28.5, 19, 2, K) + path('M22.5 22h3L24 26z', Y) + star(39, 13, 2)],
    'cards': [BRICK, path('M9 24q0-11 15-11t15 11-15 11q-3 0-5-1l-7 5 1-7q-4-3-4-8z', C) + text('FACT', 27.5, 9.5, BRICK)],
    'browse': [OCHRE, box(11, 22, 26, 16, C) + path('M9 13h30l2 9H7z', R) + path('M15 13h6l-0.5 9H14zM27 13h6l1 9h-6.5z', C) + box(14, 25, 12, 9, B) + box(29, 25, 5, 13, W)],
    'credits': [SLATE, path('M14 20h20l-2.5 19h-15z', C) + path('M18.5 20h3.5l0.5 19h-3zM26 20h3.5l-1 19h-3z', R) + dot(17, 17, 4, Y) + dot(24, 13.5, 4.5, Y) + dot(31, 17, 4, Y) + dot(24, 18, 3.5, C)],
    // Milestones: a picture with the number under it
    'rounds-10': [TEAL, counted('10', rounds)],
    'rounds-20': [SKY, counted('20', rounds)],
    'rounds-50': [PLUM, counted('50', rounds)],
    'rounds-100': [BRICK, counted('100', rounds)],
    'rounds-250': [SLATE, counted('250', rounds)],
    'drops-100': [OCHRE, counted('100', raindrops)],
    'drops-5000': [FOREST, counted('5K', raindrops)],
    'drops-10000': [NAVY, counted('10K', raindrops)],
    'merges-100': [TEAL, counted('100', pair)],
    'merges-1000': [PLUM, counted('1K', pair)],
    'merges-5000': [SLATE, counted('5K', pair)],
    'shakes-100': [BRICK, counted('100', line('M8 20h6l3-8 4 15 4-19 4 16 3-7h8', C, 2.5))],
    'losses-1': [SKY, counted('1', sad)],
    'losses-10': [SLATE, counted('10', sad)],
    'losses-50': [FOREST, counted('50', sad)],
    'points-million': [OCHRE, counted('1M', path('M12 13l6-5h12l6 5-12 15z', C) + line('M12 13h24M18 8l2 5 4 14 4-14 2-5', B, 1.2))],
    'days-7': [ROSE, counted('7', calendar(''))],
    'days-30': [NAVY, counted('30', calendar(''))],
    'score-1000': [TEAL, counted('1K', coins(1))],
    'score-25000': [BRICK, counted('25K', coins(2))],
    'score-50000': [PLUM, counted('50K', coins(3))],
    'score-100000': [NAVY, counted('100K', coins(4))],
    'found-25': [FOREST, counted('25', stamps)],
    'found-100': [OCHRE, counted('100', stamps)],
    'found-300': [ROSE, counted('300', stamps)],
    'earned-25': [TEAL, counted('25', medal)],
    'earned-50': [PLUM, counted('50', medal)],
    'earned-100': [FOREST, counted('100', path('M24 7l9 12h-4l6 8H13l6-8h-4z', G) + box(22, 26, 4, 5, W) + dot(36, 12, 3.5, Y))],

    // Modes: the same little pictures as the Mode step, more or less
    'top-classic': [NAVY, line('M13 13v24h22V13', C, 3) + dot(19, 32, 4, Y) + dot(28, 32, 4.5, R) + dot(23, 24, 4, B) + line('M24 9v7m-3-3 3 3 3-3', C, 2)],
    'top-bouncy': [ROSE, line('M10 34q4-18 8 0 4-24 9 0', C, 2) + dot(33, 16, 6, Y) + line('M27 34q1-7 4-11', C, 2) + line('M9 38h30', C, 2.5)],
    'top-space': [NAVY, dot(24, 21, 11, C) + box(15, 16, 18, 9, K, 4.5) + line('M18 19h5', B, 2) + path('M13 40q0-8 11-8t11 8z', C) + star(38, 11, 2.5) + star(9, 15, 2)],
    'top-chaos': [BRICK, line('M24 24q2-3 4 0t-3 6-9-3 2-12 14 0 1 18-17 7-7-22', C, 2.5) + star(37, 11, 3)],
    'top-particle': [TEAL, path('M20 9h8v9l8 17q1 4-3 4H15q-4 0-3-4l8-17z', C) + path('M17.5 26h13l4 9q0 2-2 2h-17q-2 0-2-2z', G) + dot(21, 32, 1.8, C) + dot(27, 30, 1.3, C) + dot(25, 22, 1.3, G)],
    'top-orbit': [PLUM, dot(24, 24, 7, Y) + turn(-20, `<ellipse cx="24" cy="24" rx="17" ry="7" fill="none" stroke="${C}" stroke-width="2"/>` + dot(40, 22, 3, B)) + dot(10, 14, 1.2, C) + dot(35, 36, 1.2, C)],
    'top-poles': [SLATE, line('M15 13v11q0 9 9 9t9-9V13', R, 7) + line('M15 12v3M33 12v3', C, 7) + line('M10 34l-3 3M38 34l3 3M24 38v4', Y, 2)],

    // During a round
    'crowd-75': [BRICK, path('M24 8q10 9 10 19 0 11-10 11t-10-11q0-6 4-9 1 4 3 5 0-9 3-15z', Y) + path('M24 24q5 5 5 9t-5 5-5-5 5-9z', R)],
    'copycats': [OCHRE, [[13, 0], [24, 0], [35, 0]].map(([x]) => path(`M${x - 5} 32V19l3 3h4l3-3v13z`, K) + dot(x - 1.8, 26, 0.9, Y) + dot(x + 1.8, 26, 0.9, Y)).join('') + line('M9 36h30', C, 2)],
    'straight': [FOREST, [-32, -16, 0, 16, 32].map((a, i) => turn(a, box(19, 11, 10, 16, C, 1.5) + heart(24, 18, 0.5, i % 2 ? K : R), 24, 40)).join('')],
    'spotless': [SKY, box(12, 13, 24, 20, C, 2) + path('M15 30l12-14h5L20 30z', B) + star(36, 14, 4) + star(12, 33, 3)],
    'rain': [SLATE, path('M14 23q-6 0-6-5t6-5q2-6 9-6t9 6q8-1 8 5t-7 5z', C) + [13, 21, 29, 36].map((x, i) => dot(x, 29 + i % 2 * 5, 2.8, [R, Y, G, B][i])).join('')],
    'long-10': [TEAL, clock('M24 24V14M24 24l6 4') + text('zz', 14, 9, Y, 38)],
    'long-30': [BRICK, box(12, 20, 24, 17, Y, 3) + line('M19 20v-3q0-3 5-3t5 3v3', C, 2.5) + box(12, 26, 24, 3, W) + box(22, 25, 4, 6, C, 1)],
    'drops-in-200': [OCHRE, line('M12 33q2-12 8-6t8-4 8-9', C, 2.5) + turn(8, box(9, 31, 12, 5, C, 1)) + dot(36, 14, 4, R) + text('200', 42, 8)],
    'drops-in-500': [SLATE, box(16, 10, 16, 27, C, 3) + box(20, 15, 8, 16, SLATE, 2) + box(20.5, 15.5, 7, 8, Y, 1.5) + line('M10 40L38 9', R, 3)],
    'merges-in-100': [PLUM, box(8, 28, 32, 6, C, 3) + dot(12, 31, 1.6, K) + dot(24, 31, 1.6, K) + dot(36, 31, 1.6, K) + box(10, 19, 8, 9, Y, 1) + box(21, 19, 8, 9, R, 1) + box(32, 19, 7, 9, B, 1) + line('M25 8v7m-3-3 3 3 3-3', C, 2)],
    'restless': [ROSE, line('M34 17a12 12 0 1 0 2 9', C, 3.5) + path('M37 10v10H27z', C) + heart(24, 26, 0.8, Y) + line('M24 21l-1.5 4 3 1.5-2 4', ROSE, 1.3)],
    'lose-low': [NAVY, path('M16 10h16v9q0 8-8 8t-8-8z', Y) + line('M16 13h-5q0 8 6 8M32 13h5q0 8-6 8', Y, 2.2) + box(22, 26, 4, 7, Y) + box(16, 33, 16, 5, W, 1) + face(24, 16) + line('M21.5 21q2.5-2 5 0', K, 1.2)],
    'sevens': [FOREST, box(8, 14, 32, 19, C, 3) + [14, 24, 34].map(x => text('7', 29, 15, R, x)).join('') + line('M19 14v19M29 14v19', K, 1) + star(24, 10, 3)],
    'pauses': [SKY, dot(24, 24, 14, C) + box(18, 17, 4.5, 14, K, 1) + box(25.5, 17, 4.5, 14, K, 1)],
    'kansas-out': [TEAL, path('M10 12h28q-4 4-3 6H14q-4-2-4-6zM15 20h17q0 4-3 5H18q-3-1-3-5zM19 27h9l-3 5h-4zM22 34h3l3 6q-6-1-6-6z', C) + turn(-15, state('Kansas', 36, 31, 6, Y), 36, 31)],
    'houston': [NAVY, state('Texas', 24, 25, 11, C) + turn(-20, `<ellipse cx="24" cy="26" rx="18" ry="5" fill="none" stroke="${Y}" stroke-width="2"/>`) + star(11, 12, 2.5) + star(37, 13, 2) + text('!', 29, 10, R, 25)],
    'north-pole': [SKY, turn(20, box(21, 12, 6, 26, C, 1) + [15, 22, 29].map(y => path(`M21 ${y + 4}l6-4v4l-6 4z`, R)).join('') + dot(24, 11, 4.5, Y)) + path('M7 37q17-7 34 0-6 8-17 8T7 37z', C)],
    'shapes': [PLUM, dot(16, 16, 6, R) + star(32, 16, 8) + path('M16 25l6 3.5v7L16 39l-6-3.5v-7z', B) + state('Ohio', 32, 32, 8, C)],
    'quiet': [SLATE, path('M10 20v8h5l7 6V14l-7 6z', C) + line('M28 20l8 8M36 20l-8 8', R, 3)],
    'music': [ROSE, line('M19 32V13l14-3v19', C, 2.8) + dot(15.5, 32, 4, C) + dot(29.5, 29, 4, C) + path('M19 13l14-3v5l-14 3z', C)],
    'manual': [NAVY, path('M24 14q-6-4-14-3v22q8-1 14 3 6-4 14-3V11q-8-1-14 3z', C) + line('M24 14v22', K, 1.2) + text('?', 28, 14, R, 17) + line('M28 19l6-1M28 24l6-1M28 29l6-1', '#cdbf9c', 1.5)],

    // Clearing, restarting and the rest of the buttons
    'clears-1': [TEAL, broom + dot(13, 37, 2, Y) + dot(9, 32, 1.6, P) + dot(18, 40, 1.6, C)],
    'clears-25': [FOREST, counted('25', at(24, 18, 0.62, at(-24, -24, 1, broom)))],
    'clears-100': [PLUM, counted('100', at(24, 18, 0.62, at(-24, -24, 1, broom)))],
    'cleared-500': [NAVY, counted('500', bin(24, 18, 0.72))],
    'clear-one': [BRICK, dot(24, 24, 5, Y) + face(24, 23, 0.9) + line('M24 8v6M24 34v6M8 24h6M34 24h6', C, 3) + `<circle cx="24" cy="24" r="12" fill="none" stroke="${C}" stroke-width="2.5"/>`],
    'clear-three': [SKY, broom + line('M8 14h8M7 20h7M9 26h5', C, 2.2)],
    'clear-card': [OCHRE, turn(-8, box(12, 10, 21, 28, C, 2) + state('Ohio', 22.5, 20, 7, B) + line('M16 30h13M16 34h9', K, 1.6)) + dot(34, 34, 7, R) + line('M31 34h6', C, 2.5)],
    'clear-line': [ROSE, line('M8 15h4M16 15h4M24 15h4M32 15h4', Y, 2.5) + at(24, 28, 0.72, at(-24, -24, 1, broom)) + dot(14, 13, 4, C)],
    'clear-top': [SLATE, bin(24, 27, 0.95) + state('Texas', 24, 13, 7, Y)],
    'top-tidy': [FOREST, ladder + star(24, 11, 5) + turn(45, box(22.8, 8, 2.4, 32, R, 1))],
    'restart': [SKY, at(24, 24, 1.35, at(-24, -18.5, 1, rounds))],
    'restart-empty': [SLATE, at(24, 24, 1.35, at(-24, -18.5, 1, rounds)) + text('0', 28.5, 13, Y)],
    'restart-ahead': [BRICK, at(24, 24, 1.35, at(-24, -18.5, 1, rounds)) + text('?!', 29, 14, Y)],
    'restarts-50': [TEAL, counted('50', rounds)],
    'resume': [FOREST, dot(24, 24, 14, C) + path('M20 16.5l12 7.5-12 7.5z', R)],
    'resume-later': [NAVY, calendar('', K, 8) + dot(33, 32, 8, Y) + path('M31 28l6 4-6 4z', K)],
    'resumes-25': [OCHRE, counted('25', dot(24, 18, 10, C) + path('M21 12.5l9 5.5-9 5.5z', R))],
    'resume-top': [PLUM, line('M13 40V14M25 40V14M13 20h12M13 27h12M13 34h12') + dot(34, 17, 7, Y) + path('M32 13l6 4-6 4z', K)],
    'in-hexagon': [OCHRE, [[24, 13], [15, 18.2], [33, 18.2], [24, 23.4], [15, 28.6], [33, 28.6]].map(([x, y]) => hex(x, y, 5.4, Y)).join('') + `<ellipse cx="29" cy="35" rx="6" ry="4.2" fill="${C}"/>` + line('M27 31.5v7M31 31.5v7', K, 2)],
    'in-star': [SLATE, dot(24, 28, 9, P) + line('M20 26l3 3M23 26l-3 3M25.5 26l3 3M28.5 26l-3 3M21 33q3-2 6 0', K, 1.5) + star(12, 17, 5) + star(24, 11, 5) + star(36, 17, 5)],
    'in-state': [TEAL, path('M11 13h9q-2-5 3-5t3 5h9v9q5-2 5 3t-5 3v9H11z', Y) + state('Ohio', 23, 25, 7, R)],
    'top-sphere': [SKY, podium + dot(24, 17, 8, R) + dot(21.5, 14, 2, C)],
    'top-hexagon': [FOREST, podium + hex(24, 17, 9, Y) + heart(24, 17, 0.7)],
    'top-star': [NAVY, podium + star(24, 17, 10)],
    'top-state': [BRICK, podium + state('Colorado', 24, 17, 9, Y)],
    'top-shapes': [PLUM, podium + dot(12, 19, 4.5, R) + hex(20, 13, 4.8, B) + star(29, 13, 5.5) + state('Ohio', 37, 19, 5, C)],
    'red-eye': [NAVY, path('M33 9a7 7 0 1 0 6 10 6 6 0 0 1-6-10z', Y) + star(12, 13, 2.5, C) + at(22, 28, 0.9, turn(-20, path('M-14 0q0-3 4-3h18q7 0 7 3t-7 3h-18q-4 0-4-3zM-14-8h4l4 6h-6zM-1-2l-5-9h4l9 9zM-1 2l-5 9h4l9-9z', C), 0, 0))],
    'layover': [OCHRE, path('M12 13h6v13h12q4 0 4 4v2H12z', C) + line('M15 32v7M31 32v7', C, 2.5) + box(30, 19, 9, 9, R, 1.5) + line('M33 19v-3h3v3', R, 1.8)],
    'cardinals': [FOREST, path('M12 27q0-9 9-10l5-9 3 10q8 3 6 12-2 9-12 9-11 0-11-12z', R) + path('M33 22l7 3-6 4z', Y) + path('M27 21q5-1 7 3l-1 5q-6 0-6-8z', K) + dot(28.5, 21, 1.5, C) + line('M12 30l-5 6', R, 4)],
    'plate-game': [TEAL, turn(-8, box(8, 10, 22, 12, C, 2) + text('ABC', 19, 7.5, K, 19)) + turn(6, box(18, 26, 22, 12, Y, 2) + text('123', 35, 7.5, R, 29))],
    'rush-hour': [SLATE, [[9, 11, R], [21, 20, Y], [9, 29, B]].map(([x, y, c]) => path(`M${x} ${y + 5}l3-5h8l4 5h3v4H${x}z`, c) + dot(x + 4.5, y + 9, 2, K) + dot(x + 13.5, y + 9, 2, K)).join('')],
    'there-yet': [BRICK, path('M20 40l3-30h2l3 30z', K) + path('M8 40l13-30h6l13 30z', K) + line('M24 12v4M24 20v5M24 30v7', Y, 2.2) + text('?', 24, 14, C, 37) + text('?', 20, 10, C, 11)],
    'state-fair': [SKY, line('M24 27v13', W, 3) + box(18.5, 8, 11, 22, OCHRE, 5.5) + line('M21 13q3 3 6 0t0 5-6 1 6 5', Y, 2)],
    'three-peat': [PLUM, [13, 24, 35].map(x => path(`M${x - 3} 24l-1.5 11 4.5-3 4.5 3-1.5-11z`, R) + dot(x, 20, 5.5, Y)).join('') + text('1', 23, 7, K, 13) + text('1', 23, 7, K) + text('1', 23, 7, K, 35)],
    'sore-loser': [OCHRE, path('M18 24l-3 15 5-3 4 4 4-4 5 3-3-15z', FOREST) + dot(24, 18, 11, G) + dot(24, 18, 7.5, C) + face(24, 17) + line('M21.5 21.5q2.5-2.5 5 0', K, 1.2)],
    'camper': [FOREST, path('M8 37l16-25 16 25z', Y) + path('M24 20l8 17H16z', K) + line('M24 12l-3-4M24 12l3-4', C, 2) + star(38, 12, 3)],
    'old-faithful': [SKY, path('M10 39q4-7 10-7h8q6 0 10 7z', W) + line('M24 32V15M20 31q1-10-4-13M28 31q-1-10 4-13', C, 3.2) + dot(24, 12, 4, C) + dot(17, 15, 3, C) + dot(31, 15, 3, C)],
    'no-trace': [OCHRE, [[17, 30, -12], [31, 19, 12]].map(([x, y, a]) => turn(a, `<ellipse cx="${x}" cy="${y - 3}" rx="4.2" ry="6" fill="${C}"/><ellipse cx="${x}" cy="${y + 7}" rx="3.2" ry="3" fill="${C}"/>`, x, y)).join('') + line('M12 12l24 26', R, 3)],
    'return': [BRICK, box(9, 14, 30, 20, C, 1.5) + box(32, 16.5, 4.5, 5.5, B) + path('M12 25l8-6v4h12v4H20v4z', R)],
    'snail-mail': [TEAL, path('M9 35q0-4 5-4h16q3-3 3-9l5-1q2 14-9 14z', C) + dot(21, 23, 9, Y) + line('M21 23a2.5 2.5 0 1 1-2.5 2.5M21 23q6-3 5 3a6 6 0 1 1-6-9', W, 1.8) + line('M34 22l-2-6M37 21l2-6', C, 1.8)],
    'bulk-mail': [SLATE, [0, 1, 2, 3].map(i => box(11 + i % 2 * 2, 31 - i * 6.5, 24, 6, [C, P, Y, C][i], 1) + box(30 + i % 2 * 2, 32 - i * 6.5, 3, 3, R)).join('')],
    'spot': [NAVY, [8, 25].map(x => box(x, 14, 15, 12, B, 1) + dot(x + 7.5, 20, 3.5, Y)).join('') + dot(36.5, 17, 1.3, R) + `<circle cx="30" cy="30" r="6" fill="none" stroke="${C}" stroke-width="2.5"/>` + line('M34.5 34.5l5 5', C, 3)],
    'lone-star': [BRICK, star(24, 24, 16, C) + state('Texas', 24, 25, 6.5, NAVY)],
    'lost-marbles': [ROSE, path('M17 9h14l-2 5q7 4 7 12 0 6-4 10H16q-4-4-4-10 0-8 7-12z', C) + dot(19, 31, 3.5, B) + path('M27 36l3-6 3 3 3-1-2 5z', ROSE) + dot(35, 38, 3, Y) + dot(41, 34, 2.4, G) + box(16, 7, 16, 3.5, W, 1)],
    'sound-back': [ROSE, box(19, 9, 10, 18, C, 5) + line('M14 21q0 11 10 11t10-11M24 32v7M18 39h12', C, 2.5) + line('M21 14h6M21 18h6', K, 1.4)],
    'dj': [NAVY, dot(22, 25, 14, K) + `<circle cx="22" cy="25" r="10" fill="none" stroke="${C}" stroke-opacity="0.4"/>` + dot(22, 25, 5, R) + dot(22, 25, 1.3, C) + line('M37 10v14l-8 6', C, 2.5)],
    'quick-change': [TEAL, line('M24 15q0-5 4-5 3 0 3 3t-7 5L9 29h30L24 18', C, 2.5) + [Y, R, B, P, G, C].map((c, i) => dot(11.5 + i * 5, 35, 2.2, c)).join('')],
    'endless-200': [PLUM, line('M24 24q-5-7-9.5-7a7 7 0 0 0 0 14q4.5 0 9.5-7t9.5-7a7 7 0 0 1 0 14q-4.5 0-9.5-7z', Y, 3.6)],
    'custom': [OCHRE, [0, 1, 2].map(i => box(11, 11 + i * 9.5, 7, 7, C, 1.5) + line(`M22 ${14.5 + i * 9.5}h14`, C, 2.5)).join('') + line('M12.5 14.5l2 2 4-5M12.5 33.5l2 2 4-5', R, 2.2)],
    'big-screen': [NAVY, box(8, 12, 32, 21, K, 2) + box(10, 14, 28, 17, B, 1) + line('M18 38h12M24 33v5', C, 2.5) + dot(18, 27, 3.5, Y) + dot(25, 27.5, 3, R) + dot(31, 26, 4.5, C)],
    'by-pad': [BRICK, path('M15 16h18q7 0 8 12 0 7-4 7-3 0-6-6H17q-3 6-6 6-4 0-4-7 1-12 8-12z', C) + line('M16 19.5v6M13 22.5h6', K, 2.2) + dot(31, 20, 1.9, R) + dot(34.5, 23.5, 1.9, B) + dot(30.5, 25.5, 1.9, G)],
    'by-touch': [SKY, `<circle cx="22" cy="15" r="7" fill="none" stroke="${Y}" stroke-width="2.2"/>` + path('M19.5 15a2.5 2.5 0 0 1 5 0v9l8 2q3 1 2.5 4l-1.5 9H21l-7-9q1-3 5.5 0z', C)],
    'by-key': [SLATE, box(9, 17, 30, 15, C, 3) + box(11, 18, 26, 10.5, '#e4d9bd', 2) + line('M18 22v3h12v-3', K, 2)],
    'just-looking': [ROSE, `<circle cx="16" cy="25" r="7" fill="${C}"/><circle cx="32" cy="25" r="7" fill="${C}"/>` + dot(18, 25, 3, K) + dot(34, 25, 3, K) + line('M11 14q5-3 9 0M28 14q5-3 9 0', C, 2.2)],
    'abroad': [FOREST, path('M11 24q0-13 13-13t13 13v5H11z', R) + path('M14 25q10-5 20 0v7H14z', C) + box(8, 24, 6, 13, R, 3) + box(34, 24, 6, 13, R, 3) + box(12, 31, 24, 6, R, 1) + line('M15 37v3M33 37v3', W, 2.5)],
    'visits-10': [OCHRE, counted('10', medal)],
    'record': [BRICK, path('M16 10h16v9q0 9-8 9t-8-9z', Y) + line('M16 13h-5q0 8 6 8M32 13h5q0 8-6 8', Y, 2.5) + box(22, 28, 4, 5, Y) + box(17, 33, 14, 5, C, 1) + text('1', 23, 10, K)],
    'top-five': [PLUM, [0, 1, 2, 3, 4].map(i => text(i + 1, 15.5 + i * 6, 6, Y, 13) + line(`M18 ${13.5 + i * 6}h${19 - i * 3}`, C, 2.6)).join('')],

    // By the calendar and the clock
    'early': [OCHRE, path('M12 30a12 12 0 0 1 24 0z', Y) + line('M8 30h32M24 10v4M11 16l3 3M37 16l-3 3', C, 2.5) + line('M14 35h20', C, 2)],
    'lunch': [FOREST, path('M9 22q0-9 15-9t15 9z', W) + line('M9 25q4 3 7.5 0t7.5 0 7.5 0 7.5 0', G, 3) + box(10, 27, 28, 3.5, R, 1) + path('M9 31.5h30q0 6-5 6H14q-5 0-5-6z', W) + dot(18, 17, 0.8, C) + dot(24, 16, 0.8, C) + dot(30, 17, 0.8, C)],
    'monday': [SLATE, path('M12 17h20v14q0 6-6 6h-8q-6 0-6-6z', C) + line('M32 20h3q4 0 4 4.5T35 29h-3', C, 2.8) + text('MON', 28, 7.5, R, 22) + line('M18 13q-2-2 0-4M25 13q-2-2 0-4', C, 1.8)],
    'pi-day': [BRICK, dot(24, 24, 15, W) + dot(24, 24, 12, Y) + line('M16 20q2-2 4-2h13M21 18.5q0 8-3 12M28 18.5v9q0 3 3.5 2.5', K, 2.5)],
    'july-4': [NAVY, burst(17, 18, 9, R) + burst(33, 15, 7, C) + burst(28, 32, 9, Y)],
    'halloween': [PLUM, `<ellipse cx="24" cy="26" rx="14" ry="11" fill="#e8822a"/><ellipse cx="24" cy="26" rx="6" ry="11" fill="none" stroke="#b9591a" stroke-width="1.2"/>` + line('M24 15q0-4 3-5', G, 3) + path('M17 25l3-4 3 4zM25 25l3-4 3 4zM15 29h18q-3 6-9 6t-9-6z', K)],
    'new-year': [TEAL, turn(20, path('M17 12h14q0 13-7 13T17 12z', C) + path('M18.5 17h11q-1 7-5.5 7t-5.5-7z', Y) + line('M24 25v10M19 36h10', C, 2)) + star(12, 13, 3) + dot(35, 11, 1.5, P) + dot(38, 18, 1.5, C) + dot(33, 6.5, 1.2, Y)],
    'friday-13': [SLATE, calendar('13', R, 7)],

    // Good company
    'tiny': [SKY, state('Rhode Island', 13, 26, 7, Y) + state('Delaware', 24, 25, 8, C) + state('Connecticut', 36, 27, 7, P) + line('M9 36h30', C, 2) + line('M9 16l-2-3M39 16l2-3M24 13V9', Y, 2)],
    'alaska': [NAVY, state('Alaska', 24, 26, 16, C) + star(33, 11, 3) + star(16, 11, 2) + star(24, 8, 1.8)],
    'shipping': [OCHRE, box(11, 17, 26, 20, W, 1) + path('M11 17l4-6h18l4 6z', '#c98d56') + box(21, 11, 6, 13, Y) + state('Alaska', 16.5, 30, 4.5, C) + state('Hawaii', 31, 30, 4.5, C)],
    'virginias': [FOREST, state('Virginia', 27, 31, 12, C) + state('West Virginia', 18, 17, 9, Y) + face(28, 31) + smile(28, 33) + face(17, 18) + smile(17, 20) + heart(33, 17, 0.8)],
    'pacific': [SKY, state('Washington', 20, 13, 8, C) + state('Oregon', 20, 23, 7.5, Y) + state('California', 21, 35, 8, C) + line('M34 14q3 3 0 6t0 6 0 6', C, 2)],
    'lakes': [NAVY, path('M10 21q2-10 15-10 9 0 12 5 3 7-1 9 2 7-7 11-11 2-15-3-4-5-4-12z', B) + line('M14 22q3-2.5 6 0t6 0 6 0M17 28q3-2.5 6 0t6 0', C, 2) + turn(12, path('M22 17V8l7 8z', C) + path('M18 18h13l-3 3h-7z', W))],
    'square': [BRICK, state('Wyoming', 17, 19, 9, Y) + state('Colorado', 31, 29, 9, C) + face(17, 18) + smile(17, 20.5) + face(31, 28) + smile(31, 30.5) + line('M12 28l-2 5M18 28l2 5M27 37l-2 4M34 37l2 4M26 17l4 3', C, 1.8)],
    'surf-turf': [TEAL, path('M17 19q-3 0-3 8 0 9 3 12 3-3 3-12 0-8-3-8z', R) + line('M15 20l-4-5M19 20l4-5M14 27h-4M20 27h3M14 32h-4M20 32h3', R, 2) + dot(10.5, 13, 3, R) + dot(23, 13, 3, R) + path('M27 24q0-6 6-6t6 7-5 10q-5 1-4-4 0-3-3-7z', '#8e3b2c') + dot(34, 24, 2, C)],
    'potatoes': [OCHRE, dot(24, 25, 15, C) + path('M13 24q0-7 7-6t6 8-6 7q-7-2-7-9z', '#8e3b2c') + dot(18, 23, 1.6, C) + turn(20, `<ellipse cx="31" cy="27" rx="5" ry="7" fill="${W}"/>`, 31, 27) + box(29, 24, 4, 3, Y, 0.5)],
    'cheese': [FOREST, path('M9 28l22-13q8 3 8 13z', Y) + path('M9 28h30v8H9z', '#e0a92e') + dot(28, 23, 2.2, OCHRE) + dot(18, 32, 2, OCHRE) + dot(30, 32, 2.5, OCHRE) + dot(20, 26, 1.2, OCHRE)],
    'peaches': [TEAL, dot(17, 25, 8, '#f39b6d') + dot(31, 25, 8, '#ee7f5b') + line('M17 17v-4M31 17v-4', W, 2) + path('M17 15q4-5 7-2-3 4-7 2zM31 15q-4-5-7-2 3 4 7 2z', G) + line('M13.5 22l2.5 1M20.5 22l-2.5 1M27.5 22l2.5 1M34.5 22l-2.5 1', K, 1.3) + face(17, 25) + face(31, 25) + line('M15 30q2-2 4 0M29 30q2-2 4 0', K, 1.2)],
    'barbecue': [SLATE, path('M10 22h28q0 11-14 11T10 22z', R) + path('M12 20q2-8 12-8t12 8z', C) + box(22, 9, 4, 3, K, 1) + line('M17 32l-4 8M31 32l4 8M24 33v6', C, 2)],
    'casino': [PLUM, turn(-15, box(9, 17, 15, 15, C, 3) + dot(13, 21, 1.6, K) + dot(20, 28, 1.6, K) + dot(16.5, 24.5, 1.6, K)) + turn(18, box(25, 19, 14, 14, R, 3) + dot(29, 23, 1.5, C) + dot(35, 23, 1.5, C) + dot(29, 29, 1.5, C) + dot(35, 29, 1.5, C))],
    'speed': [BRICK, line('M12 40V9', C, 2.5) + Array.from({ length: 12 }, (_, i) => box(13 + i % 4 * 6, 10 + Math.floor(i / 4) * 6, 6, 6, (i + Math.floor(i / 4)) % 2 ? K : C)).join('') + line('M20 34h14M24 38h8', Y, 2)],
    'flight': [SKY, line('M9 17h30M9 27h30', C, 3) + line('M14 17v10M22 17v10M27 17v10M34 17v10', W, 1.8) + dot(24.5, 23, 2.5, Y) + line('M39 13v5M7 22h3', C, 2) + line('M15 34h18', C, 1.5)],
    'long-walk': [FOREST, path('M8 36l11-19 6 9 4-6 11 16z', C) + line('M12 36q8-1 9-6t8-5', R, 1.8) + path('M31 8q4-1 4 4l1 4h-6zM23 11q3-1 3 3l1 3h-5z', Y)],
    'four-i': [NAVY, ['Idaho', 'Illinois', 'Indiana', 'Iowa'].map((n, i) => { const x = 11.5 + i * 8.3, c = [C, Y, P, B][i]; return box(x - 3, 13, 6, 3, c) + box(x - 1.5, 13, 3, 20, c) + box(x - 3, 32, 6, 3, c); }).join('')],
    'eight-m': [OCHRE, text('M', 36, 32) + dot(38, 14, 2, Y) + face(24, 14, 1.3, C)],
    'route-66': [SLATE, path('M24 7q5 3 11 1 4 5 2 10 4 14-13 22Q7 32 11 18q-2-5 2-10 6 2 11-1z', C) + text('66', 30, 14, K) + box(13, 14.5, 22, 2, K)],
    'thirteen': [NAVY, Array.from({ length: 13 }, (_, i) => { const a = i / 13 * Math.PI * 2 - Math.PI / 2; return star(24 + Math.cos(a) * 14.5, 24 + Math.sin(a) * 14.5, 3, C); }).join('') + text('13', 29, 13, Y)],
    'nunavut': [SKY, box(21, 9, 6, 7, C, 1) + box(11, 17, 26, 5, C, 1) + box(17, 23, 14, 5, C, 1) + box(15, 29, 6, 9, C, 1) + box(27, 29, 6, 9, C, 1)],
    'maritimes': [BRICK, `<ellipse cx="21" cy="30" rx="8" ry="7" fill="${W}"/><ellipse cx="25" cy="22" rx="5.5" ry="5" fill="${W}"/>` + dot(23, 26, 2.5, K) + line('M27 19l9-10', K, 3) + line('M19 32l16-21', C, 1) + line('M10 14l12 16', Y, 1.8) + dot(37, 24, 2, C) + line('M39 24v-8', C, 1.5)],
    'prairies': [OCHRE, line('M24 40V15', Y, 2.5) + [14, 20, 26].map(y => path(`M24 ${y + 5}q-8 0-8-7 7 0 8 7zM24 ${y + 5}q8 0 8-7-7 0-8 7z`, Y)).join('') + path('M24 14q-4-4 0-8 4 4 0 8z', Y) + line('M8 40h32', C, 2)],
    'territories': [NAVY, path('M18 12q6 4 12 0l8 6-2 18h-6V24v14H18V24v12h-6l-2-18z', R) + path('M16 12q8-7 16 0-8 7-16 0z', C) + line('M24 17v20', C, 1.5) + dot(26.5, 23, 1, C) + dot(26.5, 29, 1, C)],
    'chihuahua': [OCHRE, path('M8 9l11 7h10l11-7-5 16q-1 6-7 9l-4 3-4-3q-6-3-7-9z', '#e2b77a') + path('M12 13l6 5-3 5zM36 13l-6 5 3 5z', P) + dot(19, 24, 2.3, K) + dot(29, 24, 2.3, K) + dot(19.6, 23.4, 0.7, C) + dot(29.6, 23.4, 0.7, C) + dot(24, 31, 2, K)],
    'bajas': [TEAL, state('Baja California', 18, 16, 10, Y) + state('Baja California Sur', 29, 32, 10, C) + line('M32 9v9m-3-6 3-3 3 3M13 39v-9m-3 6 3 3 3-3', C, 2)],
    'peninsula': [SKY, path('M10 22a14 13 0 0 1 28 0z', R) + path('M19.5 22q0-9 4.5-13 4.5 4 4.5 13z', C) + line('M24 9v27', C, 2) + path('M8 38q16-7 32 0z', Y)],

    // Collecting
    'found-mix': [NAVY, [Y, R, B, P, G, C].map((c, i) => { const a = i / 6 * Math.PI * 2 - Math.PI / 2; return dot(24 + Math.cos(a) * 14, 24 + Math.sin(a) * 14, 3.2, c); }).join('') + star(24, 24, 9)],
    'us-passport': [BRICK, counted('50', box(17, 6, 14, 20, NAVY, 2) + `<circle cx="24" cy="14" r="4" fill="none" stroke="${Y}" stroke-width="1.5"/>` + line('M20.5 22h7', Y, 1.5))],
    'us-plate': [SKY, counted('50', box(10, 11, 28, 15, C, 2.5) + dot(14, 14, 1, K) + dot(34, 14, 1, K) + text('USA', 23.5, 8, R))],
    'us-ribbon': [TEAL, counted('50', path('M19 18l-3 11 5-2 3 3 3-3 5 2-3-11z', '#2f5fa8') + dot(24, 15, 9, B) + dot(24, 15, 5.5, C) + star(24, 15, 4))],
    'us-patch': [SLATE, counted('50', path('M12 9q12-5 24 0v9q0 8-12 11-12-3-12-11z', G) + path('M14 21l6-8 4 5 3-3 6 7q-3 4-9 6-7-2-10-7z', C) + dot(31, 12, 2.2, Y))],
    'us-postcard': [OCHRE, counted('50', turn(-6, box(10, 9, 28, 18, C, 1) + box(30, 11, 6, 7, R) + line('M24 11v14', K, 1) + line('M13 14h8M13 18h8M13 22h5M27 21h8', K, 1.2)))],
    'us-flags': [PLUM, counted('50', line('M14 7v21', C, 2.4) + path('M15 8h20v14H15z', C) + path('M15 8h20v2.8H15zM15 13.6h20v2.8H15zM15 19.2h20V22H15z', R) + box(15, 8, 9, 8.4, NAVY) + star(19.5, 12.2, 3, C))],
    'rhody': [TEAL, [0, 1, 2, 3, 4, 5].map(i => state('Rhode Island', 14 + i % 3 * 10, 17 + Math.floor(i / 3) * 15, 7, [C, Y, P, B, R, G][i])).join('')],
    'found-all': [PLUM, line('M10 38h28', C, 2.5) + path('M14 9h20v8q0 11-10 11T14 17z', Y) + line('M14 12H8q0 9 8 10M34 12h6q0 9-8 10', Y, 2.5) + box(22, 27, 4, 7, Y) + box(17, 33, 14, 4, C, 1) + star(24, 17, 5.5, C)],
    'cards-50': [FOREST, box(11, 11, 6, 26, R, 1) + box(18, 14, 5, 23, Y, 1) + box(24, 10, 6, 27, C, 1) + turn(12, box(32, 13, 5.5, 25, B, 1), 34, 37) + line('M12.5 16h3M12.5 31h3M25.5 15h3M25.5 32h3', K, 1.2) + line('M8 39h32', W, 2.5)]
  };

  function html(id) {
    const [color, art] = ICONS[id];
    return `<svg class="badge" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="${color}"/><circle cx="24" cy="24" r="21.8" fill="none" stroke="#fff6e0" stroke-opacity="0.45" stroke-width="1"/>${art}</svg>`;
  }

  return { html };
})();
