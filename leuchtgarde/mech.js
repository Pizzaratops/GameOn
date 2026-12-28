/* Light Force – Light Crystals, Kolox-Rüstung und die Mechs: jeder Kolox verwandelt sich und kämpft in einem Extra-Level gegen Schattenmechs */
'use strict';

/* ---------- Light Crystals: in jedem Level der Tiefsee fünf versteckt ---------- */
const KRIST = { // je Level: x, y. Hoch oben, hinter Kulissen oder über Abgründen
  1: [[865, 96], [1490, 104], [2440, -16], [3250, 98], [4320, 74]], 2: [[250, 92], [1200, -40], [2200, 56], [3200, 98], [4640, 88]], 3: [[640, 96], [1500, -4], [2300, 80], [3150, 92], [4750, 84]],
  4: [[500, 96], [1420, -30], [2210, 78], [3155, 92], [4950, 84]], 5: [[520, 96], [1700, -4], [2400, 78], [3200, 88], [5050, 84]]
};
const PREIS = 3, PANZERZEIT = 1200, BEUTEL = 12; // Kosten, Dauer in Schritten (20 Sekunden), so viele passen in die Tasche
let kristalle = klemm(Math.floor(+Ton.lies('lg-kristalle', 0)) || 0, 0, BEUTEL);
const vorrat = () => LAB.an ? BEUTEL : kristalle, panzerFrei = k => TEAM.includes(k) && istFrei(TEAM.indexOf(k) + 1);
const gepanzert = (k = G.held) => !!G.panzer && G.panzer.k === k && G.panzer.t > 0, blattHeld = () => gepanzert() && IMG[G.held + '_r'] ? G.held + '_r' : G.held;
function kristallStart(neu_) { G.panzer = null; if (neu_ || !G.kristWeg) G.kristWeg = new Set(); G.krist = (KRIST[V.n] || []).map(([x, y], i) => ({ x, y, i })).filter(q => !G.kristWeg.has(q.i)); }
function kristallTick() {
  const F = G.krist; if (F?.length) for (const p of TRUPP) if (wach(p)) for (const q of F) if (!q.weg && abs(q.x - p.x) < 28 && q.y > p.y - 112 && q.y < p.y + 12) {
    q.weg = 1; G.kristWeg.add(q.i); const c = HELD[TEAM[(V.n - 1) % 5]].g; if (!LAB.an) { kristalle = Math.min(BEUTEL, kristalle + 1); Ton.merke('lg-kristalle', kristalle); } Ton.spiel('gut'); Ton.spiel('lupe'); stern(q.x, q.y, c, 26); funken(q.x, q.y, c, 16, 4); G.fx.push({ k: 'ring', x: q.x, y: q.y, c, R: 40, t: 0, T: 16 });
    const n = G.kristWeg.size; sag('Light Crystal', n >= 5 ? 'Alle fünf in diesem Level gefunden!' : panzerFrei(p.held) && kristalle >= PREIS ? (touch ? 'Die Taste Rüstung ist bereit' : 'Genug für die Rüstung') : `${n} von 5 in diesem Level`);
  }
  if (F) G.krist = F.filter(q => !q.weg);
  if (G.panzer && --G.panzer.t <= 0) panzerAus(); else if (G.panzer && G.panzer.t === 180) sag('Die Rüstung lässt nach');
}
function panzerAus() { const k = G.panzer?.k; G.panzer = null; const p = TRUPP.find(p => p.held === k); if (!p) return; p.weiss = 6; Ton.spiel('klirrtopf'); for (let i = 0; i < 12; i++) G.fx.push({ k: 'p', x: p.x + rnd(-20, 20), y: p.y - rnd(20, 90), vx: rnd(-3, 3), vy: rnd(-4, -1), c: i % 2 ? HELD[k].c : HELD[k].g, t: 0, T: 34, g: .2, s: 4 }); }
function panzerAn() {
  if (G.cut || G.duell || G.panzer) return; const k = G.held; if (!panzerFrei(k)) { Ton.spiel('klirr'); return sag('Noch keine Rüstung', TEAM.includes(k) ? `Befreie zuerst ${BOSSE[LEVEL[TEAM.indexOf(k) + 1].boss].kurz}` : 'Nur Kaya, Ren, Mika, Bero und Suri tragen ihren Kolox'); }
  if (vorrat() < PREIS) { Ton.spiel('klirr'); return sag(`Dafür brauchst du ${PREIS} Light Crystals`, `Du hast ${vorrat()}. In Level 1 bis 5 sind je fünf versteckt.`); }
  if (P.st === 'ko' || P.st === 'weh' || P.st === 'dash') return; if (!LAB.an) { kristalle -= PREIS; Ton.merke('lg-kristalle', kristalle); }
  G.cut = { k: 'panzer', t: 0, held: k, b: LEVEL[TEAM.indexOf(k) + 1].boss }; P.vx = 0; Ton.spiel('wandel'); sag(BOSSE[G.cut.b].name, 'wird zur Rüstung');
}
function panzerSchnitt(c) {
  if (c.t === 44) { G.panzer = { k: c.held, t: PANZERZEIT }; G.hp[c.held] = Math.max(G.hp[c.held], 60); G.blitz = 14; wackel(7); Ton.spiel('kraft'); G.fx.push({ k: 'ring', x: P.x, y: P.y - 50, c: HELD[c.held].g, R: 110, t: 0, T: 20 }); for (const e of G.foes) if (e.st !== 'tot' && !ART[e.k].ranger && !ART[e.k].fest && !e.flug && abs(e.x - P.x) < 110) { e.st = 'fliegt'; e.t = 0; e.T = 20; e.vx = (sign(e.x - P.x) || 1) * 4; e.vy = -4; e.boden = false; } }
  if (c.t > 74) { G.cut = null; P.st = 'frei'; P.inv = Math.max(P.inv, 40); vergessen(); }
}
function panzerBild(c) { // der Kolox kreist heran, wird klein und legt sich um die Figur
  const t = c.t, h = HELD[c.held], x = P.x, y = P.y, k = klemm(t / 44, 0, 1), e = k * k * (3 - 2 * k), r = zyk(BILDER[c.b].frei, t, 30), s = 1 - .72 * e, bx = x - P.f * 300 * (1 - e) * cos(k * 2.6), by = y - 50 - 120 * sin(k * PI) * (1 - k * .4), g = zyk(BILDER[c.held].win, t, 48);
  C.globalAlpha = .5 * klemm(Math.min(t, 74 - t) / 12, 0, 1); C.fillStyle = '#04081a'; C.fillRect(G.camx - 20, G.camy - 20, W + 40, H + 40); C.globalAlpha = 1; schatten(x, y, 26);
  if (t < 44) { bild(c.held, g, x, y, P.f); C.save(); C.translate(R(bx), R(by)); C.scale(P.f * s, s); zb(C, t > 34 ? farbe(c.b, r, '#ffffff') : IMG[c.b], t > 34 ? 0 : r[0], t > 34 ? 0 : r[1], r[2], r[3], -r[4], r[3] / 2 - r[5] - 0, r[2], r[3]); C.restore(); for (let i = 0; i < 3; i++) { const a = t * .2 + i * 2.1, R_ = 70 * (1 - e) + 14; C.drawImage(kristallSprite(h.g), R(x + cos(a) * R_ - 8), R(y - 54 + sin(a) * R_ * .7 - 12), 16, 24); } }
  else { const q = klemm((t - 46) / 18, 0, 1), n = c.held + '_r', z = zyk(BILDER[n].win, t, 48); bild(n, z, x, y, P.f); if (q < 1) { C.save(); C.beginPath(); C.rect(x - 100, y - 150, 200, 150 * (1 - q)); C.clip(); bild(n, z, x, y, P.f, 1, '#ffffff'); C.restore(); C.fillStyle = h.g; C.fillRect(R(x - 44), R(y - 150 * q), 88, 3); } }
}
const KRSP = {};
function kristallSprite(c, b = 7, h = 11) { const k = c + b; if (KRSP[k]) return KRSP[k]; const q = document.createElement('canvas'); q.width = (b + 1) * 2 * HD; q.height = (h + 1) * 2 * HD; const x = q.getContext('2d'); x.scale(HD, HD); kristallBild(x, b + 1, h + 1, b, h, c); return KRSP[k] = q; }
function kristalleBild() { for (const q of G.krist || []) if (abs(q.x - G.camx - 240) < 270) { const c = HELD[TEAM[(V.n - 1) % 5]].g, y = q.y + sin(G.t * .06 + q.i) * 3, s = kristallSprite(c); C.globalAlpha = .22 + .1 * sin(G.t * .08 + q.i); C.fillStyle = c; C.beginPath(); C.arc(q.x, y, 15, 0, 7); C.fill(); C.globalAlpha = 1; C.drawImage(s, R(q.x - 8), R(y - 12), 16, 24); if ((G.t + q.i * 40) % 90 < 10) { C.fillStyle = '#ffffff'; const d = 5 - abs((G.t + q.i * 40) % 90 - 5); C.fillRect(R(q.x - d), R(y - 5), 2 * d, 1); C.fillRect(R(q.x) - .5, R(y - 5 - d), 1, 2 * d); } } }
function kristallAnzeige() { // Vorrat neben den Kraftbalken, darunter die Laufzeit der Rüstung
  const f = panzerFrei(G.held), n = vorrat(); if (V.n <= 5 || n || G.panzer) { const x = G.waffe ? 232 : 172, voll = f && n >= PREIS && !G.panzer; C.drawImage(kristallSprite(voll && G.t % 40 < 20 ? '#ffffff' : HELD[TEAM[(V.n - 1) % 5]].g, 5, 8), x, 15, 12, 18); C.font = '10px "Pixelify Sans", monospace'; C.textBaseline = 'middle'; C.fillStyle = '#050b1e'; C.fillText(n, x + 15, 26); C.fillStyle = voll ? '#ffc24a' : '#e8f2ff'; C.fillText(n, x + 14, 25); }
  if (G.panzer) { const h = HELD[G.panzer.k]; if (G.panzer.t > 180 || G.t % 16 < 10) balken(47, 41, 112, 3, G.panzer.t / PANZERZEIT, h.g, '#ffffff'); }
  const an = f && !G.panzer && !G.cut && n >= PREIS; document.body.classList.toggle('panzerbar', !!an);
}

/* ---------- Die fünf Mechs ---------- */
const MECH = { // Reichweite und Schaden je Schlag, v: Tempo, kraft: eigene Fähigkeit für halbe Kraft
  hai: { held: 'kaya', art: 'Hammer-Mech', v: 2, hp: 1000, weit: [104, 96, 118], dmg: [36, 38, 74], z: 1, kraft: 'Bebenhammer', wort: 'Kriegshammer' },
  fang: { held: 'ren', art: 'Klingen-Mech', v: 2.5, hp: 900, weit: [92, 104, 100], dmg: [24, 26, 52], z: .7, kraft: 'Klingensturm', wort: 'zwei Armklingen' },
  narwal: { held: 'mika', art: 'Lanzen-Mech', v: 2.2, hp: 940, weit: [126, 84, 118], dmg: [34, 30, 60], z: .9, kraft: 'Bohrlanze', wort: 'Lanze und Schild' },
  krabbe: { held: 'bero', art: 'Scheren-Mech', v: 1.7, hp: 1250, weit: [92, 98, 100], dmg: [40, 44, 82], z: 1.15, kraft: 'Kernstrahl', wort: 'zwei Riesenscheren' },
  rochen: { held: 'suri', art: 'Schwingen-Mech', v: 2.4, hp: 880, weit: [110, 92, 114], dmg: [28, 30, 58], z: .8, kraft: 'Sichelregen', wort: 'Doppelgleve und Schwingen' }
};
const MB = { a: [8, 6, 9], b: [9, 6, 10], c: [14, 7, 17] }; // ausholen, treffen, erholen; mal z
const MECHLV = { // Wellen: [ab x, [Gegner]]. s_ sind Schattenmechs, die Zahl dahinter ist ihr Anteil Kraft. Zuletzt kommt das dunkle Gegenstück
  1: { name: 'Hammrak erwacht', w: [[300, ['fahl', 'fahl', 'stecher', 'fahl', 'stecher']], [780, ['turm', 'fahl', 'fahl', 'schleuder', 'qualle']], [1260, ['turm', 'turm', 'stecher', 'stecher', 'fahl', 'qualle']]], hp: 2100 },
  2: { name: 'Klingen im Korallenwald', w: [[300, ['fahl', 'stecher', 'schleuder', 'fahl', 'qualle']], [780, ['s_hai .4', 'fahl', 'fahl']], [1260, ['turm', 'turm', 'schleuder', 'schleuder', 'qualle', 'qualle']]], hp: 2350 },
  3: { name: 'Zwei Lieder im Eis', w: [[300, ['turm', 'stecher', 'stecher', 'qualle', 'qualle']], [780, ['s_fang .45', 'schleuder', 'schleuder']], [1260, ['turm', 's_hai .35', 'fahl', 'fahl', 'fahl']]], hp: 2600 },
  4: { name: 'Schrott und Schatten', w: [[300, ['turm', 'turm', 'fahl', 'fahl', 'schleuder']], [780, ['s_narwal .5', 'qualle', 'qualle']], [1260, ['s_fang .35', 's_hai .35']]], hp: 2950 },
  5: { name: 'Der fünfte Flügel', w: [[300, ['turm', 's_krabbe .4', 'stecher', 'stecher']], [780, ['s_narwal .35', 's_fang .35', 'qualle']], [1260, ['turm', 'turm', 's_hai .45', 'schleuder', 'schleuder']]], hp: 3300 }
};
const MLEN = 2260, MBOSS = 1780, mechFrei = n => LAB.an || +Ton.lies('lg-mech' + n, 0) > 0, alleMechs = () => [1, 2, 3, 4, 5].every(mechFrei), duellFrei = r => alleFrei(r) && (r > 1 || alleMechs() || +Ton.lies('lg-duell1', 0) > 0);
Object.assign(SZENEN, {
  mech1: { titel: 'Etwas in Hammrak', level: 1, z: [['kaya', 'Hammrak, halt mal still. Da ist ein Spalt in deinem Panzer. Und dahinter ist ein Sitz?'], ['ren', 'Er ist nicht nur ein Wächter. Er kann sich verwandeln.'], ['mika', 'Mit genug Light Crystals trägst du ihn sogar als Rüstung.'], ['bero', 'Gut so. Da vorne steht nämlich etwas, das aussieht wie er. Nur ohne Licht.'], ['kaya', 'Hammrak, verwandeln!']] },
  mech2: { titel: 'Das dunkle Gegenstück', level: 2, z: [['ren', 'Der Schattenmech war aus trüben Splittern gebaut. Jemand hat Hammrak nachgemacht.'], ['suri', 'Dann wartet hier auch einer, der aussieht wie Fangor.'], ['ren', 'Soll er. Fangor, zeig ihm das Original.']] },
  mech3: { titel: 'Zwei Lieder', level: 3, z: [['mika', 'Narvox singt wieder klar. Aber hört ihr das Echo?'], ['kaya', 'Das ist kein Echo. Das ist sein Schatten.'], ['mika', 'Dann singen wir lauter.']] },
  mech4: { titel: 'Die Werkstatt', level: 4, z: [['bero', 'Zwischen den Wracks liegen Panzerplatten. Hier werden die Schattenmechs gebaut.'], ['ren', 'Und an den Werkbänken klebt schon wieder Rost.'], ['bero', 'Krabrok, wir räumen auf.']] },
  mech5: { titel: 'Der letzte Schatten', level: 5, z: [['suri', 'Vier Schatten sind zerbrochen. Der fünfte gehört mir.'], ['kaya', 'Danach hat jeder von uns einen Mech. Und dann ...'], ['suri', 'Dann verbinden wir sie. Mantaris, flieg!']] }
});
let M; const mechBlatt = e => (e.sch ? 's_' : 'm_') + e.k, brauchtMech = n => { const L = LEVEL[n], s = new Set([L.bild.himmel, L.bild.fern, L.bild.mitte, L.bild.boden, 'teile', 'teile2', 'teile3', 'fahl', 'stecher', 'schleuder', 'qualle', L.boss, 'm_' + L.boss, 's_' + L.boss, ...TEAM]); for (const [, F] of MECHLV[n].w) for (const f of F) if (f[1] === '_') s.add(f.split(' ')[0]); if (L.decke) s.add(L.decke === true ? 'decke' : L.decke); return [...s]; };
/* n: Level. direkt: gleich zum Schattenmech. o.mech: anderer Mech (nur in den Entwickler-Optionen) */
function mechStart(n, direkt = false, o = {}) { mitBildern([...brauchtMech(n), ...(o.mech ? ['m_' + o.mech, o.mech] : []), ...(o.gegen ? ['s_' + o.gegen] : [])], () => { const f = () => mechLos(n, direkt, o); direkt ? f() : szene('mech' + n, f); }); }
function mechLos(n, direkt, o = {}) {
  grau(0); ebene(n); const b = o.mech || V.boss, S = MECH[b]; Object.assign(G, { an: true, t: 0, zeit: 0, stopp: 0, wackel: 0, fx: [], foes: [], shots: [], items: [], boss: null, lock: null, cut: null, duell: null, panzer: null, krist: [], camx: 0, camy: 0, blitz: 0, serie: 0, serieT: 0, msgT: 0, energie: 100, leer: 0, ruf: 0, waffe: null, plat: [], feder: [], gefahr: [], blase: [], lupe: 0, lupeN: 0, stil: 0, held: S.held });
  SEG = [[-60, MLEN + 60]]; LEN = MLEN; BOSSX = MBOSS; GEFAHR = []; PLAT = []; DEKO = V.DEKO.filter(d => d[0] < MLEN); TRUPP = []; halt = EIN[0].halt; neu = EIN[0].neu; P = { i: 0, held: S.held, x: 100, y: GY, f: 1, st: 'frei', t: 0, vx: 0 };
  const x = direkt ? MBOSS + 120 : 120, hp = Math.round(S.hp * (1 + .06 * hat('panzer'))); M = G.mech = { n, o, direkt, ph: direkt ? 'kampf' : 'ankunft', t: 0, welle: direkt ? 3 : 0, E: [], tot: [], A: { k: b, x, y: GY, vx: 0, vy: 0, f: 1, hp, max: hp, st: 'frei', t: 0, inv: 0, cd: 0, anim: 0, weiss: 0, pi: 0, pn: 'idle', bild: ['idle', 0] } };
  for (const id of ['gegner', 'serie', 'tip', 'wer']) $(id).textContent = ''; $('wer').style.color = HELD[S.held].c; document.body.classList.remove('panzerbar'); G.camx = klemm(x - 200, 0, LEN - W); schliess(); sag(''); Ton.musik(V.musik); Ton.vor(V.bossmusik); if (direkt) { $('wer').textContent = BOSSE[b].name; }
}
const mechZ = (e, n) => MB[n].map(v => Math.max(2, Math.round(v * MECH[e.k].z * (e.sch ? 1.9 : 1))));
function mechPose(e) { // wie bei den Riesen: Schläge laufen Stand, ausgeholt (2), getroffen (5), zurück (8)
  const [n, i] = e.bild; if (SCHWUNG[n]) { if (e.pn !== n) { e.pn = n; e.pi = 0; } const z = i ? 5 : 2; e.pi = e.pi > z ? z : Math.min(z, e.pi + (i ? 1.3 : e.sch ? .16 : .42)); return; }
  if (SCHWUNG[e.pn] && ['idle', 'lauf', 'block'].includes(n) && e.pi < 8) { e.pi = Math.max(5, e.pi) + .9; if (e.pi < 8) return; }
  if (e.pn !== n) { e.pn = n; e.pi = 0; } else e.pi += n === 'win' && e.pi >= 2 ? .05 : n === 'hurt' ? .16 : .3;
}
function mechRahmen(e) { const S = BILDER[mechBlatt(e)], p = e.pn, F = S[p]; if (e.wandel !== undefined) return S.wandel[klemm(Math.round(e.wandel * (S.wandel.length - 1)), 0, S.wandel.length - 1)]; if (p === 'idle') return zyk(F, e.anim, 48); if (p === 'lauf') return zyk(F, e.x * e.f, 74); if (p === 'win' && e.pi >= 2) return F[2 + Math.floor(e.pi * 1.2) % 2]; return F[klemm(Math.round(e.pi), 0, F.length - 1)]; }
const mechBogen = (e, n, R, th, col) => { const b = { a: [176, 0, .34, -72], b: [170, 10, .3, -68], c: [130, -44, 1, -66] }[n]; G.fx.push({ k: 'spur', e, dx: 8, dy: b[3], R, a0: b[0], a1: b[1], sy: b[2], th, col, f: e.f, t: 0, T: 10 }); };

/* ---------- Ablauf ---------- */
function mechTick() {
  const { A } = M; M.t++; A.anim++; if (A.weiss > 0) A.weiss--; if (A.inv > 0) A.inv--; if (G.leer > 0) G.leer--; mechAblauf(); if (!G.mech || G.menu) return; mechPose(A); for (const e of M.E) if (e.sch) mechPose(e);
  const a = G.lock ? G.lock[0] : 0, b = (G.lock ? G.lock[1] : LEN) - W; G.camx += (klemm(A.x - W / 2 + A.f * 30, a, b) - G.camx) * .09; G.camy += (klemm((A.y - 190) * .5, -40, 0) - G.camy) * .1; P.x = A.x; P.y = A.y;
}
function mechAblauf() {
  const { A } = M, t = M.t, h = HELD[MECH[A.k].held];
  if (M.ph === 'ankunft') { // der Kolox kommt geflogen und verwandelt sich
    A.x = 120; if (t === 10) sag(BOSSE[A.k].name); if (t === 64) { Ton.spiel('wandel'); G.fx.push({ k: 'saeule', x: A.x, y: GY, c: h.g, t: 0, T: 16 }); } if (t >= 64 && t < 160) { A.wandel = klemm((t - 72) / 78, 0, 1); if (t % 9 === 0) { funken(A.x + rnd(-40, 40), GY - rnd(20, 110), h.g, 7, 3); Ton.spiel('klirr'); } }
    if (t > 70 && t < 150 && ['hit', 'jump'].some(frisch)) M.t = 150; if (t === 160) { delete A.wandel; G.blitz = 16; wackel(10); Ton.spiel('wumms'); Ton.spiel('kraft'); staub(A.x, GY, 22); G.fx.push({ k: 'ring', x: A.x, y: GY - 60, c: h.g, R: 150, t: 0, T: 24 }); sag(BOSSE[A.k].name, MECH[A.k].art + ' von ' + h.name[0] + h.name.slice(1).toLowerCase()); }
    A.bild = t >= 160 ? ['win', 0] : ['idle', 0]; if (t > 236) { M.ph = 'kampf'; M.t = 0; A.st = 'frei'; vergessen(); $('wer').textContent = BOSSE[A.k].name; sag(MECHLV[M.n].name, 'Extra-Level ' + M.n); } return;
  }
  if (M.ph === 'sieg') {
    const B = M.B; G.lupe = 0; for (const e of M.E) { if (e.weiss > 0) e.weiss--; if (e !== B) e.t++; } if (t < 110 && t % 9 === 0) { stern(B.x + rnd(-40, 40), B.y - rnd(10, 110), '#c25aff', 26); funken(B.x + rnd(-34, 34), B.y - rnd(10, 100), '#e0b0ff', 12, 5); wackel(5); Ton.spiel('treffer'); } B.bild = t < 70 ? ['hurt', 0] : ['ko', 0]; if (t === 70) { wackel(12); Ton.spiel('wumms'); staub(B.x, GY, 22); }
    if (t === 118) { G.blitz = 22; B.weg = 1; Ton.spiel('sieg'); for (let i = 0; i < 30; i++) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: GY - rnd(5, 60), vx: rnd(-4, 4), vy: rnd(-6, -1), c: i % 3 ? '#7a4ab0' : '#c25aff', t: 0, T: 50, g: .16, s: 4 }); sag('SCHATTEN ZERBROCHEN', BOSSE[A.k].kurz + ' und ' + h.name[0] + h.name.slice(1).toLowerCase() + ' sind eins'); G.msgT = 300; }
    if (A.y < GY) { A.vy += .42; A.y = Math.min(GY, A.y + A.vy); } A.bild = t > 104 ? ['win', 0] : ['idle', 0]; if (t > 290) mechGewonnen(); return;
  }
  if (M.ph === 'aus') { A.bild = ['ko', 0]; if (t > 100) mechVerloren(); return; }
  if (M.sturm) return mechSturm();
  if (!lupeRuht()) G.zeit++; if (G.serieT > 0 && --G.serieT === 0) { G.serie = 0; serieZeig(); }
  mechHeld(A); if (M.ph !== 'kampf' || M.sturm) return; const ruht = lupeRuht(); if (G.lupe > 0) { G.lupe--; G.lupeN = ruht ? G.lupeN + 1 : 0; } if (ruht) { mechSchuesse(true); return; }
  mechWellen(A); for (const e of M.E) { if (e.sch) schattenTick(e, A); else (e.k === 'turm' ? turmTick : kleinTick)(e, A); if (M.ph !== 'kampf') return; } M.E = M.E.filter(e => !(e.st === 'tot' && e.t > (e.sch ? 90 : 50)));
  for (const e of M.E) if (e.sch && e.st !== 'tot') { const n = abs(A.x - e.x); if (n < 62 && A.y > GY - 50 && e.y > GY - 50 && A.st !== 'dash' && A.st !== 'kraft') { const s = sign(A.x - e.x) || -1, d = (62 - n) / 2; A.x += s * d; e.x -= s * d; } }
  mechRand(A); mechSchuesse();
}
const mechRand = e => { const [a, b] = G.lock || [0, LEN]; e.x = klemm(e.x, a + 34, b - 34); };
function mechNeu(f, x) {
  const [k, q] = f.split(' '), n = M.n; if (k[1] === '_') { const b = k.slice(2), hp = Math.round((1350 + n * 150) * (+q || 1)); const e = { sch: 1, k: b, x, y: -170, vx: 0, vy: 2, f: -1, hp, max: hp, halt: 170, st: 'faellt', t: 0, warte: 50, anim: 0, weiss: 0, pn: 'jump', pi: 0, bild: ['jump', 0] }; M.E.push(e); return e; }
  const e = { k, x, y: k === 'qualle' ? 96 : k === 'turm' ? GY : GY, vx: 0, vy: 0, f: -1, hp: k === 'turm' ? 190 + n * 20 : k === 'qualle' ? 40 : 24, st: 'geht', t: Math.floor(rnd(0, 60)), anim: rnd(0, 50), warte: rnd(40, 140), weiss: 0, ph: rnd(0, 6), wuchs: k === 'turm' ? 0 : 1 }; e.max = e.hp; M.E.push(e); return e;
}
function mechWellen(A) {
  const L = MECHLV[M.n], w = L.w[M.welle], lebt = M.E.some(e => e.st !== 'tot');
  if (!G.lock) { if (w && A.x > w[0] + 150) { G.lock = [w[0], w[0] + W]; let i = 0, m = 0; for (const f of w[1]) mechNeu(f, f[1] === '_' ? w[0] + 380 - m++ * 250 : f === 'turm' ? w[0] + (i++ ? 60 : 420) : w[0] + W + 30 + i++ * 34); sag(w[1].some(f => f[1] === '_') ? 'Schattenmech!' : 'Achtung!', w[1].some(f => f[1] === '_') ? 'Aus trüben Splittern gebaut' : FAHL() + ' greift an'); Ton.spiel('warn'); }
    else if (!w && !M.B && A.x > MBOSS + 60) { G.lock = [MBOSS, MBOSS + W]; const b = M.o.gegen || V.boss; M.B = mechNeu('s_' + b, MBOSS + 370); M.B.hp = M.B.max = Math.round(L.hp * (M.o.leicht || 1)); M.B.halt = 230; M.B.boss = 1; Ton.musik(V.bossmusik); sag('SCHATTEN-' + BOSSE[b].name, 'Dein dunkles Gegenstück'); } }
  else if (!M.B && !lebt) { G.lock = null; M.welle++; M.stand = { welle: M.welle, x: A.x, hp: A.hp }; G.pfeil = 200; sag('Weiter!'); Ton.spiel('gut'); A.hp = Math.min(A.max, A.hp + A.max * .15); funken(A.x, A.y - 70, '#6ae08a', 14, 3); }
  if (G.pfeil > 0) G.pfeil--;
}

/* ---------- Dein Mech ---------- */
function mechSchlag(A, n) { A.st = 'schlag'; A.n = n; A.t = 0; A.folge = 0; A.opfer = new Set(); A.bild = [n, 0]; const l = (halt.right ? 1 : 0) - (halt.left ? 1 : 0); if (l) A.f = l; }
function mechFlaeche(x0, x1, y0, y1, dmg, o = {}) { // Schaden an allem in der Fläche
  let ja = 0; dmg *= 1 + .1 * hat('klingen'); for (const e of M.E) { if (e.st === 'tot' || e.st === 'faellt' || o.opfer?.has(e)) continue; const w = e.sch ? 30 : e.k === 'turm' ? 18 : 10, h = e.sch ? 118 : e.k === 'turm' ? 74 : e.k === 'qualle' ? 26 : 44, y = e.k === 'qualle' ? e.y + 14 : e.y; if (e.x + w < x0 || e.x - w > x1 || y < y0 || y - h > y1) continue; o.opfer?.add(e); mechTrifft(e, dmg, o); ja++; if (M.ph !== 'kampf') return ja; }
  for (const s of G.shots) if (s.von === 'boese' && s.k === 'kugel' && s.x > x0 && s.x < x1 && s.y > y0 && s.y < y1) { s.t = s.T; funken(s.x, s.y, '#ff4a6a', 8); }
  if (ja) { G.serie += ja; G.serieT = 110; serieZeig(); G.stopp = Math.max(G.stopp, o.schwer ? 7 : o.leise ? 1 : 3); wackel(o.schwer ? 7 : 2); if (!o.kraft) G.energie = Math.min(300, G.energie + 3 + ja * 2 * (1 + .2 * hat('speicher'))); } return ja;
}
function mechTrifft(e, dmg, o) {
  const { A } = M, r = sign(e.x - A.x) || A.f, g = HELD[MECH[A.k].held].g; e.weiss = 5; if (e.sch) { const off = e.st === 'weh' || e.st === 'ruht'; dmg *= off ? 1.25 : 1; e.hp -= dmg; stern(e.x - r * 18, e.y - rnd(50, 90), g, o.schwer ? 34 : 22); funken(e.x - r * 14, e.y - 70, g, 10, 4); Ton.spiel(o.schwer ? 'wumms' : 'treffer');
    if (e.hp <= 0) { e.hp = 0; e.st = 'tot'; e.t = 0; e.vx = r * 2; if (e === M.B) { M.ph = 'sieg'; M.t = 0; M.sturm = 0; A.wandel = undefined; delete A.wandel; for (const q of M.E) if (q !== e && q.st !== 'tot') { q.st = 'tot'; q.t = 0; } G.shots = []; G.stopp = 26; e.y = GY; Ton.musik(null); loslassen(); } else { Ton.spiel('ko'); G.stopp = 12; G.energie = Math.min(300, G.energie + 60); } return; }
    e.halt -= dmg * (o.schwer ? 1.5 : 1); if (e.halt <= 0 && e.st !== 'weh') { e.halt = e.boss ? 230 : 170; e.st = 'weh'; e.t = 0; e.T = e.boss ? 58 : 70; e.vx = r * 4; e.y = GY; e.vy = 0; wackel(6); Ton.spiel('schwer'); } else if (e.st === 'geht') e.vx = r * 1.5; return; }
  e.hp -= dmg; funken(e.x, e.k === 'qualle' ? e.y : e.y - 20, g, 6, 3); stern(e.x, e.k === 'qualle' ? e.y : e.y - 24, g, 14); Ton.spiel('treffer'); if (e.hp <= 0) mechWeg(e, r); else if (e.k !== 'turm') { e.vx = r * 3; }
}
function mechWeg(e, r) { e.st = 'tot'; e.t = 0; e.vx = r * rnd(2, 5); e.vy = rnd(-7, -4); Ton.spiel('ko'); if (e.k === 'turm') { wackel(6); Ton.spiel('klirrtopf'); for (let i = 0; i < 16; i++) G.fx.push({ k: 'p', x: e.x + rnd(-14, 14), y: e.y - rnd(5, 70), vx: rnd(-3, 3), vy: rnd(-5, -1), c: i % 3 ? '#7a4ab0' : '#c25aff', t: 0, T: 40, g: .18, s: 4 }); G.items.push({ k: 'herz', x: e.x, y: e.y - 40, t: 0 }); } }
function mechHeld(A) {
  const S = MECH[A.k], g = HELD[S.held].g, l = (halt.right ? 1 : 0) - (halt.left ? 1 : 0), luft = A.y < GY; A.t++; let b = ['idle', 0];
  if (luft || A.vy < 0) { A.vy += A.k === 'rochen' && A.vy > 0 && halt.jump && A.st === 'frei' ? .12 : .42; A.y += A.vy; if (A.y >= GY) { A.y = GY; A.vy = 0; wackel(A.stampf ? 9 : 3); Ton.spiel(A.stampf ? 'wumms' : 'schwer'); staub(A.x, GY, 12); if (A.stampf) { mechFlaeche(A.x - 100, A.x + 100, GY - 50, GY + 4, S.dmg[2] * .8, { schwer: 1 }); G.fx.push({ k: 'ring', x: A.x, y: GY - 4, c: g, R: 110, t: 0, T: 16, flach: 1 }); A.stampf = 0; A.st = 'landet'; A.t = 0; } else mechFlaeche(A.x - 34, A.x + 34, GY - 40, GY + 4, 30, { leise: 1 }); if (M.ph !== 'kampf') return; } }
  if (A.st === 'weh') { A.vx *= .9; b = ['hurt', 0]; if (A.t > 20) A.st = 'frei'; }
  else if (A.st === 'landet') { A.vx *= .7; b = ['c', 1]; if (A.t > 14) A.st = 'frei'; }
  else if (A.st === 'dash') { A.vx = A.df * 7.4 * (1 - A.t / 32); A.inv = Math.max(A.inv, 2); b = ['lauf', 1]; if (A.t % 4 === 0) G.fx.push({ k: 'geist', n: 'm_' + A.k, r: BILDER['m_' + A.k].lauf[2], x: A.x, y: A.y, f: A.f, c: g, t: 0, T: 12 }); if (A.t > 17) { A.st = 'frei'; A.cd = 16; } }
  else if (A.st === 'kraft') { b = MKRAFT[A.k](A, A.t, g) || ['idle', 0]; if (M.ph !== 'kampf') return; }
  else if (A.st === 'schlag') {
    const n = A.n, i = 'abc'.indexOf(n), [p, q, z] = mechZ(A, n); if (A.t === p) { Ton.spiel(n === 'c' ? 'schwer' : 'schwung'); if (A.k === 'narwal' && n === 'a') for (let i = 0; i < 6; i++) G.fx.push({ k: 'strich', x: A.x + A.f * 34, y: A.y - 86 + i * 6, l: 108 - abs(i - 2.5) * 16, f: A.f, c: i % 2 ? g : '#ffffff', t: 0, T: 8 }); else mechBogen(A, n, S.weit[i] - 6, n === 'c' ? 20 : 26, g); A.vx = A.f * (n === 'c' ? 4.4 : 3); if (n === 'c') { wackel(4); staub(A.x + A.f * 70, GY, 8); } }
    if (A.t >= p && A.t < p + q) { const a = A.x - A.f * 24, c = A.x + A.f * S.weit[i]; mechFlaeche(Math.min(a, c), Math.max(a, c), A.y - (n === 'b' ? 150 : 120), A.y + 4, S.dmg[i], { opfer: A.opfer, schwer: n === 'c' }); if (M.ph !== 'kampf') return; }
    A.vx *= .84; b = [n, A.t < p ? 0 : 1]; if (frisch('hit')) A.folge = 1; if (A.t > p + q + 2 && A.folge && NAECHST[n]) return mechSchlag(A, NAECHST[n]); if (A.t > p + q + z) A.st = 'frei';
  } else {
    A.st = halt.down && !luft ? 'block' : 'frei'; const v = A.st === 'block' ? 0 : l * S.v; A.vx += (v - A.vx) * .22; if (l && A.st !== 'block') A.f = l; if (A.st === 'block') { b = ['block', 0]; if (l) A.f = l; } else if (A.stampf) b = ['c', 0]; else if (luft) b = ['jump', 0]; else if (abs(A.vx) > .5) { b = ['lauf', 1]; if (A.anim % 19 === 0) { wackel(1); staub(A.x, GY, 3); } }
    if (frisch('jump')) { if (!luft) { A.vy = -8.8; A.y -= 1; A.zwei = 0; Ton.spiel('sprung'); staub(A.x, GY, 8); } else if (!A.zwei && !A.stampf) { A.zwei = 1; A.vy = -7.4; Ton.spiel('sprung2'); G.fx.push({ k: 'ring', x: A.x, y: A.y - 4, c: g, R: 40, t: 0, T: 12, flach: 1 }); } }
    if (frisch('hit')) { if (luft) { if (!A.stampf) { A.stampf = 1; A.vy = Math.max(A.vy, 4); Ton.spiel('schwer'); } } else return mechSchlag(A, 'a'); }
    if (frisch('spec')) { if (G.energie >= 50 && !luft) { G.energie -= 50; A.st = 'kraft'; A.t = 0; A.opfer = new Set(); A.inv = Math.max(A.inv, 16); Ton.spiel('kraft'); G.fx.push({ k: 'ruf', txt: S.kraft, t: 0, T: 46, c: g }); } else if (G.energie < 50) { G.leer = 24; Ton.spiel('klirr'); } }
    if (frisch('ruf')) { if (G.energie >= 300 && !luft) { G.energie = 0; M.sturm = 1; G.lupe = 0; sag(BOSSE[A.k].name, 'Zurück in die Tiergestalt!'); Ton.spiel('wandel'); return; } G.leer = 24; Ton.spiel('klirr'); }
  }
  if (A.cd > 0) A.cd--; else if (['frei', 'block'].includes(A.st) && !A.stampf && frisch('dash')) { A.st = 'dash'; A.t = 0; A.perf = 0; A.df = l || A.f; Ton.spiel('husch'); staub(A.x, GY, 8); }
  A.x += A.vx; mechRand(A); A.bild = b;
}
const MKRAFT = { // die eigene Fähigkeit jedes Mechs
  hai(A, t, g) { A.vx *= .8; if (t === 18) { wackel(12); Ton.spiel('wumms'); staub(A.x + A.f * 70, GY, 18); mechFlaeche(A.x - 60, A.x + 120, GY - 130, GY + 4, 60, { opfer: A.opfer, schwer: 1, kraft: 1 }); for (const f of [1, -1]) G.shots.push({ k: 'beben', von: 'gut', x: A.x + f * 50, y: GY, vx: f * 6, vy: 0, t: 0, T: 56, dmg: 70, c: g, opfer: A.opfer }); } if (t > 44) A.st = 'frei'; return ['c', t < 18 ? 0 : 1]; },
  fang(A, t, g) { if (t > 9 && t < 40) { A.vx = A.f * 7.5; A.inv = Math.max(A.inv, 4); if (t % 3 === 0) G.fx.push({ k: 'geist', n: 'm_fang', r: BILDER.m_fang.a[5], x: A.x, y: A.y, f: A.f, c: g, t: 0, T: 12 }); if (t % 8 === 2) { A.opfer.clear(); mechBogen(A, t % 16 < 8 ? 'a' : 'b', 92, 22, g); Ton.spiel('schwung'); } mechFlaeche(A.x - 70, A.x + 70, GY - 126, GY + 4, 34, { opfer: A.opfer, kraft: 1 }); } else A.vx *= .7; if (t > 52) A.st = 'frei'; return t < 10 ? ['a', 0] : [t % 16 < 8 ? 'a' : 'b', 1]; },
  narwal(A, t, g) { if (t > 14 && t < 38) { A.vx = A.f * 9; A.inv = Math.max(A.inv, 4); const a = A.x, c = A.x + A.f * 130; if (t % 2) for (let i = 0; i < 4; i++) G.fx.push({ k: 'strich', x: A.x + A.f * 40, y: A.y - 88 + i * 9, l: 100 - abs(i - 1.5) * 18, f: A.f, c: i % 2 ? g : '#ffffff', t: 0, T: 7 }); if (t % 7 === 1) A.opfer.clear(); mechFlaeche(Math.min(a, c), Math.max(a, c), GY - 120, GY + 4, 42, { opfer: A.opfer, kraft: 1, schwer: t > 32 }); } else A.vx *= .7; if (t > 52) A.st = 'frei'; return ['a', t < 14 ? 0 : 1]; },
  krabbe(A, t, g) { A.vx = 0; if (t === 22) { wackel(8); Ton.spiel('wumms'); } if (t >= 22 && t < 58) { if (t % 8 === 6) { A.opfer.clear(); wackel(4); } const a = A.x + A.f * 20, c = A.x + A.f * 480; mechFlaeche(Math.min(a, c), Math.max(a, c), GY - 104, GY - 20, 32, { opfer: A.opfer, kraft: 1, leise: 1 }); } if (t > 68) A.st = 'frei'; return ['spei', 0]; },
  rochen(A, t, g) { A.vx *= .8; if (t === 12 || t === 20 || t === 28) { Ton.spiel('schwung'); const i = (t - 12) / 8; G.shots.push({ k: 'mgleve', von: 'gut', x: A.x + A.f * 30, y: A.y - 40 - i * 32, vx: A.f * 7.5, vy: 0, t: 0, T: 74, dmg: 38, c: g, opfer: new Set(), f: A.f }); } if (t > 42) A.st = 'frei'; return ['b', t < 11 ? 0 : 1]; }
};
function mechAua(dmg, x, schwer) {
  const { A } = M; if (LAB.an && LAB.heil && A.st !== 'dash') return false; if (A.st === 'dash' && A.t < 13 && !A.perf) { A.perf = 1; G.lupe = 80 + 42 * hat('lupe'); G.lupeN = 0; G.energie = Math.min(300, G.energie + 25); sag('Perfekt ausgewichen!'); Ton.spiel('lupe'); G.fx.push({ k: 'ring', x: A.x, y: A.y - 70, c: '#8ff0ff', R: 100, t: 0, T: 22 }); }
  if (A.inv > 0 || M.sturm || M.ph !== 'kampf') return false; dmg *= 1 - .1 * hat('panzer'); const r = sign(A.x - x) || -1;
  if (A.st === 'block' && !schwer) { A.hp -= dmg * .12; A.vx = r * 2; A.weiss = 3; A.inv = 8; G.energie = Math.min(300, G.energie + 6); Ton.spiel('klirr'); stern(A.x - r * 30, A.y - 78, '#c8f4ff', 18); G.stopp = 2; }
  else { const klein_ = dmg < 26; if (A.st === 'block') sag('Block durchbrochen!', 'Schweren Schlägen weichst du besser aus'); A.hp -= dmg; A.weiss = 5; Ton.spiel('aua'); stern(A.x, A.y - 70, '#ff8a8a', klein_ ? 14 : 28); if (klein_) A.inv = 26; else { A.st = 'weh'; A.t = 0; A.stampf = 0; A.vx = r * 4.4; A.inv = 50; G.serie = 0; serieZeig(); G.stopp = 7; wackel(7); Ton.spiel('wumms'); } }
  if (A.hp <= 0) { A.hp = 0; A.y = GY; M.ph = 'aus'; M.t = 0; G.shots = []; wackel(12); loslassen(); Ton.musik(null); } return true;
}
function mechSturm() { // drei volle Balken: zurück in die Tiergestalt, einmal quer durch alles
  const { A } = M, t = M.sturm++, h = HELD[MECH[A.k].held]; A.inv = 40; A.vx = 0; if (t < 28) A.wandel = 1 - t / 28; if (t === 28) { Ton.spiel('husch'); G.blitz = 8; } if (t >= 28 && t < 96) { M.flug = 1; if (t % 6 === 0) { wackel(6); Ton.spiel('treffer'); } } if (t === 64) { G.blitz = 18; Ton.spiel('wumms'); mechFlaeche(G.camx - 40, G.camx + W + 40, -60, GY + 10, 300, { schwer: 1, kraft: 1 }); G.shots = G.shots.filter(s => s.von === 'gut'); if (M.ph !== 'kampf') { M.flug = 0; delete A.wandel; return; } }
  if (t >= 96) { M.flug = 0; A.wandel = klemm((t - 96) / 26, 0, 1); if (t === 97) Ton.spiel('wandel'); } if (t > 122) { M.sturm = 0; delete A.wandel; A.st = 'frei'; A.bild = ['idle', 0]; wackel(8); Ton.spiel('wumms'); staub(A.x, GY, 14); G.fx.push({ k: 'ring', x: A.x, y: GY - 60, c: h.g, R: 120, t: 0, T: 18 }); vergessen(); }
}

/* ---------- Die Fahlen, Splittertürme und Schattenmechs ---------- */
function kleinTick(e, A) {
  e.t++; e.anim++; if (e.weiss > 0) e.weiss--; const d = A.x - e.x, ad = abs(d); if (e.st === 'tot') { e.vy += .4; e.x += e.vx; e.y += e.vy; if (e.y > GY) { e.y = GY; e.vy *= -.4; e.vx *= .7; } return; }
  if (e.k === 'qualle') { const zy = 74 + sin(G.t * .04 + e.ph) * 16, zx = klemm(A.x + (d > 0 ? -1 : 1) * 130, G.lock[0] + 30, G.lock[1] - 30); e.vx = klemm(e.vx * .96 + klemm((zx - e.x) * .004, -.08, .08), -2, 2); e.x += e.vx; e.y += (zy - e.y) * .05; e.f = sign(d) || 1; if (--e.warte < 0) { e.lad = (e.lad || 0) + 1; if (e.lad > 30) { e.lad = 0; e.warte = rnd(110, 180); const a = Math.atan2(A.y - 60 - e.y, d); G.shots.push({ k: 'kugel', von: 'boese', x: e.x, y: e.y + 6, vx: cos(a) * 2.8, vy: sin(a) * 2.8, t: 0, T: 200, dmg: 24 }); Ton.spiel('schuss'); } } return; }
  e.vx *= .86; if (!e.haut) { e.f = sign(d) || 1; const fern = e.k === 'schleuder' ? 150 : 40; if (ad > fern || e.x > G.lock[1] - 10) e.x += e.f * (e.k === 'schleuder' ? 1 : 1.45); e.lauf = ad > fern; if (--e.warte < 0 && ad < fern + 26) { e.haut = 1; } }
  else if (++e.haut === 24) { if (e.k === 'schleuder') { G.shots.push({ k: 'kugel', von: 'boese', x: e.x, y: e.y - 36, vx: d / 46, vy: -4, g: .13, t: 0, T: 160, dmg: 20 }); Ton.spiel('schuss'); } else if (ad < 58 && A.y > GY - 30) mechAua(14, e.x); } else if (e.haut > 44) { e.haut = 0; e.warte = rnd(50, 130); }
  e.x += e.vx; if (ad < 30 && abs(A.vx) > 1.6 && A.y > GY - 8 && G.t % 4 === 0 && sign(A.vx) === sign(-d)) { mechWeg(e, sign(A.vx)); G.energie = Math.min(300, G.energie + 3); } // der Mech läuft einfach durch
}
function turmTick(e, A) {
  e.t++; if (e.weiss > 0) e.weiss--; if (e.st === 'tot') return; if (e.wuchs < 1) { e.wuchs = Math.min(1, e.wuchs + .03); return; } const d = A.x - e.x; if (--e.warte < 0) { e.lad = (e.lad || 0) + 1; if (e.lad === 1) Ton.spiel('warn'); if (e.lad > 40) { e.lad = 0; e.warte = rnd(90, 150); const a = Math.atan2(A.y - 60 - (e.y - 70), d); for (const o of [-.16, .16]) G.shots.push({ k: 'splitter', von: 'boese', x: e.x, y: e.y - 72, vx: cos(a + o) * 4, vy: sin(a + o) * 4, t: 0, T: 170, dmg: 34 }); Ton.spiel('schuss'); } }
}
const SA = { // Schattenmechs: ausholen, treffen, erholen, Reichweite, Schaden; schwer lässt sich nicht blocken
  a: { z: [30, 7, 22], dmg: 78 }, b: { z: [34, 8, 24], dmg: 84 }, c: { z: [50, 9, 52], dmg: 145, schwer: 1 }, sprung: { z: [28, 50, 40], dmg: 120, schwer: 1 }, schuss: { z: [40, 30, 34], dmg: 56 }, sturm: { z: [38, 34, 44], dmg: 100 }, strahl: { z: [52, 30, 48], dmg: 100 }
};
const SZUG = { hai: { nah: ['a', 'b', 'c', 'c'], fern: ['sprung', 'c', 'schuss'] }, fang: { nah: ['a', 'b', 'a', 'b', 'c'], fern: ['sturm', 'sturm', 'sprung'] }, narwal: { nah: ['a', 'a', 'b', 'c'], fern: ['sturm', 'schuss', 'a'] }, krabbe: { nah: ['a', 'b', 'c'], fern: ['strahl', 'strahl', 'sprung'] }, rochen: { nah: ['a', 'b', 'c', 'sprung'], fern: ['schuss', 'schuss', 'sprung', 'sturm'] } };
function schattenTick(e, A) {
  const S = MECH[e.k], d = A.x - e.x, ad = abs(d), wut = e.hp < e.max * .5, s = (wut ? 1.18 : 1) * (e.boss ? 1 : .88) * (e.k === 'fang' ? 1.15 : e.k === 'krabbe' ? .92 : 1); e.t++; e.anim++; if (e.weiss > 0) e.weiss--; let b = ['idle', 0];
  if (e.st === 'tot') { e.x += e.vx; e.vx *= .9; if (e.y < GY) e.y = Math.min(GY, e.y + 6); e.bild = ['ko', 0]; if (e.t > 40 && e.t % 6 === 0) funken(e.x + rnd(-40, 40), GY - rnd(4, 40), '#c25aff', 6, 3); return; }
  if (e.st === 'faellt') { e.vy += .35; e.y += e.vy; if (e.y >= GY) { e.y = GY; e.vy = 0; e.st = 'geht'; e.t = 0; wackel(10); Ton.spiel('wumms'); staub(e.x, GY, 18); } e.f = sign(d) || -1; e.bild = ['jump', 0]; return; }
  if (e.boss && wut && !e.rief) { e.rief = 1; Ton.spiel('schwer'); wackel(7); sag('Er bricht auf!', 'Die trüben Splitter glühen'); G.fx.push({ k: 'ring', x: e.x, y: e.y - 60, c: '#c25aff', R: 120, t: 0, T: 22 }); }
  if (e.st === 'weh') { e.x += e.vx; e.vx *= .88; b = ['hurt', 0]; if (e.t > e.T) { e.st = 'geht'; e.t = 0; e.warte = rnd(8, 30); } }
  else if (e.st === 'geht') {
    e.f = sign(d) || e.f; const andere = M.E.find(q => q !== e && q.sch && q.st !== 'tot' && ['holt', 'haut'].includes(q.st)), n = andere ? 190 : S.weit[0] - 8, z = ad > n + 10 ? e.f : ad < n - 34 ? -e.f * .7 : 0; e.vx += (z * S.v * .72 * s - e.vx) * .16; e.x += e.vx; if (z) b = ['lauf', 0]; if (LAB.an && LAB.ruhig) { e.vx = 0; e.bild = ['idle', 0]; return; }
    if (--e.warte <= 0 && !andere && M.t > 20) { e.n = wahl(SZUG[e.k][ad < S.weit[0] + 24 ? 'nah' : 'fern']); if (e.n === 'a' && ad > S.weit[0] + 60) e.n = 'schuss'; e.st = 'holt'; e.t = 0; e.vx = 0; e.traf = 0; Ton.spiel('warn'); }
  } else if (e.st === 'holt') {
    const Z = SA[e.n]; b = { sprung: ['block', 0], schuss: ['b', 0], sturm: ['a', 0], strahl: ['spei', 0] }[e.n] || [e.n, 0]; if (e.t < 14) e.f = sign(d) || e.f;
    if (e.t > Z.z[0] / s) { e.st = 'haut'; e.t = 0; Ton.spiel(Z.schwer ? 'schwer' : 'schwung'); if (e.n === 'sprung') { e.vy = -9.4; e.zx = A.x; } else if (S.weit['abc'.indexOf(e.n)]) mechBogen(e, e.n, S.weit['abc'.indexOf(e.n)], e.n === 'c' ? 22 : 26, '#ff3a6a'); }
  } else if (e.st === 'haut') {
    const Z = SA[e.n], fertig = () => { e.st = 'ruht'; e.t = 0; }, vorne = d * e.f > -16; b = [e.n, 1];
    if (e.n === 'sprung') { b = ['jump', 0]; e.vy += .42; e.y += e.vy; e.x += klemm((e.zx - e.x) * .06, -5, 5); if (e.y >= GY) { e.y = GY; e.vy = 0; wackel(10); Ton.spiel('wumms'); staub(e.x, GY, 20); G.fx.push({ k: 'ring', x: e.x, y: GY - 4, c: '#ff3a6a', R: 96, t: 0, T: 14, flach: 1 }); if (ad < 88 && A.y > GY - 24) mechAua(Z.dmg, e.x, true); fertig(); } }
    else if (e.n === 'schuss') { b = ['b', 1]; if (e.t % 11 === 2 && e.t < 30) { const i = Math.floor(e.t / 11); G.shots.push({ k: 'splitter', von: 'boese', x: e.x + e.f * 34, y: e.y - (e.k === 'rochen' ? 24 + i * 30 : 70), vx: e.f * (4.4 + i * .3) * s, vy: e.k === 'rochen' ? 0 : (i - 1) * .7, t: 0, T: 150, dmg: Z.dmg }); Ton.spiel('schuss'); } if (e.t > Z.z[1]) fertig(); }
    else if (e.n === 'sturm') { b = ['a', 1]; e.x += e.f * 7.4 * s; if (e.t % 4 === 0) G.fx.push({ k: 'geist', n: 's_' + e.k, r: BILDER['s_' + e.k].a[5], x: e.x, y: e.y, f: e.f, c: '#ff3a6a', t: 0, T: 12 }); if (!e.traf && ad < 74 && A.y > GY - 60 && mechAua(Z.dmg, e.x)) e.traf = 1; const [l, r] = G.lock || [0, LEN]; if (e.t > Z.z[1] || e.x < l + 40 || e.x > r - 40) fertig(); }
    else if (e.n === 'strahl') { b = ['spei', 0]; if (e.t === 1) { wackel(7); Ton.spiel('kraft'); } if (!e.traf && vorne && A.y > GY - 52 && mechAua(Z.dmg, e.x)) e.traf = 1; if (e.t > Z.z[1]) fertig(); }
    else { const i = 'abc'.indexOf(e.n); if (e.t < 5) e.x += e.f * 3.4; if (!e.traf && vorne && d * e.f < S.weit[i] + 18 && A.y > GY - 64) { e.traf = 1; mechAua(Z.dmg, e.x, Z.schwer); } if (e.n === 'c' && e.t === 2) { wackel(8); Ton.spiel('wumms'); staub(e.x + e.f * 80, GY, 12); if (e.k === 'hai') G.shots.push({ k: 'beben', von: 'boese', x: e.x + e.f * 70, y: GY, vx: e.f * 4.6 * s, vy: 0, t: 0, T: 110, dmg: 56, c: '#ff3a6a' }); }
      if (e.t > Z.z[1]) { if (e.n === 'a' && (wut || e.k === 'fang') && ad < 150 && !e.kette) { e.kette = 1; e.n = 'b'; e.st = 'holt'; e.t = 14; e.traf = 0; } else fertig(); } }
  } else { const Z = SA[e.n]; b = SCHWUNG[e.n] ? [e.n, 1] : ['idle', 0]; e.kette = 0; if (e.t > Z.z[2] / s) { e.st = 'geht'; e.t = 0; e.warte = rnd(14, 50) / s; } }
  mechRand(e); e.bild = b;
}
function mechSchuesse(nurGut) {
  const { A } = M; for (const s of G.shots) {
    if (nurGut && s.von !== 'gut') continue; s.t++; if (s.g) s.vy += s.g; s.x += s.vx; s.y += s.vy;
    if (s.k === 'beben') { if (s.t % 3 === 0) { G.fx.push({ k: 'mzacke', x: s.x, y: GY, c: s.c, t: 0, T: 24 }); wackel(1); } if (s.von === 'gut') { mechFlaeche(s.x - 26, s.x + 26, GY - 44, GY + 4, s.dmg, { opfer: s.opfer, kraft: 1, schwer: 1 }); if (M.ph !== 'kampf') return; } else if (!s.traf && abs(s.x - A.x) < 30 && A.y > GY - 16 && mechAua(s.dmg, s.x - s.vx * 6)) s.traf = 1; }
    else if (s.von === 'gut') { if (s.t % 12 === 0) s.opfer.clear(); mechFlaeche(s.x - 24, s.x + 24, s.y - 24, s.y + 24, s.dmg, { opfer: s.opfer, kraft: 1, leise: 1 }); if (M.ph !== 'kampf') return; }
    else { if (s.k === 'splitter' && s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: 0, c: '#c25aff', t: 0, T: 14, g: 0, s: 2 }); if (abs(s.x - A.x) < 30 && s.y > A.y - 118 && s.y < A.y + 4) { const hp = A.hp; if (mechAua(s.dmg, s.x - s.vx * 4) || A.hp < hp) { s.t = s.T; funken(s.x, s.y, '#ff7aa8', 8, 3); } } if (s.y > GY - 2 && s.vy > 0) { s.t = s.T; funken(s.x, GY - 4, '#ff7aa8', 7, 3); } }
    if (M.ph !== 'kampf') return;
  } G.shots = G.shots.filter(s => s.t < s.T && s.x > G.camx - 60 && s.x < G.camx + W + 60);
  for (const i of G.items) { i.t++; i.vy = Math.min((i.vy ?? -3) + .2, 4); i.y = Math.min(GY - 14, i.y + i.vy); if (abs(i.x - A.x) < 36 && i.y > A.y - 120 && i.t > 14) { i.weg = 1; Ton.spiel('gut'); A.hp = Math.min(A.max, A.hp + A.max * .12); funken(i.x, i.y, '#ff5f7e', 10, 2); } if (i.t > 900) i.weg = 1; } G.items = G.items.filter(i => !i.weg);
}

/* ---------- Bild ---------- */
function klBild(n, r, x, y, f, s, c, a = 1) { C.save(); C.translate(R(x), R(y)); C.scale(f * s, s); if (a < 1) C.globalAlpha = Math.max(0, a); const q = c ? farbe(n, r, c) : IMG[n]; zb(C, q, c ? 0 : r[0], c ? 0 : r[1], r[2], r[3], -r[4], -r[5], r[2], r[3]); C.restore(); }
const TURMTEILE = [[-13, 26, 7, 26, -.42], [13, 28, 7, 24, .4], [-6, 36, 8, 34, -.14], [6, 42, 9, 40, .1]]; let turmSp;
function turmSprite() { if (turmSp) return turmSp; const q = document.createElement('canvas'); q.width = 70 * HD; q.height = 92 * HD; const x = q.getContext('2d'); x.scale(HD, HD); x.fillStyle = '#1a1030'; x.beginPath(); x.ellipse(35, 88, 26, 4, 0, 0, 7); x.fill(); TURMTEILE.forEach(([dx, h, b, l, a], i) => kristallBild(x, 35 + dx, 88 - h, b, l, i % 2 ? '#6a3f9a' : '#4d3578', a)); return turmSp = q; }
function mechFigur(e) {
  const n = mechBlatt(e), r = mechRahmen(e), hw = 40 * klemm(1 - (GY - e.y) / 260, .3, 1); if (e.weg) return; C.fillStyle = '#0a020680'; for (let j = -3; j <= 3; j++) { const q = Math.round(hw * Math.sqrt(1 - j * j / 12)); C.fillRect(Math.round(e.x) - q, GY + j + 1, 2 * q, 1); }
  const a = e.sch && e.st === 'tot' && !e.boss ? klemm((90 - e.t) / 40, 0, 1) : 1, y = e.y + 3 - (e.wandel !== undefined ? 34 * (1 - e.wandel) : 0); if (!e.sch && e.inv > 0 && e.inv % 6 < 2 && M.ph === 'kampf' && !M.sturm && e.st !== 'dash' && e.st !== 'kraft') return; bild(n, r, e.x, y, e.f, a);
  if (e.wandel !== undefined && e.wandel < .16) bild(n, r, e.x, y, e.f, 1 - e.wandel * 6, '#ffffff'); if (e.weiss > 0) bild(n, r, e.x, y, e.f, .75, '#ffffff'); else if (e.sch && e.st === 'holt' && Math.floor(e.t / 4) % 2) bild(n, r, e.x, y, e.f, .5, SA[e.n].schwer ? '#ffb030' : '#ff2a4a');
}
function mechStrahl(e, y, c, w) { const x = e.x + e.f * 26, a = e.f > 0 ? x : x - 500; for (const [k, f] of [[1, c], [.7, '#d8f8ff'], [.36, '#ffffff']]) { C.fillStyle = f; C.fillRect(a, y - w * k, 500, 2 * w * k); } }
function mechMale() {
  const { A } = M, h = HELD[MECH[A.k].held]; let cx = R(G.camx), cy = R(G.camy); if (G.wackel) { cx += Math.round(rnd(-1, 1) * G.wackel); cy += Math.round(rnd(-1, 1) * G.wackel * .6); } welt(cx, cy); C.save(); C.translate(-cx, -cy);
  const flieg = (t, ruhe) => zyk(BILDER[A.k].frei, t, ruhe);
  for (const e of M.E) if (e.k === 'turm' && e.st !== 'tot') { const s = turmSprite(), H_ = 92 * e.wuchs, dx = e.weiss > 0 ? rnd(-2, 2) : 0; C.save(); C.beginPath(); C.rect(e.x - 40, GY - 100, 80, 104); C.clip(); C.drawImage(s, R(e.x - 35 + dx), R(e.y + 4 - H_), 70, 92); C.restore(); const l = e.lad ? e.lad / 40 : .2 + .1 * sin(G.t * .1); C.globalAlpha = .75; C.fillStyle = '#ff3a6a'; C.beginPath(); C.arc(e.x, e.y + 4 - H_ + 18, 3 + l * 8, 0, 7); C.fill(); C.fillStyle = '#ffd0e0'; C.beginPath(); C.arc(e.x, e.y + 4 - H_ + 18, 1 + l * 4, 0, 7); C.fill(); C.globalAlpha = 1; if (e.hp < e.max) balken(e.x - 16, e.y - 100, 32, 3, e.hp / e.max, '#ff3a7a', '#ffb0cc'); }
  for (const e of M.E) if (e.sch) { mechFigur(e); if (!e.boss && e.st !== 'tot' && e.st !== 'faellt') balken(e.x - 30, e.y - 142, 60, 3, e.hp / e.max, '#ff3a7a', '#ffb0cc'); if (e.n === 'strahl' && e.st === 'haut') mechStrahl(e, GY - 38, '#ff3a6a', 11 * Math.min(1, e.t / 4, (32 - e.t) / 6)); else if (e.n === 'strahl' && e.st === 'holt' && e.t % 6 < 3) mechStrahl(e, GY - 38, '#ff3a6a', 1); if (e.n === 'sprung' && e.st === 'haut') warnung(e.zx - 56, GY - 12, 112, 14); }
  for (const e of M.E) if (!e.sch && e.k !== 'turm') { const B = BILDER[e.k], fl = e.k === 'qualle', r = fl ? zyk(B.idle, e.anim, 40) : e.st === 'tot' ? hin(B.ko, e.t, 20) : e.haut ? SF(B.a, e.haut < 24 ? e.haut / 24 - 1 : Math.min(3, (e.haut - 23) * .3)) : e.lauf ? zyk(B.run, e.anim, 26) : zyk(B.idle, e.anim, 54), s = fl ? .8 : .5, a = e.st === 'tot' ? klemm((50 - e.t) / 20, 0, 1) : 1; klBild(e.k, r, e.x, e.y + (fl ? 0 : 2), e.f, s, null, a); if (e.weiss > 0) klBild(e.k, r, e.x, e.y + (fl ? 0 : 2), e.f, s, '#ffffff', .8); else if ((e.haut > 0 && e.haut < 24 || e.lad) && G.t % 8 < 4) klBild(e.k, r, e.x, e.y + (fl ? 0 : 2), e.f, s, '#ff2a4a', .55); }
  for (const i of G.items) if (i.t < 760 || i.t % 8 < 4) teil(i.k, i.x, i.y);
  if (M.sturm) { C.globalAlpha = .55; C.fillStyle = '#04081a'; C.fillRect(cx - 20, cy - 20, W + 40, H + 40); C.globalAlpha = 1; }
  G.fx.filter(f => f.k === 'geist' || f.k === 'saeule').forEach(effekt);
  if (M.ph === 'ankunft' && M.t < 72) { const t = M.t, k = klemm(t / 60, 0, 1), e = 1 - (1 - k) ** 2, x = -160 + (A.x + 160) * e, y = GY - 60 - 46 * sin(k * PI); bild(A.k, flieg(t, 30), x, y, 1); if (t > 58) bild(A.k, flieg(t, 30), x, y, 1, (t - 58) / 14, '#ffffff'); }
  else if (M.flug) { const t = M.sturm - 28, k = klemm(t / 66, 0, 1), f = A.f, x = cx + W / 2 + f * (k - .5) * (W + 420), y = GY - 70, r = flieg(t, 26); C.fillStyle = h.g; for (let i = 0; i < 18; i++) C.fillRect(Math.round(cx + ((i * 97 - f * t * 30) % (W + 160) + W + 160) % (W + 160) - 80), 30 + i * 53 % 190, 60 + i * 37 % 80, 1 + i % 2); for (let i = 1; i < 5; i++) bild(A.k, r, x - f * i * 30, y, f, .34 - i * .06, h.g); bild(A.k, r, x, y, f); }
  else { mechFigur(A); if (A.st === 'kraft' && A.k === 'krabbe') { if (A.t > 21 && A.t < 60) mechStrahl(A, A.y - 62 , h.g, 20 * Math.min(1, (A.t - 20) / 5, (60 - A.t) / 6) + sin(A.t) * 1.5); else if (A.t < 22) { C.fillStyle = h.g; const q = A.t / 2.4; C.fillRect(A.x + A.f * 26 - q, A.y - 62 - q, 2 * q, 2 * q); C.fillStyle = '#ffffff'; C.fillRect(A.x + A.f * 26 - q / 2, A.y - 62 - q / 2, q, q); } } }
  for (const s of G.shots) { if (s.k === 'kugel') geschossBild(s); else if (s.k === 'splitter') { C.save(); C.translate(R(s.x), R(s.y)); C.rotate(Math.atan2(s.vy, s.vx) + PI / 2); C.drawImage(kristallSprite('#b04aff', 5, 13), -6, -14, 12, 28); C.restore(); } else if (s.k === 'mgleve') geschossBild({ ...s, k: 'gleve' }); }
  for (const f of G.fx) if (f.k === 'mzacke') { const H_ = 40 * Math.min(1, f.t / 4, (f.T - f.t) / 8); for (const [dx, m] of [[-8, .6], [0, 1], [8, .7]]) for (let y = 0; y < H_ * m; y += 2) { const w = Math.round(5 * (1 - y / (H_ * m)) + 1); C.fillStyle = f.c; C.fillRect(Math.round(f.x) + dx - w, GY + 3 - y, 2 * w, 2); C.fillStyle = '#ffffff'; C.fillRect(Math.round(f.x) + dx - 1, GY + 3 - y, 2, 2); } } else if (!['geist', 'saeule', 'ruf'].includes(f.k)) effekt(f);
  C.restore(); licht(); blasen(); if (G.lupe > 0) { const a = Math.min(1, G.lupe / 20); C.globalAlpha = .2 * a; C.fillStyle = '#4a8aff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; } if (G.blitz > 0) { C.globalAlpha = RUHIG ? .2 : G.blitz / 26; C.fillStyle = '#ffffff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; }
  const f = G.fx.find(f => f.k === 'ruf'); if (f) { $('serie').textContent = f.txt; $('serie').style.color = f.c; G.ruf = 1; } else if (G.ruf) { G.ruf = 0; $('serie').style.color = ''; $('serie').dataset.k = 'x'; serieZeig(); }
  if (M.ph === 'kampf') { const r = BILDER['m_' + A.k].idle[0]; C.fillStyle = h.c; C.fillRect(7, 7, 34, 34); C.fillStyle = '#10204a'; C.fillRect(8, 8, 32, 32); zb(C, IMG['m_' + A.k], r[0] + r[4] - 14, r[1] + Math.max(0, r[5] - 128), 32, 32, 8, 8, 32, 32); balken(47, 18, 150, 8, A.hp / A.max, '#ff4a5e', '#ffb0b0'); kraftBalken(47, 31, 36); const B = M.B, n = B && B.st !== 'faellt' ? 'SCHATTEN-' + BOSSE[B.k].name : ''; if (n) balken(300, 20, 170, 8, B.hp / B.max, '#c25aff', '#ecd0ff'); if ($('gegner').textContent !== n) $('gegner').textContent = n;
    const t = M.direkt && !LAB.an || M.o.frei ? '' : A.x < 330 ? touch ? 'In der Luft wird Schlag zum Stampfer. ▼ blockt.' : 'X schlägt, in der Luft stampft der Mech. ↓ hält den Block.' : A.x < 700 ? touch ? `Kraft: ${MECH[A.k].kraft}. Drei volle Balken: Tiergestalt.` : `C: ${MECH[A.k].kraft}. B mit drei vollen Balken: als Kolox durch alles hindurch.` : B && M.t && B.hp > B.max * .85 ? 'Leuchtet er orange, bricht er den Block: ausweichen oder springen' : ''; if ($('tip').textContent !== t) $('tip').textContent = t; if (G.pfeil > 0 && !G.lock && Math.floor(G.t / 14) % 2) { C.fillStyle = '#ffc24a'; for (let i = 0; i < 12; i++) C.fillRect(446 + i, 118 + i, 4, 24 - 2 * i); }
  } else { if ($('tip').textContent) $('tip').textContent = ''; if (M.ph === 'sieg') $('gegner').textContent = ''; if ($('ruf').textContent) { $('ruf').textContent = ''; document.body.classList.remove('bereit'); } }
}

/* ---------- Menüs ---------- */
const mechKarte = (b, da, breit = 124, hoch = 112) => { const r = BILDER['m_' + b].win[1]; return klein(breit, hoch, x => { const z = Math.min(1, (hoch - 6) / r[3], (breit - 6) / r[2]); x.translate(breit / 2, hoch / 2); x.scale(z, z); bild('m_' + b, r, r[4] - r[2] / 2, r[5] - r[3] / 2, 1, 1, da ? null : '#22305c', x); }); };
const MECHKOLOX = ['hai', 'fang', 'narwal', 'krabbe', 'rochen'], alleM = f => mitBildern(MECHKOLOX.map(k => 'm_' + k), f);
function mechGewonnen() {
  G.an = false; $('msg').textContent = ''; const n = M.n, s = Math.max(1, Math.round(G.zeit / 60)), z = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'), alt = +Ton.lies('lg-mech' + n, 0), best = alt ? Math.min(alt, s) : s, h = HELD[MECH[LEVEL[n].boss].held], wer_ = h.name[0] + h.name.slice(1).toLowerCase(); Ton.merke('lg-mech' + n, best); Ton.musik('sieg');
  if (!alt && !LAB.an) { kristalle = Math.min(BEUTEL, kristalle + PREIS); Ton.merke('lg-kristalle', kristalle); }
  alleM(() => { const zahl = MECHKOLOX.filter((_, i) => mechFrei(i + 1)).length, naechstes = [1, 2, 3, 4, 5].find(i => istFrei(i) && !mechFrei(i)), kn = [];
    if (alleFrei(1) && alleMechs() && !(+Ton.lies('lg-duell1', 0) > 0) || n === 5 && duellFrei(1)) kn.push(['Mechs zu Abyssar verbinden', () => verbessere(() => duellStart(false, 1))]); else if (n < 5) kn.push(['Weiter zu Level ' + (n + 1), () => verbessere(() => { G.mech = null; ebene(G.wahl = n + 1); start(G.held, 0, G.mit || null); G.mit = null; })]); if (naechstes) kn.push(['Extra-Level: ' + BOSSE[LEVEL[naechstes].boss].kurz, () => verbessere(() => mechStart(naechstes))]);
    tafel(el('h2', { textContent: `${wer_} hat den ersten Schatten zerbrochen`.replace('den ersten', n === 1 ? 'den ersten' : 'einen') }), el('p', { textContent: `Zeit ${z(s)}, Bestzeit ${z(best)}.${alt ? '' : ` Belohnung: ${PREIS} Light Crystals.`}` }), el('div', { className: 'teile mechs' }, ...MECHKOLOX.map((b, i) => { const d = el('div', { className: mechFrei(i + 1) ? 'da' : '' }, mechKarte(b, mechFrei(i + 1), 120, 130)); d.style.setProperty('--c', HELD[TEAM[i]].c); return d; })), el('p', { textContent: zahl > 4 ? 'Jeder von euch hat seinen Mech. Jetzt können sie sich verbinden.' : `${zahl} von 5 Mechs sind erwacht.` }), el('div', { className: 'row' }, ...kn.map(([t, f], i) => knopf(t, f, i)), knopf(RAUS(), () => LAB.an ? titel() : verbessere(titel), kn.length))); });
}
function mechVerloren() { G.an = false; const n = M.n, o = M.o, S = M.stand, beimBoss = !!M.B; tafel(el('h2', { textContent: BOSSE[M.A.k].kurz + ' geht in die Knie' }), el('p', { textContent: 'Halte ↓, um zu blocken. Leuchtet ein Schattenmech orange, weichst du besser aus.'.replace('↓', touch ? '▼' : '↓') }), el('div', { className: 'row' }, knopf('Noch einmal', () => { mechStart(n, true, o); if (!beimBoss && S && G.mech) { M.welle = S.welle; M.A.x = S.x; } else if (!beimBoss && G.mech) { M.welle = 0; M.A.x = 120; } G.camx = klemm(M.A.x - 200, 0, LEN - W); }), knopf(RAUS(), titel, 1))); }
function mechMenue() { // die fünf Mechs, vom Startbild aus
  alleM(() => tafel(el('h2', { textContent: 'Mechs der Tiefsee' }), el('div', { className: 'helden' }, ...MECHKOLOX.map((b, i) => { const n = i + 1, da = istFrei(n), h = HELD[TEAM[i]], q = el('button', { className: 'held', disabled: !da, onclick: () => mechStart(n) }, mechKarte(b, da), el('b', { textContent: BOSSE[b].kurz }), el('span', { textContent: da ? (mechFrei(n) ? 'Erwacht. ' : 'Extra-Level offen. ') + MECH[b].art + ' von ' + h.name[0] + h.name.slice(1).toLowerCase() + '.' : `Erst Level ${n} schaffen.` })); q.style.setProperty('--c', h.c); return q; })), el('p', { className: 'klein', textContent: `Light Crystals: ${vorrat()} von ${BEUTEL}. ${PREIS} Stück legen im Level für 20 Sekunden die Rüstung an (${touch ? 'Taste Rüstung' : 'Taste N'}).` }), el('div', { className: 'row' }, knopf(RAUS(), titel, 1))));
}
Object.assign(window.LG, { MECH, MECHLV, KRIST, mechStart, mechMenue, panzerAn, mechFrei, get M() { return M; } });
const MECHTASTEN = () => { const k = MECH[M.A.k].kraft; return touch ? `Schlag dreimal für die Schlagfolge, in der Luft wird daraus ein Stampfer. ▼ halten blockt, Weg! weicht aus. Kraft löst ${k} aus. Mit drei vollen Balken erscheint die Taste Kolox: Der Mech rast in Tiergestalt durch alles hindurch.` : `← → laufen, zweimal schnell tippen weicht aus. Leertaste springt, X schlägt, in der Luft stampft der Mech. ↓ halten blockt.\nC löst ${k} aus. B mit drei vollen Balken: Der Mech rast in Tiergestalt durch alles hindurch.`; };
