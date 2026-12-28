/* Light Force – Musik und Geräusche. Eigene Komposition, wird live im Browser erzeugt. */
const Ton = (() => {
  let AC, laut, mus, uhr, next = 0, step = 0, song = null, rausch;
  const lies = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
  const merke = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const S = { musik: lies('lg-musik', '1') === '1', ton: lies('lg-ton', '1') === '1' };
  function ac() {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)(); const c = AC.createDynamicsCompressor(); c.connect(AC.destination);
      laut = AC.createGain(); laut.gain.value = .5; laut.connect(c); mus = AC.createGain(); mus.gain.value = .4; mus.connect(c);
      rausch = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = rausch.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1;
    }
    if (AC.state === 'suspended') AC.resume();
  }
  const hz = m => 440 * 2 ** ((m - 69) / 12);
  function tone(f, t, d, type, v, to, ziel = laut) {
    const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .006); g.gain.setValueAtTime(v, t + d * .5); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(ziel); o.start(t); o.stop(t + d + .02);
  }
  function noise(t, d, v, f, type = 'highpass', ziel = laut) {
    const s = AC.createBufferSource(), q = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = rausch; s.loop = true; q.type = type; q.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(q).connect(g).connect(ziel); s.start(t, Math.random() * .5); s.stop(t + d);
  }
  // Melodie je Takt: "Ton:Länge in Sechzehnteln", 0 ist Pause
  const M = s => s.trim().split(/\s+/).map(x => x.split(':').map(Number));
  const MOLL = [0, 3, 7], DUR = [0, 4, 7];
  const SONGS = {
    stadt: { bpm: 138, bass: [40, 40, 36, 38, 40, 40, 45, 47], akk: [MOLL, MOLL, DUR, DUR, MOLL, MOLL, MOLL, DUR], lauf: [0, 0, 12, 0, 0, 7, 12, 10],
      mel: M(`71:3 76:3 79:2 78:4 76:2 74:2  76:6 71:2 67:4 71:4  72:3 76:3 79:2 83:4 79:4  81:3 78:3 74:2 78:8
        83:3 79:3 76:2 79:4 83:2 84:2  83:6 79:2 76:8  81:3 84:3 81:2 76:4 81:4  83:3 81:3 78:2 75:8`) },
    kampf: { bpm: 164, bass: [36, 36, 39, 41, 36, 36, 44, 43], akk: [MOLL, MOLL, DUR, MOLL, MOLL, MOLL, DUR, DUR], lauf: [0, 0, 0, 12, 0, 0, 10, 12],
      mel: M(`72:2 0:1 72:1 75:2 79:4 78:2 79:4  84:4 79:2 75:2 72:4 74:4  75:2 0:1 75:1 79:2 82:4 81:2 82:4  80:3 77:3 72:2 77:8
        84:2 0:1 84:1 87:2 84:4 82:2 79:4  84:6 86:2 87:4 91:4  92:4 87:2 84:2 80:4 84:4  83:3 79:3 74:2 83:4 86:4`) },
    wald: { bpm: 128, bass: [38, 38, 46, 41, 38, 43, 46, 45], akk: [MOLL, MOLL, DUR, DUR, MOLL, MOLL, DUR, DUR], lauf: [0, 12, 0, 7, 0, 12, 10, 7],
      mel: M(`74:4 77:4 81:3 79:3 77:2  76:4 77:4 74:8  82:4 81:4 77:3 74:3 77:2  79:4 77:4 72:8
        81:3 82:3 84:2 86:4 81:4  82:3 81:3 79:2 74:8  77:4 82:4 86:3 84:3 82:2  81:4 85:4 88:4 85:4`) },
    kampf2: { bpm: 172, bass: [41, 41, 42, 42, 41, 41, 49, 48], akk: [MOLL, MOLL, DUR, DUR, MOLL, MOLL, DUR, DUR], lauf: [0, 0, 12, 0, 0, 12, 0, 1],
      mel: M(`77:3 80:3 84:2 80:2 77:2 80:4  84:6 85:2 84:4 80:4  78:3 82:3 85:2 82:2 78:2 82:4  85:6 87:2 85:4 82:4
        89:3 87:3 84:2 80:4 84:4  89:2 0:2 89:2 0:2 87:4 84:4  85:4 80:4 77:4 80:4  79:4 82:4 84:4 88:4`) },
    eis: { bpm: 122, bass: [45, 45, 41, 43, 45, 48, 41, 40], akk: [MOLL, MOLL, DUR, DUR, MOLL, DUR, DUR, DUR], lauf: [0, 7, 12, 7, 0, 7, 12, 14],
      mel: M(`81:6 76:2 84:4 83:4  81:4 76:4 72:8  77:6 81:2 84:4 81:4  79:6 74:2 83:8
        81:3 84:3 88:2 86:4 84:4  83:4 79:4 76:8  77:3 81:3 84:2 89:4 88:4  86:4 83:4 80:8`) },
    wrack: { bpm: 112, bass: [43, 43, 39, 41, 43, 36, 39, 38], akk: [MOLL, MOLL, DUR, DUR, MOLL, MOLL, DUR, DUR], lauf: [0, 0, 7, 0, 12, 0, 7, 10],
      mel: M(`67:4 70:2 72:2 74:6 72:2  70:4 67:4 62:8  75:4 74:2 70:2 67:6 70:2  72:4 69:4 65:8
        79:4 77:2 74:2 70:4 74:4  75:4 72:4 67:8  70:4 75:4 79:4 77:4  78:4 74:4 69:8`) },
    vulkan: { bpm: 146, bass: [40, 41, 40, 38, 40, 41, 43, 47], akk: [MOLL, DUR, MOLL, MOLL, MOLL, DUR, DUR, DUR], lauf: [0, 0, 12, 0, 0, 12, 0, 7],
      mel: M(`76:2 76:2 79:4 76:4 71:4  77:2 77:2 81:4 77:4 72:4  79:3 83:3 88:2 86:4 83:4  81:4 77:4 74:8
        88:2 0:2 88:2 0:2 86:4 83:4  84:4 81:4 77:4 81:4  83:3 86:3 91:2 86:4 83:4  87:4 83:4 78:4 83:4`) },
    riese: { bpm: 150, bass: [38, 38, 34, 36, 38, 41, 43, 45], akk: [MOLL, MOLL, DUR, DUR, MOLL, DUR, DUR, DUR], lauf: [0, 0, 0, 7, 12, 0, 7, 12],
      mel: M(`74:6 69:2 74:4 77:4  81:8 79:4 77:4  82:6 77:2 74:4 82:4  84:8 79:8
        86:6 81:2 86:4 89:4  88:4 84:4 81:4 84:4  83:4 86:4 91:4 86:4  85:4 88:4 93:8`) },
    wueste: { bpm: 116, bass: [40, 40, 41, 40, 40, 45, 41, 40], akk: [DUR, DUR, DUR, DUR, DUR, MOLL, DUR, DUR], lauf: [0, 0, 7, 12, 0, 7, 12, 7],
      mel: M(`76:3 77:1 80:4 77:2 76:2 74:4  76:6 71:2 76:8  77:3 81:1 84:4 81:2 80:2 77:4  76:4 77:2 76:2 71:8
        80:3 81:1 83:4 84:2 83:2 80:4  81:4 84:4 88:4 84:4  86:2 84:2 83:2 81:2 80:4 77:4  76:12 0:4`) },
    schlucht: { bpm: 134, bass: [45, 43, 41, 43, 45, 48, 43, 40], akk: [MOLL, DUR, DUR, DUR, MOLL, DUR, DUR, DUR], lauf: [0, 12, 7, 12, 0, 12, 7, 12],
      mel: M(`81:4 84:2 86:2 88:4 84:4  86:4 83:2 79:2 83:8  81:4 77:2 81:2 84:4 89:4  88:6 86:2 83:8
        93:4 91:2 88:2 84:4 88:4  91:4 88:2 84:2 79:8  83:2 84:2 86:4 91:4 86:4  88:8 80:8`) },
    mine: { bpm: 124, bass: [37, 37, 38, 37, 33, 35, 37, 44], akk: [MOLL, MOLL, DUR, MOLL, DUR, DUR, MOLL, DUR], lauf: [0, 0, 12, 0, 7, 0, 12, 7],
      mel: M(`73:2 0:2 73:2 76:2 80:4 76:4  75:2 73:2 71:4 73:8  74:2 0:2 74:2 78:2 81:4 78:4  80:4 76:4 73:8
        85:4 83:2 81:2 80:4 76:4  83:4 78:4 75:8  76:2 80:2 85:4 83:2 80:2 76:4  75:4 72:4 80:8`) },
    sonne: { bpm: 140, bass: [38, 45, 43, 45, 47, 43, 45, 45], akk: [DUR, DUR, DUR, DUR, MOLL, DUR, DUR, DUR], lauf: [0, 7, 12, 7, 0, 7, 12, 16],
      mel: M(`74:4 78:2 81:2 86:6 81:2  85:4 83:2 81:2 76:8  79:4 83:2 86:2 91:6 86:2  88:4 85:4 81:8
        90:6 88:2 86:4 83:4  91:6 90:2 88:4 86:4  85:4 88:4 93:4 88:4  85:4 81:4 85:8`) },
    wkampf: { bpm: 152, bass: [40, 41, 40, 38, 45, 41, 40, 47], akk: [DUR, DUR, DUR, MOLL, MOLL, DUR, DUR, DUR], lauf: [0, 0, 12, 0, 7, 0, 12, 13],
      mel: M(`88:2 89:2 88:2 84:2 83:4 80:4  81:2 84:2 89:4 84:4 81:4  80:2 83:2 88:4 92:4 88:4  86:4 81:4 77:8
        93:3 91:3 89:2 88:4 84:4  89:3 88:3 84:2 81:4 77:4  76:2 80:2 83:2 88:2 92:4 88:4  87:4 83:4 90:8`) },
    prisma: { bpm: 126, bass: [41, 43, 45, 45, 41, 43, 48, 40], akk: [DUR, DUR, MOLL, MOLL, DUR, DUR, DUR, DUR], lauf: [0, 12, 7, 12, 0, 12, 7, 16],
      mel: M(`84:4 81:2 77:2 84:4 88:4  86:6 83:2 79:8  88:4 84:2 81:2 84:4 88:4  91:4 88:4 84:8
        89:4 88:2 84:2 81:4 84:4  86:4 91:2 90:2 91:8  88:2 91:2 96:4 91:4 88:4  87:4 83:4 80:8`) },
    spiegel: { bpm: 118, bass: [36, 44, 41, 43, 36, 44, 42, 43], akk: [MOLL, DUR, MOLL, DUR, MOLL, DUR, DUR, DUR], lauf: [0, 7, 12, 7, 0, 7, 13, 7],
      mel: M(`79:2 75:2 72:4 75:2 79:2 84:4  80:2 75:2 72:4 84:8  77:2 80:2 84:4 80:2 77:2 72:4  79:2 83:2 86:4 83:8
        87:2 84:2 79:4 84:2 79:2 75:4  84:2 80:2 75:4 87:8  78:2 82:2 85:4 90:4 85:4  83:4 79:4 74:8`) },
    sturm: { bpm: 156, bass: [38, 38, 46, 48, 38, 43, 46, 45], akk: [MOLL, MOLL, DUR, DUR, MOLL, MOLL, DUR, DUR], lauf: [0, 0, 12, 0, 0, 7, 12, 10],
      mel: M(`86:3 81:3 86:2 89:4 86:4  84:2 86:2 81:4 77:8  82:3 86:3 89:2 94:4 89:4  91:3 88:3 84:2 88:8
        93:4 89:2 86:2 89:4 93:4  94:4 91:4 86:8  86:2 89:2 94:4 93:2 91:2 89:4  88:4 85:4 93:8`) },
    herz: { bpm: 144, bass: [43, 38, 40, 36, 43, 38, 36, 38], akk: [DUR, DUR, MOLL, DUR, DUR, DUR, DUR, DUR], lauf: [0, 7, 12, 7, 0, 7, 12, 7],
      mel: M(`83:4 86:4 91:6 90:2  90:4 86:4 81:8  88:4 91:4 95:6 93:2  91:4 88:4 84:8
        91:3 93:3 95:2 98:4 95:4  93:4 90:4 86:8  84:4 88:4 91:4 96:4  95:2 93:2 90:4 93:8`) },
    pkampf: { bpm: 166, bass: [40, 40, 36, 38, 40, 43, 45, 47], akk: [MOLL, MOLL, DUR, DUR, MOLL, DUR, MOLL, DUR], lauf: [0, 0, 12, 0, 7, 0, 12, 10],
      mel: M(`88:2 0:1 88:1 91:4 88:2 83:2 79:4  83:3 86:3 88:2 91:8  84:2 88:2 91:4 96:4 91:4  90:3 86:3 81:2 90:8
        95:3 93:3 91:2 88:4 91:4  95:4 98:4 95:8  93:3 91:3 88:2 84:4 88:4  87:2 90:2 95:4 99:4 95:4`) },
    dunkel: { bpm: 158, bass: [37, 37, 45, 44, 37, 40, 42, 44], akk: [MOLL, MOLL, DUR, DUR, MOLL, DUR, MOLL, DUR], lauf: [0, 0, 0, 13, 12, 0, 7, 12],
      mel: M(`85:6 80:2 85:4 88:4  87:4 85:4 80:8  88:4 85:2 81:2 88:4 93:4  92:6 87:2 84:8
        97:4 92:2 88:2 92:4 97:4  95:4 92:4 88:8  90:4 93:4 97:4 93:4  92:3 96:3 99:2 104:8`) },
    halle: { bpm: 96, bass: [40, 36, 45, 47], akk: [MOLL, DUR, MOLL, DUR], lauf: [0, 7, 12, 7, 0, 7, 12, 7], sanft: true,
      mel: M(`64:6 71:6 67:4  67:6 72:6 76:4  72:6 69:6 76:4  75:12 71:4`) }
  };
  for (const s of Object.values(SONGS)) { let t = 0; s.at = {}; for (const [m, l] of s.mel) { if (m) s.at[t] = [m, l]; t += l; } s.len = t; }
  function takt() {
    if (!song) return; const s = SONGS[song], E = 60 / s.bpm / 4;
    if (next < AC.currentTime) next = AC.currentTime + .05;
    while (next < AC.currentTime + .3) {
      const p = step % s.len, bar = Math.floor(p / 16) % s.bass.length, q = p % 16, r = s.bass[bar], ch = s.akk[bar], n = s.at[p], dicht = Math.floor(step / s.len) % 2;
      if (n) { const f = hz(n[0]), d = n[1] * E; tone(f, next, d * .95, 'sawtooth', .06, 0, mus); tone(f * 1.007, next, d * .9, 'square', .05, 0, mus); if (dicht && !s.sanft) tone(f / 2, next, d * .8, 'square', .03, 0, mus); }
      if (q % 2 === 0) { const b = hz(r + s.lauf[q / 2]); tone(b, next, E * 1.7, 'triangle', .3, 0, mus); if (!s.sanft) tone(b, next, E * 1.1, 'sawtooth', .05, 0, mus); }
      tone(hz(r + 24 + ch[(q * 2 + bar) % 3] + (q % 8 > 4 ? 12 : 0)), next, E * .7, 'square', .018, 0, mus);
      if (!s.sanft) {
        if (q === 0 || q === 6 || q === 8 || (dicht && q === 11)) tone(140, next, .12, 'sine', .55, 40, mus);
        if (q === 4 || q === 12) { noise(next, .14, .22, 1600, 'highpass', mus); tone(220, next, .06, 'triangle', .2, 110, mus); }
        noise(next, .03, q % 4 === 2 ? .075 : .03, 8500, 'highpass', mus);
      }
      next += E; step++;
    }
  }
  function musik(name) { song = name; step = 0; clearInterval(uhr); if (!name || !S.musik) return; try { ac(); next = AC.currentTime + .08; uhr = setInterval(takt, 70); } catch (e) {} }
  const FX = {
    blatt: t => tone(980, t, .05, 'square', .04, 1240),
    lupe: t => { tone(1400, t, .5, 'triangle', .16, 220); noise(t, .35, .14, 5200); tone(1760, t + .04, .3, 'square', .05, 880); }, rang: t => [880, 1175, 1568].forEach((f, i) => tone(f, t + i * .05, .12, 'square', .07)),
    sprung: t => tone(230, t, .13, 'square', .08, 520), sprung2: t => { tone(420, t, .14, 'square', .08, 900); noise(t, .1, .1, 4000); }, feder: t => tone(180, t, .28, 'triangle', .3, 880), feuer: t => { tone(1100, t, .09, 'square', .05, 420); noise(t, .05, .08, 6000); }, schwung: t => noise(t, .11, .2, 2400, 'bandpass'), schwer: t => noise(t, .24, .34, 800, 'bandpass'),
    treffer: t => { noise(t, .08, .45, 1500, 'bandpass'); tone(210, t, .1, 'square', .15, 65); }, klirr: t => { tone(1900, t, .09, 'square', .07, 1300); noise(t, .06, .2, 5000); },
    wumms: t => { noise(t, .4, .55, 260, 'lowpass'); tone(105, t, .32, 'sawtooth', .28, 32); }, aua: t => tone(390, t, .2, 'sawtooth', .13, 120), husch: t => noise(t, .18, .2, 3600, 'bandpass'),
    wechsel: t => { tone(520, t, .07, 'square', .08); tone(780, t + .06, .1, 'square', .08); }, warn: t => { tone(880, t, .08, 'square', .09); tone(880, t + .12, .08, 'square', .09); },
    kraft: t => { tone(200, t, .3, 'sawtooth', .15, 900); noise(t, .3, .25, 1800, 'bandpass'); }, klirrtopf: t => { noise(t, .16, .3, 3000); tone(700, t, .08, 'triangle', .15, 240); },
    gut: t => [660, 880, 1320].forEach((f, i) => tone(f, t + i * .06, .1, 'square', .07)), schuss: t => tone(700, t, .16, 'square', .08, 180), ko: t => tone(300, t, .6, 'sawtooth', .15, 45),
    wandel: t => { [330, 415, 494, 659, 831, 988].forEach((f, i) => tone(f, t + i * .07, .35, 'sawtooth', .07)); noise(t, .7, .15, 4000); }, sieg: t => [523, 523, 523, 698, 659, 698, 880].forEach((f, i) => tone(f, t + [0, .12, .24, .36, .6, .72, .84][i], i === 6 ? .8 : .18, 'square', .1))
  };
  return { S, musik, spiel(n) { if (!S.ton || !FX[n]) return; try { ac(); FX[n](AC.currentTime); } catch (e) {} },
    schalte(k) { S[k] = !S[k]; merke('lg-' + k, S[k] ? '1' : '0'); if (k === 'musik') musik(song); }, halt(an) { if (AC) an ? AC.suspend() : AC.resume(); }, lies, merke };
})();
