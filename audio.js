// Original synthesized game-show sounds (Web Audio). No audio files, no copyrighted tunes.
const GameAudio = (() => {
  let ctx = null, master = null, muted = localStorage.getItem("jeopMuted") === "1";
  let thinkTimer = null, thinkGain = null, thinkOn = false;
  const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function init() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
    return true;
  }

  function tone(m, t, dur, type = "triangle", vol = 0.25, dest = master) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = midi(m);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.05);
  }

  function seq(notes, step, type, vol) { // notes: [midi|null, beats]
    let t = ctx.currentTime + 0.05;
    for (const [m, b] of notes) { if (m) tone(m, t, b * step * 0.95, type, vol); t += b * step; }
  }

  // Thinking music: looping 8-beat phrase, ~96 bpm, bass pulse + playful melody.
  const BEAT = 60 / 96;
  const MEL = [[72,1],[74,1],[76,1],[79,1],[77,1],[76,1],[74,2],[72,1],[74,1],[76,1],[81,1],[79,1],[77,1],[76,1],[74,1]];
  const BASS = [48,48,55,55,53,53,55,55];
  function think() {
    if (!init() || thinkOn) return;
    thinkOn = true;
    thinkGain = ctx.createGain(); thinkGain.gain.value = 1; thinkGain.connect(master);
    let next = ctx.currentTime + 0.1;
    const loop = () => {
      if (!thinkOn) return;
      while (next < ctx.currentTime + 1.5) {
        BASS.forEach((m, i) => { tone(m, next + i * BEAT, BEAT * 0.8, "sine", 0.35, thinkGain); tone(m, next + (i + 8) * BEAT, BEAT * 0.8, "sine", 0.35, thinkGain); });
        let t = next;
        for (const [m, b] of MEL) { tone(m, t, b * BEAT * 0.9, "triangle", 0.18, thinkGain); t += b * BEAT; }
        next += 16 * BEAT;
      }
    };
    loop(); thinkTimer = setInterval(loop, 400);
  }
  function stopThink() {
    thinkOn = false; clearInterval(thinkTimer);
    if (thinkGain && ctx) { const g = thinkGain; g.gain.cancelScheduledValues(ctx.currentTime); g.gain.setTargetAtTime(0, ctx.currentTime, 0.05); setTimeout(() => g.disconnect(), 400); }
    thinkGain = null;
  }

  const api = {
    unlock() { init(); },
    think, stopThink,
    pick() { if (init()) seq([[84, .5], [88, .5]], .07, "square", .08); },
    correct() { stopThink(); if (init()) seq([[72, 1], [76, 1], [79, 1], [84, 2.5]], .11, "triangle", .3); },
    wrong() { stopThink(); if (!init()) return; const t = ctx.currentTime; tone(46, t, .6, "sawtooth", .22); tone(45, t + .02, .6, "sawtooth", .22); },
    dailyDouble() { stopThink(); if (init()) seq([[67,1],[72,1],[76,1],[79,1],[84,1],[79,1],[84,1],[88,3]], .1, "square", .12); },
    fanfare() { stopThink(); if (init()) seq([[67,1],[67,1],[67,1],[72,3],[76,1],[79,3],[84,5]], .13, "triangle", .3); },
    toggle() {
      muted = !muted; localStorage.setItem("jeopMuted", muted ? "1" : "0");
      if (master) master.gain.value = muted ? 0 : 0.5;
      if (!muted) init();
      return muted;
    },
    isMuted: () => muted,
  };
  return api;
})();
