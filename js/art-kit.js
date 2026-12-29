// Safari before 16 (older iPads) can't draw rounded rectangles by itself
if (!CanvasRenderingContext2D.prototype.roundRect) {
  CanvasRenderingContext2D.prototype.roundRect = function(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    this.moveTo(x + r, y);
    this.arcTo(x + w, y, x + w, y + h, r);
    this.arcTo(x + w, y + h, x, y + h, r);
    this.arcTo(x, y + h, x, y, r);
    this.arcTo(x, y, x + w, y, r);
    this.closePath();
  };
}

// --- Small drawing helpers shared by the looks' art files ---
Game.artKit = (function() {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lum = h => { const [r, g, b] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };

  // WCAG contrast ratio between two hex colors
  function relLum(h) {
    const [r, g, b] = rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  const contrast = (a, b) => { const x = relLum(a), y = relLum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };


  // Sets g.font to the largest size (up to `size`) at which text fits maxW.
  // font is [family, weight, style?]. Returns the size used.
  function fitText(g, text, maxW, size, [family, weight = 400, style = 'normal']) {
    const set = s => { g.font = `${style} ${weight} ${s}px ${family}`; };
    set(size);
    const width = g.measureText(text).width;
    if (width > maxW) { size *= maxW / width; set(size); }
    return size;
  }

  // Points as [x, y] pairs
  function tracePoly(g, pts) { pts.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); }
  function star(g, x, y, R, col, n = 5, inner = 0.42) {
    g.beginPath();
    for (let j = 0; j < n * 2; j++) { const a = -Math.PI / 2 + j * Math.PI / n, r = j % 2 ? R * inner : R; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
    g.closePath(); g.fillStyle = col; g.fill();
  }

  // A place's real outline (state-shapes.js), centered, fitting a w x h box
  function outline(g, name, x, y, w, h) {
    const pts = Game.stateShapes[name];
    if (!pts) return false;
    const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const k = Math.min(w / (x1 - x0), h / (y1 - y0));
    g.beginPath();
    tracePoly(g, pts.map(p => [x + (p.x - (x0 + x1) / 2) * k, y + (p.y - (y0 + y1) / 2) * k]));
    return true;
  }

  // Provinces and Mexican states have flags instead of their own art.
  // fit: 'contain' or 'cover' the box centered on (x, y).
  function flag(g, img, x, y, w, h, fit = 'contain') {
    if (!img || !img.complete || !img.naturalWidth) return null;
    const a = img.naturalWidth / img.naturalHeight;
    const fw = (fit === 'contain') === (a > w / h) ? w : h * a;
    g.drawImage(img, x - fw / 2, y - fw / a / 2, fw, fw / a);
    return { w: fw, h: fw / a };
  }
  const PLACE_COLORS = ['#27567f', '#973224', '#135d63', '#644296', '#a9501f', '#2a2a80', '#a51d4a', '#315e23', '#863284', '#5b4a2f'];
  const colorOf = place => place.info ? place.info.ribbon : PLACE_COLORS[place.index % PLACE_COLORS.length];

  return { rgb, lum, mix, contrast, fitText, tracePoly, star, outline, flag, colorOf };
})();
