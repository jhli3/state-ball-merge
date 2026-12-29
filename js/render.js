// --- Board drawing: aim preview, pieces, and the Flag marbles art ---
Game.render = (function() {
  const { canvas, pixelRatio } = Game.physics;
  const ctx = canvas.getContext('2d');

  // Traces the current marble shape as a path centered on the origin, ready
  // for clip/fill/stroke — a circle in "sphere" mode, a flat-bottomed
  // hexagon in "hexagon" mode, or (in "state" mode) the actual outline of
  // the given state name. Every place that used to draw a bare circle goes
  // through this so the pieces, the aim ghost and the mega-merge ring all
  // switch shape together. `name` is only read in "state" mode — every
  // other shape ignores it, so callers that never use state mode can omit it.
  //
  // Vertex angles start at 0° (not -90°) so the resting/unrotated shape has
  // a flat EDGE at the bottom (angles 0,60,...,300 straddle 90°/270° rather
  // than landing on them) instead of a single point — a hexagon shouldn't be
  // able to balance on its corner. physics.js's hexagon vertices use this
  // exact same formula so the collision shape always matches what's drawn.
  function tracePath(ctx, radius, name) {
    ctx.beginPath();
    if (Game.looks.bodyShape() === 'hexagon') {
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
    } else if (Game.looks.bodyShape() === 'star') {
      // Same vertex list physics.js builds the collision body from — see
      // Game.physics.starVertices for why this is shared rather than
      // re-derived here the way the hexagon's simpler angle formula is.
      const points = Game.physics.starVertices(radius);
      points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
    } else if (Game.looks.bodyShape() === 'state') {
      // Same per-state point list physics.js builds the collision body from
      // (see Game.physics.stateVertices) — falls back to a circle if a name
      // is somehow missing from state-shapes.js.
      const points = Game.physics.stateVertices(name, radius);
      if (points) {
        points.forEach((p, i) => {
          if (i === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
        });
        ctx.closePath();
      } else {
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
      }
    } else {
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
    }
  }

  // Glass Sphere Highlight Effect — shared by the aim ghost and dropped
  // marbles so a held marble looks the same as one already on the board,
  // instead of reading as flat until the moment it's dropped. Hexagon and
  // state modes get a flat treatment instead (just an edge line, no
  // gradient): hexagon because the whole point of that shape is to read as
  // flat, not glossy, and state because it's a solid-color political-map
  // silhouette rather than a rendered object with a lit surface.
  function drawGlassHighlight(ctx, radius, name) {
    if (Game.looks.bodyShape() === 'hexagon' || Game.looks.bodyShape() === 'state') {
      tracePath(ctx, radius, name);
      ctx.strokeStyle = 'rgba(31, 58, 77, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();
      return;
    }

    const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.3, radius * 0.1, 0, 0, radius);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.0)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');

    tracePath(ctx, radius);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Tight bounding box of the current marble shape at a given radius. The
  // hexagon and (especially) the star occupy noticeably less of their own
  // radius*2 circumscribing square than a circle does — a hexagon's flat
  // top/bottom sit at ~87% of that square's height, and the star's points
  // reach it in only 5 narrow directions — so cover-fitting the flag image
  // against the full square (as if every shape were a circle) left most of
  // the flag clipped away outside the visible hexagon/star outline. Sizing
  // against the shape's actual footprint instead shows much more of it.
  function shapeBounds(radius) {
    if (Game.looks.bodyShape() === 'hexagon') {
      // Vertices at 0°,60°,...,300° (see tracePath): spans the full 2*radius
      // width at 0°/180°, but only radius*sqrt(3) of height at the rest.
      return { width: radius * 2, height: radius * Math.sqrt(3) };
    }
    if (Game.looks.bodyShape() === 'star') {
      const points = Game.physics.starVertices(radius);
      const xs = points.map(p => p.x);
      const ys = points.map(p => p.y);
      return { width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
    }
    return { width: radius * 2, height: radius * 2 };
  }

  function drawMarbleImage(ctx, tier, radius) {
    // State mode skips flag art entirely — just the state's own silhouette
    // filled with its tier color, like a piece on a solid-color map.
    if (Game.looks.bodyShape() === 'state') {
      tracePath(ctx, radius, tier.name);
      ctx.fillStyle = tier.color;
      ctx.fill();
      return;
    }

    if (tier.imgObj.complete && tier.imgObj.naturalWidth !== 0) {
      tracePath(ctx, radius, tier.name);
      ctx.clip();

      const { width: boxW, height: boxH } = shapeBounds(radius);
      const aspect = tier.imgObj.naturalWidth / tier.imgObj.naturalHeight;
      const boxAspect = boxW / boxH;
      const isPointy = Game.looks.bodyShape() === 'hexagon' || Game.looks.bodyShape() === 'star';
      let drawW, drawH;

      if (isPointy) {
        // Hexagon corners and (especially) the star's concave notches cut
        // deep into the shape's own bounding box, so even cover-fitting
        // against that box still clips whatever art sits near those edges —
        // including centered seals that fall in the star's narrow notches.
        // Contain-fit the whole image so nothing gets cropped, then instead
        // of a single flat backdrop color, stretch a 1px strip of the
        // image's own top/bottom (or left/right) edge to fill the leftover
        // gap. For a plain-field flag that strip is one solid color anyway,
        // so it looks identical to a flat fill; for color-blocked flags like
        // Texas it carries the actual canton/stripe boundary out to the
        // shape's points, so the block pattern keeps going instead of
        // getting capped by an unrelated solid color.
        ctx.fillStyle = tier.edgeColor;
        ctx.fill();

        const natW = tier.imgObj.naturalWidth;
        const natH = tier.imgObj.naturalHeight;

        if (aspect > boxAspect) {
          drawW = boxW;
          drawH = boxW / aspect;
          const gap = (boxH - drawH) / 2;
          if (gap > 0.5) {
            ctx.drawImage(tier.imgObj, 0, 0, natW, 1, -boxW / 2, -boxH / 2, boxW, gap);
            ctx.drawImage(tier.imgObj, 0, natH - 1, natW, 1, -boxW / 2, drawH / 2, boxW, gap);
          }
        } else {
          drawH = boxH;
          drawW = boxH * aspect;
          const gap = (boxW - drawW) / 2;
          if (gap > 0.5) {
            ctx.drawImage(tier.imgObj, 0, 0, 1, natH, -boxW / 2, -boxH / 2, gap, boxH);
            ctx.drawImage(tier.imgObj, natW - 1, 0, 1, natH, drawW / 2, -boxH / 2, gap, boxH);
          }
        }
      } else {
        // Circle: cover-fill the shape's own bounding box.
        if (aspect > boxAspect) {
          drawH = boxH;
          drawW = boxH * aspect;
        } else {
          drawW = boxW;
          drawH = boxW / aspect;
        }
      }

      ctx.drawImage(tier.imgObj, -drawW / 2, -drawH / 2, drawW, drawH);
    } else {
      // Fallback solid fill if image hasn't finished loading
      tracePath(ctx, radius, tier.name);
      ctx.fillStyle = tier.color;
      ctx.fill();
    }
  }

  // The Flag marbles look's piece art, centered on (0, 0). See looks.js.
  function drawFlagPiece(g, place, radius) {
    const tier = { name: place.name, color: place.color, edgeColor: place.edgeColor, imgObj: place.flag };
    g.save();
    drawMarbleImage(g, tier, radius);
    g.restore();
    drawGlassHighlight(g, radius, tier.name);
  }

  function drawSprite(name, radius, x, y, angle) {
    const s = Game.looks.sprite(name, radius);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const { shadow } = Game.looks.current();
    if (shadow) {
      // Shadow offsets ignore the canvas transform, so they're in device px
      ctx.shadowColor = `rgba(10, 15, 25, ${shadow[0]})`;
      ctx.shadowBlur = shadow[1] * pixelRatio;
      ctx.shadowOffsetY = shadow[1] * 0.5 * pixelRatio;
      ctx.shadowOffsetX = pixelRatio;
    }
    ctx.drawImage(s, -s.centerX, -s.centerY, s.boxWidth, s.boxHeight);
    ctx.restore();
  }

  function dashedLine(x1, y1, x2, y2, color) {
    ctx.save();
    ctx.setLineDash([9, 9]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawFillMeter(look) {
    const { WIDTH } = Game.physics;
    const level = Math.min(1, Game.core.fillLevel());
    ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
    ctx.fillRect(18, 15, WIDTH - 36, 12);
    ctx.fillStyle = level > 0.8 ? '#c8102e' : look.meter;
    ctx.fillRect(18, 15, (WIDTH - 36) * level, 12);
  }

  function drawAimPreview(look, isFloating) {
    const tier = Game.state.TIERS[Game.state.currentTier];
    const radius = Game.physics.marbleRadius(tier);
    const x = Game.physics.clampAimX(Game.state.aimX, radius);
    const y = isFloating ? Game.physics.clampAimY(Game.state.aimY, radius) : Game.physics.dropY(radius);
    if (!isFloating) dashedLine(x, y, x, Game.physics.HEIGHT, look.guide);
    ctx.globalAlpha = isFloating ? 0.55 : 0.9;
    drawSprite(tier.name, radius, x, y, 0);
    ctx.globalAlpha = 1;
  }

  function draw() {
    const { round, isGameOver } = Game.state;
    const { WIDTH, HEIGHT } = Game.physics;
    const look = Game.looks.current();
    const isFloating = Game.physics.isFloatingMode(round.mode);

    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    const usesLine = Game.setup.modeOf(round.mode).line;
    if (round.ending === 'lose' && usesLine) dashedLine(0, Game.core.LINE_Y, WIDTH, Game.core.LINE_Y, look.line);

    Matter.Composite.allBodies(Game.physics.engine.world).forEach(b => {
      if (b.gameTier === undefined) return;
      const tier = Game.state.TIERS[b.gameTier];
      const megaScale = b.megaScale || 1;
      const radius = Game.physics.marbleRadius(tier, megaScale);
      drawSprite(tier.name, radius, b.position.x, b.position.y, b.angle);
      if (megaScale > 1) drawMegaRing(tier.name, radius, b);
    });

    if (round.ending === 'lose' && !usesLine) drawFillMeter(look);
    if (!isGameOver && !Game.state.isCooldown) drawAimPreview(look, isFloating);
  }

  // Extra golden ring for a maxed-out state that's been merged into itself
  function drawMegaRing(name, radius, body) {
    ctx.save();
    ctx.translate(body.position.x, body.position.y);
    ctx.rotate(body.angle);
    ctx.strokeStyle = 'rgba(255, 177, 0, 0.9)';
    ctx.lineWidth = 4;
    if (Game.looks.current().shape === 'marble') {
      tracePath(ctx, radius - 3, name);
      ctx.stroke();
    } else {
      const size = Game.looks.box(radius);
      if (Game.looks.current().shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else ctx.strokeRect(-size.width / 2, -size.height / 2, size.width, size.height);
    }
    ctx.restore();
  }

  function frame(now) {
    requestAnimationFrame(frame);
    if (Game.state.round && Game.state.screen === 'game') draw();
  }
  requestAnimationFrame(frame);

  return { drawFlagPiece };
})();
