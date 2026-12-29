// --- Matter.js Setup ---
// Owns the engine/renderer/walls and everything that spawns or bounds a
// physics body. Other modules go through this instead of touching Matter
// directly, so this is the one place that knows how a marble is built.
Game.physics = (function() {
  const { Engine, Runner, Bodies, Composite, Events, Body, Vector } = Matter;

  // The board's size, from config.js. Bigger on a TV: see fitBoard below.
  const { BOARD, BIG_BOARD } = Game.config;
  let WIDTH = BOARD.width;
  let HEIGHT = BOARD.height;

  const GRAVITY_Y = 0.65;

  const engine = Engine.create({ gravity: { x: 0, y: GRAVITY_Y } });
  const containerEl = document.getElementById('game-container');

  // The canvas is transparent (each look's board shows through) and drawn by
  // render.js, so Matter's own renderer isn't used.
  const canvas = document.createElement('canvas');
  const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = WIDTH * pixelRatio;
  canvas.height = HEIGHT * pixelRatio;
  canvas.setAttribute('aria-label', 'Game board');
  containerEl.appendChild(canvas);

  // Stopped whenever the board isn't the thing on screen — see screens.js.
  const runner = Runner.create({ enabled: false });
  Runner.run(runner, engine);

  function setRunning(isRunning) {
    runner.enabled = isRunning;
  }

  const wallOpts = { isStatic: true, restitution: 0.2, friction: 0.1 };

  // A marble knocked loose by a shake is allowed to pop up above the visible
  // canvas (a fun little peek), but an invisible ceiling + tall side walls
  // above the frame guarantee it always tumbles back down into the box —
  // nothing can fly off and get permanently lost.
  const CEILING_Y = -160;
  const wallTop = CEILING_Y - 20;
  // Long enough for the big board, so changing size only has to move them
  const wallHeight = BIG_BOARD.height - wallTop;
  const wallWidth = BIG_BOARD.width * 2;

  const ground = Bodies.rectangle(WIDTH / 2, HEIGHT + 30, wallWidth, 60, wallOpts);
  const ceiling = Bodies.rectangle(WIDTH / 2, CEILING_Y - 20, wallWidth, 40, wallOpts);
  const leftWall = Bodies.rectangle(-30, wallTop + wallHeight / 2, 60, wallHeight, wallOpts);
  const rightWall = Bodies.rectangle(WIDTH + 30, wallTop + wallHeight / 2, 60, wallHeight, wallOpts);

  Composite.add(engine.world, [ground, ceiling, leftWall, rightWall]);

  // Every non-classic mode has no gravity to pull a stray marble back down,
  // so the far-off ceiling above (which is what lets classic mode's shake
  // give a marble a fun little peek above the frame) would otherwise let it
  // drift up past y=0 and sit there forever, invisible and unreachable by
  // whatever mode-specific forces are pulling on it below. This wall sits
  // flush with the actual visible top edge instead, and is only added to
  // the world while floating — see setPhysicsMode below.
  const spaceCeiling = Bodies.rectangle(WIDTH / 2, -30, wallWidth, 60, wallOpts);

  // Space/particle/orbit/poles float in zero gravity and place marbles
  // freely; classic, bouncy and chaos all fall under normal gravity from a
  // fixed drop chute (bouncy's and chaos's whole hooks are how marbles
  // behave once they're on the board, not how they get there, so both reuse
  // classic's placement entirely).
  // Exported so render.js/input.js/looks.js can key their own placement-vs-
  // drop and shape-lock decisions off the exact same list instead of each keeping
  // its own copy that could drift out of sync.
  function isFloatingMode(mode) {
    return mode === 'space' || mode === 'particle' || mode === 'orbit' || mode === 'poles';
  }

  // Classic mode falls under normal downward gravity with the far ceiling
  // above; every floating mode has zero gravity, relies on its own
  // mode-specific forces below instead of gravity, and swaps in the flush
  // ceiling so nothing can drift out of the visible box. game.js
  // calls this when a round starts or is restored. Composite.remove is a
  // no-op if the wall isn't currently in the world, so this is safe to call
  // on every switch (including between two floating modes) without risking
  // a duplicate add.
  function setPhysicsMode(mode) {
    const floating = isFloatingMode(mode);
    engine.gravity.y = floating ? 0 : GRAVITY_Y;
    Composite.remove(engine.world, spaceCeiling);
    if (floating) Composite.add(engine.world, spaceCeiling);
  }

  // --- Board size ---
  const isBig = () => WIDTH === BIG_BOARD.width;
  const bigScreen = matchMedia('(min-width: 1500px) and (min-height: 940px)'); // in step with styles.css

  // Pieces keep their places: centered across, and resting on the floor (or
  // centered, where they float).
  function setBoard({ width, height }) {
    const dx = (width - WIDTH) / 2;
    const dy = (height - HEIGHT) / (isFloatingMode(Game.state.marbleMode) ? 2 : 1);
    WIDTH = width;
    HEIGHT = height;
    canvas.width = WIDTH * pixelRatio;
    canvas.height = HEIGHT * pixelRatio;
    Body.setPosition(ground, { x: WIDTH / 2, y: HEIGHT + 30 });
    Body.setPosition(rightWall, { x: WIDTH + 30, y: rightWall.position.y });
    Composite.allBodies(engine.world).filter(b => b.gameTier !== undefined).forEach(b => {
      const { x, y } = b.velocity;
      Body.translate(b, { x: dx, y: dy });
      Body.setVelocity(b, { x, y });
    });
    Game.state.aimX += dx;
    Game.state.aimY += dy;
    document.body.classList.toggle('big-board', isBig());
  }

  // Matches the board to the screen. A round under way can only gain room, as
  // its pieces might not fit in less; leaving full screen just scales it down.
  function fitBoard(isNewRound = false) {
    const isEmpty = !Composite.allBodies(engine.world).some(b => b.gameTier !== undefined);
    if (bigScreen.matches !== isBig() && (bigScreen.matches || isNewRound || isEmpty)) setBoard(bigScreen.matches ? BIG_BOARD : BOARD);
  }
  bigScreen.addEventListener('change', () => fitBoard());

  // Once the largest state is reached, merging two of them no longer upgrades
  // to a new tier — instead it grows into a bigger version of the same state,
  // up to a cap so it never outgrows the container. This is intentionally the
  // one place size is still allowed to ramp up a lot — it's the "you've maxed
  // out the board" reward, separate from the regular tier-to-tier climb
  // (config.js), which is what actually needed to be gentler. MEGA_GROWTH
  // stays slow (1.05x per merge, ~19 merges to hit the cap) so it's still a
  // grind to get there, not a jump.
  const MEGA_GROWTH = 1.05;
  const MAX_MEGA_SCALE = 2.5;

  // Belt-and-suspenders: cap top speed so a stacked-up shake force can't send a
  // marble fast enough to tunnel through the ceiling/walls in a single tick,
  // and recover anything that somehow still ends up out of bounds.
  const MAX_BODY_SPEED = 26;

  Events.on(engine, 'afterUpdate', () => {
    Composite.allBodies(engine.world).forEach(b => {
      if (b.isStatic || b.gameTier === undefined) return;

      const speed = Vector.magnitude(b.velocity);
      if (speed > MAX_BODY_SPEED) {
        const scale = MAX_BODY_SPEED / speed;
        Body.setVelocity(b, { x: b.velocity.x * scale, y: b.velocity.y * scale });
      }

      if (b.position.y > HEIGHT + 400 || Math.abs(b.position.x - WIDTH / 2) > WIDTH * 3) {
        Body.setPosition(b, { x: WIDTH / 2, y: 40 });
        Body.setVelocity(b, { x: 0, y: 0 });
      }
    });
  });

  // Space-mode attraction: every marble pulls on every other marble, more
  // strongly the closer their sizes are — same-tier pairs pull hardest,
  // wildly different sizes still feel a faint pull rather than nothing, via
  // the floor below. That's what lets the board sort itself into same-size
  // clusters (the near-equal pairs win out and merge) without completely
  // ignoring marbles that don't share an exact tier.
  const ATTRACTION_RANGE = 260; // px — beyond this, no pull at all
  const ATTRACTION_REF_DIST = 80; // px — the pull strength is calibrated at this distance
  const ATTRACTION_ACCEL = 0.0011; // accel at ATTRACTION_REF_DIST for a same-size pair; same order of magnitude as gravity's per-step pull, so clustering reads as gentle drifting rather than a snap
  const ATTRACTION_CONTACT_GAP = 4; // px of clearance past "touching" before the pull kicks back in, so it doesn't fight the collision response of marbles already in contact (or about to merge)
  const SIZE_SIMILARITY_REF = 56; // px of radius difference at which the size-based part of the pull has roughly halved — scaled with config.js's larger tier radii so "how different is different" still means the same thing in relative terms
  const ATTRACTION_SIZE_FLOOR = 0.08; // minimum relative strength even between the most different sizes on the board, so no pair is ever completely unaffected

  // Particle-mode force: unlike space mode's always-attract, only exact
  // tier matches pull toward each other — anything else pushes apart. That
  // makes the board actively sort itself into same-tier clumps instead of
  // just loosely favoring them, since a stray different-tier marble drifting
  // close gets shoved back out rather than merely feeling a weaker pull.
  const PARTICLE_ATTRACTION_ACCEL = 0.0011; // same magnitude as space mode's same-tier pull, for a matching pair
  const PARTICLE_REPULSION_ACCEL = 0.0009; // slightly gentler than the attraction so clumps still win out over the scatter, rather than the board just fizzing apart

  // Floating-mode-only centering: a gentle, ever-present pull toward the
  // middle of the canvas, independent of size or distance. Its job is to
  // undo whatever classic mode's gravity left behind — a pile at the bottom
  // — so switching modes mid-game isn't a dead stop; everything gradually
  // drifts back toward center on its own. Also keeps particle mode's
  // repulsion from just scattering everything out to the walls forever.
  // Space and particle only — orbit and poles below have their own
  // positioning forces and would just be fighting this one.
  const CENTER_PULL_ACCEL = 0.0004;

  function applySpaceOrParticleForces(mode, bodies) {
    const centerX = WIDTH / 2;
    const centerY = HEIGHT / 2;

    bodies.forEach(b => {
      const dx = centerX - b.position.x;
      const dy = centerY - b.position.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;
      Body.applyForce(b, b.position, {
        x: (dx / dist) * CENTER_PULL_ACCEL * b.mass,
        y: (dy / dist) * CENTER_PULL_ACCEL * b.mass
      });
    });

    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      const aRadius = marbleRadius(Game.state.TIERS[a.gameTier], a.megaScale || 1);

      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];

        const dx = b.position.x - a.position.x;
        const dy = b.position.y - a.position.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 1) continue;

        const dist = Math.sqrt(distSq);
        if (dist > ATTRACTION_RANGE) continue;

        // Uses the actual on-screen radius (marbleRadius, not the raw tier
        // value) so the contact gap lines up with where the marbles visibly
        // touch — particle mode shrinks marbles (see marbleRadius/
        // PARTICLE_SIZE_SCALE further down), and this force would otherwise
        // cut off well before actual contact since the raw tier radius
        // overstates their real size.
        const bRadius = marbleRadius(Game.state.TIERS[b.gameTier], b.megaScale || 1);
        if (dist < aRadius + bRadius + ATTRACTION_CONTACT_GAP) continue;

        // Inverse-square distance falloff, clamped so it can't spike near
        // the contact boundary above.
        const effectiveDist = Math.max(dist, ATTRACTION_REF_DIST * 0.5);
        const distanceFalloff = (ATTRACTION_REF_DIST * ATTRACTION_REF_DIST) / (effectiveDist * effectiveDist);

        let accel;
        if (mode === 'particle') {
          // Positive (pull together) for an exact tier match, negative
          // (push apart) for anything else — see the constants above.
          const matches = a.gameTier === b.gameTier;
          accel = (matches ? PARTICLE_ATTRACTION_ACCEL : -PARTICLE_REPULSION_ACCEL) * distanceFalloff;
        } else {
          // Size-similarity falloff: 1 for an exact size match, decaying
          // toward (but never below) the floor as the radius gap widens.
          const radiusDiff = Math.abs(aRadius - bRadius);
          const sizeFactor = ATTRACTION_SIZE_FLOOR + (1 - ATTRACTION_SIZE_FLOOR) / (1 + (radiusDiff / SIZE_SIMILARITY_REF) ** 2);
          accel = ATTRACTION_ACCEL * distanceFalloff * sizeFactor;
        }

        const ux = dx / dist;
        const uy = dy / dist;

        // applyForce takes a force, not an acceleration, so scale by each
        // body's own mass — Matter divides back out by mass during
        // integration, which is what keeps the resulting acceleration equal
        // to `accel` for every tier instead of favoring light/heavy marbles.
        Body.applyForce(a, a.position, { x: ux * accel * a.mass, y: uy * accel * a.mass });
        Body.applyForce(b, b.position, { x: -ux * accel * b.mass, y: -uy * accel * b.mass });
      }
    }
  }

  // Orbit-mode motion: no screen-fixed rings — instead every marble orbits
  // the nearest marble one tier up from it (skipping over any tier that
  // isn't currently on the board), so the board reads as a nested chain of
  // moons-around-planets rather than concentric rings around empty space.
  // Whichever tier is currently the largest on the board has nothing bigger
  // to orbit, so those marbles are the "root" and orbit the screen center
  // instead, at a small wobble radius. Same-tier marbles sharing a parent
  // gradually catch up to each other as they go around and merge on
  // contact — this function only supplies the motion; game.js's collision
  // handler does the actual merging, same as every other mode.
  //
  // This sets velocity directly every tick instead of just applying a
  // force. A force-based tangential push plus a force-based radial spring
  // was the first thing tried here, but the two fight each other the way
  // real orbital mechanics do: any tangential speed needs a *precisely*
  // matched centripetal pull to stay circular, and a plain spring isn't
  // it — bodies spiraled outward instead of settling into rings. Directly
  // setting the radial velocity component from ring error (a clamped
  // proportional controller, not a spring) and easing the tangential
  // component toward a target speed sidesteps that entirely, at the cost
  // of not being "real" physics — which is fine, this mode was never
  // meant to be a Keplerian simulator, just a satisfying carousel.
  //
  // The radial component specifically has to be a plain clamped-P
  // controller rather than a damped spring (error*spring + oldV*damping):
  // that recurrence is only *conditionally* stable — solving its
  // characteristic equation shows the error can grow by a small factor
  // every tick regardless of how the damping/spring constants are tuned,
  // since positive spring stiffness always pushes the dominant eigenvalue
  // just past 1. A single fixed, mostly-stationary target (the original
  // screen-center rings) never grew enough for that slow drift to be
  // visible before a merge reset it. Once orbit targets became *other
  // moving marbles* chained several deep, the same slow-growing error
  // compounds down the chain tick over tick and blows up into wild
  // slingshotting within seconds. Clamping the radial speed outright
  // (rather than letting velocity accumulate via a spring) is
  // unconditionally stable: it can only ever close the gap, never
  // overshoot into a growing oscillation.
  const ORBIT_ROOT_RADIUS = BOARD.width * 0.12; // wobble radius for whichever tier is currently largest on the board — just enough to keep several same-tier "suns" visibly apart, not a big showcase ring
  const ORBIT_CHILD_GAP = 14; // px of clearance beyond touching between a marble and whatever it's orbiting, so the orbit reads as a ring around the parent rather than a body resting flush against it
  const ORBIT_ANGULAR_SPEED = 0.045; // rad/tick every body eases its orbit toward, the same rate at every level of the chain — deliberately angular rather than linear speed, since child orbit radii here range from tiny (orbiting a barely-bigger marble) to root-sized, and a fixed linear speed would make the tiny ones spin nonsensically fast
  const ORBIT_RADIAL_GAIN = 0.08; // px of ring error -> px/tick of closing speed, before the clamp below
  const ORBIT_RADIAL_MAX_SPEED = 6; // px/tick cap on how fast a marble reels itself in/out toward its ring — what keeps a marble that's freshly far from its target (e.g. right after switching into this mode) from being flung inward at a wild speed
  const ORBIT_TANGENT_EASE = 0.05; // fraction of the gap to the target tangential speed closed per tick — gradual ramp-up/recovery rather than an instant snap to speed
  const ORBIT_DIRECTION = 1; // 1 = clockwise, -1 = counterclockwise — canvas y grows downward, so this is arbitrary but shared by every body

  function applyOrbitForces(bodies) {
    if (bodies.length === 0) return;

    const uniqueTiers = [...new Set(bodies.map(b => b.gameTier))].sort((a, z) => a - z);

    // Bucket by tier once so each child's parent search below is scoped to
    // just its target tier instead of rescanning the whole board.
    const byTier = new Map();
    bodies.forEach(b => {
      if (!byTier.has(b.gameTier)) byTier.set(b.gameTier, []);
      byTier.get(b.gameTier).push(b);
    });

    bodies.forEach(b => {
      const tierIdx = uniqueTiers.indexOf(b.gameTier);
      const isRoot = tierIdx === uniqueTiers.length - 1;

      // What this body orbits: the screen center for a root (largest tier
      // present), or whichever body of the next-larger tier present is
      // physically nearest — "nearest" is what lets several children of the
      // same parent tier spread across multiple actual parent marbles
      // instead of all piling onto a single one.
      let center, parentVelocity, targetRadius;
      if (isRoot) {
        center = { x: WIDTH / 2, y: HEIGHT / 2 };
        parentVelocity = { x: 0, y: 0 };
        targetRadius = ORBIT_ROOT_RADIUS;
      } else {
        const candidates = byTier.get(uniqueTiers[tierIdx + 1]);
        let parent = candidates[0];
        let nearestDistSq = Infinity;
        candidates.forEach(p => {
          const dx = p.position.x - b.position.x;
          const dy = p.position.y - b.position.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < nearestDistSq) { nearestDistSq = distSq; parent = p; }
        });
        center = parent.position;
        parentVelocity = parent.velocity;
        const aRadius = marbleRadius(Game.state.TIERS[b.gameTier], b.megaScale || 1);
        const pRadius = marbleRadius(Game.state.TIERS[parent.gameTier], parent.megaScale || 1);
        targetRadius = aRadius + pRadius + ORBIT_CHILD_GAP;
      }

      const dx = b.position.x - center.x;
      const dy = b.position.y - center.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 1) {
        // Dead center (of whatever it's orbiting) is a singularity for both
        // the radial and tangential directions below (there's no "toward
        // the ring" or "sideways" when you're already sitting on the pivot)
        // — nudge it off-center so it picks up an orbit instead of sitting
        // frozen at the one spot no direction here can escape.
        Body.setPosition(b, { x: b.position.x + (Math.random() - 0.5) * 4, y: b.position.y + (Math.random() - 0.5) * 4 });
        return;
      }

      const rx = dx / dist;
      const ry = dy / dist;
      // Perpendicular to the radial vector — the direction "along the ring".
      const tx = -ry * ORBIT_DIRECTION;
      const ty = rx * ORBIT_DIRECTION;

      const error = targetRadius - dist; // positive = currently inside the ring, needs to move outward

      // Velocity relative to whatever this body is orbiting — for a root
      // that's the stationary screen center, but for a child it's the
      // parent's own (possibly itself orbiting) motion, so the child's
      // circular motion stacks on top of its parent's drift instead of
      // fighting it.
      const relVx = b.velocity.x - parentVelocity.x;
      const relVy = b.velocity.y - parentVelocity.y;
      const vTangential = relVx * tx + relVy * ty;

      const targetTangential = ORBIT_ANGULAR_SPEED * targetRadius;
      const newVRadial = Math.max(-ORBIT_RADIAL_MAX_SPEED, Math.min(ORBIT_RADIAL_MAX_SPEED, error * ORBIT_RADIAL_GAIN));
      const newVTangential = vTangential + (targetTangential - vTangential) * ORBIT_TANGENT_EASE;

      Body.setVelocity(b, {
        x: parentVelocity.x + rx * newVRadial + tx * newVTangential,
        y: parentVelocity.y + ry * newVRadial + ty * newVTangential
      });
    });
  }

  // Poles-mode force: two fixed points, one for whichever tier is currently
  // the smallest on the board and one for whichever is currently the
  // largest, with every tier in between pulled toward a spot linearly
  // interpolated between them. The spread is relative to what's actually in
  // play, not the full 0-49 tier roster — a board that only has Rhode
  // Island and Delaware on it (tiers 0 and 1) still spans the full width
  // between the poles, rather than both bunching up near the "small" end
  // because they're both near the bottom of the full tier list. That means
  // the target for a given tier shifts as the board's own min/max shifts —
  // it's recomputed from `bodies` every tick — but the pull toward
  // wherever that target currently is stays exactly as smooth as before.
  const POLE_SMALL_X = 0.22; // shares of the board's width
  const POLE_LARGE_X = 0.78;
  const POLES_PULL_ACCEL = 0.0013; // flat accel (not distance-scaled) — same style as CENTER_PULL_ACCEL, just stronger since it's the only force acting in this mode

  function applyPolesForces(bodies) {
    if (bodies.length === 0) return;

    let minTier = Infinity;
    let maxTier = -Infinity;
    bodies.forEach(b => {
      if (b.gameTier < minTier) minTier = b.gameTier;
      if (b.gameTier > maxTier) maxTier = b.gameTier;
    });
    const tierSpread = maxTier - minTier;

    bodies.forEach(b => {
      // A single tier currently on the board (or every marble tied at the
      // same tier) has no spread to be relative to — park it at the
      // midpoint between the poles rather than dividing by zero.
      const t = tierSpread === 0 ? 0.5 : (b.gameTier - minTier) / tierSpread;
      const targetX = WIDTH * (POLE_SMALL_X + (POLE_LARGE_X - POLE_SMALL_X) * t);
      const targetY = HEIGHT / 2;

      const dx = targetX - b.position.x;
      const dy = targetY - b.position.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 1) return;

      Body.applyForce(b, b.position, {
        x: (dx / dist) * POLES_PULL_ACCEL * b.mass,
        y: (dy / dist) * POLES_PULL_ACCEL * b.mass
      });
    });
  }

  // Bouncy mode: marbles are near-elastic (see spawnMarble's
  // BOUNCY_BODY_OPTIONS), and anything that has come to rest gets an
  // occasional random hop, so the pile never fully settles. Both feed the
  // same goal — more marble-on-marble contact — which is what gives
  // same-tier pairs more chances to bump into each other and merge. Hops
  // only go to marbles that are already nearly still, so a marble that's
  // mid-bounce isn't kicked again, and the velocity is set directly (not a
  // force) so big and small marbles hop about equally high.
  const BOUNCY_REST_SPEED = 0.6;    // below this, a marble counts as resting
  const BOUNCY_HOP_CHANCE = 0.012;  // per resting marble per tick (~0.7 hops/sec at 60fps)
  const BOUNCY_HOP_MIN = 4;         // upward hop speed range
  const BOUNCY_HOP_MAX = 8.5;
  const BOUNCY_HOP_SIDEWAYS = 2.5;  // max sideways speed, either direction

  function applyBouncyHops(bodies) {
    bodies.forEach(b => {
      if (Vector.magnitude(b.velocity) > BOUNCY_REST_SPEED) return;
      if (Math.random() > BOUNCY_HOP_CHANCE) return;
      Body.setVelocity(b, {
        x: (Math.random() * 2 - 1) * BOUNCY_HOP_SIDEWAYS,
        y: -(BOUNCY_HOP_MIN + Math.random() * (BOUNCY_HOP_MAX - BOUNCY_HOP_MIN))
      });
    });
  }

  Events.on(engine, 'beforeUpdate', () => {
    const mode = Game.state.marbleMode;
    if (mode === 'bouncy') {
      applyBouncyHops(Composite.allBodies(engine.world).filter(b => b.gameTier !== undefined && !b.isMerging));
      return;
    }
    if (!isFloatingMode(mode)) return;

    const bodies = Composite.allBodies(engine.world).filter(b => b.gameTier !== undefined && !b.isMerging);

    if (mode === 'orbit') applyOrbitForces(bodies);
    else if (mode === 'poles') applyPolesForces(bodies);
    else applySpaceOrParticleForces(mode, bodies);
  });

  // Walls sit flush with the canvas edge, so a piece can go right up to them.
  // Looks with square or plate pieces are narrower or wider than the radius.
  const WALL_GAP = 2;

  function clampAimX(x, radius) {
    const half = Game.looks.box(radius).width / 2 + WALL_GAP;
    return Math.max(half, Math.min(WIDTH - half, x));
  }

  // Floating modes place a piece wherever you point rather than at a fixed
  // chute Y, so they need the same clamp vertically.
  function clampAimY(y, radius) {
    const half = Game.looks.box(radius).height / 2 + WALL_GAP;
    return Math.max(half, Math.min(HEIGHT - half, y));
  }

  // Where the drop modes hold a piece before letting go. Big pieces (long
  // ladders hand them out) hang a little lower so they're fully in view.
  function dropY(radius) {
    return Math.max(52 * Game.config.BOARD_SCALE, Game.looks.box(radius).height / 2 + WALL_GAP);
  }

  // Same angle formula as render.js's tracePath() — vertices at 0°,60°,...,300°
  // straddle the bottom (90° in canvas coordinates) instead of landing on it,
  // so the resting shape has a flat edge down, not a corner. Built by hand
  // with Bodies.fromVertices rather than Bodies.polygon (which offsets its
  // vertices by 30° and would put a corner right back at the bottom) so the
  // collision shape matches the drawing exactly.
  function hexagonVertices(radius) {
    const points = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i;
      points.push({ x: radius * Math.cos(angle), y: radius * Math.sin(angle) });
    }
    return points;
  }

  // A 5-pointed rounded star: a genuinely concave outline (tip, notch, tip,
  // notch...), not a convex approximation of one. That concavity is the whole
  // point — it's what gives a star its actual physical behavior: points can
  // wedge into neighboring marbles' notches, its moment of inertia is lower
  // than a disc of the same radius (mass sits closer to center between the
  // points), and it can rock unevenly instead of rolling smoothly. Matter.js
  // needs the poly-decomp library (loaded in index.html) to turn a concave
  // vertex list into simulatable convex parts — without it, Bodies.fromVertices
  // silently falls back to a convex hull and all of the above is lost; the
  // "star" would collide exactly like a decagon.
  //
  // Corners are rounded by replacing each sharp vertex with a short
  // quadratic-bezier arc (control point = the original vertex), the same
  // trick used for rounded-corner polygons/icons. That works identically for
  // the outward tips and the inward notches, so both come out smoothed.
  // Angle 0 starts a tip, same straddle-the-bottom convention as
  // hexagonVertices, so the star rests on a flat-ish rounded edge rather than
  // balancing on a point.
  const STAR_POINTS = 5;
  const STAR_INNER_RATIO = 0.5;
  const STAR_CORNER_CUT = 0.28;
  const STAR_CORNER_SEGMENTS = 4;

  function roundPolygonCorners(points, cut, segments) {
    const n = points.length;
    const rounded = [];
    for (let i = 0; i < n; i++) {
      const prev = points[(i - 1 + n) % n];
      const cur = points[i];
      const next = points[(i + 1) % n];

      const a = { x: cur.x + (prev.x - cur.x) * cut, y: cur.y + (prev.y - cur.y) * cut };
      const b = { x: cur.x + (next.x - cur.x) * cut, y: cur.y + (next.y - cur.y) * cut };

      for (let s = 0; s <= segments; s++) {
        const u = s / segments;
        const inv = 1 - u;
        rounded.push({
          x: inv * inv * a.x + 2 * inv * u * cur.x + u * u * b.x,
          y: inv * inv * a.y + 2 * inv * u * cur.y + u * u * b.y
        });
      }
    }
    return rounded;
  }

  function starVertices(radius) {
    const raw = [];
    const step = Math.PI / STAR_POINTS;
    for (let i = 0; i < STAR_POINTS * 2; i++) {
      const angle = step * i;
      const r = (i % 2 === 0) ? radius : radius * STAR_INNER_RATIO;
      raw.push({ x: r * Math.cos(angle), y: r * Math.sin(angle) });
    }
    return roundPolygonCorners(raw, STAR_CORNER_CUT, STAR_CORNER_SEGMENTS);
  }

  // Game.stateShapes (state-shapes.js, loaded before this file) holds each
  // state's outline pre-normalized to a circumradius of 1 — scaling by this
  // marble's actual radius here is the only work left. Falls back to a plain
  // circle for any name missing from that table so a data gap degrades
  // gracefully instead of throwing mid-drop.
  function stateVertices(name, radius) {
    const unit = Game.stateShapes[name];
    if (!unit) return null;
    return unit.map((p) => ({ x: p.x * radius, y: p.y * radius }));
  }

  // Particle mode only: shrinks every marble relative to config.js's normal
  // tier radius. That curve is tuned for classic/space/orbit/poles, where
  // marbles mostly settle or drift gently — particle mode is the one where
  // same-tier attraction and cross-tier repulsion are actively shoving
  // things around at once, so it wants more open water between marbles to
  // read clearly rather than the board being one dense, sticky mass. Kept
  // separate from config.js's curve (rather than just tuning that curve
  // down further) so the other modes' difficulty/feel isn't affected.
  const PARTICLE_SIZE_SCALE = 0.6;

  // Orbit mode only: same idea as particle mode's shrink above, needed for
  // a different reason — orbit's parent/child chains (applyOrbitForces)
  // need room for each marble to trace a full ring around whatever it's
  // orbiting without immediately clipping a sibling's ring or the next
  // parent up the chain. At full config.js size those rings would overlap
  // constantly on a board with more than a couple of tiers in play.
  const ORBIT_SIZE_SCALE = 0.6;

  function marbleRadius(tier, megaScale = 1) {
    const mode = Game.state.marbleMode;
    const modeScale = mode === 'particle' ? PARTICLE_SIZE_SCALE : mode === 'orbit' ? ORBIT_SIZE_SCALE : 1;
    return tier.radius * megaScale * modeScale;
  }

  // Bouncy mode's near-elastic marbles. Matter takes the larger restitution
  // of the two bodies in a contact, so this alone makes walls and floor
  // bouncy too — no need to retune the static walls per mode. Lower
  // friction/air drag keeps each rebound from bleeding off speed as fast.
  const BOUNCY_BODY_OPTIONS = { restitution: 0.9, friction: 0.01, frictionAir: 0.003 };

  // Flat-sided pieces need some grip, or a stack of them slides around forever.
  const CARD_BODY_OPTIONS = { restitution: 0.12, friction: 0.35 };

  function spawnMarble(x, y, tierIndex, megaScale = 1) {
    const tier = Game.state.TIERS[tierIndex];
    const radius = marbleRadius(tier, megaScale);
    const bouncyOptions = Game.state.marbleMode === 'bouncy' ? BOUNCY_BODY_OPTIONS : {};
    const bodyOptions = {
      restitution: 0.3,
      friction: 0.05,
      frictionAir: 0.01,
      ...bouncyOptions
    };

    const shape = Game.looks.bodyShape();
    const isHexagon = shape === 'hexagon';
    const isStar = shape === 'star';
    const isCard = shape === 'square' || shape === 'plate';
    const stateShape = shape === 'state' ? stateVertices(tier.name, radius) : null;
    const size = Game.looks.box(radius);
    const body = isCard
      ? Bodies.rectangle(x, y, size.width, size.height, { ...bodyOptions, ...CARD_BODY_OPTIONS, ...bouncyOptions, chamfer: { radius: size.corner } })
      : isHexagon
      ? Bodies.fromVertices(x, y, [hexagonVertices(radius)], bodyOptions)
      : isStar
      ? Bodies.fromVertices(x, y, [starVertices(radius)], bodyOptions)
      : stateShape
      ? Bodies.fromVertices(x, y, [stateShape], bodyOptions)
      : Bodies.circle(x, y, radius, bodyOptions);

    if (isHexagon || isStar || stateShape) {
      // Bodies.fromVertices only re-centers on (x, y) itself when the
      // concave decomposition path produces more than one part — that
      // branch explicitly calls Body.setPosition at the end. A state
      // outline that's technically concave (by even a hair — real
      // geography rarely lands exactly on a convex hull) but decomposes
      // to a single surviving chunk skips that branch entirely, so the
      // body keeps the chunk's own local centroid as its position —
      // roughly (0, 0), since state-shapes.js pre-normalizes every
      // outline around its own centroid. That is why Wyoming (a near-
      // rectangle whose faint concavity still routes it through
      // poly-decomp) was spawning in the top-left corner instead of at
      // the merge point: nothing here was wrong with Wyoming's data,
      // just this Matter.js edge case. Forcing the position after
      // creation fixes it regardless of which path Matter took.
      Body.setPosition(body, { x, y });

      // A symmetric shape dropped dead-center with zero spin onto a flat
      // surface is in a perfectly symmetric, torque-free state — nothing in
      // the sim will ever break that tie, so without this nudge it really
      // can end up sitting flush on a corner (or a star's point) forever.
      // Real objects never fall with exactly zero spin; this just restores
      // that small imperfection so it reliably tips and settles onto a side
      // instead.
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.06);
    }

    body.gameTier = tierIndex;
    body.megaScale = megaScale;
    // Matter's own simulation clock rather than wall-clock time, so the merge
    // grace period (game.js) tracks simulated elapsed time consistently even
    // across frame-rate hiccups instead of drifting from real time.
    body.spawnTime = engine.timing.timestamp;
    return body;
  }

  // Swaps every piece's collision shape to match the current look — needed
  // because Matter.js bodies can't change shape in place, so switching looks
  // mid-game has to tear down and respawn each body rather than just
  // re-rendering it. Age is kept so a switch can't dodge the game over line.
  function rebuildBodies() {
    const existing = Composite.allBodies(engine.world).filter(b => b.gameTier !== undefined);
    existing.forEach(b => {
      const fresh = spawnMarble(b.position.x, b.position.y, b.gameTier, b.megaScale || 1);
      Body.setVelocity(fresh, b.velocity);
      Body.setAngle(fresh, b.angle);
      fresh.spawnTime = b.spawnTime;
      Composite.remove(engine.world, b);
      Composite.add(engine.world, fresh);
    });
  }

  // Checks whether the drop point is still clear of other marbles. Without
  // this, dropping fast enough (the top of the hold-acceleration ramp) can spawn
  // a marble on top of one that hasn't cleared the chute yet — Matter.js then
  // resolves that overlap with a hard shove, which reads as the pile spasming.
  // Only blocks on genuine interpenetration (not mere closeness), so it doesn't
  // fight the acceleration under normal play.
  function isDropZoneClear(x, y, radius) {
    const bodies = Composite.allBodies(engine.world);
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (b.gameTier === undefined) continue;
      const bRadius = marbleRadius(Game.state.TIERS[b.gameTier], b.megaScale || 1);
      const dx = b.position.x - x;
      const dy = b.position.y - y;
      const minDist = (bRadius + radius) * 0.7;
      if (dx * dx + dy * dy < minDist * minDist) return false;
    }
    return true;
  }

  Game.state.aimX = WIDTH / 2;
  Game.state.aimY = HEIGHT / 2;

  return {
    get WIDTH() { return WIDTH; }, get HEIGHT() { return HEIGHT; }, setBoard, fitBoard,
    engine, canvas, pixelRatio, containerEl, setRunning,
    MEGA_GROWTH, MAX_MEGA_SCALE,
    setPhysicsMode, isFloatingMode,
    clampAimX, clampAimY, dropY, spawnMarble, rebuildBodies, isDropZoneClear,
    // Exported so render.js's drawing code uses the exact same radius
    // (including particle mode's shrink) as the collision body it's drawing
    // on top of, instead of a second copy of the tier*megaScale math that
    // could drift out of sync with this one.
    marbleRadius,
    // Exported (unlike hexagonVertices, which render.js re-derives by hand)
    // because the corner-rounding math is nontrivial enough that keeping two
    // independent copies in sync isn't worth it — render.js's tracePath()
    // calls this directly so the drawn outline is always the exact collision
    // shape, point for point.
    starVertices,
    // Exported for the same reason — render.js's tracePath() needs the exact
    // same per-state points (just re-scaled) so the drawn silhouette matches
    // the collision shape.
    stateVertices
  };
})();
