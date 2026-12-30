/* Light Force – Level 19, das Urteil: Waagen, Ruhe im Saal, Anklagepunkte, der Verteidiger, Testugor und die Szenen */
'use strict';
/* ---------- Gegner ---------- */
Object.assign(ART, {
  hammer: { name: 'Richterhammer', hp: 96, v: 1.4, dmg: 15, h: 66, tier: 4, zaeh: 1 },
  paragraf: { name: 'Paragraf', hp: 50, v: 2, dmg: 11, h: 50, tier: 4, flug: 1 },
  fessel: { name: 'Fußfessel', hp: 78, v: 1.6, dmg: 12, h: 40, tier: 4 },
  anwalt: { name: 'DER VERTEIDIGER', art: 'Hat für euch gestanden', ranger: 1, hp: 1240, v: 2.4, nah: 98, weit: 132, wind: 19, hit: 8, rec: 31, dmg: 14, halt: 185, g: '#ffd24a', R: 116, dick: 14, wut: 'Mein Mandant bereut alles!', zug: [['abc', 0, 150, 3], ['ab', 0, 150, 1], ['einspruch', 90, 480, 3], ['gesetz', 90, 480, 3], ['stich', 120, 380, 2], ['sprung', 110, 360, 1]] }
});
Object.assign(ZUGBILD, { einspruch: 'b', gesetz: 'c' });
Object.assign(SPRECHER, { anwalt: { name: 'DER VERTEIDIGER', c: '#ffd24a' } }); KOPF.anwalt = [5, -100];
Object.assign(EIGEN, {
  anwalt: rangerTick,
  hammer(e, A, d, ad, L, R) { // lehnt sich weit zurück und schlägt mit dem ganzen Körper zu
    if (umgehauen(e)) return amBoden(e, 24); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 84 ? sign(d) : ad < 40 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 120 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t < 18) e.f = sign(d) || 1; if (e.t > 34) { e.st = 'haut'; e.t = 0; } }
    else if (e.st === 'haut') { if (e.t === 4) { Ton.spiel('wumms'); wackel(5); staub(e.x + e.f * 52, GY, 8); const v = (P.x - e.x) * e.f; if (v > -10 && v < 88 && P.y > e.y - 40) aua(A.dmg, e.x); if (e.y > GY - 4) BOESE({ k: 'welle', x: e.x + e.f * 60, y: GY, vx: e.f * 3.6, T: 44, dmg: 10, c: '#ffcf5a' }); } if (e.t > 16) { e.st = 'ruht'; e.t = 0; } }
    else if (e.t > 38) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 100); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 28, R - 28);
  },
  paragraf(e, A, d, ad, L, R) { // schlängelt sich heran, streckt sich und schnellt waagerecht vor
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    if (e.st === 'geht') { e.f = sign(d) || 1; const zx = klemm(P.x - e.f * 128, L + 24, R - 24); e.x += klemm((zx - e.x) * .05, -A.v, A.v); e.y += klemm((P.y - 26 + sin(e.anim * .08 + e.ph) * 20 - e.y) * .06, -1.9, 1.9); if (e.da && --e.warte <= 0 && ad < 176 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.x -= e.f * .8; if (e.t > 26) { e.st = 'haut'; e.t = 0; Ton.spiel('husch'); } }
    else if (e.st === 'haut') { e.x += e.f * 7.4; if (!e.biss && ad < 36 && P.y > e.y - 30 && P.y - 88 < e.y - 6 && aua(A.dmg, e.x)) e.biss = 1; if (e.t > 26) { e.st = 'ruht'; e.t = 0; e.biss = 0; } }
    else if (e.t > 24) { e.st = 'geht'; e.t = 0; e.warte = rnd(60, 110); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  fessel(e, A, d, ad, L, R) { // rollt an, überrollt alles und prallt an der Wand ab
    if (umgehauen(e)) return amBoden(e, 20); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 150 ? sign(d) : ad < 90 ? -sign(d) : 0, A.v); e.rol = (e.rol || 0) + e.vx; if (e.da && --e.warte <= 0 && ad < 260 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; e.f = sign(d) || 1; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t > 30) { e.st = 'haut'; e.t = 0; Ton.spiel('schwung'); } }
    else if (e.st === 'haut') { if (e.los && e.boden && !grund(e.x + e.f * 30) || !e.los && (e.x < L + 30 && e.f < 0 || e.x > R - 30 && e.f > 0)) { e.f *= -1; e.biss = 0; Ton.spiel('klirr'); } e.x += e.f * 5; e.rol = (e.rol || 0) + e.f * 5; if (e.t % 5 === 0) staub(e.x, e.y, 1); if (!e.biss && ad < 30 && P.y > e.y - 32 && P.y - 88 < e.y && aua(A.dmg, e.x - e.f * 8)) e.biss = 1; if (e.t > 62) { e.st = 'ruht'; e.t = 0; e.vx = 0; e.biss = 0; } }
    else if (e.t > 44) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 100); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  }
});
{ const alt = tier4Bild; tier4Bild = e => { const k = e.k; if (k !== 'hammer' && k !== 'paragraf' && k !== 'fessel') return alt(e); const F = T4[k + 'A'];
  if (k === 'hammer') return e.st === 'holt' ? F[Math.min(2, e.t >> 3)] : e.st === 'haut' ? F[e.t < 3 ? 3 : e.t < 5 ? 4 : 5] : e.st === 'ruht' ? F[e.t < 18 ? 5 : e.t < 28 ? 4 : 0] : abs(e.vx) > .2 ? zyk(T4.hammer, e.anim, 34) : F[0];
  if (e.st === 'holt') return F[Math.min(1, e.t >> 3)]; if (k === 'paragraf') return e.st === 'haut' ? F[2] : zyk(T4.paragraf, e.anim, 44); if (e.st === 'haut') return T4.fessel[((Math.floor(e.rol * e.f / 5) % 8) + 8) % 8]; return e.st === 'ruht' ? F[e.t < 26 ? 2 : 0] : T4.fessel[((Math.floor(e.rol * e.f / 5 || 0) % 8) + 8) % 8]; }; }
{ const alt = dunkelZug; dunkelZug = (e, A, d, wut, L, R) => {
  if (e.n === 'einspruch') { const w = wut ? 'EINSPRUCH' : 'NEIN', n = w.length; for (let i = 0; i < n; i++) BOESE({ k: 'zeile19', w: w[e.f > 0 ? n - 1 - i : i], x: e.x + e.f * (34 - i * 20), y: GY - 15, vx: e.f * 5.2, warte: 4, T: 120, dmg: 12 }); Ton.spiel('schwer'); wackel(4); return true; } // eine Zeile rollt über den Boden: springen
  if (e.n === 'gesetz') { const n = wut ? 6 : 4; for (let i = 0; i < n; i++) BOESE({ k: 'sturzletter', w: '§', x: klemm(P.x + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 64, L + 24, R - 24), y: 104, vy: 0, warte: 34 + i * 9, T: 200, dmg: 12 }); Ton.spiel('blatt'); return true; }
  return alt(e, A, d, wut, L, R); }; }

/* ---------- Geschosse ---------- */
function hammerBild(x, y, z = 1, w = 0) { // Hammer eines Richters, y ist die Unterkante des Kopfes
  C.save(); C.translate(x, y); C.scale(z, z); if (w) C.rotate(w); for (const [r, a, b, c] of [[2, '#14101a', '#14101a', '#14101a'], [0, '#7a4a30', '#d8a448', '#a8704a']]) { C.fillStyle = a; C.fillRect(-4 - r, -132 - r, 8 + 2 * r, 96 + r); C.fillRect(-20 - r, -44 - r, 40 + 2 * r, 38 + 2 * r); C.fillStyle = b; C.fillRect(-23 - r, -12 - r, 46 + 2 * r, 10 + 2 * r); C.fillRect(-23 - r, -50 - r, 46 + 2 * r, 9 + 2 * r); C.fillStyle = c; C.fillRect(-15, -40, 5, 27); C.fillRect(-2, -130, 2, 78); } C.restore(); }
Object.assign(FLUG2, {
  zeile19(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } s.x += s.vx; if (abs(P.x - s.x) < 15 && P.y > GY - 26) aua(s.dmg, s.x - s.vx * 4); return true; },
  hammer19(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t < 7) { s.y = GY * (s.t / 6) ** 2; if (abs(P.x - s.x) < 30 && P.y > s.y - 70) aua(s.dmg, s.x + (P.x > s.x ? -4 : 4), 4); if (s.t === 6) { s.y = GY; wackel(7); Ton.spiel('wumms'); staub(s.x, GY, 9); if (s.zwei) for (const f of [1, -1]) BOESE({ k: 'welle', x: s.x + f * 26, y: GY, vx: f * 3.6, T: 60, dmg: 11, c: '#ffcf5a' }); } } else if (s.t > 22) s.y -= 9; return true; },
  akte19(s) { s.vy += .15; s.x += s.vx; s.y += s.vy; if (nah(s, 14, s.y - 9, s.y + 9) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 6 && grund(s.x)) { s.t = s.T; papier(s.x, GY - 8, 5); Ton.spiel('blatt'); } return true; },
  lade19(s) { s.x += s.vx; if (abs(P.x - s.x) < 26 && P.y - 84 < s.y + 9 && P.y > s.y - 9) aua(s.dmg, s.x - s.vx * 4); return true; }
});
Object.assign(MAL2, {
  zeile19(s) { letter(s.w, s.x, s.y + 2 + sin(s.t * .4 + s.x * .05) * 2, 28, '#ffe08a', '#3a0c14'); },
  hammer19(s) { if (s.warte > 0) { warnung(s.x - 28, GY - 12, 56, 14); if (s.warte < 14) hammerBild(s.x, 26 - s.warte * 2); return; } hammerBild(s.x, s.y); },
  akte19(s) { C.save(); C.translate(s.x, s.y); C.rotate(s.t * .16); C.fillStyle = '#14101a'; C.fillRect(-12, -9, 24, 18); C.fillStyle = '#d8a060'; C.fillRect(-10, -7, 20, 14); C.fillStyle = '#efe4c8'; C.fillRect(-8, -5, 16, 10); C.fillStyle = '#c0242e'; C.fillRect(-2, -7, 4, 14); C.restore(); },
  lade19(s) { C.fillStyle = '#14101a'; C.fillRect(s.x - 26, s.y - 12, 52, 24); C.fillStyle = '#96480f'; C.fillRect(s.x - 24, s.y - 10, 48, 20); C.fillStyle = '#efe4c8'; C.fillRect(s.x - 9, s.y - 6, 18, 6); C.fillStyle = '#ffc85a'; C.fillRect(s.x - 7, s.y + 3, 14, 3); C.globalAlpha = .4; for (let i = 1; i < 4; i++) C.fillRect(s.x - sign(s.vx) * (24 + i * 12), s.y - 6 + i * 3, 10, 2); C.globalAlpha = 1; }
});

/* ---------- Waagen ---------- */
const HUB = 54;
function waagen() { // zwei Schalen an einem Balken: was die eine sinkt, steigt die andere
  G.waagen = (V.WAAGE || []).map(([a, y, b], i) => { const p = x => { const q = { x, x0: x, y, y0: y, k: 'schale2', w: 36, m: 0, morsch: false, licht: 0, last: 0, hoch: false, dx: 0, weg: 0 }; G.plat.push(q); return q; }; return { a: p(a), b: p(b), y, v: 0, n: i % 2 ? .2 : -.2, k: 0 }; });
}
function waageTick(w) { const last = q => TRUPP.filter(p => !p.raus && p.pf === q).length, z = last(w.a) - last(w.b); w.k += klemm((z ? sign(z) : w.n) - w.k, -.021, .021); if (z && !w.z) Ton.spiel('klirr'); w.z = z; w.a.y = w.y + w.k * HUB; w.b.y = w.y - w.k * HUB; }
function waageBild(w) { const m = (w.a.x + w.b.x) / 2, y = w.y - 126, d = 14 * w.k; for (const [b, c] of [[9, '#14101a'], [5, '#d8a448'], [1, '#ffe6a0']]) { C.strokeStyle = c; C.lineWidth = b; C.beginPath(); C.moveTo(w.a.x, y + d); C.lineTo(w.b.x, y - d); C.stroke(); } C.fillStyle = '#14101a'; C.fillRect(m - 4, -60, 8, y + 66); C.fillStyle = '#80562a'; C.fillRect(m - 2, -60, 4, y + 60); C.fillStyle = '#d8a448'; C.beginPath(); C.arc(m, y, 8, 0, 7); C.fill(); C.fillStyle = '#5a1420'; C.beginPath(); C.arc(m, y, 4, 0, 7); C.fill(); for (const [q, e] of [[w.a, 1], [w.b, -1]]) { C.fillStyle = '#14101a'; C.fillRect(q.x - 1.5, y + d * e, 3, q.y - 56 - y - d * e); C.fillStyle = '#d8a448'; C.fillRect(q.x - .5, y + d * e, 1, q.y - 56 - y - d * e); } }

/* ---------- Ruhe im Saal ---------- */
const STILL = { frei: 170, warn: 46, still: 84 };
function ruheTick(R, dmg = 12) { // erst läutet die Glocke, dann muss jeder still stehen, auch die Gegner
  R.t++; if (R.ph === 'frei' && R.t > STILL.frei) { R.ph = 'warn'; R.t = 0; Ton.spiel('gut'); Ton.spiel('klirr'); }
  else if (R.ph === 'warn') { if (R.t === 18) Ton.spiel('klirr'); if (R.t > STILL.warn) { R.ph = 'still'; R.t = 0; R.schuld = new Set(); } }
  else if (R.ph === 'still') { if (R.t > 8) for (const p of TRUPP) if (!p.raus && !R.schuld.has(p) && !['ko', 'weh'].includes(p.st) && (abs(p.vx) > .7 || p.st === 'dash' || p.st === 'schlag' && p.t < 3 || p.vy < -2)) { R.schuld.add(p); Ton.spiel('warn'); BOESE({ k: 'hammer19', x: p.x + p.vx * 7, y: 0, warte: 22, T: 44, dmg }); anklage('Bewegung'); } if (R.t > STILL.still) { R.ph = 'frei'; R.t = 0; return true; } }
}
{ const alt = gegnerTick; gegnerTick = e => { if (V.n === 19 && G.ruhe?.ph === 'still' && !G.lock && e.los && e.st === 'geht') return; alt(e); }; }
const PUNKT = { sprung: ['Springen ohne Antrag', 'Verlassen des Bodens', 'Unerlaubte Höhe'], schlag: ['Sachbeschädigung', 'Vorsätzliches Zielen', 'Lärm'], dash: ['Flucht', 'Eile im Gebäude'], weh: ['Bluten auf den Teppich', 'Behinderung eines Hammers'], steht: ['Herumstehen', 'Schweigen'], Bewegung: ['Störung der Ruhe'], geht: ['Anwesenheit', 'Blicke', 'Atmen'] };
function anklage(k) { const A = G.klage; if (!A) return; A.n++; A.z = 14; if (A.sperre > 0) return; const L = PUNKT[k]; A.i = (A.i || 0) + 1; A.text = L[A.i % L.length]; A.t = 0; A.sperre = 100; }
ZIMMER[19] = {
  tick() {
    if (G.waagFuer !== G.lose) { G.waagFuer = G.lose; waagen(); G.ruhe = { ph: 'frei', t: 0 }; G.klage = { n: 1, t: 0, z: 0, sperre: 60, text: 'Anwesenheit' }; } for (const w of G.waagen) waageTick(w);
    const A = G.klage; A.t++; if (A.z > 0) A.z--; if (A.sperre > 0) A.sperre--; if (P.st !== A.st) { if (P.st === 'schlag') anklage('schlag'); if (P.st === 'dash') anklage('dash'); if (P.st === 'weh') anklage('weh'); A.st = P.st; } if (P.vy < -4 && A.boden) anklage('sprung'); A.boden = P.boden; A.steht = abs(P.vx) < .3 && P.st === 'frei' ? (A.steht || 0) + 1 : 0; if (A.steht === 160) anklage('steht'); if (A.t > 500) anklage('geht');
    const R = G.ruhe, vorn = TRUPP.some(p => !p.raus && (V.RUHE || []).some(([a, b]) => p.x > a && p.x < b)); if (G.boss) { if (G.boss.st !== 'urteil') R.ph = 'frei'; } else if (vorn && !G.lock) { if (!R.drin) { R.drin = 1; R.t = STILL.frei - 50; } ruheTick(R); } else { R.ph = 'frei'; R.t = 0; R.drin = 0; }
  },
  welt(cx) { for (const w of G.waagen || []) if (w.a.x > cx - 260 && w.a.x < cx + W + 60) waageBild(w); },
  vorn() {
    const R = G.ruhe, A = G.klage; if (!R || G.cut) return; const still = R.ph === 'still', warn = R.ph === 'warn';
    if (still || warn) { const a = still ? Math.min(1, R.t / 8, (STILL.still - R.t) / 10) : R.t / STILL.warn * .35; C.globalAlpha = Math.max(0, a) * .5; C.fillStyle = '#14040a'; C.fillRect(0, 0, W, 270); C.globalAlpha = Math.max(0, a); for (let i = 0; i < 46; i++) { const x = (i * i * 53 + i * 131) % 470 + 5, y = 44 + (i * i * 29 + i * 17) % 92, q = (i * 7 + (G.t >> 3)) % 40 === 0 ? 1 : 3; C.fillStyle = i % 9 ? '#ffce6e' : '#8ce8ff'; C.fillRect(x, y, 3, q); C.fillRect(x + 7, y, 3, q); } C.globalAlpha = 1; }
    if (warn || still) { C.save(); C.translate(240, 72); if (warn) { const k = sin(R.t * .5) * .35; C.save(); C.rotate(k); C.fillStyle = '#14101a'; C.beginPath(); C.moveTo(-15, 15); C.lineTo(-9, -12); C.lineTo(9, -12); C.lineTo(15, 15); C.fill(); C.fillStyle = '#ffcf5a'; C.beginPath(); C.moveTo(-12, 12); C.lineTo(-7, -10); C.lineTo(7, -10); C.lineTo(12, 12); C.fill(); C.fillStyle = '#14101a'; C.fillRect(-2 - k * 14, 12, 5, 6); C.restore(); } letter(warn ? 'RUHE IM SAAL' : 'STILL STEHEN', 0, warn ? 34 : 14, 20, still ? '#ff9a8a' : '#ffe08a', '#2a0a12'); if (still) { C.fillStyle = '#2a0a12'; C.fillRect(-52, 28, 104, 6); C.fillStyle = '#ff9a8a'; C.fillRect(-50, 30, 100 * (1 - R.t / STILL.still), 2); } C.restore(); }
    else if (A && !G.shots.some(s => s.k === 'sturzletter')) { const a = klemm((190 - A.t) / 40, .55, 1); C.save(); C.globalAlpha = a; C.font = SCHRIFT(11); C.textAlign = 'center'; const s = `Anklagepunkt ${A.n}: ${A.text}`, l = C.measureText(s).width; C.fillStyle = '#1a060cb0'; C.fillRect(240 - l / 2 - 8, 78, l + 16, 16); C.fillStyle = A.z ? '#ff9a8a' : '#e8d0a8'; C.fillText(s, 240, 90); C.restore(); }
  }
};

/* ---------- Testugor ---------- */
const STANDT = stand('kroete'); { const alt = bossBild; bossBild = B => B.bild === 'kreisel' && !B.frei && !G.cut ? zyk(BILDER.kroete.kreisel, B.anim, 18) : B.bild === 'panzer' && !G.cut ? hin(BILDER.kroete.panzer, B.pz || 0, 18) : alt(B); }
BOSSE.kroete = { name: 'TESTUGOR', kurz: 'Testugor', hp: 3900, y: STANDT, w: 84, folge: ['beben', 'kreisel', 'laden', 'urteil', 'akten', 'kreisel', 'beben', 'urteil'], hilfe: 'paragraf' };
AMTBOSS.kroete = (B, L, R, s, T, mitte, zu, beruehrt) => {
  const wild = (a, c) => B.wut ? a : c, yB = STANDT, muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.bild = 'stun'; B.pz = 0; }, drehZu = () => { B.f = sign(P.x - B.x) || B.f; }, geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return !B.lauf; }, fern = () => P.x < mitte ? R - 92 : L + 92;
  B.lauf = false; B.bild = null; B.y += (yB - B.y) * .3; if (B.st === 'auftritt') { B.f = -1; geh(R - 106, 2.2); if (T > 118) bossWeiter(); return; }
  if (B.st === 'benommen') { B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffcf6a', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (T === 1) { B.z0 = 0; B.phase = 0; B.zahl = 0; } const u = T - B.z0;
  if (B.st === 'beben') { // bäumt sich auf und stampft: Wellen nach beiden Seiten
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 130, L + 86, R - 86), 2.6 * s) || u > 70) { B.phase = 1; B.z0 = T; Ton.spiel('warn'); } }
    else if (u < 36 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; const q = Math.round(u - 36 / s); if (q === 5) { wackel(11); Ton.spiel('wumms'); staub(B.x + B.f * 70, GY, 14); for (const f of [1, -1]) BOESE({ k: 'welle', x: B.x + f * 78, y: GY, vx: f * 4 * s, T: 100, dmg: 13, c: '#ffcf5a' }); } if (q > 3 && q < 10) { const a = (P.x - B.x) * B.f; if (a > -30 && a < 122 && P.y > GY - 50) aua(16, B.x, 4); } if (q > 34) { if (++B.zahl >= wild(4, 3)) return muede(120); B.phase = 0; B.z0 = T; } }
  } else if (B.st === 'kreisel') { // zieht sich in den Panzer zurück und dreht sich quer durch den Saal
    if (T < 50 / s) { drehZu(); B.bild = 'panzer'; B.pz = T; if (T === 14) Ton.spiel('warn'); if (T > 20) { B.warn = 1; B.wy = GY - 50; B.wh = 50; } } else { B.warn = 0; B.bild = 'kreisel'; B.y = yB + 14; B.x += B.f * wild(7.2, 6.2); if (T % 3 === 0) staub(B.x - B.f * 40, GY, 2); if (T % 9 === 0) Ton.spiel('schwung'); if (abs(P.x - B.x) < 60 && P.y > GY - 52) aua(15, B.x, 4); if (B.f > 0 ? B.x > R - 62 : B.x < L + 62) { B.x = klemm(B.x, L + 62, R - 62); B.f = -B.f; wackel(9); Ton.spiel('wumms'); funken(B.x - B.f * 50, GY - 40, '#ffcf6a', 14, 5); if (B.wut) BOESE({ k: 'akte19', x: B.x, y: GY - 70, vx: B.f * rnd(1.4, 3), vy: -5, T: 180, dmg: 10 }); if (++B.zahl >= wild(4, 3)) return muede(150); } }
  } else if (B.st === 'laden') { // Schubladen schießen heraus: unten springen, oben stehen bleiben
    if (T < 60 && !B.phase) { if (T === 1) B.zx = fern(); B.f = sign(B.zx - B.x) || B.f; if (geh(B.zx, 4.4)) { B.phase = 1; B.z0 = T; } } else { B.phase = 1; drehZu(); const q = u - 14, n = Math.floor(q / 46), i = q % 46; B.bild = i < 26 ? 'holt' : 'hieb'; if (q >= 0 && i === 0) { if (n >= wild(7, 5)) return muede(110); B.tief = n && Math.random() < .3 ? B.tief : n % 2 === 0; Ton.spiel('warn'); } B.lade = i < 26 && n < wild(7, 5) ? 1 : 0; if (q > 0 && i === 26) { Ton.spiel('schwer'); wackel(3); BOESE({ k: 'lade19', x: B.x + B.f * 70, y: B.tief ? GY - 13 : GY - 104, vx: B.f * 5.4 * s, T: 120, dmg: 13 }); } }
  } else if (B.st === 'urteil') { // läutet: erst Hämmer, die der Figur folgen, dann muss man still stehen
    if (!B.phase) { if (T === 1) { B.zx = fern(); } B.f = sign(B.zx - B.x) || B.f; if (geh(B.zx, 4.4) || T > 90) { B.phase = 1; B.z0 = T; drehZu(); } }
    else { drehZu(); B.bild = u % 40 < 24 ? 'holt' : null; const K = G.ruhe; if (B.phase === 1) { if (u % 30 === 10) { Ton.spiel('warn'); BOESE({ k: 'hammer19', x: klemm(P.x + P.vx * 8, L + 30, R - 30), y: 0, warte: Math.round(34 / s), T: 44, dmg: 14, zwei: B.wut }); } if (u > wild(130, 100)) { B.phase = 2; B.z0 = T; K.ph = 'warn'; K.t = 0; Ton.spiel('gut'); } } else if (ruheTick(K, 15)) { if (++B.zahl >= 2) return muede(140); B.phase = 1; B.z0 = T; } }
  } else if (B.st === 'akten') { // schleudert Akten aus dem Panzer
    if (T === 1) B.zx = fern(); if (T < 50) { B.f = sign(B.zx - B.x) || B.f; geh(B.zx, 4.4); } else { drehZu(); const q = T - 50, n = Math.floor(q / 15); B.bild = q % 15 < 8 ? 'holt' : 'hieb'; if (q % 15 === 8) { if (n >= wild(13, 9)) return muede(110); const z = P.x + [0, 70, -70, 36, -36][n % 5], t = 66; BOESE({ k: 'akte19', x: B.x, y: B.y - 40, vx: (z - B.x) / t, vy: (GY - B.y + 40) / t - .15 * t / 2, T: 200, dmg: 11 }); Ton.spiel('schuss'); } }
  }
  B.x = klemm(B.x, L + 60, Math.max(R - 60, B.st === 'auftritt' ? 9e9 : 0));
};
ZIMMER[19].hinten = B => { if (B?.lade && B.st === 'laden') warnung(B.f > 0 ? B.x + 60 : BOSSX, B.tief ? GY - 24 : GY - 115, B.f > 0 ? BOSSX + W - B.x - 60 : B.x - 60 - BOSSX, 22); };

/* ---------- Die Szenen ---------- */
Object.assign(SZENEN, {
  l19: { titel: 'Das Urteil', level: 19, z: [
    ['', 'Ein Gerichtssaal ohne Decke. Auf den Rängen sitzen Hüte. Unter jedem Hut brennen zwei Augen.'], ['', '„Das Urteil ist gesprochen“, sagt eine Stimme. „Wir beginnen nun mit der Verhandlung.“', 'urteil'], ['bero', 'Was habe ich überhaupt getan?', 'urteil'], ['', '„Das steht in der Begründung. Die Begründung wird nachgereicht.“', 'urteil'],
    ['ren', 'Hier hängt ein Zettel. „Wer springt, gesteht. Wer stehen bleibt, schweigt. Beides wird gezählt.“'], ['bero', 'Und wer umkehrt?'], ['ren', 'Der war nie angeklagt. Aber die Tür ist weg.'], ['suri', 'Ich passe auf dich auf, Bero.'], ['', 'Sie sagt es mit der Hand im Ärmel. Das Blau reicht jetzt bis zum Ellbogen.', 'arm']] },
  teller: { titel: 'Beweisstück neun', level: 19, z: [
    ['mika', 'Das sind unsere Teller. Von dem Abend, an dem die Tür kam.', 'teller'], ['kaya', 'Neun Stück. Wir waren acht.', 'teller'], ['bero', 'Den einen stelle ich immer dazu. Seit ich klein bin. Ich habe nie gefragt, warum.', 'teller'], ['ren', 'Hinten klebt eine Zeichnung.', 'teller'],
    ['ren', 'Sechs Kinder am Strand. Fünf halten einen Stein.', 'zeichnung'], ['bero', 'Das habe ich gemalt.', 'zeichnung'], ['mika', 'Und das sechste Kind?', 'zeichnung'], ['bero', 'Es hält die Hand auf. Aber da ist nichts drin.', 'zeichnung'], ['', 'Jemand hat das sechste Gesicht mit blauer Tinte übermalt.', 'zeichnung2']] },
  anwalt_vor: { titel: 'Der Verteidiger', level: 19, gegner: 'anwalt', z: [
    ['anwalt', 'Gute Nachrichten! Ich bin Ihr Verteidiger. Ich habe in Ihrem Namen alles gestanden.'], ['bero', 'Ich weiß doch nicht mal, was!'], ['anwalt', 'Das macht es ja so überzeugend.'], ['kaya', 'Dann nehmen Sie es zurück.'], ['anwalt', 'Dafür müsste ich einmal einen Fall gewinnen. Ich habe noch nie einen gewonnen. Es wurde nie verlangt.'], ['mika', 'Unter der Robe ist niemand.'], ['anwalt', 'Das höre ich vor jeder Verhandlung.']] },
  anwalt_nach: { titel: 'Eine leere Robe', level: 19, gegner: 'anwalt', z: [
    ['anwalt', 'Sie haben mich besiegt. Das ist mein erster gewonnener Fall. Ich weiß gar nicht, wie man das feiert.'], ['bero', 'Sag mir einfach, was ich getan habe.'], ['anwalt', 'Es gab sechs Kinder und fünf Steine. Der fünfte lag schon in einer Hand.'], ['bero', 'In meiner?'], ['anwalt', 'Nein. In der daneben.'],
    ['', 'Die Robe fällt in sich zusammen. In der Tasche steckt ein Kinderschuh voller Sand.']] },
  nach19: { titel: 'Die Begründung', level: 19, gegner: 'obsidian', z: [
    ['', 'Testugor zieht die letzte Schublade auf. Darin liegt die Begründung. Es ist nur ein einziger Satz.'], ['bero', '„Er hat dem sechsten Kind den Stein aus der Hand genommen und es dann vergessen.“', 'grund'], ['bero', 'Das stimmt. Ich war sechs. Ich wollte nicht der ohne Stein sein.', 'grund'],
    ['obsidian', 'Es war ein warmer Stein. Er hat gesummt.'], ['kaya', 'Woher weißt du das?'], ['obsidian', 'Weil ich ihn gehalten habe.'], ['', 'Bero sagt lange nichts. Dann nimmt er den neunten Teller und stellt ihn vor Obsidian hin.', 'teller'], ['bero', 'Der war immer für dich. Ich hatte nur vergessen, dass ich es weiß.', 'teller'],
    ['obsidian', 'Das Urteil lautet: schuldig. Die Strafe lautet: Er muss sich erinnern. Ich glaube, er hat sie gerade verbüßt.'], ['ren', 'Hier ist noch ein Blatt. Der Auftrag für das schlechte Ende. Er kommt aus Zimmer 20.', 'auftrag'], ['mika', 'Wer hat unterschrieben?', 'auftrag'], ['ren', 'Suri. Mit dem Datum von morgen.', 'auftrag2'],
    ['', 'Auf den Rängen heben alle Zuschauer die rechte Hand. Jede einzelne ist blau.', 'haende'], ['suri', 'Ich war das nicht. Noch nicht.', 'haende'], ['', 'Fortsetzung folgt', 'haende']] }
});
{ const t = (x, s, a, b, z = 12, c = '#3a1c24', q = 'left') => { x.fillStyle = c; x.textAlign = q; x.font = `italic ${z}px "Pixelify Sans", monospace`; x.fillText(s, a, b); x.textAlign = 'left'; };
  const blatt = (x, Z, f, w = -.03) => { raum(x, '#1c080e', '#5a2424', '#1a0a10'); x.save(); x.translate(240, 104 + sin(Z.an * .03) * 2); x.rotate(w); x.fillStyle = '#00000066'; x.fillRect(-128, -84, 268, 176); x.fillStyle = '#efe4c8'; x.fillRect(-134, -90, 268, 176); f(x); x.restore(); };
  const siegel = (x, a, b, r = 13) => { x.fillStyle = '#80101c'; x.beginPath(); x.arc(a, b + 1, r, 0, 7); x.fill(); x.fillStyle = '#d8303a'; x.beginPath(); x.arc(a, b, r - 2, 0, 7); x.fill(); x.fillStyle = '#80101c'; x.fillRect(a - 1, b - 6, 2, 12); x.fillRect(a - 6, b - 4, 12, 2); };
  const kind = (x, a, c, stein, weg, i) => { const y = 34, h = [0, -5, 3, 6, -2, -8][i]; x.strokeStyle = c; x.lineWidth = 2.4; x.lineCap = 'round'; x.beginPath(); x.moveTo(a, y - 16 - h); x.lineTo(a, y - 40 - h); x.moveTo(a, y - 16 - h); x.lineTo(a - 7, y); x.moveTo(a, y - 16 - h); x.lineTo(a + 7, y); x.moveTo(a - 10, y - 26 - h); x.lineTo(a, y - 34 - h); x.lineTo(a + 12, y - 42 - h); x.stroke(); x.beginPath(); x.arc(a, y - 50 - h, 9, 0, 7); x.stroke(); x.fillStyle = c; if (!weg) { x.fillRect(a - 4, y - 52 - h, 2, 3); x.fillRect(a + 3, y - 52 - h, 2, 3); x.fillRect(a - 3, y - 46 - h, 7, 1.6); } if (stein) { x.beginPath(); x.moveTo(a + 13, y - 58 - h); x.lineTo(a + 18, y - 50 - h); x.lineTo(a + 13, y - 43 - h); x.lineTo(a + 8, y - 50 - h); x.fill(); } if (weg) { x.strokeStyle = BLAU; x.lineWidth = 3; x.beginPath(); for (let k = 0; k < 24; k++) x.lineTo(a - 13 + (k % 2) * 26 + sin(k * 3) * 2, y - 64 - h + k * 1.25); x.stroke(); } };
  const zeichnung = weg => (x, q, Z) => blatt(x, Z, x => { x.strokeStyle = '#d8b050'; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 26; i++) x.lineTo(-126 + i * 9.6, 38 + sin(i * 1.3) * 2); x.stroke(); x.strokeStyle = '#5a9ad0'; for (let k = 0; k < 3; k++) { x.beginPath(); for (let i = 0; i <= 26; i++) x.lineTo(-126 + i * 9.6, 54 + k * 9 + sin(i * 1.6 + k) * 3); x.stroke(); } x.strokeStyle = '#e8a020'; x.beginPath(); x.arc(-106, -66, 11, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { const a = i * .785; x.beginPath(); x.moveTo(-106 + cos(a) * 15, -66 + sin(a) * 15); x.lineTo(-106 + cos(a) * 21, -66 + sin(a) * 21); x.stroke(); } [['#d8303a', 1], ['#2a8ad0', 1], ['#a040c0', 1], ['#d88a10', 1], ['#2a9a5a', 1], ['#3a3440', 0]].forEach(([c, s], i) => kind(x, -88 + i * 35, c, s, weg && i === 5, i)); t(x, 'Wir', 86, -68, 14, '#d88a10'); }, .02);
  const auftrag = name => (x, q, Z) => blatt(x, Z, x => { t(x, 'Auftrag an die Schreibstube', -118, -64, 14); x.fillStyle = '#c8a878'; x.fillRect(-118, -56, 236, 1); t(x, 'Gewünscht wird: ein schlechtes Ende.', -118, -34); t(x, 'Begründung: Es muss eines geben.', -118, -14); t(x, 'Zu liefern an: Zimmer 20', -118, 6); t(x, 'Unterschrift', -118, 40, 10, '#9a7a60'); x.fillStyle = '#9a7a60'; x.fillRect(-118, 72, 130, 1); if (name) { x.save(); x.translate(-108, 66); x.rotate(-.06); t(x, 'Suri', 0, 0, 30, BLAU); x.restore(); } siegel(x, 98, 56, 17); });
  Object.assign(SZBILD, {
    urteil: (x, q, Z) => blatt(x, Z, x => { t(x, 'IM NAMEN DES AMTES', 0, -62, 14, '#3a1c24', 'center'); t(x, 'URTEIL', 0, -30, 30, '#80101c', 'center'); t(x, 'Der Angeklagte ist schuldig.', 0, 0, 12, '#3a1c24', 'center'); t(x, 'Begründung:', -118, 30); for (let i = 0; i < 2; i++) { x.fillStyle = '#c8b48a'; x.fillRect(-118, 46 + i * 14, 170, 1); } siegel(x, 98, 54, 17); }),
    grund: (x, q, Z) => blatt(x, Z, x => { t(x, 'Begründung', -118, -60, 16, '#80101c'); t(x, 'Er hat dem sechsten Kind', -118, -26, 13); t(x, 'den Stein aus der Hand genommen', -118, -8, 13); t(x, 'und es dann vergessen.', -118, 10, 13); siegel(x, 98, 54, 17); }),
    teller: (x, q, Z) => { raum(x, '#1c0a12', '#4a2024', '#2a1418'); for (let j = 0; j < 3; j++) { x.fillStyle = '#4a2a20'; x.fillRect(84, 66 + j * 62, 312, 7); x.fillStyle = '#80503a'; x.fillRect(84, 66 + j * 62, 312, 2); for (let i = 0; i < 3; i++) { const a = 144 + i * 96, b = 38 + j * 62, m = i === 1 && j === 1, g = m ? 1 + sin(Z.an * .06) * .12 : 1; if (m) { const l = x.createRadialGradient(a, b, 4, a, b, 62 * g); l.addColorStop(0, '#ffe6a088'); l.addColorStop(1, '#ffe6a000'); x.fillStyle = l; x.fillRect(a - 66, b - 60, 132, 120); } for (const [r, c] of [[27, '#1a0c10'], [25, m ? '#fff6e0' : '#d8ccb4'], [17, m ? '#e8d8b0' : '#b8a88e'], [15, m ? '#fff2cc' : '#cabda4']]) { x.fillStyle = c; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } x.fillStyle = m ? '#d8303a' : '#a89674'; x.fillRect(a + 14, b + 14, 22, 12); t(x, String(j * 3 + i + 1 === 5 ? 9 : j * 3 + i + 1 === 9 ? 5 : j * 3 + i + 1), a + 25, b + 24, 10, m ? '#ffffff' : '#3a2a20', 'center'); } } },
    zeichnung: zeichnung(0), zeichnung2: zeichnung(1), auftrag: auftrag(0), auftrag2: auftrag(1),
    arm(x, q, Z) { raum(x, '#0c0e18', '#1c2034', '#0a0c14'); x.save(); x.translate(214, 204); x.rotate(.16); const p = (c, d, e) => { x.fillStyle = c; x.beginPath(); d.forEach(([a, b]) => x.lineTo(a, b)); x.fill(); }, k = klemm(q / 150, 0, 1); p('#e8c4a4', [[-24, 40], [-19, -84], [19, -84], [26, 40]]); p('#4a5ae0', [[-22 - k, -84 + 78 * k], [-19, -84], [19, -84], [22 + k, -84 + 78 * k], [12, -84 + 90 * k], [4, -84 + 74 * k], [-6, -84 + 92 * k], [-14, -84 + 76 * k]]); x.fillStyle = '#4a5ae0'; x.fillRect(-26, -124, 52, 42); for (const [a, h, w] of [[-26, 26, -.08], [-12, 36, -.02], [2, 38, .02], [15, 30, .09]]) { x.save(); x.translate(a + 5, -122); x.rotate(w); x.fillStyle = '#4a5ae0'; x.fillRect(-5, -h, 11, h + 4); x.fillStyle = '#7a8aff'; x.fillRect(-3, -h + 2, 7, 6); x.fillStyle = '#2c38a8'; x.fillRect(-5, -h * .5, 11, 1); x.restore(); } x.save(); x.translate(28, -96); x.rotate(.7); x.fillStyle = '#4a5ae0'; x.fillRect(-6, -28, 13, 34); x.restore(); x.fillStyle = '#2c38a8'; for (let i = 0; i < 4; i++) x.fillRect(-14 + i * 9, -78 + i * 5, 2, 34 * k + i * 6); p('#4c6a88', [[-32, 14], [32, 8], [36, 90], [-36, 90]]); p('#e8eef4', [[-35, 10], [35, 3], [36, 20], [-36, 27]]); x.fillStyle = '#52ff9e'; x.fillRect(-34, 17, 69, 3); x.restore(); },
    haende: (x, q, Z) => { raum(x, '#12060c', '#5a2020', '#12060c'); for (let j = 0; j < 5; j++) for (let i = 0; i < 15 + j % 2; i++) { const k = .62 + j * .16, a = 240 + (i - 7 - (j % 2) * .5) * 34 * k * 1.25, b = 44 + j * 40, h = Math.min(1, Math.max(0, (Z.an - ((i * 7 + j * 5) % 19) * 3) / 22)); if (a < -20 || a > 500) continue; x.save(); x.translate(a, b); x.scale(k, k); x.fillStyle = '#1a0a12'; x.fillRect(-12, 6, 24, 34); x.beginPath(); x.ellipse(0, 0, 14, 3, 0, 0, 7); x.fill(); x.fillRect(-8, -13, 16, 13); x.fillStyle = '#5a1420'; x.fillRect(-8, -4, 16, 3); x.fillStyle = '#ffce6e'; x.fillRect(-5, 5, 3, 2); x.fillRect(2, 5, 3, 2); x.fillStyle = '#1a0a12'; x.fillRect(11, 24 - h * 26, 5, 30); x.fillStyle = '#4a5ae8'; x.fillRect(9, 16 - h * 28, 9, 9); for (let f = 0; f < 4; f++) x.fillRect(9 + f * 2.4, 10 - h * 28 + (f % 3 ? 0 : 2), 1.7, 8); x.restore(); } }
  }); }
