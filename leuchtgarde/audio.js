/* Light Force – Musik und Geräusche. Eigene Komposition, wird live im Browser erzeugt. */
const Ton = (() => {
  let AC, laut, mus, uhr, next = 0, step = 0, song = null, rausch;
  const lies = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch (e) { return d; } };
  const merke = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const S = { musik: lies('lg-musik', '1') === '1', ton: lies('lg-ton', '1') === '1' };
  function ac() {
    if (!AC) {
      AC = new (window.AudioContext || window.webkitAudioContext)(); const c = AC.createDynamicsCompressor(); c.connect(AC.destination);
      laut = AC.createGain(); laut.gain.value = .5; laut.connect(c); mus = AC.createGain(); mus.gain.value = .32; mus.connect(c);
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
  /* Orchester: Jedes Instrument wird einmal im Hintergrund als Klangprobe berechnet, alle drei Halbtöne eine. Im Spiel laufen
     nur noch diese Proben, das hält Handys kühl. Alle Stücke klingen durch dieselbe große, dunkle Halle. */
  const RATE = 24000, KURVE = Float32Array.from({ length: 512 }, (_, i) => Math.tanh((i / 255.5 - 1) * 5)), PROBEN = {}; let rausch2;
  function werkstatt(c) { // baut die Klänge: t_ ein Ton mit Filter und Hüllkurve, r_ Rauschen, fall ein Trommelfell
    const F = (type, f, q, z) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(z); return b; }, G = (v, z) => { const g = c.createGain(); g.gain.value = v; g.connect(z); return g; };
    const orgel = c.createPeriodicWave(new Float32Array(17), Float32Array.from([0, 1, .7, .45, .5, 0, .3, 0, .32, 0, 0, 0, .12, 0, 0, 0, .1])), cemb = c.createPeriodicWave(new Float32Array(13), Float32Array.from([0, .6, .9, .7, .8, .5, .55, .35, .4, .2, .25, .15, .1]));
    const beben = c.createOscillator(), tiefe = c.createGain(); tiefe.gain.value = 9; beben.frequency.value = 5.1; beben.connect(tiefe); beben.start();
    if (!rausch2) { rausch2 = c.createBuffer(1, RATE, RATE); const d = rausch2.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    function t_(w, f, t, d, v, z, { an = .008, lp = 0, bis = 0, zupf = 0, cent = 0, vib = 0 } = {}) {
      const o = c.createOscillator(), g = c.createGain(), e = t + (zupf || d); typeof w === 'string' ? o.type = w : o.setPeriodicWave(w); o.frequency.value = f; o.detune.value = cent; if (vib) tiefe.connect(o.detune);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + an); if (zupf) g.gain.exponentialRampToValueAtTime(v * .001, e);
      if (lp) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.setValueAtTime(lp, t); if (bis) q.frequency.exponentialRampToValueAtTime(bis, t + Math.min(d, .9)); o.connect(q).connect(g); } else o.connect(g); g.connect(z); o.start(t); o.stop(e);
    }
    const r_ = (t, d, v, type, f, z, q = 1) => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = rausch2; s.loop = true; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0006, t + d); s.connect(F(type, f, q, g)); g.connect(z); s.start(t, Math.random() * .5); s.stop(t + d); };
    const fall = (t, a, b, d, v, z) => { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(a, t); o.frequency.exponentialRampToValueAtTime(b, t + d * .5); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(z); o.start(t); o.stop(t + d); };
    const saege = (f, t, d, v, z, cents, o) => { for (const cent of cents) t_('sawtooth', f, t, d, v, z, { ...o, cent }); };
    const stimmen = (f, t, d, v, z, an) => { const m = G(1, F('lowpass', 520, .6, G(.5, z))); for (const [q, w, u] of [[560, 3.5, 1.5], [900, 5, 1.2], [2500, 6, .3]]) m.connect(F('bandpass', q, w, G(u, z))); saege(f, t, d, v, m, [-13, 0, 12], { an, vib: 1 }); };
    return {
      horn: (f, t, d, z) => { saege(f, t, d, .19, z, [-7, 6], { an: .045, lp: 700, bis: 1700 }); t_('triangle', f / 2, t, d, .14, z, { an: .04 }); }, geige: (f, t, d, z) => saege(f, t, d, .19, z, [-9, 8], { an: .07, lp: 2300, vib: 1 }),
      chor: (f, t, d, z) => stimmen(f, t, d, .16, z, .08), orgel: (f, t, d, z) => { t_(orgel, f / 2, t, d, .19, z, { an: .015 }); t_(orgel, f, t, d, .17, z, { an: .015, cent: 5 }); },
      glocke: (f, t, d, z) => { for (const [m, v, l] of [[.5, .15, 2.6], [1, .3, 2.1], [2.41, .12, 1.1], [3.9, .07, .6]]) t_('sine', f * m, t, d, v, z, { zupf: l }); }, spieluhr: (f, t, d, z) => { t_('sine', f * 2, t, d, .27, z, { zupf: 1.1 }); t_('sine', f * 8.02, t, d, .05, z, { zupf: .25 }); t_('triangle', f, t, d, .14, z, { zupf: .8 }); },
      oboe: (f, t, d, z) => { t_('square', f, t, d, .14, z, { an: .03, lp: 1600, vib: 1 }); t_('sawtooth', f, t, d, .12, z, { an: .04, lp: 2100, cent: 7, vib: 1 }); }, cembalo: (f, t, d, z) => { t_(cemb, f, t, d, .22, z, { zupf: .7, lp: 3600 }); t_(cemb, f / 2, t, d, .16, z, { zupf: .8, lp: 2400 }); },
      synth: (f, t, d, z) => { t_('square', f, t, d, .12, z, { lp: 3000, bis: 1000 }); t_('sawtooth', f / 2, t, d, .17, z, { lp: 2400, bis: 800, cent: 9 }); }, harfe: (f, t, d, z) => t_('triangle', f, t, d, .2, z, { zupf: .55 }),
      bass: (f, t, d, z) => { t_('sawtooth', f, t, d, .17, z, { lp: 900, bis: 330 }); t_('square', f * 2.006, t, d, .06, z, { lp: 1100, bis: 420 }); t_('sine', f, t, d, .1, z); },
      gitarre: (f, t, d, z) => { const w = c.createWaveShaper(); w.curve = KURVE; w.connect(F('highpass', 95, .5, F('lowpass', 2700, .7, G(.2, z)))); [[1, -6], [1.5, 4], [2, 7]].forEach(([m, cent]) => t_('sawtooth', f * m, t, d, .28, w, { an: .004, cent })); },
      f_chor: (f, t, d, z) => stimmen(f, t, d, .075, z, .22), f_streich: (f, t, d, z) => saege(f, t, d, .07, z, [-9, 8], { an: .25, lp: 1050 }), f_orgel: (f, t, d, z) => t_(orgel, f, t, d, .08, z, { an: .05 }), f_drone: (f, t, d, z) => saege(f, t, d, .08, z, [-10, 9], { an: .4, lp: 520 }),
      gross: (f, t, d, z) => { fall(t, 130, 38, .3, .5, z); r_(t, .03, .16, 'lowpass', 1600, z); }, pauke: (f, t, d, z) => { fall(t, 118, 58, .5, .42, z); r_(t, .12, .22, 'lowpass', 650, z); }, klein: (f, t, d, z) => { r_(t, .2, .42, 'bandpass', 1400, z, .6); fall(t, 220, 130, .13, .28, z); },
      metall: (f, t, d, z) => { for (const [h, v] of [[317, .08], [523, .075], [871, .05]]) t_('square', h, t, .1, v, z, { zupf: .32, lp: 2800 }); r_(t, .06, .2, 'bandpass', 2600, z, 2); }, becken: (f, t, d, z) => r_(t, .05, .12, 'highpass', 6500, z), gong: (f, t, d, z) => { r_(t, 2.6, .22, 'bandpass', 900, z, .5); fall(t, 78, 36, 1.6, .36, z); }
    };
  }
  const LANG = { glocke: 2.7, spieluhr: 1.2, cembalo: .9, harfe: .6, gitarre: .6, gross: .4, pauke: .55, klein: .25, metall: .4, becken: .08, gong: 2.7 }, ZUPF = new Set(['glocke', 'spieluhr', 'cembalo', 'harfe', 'gross', 'pauke', 'klein', 'metall', 'becken', 'gong']);
  const dauer = k => LANG[k] || 4.1, probe = (k, m) => Math.round(m / 3) * 3;
  // Ein Sechzehntel eines Stücks. spiel(Instrument, Tonhöhe, Beginn, Dauer, Lautstärke, Hall) nimmt die Töne entgegen
  function schritt(s, step, t, spiel) {
    const E = 60 / s.bpm / 4, q = step % s.n, i = Math.floor(step / s.n), b = i % s.takte, lauf = Math.floor(i / s.takte) % 4, st = s.stufe(b), leise = lauf === 2 && b < s.takte / 2, voll = lauf % 2 === 1, akk = m => s.ton(st + m), tief = akk(0) > 42 ? akk(0) - 12 : akk(0);
    // Durchgang 1 nackt, 2 mit zweiter Stimme, 3 fällt in sich zusammen und baut sich wieder auf, 4 alles
    for (const [p, n, l] of s.M[b]) if (p === q) { spiel(lauf === 2 ? s.l2 : s.l1, s.ton(n), t, l * E * .95, 1, .5); if (voll && l > 1) spiel(s.l2, s.ton(n - (l > 3 ? 2 : 7)), t, l * E * .95, .5, .7); }
    const B = s.bass; if (B[q] !== '.' && !(leise && q)) { let l = 1; while (q + l < s.n && B[q + l] === '.') l++; if (leise) l = s.n; spiel('bass', tief + { 0: 0, 1: 1, 7: 7, o: 12 }[B[q]], t, l * E * .9, 1, .1); }
    if (s.git && s.git[q] === 'x' && !leise) { let l = 1; while (q + l < s.n && s.git[q + l] === '.') l++; spiel('gitarre', tief + 12, t, Math.min(l * E * .8, .5), 1, .15); }
    if (q === 0) { const d = s.n * E, f = 'f_' + s.flaeche; if (s.flaeche === 'drone') { spiel(f, s.ton(7), t, d, 1, .5); spiel(f, s.ton(11), t, d, .7, .5); if (voll || leise) spiel(f, akk(9), t, d, .8, .5); } else for (const m of [7, 9, 11]) spiel(f, akk(m), t, d, 1, .6); }
    if (s.arp === 'harfe' && q % 2 === 0) spiel('harfe', akk([7, 11, 14, 16, 14, 11, 9, 11][q / 2 % 8]), t, E, .75, .9); if (s.arp === 'glocken' && (q === 0 || q === 6 && voll)) spiel('glocke', akk(q ? 11 : 7), t, 1, .45, .9);
    const T = s.tr, an = (k, x) => T[k] && T[k][q] === 'x' && !(leise && x), wirbel = b === s.takte - 1 && q >= s.n - 4 && T.p;
    if (an('k')) spiel('gross', 0, t, 0, 1, .1); if (an('p') || wirbel) spiel('pauke', 0, t, 0, an('p') ? 1 : .6, .4); if (an('s', 1)) spiel('klein', 0, t, 0, 1, .4); if (an('m', 1)) spiel('metall', 0, t, 0, 1, .5);
    if (an('h', 1) && (voll || lauf === 3 || q % 4 === 0)) spiel('becken', 0, t, 0, 1, .1); if (step % (s.n * s.takte) === 0 && lauf !== 2) spiel('gong', 0, t, 0, 1, .8); // großer Gong am Anfang jedes Durchgangs
  }
  async function bereit(name) { // rechnet alle Klangproben aus, die ein Stück braucht und die noch fehlen
    const s = LIEDER[name], neu = []; for (let i = 0; i < s.n * s.takte * 4; i++) schritt(s, i, 0, (k, m) => { const p = probe(k, m), id = k + p; if (!PROBEN[id]) { PROBEN[id] = {}; neu.push([id, k, p]); } });
    if (neu.length) { let t = 0; const T = neu.map(([, k]) => { const a = t; t += dauer(k) + .05; return a; }), c = new OfflineAudioContext(1, Math.ceil(t * RATE), RATE), w = werkstatt(c); neu.forEach(([, k, p], i) => w[k](hz(p), T[i], dauer(k), c.destination));
      const fertig = c.startRendering().then(B => neu.forEach(([id, k], i) => { const n = Math.floor(dauer(k) * RATE), x = PROBEN[id].x = new AudioBuffer({ length: n, sampleRate: RATE }); x.copyToChannel(B.getChannelData(0).subarray(Math.floor(T[i] * RATE), Math.floor(T[i] * RATE) + n), 0); })); for (const [id] of neu) PROBEN[id].fertig = fertig; }
    const warte = new Set(); for (let i = 0; i < s.n * s.takte * 4; i++) schritt(s, i, 0, (k, m) => { const p = PROBEN[k + probe(k, m)]; if (!p.x) warte.add(p.fertig); }); await Promise.all(warte);
  }
  let hallBild;
  function orchester(c, ziel) {
    if (!hallBild || hallBild.sampleRate !== c.sampleRate) { const n = Math.floor(c.sampleRate * 2.4); hallBild = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = hallBild.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const q = i / n; y += (Math.random() * 2 - 1 - y) * (.5 - .42 * q); d[i] = y * (1 - q) ** 3.2; } } }
    const G = (v, z) => { const g = c.createGain(); g.gain.value = v; g.connect(z); return g; }, aus = G(1, ziel), halle = c.createConvolver(); halle.buffer = hallBild; halle.connect(G(.8, aus)); const tief = c.createBiquadFilter(); tief.type = 'highpass'; tief.frequency.value = 140; tief.connect(halle);
    const wege = {}, weg = n => wege[n] ||= (() => { const g = G(1, aus); g.connect(G(n, tief)); return g; })();
    return { aus, spiel(k, m, t, d, v, n) {
      const p = probe(k, m), B = PROBEN[k + p]?.x; if (!B) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = B; if (m !== p) s.playbackRate.value = 2 ** ((m - p) / 12); g.gain.setValueAtTime(v, t); s.connect(g).connect(weg(n)); s.start(t);
      if (!ZUPF.has(k)) { const e = Math.min(t + d, t + B.duration / s.playbackRate.value - .3), ab = k === 'gitarre' || k === 'bass' ? .04 : k.startsWith('f_') ? .28 : .12; g.gain.setValueAtTime(v, e); g.gain.linearRampToValueAtTime(0, e + ab); s.stop(e + ab + .02); }
    } };
  }
  let spielt = null;
  function takt() { if (!song || !spielt) return; const s = LIEDER[song]; if (next < AC.currentTime) next = AC.currentTime + .05; while (next < AC.currentTime + .35) { schritt(s, step++, next, spielt.spiel); next += 60 / s.bpm / 4; } }
  function musik(name) {
    if (name === song && spielt && S.musik) return; song = name; step = 0; clearInterval(uhr); const alt = spielt; spielt = null;
    if (alt) { const g = alt.aus.gain, t = AC.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + .7); setTimeout(() => alt.aus.disconnect(), 1500); }
    if (!name || !S.musik) return; try { ac(); } catch (e) { return; }
    bereit(name).then(() => { if (song !== name || spielt || !S.musik) return; spielt = orchester(AC, mus); next = AC.currentTime + .1; takt(); uhr = setInterval(takt, 70); }).catch(() => {});
  }
  const FX = {
    blatt: t => tone(980, t, .05, 'square', .04, 1240),
    lupe: t => { tone(1400, t, .5, 'triangle', .16, 220); noise(t, .35, .14, 5200); tone(1760, t + .04, .3, 'square', .05, 880); }, rang: t => [880, 1175, 1568].forEach((f, i) => tone(f, t + i * .05, .12, 'square', .07)),
    sprung: t => tone(230, t, .13, 'square', .08, 520), sprung2: t => { tone(420, t, .14, 'square', .08, 900); noise(t, .1, .1, 4000); }, feder: t => tone(180, t, .28, 'triangle', .3, 880), feuer: t => { tone(1100, t, .09, 'square', .05, 420); noise(t, .05, .08, 6000); }, schwung: t => noise(t, .11, .2, 2400, 'bandpass'), schwer: t => noise(t, .24, .34, 800, 'bandpass'),
    treffer: t => { noise(t, .08, .45, 1500, 'bandpass'); tone(210, t, .1, 'square', .15, 65); }, klirr: t => { tone(1900, t, .09, 'square', .07, 1300); noise(t, .06, .2, 5000); },
    wumms: t => { noise(t, .4, .55, 260, 'lowpass'); tone(105, t, .32, 'sawtooth', .28, 32); }, aua: t => tone(390, t, .2, 'sawtooth', .13, 120), husch: t => noise(t, .18, .2, 3600, 'bandpass'),
    wechsel: t => { tone(520, t, .07, 'square', .08); tone(780, t + .06, .1, 'square', .08); }, warn: t => { tone(880, t, .08, 'square', .09); tone(880, t + .12, .08, 'square', .09); },
    kraft: t => { tone(200, t, .3, 'sawtooth', .15, 900); noise(t, .3, .25, 1800, 'bandpass'); }, knarr: t => { tone(74, t, .5, 'sawtooth', .07, 58); tone(111, t + .12, .4, 'sawtooth', .05, 82); noise(t, .4, .04, 500, 'bandpass'); }, platsch: t => { noise(t, .28, .3, 900, 'bandpass'); noise(t + .05, .2, .16, 2600); tone(180, t, .16, 'sine', .16, 70); }, zisch: t => { noise(t, .4, .2, 6000); }, blase: t => { tone(420, t, .09, 'sine', .14, 900); }, schleuder: t => { tone(90, t, .7, 'sawtooth', .1, 240); noise(t, .7, .12, 700, 'bandpass'); }, klick: t => { tone(1500, t, .03, 'square', .07, 900); noise(t, .03, .12, 4000); }, blitz: t => { noise(t, .18, .22, 5200); tone(1300, t, .16, 'sawtooth', .08, 400); }, kuckuck: t => { tone(784, t, .13, 'triangle', .22, 770); tone(622, t + .17, .22, 'triangle', .22, 610); }, gong: t => { for (const [f, l] of [[98, 1.5], [196, 1.1], [293, .8], [466, .5]]) tone(f, t, l, 'triangle', .17, f * .985); noise(t, .06, .3, 900); }, gong2: t => { tone(392, t, .6, 'triangle', .2, 388); tone(988, t, .3, 'sine', .1, 980); noise(t, .03, .2, 3000); }, klirrtopf: t => { noise(t, .16, .3, 3000); tone(700, t, .08, 'triangle', .15, 240); },
    gut: t => [660, 880, 1320].forEach((f, i) => tone(f, t + i * .06, .1, 'square', .07)), schuss: t => tone(700, t, .16, 'square', .08, 180), ko: t => tone(300, t, .6, 'sawtooth', .15, 45),
    laden: t => { tone(70, t, 1.1, 'sawtooth', .09, 620); tone(140, t + .1, 1, 'triangle', .12, 1240); noise(t, 1.1, .08, 2400, 'bandpass'); }, einrast: t => { noise(t, .09, .3, 3200, 'bandpass'); tone(190, t, .16, 'square', .14, 90); tone(1180, t + .02, .22, 'triangle', .13, 1140); }, nova: t => { tone(120, t, 1.1, 'sine', .4, 30); tone(900, t, .8, 'sawtooth', .07, 90); noise(t, .9, .35, 900); [523, 784, 1047].forEach((f, i) => tone(f, t + .05 + i * .03, .8, 'triangle', .08)); },
    wandel: t => { [330, 415, 494, 659, 831, 988].forEach((f, i) => tone(f, t + i * .07, .35, 'sawtooth', .07)); noise(t, .7, .15, 4000); }, sieg: t => [523, 523, 523, 698, 659, 698, 880].forEach((f, i) => tone(f, t + [0, .12, .24, .36, .6, .72, .84][i], i === 6 ? .8 : .18, 'square', .1))
  };
  return { S, musik, klaenge: Object.keys(FX), get lied() { return song; }, orchester, schritt, bereit, vor(...namen) { if (S.musik) namen.reduce((p, n) => p.then(() => bereit(n)), Promise.resolve()).catch(() => {}); }, spiel(n) { if (!S.ton || !FX[n]) return; try { ac(); FX[n](AC.currentTime); } catch (e) {} },
    schalte(k) { S[k] = !S[k]; merke('lg-' + k, S[k] ? '1' : '0'); if (k === 'musik') musik(song); }, halt(an) { if (AC) an ? AC.suspend() : AC.resume(); }, lies, merke };
})();
