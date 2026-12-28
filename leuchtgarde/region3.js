/* Light Force – Region 3, das Prisma: Gegner, Gefahren, Geschosse, die fünf Kolox, Obsidian und die bekehrten Ranger als Spielfiguren */
'use strict';
const T3 = BILDER.tiere3;
Object.assign(ART, { // tier 3: Bild aus tiere3.png; zaeh: nur schwere Treffer bringen ihn aus dem Tritt
  spinne: { name: 'Kristallspinne', hp: 60, v: 1.7, dmg: 11, h: 42, tier: 3 },
  falter: { name: 'Lichtfalter', hp: 40, v: 1.9, dmg: 9, h: 44, tier: 3, flug: 1 },
  golem: { name: 'Prismagolem', hp: 150, v: .8, dmg: 14, h: 84, tier: 3, zaeh: 1 },
  linse: { name: 'Linsenauge', hp: 38, v: 1.5, dmg: 12, h: 42, tier: 3, flug: 1 },
  wolf: { name: 'Splitterwolf', hp: 58, v: 2.9, dmg: 11, h: 46, tier: 3 }
});
const zufuss = (e, d, L, z, v) => { e.f = e.da ? sign(d) || 1 : e.x < L + 10 ? 1 : -1; if (!e.da) z = e.f; if (!e.da || z && grund(e.x + z * 26)) e.x += z * v; e.vx = z * v; };
const strahlAb = (x, y, a, lang = 420, w = 9) => { const c = cos(a), s = sin(a); for (const o of [8, 26, 44, 62, 80]) { const px = P.x - x, py = P.y - o - y, l = px * c + py * s; if (l > 0 && l < lang && abs(py * c - px * s) < w + 7) return true; } return false; }; // trifft ein Strahl die Figur?
function strahlMale(x, y, a, lang, w, farben) { C.save(); C.translate(x, y); C.rotate(a); for (const [k, c] of farben) { C.fillStyle = c; C.fillRect(0, -w * k, lang, 2 * w * k); } C.restore(); }
Object.assign(EIGEN, {
  spinne(e, A, d, ad, L, R) { // duckt sich und springt die Figur an
    if (umgehauen(e)) return amBoden(e, 26);
    if (e.st === 'geht') { falle(e); zufuss(e, d, L, ad > 150 ? sign(d) : ad < 70 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 210 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); if (e.t > 26) { e.st = 'haut'; e.t = 0; e.vy = -7.2; e.boden = false; e.vx = klemm(d / 34, -5, 5); Ton.spiel('husch'); } }
    else if (e.st === 'haut') { falle(e); e.x += e.vx; if (ad < 28 && P.y > e.y - 40 && P.y - 88 < e.y) aua(A.dmg, e.x); if (e.boden && e.t > 3) { e.st = 'ruht'; e.t = 0; e.vx = 0; staub(e.x, e.y, 6); } }
    else { falle(e); if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(30, 80); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  },
  falter(e, A, d, ad, L, R) { // spreizt die Flügel und schickt einen Fächer aus Licht
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    e.f = sign(d) || 1; if (e.st === 'geht') { const zx = klemm(P.x - e.f * 140, L + 40, R - 40), zy = klemm(P.y - 116, 66, 120) + sin(e.anim * .07 + e.ph) * 16; e.x += klemm((zx - e.x) * .03, -A.v, A.v); e.y += klemm((zy - e.y) * .06, -1.7, 1.7); if (e.da && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.t > 32) { const a = Math.atan2(P.y - 46 - e.y, d); for (const q of [-.3, 0, .3]) BOESE({ k: 'lichtpfeil', kaputt: 1, x: e.x + e.f * 10, y: e.y, vx: cos(a + q) * 3.4, vy: sin(a + q) * 3.4, T: 150, dmg: A.dmg, c: FARBEN[Math.floor(e.ph * 3 + q * 7 + 9) % 8] }); Ton.spiel('schuss'); e.st = 'geht'; e.t = 0; e.warte = rnd(90, 140); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  golem(e, A, d, ad, L, R) { // schlägt auf den Boden, Kristalle wachsen auf die Figur zu
    if (umgehauen(e)) return amBoden(e, 20); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 100 ? sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 230 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t < 14) e.f = sign(d) || 1; if (e.t > 40) { e.st = 'haut'; e.t = 0; Ton.spiel('wumms'); wackel(5); staub(e.x + e.f * 40, GY, 8); for (let i = 0; i < 5; i++) if (grund(e.x + e.f * (62 + i * 34))) BOESE({ k: 'zacke', x: e.x + e.f * (62 + i * 34), y: GY, warte: 3 + i * 8, T: 30, dmg: A.dmg, h: 58 - i * 5 }); } }
    else if (e.st === 'haut') { if (e.t < 7 && (P.x - e.x) * e.f > -12 && (P.x - e.x) * e.f < 66 && P.y > e.y - 80) aua(A.dmg + 3, e.x, 4); if (e.t > 16) { e.st = 'ruht'; e.t = 0; } }
    else if (e.t > 42) { e.st = 'geht'; e.t = 0; e.warte = rnd(40, 90); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 30, R - 30);
  },
  linse(e, A, d, ad, L, R) { // zielt mit einer Linie, die Linie bleibt stehen, dann brennt der Strahl
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; e.warte = 40; } return; }
    if (e.st === 'geht') { e.f = sign(d) || 1; const zx = klemm(P.x - e.f * 170, L + 34, R - 34), zy = 92 + sin(e.anim * .04 + e.ph) * 22; e.x += klemm((zx - e.x) * .025, -A.v, A.v); e.y += klemm((zy - e.y) * .05, -1.3, 1.3); if (e.da && --e.warte <= 0 && ad > 50 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t < 30) { e.f = sign(d) || 1; e.w = Math.atan2(P.y - 40 - e.y, d); } if (e.t > 50) { e.st = 'haut'; e.t = 0; Ton.spiel('kraft'); } }
    else { if (e.t < 16 && strahlAb(e.x, e.y, e.w, 420, 5)) aua(A.dmg, e.x); if (e.t > 44) { e.st = 'geht'; e.t = 0; e.warte = rnd(90, 150); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  wolf(e, A, d, ad, L, R) { // rennt an und setzt flach nach vorn
    if (umgehauen(e)) return amBoden(e, 24); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 130 ? sign(d) : ad < 80 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 190 && abs(P.y - e.y) < 90 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.f = sign(d) || 1; if (e.t > 22) { e.st = 'haut'; e.t = 0; e.vx = e.f * 7.6; e.vy = -3.2; e.boden = false; Ton.spiel('husch'); } }
    else if (e.st === 'haut') { if (!e.los || grund(e.x + e.vx * 3)) e.x += e.vx; e.vx *= .96; if (ad < 30 && P.y > e.y - 40 && P.y - 88 < e.y) aua(A.dmg, e.x); if (e.t > 24) { e.st = 'ruht'; e.t = 0; } }
    else { e.vx *= .8; if (e.t > 30) { e.st = 'geht'; e.t = 0; e.warte = rnd(24, 70); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  }
});
function tier3Bild(e) {
  const k = e.k; if (k === 'golem') return e.st === 'holt' ? T3.golemA[Math.min(3, e.t >> 3)] : e.st === 'haut' ? T3.golemA[Math.min(6, 4 + (e.t >> 1))] : e.st === 'ruht' ? T3.golemA[e.t < 24 ? 6 : e.t < 32 ? 5 : 0] : abs(e.vx) > .2 && e.st === 'geht' ? zyk(T3.golem, e.anim, 44) : T3.golemA[0];
  const auf = T3[k + 'A'], an = e.st === 'holt' || k !== 'spinne' && e.st === 'haut' || k === 'spinne' && e.st === 'ruht' && e.t < 8; if (an) return e.st === 'ruht' ? auf[1] : e.st === 'haut' && k === 'wolf' ? T3.wolf[2 + (e.t >> 3) % 2] : hin(auf, e.t, 14);
  return ART[k].flug ? zyk(T3[k], e.anim, k === 'falter' ? 26 : 60) : abs(e.vx) > .3 ? zyk(T3[k], e.anim, k === 'wolf' ? 22 : 18) : T3[k][0];
}
function linsenLinie(e) { // Ziellinie und Strahl des Linsenauges
  if (e.st === 'holt') { C.globalAlpha = e.t < 30 ? .5 : e.t % 6 < 3 ? .95 : .3; strahlMale(e.x + e.f * 8, e.y, e.w || 0, 420, e.t < 30 ? .5 : 1, [[1, '#ff5ac8']]); C.globalAlpha = 1; }
  if (e.st === 'haut' && e.t < 18) strahlMale(e.x + e.f * 8, e.y, e.w, 420, 6 * Math.min(1, (18 - e.t) / 7), [[1, '#ff5ac8'], [.65, '#ffb0ea'], [.3, '#ffffff']]);
}

/* ---------- Gefahren ---------- */
const DREH = g => { const t = (G.zeit + Math.round(g.v * 60)) % 330; return { t, an: t > 60 && t < 260, warn: t > 20 && t <= 60, a: PI / 2 + sin(G.zeit * .019 + g.v) * .95 }; };
Object.assign(GEFAHR2, {
  zacken(g) { const t = g.t = (G.zeit + g.v) % 200; if (abs(g.x - P.x) < 280) { if (t === 104) Ton.spiel('warn'); if (t === 146) Ton.spiel('klirrtopf'); } if (t > 100 && t < 146 && t % 5 === 0) G.fx.push({ k: 'p', x: g.x + rnd(-24, 24), y: GY - 2, vx: 0, vy: -rnd(.6, 1.8), c: wahl(['#ff9ae8', '#7af0ff', '#ffffff']), t: 0, T: 22, g: 0, s: 2 }); if (t > 147 && t < 184 && abs(P.x - g.x) < 30 && P.y > GY - 52) aua(12, g.x + (P.x > g.x ? -5 : 5), 3.4); },
  dreh(g) { const q = DREH(g); if (q.t === 21 && abs(g.x - P.x) < 300) Ton.spiel('warn'); if (q.an && strahlAb(g.x, 52, q.a, 300, 4)) aua(12, P.x - P.f * 5, 3); },
  blitz(g) { const t = g.t = (G.zeit + g.v) % 230; if (t === 96) { g.an = abs(P.x - g.x) < 280 && P.st !== 'ko'; if (g.an) Ton.spiel('warn'); } if (!g.an) return; if (t > 96 && t < 122) g.z = P.x; if (t === 150) { Ton.spiel('wumms'); Ton.spiel('kraft'); wackel(5); if (grund(g.z)) funken(g.z, GY - 6, '#ffb0ff', 14, 5); } if (t > 150 && t < 162 && abs(P.x - g.z) < 24) aua(14, g.z + (P.x > g.z ? -5 : 5), 3.4); if (t > 175) g.an = false; }
});
function gefahr3Bild(g) {
  const t = g.t;
  if (g.k === 'zacken') { const h = t < 146 || t > 192 ? 0 : t < 152 ? (t - 146) / 6 : t > 184 ? (192 - t) / 8 : 1; if (h) { C.save(); C.beginPath(); C.rect(g.x - 60, GY - 120, 120, 123); C.clip(); teil('zacken', g.x, GY + 3 + 70 * (1 - h)); C.restore(); } else { C.fillStyle = t > 100 && t % 8 < 4 ? '#ffb0f0' : '#8a6ac8'; for (const x of [-17, -6, 5, 15]) C.fillRect(g.x + x, GY + 1, 5, 2); } }
  if (g.k === 'dreh') { const q = DREH(g); teil('laserprisma', g.x, 48); C.fillStyle = '#5a4a9c'; C.fillRect(g.x - 1, -90, 3, 92); if (q.warn && q.t % 8 < 4) strahlMale(g.x, 52, q.a, 300, .6, [[1, '#ffb0f0']]); if (q.an) { const w = 5 * Math.min(1, (q.t - 60) / 8, (260 - q.t) / 8); FARBEN.forEach((c, i) => { C.globalAlpha = .5; strahlMale(g.x, 52, q.a + (i - 3.5) * .014, 300, 2, [[1, c]]); }); C.globalAlpha = 1; strahlMale(g.x, 52, q.a, 300, w, [[1, '#ffd0ff'], [.5, '#ffffff']]); } }
  if (g.k === 'blitz' && g.an) { if (t > 96 && t < 150) { C.fillStyle = t % 6 < 3 ? '#ffb0ff' : '#a05ac8'; C.fillRect(R(g.z) - 20, GY - 1, 40, 3); C.globalAlpha = .25; C.fillRect(R(g.z) - 1, -80, 2, GY + 80); C.globalAlpha = 1; } if (t >= 150 && t < 164) { let x = g.z + rnd(-26, 26), y = -90; for (const [w, c] of [[7, FARBEN[t % 8]], [3, '#ffffff']]) { x = g.z + sin(t * 9) * 20; y = -90; C.strokeStyle = c; C.lineWidth = w; C.beginPath(); C.moveTo(x, y); for (let i = 1; i < 12; i++) C.lineTo(i === 11 ? g.z : g.z + sin(i * 7 + t * 3) * 15, -90 + (GY + 90) * i / 11); C.stroke(); } } }
}

/* ---------- Geschosse ---------- */
Object.assign(FLUG2, {
  lichtpfeil(s) { if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: 0, c: s.c, t: 0, T: 10, g: 0, s: 2 }); if (s.y > GY - 3 && grund(s.x)) { s.t = s.T; funken(s.x, s.y, s.c, 5, 2); } return false; },
  zacke(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) Ton.spiel('klirrtopf'); if (s.t < s.T - 6 && abs(P.x - s.x) < 17 && P.y > GY - (s.h || 56) + 8) aua(s.dmg, s.x + (P.x > s.x ? -4 : 4), 3); return true; },
  kristallfall(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } s.vy += .3; s.y += s.vy; if (abs(P.x - s.x) < 17 && s.y + 14 > P.y - 88 && s.y < P.y) aua(s.dmg, s.x); if (s.y > GY - 10) { if (grund(s.x)) { funken(s.x, GY - 8, s.c, 10, 4); Ton.spiel('klirrtopf'); } s.t = s.T; } return true; },
  klumpen(s) { s.vy += .24; s.x += s.vx; s.y += s.vy; if (nah(s, 26, s.y - 18, s.y + 18)) aua(s.dmg, s.x); if (s.y > GY - 16) { s.t = s.T; wackel(5); Ton.spiel('wumms'); staub(s.x, GY, 8); for (let i = 0; i < 4; i++) BOESE({ k: 'kristall', kaputt: 1, x: s.x, y: GY - 22, vx: (i - 1.5) * 1.9, vy: -5.4 + abs(i - 1.5) * .8, T: 150, dmg: 9, c: FARBEN[(i * 2 + 1) % 8] }); } return true; },
  klecks(s) { s.vy += .13; if (s.y > GY - 5 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 5, s.c, 8, 3); BOESE({ k: 'lache', x: s.x, y: GY, T: 130, dmg: 9, c: s.c }); } return false; },
  lache(s) { if (abs(P.x - s.x) < 20 && P.y > GY - 8) aua(s.dmg, s.x); return true; },
  trugbild(s) { return true; },
  dunkelstrahl(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) { Ton.spiel('kraft'); wackel(5); } if (s.t < s.T - 5 && (P.x - s.x) * s.f > 0 && P.y > s.y - 12 && P.y - 86 < s.y + 12) aua(s.dmg, s.x); return true; },
  // Kräfte der bekehrten Ranger
  saegegut(s) { s.x += s.vx; if (!s.um && s.t > 38) { s.um = 1; s.vx *= -1; } if (s.t % 13 === 0) s.opfer.clear(); if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: GY - 3, vx: -s.vx * .3, vy: rnd(-2.4, -.6), c: '#7af0d0', t: 0, T: 14, g: .12, s: 2 }); treffe([s.x - 24, s.y - 26, s.x + 24, s.y + 18], s.dmg, { opfer: s.opfer, kraft: 1, leise: 1, stoss: 1.4 }); return true; },
  glutsaeule(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) { Ton.spiel('feuer'); wackel(3); treffe([s.x - 26, s.y - 170, s.x + 26, s.y + 4], s.dmg, { opfer: s.opfer, kraft: 1, heb: 1, stoss: 2 }); } return true; }
});
const LILA = [[1, '#2a1a4a'], [.7, '#b06aff'], [.35, '#ffffff']];
Object.assign(MAL2, {
  lichtpfeil(s) { const a = Math.atan2(s.vy, s.vx); C.save(); C.translate(R(s.x), R(s.y)); C.rotate(a); C.fillStyle = s.c; C.fillRect(-10, -2.5, 18, 5); C.fillStyle = '#ffffff'; C.fillRect(-4, -1.5, 13, 3); C.restore(); },
  zacke(s) { if (s.warte > 0) return; const h = (s.h || 56) * Math.min(1, s.t / 4, (s.T - s.t) / 6); C.save(); C.beginPath(); C.rect(s.x - 40, GY - 100, 80, 103); C.clip(); kristallBild(C, s.x - 9, GY - h * .3, 6, h * .5, '#b48aff', -.2); kristallBild(C, s.x + 10, GY - h * .32, 6, h * .55, '#7ae8e0', .2); kristallBild(C, s.x, GY - h * .42, 8, h * .62, '#ff8ab8'); C.restore(); },
  kristallfall(s) { if (s.warte > 0) { if (s.warte % 8 < 4) { C.fillStyle = '#ff5ac866'; C.fillRect(R(s.x) - 14, GY - 4, 28, 6); } return; } kristallBild(C, s.x, s.y - 8, 8, 20, s.c, PI); },
  klumpen(s) { for (let i = 0; i < 5; i++) kristallBild(C, s.x, s.y, 9, 20, ['#ffd87a', '#c8dcff', '#d8b86a', '#ffd87a', '#8ab0f0'][i], i * 1.257 + s.t * .1); },
  klecks(s, x, y, r) { r(-7, -5, 14, 10, hell(s.c, -.4)); r(-5, -7, 10, 14, hell(s.c, -.4)); r(-5, -5, 10, 10, s.c); r(-4, -5, 4, 4, '#ffffff'); },
  lache(s, x, y, r) { const w = Math.round(20 * Math.min(1, (s.T - s.t) / 20)); r(-w, -3, 2 * w, 5, hell(s.c, -.4)); r(-w + 3, -2, 2 * w - 6, 2, s.c); r(-8 + (s.t >> 2) % 14, -6 - (s.t % 8 >> 1), 3, 3, hell(s.c, .6)); },
  trugbild(s) { const r = s.t < s.ab ? zyk(BILDER.libelle.swim, s.t, 28) : BILDER.libelle.zug[8], a = Math.min(1, s.t / 14); bild('libelle', r, s.x, s.y, s.f, a); if (s.t % 10 < 3) bild('libelle', r, s.x, s.y, s.f, .4, '#ffffff'); },
  dunkelstrahl(s) { const f = s.f; if (s.warte > 0) { if (s.warte % 6 < 3) { C.fillStyle = '#b06aff'; C.fillRect(f > 0 ? s.x : s.x - 480, s.y - 1, 480, 2); } return; } const w = 13 * Math.min(1, s.t / 4, (s.T - s.t) / 5); for (const [k, c] of LILA) { C.fillStyle = c; C.fillRect(f > 0 ? s.x : s.x - 480, s.y - w * k, 480, 2 * w * k); } },
  saegegut(s) { MAL2.saege(s); },
  glutsaeule(s) { if (s.warte > 0) return; const w = 24 * Math.min(1, s.t / 3, (s.T - s.t) / 7); for (const [k, c] of [[1, '#d83a10'], [.7, '#ff8a2a'], [.35, '#fff0a0']]) { C.fillStyle = c; for (let y = 0; y < 170; y += 7) { const q = w * k * (.8 + .25 * sin(y * .15 + s.t * .9)); C.fillRect(R(s.x - q), s.y - y - 7, 2 * q, 7); } } }
});

/* ---------- Die fünf Kolox des Prismas ---------- */
const STAND3 = Object.fromEntries(['hirsch', 'chamaeleon', 'baer'].map(b => [b, stand(b)]));
Object.assign(BOSSE, {
  hirsch: { name: 'CERVOX', kurz: 'Cervox', hp: 3200, y: STAND3.hirsch, w: 74, folge: ['geweih', 'satz', 'funkeln', 'hufe', 'geweih', 'hufe', 'satz'], hilfe: 'spinne' },
  libelle: { name: 'LIBELLOR', kurz: 'Libellor', hp: 3300, y: 84, w: 76, folge: ['zickzack', 'faecher', 'trug', 'gitter', 'zickzack', 'trug', 'faecher'], hilfe: 'falter' },
  chamaeleon: { name: 'CHAMYX', kurz: 'Chamyx', hp: 3400, y: STAND3.chamaeleon, w: 78, folge: ['zunge', 'tarnung', 'farben', 'schwanz', 'tarnung', 'zunge', 'farben'], hilfe: 'linse' },
  baer: { name: 'URSARO', kurz: 'Ursaro', hp: 3700, y: STAND3.baer, w: 80, folge: ['pranken', 'wurf', 'bruell', 'ansturm', 'pranken', 'ansturm', 'wurf'], hilfe: 'wolf' },
  eule: { name: 'STRIGARA', kurz: 'Strigara', hp: 3900, y: 80, w: 78, folge: ['krallen', 'gefieder', 'nacht', 'blick', 'krallen', 'blick', 'gefieder'], hilfe: 'linse' }
});
function prismaTick(B, L, R, s, T, mitte, zu, beruehrt) {
  const b = V.boss, yB = STAND3[b], fliegt = !yB, wild = (a, c) => B.wut ? a : c;
  const muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.unten = false; B.bild = 'stun'; B.dunkel = 0; }, seite = () => P.x < mitte ? 1 : -1, drehZu = () => { B.f = sign(P.x - B.x) || B.f; };
  const geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return !B.lauf; }, wand = r => B.f > 0 ? B.x > R - r : B.x < L + r, knallen = (n = 8) => { wackel(n); Ton.spiel('wumms'); }, wellen = (x, v = 3.8, c = '#ff8ae0') => { for (const f of [1, -1]) BOESE({ k: 'welle', x: x + f * 40, y: GY, vx: f * v * s, T: 80, c }); };
  B.lauf = false; B.bild = null;
  if (B.st === 'auftritt') { B.f = -1; if (fliegt) zu(R - 110, 90, .03, 4); else geh(R - 100, 2.4); if (T > 115) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += ((fliegt ? 180 : yB) - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffffff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (!fliegt && B.st !== 'satz') B.y += (yB - B.y) * .3;
  if (T === 1) { B.zahl = wild(3, 2); B.z0 = 0; B.phase = 0; B.vy = 0; } const u = T - B.z0, nochmal = () => { B.z0 = T; B.phase = 0; return --B.zahl > 0; };
  /* Cervox */
  if (B.st === 'geweih') { // senkt das Geweih und rennt, bis es in der Wand steckt
    if (u === 1) B.f = seite(); if (u < 58 / s) { geh(B.f > 0 ? L + 78 : R - 78, 6.5); B.f = B.x < mitte ? 1 : -1; if (u > 24) { B.bild = u < 36 ? 'holt' : 'hieb'; B.warn = 1; B.wy = GY - 74; B.wh = 74; } if (u === 25) Ton.spiel('warn'); }
    else { B.warn = 0; B.bild = 'hieb'; B.x += B.f * 7.8 * s; if (T % 3 === 0) staub(B.x - B.f * 50, GY, 3); beruehrt(16, 90); if (wand(80)) { B.x = klemm(B.x, L + 80, R - 80); knallen(11); funken(B.x + B.f * 80, B.y - 20, '#cfe4ff', 18, 5); if (nochmal()) B.f = -B.f; else muede(140); } }
  } else if (B.st === 'satz') { // Sprünge auf die Figur, bei der Landung wachsen Kristalle
    if (!B.phase) { drehZu(); B.bild = 'holt'; B.ziel = klemm(P.x, L + 70, R - 70); B.warn = 3; if (u === 2) Ton.spiel('warn'); if (u > 32 / s) { B.phase = 1; B.von = B.x; B.z1 = T; B.zahl0 = B.ziel; Ton.spiel('husch'); } }
    else { const k = Math.min(1, (T - B.z1) / (44 / s)); B.ziel = B.zahl0; B.warn = k < 1 ? 3 : 0; B.x = B.von + (B.ziel - B.von) * k; B.y = yB - sin(k * PI) * 126; if (k > .5 && abs(P.x - B.x) < 58 && P.y > B.y - 40 && P.y - 84 < B.y + 40) aua(16, B.x, 4); if (k >= 1) { if (B.y !== yB || T - B.z1 < 46 / s) { B.y = yB; } if (B.phase === 1) { B.phase = 2; B.z2 = T; knallen(9); staub(B.x, GY, 14); for (const f of [1, -1]) for (let i = 0; i < 3; i++) BOESE({ k: 'zacke', x: B.x + f * (72 + i * 40), y: GY, warte: 4 + i * 8, T: 32, dmg: 13, h: 62 - i * 8 }); } if (T - B.z2 > 26) { if (!nochmal()) muede(110); } } }
  } else if (B.st === 'funkeln') { // Splitter regnen, eine Lücke bleibt
    geh(P.x < mitte ? R - 84 : L + 84, 4.4); if (!B.lauf) drehZu(); const q = T - 40; if (q > 0) { B.bild = 'holt'; if (q % 74 === 1) { const n = Math.floor(q / 74); if (n >= wild(4, 3)) return muede(80); Ton.spiel('warn'); const l = Math.floor(rnd(0, 9)); for (let i = 0; i < 10; i++) if (i !== l && i !== l + 1) BOESE({ k: 'kristallfall', x: L + 26 + i * (W - 52) / 9, y: -30, warte: 36 + (i * 7) % 12, T: 200, dmg: 13, c: FARBEN[i % 8] }); } }
  } else if (B.st === 'hufe') { // stampft im Takt, darüber springen
    geh(mitte, 5); if (!B.lauf) drehZu(); const q = T - 34, i = q % 44, n = Math.floor(q / 44); if (q > 0) { if (n >= wild(5, 4)) return muede(95); B.bild = i < 26 ? 'holt' : 'hieb'; if (i === 4) Ton.spiel('warn'); if (i === 26) { knallen(6); wellen(B.x, 3.4 + n * .35); } }
  /* Libellor */
  } else if (B.st === 'zickzack') { // schießt auf Linien durch die Arena, jede Linie blitzt vorher auf
    if (!B.phase) { if (u === 1) { B.zahl ||= 1; if (!B.z0) B.zahl = wild(6, 5); const a = [[L + 50, 70], [R - 50, 70], [L + 50, 176], [R - 50, 176]].filter(p => abs(p[0] - B.x) > 120); [B.zx1, B.zy1] = wahl(a); if (abs(B.y - 170) > 40 && Math.random() < .6) B.zy1 = 178; B.f = sign(B.zx1 - B.x) || 1; Ton.spiel('warn'); } B.linie = 1; B.bild = 'holt'; if (u > 26 / s) { B.phase = 1; B.vz = [B.x, B.y]; B.z1 = T; B.linie = 0; Ton.spiel('husch'); } }
    else { const k = Math.min(1, (T - B.z1) / (22 / s)); B.x = B.vz[0] + (B.zx1 - B.vz[0]) * k; B.y = B.vz[1] + (B.zy1 - B.vz[1]) * k; B.bild = 'sturz'; if (T % 2) G.fx.push({ k: 'geist', n: b, r: BILDER.libelle.swim[2], x: B.x, y: B.y, f: B.f, c: '#b8ff5a', t: 0, T: 12 }); beruehrt(14, 66); if (k >= 1 && !nochmal()) muede(120); }
  } else if (B.st === 'faecher') { // Lichtfächer aus der Luft
    zu(P.x < mitte ? R - 84 : L + 84, 74 + sin(T * .07) * 12, .07, 7); drehZu(); const q = T - 40; if (q > 0 && q % 40 === 20) B.bild = 'holt'; if (q > 0 && q % 40 === 1) { const n = Math.floor(q / 40); if (n >= wild(6, 5)) return bossWeiter(); Ton.spiel('schuss'); const a = Math.atan2(P.y - 40 - B.y, P.x - B.x); for (let i = -2; i <= 2; i++) BOESE({ k: 'lichtpfeil', kaputt: 1, x: B.x + B.f * 40, y: B.y, vx: cos(a + i * .22 + (n % 2) * .11) * 4, vy: sin(a + i * .22 + (n % 2) * .11) * 4, T: 150, dmg: 10, c: FARBEN[(i + 2 + n) % 8] }); }
  } else if (B.st === 'trug') { // drei Libellen, nur eine ist echt; alle drei stürzen herab
    const an = 78 / s; if (T === 1) { const P_ = [L + 84, mitte, R - 84], e = Math.floor(rnd(0, 3)); B.ziel = P_[e]; B.trug = P_.filter((_, i) => i !== e); B.f = seite(); } if (T < 30) zu(B.ziel, 62, .16, 12); if (T === 30) { B.x = B.ziel; B.schatten = B.trug.map(x => { const q = { k: 'trugbild', von: 'boese', x, y: 62, vx: 0, vy: 0, t: 0, T: 400, ab: an - 30, f: B.f, dmg: 12 }; G.shots.push(q); return q; }); Ton.spiel('wandel'); }
    if (T >= 30 && T < an) { B.x = B.ziel; B.y = 62; B.bild = 'holt'; B.warn = 3; for (const q of B.schatten || []) { q.y = 62; q.warn = 1; } if (T === Math.floor(an - 24)) Ton.spiel('warn'); }
    else if (T >= an) { B.warn = 0; B.bild = 'sturz'; if (B.y < 178) { B.y = Math.min(178, B.y + 10.5); beruehrt(15, 50); for (const q of B.schatten || []) { q.y = B.y; if (abs(P.x - q.x) < 46 && P.y > q.y - 14 && P.y - 84 < q.y + 20) aua(13, q.x, 4); } if (B.y >= 178) { knallen(9); staub(B.x, GY, 12); wellen(B.x, 3.6, '#b8ff5a'); for (const q of B.schatten || []) { q.t = q.T; for (let i = 0; i < 3; i++) stern(q.x + rnd(-40, 40), 150 + rnd(-20, 20), '#ffffff', 26); } B.schatten = null; muede(135); } } }
  } else if (B.st === 'gitter') { // Säulen aus Licht wandern mit einer Lücke
    zu(mitte, 58, .06, 6); drehZu(); const q = T - 36; if (q > 0 && q % 62 === 1) { const n = Math.floor(q / 62); if (n >= wild(4, 3)) return muede(85); Ton.spiel('warn'); const v = n % 2 ? 24 : 0; for (let i = 0; i < 6; i++) BOESE({ k: 'lichtsaeule', x: L + 24 + v + i * 86, y: GY, warte: 46, T: 22, dmg: 13 }); }
  /* Chamyx */
  } else if (B.st === 'zunge') { // die Zunge schnellt flach vor, darüber springen
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 170, L + 70, R - 70), 3.2 * s) || u > 50) { B.phase = 1; B.z0 = T; drehZu(); Ton.spiel('warn'); } }
    else if (u < 28 / s) { B.bild = 'holt'; B.warn = 1; B.wy = GY - 62; B.wh = 40; } else { B.warn = 0; const w = u - 28 / s; B.bild = 'zunge'; B.zl = 250 * (w < 9 ? w / 9 : w < 15 ? 1 : Math.max(0, 1 - (w - 15) / 9)); if (w < 1) Ton.spiel('schwung'); const a = (P.x - B.x) * B.f - 58; if (w < 18 && a > -30 && a < B.zl && P.y > GY - 58 && P.y - 88 < GY - 32 && aua(14, B.x, 1)) P.vx = -B.f * 7; if (w > 40) { B.zl = 0; if (!nochmal()) muede(115); } }
  } else if (B.st === 'tarnung') { // wird unsichtbar, schleicht hinter die Figur und schnappt zu
    if (!B.phase) { B.tarn = Math.min(1, (B.tarn || 0) + .05); if (u === 1) Ton.spiel('lupe'); if (B.tarn >= 1) B.unten = true; if (u > 26) { if (u % 26 < 1 || B.ziel === undefined || u === 27) B.ziel = klemm(P.x - (P.f || 1) * 120, L + 70, R - 70); geh(B.ziel, 3.6 * s); if (u % 5 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-50, 50), y: GY - rnd(4, 60), vx: 0, vy: -.4, c: wahl(FARBEN), t: 0, T: 18, g: 0, s: 2 }); } if (u > 96 / s) { B.phase = 1; B.z1 = T; drehZu(); Ton.spiel('warn'); } }
    else { const w = T - B.z1; B.unten = false; B.tarn = Math.max(0, (B.tarn || 0) - .07); if (w < 24 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (w < 24 / s + 1) Ton.spiel('schwer'); if (w < 24 / s + 9) { B.x = klemm(B.x + B.f * 8, L + 70, R - 70); const a = (P.x - B.x) * B.f; if (a > -30 && a < 100 && P.y > B.y - 50) aua(16, B.x, 4); } if (w > 24 / s + 24) { B.tarn = 0; if (!nochmal()) muede(125); } } }
  } else if (B.st === 'farben') { // Farbkleckse, jede Lache bleibt liegen
    drehZu(); if (T < 34) geh(P.x < mitte ? R - 80 : L + 80, 4.6); else { const q = T - 34, i = q % 18; B.bild = i < 9 ? 'holt' : 'zunge'; if (i === 9) { const z = P.x + rnd(-90, 90), x = B.x + B.f * 60, y = B.y - 18; BOESE({ k: 'klecks', kaputt: 1, x, y, vx: klemm((z - x) / 58, -6.4, 6.4), vy: -3, T: 200, dmg: 10, c: FARBEN[(T >> 3) % 8] }); Ton.spiel('schuss'); } if (q > wild(9, 7) * 18) bossWeiter(); }
  } else if (B.st === 'schwanz') { // peitscht mit dem Schwanz: Wellen, dann ein hoher Schlag
    geh(mitte, 5); if (!B.lauf) drehZu(); const q = (T - 34) % 80, n = Math.floor((T - 34) / 80); if (T > 34) { if (n >= wild(3, 2)) return muede(95); B.bild = q < 36 ? 'holt' : 'hieb'; if (q === 4) Ton.spiel('warn'); if (q === 36) { knallen(6); wellen(B.x, 4.6, '#ff7ae0'); } if (q === 58) { Ton.spiel('schwung'); for (const f of [1, -1]) BOESE({ k: 'sichel', x: B.x + f * 50, y: GY - 96, vx: f * 7, T: 112, dmg: 12 }); } }
  /* Ursaro */
  } else if (B.st === 'pranken') { // richtet sich auf und schmettert beide Pranken nieder
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 96, L + 80, R - 80), 3 * s) || u > 60) { B.phase = 1; B.z0 = T; Ton.spiel('warn'); } } else if (u < 32 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (u < 32 / s + 1) { knallen(10); staub(B.x + B.f * 80, GY, 14); for (let i = 0; i < 6; i++) BOESE({ k: 'zacke', x: B.x + B.f * (130 + i * 38), y: GY, warte: 3 + i * 6, T: 28, dmg: 13, h: 64 - i * 4 }); } if (u < 32 / s + 7) { const a = (P.x - B.x) * B.f; if (a > -30 && a < 128 && P.y > B.y - 60) aua(18, B.x, 5); } if (u > 32 / s + 28 && !nochmal()) muede(110); }
  } else if (B.st === 'wurf') { // wirft Brocken, die am Boden zerspringen
    drehZu(); if (T < 36) geh(P.x < mitte ? R - 84 : L + 84, 4.4); else { const q = T - 36, i = q % 48; B.bild = i < 24 ? 'holt' : 'hieb'; if (i === 2) Ton.spiel('warn'); if (i === 24) { const x = B.x + B.f * 40, y = B.y - 60; BOESE({ k: 'klumpen', x, y, vx: klemm((P.x - x) / 62, -6.4, 6.4), vy: -5.6, T: 200, dmg: 15 }); Ton.spiel('schwer'); } if (q > wild(5, 4) * 48) bossWeiter(); }
  } else if (B.st === 'bruell') { // Gebrüll drückt zurück, Kristalle wachsen im Wechsel
    geh(B.f > 0 ? L + 84 : R - 84, 5); if (!B.lauf) B.f = B.x < mitte ? 1 : -1; const q = T - 40; if (q > 0) { B.bild = 'holt'; if (q === 1) { Ton.spiel('schwer'); wackel(8); } if (q % 12 === 0) G.fx.push({ k: 'ring', x: B.x + B.f * 50, y: B.y - 40, c: '#5ae8ff', R: 150, t: 0, T: 24 }); if (P.st !== 'dash' && P.st !== 'ko') { P.x += B.f * .8; rand(); } if (q % 58 === 10) { const n = Math.floor(q / 58); if (n >= wild(4, 3)) return muede(100); Ton.spiel('warn'); for (let i = 0; i < 7; i++) BOESE({ k: 'zacke', x: L + 22 + (n % 2) * 36 + i * 72, y: GY, warte: 40, T: 30, dmg: 13, h: 60 }); } if (q % 58 > 10 && q % 58 < 50 && q % 6 < 3) B.gitter = Math.floor(q / 58) % 2 + 1; else B.gitter = 0; }
  } else if (B.st === 'ansturm') { // volle Fahrt gegen die Wand, Brocken fallen
    if (u === 1) B.f = seite(); if (u < 60 / s) { geh(B.f > 0 ? L + 86 : R - 86, 6); B.f = B.x < mitte ? 1 : -1; if (u > 26) { B.warn = 1; B.wy = GY - 80; B.wh = 80; B.bild = 'holt'; } if (u === 27) Ton.spiel('warn'); } else { B.warn = 0; B.lauf = true; B.x += B.f * 7.6 * s; if (T % 3 === 0) { staub(B.x - B.f * 50, GY, 3); wackel(2); } beruehrt(18, 88); if (wand(84)) { B.x = klemm(B.x, L + 84, R - 84); knallen(12); for (let i = 0; i < 4; i++) BOESE({ k: 'kristallfall', x: rnd(L + 40, R - 40), y: -30, warte: 20 + i * 12, T: 200, dmg: 12, c: '#ffd87a' }); muede(145); } }
  /* Strigara */
  } else if (B.st === 'krallen') { // lautloser Sturz auf die markierte Stelle
    if (u < 50 / s) { drehZu(); zu(B.ziel = klemm(P.x, L + 60, R - 60), 44, .11, 8); B.bild = 'steil'; } else if (u < 70 / s) { B.warn = 3; if (u < 50 / s + 1) Ton.spiel('warn'); zu(B.ziel, 36, .2, 6); } else { B.warn = 0; B.bild = 'sturz'; if (B.y < 176) { B.y += 12; beruehrt(17, 56); if (B.y >= 176) { B.y = 176; knallen(9); staub(B.x, GY, 16); wellen(B.x, 4, '#52ff9e'); B.z1 = T; } } else if (T - B.z1 > 14) { if (nochmal()) B.y = 170; else muede(125); } }
  } else if (B.st === 'gefieder') { // Federn in Wellen, mal von links, mal von rechts
    if (T === 1) B.f = seite(); zu(B.f > 0 ? L + 70 : R - 70, 66 + sin(T * .06) * 10, .07, 8); const q = T - 40; if (q > 0 && q % 46 === 1) { const n = Math.floor(q / 46); if (n >= wild(5, 4)) return bossWeiter(); Ton.spiel('schwung'); const l = Math.floor(rnd(1, 7)); for (let i = 0; i < 8; i++) if (i !== l) BOESE({ k: 'feder', kaputt: 1, x: B.x + B.f * 20, y: B.y, vx: B.f * (.3 + i * .92), vy: 3.2 - i * .17, T: 160, dmg: 11 }); if (n % 2) B.f = -B.f; }
  } else if (B.st === 'nacht') { // löscht das Licht; nur rund um die Figuren bleibt es hell
    B.dunkel = Math.min(1, (B.dunkel || 0) + .03); zu(mitte + sin(T * .03) * 170, 60, .05, 5); B.f = cos(T * .03) > 0 ? 1 : -1; const q = T - 50; if (T === 2) { Ton.spiel('lupe'); sag('Nacht!', 'Achte auf das Leuchten am Rand'); } if (q > 0 && q % 40 === 1) { const n = Math.floor(q / 40); if (n >= wild(6, 5)) { B.dunkel = 0; G.blitz = 8; return muede(120); } const f = Math.random() < .5 ? 1 : -1, tief = Math.random() < .6; Ton.spiel('warn'); BOESE({ k: 'dunkelstrahl', x: f > 0 ? L - 4 : R + 4, y: tief ? GY - 16 : GY - 92, f, warte: 36, T: 16, dmg: 13 }); }
  } else if (B.st === 'blick') { // zwei Strahlen aus den Augen wandern aufeinander zu
    zu(mitte, 62, .07, 7); drehZu(); const q = T - 44, d = wild(130, 160); B.augen = null; if (q > 0) { const n = Math.floor(q / (d + 30)), i = q % (d + 30); if (n >= 2) return muede(105); const k = i < 40 ? 0 : (i - 40) / (d - 40), w = n % 2 ? .12 + k * .95 : 1.12 - k * .92; if (i < d) { B.augen = [w, i >= 40]; if (i === 1) Ton.spiel('warn'); if (i === 40) Ton.spiel('kraft'); if (i >= 40) for (const f of [1, -1]) if (strahlAb(B.x + B.f * 34, B.y - 8, PI / 2 + f * w, 420, 4)) aua(14, P.x - P.f, 2); } }
  }
}
function boss3Vorn(B) { // zusätzliche Zeichen vor dem Kolox: Linien, Zunge, Augenstrahlen, Gitterwarnung
  if (B.hp <= 0) return; if (B.linie && B.st === 'zickzack' && G.t % 6 < 4) { const a = Math.atan2(B.zy1 - B.y, B.zx1 - B.x); strahlMale(B.x, B.y, a, Math.hypot(B.zx1 - B.x, B.zy1 - B.y), 1, [[1, '#ff5a8a']]); }
  if (B.zl > 0 && B.st === 'zunge') { const x = B.x + B.f * 58, y = GY - 46, l = B.zl; for (const [w, c] of [[6, '#7a1a5a'], [4, '#ff5ab0'], [1.4, '#ffc0e8']]) { C.fillStyle = c; C.fillRect(B.f > 0 ? x : x - l, y - w, l, 2 * w); } C.fillStyle = '#ff7ac8'; C.beginPath(); C.arc(x + B.f * l, y, 10, 0, 7); C.fill(); C.fillStyle = '#ffe0f4'; C.fillRect(x + B.f * l - 4, y - 6, 5, 4); }
  if (B.augen && B.st === 'blick') for (const f of [1, -1]) { const [w, an] = B.augen, x = B.x + B.f * 34, y = B.y - 8; if (an) strahlMale(x, y, PI / 2 + f * w, 420, 5, [[1, '#1f8a5a'], [.7, '#52ff9e'], [.35, '#ffffff']]); else if (G.t % 8 < 4) strahlMale(x, y, PI / 2 + f * w, 420, .7, [[1, '#a0ffc8']]); }
  if (B.gitter && B.st === 'bruell') for (let i = 0; i < 7; i++) { C.fillStyle = '#ff5ac866'; C.fillRect(BOSSX + 22 + (B.gitter - 1) * 36 + i * 72 - 14, GY - 4, 28, 6); }
  if (B.schatten) for (const q of B.schatten) if (q.warn && B.warn === 3) warnung(q.x - 44, 60, 88, GY - 60);
}
let NACHT;
function nachtBild(a, cx, cy) { // dunkle Fläche mit Lichtkreisen um alle, die leuchten
  if (!NACHT) { NACHT = document.createElement('canvas'); NACHT.width = W / 2; NACHT.height = H / 2; NACHT.hd = .5; } const x = NACHT.getContext('2d'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, W / 2, H / 2); x.fillStyle = '#04021a'; x.fillRect(0, 0, W / 2, H / 2); x.globalCompositeOperation = 'destination-out';
  const kreis = (px, py, r) => { px /= 2; py /= 2; r /= 2; const g = x.createRadialGradient(px, py, r * .35, px, py, r); g.addColorStop(0, '#000'); g.addColorStop(1, '#0000'); x.fillStyle = g; x.fillRect(px - r, py - r, 2 * r, 2 * r); }; for (const p of TRUPP) if (!p.raus) kreis(p.x - cx, p.y - 46 - cy, 96); if (G.boss) kreis(G.boss.x + G.boss.f * 34 - cx, G.boss.y - 6 - cy, 40); for (const s of G.shots) if (s.k === 'dunkelstrahl') { for (let i = 0; i < 480; i += 60) kreis(s.x + s.f * i - cx, s.y - cy, s.warte > 0 ? 26 : 60); }
  C.globalAlpha = .9 * a; C.imageSmoothingEnabled = true; C.drawImage(NACHT, 0, 0, W, H); C.imageSmoothingEnabled = false; C.globalAlpha = 1;
}
function prismaLuft(cam) { // bunte Splitter schweben, in Level 14 treiben sie im Sturm
  const v = V.n === 14 ? 2.6 : .5; for (let i = 0; i < 24; i++) { const z = .5 + (i % 5) * .2, x = (((i * 71 - cam * z * .5 - G.t * v * z) % W) + W) % W, y = (((i * 47 + sin(G.t * .02 + i) * 10 - G.t * .15 * z) % H) + H) % H; C.globalAlpha = .35 + .3 * sin(G.t * .06 + i * 2); C.fillStyle = V.n === 15 && i % 2 ? '#ffffff' : FARBEN[i % 8]; C.fillRect(R(x), R(y), 1 + i % 2, 2 + i % 3); } C.globalAlpha = 1;
}

/* ---------- Obsidian, Blutrot im Bann und das Spiegelbild ---------- */
Object.assign(ART, {
  obsidian: { name: 'OBSIDIAN', art: 'Der erste Ranger', ranger: 1, hp: 1000, v: 2.2, nah: 92, weit: 124, wind: 21, hit: 8, rec: 32, dmg: 14, halt: 175, g: '#c88aff', R: 112, dick: 14, wut: 'Genug Farbe!', meister: 1, zug: [['abc', 0, 150, 3], ['ab', 0, 150, 1], ['stich', 100, 360, 2], ['schritt', 0, 480, 3], ['splitterregen', 90, 480, 2], ['strahl', 110, 480, 3]] },
  bann: { ...ART.blut, art: 'Im Bann des schwarzen Kristalls', sheet: 'blut', hp: 780, g: '#c05aff', wut: 'Kaya … hör nicht auf!' },
  spiegel: { name: 'SPIEGELBILD', art: 'So stark wie du, aber allein', ranger: 1, hp: 430, v: 2.5, nah: 74, weit: 102, wind: 20, hit: 7, rec: 34, dmg: 11, halt: 110, g: '#dfe8ff', R: 94, dick: 12, wut: 'Wir brauchen niemanden!', dunkel: 1, zug: [['abc', 0, 130, 3], ['ab', 0, 130, 2], ['stich', 90, 320, 2], ['sprung', 90, 300, 2], ['sicheln', 140, 480, 2]] }
});
for (const k of ['obsidian', 'bann', 'spiegel']) EIGEN[k] = rangerTick;
Object.assign(ZUGBILD, { schritt: 'b', splitterregen: 'c', strahl: 'a' });
function dunkelZug(e, A, d, wut, L, R) { // Obsidians eigene Angriffe; true heißt erledigt
  if (e.n === 'schritt') { G.fx.push({ k: 'saeule', x: e.x, y: e.y, c: '#5a2a9a', t: 0, T: 16 }); funken(e.x, e.y - 50, '#c88aff', 14, 4); const f = P.f || 1; let x = P.x - f * 66; if (x < L + 30 || x > R - 30) x = P.x + f * 66; e.x = klemm(x, L + 30, R - 30); e.y = GY; e.vy = 0; e.f = sign(P.x - e.x) || 1; G.fx.push({ k: 'saeule', x: e.x, y: e.y, c: '#c88aff', t: 0, T: 16 }); Ton.spiel('lupe'); e.st = 'holt'; e.n = 'b'; e.serie = wut ? 'c' : ''; e.t = -6; e.eile = .9; return true; }
  if (e.n === 'splitterregen') { const n = wut ? 9 : 7, l = Math.floor(rnd(0, n)); for (let i = 0; i < n; i++) if (i !== l) BOESE({ k: 'kristallfall', x: L + 30 + i * (R - L - 60) / (n - 1), y: -30, warte: 30 + (i * 5) % 14, T: 200, dmg: 11, c: '#6a5a9a' }); Ton.spiel('wandel'); return true; }
  if (e.n === 'strahl') { const tief = Math.random() < .65; BOESE({ k: 'dunkelstrahl', x: e.x + e.f * 50, y: tief ? GY - 14 : GY - 84, f: e.f, warte: 18, T: 18, dmg: 14 }); if (wut) BOESE({ k: 'dunkelstrahl', x: e.x + e.f * 50, y: tief ? GY - 84 : GY - 14, f: e.f, warte: 58, T: 18, dmg: 14 }); return true; }
  return false;
}
Object.assign(SPRECHER, { bann: { name: 'BLUTROT', c: '#c05aff', bild: 'blut' }, spiegel: { name: 'SPIEGELBILD', c: '#dfe8ff', bild: 'ren' } });

/* ---------- Bekehrte Ranger als Spielfiguren ---------- */
const VERB = { rost: 11, gift: 12, blut: 14 }; // dabei, sobald dieses Level geschafft ist
Object.assign(HELD, {
  rost: { name: 'ROST', waffe: 'Kreissäge', art: 'Schwer und zäh', c: '#e08a50', g: '#7af0d0', v: 2.2, weit: 104, hint: 14, R: 102, dick: 18, zeit: [9, 3, 7, 11], dmg: [18, 20, 32], kraft: 'Ausverkauf', pate: 'bero' },
  gift: { name: 'GIFTGRÜN', waffe: 'Sicheln', art: 'Stiehlt mit ihrer Kraft Energie zurück', c: '#a6f04a', g: '#c8ff3a', v: 3.3, weit: 84, hint: 12, R: 84, dick: 12, zeit: [2, 2, 4, 5], dmg: [8, 8, 15], kraft: 'Farbraub', pate: 'ren' },
  blut: { name: 'BLUTROT', waffe: 'Morgenstern', art: 'Kayas Lehrer, wuchtig und weit', c: '#ff5a4a', g: '#ff7a3a', v: 2.5, weit: 114, hint: 40, R: 110, dick: 15, zeit: [6, 3, 6, 9], dmg: [13, 14, 23], kraft: 'Letzte Lektion', pate: 'kaya' }
});
for (const k in VERB) { const B = BILDER[k]; B.ko = [B.hurt[0], B.knie[0], B.knie[1], B.knie[2]]; }
const KRAFT3 = {
  rost(t, o, h) { P.bildK = ['a', t < 12 ? 0 : 2]; if (t === 12) { Ton.spiel('schwer'); wackel(4); for (const f of [1, -1]) G.shots.push({ k: 'saegegut', von: 'gut', x: P.x + f * 30, y: GY - 15, vx: f * 5.6, vy: 0, t: 0, T: 78, dmg: 13, c: h.g, opfer: new Set() }); } if (t > 34) P.st = 'frei'; },
  gift(t, o, h) { P.bildK = t < 8 ? ['a', 0] : t < 26 ? ['a', 2] : ['c', 2]; if (t >= 8 && t < 26) { P.vx = P.f * 9; P.vy = 0; if (t % 2) G.fx.push({ k: 'geist', n: 'gift', r: BILDER.gift.a[9], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 14 }); const n = treffe([P.x - 56, P.y - 112, P.x + 56, P.y + 4], 22, o); if (n) { G.hp.gift = Math.min(100, G.hp.gift + 7 * n); for (let i = 0; i < 8; i++) G.fx.push({ k: 'p', x: P.x + rnd(-40, 40), y: P.y - rnd(20, 90), vx: 0, vy: -1.2, c: '#c8ff3a', t: 0, T: 22, g: 0, s: 3 }); } } if (t === 26) { P.vx = 0; hieb(P, 'c', 92, 16, h.g); P.opfer.clear(); treffe([P.x - 120, P.y - 120, P.x + 120, P.y + 4], 18, { ...o, heb: 1 }); } if (t > 38) P.st = 'frei'; },
  blut(t, o, h) { P.bildK = ['c', t < 16 ? 0 : t < 19 ? 1 : 2]; if (t === 19) { hieb(P, 'c', 114, 20, h.g); wackel(7); Ton.spiel('wumms'); for (let i = 0; i < 5; i++) G.shots.push({ k: 'glutsaeule', von: 'gut', x: P.x + P.f * (54 + i * 48), y: Math.min(GY, P.y), vx: 0, vy: 0, warte: i * 5, t: 0, T: 20, dmg: 34, c: h.g, opfer: P.opfer }); } if (t > 44) P.st = 'frei'; }
};
