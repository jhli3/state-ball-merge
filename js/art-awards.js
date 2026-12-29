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
    'birthday-guest': [ROSE, path('M24 6l10 23H14z', Y) + line('M20 16l7 3M17 22l13 4', R, 2.5) + dot(24, 6, 3, C) + dot(24, 34, 6.5, C) + face(24, 33.5, 1.2) + smile(24, 35.5) + line('M14 28.5h20', C, 2.5)],
    'birthday-all': [PLUM, box(10, 28, 28, 10, P, 2) + box(14, 19, 20, 9, C, 2) + box(18, 12, 12, 7, B, 2) + line('M24 12V8', C, 2) + dot(24, 7, 2, Y) + text('50', 36, 8, K)],
    'jealous-10': [BRICK, state('Alaska', 29, 17, 11, C) + state('Rhode Island', 17, 30, 12, '#9ad14b') + face(16.5, 29, 1.1) + line('M13 26l3 1.6M20 26l-3 1.6M14.5 34q2-2.5 4 0', K, 1.3) + text('x10', 38, 8, Y, 34)],
    'alabama-wins': [FOREST, state('Alabama', 24, 26, 13, Y) + face(24, 22, 1.2) + smile(24, 26) + path('M16 13l3 3 5-7 5 7 3-3v6H16z', OCHRE)],
    'alabama-sorry': [ROSE, state('Alabama', 20, 25, 14, C) + face(20, 21, 1.2) + smile(20, 25) + heart(35, 18, 1.1)],
    'twins-day': [TEAL, [15, 33].map((x, i) => box(x - 7, 22, 14, 14, C, 2) + box(x - 7, 22, 14, 4, [B, P][i], 2) + box(x - 1, 14, 2, 8, C) + dot(x, 12, 2, Y) + face(x, 30, 1)).join('')],
    'twins-texas': [NAVY, state('Texas', 16, 25, 9, R) + face(16, 23.5, 1) + state('Texas', 33, 25, 9, Y) + face(33, 23.5, 1) + line('M14 27.5q2 1.8 4 0M31 27.5q2 1.8 4 0', K, 1.1)],
    'the-game': [OCHRE, turn(-30, `<ellipse cx="24" cy="24" rx="14" ry="8.5" fill="${W}"/>` + line('M18 24h12M20 21.5v5M24 21.5v5M28 21.5v5', C, 1.5))],
    'neighbors': [SLATE, state('Tennessee', 24, 24, 9, Y) + Array.from({ length: 8 }, (_, i) => dot(24 + Math.cos(i * Math.PI / 4 + 0.4) * 14, 24 + Math.sin(i * Math.PI / 4 + 0.4) * 11, 3, [B, G, P, R][i % 4])).join('')],
    'only-child': [SKY, state('Maine', 27, 22, 13, C) + face(27, 21, 1.2) + smile(27, 25) + state('New Hampshire', 13, 31, 7, Y)],
    'spelling': [FOREST, box(9, 12, 30, 22, C, 2) + text('MISS', 22, 9, NAVY) + text('ISS?', 31, 9, R)],
    'directions': [PLUM, dot(24, 24, 15, C) + path('M24 12l3.5 12h-7z', R) + path('M24 36l3.5-12h-7z', NAVY) + text('?', 27, 8, K, 34) + text('?', 27, 8, K, 14)],
    'palindrome': [SKY, line('M24 9v30', C, 2) + text('12', 28, 14, C, 14) + `<g transform="translate(48 0) scale(-1 1)">${text('12', 28, 14, Y, 14)}</g>`],
    'hot-streak': [BRICK, [[14, 30, 0.8], [24, 23, 1.15], [35, 30, 0.8]].map(([x, y, k]) => at(x, y, k, path('M0-11q8 7 7 13-1 7-7 7t-7-7q0-4 3-6 1 2 2 2 2-3 2-9z', Y) + path('M0 1q4 3 3 5-1 3-3 3t-3-3q0-2 3-5z', C))).join('')],
    'hands-off': [TEAL, box(15, 20, 18, 17, C, 5) + [15.5, 20.2, 25, 29.7].map((x, i) => box(x, [13, 10, 10, 13][i], 3.6, 15, C, 1.8)).join('') + line('M11 11l26 26', R, 3)],
    'by-a-thread': [SLATE, line('M8 17h32', R, 2) + line('M24 6v16', C, 1.2) + dot(24, 29, 8, Y) + face(24, 28, 1.2) + dot(24, 32.5, 1.5, K)],
    'beginners-luck': [FOREST, [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([x, y]) => dot(24 + x, 21 + y, 5, G)).join('') + line('M24 23q0 9 5 13', G, 2.5) + text('2', 25, 11, C)],
    'canada-day': [BRICK, box(8, 14, 32, 20, '#fff', 1) + box(8, 14, 8, 20, R) + box(32, 14, 8, 20, R) + path('M24 16l1.5 3 2-1-.6 4 2.6-2 .5 1.5 2 .3-1.5 2.7-4 3 .3 1.5-2.8-.4V33h-.8v-3.4l-2.8.4.3-1.5-4-3L15.2 22.8l2-.3.5-1.5 2.6 2-.6-4 2 1z', R)],
    'groundhog': [OCHRE, dot(17, 14, 3, W) + dot(31, 14, 3, W) + box(15, 12, 18, 24, W, 9) + face(24, 20, 1.3) + dot(24, 23, 1.5, K) + box(22, 24.5, 4, 3.5, C) + path('M8 40q3-9 16-9t16 9z', '#5b3d22')],
    'mardi-gras': [PLUM, `<circle cx="24" cy="24" r="10.5" fill="none" stroke="${OCHRE}" stroke-width="8"/>` + Array.from({ length: 9 }, (_, i) => dot(24 + Math.cos(i / 9 * 6.283) * 10.5, 24 + Math.sin(i / 9 * 6.283) * 10.5, 2.6, ['#a77be0', G, Y][i % 3])).join('')],
    'leap-day': [NAVY, box(12, 11, 24, 26, C, 2) + box(12, 11, 24, 7, R, 2) + text('29', 32, 13, K)],
    'thanksgiving': [ROSE, [[-14, R], [-7, Y], [0, G], [7, Y], [14, R]].map(([x, c]) => line(`M24 30L${24 + x} ${14 + Math.abs(x) * 0.4}`, c, 6)).join('') + dot(24, 30, 8, W) + face(24, 27.5, 1.1) + path('M24 29l-2.5 1.5 2.5 2z', Y)],
    'streak-3': [SLATE, [12, 24, 36].map(x => box(x - 5, 18, 10, 13, C, 1.5) + line(`M${x - 2.5} 25l2 2.5 3.5-5`, G, 1.8)).join('')],
    'streak-7': [TEAL, [0, 1, 2, 3, 4, 5, 6].map(i => dot(24 + (i - 3) * 4.9, 24 + (i % 2 ? -5 : 5), 3.8, [R, OCHRE, Y, G, B, P, C][i])).join('')],
    'streak-30': [BRICK, box(10, 10, 28, 28, C, 2) + Array.from({ length: 30 }, (_, i) => dot(13.5 + i % 6 * 4.2, 14.5 + Math.floor(i / 6) * 4.8, 1.5, R)).join('')],
    'jealous': [FOREST, state('Alaska', 28, 19, 13, C) + state('Rhode Island', 14, 34, 7, '#9ad14b') + face(13, 33, 0.8) + line('M11.5 37.5q1.5-1.5 3 0', K, 1)],
    'alabama-5': [SKY, state('Alabama', 24, 25, 15, Y) + face(24, 21, 1.3) + line('M21.5 27h5', K, 1.4)],
    'alabama-10': [OCHRE, state('Alabama', 24, 25, 15, Y) + face(24, 21, 1.3) + line('M21.5 28q2.5-3 5 0M19.5 17.5l3 1.8M28.5 17.5l-3 1.8', K, 1.4)],
    'alabama-20': [BRICK, state('Alabama', 24, 25, 15, '#ef8a3c') + face(24, 21, 1.3) + line('M21 28.5q3-4 6 0M19 16.5l4 2.6M29 16.5l-4 2.6', K, 1.7) + line('M11 17q-3-3 0-6M37 17q3-3 0-6', C, 2.2)],
    'alabama-50': [PLUM, state('Alabama', 24, 25, 15, R) + face(24, 21, 1.3) + box(20.5, 25.5, 7, 4, C, 1) + line('M22.8 25.5v4M25.2 25.5v4', K, 0.9) + line('M18.5 16l4.5 3M29.5 16L25 19', K, 2) + path('M9 20q-3-5 1-10 0 3 2 3 1-3 0-6 6 5 2 13zM39 20q3-5-1-10 0 3-2 3-1-3 0-6-6 5-2 13z', Y)],
    'idle-1': [SKY, counted('1m', dot(24, 17, 8, Y) + text('?', 21, 11, K))],
    'idle-3': [TEAL, counted('3m', path('M16 10h16v17H16z', W) + dot(28.5, 19, 1.3, Y) + path('M24 6l11 6H13z', R))],
    'idle-5': [OCHRE, counted('5m', path('M15 12h18l-3 15H18z', R) + line('M21 13l1 13M27 13l-1 13', C, 2) + [16, 21, 27, 32].map(x => dot(x, 10.5, 3.6, C)).join(''))],
    'idle-10': [NAVY, counted('10m', box(12, 8, 24, 18, K, 2) + burst(20, 16, 6, Y) + burst(29, 19, 5, P))],
    'idle-30': [SLATE, counted('30m', [[17, 20, 5], [24, 15, 6.5], [31, 20, 5]].map(([x, y, r]) => dot(x, y, r, '#b9b2a2')).join('') + star(33, 9, 2.5, C) + star(15, 10, 2, C))],
    'idle-60': [PLUM, counted('1h', box(11, 8, 26, 18, C, 2) + path('M20.5 12l9 5-9 5z', R))],
    'idle-180': [FOREST, counted('3h', path('M15 27V15q0-8 9-8t9 8v12z', '#b9b2a2') + text('RIP', 20, 8, K))],
    'idle-home': [BRICK, path('M8 24L24 10l16 14h-4v14H12V24z', C) + box(21, 27, 7, 11, W, 1) + dot(33, 31, 3, B) + path('M29.5 38q0-5 3.5-5t3.5 5z', B)],
    'idle-setup': [TEAL, [[13, R], [24, Y], [35, B]].map(([x, c]) => dot(x, 31, 4.5, c)).join('') + text('?', 22, 14, C, 13) + text('?', 22, 14, C) + text('?', 22, 14, C, 35)],
    'idle-collection': [OCHRE, box(9, 10, 18, 15, W, 1) + box(11, 12, 14, 11, C) + state('Texas', 18, 17.5, 4.5, R) + text('Z', 17, 9, C, 32) + text('Z', 24, 12, C, 37) + line('M10 37h28M14 31h20', C, 3)],
    'idle-menu': [ROSE, dot(24, 24, 14, C) + box(18.5, 17, 4, 14, K, 1) + box(25.5, 17, 4, 14, K, 1) + line('M10 12q5 3 5 8M10 12q-1 5 1 9M38 12q-5 3-5 8M38 12q1 5-1 9', '#cfc8b8', 1.2)],
    'earned-200': [SKY, counted('200', path('M24 5l9 12h-5l7 9H13l7-9h-5z', G) + dot(38, 11, 4, Y))],
    'earned-300': [BRICK, counted('300', path('M14 8h20v8q0 9-10 13-10-4-10-13z', Y) + star(24, 16, 6, C))],
    'earned-400': [OCHRE, counted('400', path('M19 27V16q0-8 4-9 3 0 3 4l-1 5h7q3 0 3 3l-2 8z', C))],
    'earned-500': [NAVY, counted('500', [14, 21, 28].map((x, i) => box(x, 20 - i * 5, 6, 8 + i * 5, Y, 1)).join(''))],
    'earned-700': [SKY, counted('700', [[17, 20, 5.5], [24, 16, 7], [31, 20, 5.5]].map(([x, y, r]) => dot(x, y, r, '#fff')).join('') + line('M18 8q6-3 12 0', Y, 2.5))],
    'earned-all': [NAVY, burst(24, 22, 15, Y) + dot(24, 22, 10.5, C) + star(24, 22, 9, OCHRE) + line('M17 40h14', C, 2)],
    'earned-600': [SLATE, counted('600', box(12, 13, 24, 14, W, 2) + line('M20 13V9h8v4', C, 2) + box(22, 18, 4, 4, Y, 1))],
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

  // Discoveries: the state's outline, on something from the theme for its six
  const COLORS = [NAVY, TEAL, BRICK, FOREST, PLUM, OCHRE, SKY, SLATE, ROSE];
  const THEME_ART = {
    passport: [BRICK, box(10, 10, 28, 28, C, 1) + `<rect x="10" y="10" width="28" height="28" fill="none" stroke="${BRICK}" stroke-width="3" stroke-dasharray="0 4" stroke-linecap="round"/>`, 11, NAVY],
    plate: [SLATE, box(7, 14, 34, 20, C, 3) + [[10, 17], [38, 17], [10, 31], [38, 31]].map(([x, y]) => dot(x, y, 1, K)).join(''), 9, R],
    ribbon: [OCHRE, path('M17 28l-4 13 6-2 5 3 5-3 6 2-4-13z', NAVY) + dot(24, 21, 14, B) + dot(24, 21, 11, C), 8.5, NAVY, 21],
    patch: [TEAL, path('M9 11q15-6 30 0v12q0 10-15 17Q9 33 9 23z', FOREST) + `<path d="M11.5 13q12.5-4.5 25 0v10q0 8-12.5 14Q11.5 31 11.5 23z" fill="none" stroke="${Y}" stroke-width="1.3" stroke-dasharray="2.5 2"/>`, 9.5, C, 22],
    patchLight: [TEAL, path('M9 11q15-6 30 0v12q0 10-15 17Q9 33 9 23z', FOREST) + path('M12 13.5q12-4.5 24 0v9.5q0 8-12 13.5Q12 31 12 23z', '#fdf6e0'), 0, C, 22.5],
    postcard: [FOREST, turn(-6, box(8, 13, 32, 22, C, 1) + box(33, 15, 5, 6, R)), 9, W],
    flags: [NAVY, dot(24, 24, 15, C) + `<path d="M12 17q5-8 13-7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`, 10.5, R]
  };
  // --- Emblems for each theme's own: about 20 units across, around (0, 0) ---
  const GREY = '#8a93a0', VIOLET = '#7a56b0', ORANGE = '#ef8a3c';
  const bird = (c, wing = 'rgba(0,0,0,0.25)') => path('M-10 5l5-4q0-7 7-7 1-4 5-4 4 0 4 4l3 1.5-3 1q0 8-8 8-6 0-7-2z', c) + path('M-3 0q5-3 8 1-3 4-8-1z', wing) + dot(7, -6.5, 0.9, K);
  const bloom = (c, center = Y, n = 6) => Array.from({ length: n }, (_, i) => dot(Math.cos(i / n * Math.PI * 2 - 1.57) * 4.8, Math.sin(i / n * Math.PI * 2 - 1.57) * 4.8, 3.7, c)).join('') + dot(0, 0, 2.8, center);
  const leaf = (x, y, deg) => at(x, y, 1, turn(deg, path('M0 0q4-5 9 0-5 5-9 0z', G), 0, 0));
  const label = (s, size, fill = K, y = 0) => text(s, y + size * 0.36, size, fill, 0);
  const peaks = (c = SLATE) => path('M-11 8l7-13 4 6 4-8 8 15z', c) + path('M-4-5l-2.5 4.6 2.5-1 2.3 1.5zM4-7l-2.5 5 2.5-1 2.5 2z', '#fff');
  const waves = y => line(`M-10 ${y}q2.5-2.5 5 0t5 0 5 0 5 0`, B, 2);
  const lighthouse = path('M-3.5-5h7l2 14h-11z', '#fff') + path('M-4.1-1h8.2l.6 4h-9.4z', R) + box(-3, -9, 6, 4, Y) + path('M-4-9l4-3 4 3z', K) + box(-8, 8, 16, 2.5, GREY, 1);
  const sunrise = line('M-10 6h20', K, 2) + path('M-6 5a6 6 0 0 1 12 0z', Y) + line('M0-9v4M-8-5l3 3M8-5l-3 3', ORANGE, 2);
  const bear = (c = W) => dot(-6, -6, 3.2, c) + dot(6, -6, 3.2, c) + dot(0, 1, 8.5, c) + `<ellipse cx="0" cy="4" rx="4" ry="3" fill="${C}"/>` + dot(0, 2.8, 1.4, K) + dot(-3.5, -1.5, 1.1, K) + dot(3.5, -1.5, 1.1, K);
  const road = (n, c = NAVY) => path('M-8-9q8 3 16 0 3 4 1 9-1 7-9 10-8-3-9-10-2-5 1-9z', c) + path('M-8.2-8.5q8.2 3 16.4 0l1.3 4h-19z', R) + text(n, 6, 9, '#fff', 0);
  const starAt = (x, y, r, c = Y) => star(x, y, r, c);
  const envelope = box(-10, -7, 20, 14, '#fff', 1) + `<rect x="-10" y="-7" width="20" height="14" rx="1" fill="none" stroke="${K}" stroke-width="1.2"/>` + line('M-9-6L0 1l9-7', K, 1.2);
  const EMBLEMS = {
    passport: {
      'mockingbirds': at(-2, 3, 0.8, bird(GREY)) + at(5, -6, 0.45, bird(SLATE)) + at(-7, -6, 0.45, bird(SLATE)),
      'meadowlarks': sunrise + at(0, -1, 0.65, bird(OCHRE)),
      'robins': bird(W) + path('M-2 3q4-6 10-6 1 7-5 7z', R),
      'chickadees': bird(GREY) + path('M3-7q1-4 5-4 3 0 3.5 3z', K) + dot(8.5, -5.5, 1, '#fff'),
      'bluebirds': bird(B) + heart(-5, -7, 0.6),
      'violets': [[-5, -4], [5, -4], [0, 5]].map(([x, y]) => at(x, y, 0.6, bloom(VIOLET, Y, 5))).join(''),
      'roses': line('M0 0v10', G, 2) + leaf(0, 7, -30) + dot(0, -3, 7, R) + line('M0-3q2-2 3 0t-3 3-5-3 5-5', '#ffb3a8', 1.3),
      'magnolias': leaf(4, 4, 30) + turn(180, leaf(4, -4, -30), 0, 0) + bloom('#fbd9e4', OCHRE, 7) + `<circle r="8.7" fill="none" stroke="${P}" stroke-width="1"/>`,
      'dogwoods': [0, 90, 180, 270].map(a => turn(a, path('M0 0q-6-4-4-9 2 2 4 .5 2 1.5 4-.5 2 5-4 9z', P), 0, 0)).join('') + dot(0, 0, 2, G),
      'poultry': path('M-10-2q3 2 6 1 1-7 6-8l1-1 1 1.5 2-.5-.3 2 2.3 1-2 1.5q1 7-5 9-9 1-11-6.5z', R) + `<ellipse cx="6" cy="6" rx="3.5" ry="4.3" fill="#fff" stroke="${W}"/>` + line('M-2 5v5', OCHRE, 1.5),
      'roadrunner': at(2, -3, 0.85, bird(W)) + line('M1 2l-3 4 2 4M5 2l4 2 1 5', OCHRE, 1.6) + line('M-11-6h5M-12-2h4M-11 6h5', GREY, 1.5),
      'apples': path('M0-4q4-4 8-1 3 5-1 11-3 5-7 3-4 2-7-3-4-6-1-11 4-3 8 1z', R) + line('M0-4q0-4 2-6', W, 1.8) + leaf(2, -8, 0),
      'goldfinches': bird(Y, K) + path('M4-8q2-3 5-2l1 2z', K),
      'loon': at(0, -2, 1, bird(K, '#fff')) + dot(-1, -4, 0.7, '#fff') + dot(2, -3, 0.7, '#fff') + waves(8),
      'declare': box(-9, -5, 18, 13, W, 2) + line('M-3-5v-3h6v3', K, 1.8) + line('M-5-5v13M5-5v13', Y, 1.5),
      'visa': path('M-6-9H6q0 6-5 9 5 3 5 9H-6q0-6 5-9-5-3-5-9z', B) + path('M-4 8q1-4 4-5 3 1 4 5z', Y) + line('M-7-9.5H7M-7 9.5H7', W, 2),
      'passport-500': label('500', 11, R) + line('M-10-7h20M-10 7h20', R, 1.5)
    },
    plate: {
      'potato-plate': turn(-15, `<ellipse rx="9" ry="6" fill="${W}"/>` + dot(-4, -1, 0.9, K) + dot(2, 2, 0.9, K) + dot(4, -2, 0.9, K), 0, 0),
      'motorcade': path('M-12 3l1-4 5-1 3-4h9l3 4 3 1v4z', K) + dot(-7, 4, 2.2, GREY) + dot(7, 4, 2.2, GREY) + line('M10-2v-6', K, 1) + box(5, -8, 5, 3, R),
      'star-plates': starAt(-8, 1, 4.5, R) + starAt(0, -1, 5.5, NAVY) + starAt(8, 1, 4.5, R),
      'i-95': at(0, 0, 0.85, road('95')),
      'i-90': at(0, 0, 0.85, road('90', G)),
      'turnpikes': [-7, 0, 7].map((x, i) => dot(x, i % 2 * -3 + 1, 4.5, Y) + text('¢', i % 2 * -3 + 3.5, 7, W, x)).join(''),
      'lead-foot': path('M-9 5a9 9 0 0 1 18 0z', K) + line('M0 4l5-6', R, 2) + dot(-6, 2, 0.8, C) + dot(-4, -1, 0.8, C) + dot(0, -2.5, 0.8, C),
      'snowbirds': dot(7, -4, 4, Y) + at(-3, 1, 0.8, bird(B, '#fff')),
      'mountain-plates': at(0, 0, 0.9, peaks()),
      'class-1889': label('1889', 11.5, NAVY),
      'class-1787': label('1787', 11.5, G),
      'class-1912': label('1912', 11.5, OCHRE),
      'fruit-stand': dot(-5, 1, 5.5, ORANGE) + dot(5.5, 1, 5.5, '#f5a285') + line('M5.5-4q-2 5 0 10', R, 1) + leaf(-5, -5, -20) + leaf(5, -5, -20),
      'fender': at(-7, 2, 0.7, path('M-8 3l1-4 4-1 2-4h6l2 9z', R) + dot(-3, 4, 2, K)) + at(7, 2, 0.7, path('M8 3l-1-4-4-1-2-4h-6l-2 9z', B) + dot(3, 4, 2, K)) + starAt(0, -3, 5),
      'dmv': box(-8, -8, 16, 16, '#fff', 1.5) + `<rect x="-8" y="-8" width="16" height="16" rx="1.5" fill="none" stroke="${R}" stroke-width="1.5"/>` + label('99', 10, R),
      'revoked': label('ABC', 9, K) + `<circle r="8.5" fill="none" stroke="${R}" stroke-width="2"/>` + line('M-6-6L6 6', R, 2),
      'plate-500': [-7.5, 0, 7.5].map((x, i) => box(x - 3.3, -5, 6.6, 10, K, 1) + text('500'[i], 3, 8.5, C, x)).join('')
    },
    ribbon: {
      'plows': line('M-9-4q6 0 9 5l8 1', W, 2.3) + path('M-3 1q4 8 10 6-5-2-4-7z', SLATE) + line('M-10 9h20', G, 1.6),
      'eagles': path('M0-3q-3-5-11-5 1 8 9 9l-2 6h8l-2-6q8-1 9-9-8 0-11 5z', K) + dot(0, -5, 2.2, '#fff') + path('M0-5l3 1-3 1z', Y),
      'elks': `<ellipse cy="5" rx="3.5" ry="5" fill="${W}"/>` + line('M-2 0q-6-2-6-8M-7-4h-4M2 0q6-2 6-8M7-4h4', W, 1.8) + face(0, 4, 0.8),
      'star-ribbons': starAt(0, -5, 5) + starAt(-6, 4, 5, R) + starAt(6, 4, 5, NAVY),
      'wheat': line('M0 10V-6', OCHRE, 1.5) + [-6, -2, 2].map(y => path(`M0 ${y + 3}q-6 0-6-5 5 0 6 5q0-5 6-5 0 5-6 5z`, OCHRE)).join('') + dot(0, -8, 2, OCHRE),
      'miners': turn(45, line('M0-7V9', W, 2) + line('M-7-5q7-5 14 0', SLATE, 2.5), 0, 0) + turn(-45, line('M0-6V4', W, 2) + path('M-3 3h6v3q-3 5-6 0z', SLATE), 0, 0),
      'palms': line('M0-3q2 6 0 12', W, 2.3) + line('M0-3q-6-5-9 1M0-3q6-5 9 1M0-3q-3-7-7-6M0-3q3-7 7-6', G, 2.2),
      'ships': dot(0, -7, 2.2, NAVY) + line('M0-5V8M-5-2H5M-8 2q1 7 8 7t8-7', NAVY, 2),
      'beehive': path('M-8 7q0-14 8-15 8 1 8 15z', Y) + line('M-6-2H6M-7.5 2.5h15', OCHRE, 1.5) + dot(0, 5, 2, K),
      'petting-zoo': at(0, 0, 0.9, bear()),
      'swords': [45, -45].map(a => turn(a, line('M0-9V5', SLATE, 2.2) + line('M-3.5 5h7', OCHRE, 2) + line('M0 6v3', W, 2), 0, 0)).join(''),
      'suns': at(0, 1, 0.9, sunrise),
      'champion': path('M-5-8H5v6q0 6-5 6t-5-6z', Y) + line('M-5-6h-3q0 5 4 5M5-6h3q0 5-4 5', Y, 1.6) + box(-1, 4, 2, 3, Y) + box(-4, 6.5, 8, 2.5, W),
      'runner-up': label('2nd', 10, NAVY),
      'disqualified': line('M-6-6L6 6M6-6L-6 6', R, 3.5),
      'show-off': path('M0-9q7 6 6 11-1 6-6 6t-6-6q0-3 2-5 1 2 2 2 2-3 2-8z', R) + path('M0-1q4 4 3 6-1 2-3 2t-3-2q0-3 3-6z', Y),
      'ribbon-500': label('500', 9.5, R)
    },
    patch: {
      'patch-lights': at(0, 0, 0.9, lighthouse),
      'waterfalls': box(-9, -8, 18, 7, G, 1) + box(-4, -8, 8, 14, B) + line('M-1.5-6V4M1.5-4V5', '#fff', 1) + waves(7),
      'canoes': path('M-11-2q11 5 22 0-2 7-11 7T-11-2z', R) + line('M3-9L-3 4', W, 1.8) + waves(8),
      'desert': line('M0 9V-7M-5-3v4h5M5-5v4H0', G, 3) + line('M-9 9.5H9', OCHRE, 1.8),
      'peaks': at(0, 0, 1, peaks(NAVY)),
      'swamps': path('M-11 0q6-4 11-2l10 1v3l-8 3h-12z', G) + dot(-3, -3, 2, G) + dot(-3, -3.3, 0.9, K) + line('M1 2l1.5 1.5L4 2l1.5 1.5L7 2', '#fff', 1) + waves(8),
      'caves': path('M-10 9V0q0-9 10-9t10 9v9z', SLATE) + path('M-6 9V2q0-6 6-6t6 6v7z', K) + path('M0-1q-2-2-5 0l2 1 1 2 2-1 2 1 1-2 2-1q-3-2-5 0z', GREY),
      'whale': path('M-10 1q0 7 9 7 8 0 9-7l3-4q-4 0-5 2-7-3-10-3-6 0-6 5z', B) + line('M-4-4q0-4-3-5M-4-4q0-4 3-5', B, 1.6) + dot(-6, 1, 0.9, K),
      'wildlife': at(0, 0, 0.8, bear(OCHRE)) + `<circle r="9.5" fill="none" stroke="${R}" stroke-width="1.8"/>` + line('M-6.7-6.7L6.7 6.7', R, 1.8),
      'dunes': dot(5, -5, 3.5, ORANGE) + path('M-11 8Q-4-5 1 2q4-4 10 6z', Y) + path('M-4-1q-2 5 4 9h-11z', OCHRE),
      'arches': path('M-10 9q0-17 10-17T10 9H5Q5-3 0-3T-5 9z', BRICK),
      'park-pass': box(-10, -6, 20, 12, G, 1.5) + path('M-5-4l3.5 7h-7z', C) + label('PASS', 5, C).replace('x="0"', 'x="4"'),
      'smokies': path('M-11 8l6-9 4 4 5-7 7 12z', G) + [[-5, -5, 3], [-1, -6.5, 3.5], [4, -5.5, 3]].map(([x, y, r]) => dot(x, y, r, GREY)).join(''),
      'bigfoot': path('M-3 9q-4-1-3-7 1-6 5-6t4 6q0 7-6 7z', W) + [[-5, -6.5, 1.2], [-2.5, -7.5, 1.3], [0, -7.5, 1.4], [2.8, -6.5, 1.9]].map(([x, y, r]) => dot(x, y, r, W)).join(''),
      'campfire': line('M-7 8L7 4M7 8L-7 4', W, 2.5) + path('M0-9q6 6 5 9-1 4-5 4t-5-4q0-3 2-5 1 2 1 2 2-2 2-6z', ORANGE),
      'bear-tent': path('M-11 9L0-9 11 9z', OCHRE) + at(0, 4, 0.55, bear(K)),
      'patch-500': label('500', 10, G, -2) + line('M-8 6h16', OCHRE, 1.8)
    },
    postcard: {
      'card-lights': at(-4, 0, 0.8, lighthouse) + path('M-1-7l11-4v9z', Y),
      'bridges': line('M-11 5h22M-5 8V-7M5 8V-7', BRICK, 2) + line('M-11 0Q-7 0-5-7 0 8 5-7 7 0 11 0', BRICK, 1.3),
      'chapels': path('M-7 9V0l7-5 7 5v9z', '#fff') + `<path d="M-7 9V0l7-5 7 5v9z" fill="none" stroke="${SLATE}" stroke-width="1.3"/>` + line('M0-5v-6M-2-9h4', SLATE, 1.5) + path('M-2 9V5q2-3 4 0v4z', BRICK),
      'roadside': line('M0 10V-9', W, 2.2) + path('M-9-8H6l3 2.5L6-3H-9z', R) + path('M9 0H-6l-3 2.5L-6 5H9z', TEAL),
      'derby': `<path d="M-5 8q-6-16 5-16t5 16" fill="none" stroke="${SLATE}" stroke-width="3.5"/>` + [[-5.5, 3], [-5, -3], [5.5, 3], [5, -3]].map(([x, y]) => dot(x, y, 0.8, C)).join(''),
      'space-race': turn(25, path('M0-11q5 5 4 13h-8q-1-8 4-13z', '#fff') + `<path d="M0-11q5 5 4 13h-8q-1-8 4-13z" fill="none" stroke="${K}"/>` + dot(0, -3, 1.7, B) + path('M-4 1l-3 5 3-1zM4 1l3 5-3-1z', R) + path('M-2 3h4L0 10z', ORANGE), 0, 0),
      'water-feature': [[-6, 2, 0.7], [0, -3, 1], [6, 2, 0.7]].map(([x, y, k]) => at(x, y, k, path('M0-7Q6 1 4.5 5T0 9-4.5 5 0-7z', B))).join(''),
      'all-aboard': box(-9, -3, 12, 7, K, 1) + box(2, -8, 7, 12, R, 1) + box(4, -6, 3.5, 4, C) + box(-7, -8, 3, 5, K) + [-6, 0, 6].map(x => dot(x, 6, 2.5, SLATE)).join(''),
      'gothic': line('M0 10V-1M-5-9v4q0 4 5 4t5-4v-4M0-9v8', SLATE, 2),
      'alamo': path('M-11 8V-3h6q1-5 5-6 4 1 5 6h6V8z', '#d9b77c') + path('M-2 8V3q2-3 4 0v5z', K) + box(-8, 1, 2.5, 3.5, K) + box(5.5, 1, 2.5, 3.5, K),
      'field-trip': path('M-2-8h4v2q5 2 5 9l2 3H-9l2-3q0-7 5-9z', OCHRE) + dot(0, 8, 1.8, W) + line('M2-3l-1.5 3 2 2-1 3', K, 1),
      'up-and-away': path('M0-10q8 0 8 7 0 5-6 9h-4q-6-4-6-9 0-7 8-7z', R) + path('M0-10q3 2 3 7t-2 9h-2q-2-4-2-9t3-7z', Y) + box(-2, 7.5, 4, 3, W),
      'columns': path('M-10-5L0-10l10 5z', GREY) + [-7, -2.3, 2.3, 7].map(x => box(x - 1.2, -4, 2.4, 10, GREY)).join('') + box(-10, 6.5, 20, 2.5, GREY),
      'elevator': box(-6, -5, 5, 14, K) + box(-1, -8, 4, 17, SLATE) + line('M1-8v-3', K, 1) + line('M8 5V-5m-2.5 2.5L8-5l2.5 2.5', R, 1.6),
      'express-mail': at(1, 0, 0.8, envelope) + line('M-12-4h4M-12 0h3M-12 4h4', R, 1.6),
      'junk-mail': at(0, -4, 0.6, envelope) + at(0, 5, 0.45, path('M-10-6H10L8 14H-8z', SLATE)),
      'postcard-500': label('500', 11, NAVY) + line('M-9 7q2-2 4.5 0T0 7t4.5 0T9 7', NAVY, 1.2)
    },
    flags: {
      'bear-flag': at(0, 2, 0.9, bear()) + starAt(-9, -9, 3.5, R),
      'union-jack': box(-11, -7.5, 22, 15, NAVY) + line('M-10-6.5L10 6.5M10-6.5L-10 6.5', '#fff', 2.5) + line('M0-7.5v15M-11 0h22', '#fff', 5) + line('M0-7.5v15M-11 0h22', R, 2.6),
      'bird-flags': path('M-9 9q-1-9 5-10-3-9 4-9 4 0 5 3l6 5-6-1q2 9-4 12z', '#b9cbd8') + dot(1, -7, 0.9, K) + path('M4-6l7 5-6-1z', ORANGE),
      'star-map': [[-10, -5], [-5, -7], [-1, -4], [2, 0], [2, 6], [9, 7], [10, 1]].map(([x, y], i, a) => (i ? line(`M${a[i - 1].join(' ')}L${x} ${y}`, GREY, 0.8) : '')).join('') + [[-10, -5], [-5, -7], [-1, -4], [2, 0], [2, 6], [9, 7], [10, 1]].map(([x, y]) => starAt(x, y, 2.8, OCHRE)).join(''),
      'saltires': box(-10, -7, 20, 14, '#fff') + `<rect x="-10" y="-7" width="20" height="14" fill="none" stroke="${GREY}"/>` + line('M-8-5.5L8 5.5M8-5.5L-8 5.5', R, 3),
      'checkered': [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => box(-10 + c * 5, -10 + r * 5, 5, 5, (r + c) % 2 ? Y : K)).join('')).join(''),
      'pennant': path('M-9-9L10-5 5 0l5 5L-9 9z', '#fff') + line('M-9-6L8-3M-9 6L8 3', R, 2) + path('M-9-9L0 0l-9 9z', NAVY) + dot(-5.5, 0, 2, '#fff') + line('M-10-11v22', W, 1.8),
      'flags-500': dot(0, -1, 9, B) + line('M-6-5q3-4 7-3', '#fff', 2) + label('500', 7.5, '#fff', 0)
    }
  };
  const EMBLEM_SIZE = { passport: 0.95, plate: 0.95, ribbon: 0.85, patch: 0.95, postcard: 0.85, flags: 1.15 };
  Object.entries(EMBLEMS).forEach(([look, list]) => Object.entries(list).forEach(([id, art]) => {
    const [color, backing, , , y = 24] = THEME_ART[look === 'patch' ? 'patchLight' : look];
    ICONS[id] = [color, backing + at(24, y, EMBLEM_SIZE[look], art)];
  }));

  // A cake with the state on it, or a province's initials
  function birthdayIcon(name) {
    const { us, canada } = Game.config.COUNTRIES;
    const isState = us.names.includes(name);
    const i = (isState ? us : canada).names.indexOf(name);
    const icing = [P, B, Y, G, R][i % 5];
    const candle = x => box(x - 1, 10, 2, 6, C) + path(`M${x} 5q2.5 3 0 5-2.5-2 0-5z`, Y);
    return [COLORS[i % COLORS.length], [17, 24, 31].map(candle).join('') + box(11, 16, 26, 22, C, 3)
      + path('M11 21v-2q0-3 3-3h20q3 0 3 3v2q-2 3-4.3 0-2.2 3-4.4 0-2.1 3-4.3 0-2.2 3-4.3 0-2.2 3-4.4 0-2.3 3-4.3 0z', icing) + (isState ? state(name, 24, 30, 6.5, K) : text(Game.config.ABBRS[name], 34, 10, R))];
  }

  function findIcon(id) {
    const [kind, name, look] = id.split(':');
    if (kind === 'birthday') return birthdayIcon(name);
    if (!look) return [COLORS[Game.config.COUNTRIES.us.names.indexOf(name) % COLORS.length], state(name, 24, 24, 15, C)];
    const [color, art, size, fill, y = 24] = THEME_ART[look];
    return [color, art + state(name, 24, y, size, fill)];
  }

  function html(id) {
    const [color, art] = ICONS[id] || findIcon(id);
    return `<svg class="badge" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23.5" fill="${color}"/><circle cx="24" cy="24" r="21.8" fill="none" stroke="#fff6e0" stroke-opacity="0.45" stroke-width="1"/>${art}</svg>`;
  }

  return { html };
})();
