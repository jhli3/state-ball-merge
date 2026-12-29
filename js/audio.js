// --- Audio System ---
// Everything the game makes noise with (drop/merge plinks, the ambient pad,
// the wandering melody, and the clear-board pop) draws from the same D minor
// pentatonic scale so it all stays in tune with itself.
Game.audio = (function() {
  const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
  let audioCtx;
  let filterNode;
  let isAmbientPlaying = false;
  let ambientBus = null;          // master gain for the whole ambient music layer
  let ambientChordTimer = null;
  let ambientMelodyTimer = null;
  let activeChordVoices = [];     // currently-sounding pad chord oscillators, so we can fade them on change/stop
  let chordIndex = 0;
  let lastMelodyDegree = 7;       // random-walk position in the scale, in scale-degree steps (not semitones)

  // A couple of simple pentatonic triads (as semitone offsets from BASE_FREQ) to
  // vamp between slowly, plus a random-walk melody over the same scale — this is
  // what actually makes it feel like light music instead of a held drone.
  const AMBIENT_CHORDS = [
    [0, 3, 7],   // D minor  (D F A)
    [3, 7, 10],  // F major  (F A C)
    [5, 7, 12],  // sus/open (G A D)
  ];

  let activeVoices = 0;
  const MAX_VOICES = 4;
  let lastSoundTime = 0;
  const SOUND_COOLDOWN = 30;
  let isShakingActive = false;

  const BASE_FREQ = 146.83; // D3
  const PENTATONIC_OFFSETS = [0, 3, 5, 7, 10];

  function noteFreq(semitones) {
    return BASE_FREQ * Math.pow(2, semitones / 12);
  }

  // Icon buttons, struck through when off
  const SLASH = '<path d="M4 4l16 16"/>';
  const NOTE = '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>';
  const SPEAKER = '<path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/>';
  const WAVES = '<path d="M15.5 9q2 3 0 6M18.5 6.5q4 5.5 0 11"/>';

  function setToggle(id, name, isOn, icon) {
    const btn = document.getElementById(id);
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>`;
    btn.title = `${name} ${isOn ? 'on' : 'off'}`;
    btn.setAttribute('aria-label', name);
    btn.setAttribute('aria-pressed', isOn);
  }

  function setAmbientButtonState(isOn) {
    setToggle('audio-toggle', 'Music', isOn, isOn ? NOTE : NOTE + SLASH);
  }
  setAmbientButtonState(false);

  // Sound effects on/off. The ambient music has its own switch.
  const SOUND_KEY = 'sbm-app-sound';
  let isSoundOn = Game.setup.read(SOUND_KEY) !== false;

  function setSound(isOn) {
    isSoundOn = isOn;
    Game.setup.write(SOUND_KEY, isOn);
    setToggle('sound-toggle', 'Sound', isOn, isOn ? SPEAKER + WAVES : SPEAKER + SLASH);
    if (audioCtx) updateHint();
  }

  function initAudio() {
    if (!audioCtx) {
      audioCtx = new AudioContextCtor();
      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filterNode.connect(audioCtx.destination);
      audioCtx.addEventListener('statechange', updateHint);
    }
    wake();
  }

  // Safari adds an 'interrupted' state, so anything but running gets a nudge
  function wake() {
    if (audioCtx && audioCtx.state !== 'running') audioCtx.resume();
  }

  // Browsers hold sound back until a click, tap or key press, and a controller
  // button doesn't count. Sounds wanted before then are skipped, or they'd all
  // play at once later, and a note says what to do.
  const hint = document.getElementById('sound-hint');
  let hintTimer = 0;
  function isReady() {
    initAudio();
    if (audioCtx.state === 'running') return true;
    if (!hintTimer) hintTimer = setTimeout(() => { hintTimer = 0; updateHint(true); }, 400); // it may just be starting
    return false;
  }
  function updateHint(wasBlocked = false) {
    const isBlocked = isSoundOn && audioCtx.state !== 'running';
    if (hint && (!isBlocked || wasBlocked === true)) hint.classList.toggle('on', isBlocked);
  }
  // Has to happen inside the click or key press itself
  function unlock() {
    if (isSoundOn) initAudio();
    else wake();
  }
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(type => window.addEventListener(type, unlock, true)); // which one counts varies by browser

  function startAmbientDrone() {
    initAudio();
    if (isAmbientPlaying) return;
    isAmbientPlaying = true;

    ambientBus = audioCtx.createGain();
    ambientBus.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    ambientBus.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 2);
    ambientBus.connect(audioCtx.destination);

    chordIndex = 0;
    playNextAmbientChord();
    scheduleAmbientMelody();

    setAmbientButtonState(true);
  }

  // Soft pentatonic chord pad, one octave below the melody register — slowly
  // vamps between a small set of chords instead of holding a single drone.
  function playNextAmbientChord() {
    if (!isAmbientPlaying) return;
    const now = audioCtx.currentTime;

    activeChordVoices.forEach(({ osc, gain }) => {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + 2.5);
      osc.stop(now + 2.6);
    });
    activeChordVoices = [];

    const chord = AMBIENT_CHORDS[chordIndex % AMBIENT_CHORDS.length];
    chordIndex++;

    chord.forEach(semitones => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq(semitones - 12), now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.022, now + 3);
      osc.connect(gain);
      gain.connect(ambientBus);
      osc.start(now);
      activeChordVoices.push({ osc, gain });
    });

    ambientChordTimer = setTimeout(playNextAmbientChord, 9000 + Math.random() * 2500);
  }

  // Wandering bell/music-box melody over the same pentatonic scale — a random
  // walk (rather than pure random notes) so it reads as an actual gentle tune.
  function scheduleAmbientMelody() {
    if (!isAmbientPlaying) return;
    const delay = 550 + Math.random() * 500;
    ambientMelodyTimer = setTimeout(() => {
      playAmbientMelodyNote();
      scheduleAmbientMelody();
    }, delay);
  }

  function playAmbientMelodyNote() {
    if (!isAmbientPlaying || Math.random() < 0.35) return; // leave rests so it breathes

    const step = Math.floor(Math.random() * 5) - 2; // -2..+2 scale degrees
    lastMelodyDegree = Math.max(0, Math.min(14, lastMelodyDegree + step));
    const octave = Math.floor(lastMelodyDegree / PENTATONIC_OFFSETS.length);
    const noteInOctave = lastMelodyDegree % PENTATONIC_OFFSETS.length;
    const freq = noteFreq(octave * 12 + PENTATONIC_OFFSETS[noteInOctave]);

    const now = audioCtx.currentTime;
    const peak = 0.035 + Math.random() * 0.025;

    // Fundamental + a quiet octave-up partial for a bell/music-box character
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const overtoneGain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(peak * 0.18, now + 0.012);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(ambientBus);
    overtoneGain.connect(ambientBus);

    osc.start(now);
    osc.stop(now + 1.5);
    overtone.start(now);
    overtone.stop(now + 0.8);
  }

  function stopAmbientDrone() {
    isAmbientPlaying = false;

    if (ambientChordTimer) { clearTimeout(ambientChordTimer); ambientChordTimer = null; }
    if (ambientMelodyTimer) { clearTimeout(ambientMelodyTimer); ambientMelodyTimer = null; }

    const now = audioCtx.currentTime;
    activeChordVoices.forEach(({ osc, gain }) => {
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(0.0001, now + 1);
      try { osc.stop(now + 1.1); } catch (e) { /* already stopped */ }
    });
    activeChordVoices = [];

    if (ambientBus) {
      const bus = ambientBus;
      bus.gain.cancelScheduledValues(now);
      bus.gain.setValueAtTime(bus.gain.value, now);
      bus.gain.linearRampToValueAtTime(0.0001, now + 1);
      setTimeout(() => bus.disconnect(), 1100);
      ambientBus = null;
    }

    setAmbientButtonState(false);
  }

  document.getElementById('audio-toggle').addEventListener('click', () => {
    if (isAmbientPlaying) stopAmbientDrone();
    else startAmbientDrone();
    Game.achievements.note('audio', { isOn: isAmbientPlaying });
  });

  function playZenTone(tier, velocity = 1, isMerge = false) {
    if (!isSoundOn || !isReady()) return;
    const now = performance.now();

    if (!isMerge) {
      if (now - lastSoundTime < SOUND_COOLDOWN) return;
      if (activeVoices >= MAX_VOICES) return;
    }

    lastSoundTime = now;
    activeVoices++;

    const octave = Math.floor(tier / 5);
    const noteInOctave = tier % 5;
    const semitones = octave * 12 + PENTATONIC_OFFSETS[noteInOctave];
    const frequency = noteFreq(semitones);

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);
    osc.type = 'sine';

    const shakeFactor = isShakingActive ? 0.35 : 1.0;
    const baseVol = isMerge ? 0.22 : Math.min(Math.max(velocity / 12, 0.03), 0.14);
    const finalVol = baseVol * shakeFactor;

    const startTime = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.exponentialRampToValueAtTime(finalVol, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.85);

    osc.connect(gain);
    gain.connect(filterNode);

    osc.onended = () => { activeVoices = Math.max(0, activeVoices - 1); };

    osc.start(startTime);
    osc.stop(startTime + 0.9);
  }

  // A quick upward-pitched "bloop" for clearing marbles off the board — reads
  // as an actual bubble pop rather than a percussive thud.
  function createNoiseBuffer(duration) {
    const length = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, length, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    return buffer;
  }

  function playPopSound(pitch = 1) {
    if (!isSoundOn || !isReady()) return;
    const now = audioCtx.currentTime;

    // The "bloop": a sine that rises quickly in pitch under a very fast
    // attack/decay envelope — the core of a bubble-pop sound.
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(500 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(1500 * pitch, now + 0.035);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.28, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.1);

    // A tiny high-frequency click right at the onset for a bit of "snap"
    const clickSource = audioCtx.createBufferSource();
    clickSource.buffer = createNoiseBuffer(0.012);
    const clickFilter = audioCtx.createBiquadFilter();
    clickFilter.type = 'highpass';
    clickFilter.frequency.setValueAtTime(4500, now);
    const clickGain = audioCtx.createGain();
    clickGain.gain.setValueAtTime(0.06, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.015);

    clickSource.connect(clickFilter);
    clickFilter.connect(clickGain);
    clickGain.connect(audioCtx.destination);
    clickSource.start(now);
    clickSource.stop(now + 0.02);
  }

  // --- Look sounds ---
  // The Flag marbles look plays the original pentatonic plinks for everything.
  // Every other look has its own merge sound, and a short, quiet tap of the
  // same material for drops and bumps, so the merges still stand out.
  function tone(freq, duration, volume, type = 'sine', delay = 0) {
    const now = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function noise(duration, cutoff, volume, filterType = 'lowpass', delay = 0) {
    const buffer = createNoiseBuffer(duration);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] *= Math.pow(1 - i / data.length, 3) * volume;
    const source = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    source.buffer = buffer;
    filter.type = filterType;
    filter.frequency.value = cutoff;
    source.connect(filter).connect(audioCtx.destination);
    source.start(audioCtx.currentTime + delay);
  }

  // A breath of noise that swells and fades while its pitch slides
  function swish(duration, from, to, volume) {
    const now = audioCtx.currentTime;
    const source = audioCtx.createBufferSource();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();
    source.buffer = createNoiseBuffer(duration);
    filter.type = 'bandpass';
    filter.Q.value = 0.9;
    filter.frequency.setValueAtTime(from, now);
    filter.frequency.exponentialRampToValueAtTime(to, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + duration * 0.6);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter).connect(gain).connect(audioCtx.destination);
    source.start(now);
  }

  // t: 0 for the smallest piece to 1 for the largest; bigger sounds lower.
  const LOOK_SOUNDS = {
    thunk(t) {
      noise(0.12, 900 - t * 500, 1);
      tone(140 - t * 65, 0.15, 0.35);
    },
    // A struck triangle: a high, long ring. Its overtones don't line up like a
    // musical note's, and each is doubled slightly off pitch so it shimmers.
    triangle(t) {
      const f = 2300 - t * 900;
      [[1, 1.3, 0.075], [1.42, 1.1, 0.05], [2.09, 0.9, 0.04], [2.83, 0.6, 0.025], [3.71, 0.3, 0.015]].forEach(([k, duration, volume]) => {
        tone(f * k, duration, volume);
        tone(f * k * 1.003, duration * 0.9, volume * 0.6);
      });
    },
    ding(t) {
      const f = 1320 - t * 700;
      tone(f, 0.7, 0.22);
      tone(f * 2.01, 0.4, 0.08);
      tone(f * 3.02, 0.2, 0.04);
    },
    // A soft wooden plunk, like a marimba, on the same scale as the marbles
    plunk(t) {
      const step = Math.round((1 - t) * 10);
      const f = noteFreq(12 + Math.floor(step / 5) * 12 + PENTATONIC_OFFSETS[step % 5]);
      tone(f, 0.5, 0.24);
      tone(f * 3.93, 0.08, 0.05);
    },
    // A card flicked onto the pile: a papery swish, then a light tap
    flick(t) {
      swish(0.11, 1500 - t * 500, 5200 - t * 1800, 0.75);
      noise(0.03, 2100 - t * 800, 0.9, 'bandpass', 0.1);
      tone(620 - t * 240, 0.05, 0.22, 'triangle', 0.1);
    }
  };

  // Drops and bumps. v: how hard, 0 to 1.
  const LOOK_TAPS = {
    thunk(t, v) {
      noise(0.05, 1100 - t * 500, 0.4 * v);
      tone(210 - t * 90, 0.07, 0.18 * v);
    },
    triangle(t, v) {
      const f = 2300 - t * 900;
      tone(f, 0.16, 0.09 * v);
      tone(f * 1.42, 0.1, 0.06 * v);
      noise(0.015, 3500, 0.08 * v, 'highpass');
    },
    ding(t, v) {
      tone(1320 - t * 700, 0.14, 0.15 * v);
      noise(0.03, 900, 0.4 * v);
    },
    plunk(t, v) {
      const step = Math.round((1 - t) * 10);
      tone(noteFreq(12 + Math.floor(step / 5) * 12 + PENTATONIC_OFFSETS[step % 5]), 0.16, 0.16 * v);
    },
    flick(t, v) {
      noise(0.03, 2100 - t * 800, 0.45 * v, 'bandpass');
      tone(620 - t * 240, 0.05, 0.14 * v, 'triangle');
    }
  };
  const TAP_COOLDOWN = 60; // ms, so a pile settling doesn't rattle
  let lastTapAt = 0;

  function playTap(tier, speed) {
    const tap = LOOK_TAPS[Game.looks.current().sound];
    if (!tap) { playZenTone(tier, speed); return; }
    const now = performance.now();
    if (!isSoundOn || now - lastTapAt < TAP_COOLDOWN || !isReady()) return;
    lastTapAt = now;
    const strength = Math.min(1, Math.max(0.3, speed / 10)) * (isShakingActive ? 0.35 : 1);
    tap(Math.min(1, tier / Math.max(1, Game.state.TIERS.length - 1)), strength);
  }

  function playMerge(tier) {
    const sound = LOOK_SOUNDS[Game.looks.current().sound];
    if (!sound) { playZenTone(tier + 2, 5, true); return; }
    if (!isSoundOn || !isReady()) return;
    sound(tier / Math.max(1, Game.state.TIERS.length - 1));
  }
  function playDrop(tier) {
    playTap(tier, Game.looks.current().sound ? 4 : 2);
  }
  function playBump(tier, speed) {
    playTap(tier, speed);
  }

  document.getElementById('sound-toggle').addEventListener('click', () => {
    setSound(!isSoundOn);
    Game.achievements.note('audio', { isSound: true, isOn: isSoundOn });
  });
  setSound(isSoundOn);

  function setShaking(value) {
    isShakingActive = value;
  }

  // An achievement: two soft notes, quieter than a merge and just after it.
  function playAward() {
    if (!isSoundOn || !isReady()) return;
    tone(784, 0.5, 0.07, 'sine', 0.18);
    tone(1175, 0.8, 0.06, 'sine', 0.32);
  }

  return { isSoundOn: () => isSoundOn, isMusicOn: () => isAmbientPlaying, initAudio, playZenTone, playAward, playMerge, playDrop, playBump, playPopSound, setShaking };
})();
