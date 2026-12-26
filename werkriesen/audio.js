/* Werkriesen – Musik und Geräusche. Eigene Komposition, wird live im Browser erzeugt. */
const Snd = (() => {
  let AC, out, mus, timer, next = 0, step = 0, song = null, bufs = {};
  const store = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const S = { music: store('wr-music', '1') === '1', sound: store('wr-sound', '1') === '1' };
  function ac() {
    if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); const c = AC.createDynamicsCompressor(); c.connect(AC.destination); out = AC.createGain(); out.gain.value = .55; out.connect(c); mus = AC.createGain(); mus.gain.value = .42; mus.connect(c); }
    if (AC.state === 'suspended') AC.resume(); return AC;
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function tone(f, t, d, type, v, to, dst = out) {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.setValueAtTime(v, t + d * .55); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(dst); o.start(t); o.stop(t + d + .02);
  }
  function noise(t, d, v, f, type = 'highpass', dst = out) {
    if (!bufs.n) { bufs.n = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = bufs.n.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; }
    const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = bufs.n; s.loop = true; q.type = type; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(q).connect(g).connect(dst); s.start(t, Math.random() * .5); s.stop(t + d);
  }
  // Melodie: [Tonhöhe oder 0 für Pause, Länge in Sechzehnteln]
  const SONGS = {
    kai: { bpm: 144, root: [45, 41, 48, 43, 45, 41, 38, 40], chord: [[0, 3, 7], [0, 4, 7], [0, 4, 7], [0, 4, 7], [0, 3, 7], [0, 4, 7], [0, 3, 7], [0, 4, 7]],
      mel: [[69, 3], [72, 3], [76, 2], [74, 2], [72, 2], [71, 4], [69, 3], [65, 3], [69, 2], [72, 6], [0, 2], [67, 3], [72, 3], [76, 2], [79, 4], [76, 4], [74, 3], [71, 3], [67, 2], [74, 8], [81, 3], [79, 3], [76, 2], [74, 2], [76, 2], [72, 4], [77, 3], [76, 3], [72, 2], [69, 8], [74, 2], [76, 2], [77, 4], [76, 2], [74, 2], [69, 4], [71, 3], [74, 3], [76, 2], [80, 8]] },
    duell: { bpm: 160, root: [38, 38, 46, 48, 38, 38, 43, 45], chord: [[0, 3, 7], [0, 3, 7], [0, 4, 7], [0, 4, 7], [0, 3, 7], [0, 3, 7], [0, 3, 7], [0, 4, 7]],
      mel: [[74, 6], [77, 2], [81, 6], [79, 2], [77, 4], [76, 4], [74, 6], [0, 2], [70, 3], [74, 3], [77, 2], [82, 6], [81, 2], [79, 3], [76, 3], [72, 2], [79, 8], [86, 4], [81, 2], [77, 2], [81, 6], [79, 2], [77, 2], [79, 2], [81, 4], [74, 8], [79, 3], [82, 3], [86, 2], [84, 2], [82, 2], [79, 4], [81, 3], [85, 3], [88, 2], [85, 8]] },
    werft: { bpm: 104, root: [45, 48, 41, 43], chord: [[0, 3, 7], [0, 4, 7], [0, 4, 7], [0, 4, 7]], mel: [[64, 6], [69, 6], [71, 4], [72, 6], [67, 6], [64, 4], [69, 6], [72, 6], [77, 4], [74, 12], [71, 4]], soft: true }
  };
  for (const s of Object.values(SONGS)) { let t = 0; s.at = {}; for (const [m, l] of s.mel) { if (m) s.at[t] = [m, l]; t += l; } s.len = t; }
  function tick() {
    if (!song) return; const s = SONGS[song], E = 60 / s.bpm / 4;
    if (next < AC.currentTime) next = AC.currentTime + .05;
    while (next < AC.currentTime + .3) {
      const p = step % s.len, bar = Math.floor(p / 16) % s.root.length, q = p % 16, r = s.root[bar], ch = s.chord[bar], n = s.at[p];
      if (n) { tone(hz(n[0]), next, n[1] * E * .92, 'square', .085, 0, mus); tone(hz(n[0]) * 1.006, next, n[1] * E * .9, 'sawtooth', .045, 0, mus); }
      if (s.soft ? q % 4 === 0 : q % 2 === 0) tone(hz(r - (q % 4 && !s.soft ? 0 : 12)), next, E * 1.8, 'triangle', .3, 0, mus);
      tone(hz(r + 24 + ch[q % 3]), next, E * .8, 'square', s.soft ? .018 : .026, 0, mus);
      if (!s.soft) { if (q % 8 === 0 || q === 10) tone(130, next, .13, 'sine', .55, 42, mus); if (q % 8 === 4) { noise(next, .13, .2, 1800, 'highpass', mus); tone(210, next, .07, 'triangle', .2, 120, mus); } noise(next, .03, q % 4 === 2 ? .08 : .035, 8000, 'highpass', mus); }
      next += E; step++;
    }
  }
  function music(name) { song = name; step = 0; clearInterval(timer); if (!name || !S.music) return; try { ac(); next = AC.currentTime + .08; timer = setInterval(tick, 70); } catch (e) {} }
  const FX = {
    sprung: t => tone(260, t, .14, 'square', .1, 560), schwung: t => noise(t, .1, .16, 2600, 'bandpass'), schwer: t => noise(t, .22, .3, 900, 'bandpass'),
    treffer: t => { noise(t, .09, .4, 1200, 'bandpass'); tone(190, t, .1, 'square', .16, 70); }, wumms: t => { noise(t, .35, .5, 300, 'lowpass'); tone(110, t, .3, 'sawtooth', .28, 34); },
    aua: t => tone(420, t, .22, 'sawtooth', .14, 130), platsch: t => { noise(t, .35, .3, 1100, 'bandpass'); tone(500, t, .2, 'sine', .15, 160); }, puff: t => { noise(t, .22, .25, 700, 'lowpass'); tone(320, t, .2, 'triangle', .16, 900); },
    gut: t => [72, 76, 79, 84].forEach((m, i) => tone(hz(m), t + i * .06, .12, 'square', .1)), wechsel: t => { tone(520, t, .06, 'square', .09); tone(780, t + .06, .09, 'square', .09); },
    spezial: t => { tone(180, t, .5, 'sawtooth', .18, 900); noise(t + .1, .5, .25, 2200, 'bandpass'); }, blitz: t => { noise(t, .4, .5, 1500, 'highpass'); tone(1400, t, .25, 'sawtooth', .16, 60); }, warn: t => { tone(880, t, .08, 'square', .09); tone(880, t + .14, .08, 'square', .09); },
    block: t => { tone(700, t, .12, 'square', .12, 480); noise(t, .06, .2, 4000); }, schritt: t => { tone(70, t, .1, 'sine', .4, 36); noise(t, .06, .1, 400, 'lowpass'); }, koppel: t => { noise(t, .2, .45, 2400, 'bandpass'); [45, 57, 64].forEach(m => tone(hz(m), t, .5, 'sawtooth', .11)); },
    horn: t => [45, 52].forEach(m => tone(hz(m), t, 1.3, 'sawtooth', .16)), sieg: t => [[69, 0], [72, 1], [76, 2], [81, 3], [79, 5], [81, 6]].forEach(([m, i]) => { tone(hz(m), t + i * .13, i === 6 ? .9 : .16, 'square', .13); tone(hz(m - 12), t + i * .13, i === 6 ? .9 : .16, 'triangle', .2); }),
    ende: t => [64, 62, 60, 57].forEach((m, i) => tone(hz(m), t + i * .22, .3, 'triangle', .22))
  };
  const fx = k => { if (!S.sound) return; try { ac(); FX[k](AC.currentTime + .005); } catch (e) {} };
  return { S, music, fx, toggle(k) { S[k] = !S[k]; save('wr-' + k, S[k] ? '1' : '0'); if (k === 'music') music(song); return S[k]; }, hold(h) { if (!AC) return; h ? AC.suspend() : AC.resume(); }, store, save };
})();
