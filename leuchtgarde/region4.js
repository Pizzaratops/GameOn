/* Light Force – Region 4, das Amt für verlorenes Licht: Gegner, Gefahren, der endlose Flur, die Prüfstelle, Falenor und die Szenen */
'use strict';
const ZIMMER = {}; // je Level eigene Regeln: tick, welt (hinter den Figuren), hinten (hinter dem Kolox), vorn (über allem)
const T4 = BILDER.tiere4;
Object.assign(ART, { // tier 4: Bild aus tiere4.png
  schreiber: { name: 'Schreiber', hp: 62, v: 1.7, dmg: 11, h: 58, tier: 4 },
  akte: { name: 'Fliegende Akte', hp: 40, v: 1.8, dmg: 9, h: 40, tier: 4, flug: 1 },
  stempler: { name: 'Stempler', hp: 120, v: 1, dmg: 14, h: 70, tier: 4, zaeh: 1 },
  siegel: { name: 'Rollendes Siegel', hp: 66, v: 1.5, dmg: 12, h: 42, tier: 4 },
  grau: { name: 'DIE PRÜFSTELLE', art: 'Ein Ranger ohne Farbe', ranger: 1, hp: 1060, v: 2, nah: 90, weit: 122, wind: 22, hit: 8, rec: 36, dmg: 14, halt: 180, g: '#fff2cc', R: 110, dick: 17, wut: 'Ihr Widerstand ist eingeplant.', zug: [['abc', 0, 150, 3], ['ab', 0, 150, 1], ['akten', 110, 480, 3], ['stempelreihe', 0, 480, 3], ['sprung', 100, 360, 2], ['stich', 120, 360, 1]] }
});
Object.assign(ZUGBILD, { akten: 'b', stempelreihe: 'c' });
Object.assign(SPRECHER, { grau: { name: 'DIE PRÜFSTELLE', c: '#fff2cc' } }); KOPF.grau = [5, -96];

/* ---------- Gegner ---------- */
Object.assign(EIGEN, {
  grau: rangerTick,
  schreiber(e, A, d, ad, L, R) { // hält Abstand, zielt mit der Feder und sticht weit nach vorn
    if (umgehauen(e)) return amBoden(e, 24); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 128 ? sign(d) : ad < 84 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 170 && abs(P.y - e.y) < 90 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t < 18) e.f = sign(d) || 1; if (e.t > 28) { e.st = 'haut'; e.t = 0; e.vx = e.f * 8.6; Ton.spiel('husch'); } }
    else if (e.st === 'haut') { if (!e.los || grund(e.x + e.vx * 3)) e.x += e.vx; e.vx *= .84; const q = (P.x - e.x) * e.f; if (e.t < 11 && q > -14 && q < 58 && P.y > e.y - 52 && P.y - 88 < e.y - 12) aua(A.dmg, e.x); if (e.t > 18) { e.st = 'ruht'; e.t = 0; } }
    else if (e.t > 32) { e.st = 'geht'; e.t = 0; e.warte = rnd(30, 80); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  },
  akte(e, A, d, ad, L, R) { // klappt auf und verliert Blätter, die herabsegeln
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    e.f = sign(d) || 1; if (e.st === 'geht') { const zx = klemm(P.x - e.f * 70 + sin(e.anim * .02 + e.ph) * 90, L + 40, R - 40), zy = klemm(P.y - 140, 50, 100) + sin(e.anim * .08 + e.ph) * 14; e.x += klemm((zx - e.x) * .03, -A.v, A.v); e.y += klemm((zy - e.y) * .06, -1.7, 1.7); if (e.da && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t > 26) { e.st = 'haut'; e.t = 0; } }
    else { if (e.t % 9 === 1 && e.t < 30) { BOESE({ k: 'blatt', kaputt: 1, x: e.x, y: e.y + 8, vx: klemm(d / 60, -2, 2) + (e.t - 14) * .07, ph: e.t, T: 190, dmg: A.dmg }); Ton.spiel('blatt'); } if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(90, 140); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  stempler(e, A, d, ad, L, R) { // springt hoch und stempelt die Stelle, an der die Figur stand
    if (umgehauen(e)) return amBoden(e, 20);
    if (e.st === 'geht') { falle(e); zufuss(e, d, L, ad > 90 ? sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 240 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); e.f = sign(d) || 1; if (e.t > 34) { e.st = 'haut'; e.t = 0; e.vy = -9.4; e.boden = false; e.vx = klemm(d / 42, -5, 5); if (e.los && !grund(e.x + e.vx * 44)) e.vx = 0; Ton.spiel('sprung'); } }
    else if (e.st === 'haut') { falle(e); e.x += e.vx; if (e.vy > 1 && ad < 32 && P.y > e.y - 20 && P.y - 88 < e.y) aua(A.dmg, e.x, 4); if (e.boden && e.t > 3) { e.st = 'ruht'; e.t = 0; e.vx = 0; wackel(5); Ton.spiel('wumms'); staub(e.x, e.y, 10); if (e.y >= GY - 2) { for (const f of [1, -1]) BOESE({ k: 'welle', x: e.x + f * 26, y: GY, vx: f * 3, T: 34, dmg: 9, c: '#ff5a4a' }); G.fx.push({ k: 'abdruck', x: e.x, y: GY, t: 0, T: 160 }); } } }
    else { falle(e); if (e.t > 48) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 100); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 28, R - 28);
  },
  siegel(e, A, d, ad, L, R) { // glüht auf, rollt durch und lässt heißes Wachs liegen
    if (umgehauen(e)) return amBoden(e, 24); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 150 ? sign(d) : ad < 100 ? -sign(d) : 0, A.v); e.roll = (e.roll || 0) + e.vx / 20; if (e.da && --e.warte <= 0 && ad < 240 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.f = e.t < 20 ? sign(d) || 1 : e.f; e.roll = (e.roll || 0) + e.t * .012 * e.f; if (e.t > 32) { e.st = 'haut'; e.t = 0; Ton.spiel('schwer'); } }
    else if (e.st === 'haut') { const v = e.f * 5.6; if (!e.los || grund(e.x + v * 4)) e.x += v; e.roll += v / 20; if (e.t % 17 === 5) BOESE({ k: 'lache', x: e.x, y: GY, T: 100, dmg: 7, c: '#d8303a' }); if (ad < 28 && P.y > e.y - 34) aua(A.dmg, e.x); if (!e.los && (e.x < L + 24 || e.x > R - 24)) { e.f = -e.f; e.x = klemm(e.x, L + 25, R - 25); Ton.spiel('klirr'); } if (e.t > 62) { e.st = 'ruht'; e.t = 0; } }
    else if (e.t > 44) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 100); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  }
});
function tier4Bild(e) {
  const k = e.k; if (k === 'siegel') return e.st === 'holt' ? T4.siegelA[(e.t >> 2) % 3] : zyk(T4.siegel, (e.roll || 0) * (e.f || 1), 2 * PI);
  if (k === 'akte') return e.st === 'holt' ? hin(T4.akteA, e.t, 14) : e.st === 'haut' ? T4.akteA[2] : zyk(T4.akte, e.anim, 24);
  const F = T4[k + 'A']; if (e.st === 'holt') return F[Math.min(3, e.t >> 2)]; if (e.st === 'haut') return k === 'stempler' ? F[e.vy < 2 ? 3 : 0] : F[Math.min(6, 4 + (e.t >> 1))]; if (e.st === 'ruht') return F[e.t < 20 ? 6 : e.t < 28 ? 5 : 0];
  return abs(e.vx) > .2 && e.st === 'geht' ? zyk(T4[k], e.anim, k === 'stempler' ? 36 : 30) : F[0];
}
function amtZug(e, A, d, wut, L, R) { // Angriffe der Prüfstelle; true heißt erledigt
  if (e.n === 'akten') { for (let i = 0; i < (wut ? 5 : 3); i++) BOESE({ k: 'blattflug', kaputt: 1, x: e.x + e.f * (40 + i * 20), y: GY - [18, 94, 18, 94, 56][i], vx: e.f * (4.4 + i * .3), T: 130, dmg: 10 }); Ton.spiel('blatt'); Ton.spiel('schwung'); return true; }
  if (e.n === 'stempelreihe') { const m = wut ? 5 : 3; for (let i = 0; i < m; i++) BOESE({ k: 'stempelfall', x: klemm(P.x + (i ? (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 104 : 0), L + 30, R - 30), y: -20, warte: 34 + i * 7, T: 46, dmg: 13 }); Ton.spiel('schwer'); return true; }
  return false;
}
{ const alt = dunkelZug; dunkelZug = (...a) => amtZug(...a) || alt(...a); }

/* ---------- Gefahren und Geschosse ---------- */
const papier = (x, y, n = 6) => { for (let i = 0; i < n; i++) G.fx.push({ k: 'zettel', x: x + rnd(-16, 16), y: y + rnd(-10, 10), vx: rnd(-2.4, 2.4), vy: rnd(-3.4, -.6), g: .06, ph: rnd(0, 6), t: 0, T: rnd(30, 60) }); };
GEFAHR2.aufruf = g => { const t = g.t = (G.zeit + g.v) % 260; if (t === 90) { g.an = abs(P.x - g.x) < 260 && P.st !== 'ko'; if (g.an) { g.z = P.x; Ton.spiel('warn'); } } if (!g.an) return; if (t < 130) g.z += klemm(P.x - g.z, -3.4, 3.4); if (t === 154) { for (let i = -1; i < 2; i++) BOESE({ k: 'buendel', x: g.z + i * 26, y: -30 - abs(i) * 26, T: 120, dmg: 13 }); } if (t > 200) g.an = false; };
function gefahr4Bild(g) {
  if (g.k !== 'aufruf' || !g.an) return; const t = g.t, a = Math.min(1, (t - 90) / 10, (200 - t) / 16), z = g.z; C.fillStyle = t > 130 ? '#ff7a5a' : '#ffe9a0'; for (const [w, q] of [[44, .16], [30, .18]]) { C.globalAlpha = a * q * (t > 130 && t % 8 < 4 ? 1.8 : 1); C.beginPath(); C.moveTo(z - 8, -80); C.lineTo(z + 8, -80); C.lineTo(z + w, GY); C.lineTo(z - w, GY); C.fill(); } C.globalAlpha = a; C.fillRect(R(z) - 40, GY - 1, 80, 2); C.globalAlpha = 1;
}
Object.assign(FLUG2, {
  blatt(s) { s.vy = .95 + .3 * sin(s.t * .09); s.x += s.vx * .4 + cos(s.t * .09 + (s.ph || 0)) * 1.7; s.y += s.vy; if (nah(s, 13, s.y - 6, s.y + 6) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 3 && grund(s.x)) s.t = s.T; return true; },
  blattflug(s) { s.x += s.vx; s.y += sin(s.t * .22) * .5; if (nah(s, 17, s.y - 6, s.y + 6) && aua(s.dmg, s.x)) { s.t = s.T; papier(s.x, s.y, 3); } return true; },
  buendel(s) { s.vy += .34; s.y += s.vy; if (nah(s, 19, s.y - 10, s.y + 10) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 8 && grund(s.x)) s.t = s.T; if (s.t >= s.T) { papier(s.x, s.y); Ton.spiel('klirrtopf'); wackel(2); } return true; },
  stempelfall(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t < 10) { s.y = -20 + (GY + 20) * (s.t / 9) ** 2; if (s.t > 4 && abs(P.x - s.x) < 32 && P.y > s.y - 40 && P.y - 88 < s.y) aua(s.dmg, s.x + (P.x > s.x ? -4 : 4), 4); if (s.t === 9) { wackel(4); Ton.spiel('wumms'); staub(s.x, GY, 7); G.fx.push({ k: 'abdruck', x: s.x, y: GY, t: 0, T: 150 }); } } else { s.y = GY; if (s.t > 26) s.y = GY - (s.t - 26) ** 2 * .7; } return true; },
  siegelroll(s) { s.x += s.vx; if (s.t % 4 === 0) G.fx.push({ k: 'p', x: s.x, y: GY - 3, vx: 0, vy: -.6, c: '#ff5a4a', t: 0, T: 16, g: 0, s: 2 }); if (abs(P.x - s.x) < 22 && P.y > GY - 28) aua(s.dmg, s.x - s.vx * 4); return true; },
  schuppe(s) { s.vy = .9 + .25 * sin(s.t * .07 + s.ph); s.x += sin(s.t * .05 + s.ph) * 1.5; s.y += s.vy; if (nah(s, 11, s.y - 6, s.y + 6) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 4 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 4, '#ffcf6a', 4, 2); } return true; }
});
const zettelBild = (x, y, w, z = 1) => { C.save(); C.translate(x, y); C.rotate(sin(w) * .7); C.scale(z, z * (.35 + .65 * abs(cos(w * .8)))); C.fillStyle = '#2a2420'; C.fillRect(-10, -7, 20, 14); C.fillStyle = '#f2e8cc'; C.fillRect(-9, -6, 18, 12); C.fillStyle = '#a89674'; C.fillRect(-6, -3, 12, 1); C.fillRect(-6, 0, 12, 1); C.fillRect(-6, 3, 7, 1); C.fillStyle = '#d8303a'; C.fillRect(4, 2, 3, 3); C.restore(); };
Object.assign(MAL2, {
  blatt(s) { zettelBild(s.x, s.y, s.t * .09 + (s.ph || 0)); }, blattflug(s) { zettelBild(s.x, s.y, s.t * .3, 1.25); for (let i = 1; i < 4; i++) { C.globalAlpha = .3 - i * .07; C.fillStyle = '#fff2cc'; C.fillRect(s.x - sign(s.vx) * (10 + i * 10) - 5, s.y - 4 + i * 2, 10, 2); } C.globalAlpha = 1; },
  buendel(s) { for (let i = 0; i < 4; i++) { C.fillStyle = ['#efe4c8', '#7c5a2c', '#efe4c8', '#b8242c'][i]; C.fillRect(s.x - 17 + i % 2 * 2, s.y - 9 + i * 5, 32, 4); C.fillStyle = '#2a1a1c'; C.fillRect(s.x - 17 + i % 2 * 2, s.y - 5 + i * 5, 32, 1); } },
  stempelfall(s) { if (s.warte > 0) { if (s.warte < 36) { C.globalAlpha = s.warte % 8 < 4 ? .8 : .35; C.fillStyle = '#ff4a4a'; C.fillRect(s.x - 28, GY - 3, 56, 4); C.globalAlpha *= .25; C.fillRect(s.x - 28, -60, 56, GY + 60); C.globalAlpha = 1; } return; } C.fillStyle = '#7c5a2c'; C.fillRect(s.x - 4, -90, 8, s.y + 40); C.fillStyle = '#c89a4a'; C.fillRect(s.x - 4, -90, 2, s.y + 40); teil('stempelarm', s.x, s.y - 11); },
  siegelroll(s) { bild('tiere4', zyk(T4.siegel, s.x / 20 * sign(s.vx), 2 * PI), s.x, GY, sign(s.vx)); },
  schuppe(s) { const w = .5 + .5 * sin(s.t * .15 + s.ph); C.save(); C.translate(s.x, s.y); C.rotate(s.t * .05 + s.ph); C.fillStyle = '#8a4a1a'; C.fillRect(-6, -4 * w - 1, 12, 8 * w + 2); C.fillStyle = '#ffcf6a'; C.fillRect(-5, -4 * w, 10, 8 * w); C.fillStyle = '#fff6d8'; C.fillRect(-5, -4 * w, 4, 3 * w); C.restore(); }
});
function effekt4(f) { // Zettel und Stempelabdrücke
  if (f.k === 'zettel') { C.globalAlpha = Math.min(1, (f.T - f.t) / 12); zettelBild(f.x, f.y, f.t * .16 + f.ph, .8); C.globalAlpha = 1; return true; }
  if (f.k === 'abdruck') { C.globalAlpha = .75 * Math.min(1, (f.T - f.t) / 50); C.fillStyle = '#d8303a'; C.fillRect(f.x - 26, GY - 3, 52, 1); C.fillRect(f.x - 26, GY + 3, 52, 1); C.fillRect(f.x - 26, GY - 3, 1, 7); C.fillRect(f.x + 25, GY - 3, 1, 7); for (let i = 0; i < 6; i++) C.fillRect(f.x - 20 + i * 7, GY - 1, 5, 3); C.globalAlpha = 1; return true; }
  return false;
}
function amtLuft(cam) { // lose Blätter segeln durch den Schacht
  for (let i = 0; i < 11; i++) { const z = .5 + (i % 4) * .22, x = (((i * 97 - cam * z * .5 + sin(G.t * .01 + i) * 40) % (W + 40)) + W + 40) % (W + 40) - 20, y = (i * 59 + G.t * .35 * z) % (H + 30) - 15; C.globalAlpha = .28 + z * .25; zettelBild(x, y, G.t * .03 * z + i * 2, .35 + z * .3); } C.globalAlpha = 1;
}

/* ---------- Der Flur, der nicht aufhört ---------- */
const FLUR = ['', 'Hier waren wir doch gerade.', 'Zimmer 16. Schon wieder.', 'Kein Ende in Sicht. Vielleicht ist das der Sinn.', 'Auf der Bank liegt jetzt ein Hut mehr.', 'Im Amt kommt voran, wer umkehrt.'];
function flurTick() {
  if (V.szene && !G.archiv && !G.lock && G.kampf === V.szene[0] && P.x > V.szene[1]) { G.archiv = 1; szene(V.szene[2], () => {}, { buehne: false }); return; }
  if (!V.schleife || G.flur === -1 || G.lock) return; const [b, p] = V.schleife, F = TRUPP.filter(q => !q.raus), x = Math.max(...F.map(q => q.x)); G.flur ||= 0;
  if (x < b - p - 400 || x > b + 300) { G.flurX = 0; return; } G.flurX = Math.max(G.flurX || 0, x);
  if (G.flur > 0 && G.flurX - x > 130) { G.flur = -1; G.blitz = 10; Ton.spiel('wandel'); Ton.spiel('gut'); return sag('Der Flur gibt nach', 'Wer umkehrt, kommt voran'); }
  if (x < b) return; if (++G.flur > 5) { G.flur = -1; Ton.spiel('gut'); return sag('Nummer 16, bitte', 'Man hat euch lange genug warten lassen'); }
  const nahe = o => o.x > b - p - 500; for (const q of TRUPP) { q.x -= p; q.safe -= p; if (q._x !== undefined) q._x -= p; } for (const L of [G.foes, G.shots, G.items, G.fx]) for (const o of L) if (nahe(o)) { o.x -= p; if (o._x !== undefined) o._x -= p; } if (G.perle) { G.perle.x -= p; if (G.perle._x !== undefined) G.perle._x -= p; }
  G.camx -= p; if (G._cx !== undefined) G._cx -= p; G.flurV = (G.flurV || 0) + p; G.flurX = x - p; G.zeitFlur = G.zeit; Ton.spiel('blatt'); sag(FLUR[G.flur]);
  if (G.flur > 1 && G.foes.filter(e => e.st !== 'tot').length < 2) { const e = neuerGegner(['schreiber', 'akte', 'siegel'][G.flur % 3], G.camx + W + 30, G.flur % 3 === 1 ? 90 : GY); e.los = 1; }
}

function flurBild() { // der zusätzliche Hut auf der Bank
  if (G.flur < 4) return; for (const x of [3240, 3720, 4200]) { C.fillStyle = '#0c0a14'; C.fillRect(x - 9, GY - 30, 22, 4); C.fillRect(x - 5, GY - 41, 14, 12); C.fillStyle = '#2c2e44'; C.fillRect(x - 4, GY - 40, 4, 9); C.fillStyle = '#b8242c'; C.fillRect(x - 5, GY - 32, 14, 2); }
}

/* ---------- Falenor ---------- */
BOSSE.motte = { name: 'FALENOR', kurz: 'Falenor', hp: 4200, y: 84, w: 78, folge: ['laternen', 'schuppen', 'stempeln', 'aktensturm', 'laternen', 'siegelwurf', 'schuppen', 'aktensturm'], hilfe: 'akte' };
const LAMPEN = [84, 240, 396];
function amtTick(B, L, R, s, T, mitte, zu, beruehrt) {
  const wild = (a, c) => B.wut ? a : c, muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.bild = 'stun'; B.lampe = null; }, seite = () => P.x < mitte ? 1 : -1, drehZu = () => { B.f = sign(P.x - B.x) || B.f; }; B.bild = null;
  if (B.st === 'auftritt') { B.f = -1; zu(R - 110, 90, .03, 4); if (T % 9 === 0) papier(B.x, B.y, 1); if (T > 115) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += (180 - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffcf6a', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (T === 1) { B.zahl = 0; B.z0 = 0; B.phase = 0; } const u = T - B.z0;
  if (B.st === 'laternen') { // eine von drei Lampen geht an, dorthin stürzt der Falter
    if (u === 1) { const i = B.lampe ? wahl([0, 1, 2].filter(q => q !== B.lampe.i)) : P.x < L + 160 ? 0 : P.x > R - 160 ? 2 : 1; B.lampe = { i, x: L + LAMPEN[i] }; B.ziel = B.lampe.x; Ton.spiel('lupe'); }
    if (u < 46 / s) { drehZu(); zu(B.ziel, 44, .11, 9); B.bild = 'steil'; if (u > 14) B.warn = 3; if (u === 15) Ton.spiel('warn'); }
    else { B.warn = 0; B.bild = 'sturz'; if (B.y < 176) { B.y = Math.min(176, B.y + 11.5); beruehrt(17, 58); if (B.y >= 176) { wackel(8); Ton.spiel('wumms'); Ton.spiel('klirrtopf'); staub(B.x, GY, 14); for (const f of [1, -1]) BOESE({ k: 'welle', x: B.x + f * 40, y: GY, vx: f * 3.9 * s, T: 80, c: '#ffcf6a' }); B.z1 = T; } } else if (T - B.z1 > 16) { if (++B.zahl >= wild(5, 3)) muede(130); else { B.z0 = T; } } }
  } else if (B.st === 'schuppen') { // fliegt hin und her und verliert Flügelstaub; dazwischen bleibt Platz
    if (T === 1) B.f = seite(); if (T < 36) zu(B.f > 0 ? L + 40 : R - 40, 56, .1, 9); else { B.x += B.f * 3.5 * s; B.y = 56 + sin(T * .1) * 10; if (T % 12 === 0) { BOESE({ k: 'schuppe', kaputt: 1, x: B.x, y: B.y + 24, ph: (T / 12) * 1.7, T: 240, dmg: 10 }); if (T % 24 === 0) Ton.spiel('feder'); } if (B.x > R - 30 && B.f > 0 || B.x < L + 30 && B.f < 0) { B.f = -B.f; if (++B.zahl >= wild(4, 3)) bossWeiter(); } }
  } else if (B.st === 'stempeln') { // eine Reihe Stempel fährt herab, zwei Felder bleiben frei
    zu(mitte, 54, .06, 6); drehZu(); const q = T - 34; if (q > 0 && q % 78 === 1) { const n = Math.floor(q / 78); if (n >= wild(4, 3)) return muede(95); Ton.spiel('warn'); const l = Math.floor(rnd(0, 7)); for (let i = 0; i < 8; i++) if (i !== l && i !== l + 1) BOESE({ k: 'stempelfall', x: L + 30 + i * 60, y: -20, warte: 44, T: 46, dmg: 14 }); } if (q > 0) B.bild = q % 78 < 40 ? 'holt' : 'hieb';
  } else if (B.st === 'aktensturm') { // Blätter jagen quer durch den Raum, unten springen, oben stehen bleiben
    if (T === 1) B.f = seite(); zu(B.f > 0 ? L + 64 : R - 64, 96 + sin(T * .06) * 10, .07, 8); const q = T - 42; if (q > 0) { if (P.st !== 'dash' && P.st !== 'ko') { P.x += B.f * .55; rand(); } if (q % 34 === 1) { const n = Math.floor(q / 34); if (n >= wild(8, 6)) return muede(85); B.hoch = n && B.hoch === B.vor ? !B.hoch : Math.random() < .5; B.vor = B.hoch; Ton.spiel('schwung'); for (let i = 0; i < 3; i++) BOESE({ k: 'blattflug', kaputt: 1, x: B.x + B.f * (30 - i * 22), y: (B.hoch ? GY - 98 : GY - 18) - i * 5, vx: B.f * 5 * s, T: 130, dmg: 11 }); } B.bild = q % 34 < 17 ? 'hieb' : 'holt'; }
  } else if (B.st === 'siegelwurf') { // wirft Siegel, die am Boden entlangrollen
    zu(P.x < mitte ? R - 84 : L + 84, 110 + sin(T * .06) * 8, .05, 6); drehZu(); const q = T - 40; if (q > 0 && q % 44 === 1) { const n = Math.floor(q / 44); if (n >= wild(6, 4)) return muede(80); Ton.spiel('schwer'); BOESE({ k: 'siegelroll', x: B.x, y: GY, vx: B.f * (3.6 + n % 2 * 1.5) * s, T: 150, dmg: 12 }); } if (q > 0) B.bild = q % 44 > 26 ? 'holt' : 'hieb';
  }
}
function amtHinten(B) { // die drei Lampen stehen hinter allem
  LAMPEN.forEach((x, i) => { const an = B.hp > 0 && B.lampe && B.lampe.i === i, X = BOSSX + x; if (an) { C.globalAlpha = .2 + .08 * sin(G.t * .3); C.fillStyle = '#ffd878'; C.beginPath(); C.moveTo(X - 6, GY - 112); C.lineTo(X + 10, GY - 112); C.lineTo(X + 52, GY); C.lineTo(X - 48, GY); C.fill(); C.globalAlpha = 1; } teil('leuchte', X - 18, GY); if (!an) { C.globalAlpha = .55; C.fillStyle = '#1a2422'; C.fillRect(X - 8, GY - 120, 22, 10); C.globalAlpha = 1; } });
}

/* ---------- Die Szenen ---------- */
Object.assign(SZENEN, {
  l16: { titel: 'Der neunte Teller', level: 16, z: [
    ['', 'Drei Wochen ohne Kampf. Acht Ranger sitzen beim Essen. Gedeckt ist für neun.', 'tisch'],
    ['bero', 'Wer kommt noch?', 'tisch'], ['rost', 'Ich dachte, du hast gedeckt.', 'tisch'], ['bero', 'Ich dachte, du.', 'tisch'], ['', 'Niemand weiß, für wen der Teller ist. Niemand räumt ihn weg.', 'tisch'],
    ['', 'Am Morgen steht eine Tür am Strand. Nur die Tür. Kein Haus.', 'strand'],
    ['ren', '„Sie haben gewonnen. Bitte melden Sie sich zur Klärung.“', 'brief'], ['mika', 'Zur Klärung von was?', 'brief'], ['gift', 'Hinten steht noch etwas. „Ihr Erscheinen ist freiwillig. Ihr Nichterscheinen ist nicht vorgesehen.“', 'brief'],
    ['obsidian', 'Geht da nicht hinein. Bitte.', 'strand'], ['suri', 'Du kennst diese Tür?', 'strand'], ['obsidian', 'Ich habe mein halbes Leben damit verbracht, sie geschlossen zu halten.', 'strand'],
    ['kaya', 'Das hättest du früher sagen können.', 'strand'], ['obsidian', 'Ich habe es gesagt. Ihr habt mich dafür besiegt.', 'strand']] },
  archiv: { titel: 'Fünfzehn Akten', level: 16, z: [
    ['ren', 'Hammrak. Fangor. Narvox. Fünfzehn Akten. Das sind unsere Kämpfe, jeder Schlag.'], ['bero', 'Hier steht sogar, wo ich gestolpert bin.'], ['mika', 'Seht euch das Datum an.'], ['ren', 'Geschrieben am Tag davor. Jede einzelne.'],
    ['suri', 'Es gibt noch eine sechzehnte.'], ['kaya', '„Kaya öffnet diese Akte. Sie liest den Satz laut vor. Dann hört sie Schritte. Es sind die von“'], ['bero', 'Von wem?'], ['kaya', 'Da hört es auf. Die Tinte ist noch nass.']] },
  grau_vor: { titel: 'Die Prüfstelle', level: 16, gegner: 'grau', z: [['grau', 'Sie sind zu spät. Sie sind immer um diese Zeit zu spät.'], ['kaya', 'Welche Farbe bist du?'], ['grau', 'Das Feld ist leer. Bitte nicht ausfüllen.'], ['bero', 'Sind wir hier angeklagt?'], ['grau', 'Nein. Sie sind das Beweisstück.']] },
  grau_nach: { titel: 'Abgelehnt', level: 16, gegner: 'grau', z: [['grau', 'Vermerk: Widerstand. Wie vorgesehen.'], ['mika', 'Was sollen wir denn beweisen?'], ['grau', 'Dass es ein Draußen gibt.'], ['ren', 'Wir kommen doch von draußen.'], ['grau', 'Das steht in Ihrem Antrag. Er wurde abgelehnt.'], ['suri', 'Welcher Antrag? Wir haben nie einen gestellt.'], ['grau', 'Fünfzehn. Sie nennen sie Siege.']] },
  nach16: { titel: 'Das Schloss', level: 16, gegner: 'obsidian', z: [
    ['', 'Falenor sinkt zu Boden. Ihr sucht den trüben Splitter in ihm. Da ist keiner.'], ['suri', 'Er war nie unterworfen. Er hat nur die Tür bewacht.'],
    ['ren', 'Hier an der Wand. Sechzehn Kolox im Kreis, und in der Mitte die Tür. Das ist kein Wappen. Das ist ein Schloss.', 'schloss'], ['mika', 'Und wir haben jeden Riegel einzeln herausgezogen.', 'schloss'], ['bero', 'Und jedes Mal gejubelt.', 'schloss'],
    ['obsidian', 'Ich habe sie nicht gequält. Ich habe sie festgehalten. Trübe Splitter halten besser.'], ['kaya', 'Was ist dahinter?'], ['obsidian', 'Denk an den Urkristall. Alle Scherben flogen nach außen.', 'bruch'], ['ren', 'Dann hat ihn niemand zerschlagen. Er wurde von innen aufgebrochen.', 'bruch'],
    ['', 'In der letzten Schublade liegt ein Foto. Neun Ranger, Arm in Arm. Ein Gesicht ist sauber herausgeschnitten.', 'foto'], ['bero', 'Der neunte Teller.', 'foto'], ['kaya', 'Und wer hat das alles geschrieben? Der Brief, die Akten. Es ist immer dieselbe Schrift.', 'foto'],
    ['suri', 'Kaya.', 'foto'], ['suri', 'Das ist meine.', 'foto'], ['', 'Hinter der Tür klopft jemand. Dreimal. Höflich.', 'klopfen']] }
});
const raum = (x, a, b, boden) => { const g = x.createLinearGradient(0, 0, 0, 200); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = boden; x.fillRect(0, 196, W, 74); };
function tuerBild(x, cx, y, z, spalt = 0, t = 0) { // eine einzelne Tür; spalt: Licht unter und neben dem Blatt
  x.save(); x.translate(cx, y); x.scale(z, z); if (spalt) { x.globalAlpha = spalt * (.3 + .1 * sin(t * .09)); x.fillStyle = '#ffe9b0'; x.beginPath(); x.moveTo(-26, 0); x.lineTo(26, 0); x.lineTo(70, 44); x.lineTo(-70, 44); x.fill(); x.globalAlpha = 1; }
  x.fillStyle = '#1c1014'; x.fillRect(-33, -122, 66, 122); x.fillStyle = spalt ? '#fff2c8' : '#0c080c'; x.fillRect(-27, -116, 54, 116); x.fillStyle = '#6e4630'; x.fillRect(-26, -115, 52, 113); x.fillStyle = '#8a5a3e'; x.fillRect(-26, -115, 52, 2); x.fillRect(-26, -115, 2, 113); x.fillStyle = '#462c24'; for (const q of [-104, -50]) x.fillRect(-19, q, 38, 44); x.fillStyle = '#c89a4a'; x.fillRect(-13, -92, 26, 12); x.fillStyle = '#3a2410'; x.fillRect(-6, -89, 2, 6); x.fillRect(0, -89, 5, 1); x.fillRect(0, -89, 1, 6); x.fillRect(0, -84, 5, 1); x.fillRect(4, -86, 1, 3); x.fillRect(0, -87, 5, 1); x.fillStyle = '#e8b85a'; x.beginPath(); x.arc(19, -55, 3.4, 0, 7); x.fill(); x.restore();
}
const teller = (x, a, b, leer) => { x.fillStyle = '#00000055'; x.beginPath(); x.ellipse(a, b + 3, 18, 6, 0, 0, 7); x.fill(); x.fillStyle = '#e8e4f0'; x.beginPath(); x.ellipse(a, b, 17, 6, 0, 0, 7); x.fill(); x.fillStyle = '#b8b4c8'; x.beginPath(); x.ellipse(a, b, 11, 3.6, 0, 0, 7); x.fill(); if (!leer) { x.fillStyle = '#c87a3a'; x.beginPath(); x.ellipse(a, b - 2, 8, 3.4, 0, 0, 7); x.fill(); } };
Object.assign(SZBILD, {
  tisch(x, t, Z) { // acht Ranger, neun Teller
    raum(x, '#241a30', '#4a3040', '#2a1a22'); x.globalAlpha = .28; x.fillStyle = '#ffd88a'; x.beginPath(); x.moveTo(228, 20); x.lineTo(252, 20); x.lineTo(420, 200); x.lineTo(60, 200); x.fill(); x.globalAlpha = 1; x.fillStyle = '#1a1018'; x.fillRect(239, 0, 2, 18); x.fillStyle = '#c89a4a'; x.beginPath(); x.moveTo(224, 28); x.lineTo(256, 28); x.lineTo(246, 14); x.lineTo(234, 14); x.fill(); Z.vorn = 'tisch';
  },
  strand(x, t, Z) { // die Tür ohne Haus
    raum(x, '#5a6a8a', '#e0b8a0', '#c8a878'); x.fillStyle = '#4a7a90'; x.fillRect(0, 128, W, 44); x.fillStyle = '#c8a878'; x.fillRect(0, 172, W, 30); x.fillStyle = '#e8d0a0'; x.fillRect(0, 171, W, 2); for (let i = 0; i < 26; i++) { x.fillStyle = i % 3 ? '#7aa8b8' : '#e8f0f0'; x.fillRect((i * 83 + sin(Z.an * .02 + i) * 9 + 480) % W, 131 + i * 17 % 38, 18 + i % 4 * 9, 1); } x.fillStyle = '#a88858'; for (let i = 0; i < 40; i++) x.fillRect(i * 61 % W, 202 + i * 29 % 66, 7, 1); x.globalAlpha = .35; x.fillStyle = '#3a2838'; x.beginPath(); x.moveTo(206, 187); x.lineTo(272, 187); x.lineTo(392, 226); x.lineTo(318, 230); x.fill(); x.globalAlpha = 1; tuerBild(x, 240, 188, 1.1);
  },
  brief(x, t, Z) { raum(x, '#5a6a8a', '#c8a090', '#a88858'); x.save(); x.translate(240, 112 + sin(Z.an * .03) * 2); x.rotate(-.05); x.fillStyle = '#00000044'; x.fillRect(-106, -78, 220, 168); x.fillStyle = '#efe4c8'; x.fillRect(-112, -84, 220, 168); x.fillStyle = '#d8c8a0'; x.fillRect(-112, 0, 220, 1); x.fillStyle = '#3a3040'; x.font = '700 11px "Pixelify Sans", monospace'; x.fillText('AMT FÜR VERLORENES LICHT', -94, -58); x.font = '10px "Pixelify Sans", monospace'; for (const [i, s] of ['Betreff: Ihr Sieg', '', 'Sie haben gewonnen.', 'Bitte melden Sie sich zur Klärung.', '', 'Zimmer 16'].entries()) x.fillText(s, -94, -34 + i * 15); x.strokeStyle = '#d8303a'; x.lineWidth = 3; x.beginPath(); x.arc(70, 46, 22, 0, 7); x.stroke(); x.fillStyle = '#d8303a'; x.beginPath(); x.arc(70, 42, 6, 0, 7); x.fill(); x.beginPath(); x.moveTo(67, 44); x.lineTo(73, 44); x.lineTo(77, 60); x.lineTo(63, 60); x.fill(); x.restore(); },
  schloss(x, t, Z) { // sechzehn Zeichen im Kreis um die Tür
    raum(x, '#141c1c', '#2c3834', '#1a2222'); x.strokeStyle = '#c89a4a'; for (const [r, l] of [[88, 3], [58, 2], [80, 1]]) { x.lineWidth = l; x.beginPath(); x.arc(240, 104, r, 0, 7); x.stroke(); } tuerBild(x, 240, 138, .56, 1, Z.an); const m = Math.min(16, Math.floor(t / 7)); for (let i = 0; i < 16; i++) { const a = -PI / 2 + i * PI / 8, b = 240 + cos(a) * 73, c = 104 + sin(a) * 73, an = i >= m; x.strokeStyle = '#7c5a2c'; x.lineWidth = 3; x.beginPath(); x.moveTo(240 + cos(a) * 58, 104 + sin(a) * 58); x.lineTo(240 + cos(a) * (an ? 44 : 56), 104 + sin(a) * (an ? 44 : 56)); x.stroke(); kristallBild(x, b, c, 5, 11, an ? '#8a7a68' : HELD[TEAM[i % 5]].c, a + PI / 2); }
  },
  foto(x, t, Z) { raum(x, '#1c2624', '#38443a', '#20201c'); Z.vorn = 'foto'; },
  klopfen(x, t, Z) { raum(x, '#06080a', '#141a1a', '#0c1010'); const k = Z.an % 170, r = [10, 26, 42].some(q => k > q && k < q + 5) ? 1 : 0; tuerBild(x, 240 + r * 1.5, 186, 1.2, .9 + r * .1, Z.an); if (r) { x.strokeStyle = '#fff2c8'; x.lineWidth = 2; for (const f of [1, -1]) for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(240 + f * 52, 96 + i * 16); x.lineTo(240 + f * 66, 90 + i * 22); x.stroke(); } } }
});
function amtSzeneVorn(Z) { // Figuren in den gemalten Szenen
  const wer_ = Z.z[Z.i][0], acht = [...TEAM, ...Object.keys(VERB)];
  if (Z.vorn === 'tisch' && Z.bild === 'tisch') { acht.forEach((k, i) => { const x = 34 + (i < 4 ? i : i + 1) * 51.5; bild(k, zyk(BILDER[k].idle, Z.an + i * 15, 58), x, 196 - (wer_ === k ? 5 : 0), i < 4 ? 1 : -1); if (wer_ && wer_ !== k) bild(k, zyk(BILDER[k].idle, Z.an + i * 15, 58), x, 196, i < 4 ? 1 : -1, .35, '#1a1020'); }); C.fillStyle = '#6e4630'; C.fillRect(8, 168, 464, 12); C.fillStyle = '#8a5a3e'; C.fillRect(8, 168, 464, 2); C.fillStyle = '#462c24'; C.fillRect(8, 180, 464, 30); for (let i = 0; i < 9; i++) teller(C, 34 + i * 51.5, 171, i === 4); if (!wer_) { C.globalAlpha = .25 + .15 * sin(Z.an * .08); C.fillStyle = '#fff2c8'; C.beginPath(); C.ellipse(240, 171, 26, 10, 0, 0, 7); C.fill(); C.globalAlpha = 1; } }
  if (Z.vorn === 'foto' && Z.bild === 'foto') { C.save(); C.translate(240, 106); C.rotate(.03); C.fillStyle = '#00000066'; C.fillRect(-168, -84, 346, 184); C.fillStyle = '#efe4c8'; C.fillRect(-174, -90, 346, 184); C.fillStyle = '#8a7a60'; C.fillRect(-164, -80, 326, 148); C.beginPath(); C.rect(-164, -80, 326, 148); C.clip(); for (let i = 0; i < 9; i++) { const x = -140 + i * 35, k = i === 4 ? 'suri' : acht[i < 4 ? i : i - 1], r = BILDER[k].idle[0]; bild(k, r, x, 62 - (i % 2) * 6, i < 4 ? 1 : -1, 1, null); bild(k, r, x, 62 - (i % 2) * 6, i < 4 ? 1 : -1, i === 4 ? 1 : .5, '#6a5438'); } C.fillStyle = '#1c1614'; C.fillRect(-12, -40, 27, 27); C.fillStyle = '#efe4c8'; C.fillRect(-12, -40, 27, 1); C.fillRect(-12, -40, 1, 27); C.restore(); }
  if (Z.bild === 'strand') { const k = BILDER[wer_] ? wer_ : null; if (k) { const r = zyk(BILDER[k].idle, Z.an, 60); schatten2(118, 194); bild(k, r, 118, 194, 1); } }
}
Object.assign(window.LG, { flurTick });
