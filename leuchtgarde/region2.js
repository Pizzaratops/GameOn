/* Light Force – Region 2, Glutwüste: Gegner, Gefahren, Geschosse und die fünf Kolox der Wüste */
'use strict';
const T2 = BILDER.tiere2;
Object.assign(ART, { // tier 2: Bild aus tiere2.png
  wurm: { name: 'Sandwurm', hp: 74, dmg: 14, h: 98, tier: 2, fest: 1, grab: 1 },
  skara: { name: 'Glutroller', hp: 50, v: 1.5, dmg: 11, h: 34, tier: 2 },
  kaktus: { name: 'Stachelkaktus', hp: 66, dmg: 10, h: 66, tier: 2, fest: 1 },
  wespe: { name: 'Glutwespe', hp: 34, v: 2, dmg: 11, h: 40, tier: 2, flug: 1 },
  echse: { name: 'Kragenechse', hp: 56, v: 2.3, dmg: 10, h: 44, tier: 2 }
});
const amBoden = (e, T) => { falle(e); e.x += e.vx; if (e.boden) e.vx *= .84; if (e.t > T) { e.st = 'geht'; e.t = 0; e.warte = rnd(14, 40); } };
const umgehauen = e => e.st === 'weh' || e.st === 'fliegt' || e.st === 'liegt';
Object.assign(EIGEN, {
  wurm(e, A, d, ad, L, R) { // wandert unter dem Sand zur Figur und bricht hervor
    e.hoch ??= 0; if (umgehauen(e)) e.st = 'geht'; e.y = GY;
    if (e.st === 'geht') { e.hoch = Math.max(0, e.hoch - .08); e.da = e.hoch > .4; if (!e.hoch) { const v = e.x < L + 30 ? 2 : e.x > R - 30 ? -2 : ad > 6 ? sign(d) * 1.5 : 0; if ((grund(e.x + v * 14) || !e.los) && (!e.los || ad < 260)) e.x += v; if (abs(v) > 0 && e.t % 9 === 0) staub(e.x, GY, 2); } e.f = sign(d) || 1; if (!e.hoch && ad < 40 && e.x > L + 24 && e.x < R - 24 && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.da = false; if (e.t % 4 === 0) staub(e.x, GY, 3); if (e.t > 38) { e.st = 'haut'; e.t = 0; Ton.spiel('schwer'); wackel(3); } }
    else { e.hoch = Math.min(1, e.hoch + .16); e.da = true; if (e.t < 26 && ad < 32 && P.y > e.y - 100 * e.hoch) aua(A.dmg, e.x); if (e.t > 90) { e.st = 'geht'; e.t = 0; e.warte = rnd(30, 70); } }
  },
  skara(e, A, d, ad, L, R) { // tritt seine Glutkugel los und formt die nächste
    if (umgehauen(e)) return amBoden(e, 26); falle(e); if (e.kugel > 0) e.kugel--;
    if (e.st === 'geht') { e.f = e.da ? sign(d) || 1 : e.x < L + 10 ? 1 : -1; const z = !e.da || ad > 200 ? e.f : ad < 110 ? -e.f : 0; if (!e.da || z && grund(e.x + z * 24)) e.x += z * A.v; e.vx = z * A.v; if (e.da && !e.kugel && --e.warte <= 0 && ad < 290 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.t > 30) { e.st = 'geht'; e.t = 0; e.warte = rnd(20, 60); e.kugel = 90; Ton.spiel('schwung'); G.shots.push({ k: 'rollkugel', von: 'boese', kaputt: 1, x: e.x + e.f * 34, y: e.y - 17, vx: e.f * 3.7, vy: 0, t: 0, T: 190, dmg: A.dmg }); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 22, R - 22);
  },
  kaktus(e, A, d, ad, L, R) { // verschießt einen Fächer aus Nadeln
    if (umgehauen(e)) e.st = 'geht'; falle(e); e.f = sign(d) || 1; if (!e.los && (e.x < L + 60 || e.x > R - 60)) { e.x += e.x < L + 60 ? 2 : -2; }
    if (e.st === 'geht') { if (e.da && ad < 210 && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.t > 38) { e.st = 'geht'; e.t = 0; e.warte = rnd(80, 130); Ton.spiel('schuss'); for (let i = 0; i < 6; i++) { const a = -PI * (.04 + i * .184); G.shots.push({ k: 'nadel', von: 'boese', kaputt: 1, x: e.x + cos(a) * 18, y: e.y - 40 + sin(a) * 18, vx: cos(a) * 3.3, vy: sin(a) * 3.3, t: 0, T: 90, dmg: A.dmg }); } }
  },
  wespe(e, A, d, ad, L, R) { // zielt kurz und stößt dann herab
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; e.warte = 40; } return; }
    if (e.st === 'geht') { e.f = sign(d) || 1; const zx = klemm(P.x - e.f * 130, L + 40, R - 40), zy = klemm(P.y - 128, 60, 110) + sin(e.anim * .08 + e.ph) * 10; e.x += klemm((zx - e.x) * .03, -A.v, A.v); e.y += klemm((zy - e.y) * .05, -1.8, 1.8); if (e.da && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.x -= e.f * .6; if (e.t > 28) { const a = Math.atan2(P.y - 44 - e.y, d); e.vx = cos(a) * 6.4; e.vy = sin(a) * 6.4; e.st = 'haut'; e.t = 0; Ton.spiel('husch'); } }
    else if (e.st === 'haut') { e.x += e.vx; e.y += e.vy; if (ad < 22 && abs(P.y - 45 - e.y) < 44) aua(A.dmg, e.x); if (e.y > GY - 16 && grund(e.x)) { e.y = GY - 16; e.st = 'ruht'; e.t = 0; staub(e.x, GY, 5); } else if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 90); } }
    else if (e.t > 46) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 90); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  echse(e, A, d, ad, L, R) { // rennt heran, stellt den Kragen auf und speit Gift
    if (umgehauen(e)) return amBoden(e, 28); falle(e);
    if (e.st === 'geht') { e.f = e.da ? sign(d) || 1 : e.x < L + 10 ? 1 : -1; const z = !e.da || ad > 150 ? e.f : ad < 70 ? -e.f : 0; if (!e.da || z && grund(e.x + z * 26)) e.x += z * A.v; e.vx = z * A.v; if (e.da && --e.warte <= 0 && ad < 200 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { if (e.t > 32) { e.st = 'ruht'; e.t = 0; Ton.spiel('schuss'); for (const q of [0, 1]) G.shots.push({ k: 'gift', von: 'boese', kaputt: 1, x: e.x + e.f * 44, y: e.y - 32, vx: klemm(d / 40, -4.4, 4.4) * (q ? 1.3 : .85), vy: -2.6 - q * .7, t: 0, T: 160, dmg: A.dmg }); } }
    else if (e.t > 34) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 100); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  }
});
function tier2Bild(e) {
  const geht = abs(e.vx) > .3; if (e.k === 'wurm') return T2.wurm[e.st === 'haut' ? klemm(Math.floor(e.t < 44 ? e.t / 2 : (56 - e.t) / 3), 0, 3) : 0]; if (e.k === 'skara') return e.st === 'holt' ? hin(T2.skaraA, e.t, 12) : geht ? zyk(T2.skara, e.anim, 16) : T2.skara[0];
  if (e.k === 'kaktus') return T2.kaktus[e.st === 'holt' ? klemm(Math.floor(e.t / 5), 0, 3) : 0]; if (e.k === 'wespe') return e.st === 'haut' || e.st === 'ruht' ? (e.st === 'haut' ? hin(T2.wespeA, e.t, 8) : T2.wespeA[2]) : zyk(T2.wespe, e.anim, 8); return e.st === 'holt' ? hin(T2.echseA, e.t, 12) : e.st === 'ruht' ? hin([...T2.echseA].reverse(), e.t, 30) : geht ? zyk(T2.echse, e.anim, 16) : T2.echse[0];
}

/* ---------- Gefahren ---------- */
const BOESE = o => G.shots.push({ von: 'boese', vx: 0, vy: 0, t: 0, T: 160, dmg: 12, ...o });
const klotz = g => { const t = (G.zeit + g.v) % 220; return t < 120 ? 96 : t < 142 ? 96 : t < 154 ? 96 + (GY - 96) * ((t - 142) / 12) ** 2 : t < 184 ? GY : GY - (GY - 96) * (t - 184) / 36; }; // Unterkante des Felsblocks
const GEFAHR2 = {
  treib(g) { if (!CODE.schweb && abs(P.x - g.x) < g.v && P.boden && P.y >= GY && P.st !== 'ko') { P.sinkt = (P.sinkt || 0) + 1; P.imSand = 2; P.vx *= .72; if (P.sinkt % 8 === 0) staub(P.x, GY, 2); if (P.sinkt > 95) { P.sinkt = 0; aua(12, P.x - P.f, 1); P.vy = -8; P.boden = false; } } },
  pfeil(g) { const t = (G.zeit + g.v) % 170; if (P.x < g.x - 20 && P.x > g.x - 330) { if (t === 128) Ton.spiel('warn'); if (t === 160) { g.st ^= 1; Ton.spiel('schuss'); BOESE({ k: 'pfeil', kaputt: 1, x: g.x - 30, y: g.st ? GY - 26 : GY - 74, vx: -4.8, T: 90, dmg: 11 }); } } g.t = t; },
  stampf(g) { const t = (G.zeit + g.v) % 220, y = klotz(g); if (t === 120 && abs(g.x - P.x) < 260) Ton.spiel('warn'); if (t === 154 && abs(g.x - P.x) < 300) { wackel(6); Ton.spiel('wumms'); staub(g.x - 20, GY, 6); staub(g.x + 20, GY, 6); } if (t > 144 && t < 158 && abs(P.x - g.x) < 36 && P.y > y - 6 && P.y - 88 < y) aua(16, g.x, 4); if (t >= 154 && t < 190 && abs(P.x - g.x) < 38 && P.y > y - 60) P.x = g.x + (P.x < g.x ? -38 : 38); },
  wind(g) { if (abs(P.x - g.x) < g.v && P.st !== 'ko' && P.st !== 'dash' && P.y > 92 && P.y < 372) { P.vy = Math.max(P.vy - (P.vy > 0 ? 1.5 : .98), -5); P.spruenge = 1; P.luftDash = false; } if (G.t % 3 === 0) G.fx.push({ k: 'p', x: g.x + rnd(-g.v, g.v), y: GY + 40, vx: 0, vy: -rnd(4, 7), c: wahl(['#ffffff', '#ffe8c0', '#ffd0a0']), t: 0, T: 40, g: 0, s: 2 }); },
  brocken(g) { const t = (G.zeit + g.v) % 260; if (t === 100 && P.x < g.x + 40 && P.x > g.x - 330) { Ton.spiel('warn'); BOESE({ k: 'brocken', x: g.x, y: -40, warte: 34, rollt: -2.7, T: 330, dmg: 14 }); } },
  lore(g) { const t = (G.zeit + g.v) % 300; if (P.x < g.x + 40 && P.x > g.x - 560) { if (t === 140) Ton.spiel('warn'); if (t > 140 && t < 200 && t % 6 === 0) wackel(1.4); if (t === 200) { Ton.spiel('schwer'); BOESE({ k: 'lore', x: Math.min(g.x, G.camx + W + 60), y: GY, vx: -4.6, T: 190, dmg: 15 }); } } },
  laser(g) { const t = g.t = (G.zeit + g.v) % 200; if (abs(g.x - P.x) < 300) { if (t === 105) Ton.spiel('warn'); if (t === 150) { Ton.spiel('kraft'); wackel(2); } } if (t > 151 && t < 190 && abs(P.x - g.x) < 21) aua(13, g.x + (P.x > g.x ? -5 : 5), 3.4); }
};
function boeen(erste) { // Sandsturm: kurze Vorwarnung, dann drückt der Wind nach links
  const t = G.zeit % 760; G.boe = 0; if (G.lock || G.boss) return; if (t === 420 && erste) { sag('Sandsturm!', 'Nicht in die Gruben treiben lassen'); Ton.spiel('warn'); } if (t > 440 && t < 660) { G.boe = Math.min(1, (t - 440) / 40, (660 - t) / 40); if (P.st !== 'ko' && P.st !== 'dash') P.x -= .95 * G.boe; }
}
let obsidian; // in der Mine hängen Kristalle statt Eis: dunkel und violett getönt
function zapfenBild(x, y) {
  const r = TEIL.zapfen; if (V.n < 6) return teil('zapfen', x, y);
  if (!obsidian) { obsidian = document.createElement('canvas'); obsidian.width = r[2] * HD; obsidian.height = r[3] * HD; obsidian.hd = HD; const o = obsidian.getContext('2d'), q = () => o.drawImage(IMG.teile, r[0] * HD, r[1] * HD, r[2] * HD, r[3] * HD, 0, 0, r[2] * HD, r[3] * HD); q(); o.globalCompositeOperation = 'multiply'; o.fillStyle = '#7a3ac8'; o.fillRect(0, 0, r[2] * HD, r[3] * HD); o.globalCompositeOperation = 'destination-in'; q(); }
  zb(C, obsidian, R(x - r[4]), R(y - r[5]));
}
function gefahr2Bild(g) {
  if (g.k === 'treib') { for (let j = 0; j < 9; j++) { const w = Math.round(g.v * Math.sqrt(1 - ((j - 4) / 5) ** 2)); C.fillStyle = j % 3 === 1 ? '#c88a4c' : '#8a5230'; C.fillRect(g.x - w, GY - 4 + j * 2, 2 * w, 2); } C.fillStyle = '#e8b870'; for (let i = 0; i < 5; i++) { const w = (i * 24 + G.t * .4) % g.v; C.fillRect(Math.round(g.x - w * .8 + (i % 2) * w * 1.4), GY - 1 + i * 3, 9, 1); } }
  if (g.k === 'pfeil') teil(V.n > 15 ? 'rohr' : 'schuetze', g.x, GY + 2, -1, 1, g.t > 128 && g.t < 160 && g.t % 6 < 3 ? '#ffb030' : null);
  if (g.k === 'stampf') { const t = (G.zeit + g.v) % 220, y = Math.round(klotz(g)), x = g.x + (t >= 120 && t < 142 ? (t % 4 < 2 ? -1 : 1) : 0); C.fillStyle = '#5a4438'; C.fillRect(x - 3, -80, 7, y + 26); C.fillStyle = '#8a6a50'; C.fillRect(x - 1, -80, 3, y + 26); teil(V.n > 15 ? 'stempelarm' : 'stampfer', x, y - (V.n > 15 ? 11 : 0)); }
  if (g.k === 'wind') { C.globalAlpha = .13; C.fillStyle = '#fff4d8'; for (let i = 0; i < 3; i++) C.fillRect(g.x - g.v + i * 8, 40, 2 * g.v - i * 16, 260); C.globalAlpha = .5; for (let i = 0; i < 7; i++) { const y = GY + 60 - (G.t * 5 + i * 43) % 260; C.fillRect(Math.round(g.x - g.v + 6 + (i * 29) % (2 * g.v - 12)), y, 2, 22); } C.globalAlpha = 1; }
  if (g.k === 'laser') { teil('strahler', g.x, GY + 3); const t = g.t; if (t > 105 && t < 151 && t % 6 < 3) { C.fillStyle = '#ffd860'; C.fillRect(g.x - 1, -80, 2, GY + 70); } if (t >= 151 && t < 192) { const w = 17 * Math.min(1, (t - 150) / 6, (192 - t) / 6); for (const [k, c] of [[1, '#ffb030'], [.7, '#ffe070'], [.35, '#ffffff']]) { C.fillStyle = c; C.fillRect(Math.round(g.x - w * k), -80, Math.round(2 * w * k), GY + 72); } } }
}
function luft(cam) { // Sandkörner, Glutfunken oder Lichtstaub statt Luftblasen
  if (V.n === 25) return kuechenLuft(cam); if (V.n === 24) return dachLuft(cam); if (V.n === 23) return bettLuft(cam); if (V.n === 22) return kellerLuft(cam); if (V.n > 15) return amtLuft(cam); if (V.n > 10) return prismaLuft(cam);
  const f = { 6: '#ffe8b8', 7: '#ffd090', 8: '#ffffff', 9: '#d088ff', 10: '#fff0b0' }[V.n], b = G.boe || 0; C.fillStyle = f; C.globalAlpha = .5;
  for (let i = 0; i < 26; i++) { const z = .5 + (i % 5) * .2, x = (((i * 71 - cam * z * .5 - G.t * (.35 * z)) % W) + W) % W, y = (i * 47 + sin(G.t * .02 + i) * 9 + (V.n === 9 ? -G.t * .2 * z : 0)) % H; C.fillRect(Math.round(x), Math.round((y + H) % H), 1 + i % 2, 1 + i % 2); }
  if (b > 0) { C.globalAlpha = .1 * b; C.fillStyle = '#e8b060'; C.fillRect(0, 0, W, H); C.globalAlpha = .55 * b; C.fillStyle = '#ffe0a8'; for (let i = 0; i < 44; i++) { const x = (((i * 97 - G.t * (9 + i % 6)) % (W + 80)) + W + 80) % (W + 80) - 60; C.fillRect(Math.round(x), (i * 53) % H, 26 + i % 5 * 8, 1 + i % 2); } } C.globalAlpha = 1;
}

/* ---------- Geschosse: true heißt fertig behandelt ---------- */
const nah = (s, w, oben, unten = s.y) => abs(P.x - s.x) < w && P.y > oben && P.y - 88 < unten;
const FLUG2 = {
  rollkugel(s) { s.x += s.vx; s.roll = (s.roll || 0) + s.vx; if (!grund(s.x)) { s.vy += .4; s.y += s.vy; } if (s.t % 5 === 0 && !s.vy) staub(s.x, GY, 1); if (nah(s, 24, s.y - 12)) { if (aua(s.dmg, s.x - s.vx * 4)) { s.t = s.T; funken(s.x, s.y, '#ff8a2a', 10); } } return true; },
  gift(s) { s.vy += .13; if (s.t % 4 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: .2, c: '#8ae04a', t: 0, T: 14, g: 0, s: 2 }); if (s.y > GY - 5 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 5, '#8ae04a', 6, 2); BOESE({ k: 'pfuetze', x: s.x, y: GY, T: s.bleibt || 80, dmg: 8 }); } return false; },
  pfuetze(s) { if (abs(P.x - s.x) < 18 && P.y > GY - 8) aua(s.dmg, s.x); return true; },
  schlange(s) { s.x += s.vx; if (!grund(s.x)) s.t = s.T; if (nah(s, 18, GY - 20) && aua(s.dmg, s.x)) s.t = s.T; return true; },
  wirbel(s) { s.x += s.vx + sin(s.t * .06) * 1.4; if (s.t % 2) G.fx.push({ k: 'p', x: s.x + rnd(-16, 16), y: GY - rnd(0, 90), vx: rnd(-1, 1), vy: -1.4, c: '#ffe0b0', t: 0, T: 16, g: 0, s: 2 }); if (nah(s, 22, GY - 84)) aua(s.dmg, s.x); return true; },
  lichtsaeule(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) { Ton.spiel('feuer'); wackel(3); } if (abs(P.x - s.x) < 20) aua(s.dmg, s.x); return true; },
  brocken(s) { if (s.warte > 0) { s.warte--; if (s.warte % 6 === 0) G.fx.push({ k: 'p', x: s.x + rnd(-14, 14), y: G.camy, vx: 0, vy: 2, c: '#c45a34', t: 0, T: 40, g: .1, s: 2 }); return true; } s.vy += .3; s.y += s.vy; s.x += s.vx; s.roll = (s.roll || 0) + s.vx; if (s.y > GY - 19 && s.y < GY + 6 && grund(s.x)) { s.y = GY - 19; if (!s.lag) { s.lag = 1; wackel(4); Ton.spiel('wumms'); staub(s.x, GY, 8); if (!s.rollt) { s.t = s.T; funken(s.x, GY - 16, s.c || '#c45a34', 14, 4); } } s.vy = 0; s.vx = s.rollt || 0; } if (nah(s, 28, s.y - 14, s.y + 18)) aua(s.dmg, s.x); return true; },
  lore(s) { s.x += s.vx; if (!grund(s.x)) { s.vy += .4; s.y += s.vy; } if (s.t % 4 === 0 && !s.vy) G.fx.push({ k: 'p', x: s.x + 20, y: GY - 2, vx: 2, vy: -1, c: '#ffd060', t: 0, T: 12, g: .1, s: 2 }); if (nah(s, 42, s.y - 44)) aua(s.dmg, s.x + 20, 4); return true; }
};
const dreh = (sheet, r, x, y, a) => { C.save(); C.translate(x, y); C.rotate(a); zb(C, IMG[sheet], r[0], r[1], r[2], r[3], -r[2] / 2, -r[3] / 2, r[2], r[3]); C.restore(); };
const MAL2 = {
  rollkugel(s, x, y) { dreh('tiere2', T2.kugel[0], x, y, (s.roll || 0) / 16); },
  nadel(s, x, y) { const n = Math.hypot(s.vx, s.vy) || 1; for (let i = -5; i <= 5; i++) { C.fillStyle = i > 2 ? '#ffffff' : i < -2 ? '#5a9a52' : '#f4ead0'; C.fillRect(Math.round(x + s.vx / n * i), Math.round(y + s.vy / n * i), 2, 2); } },
  gift(s, x, y, r) { r(-6, -5, 12, 10, '#3a7a2a'); r(-5, -6, 10, 12, '#3a7a2a'); r(-4, -4, 8, 8, '#8ae04a'); r(-3, -4, 3, 3, '#e8ffc0'); },
  pfuetze(s, x, y, r) { const w = Math.round(18 * Math.min(1, (s.T - s.t) / 20)); r(-w, -3, 2 * w, 5, '#3a7a2a'); r(-w + 3, -2, 2 * w - 6, 2, '#8ae04a'); r(-6 + (s.t >> 2) % 12, -6 - (s.t % 8 >> 1), 3, 3, '#c0ff80'); },
  schlange(s, x, y, r) { const f = s.vx > 0 ? 1 : -1; for (let i = 0; i < 9; i++) r(-f * i * 4 - 2, -7 + Math.round(sin(s.t * .4 - i * .8) * 3), 5, 6 - (i > 6 ? 2 : 0), i % 2 ? '#28403e' : '#4aa08a'); r(f > 0 ? 0 : -8, -13, 9, 8, '#5ac0a0'); r(f > 0 ? 5 : -7, -11, 2, 3, '#ff3a7a'); },
  feder(s, x, y) { const n = Math.hypot(s.vx, s.vy) || 1; for (let i = -9; i <= 9; i++) { const w = i > 6 ? 1 : i < -6 ? 2 : 4; C.fillStyle = i > 5 ? '#ff7aa8' : i % 4 ? '#6a4a92' : '#b08ae0'; C.fillRect(Math.round(x + s.vx / n * i - w / 2), Math.round(y + s.vy / n * i - w / 2), w, w); } },
  wirbel(s, x) { for (let i = 0; i < 15; i++) { const w = 5 + i * 1.9, q = sin(s.t * .5 + i * .7) * 5; C.fillStyle = i % 3 ? '#d8a868' : '#fff0c8'; C.fillRect(Math.round(x - w + q), GY - 5 - i * 6, Math.round(2 * w), 3); } },
  lichtsaeule(s, x) { if (s.warte > 0) { if (s.warte < 40 && s.warte % 6 < 3) { C.fillStyle = '#ffd860'; C.fillRect(x - 1, -80, 3, GY + 80); C.fillRect(x - 18, GY - 3, 36, 4); } return; } const w = 19 * Math.min(1, s.t / 4, (s.T - s.t) / 6); for (const [k, c] of [[1, '#ffb030'], [.65, '#ffe070'], [.3, '#ffffff']]) { C.fillStyle = c; C.fillRect(Math.round(x - w * k), -80, Math.round(2 * w * k), GY + 80); } },
  brocken(s, x, y) { if (s.warte > 0) { if (s.warte % 8 < 4) { C.fillStyle = '#ff3a5a66'; C.fillRect(x - 20, GY - 4, 40, 6); } return; } dreh('teile2', BILDER.teile2.brocken, x, y, (s.roll || 0) / 19); },
  lore(s, x, y) { teil('lore', x, y + 3 - (s.t % 6 < 2 ? 1 : 0), -1); }
};

/* ---------- Die fünf Kolox der Glutwüste ---------- */
const STAND2 = Object.fromEntries(['skorpion', 'kobra', 'kaefer', 'guertel'].map(b => [b, stand(b)]));
Object.assign(BOSSE, {
  skorpion: { name: 'SKORVAX', kurz: 'Skorvax', hp: 2500, y: STAND2.skorpion, w: 80, folge: ['stachel', 'zange', 'gift', 'grab', 'stachel', 'gift', 'zange'], hilfe: 'skara' },
  kobra: { name: 'KOBRION', kurz: 'Kobrion', hp: 2600, y: STAND2.kobra, w: 70, folge: ['biss', 'speien', 'brut', 'feger', 'biss', 'speien', 'feger'], hilfe: 'echse' },
  geier: { name: 'GEYRAX', kurz: 'Geyrax', hp: 2700, y: 80, w: 78, folge: ['klauen', 'federn', 'wirbel', 'flug', 'klauen', 'federn', 'flug'], hilfe: 'wespe' },
  kaefer: { name: 'SKARABOR', kurz: 'Skarabor', hp: 2900, y: STAND2.kaefer, w: 82, folge: ['ramme', 'beben', 'bomben', 'hebel', 'ramme', 'bomben', 'beben'], hilfe: 'skara' },
  guertel: { name: 'PANZORR', kurz: 'Panzorr', hp: 3100, y: STAND2.guertel, w: 78, folge: ['rolle', 'sonne', 'huepfer', 'schuppen', 'rolle', 'huepfer', 'sonne'], hilfe: 'wespe' }
});
function wuesteTick(B, L, R, s, T, mitte, zu, beruehrt) {
  const b = V.boss, fliegt = b === 'geier', yB = fliegt ? 0 : STAND2[b], KUGEL = GY - 42, wuetend = (a, c) => B.wut ? a : c;
  const muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.unten = false; B.bild = 'stun'; }, seite = () => P.x < mitte ? 1 : -1, drehZu = () => { B.f = sign(P.x - B.x) || B.f; };
  const geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return !B.lauf; }, wand = r => B.f > 0 ? B.x > R - r : B.x < L + r, knallen = (n = 8) => { wackel(n); Ton.spiel('wumms'); }, wellen = (x, v = 3.8, c = '#ff9a3a') => { for (const f of [1, -1]) BOESE({ k: 'welle', x: x + f * 40, y: GY, vx: f * v * s, T: 80, c }); };
  B.lauf = false; B.bild = null; if (B.st !== 'rolle' && B.st !== 'huepfer') B.roll = 0;
  if (B.st === 'auftritt') { B.f = -1; if (fliegt) zu(R - 110, 90, .03, 4); else geh(R - 100, 2.4); if (T > 115) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += ((fliegt ? 182 : yB) - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffffff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (!fliegt && !B.unten && !['bomben', 'huepfer', 'rolle', 'grab'].includes(B.st)) B.y += (yB - B.y) * .3;
  if (T === 1) { B.zahl = wuetend(3, 2); B.z0 = 0; B.phase = 0; B.vy = 0; } const u = T - B.z0, nochmal = () => { B.z0 = T; B.phase = 0; return --B.zahl > 0; };
  /* Skorvax */
  if (B.st === 'stachel') { // sticht auf die markierte Stelle
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 96, L + 76, R - 76), 3.2 * s) || u > 60) { B.phase = 1; B.z0 = T; B.ziel = klemm(B.x + B.f * 96, L + 30, R - 30); Ton.spiel('warn'); } }
    else if (u < 32 / s) { B.bild = 'holt'; B.warn = 3; if (u < 14) B.ziel = klemm(P.x, B.x + (B.f > 0 ? 50 : -140), B.x + (B.f > 0 ? 140 : -50)); } else { B.warn = 0; B.bild = 'hieb'; if (u < 32 / s + 1) { knallen(6); staub(B.ziel, GY, 10); funken(B.ziel, GY - 8, '#ffb03a', 12, 4); } if (u < 32 / s + 8 && abs(P.x - B.ziel) < 34 && P.y > GY - 110) aua(16, B.x, 4); if (u > 32 / s + 24 && !nochmal()) muede(105); }
  } else if (B.st === 'zange') { // Ansturm mit offenen Scheren
    if (u === 1) B.f = seite(); if (u < 56 / s) { geh(B.f > 0 ? L + 80 : R - 80, 6.5); B.f = B.x < mitte ? 1 : -1; if (u > 24) { B.warn = 1; B.wy = GY - 56; B.wh = 58; B.bild = 'holt'; } if (u === 25) Ton.spiel('warn'); } else { B.warn = 0; B.lauf = true; B.x += B.f * 7 * s; if (T % 3 === 0) staub(B.x - B.f * 50, GY, 2); beruehrt(15, 84); if (wand(76)) { B.x = klemm(B.x, L + 76, R - 76); knallen(); muede(115); } }
  } else if (B.st === 'gift') { // Giftregen, jede Pfütze bleibt liegen
    drehZu(); if (T < 36) geh(P.x < mitte ? R - 84 : L + 84, 4.5); else { const q = T - 36, i = q % 20; B.bild = i < 10 ? 'holt' : 'hieb'; if (i === 10) { const z = P.x + rnd(-80, 80), x = B.x + B.f * 30, y = B.y - 90; BOESE({ k: 'gift', kaputt: 1, x, y, vx: klemm((z - x) / 62, -6, 6), vy: -2.4, T: 200, bleibt: 130, dmg: 11 }); Ton.spiel('schuss'); } if (q > wuetend(8, 6) * 20) bossWeiter(); }
  } else if (B.st === 'grab') { // gräbt sich ein und bricht unter der Figur hervor
    if (B.phase === 0) { B.bild = 'holt'; B.y += 3; if (T % 3 === 0) staub(B.x + rnd(-50, 50), GY, 3); if (B.y > yB + 130) { B.phase = 1; B.unten = true; B.z0 = T; } }
    else if (u < 44 / s) { B.unten = true; B.ziel = klemm(P.x, L + 60, R - 60); if (T % 4 === 0) staub(B.ziel, GY, 3); } else if (u < 72 / s) { B.warn = 3; if (u < 44 / s + 1) Ton.spiel('warn'); if (T % 3 === 0) staub(B.ziel, GY, 4); }
    else { B.unten = false; B.warn = 0; B.bild = 'hieb'; if (u < 72 / s + 1) { B.x = B.ziel; B.y = yB + 90; knallen(10); staub(B.x, GY, 18); wellen(B.x); } B.y += (yB - B.y) * .3; if (u < 72 / s + 12 && abs(P.x - B.x) < 56 && P.y > GY - 110) aua(17, B.x, 4); if (u > 72 / s + 24) { if (--B.zahl > 0) { B.phase = 0; B.z0 = T; } else muede(100); } }
  /* Kobrion */
  } else if (B.st === 'biss') { // schnellt vor; verfehlt der Biss, ist sie kurz offen
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 130, L + 60, R - 60), 2.8 * s) || u > 56) { B.phase = 1; B.z0 = T; Ton.spiel('warn'); } } else if (u < 28 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (u < 28 / s + 1) Ton.spiel('husch'); if (u < 28 / s + 9) { B.x = klemm(B.x + B.f * 7.5, L + 60, R - 60); const a = (P.x - B.x) * B.f; if (a > -30 && a < 112 && P.y > B.y - 60) aua(15, B.x, 4); } if (u > 28 / s + 26 && !nochmal()) muede(110); }
  } else if (B.st === 'speien') { // Giftfächer
    drehZu(); if (T < 34) geh(P.x < mitte ? R - 70 : L + 70, 4.4); else { const q = T - 34, i = q % 46; B.bild = 'spei'; if (i === 1) Ton.spiel('warn'); if (i === 26) { Ton.spiel('schuss'); for (let n = 0; n < 4; n++) BOESE({ k: 'gift', kaputt: 1, x: B.x + B.f * 46, y: B.y - 52, vx: B.f * (1.5 + n * 1.35), vy: -2.7 + n * .2, T: 200, bleibt: 60, dmg: 11 }); } if (q > wuetend(4, 3) * 46) bossWeiter(); }
  } else if (B.st === 'brut') { // Schlangenbrut kriecht von beiden Seiten heran, zerschlagbar
    B.bild = 'spei'; drehZu(); geh(mitte, 3); const n = wuetend(8, 6); if (T > 30 && (T - 30) % 22 === 0) { const i = (T - 30) / 22; if (i > n) return muede(80); const f = i % 2 ? 1 : -1; BOESE({ k: 'schlange', kaputt: 1, x: f > 0 ? L + 6 : R - 6, y: GY, vx: f * rnd(2.4, 3.2) * s, T: 240, dmg: 10 }); Ton.spiel('husch'); }
  } else if (B.st === 'feger') { // Schwanzschlag über den ganzen Boden
    geh(mitte, 5); drehZu(); const q = (T - 34) % 84, n = Math.floor((T - 34) / 84); if (T > 34) { if (n >= wuetend(3, 2)) { B.warn = 0; return muede(90); } if (q < 42 / s) { B.warn = 1; B.wy = GY - 22; B.wh = 24; B.bild = 'holt'; if (q === 1) Ton.spiel('warn'); } else { B.warn = 0; B.bild = 'hieb'; if (q < 42 / s + 1) { knallen(6); wellen(B.x, 5, '#8ae04a'); wellen(B.x, 3.2, '#8ae04a'); } } }
  /* Geyrax */
  } else if (B.st === 'klauen') { // stürzt mit den Klauen voran, bleibt am Ende stecken
    if (u < 54 / s) { drehZu(); zu(B.ziel = klemm(P.x, L + 60, R - 60), 44, .1, 7); B.bild = 'steil'; } else if (u < 76 / s) { B.warn = 3; if (u < 54 / s + 1) Ton.spiel('warn'); zu(B.ziel, 36, .2, 6); } else { B.warn = 0; B.bild = 'sturz'; if (B.y < 176) { B.y += 11.5; beruehrt(17, 56); if (B.y >= 176) { B.y = 176; knallen(9); staub(B.x, GY, 16); wellen(B.x); B.z1 = T; } } else if (T - B.z1 > 14) { if (nochmal()) B.y = 170; else muede(130); } }
  } else if (B.st === 'federn') { // Federregen schräg, mit Lücke
    zu(P.x < mitte ? R - 90 : L + 90, 62 + sin(T * .06) * 8, .06, 6); drehZu(); const q = T - 44; if (q > 0 && q % 44 === 1) { const i = Math.floor(q / 44); if (i >= wuetend(5, 4)) return bossWeiter(); Ton.spiel('schwung'); const l = Math.floor(rnd(1, 6)); for (let n = 0; n < 7; n++) if (n !== l) BOESE({ k: 'feder', kaputt: 1, x: B.x + B.f * 30, y: B.y, vx: B.f * (.5 + n * .95), vy: 3.1 - n * .16, T: 160, dmg: 10 }); }
  } else if (B.st === 'wirbel') { // Windhosen wandern durch die Arena
    zu(B.phase = P.x < mitte ? R - 80 : L + 80, 76, .05, 5); drehZu(); if (T > 40 && (T - 41) % 62 === 0) { const i = (T - 41) / 62; if (i >= wuetend(4, 3)) return muede(70); Ton.spiel('husch'); BOESE({ k: 'wirbel', x: B.x, y: GY, vx: B.f * 2.3 * s, T: 230, dmg: 12 }); } if (T % 4 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y + 20, vx: B.f * 4, vy: 3, c: '#ffe8c8', t: 0, T: 22, g: 0, s: 2 });
  } else if (B.st === 'flug') { // Tiefflug quer durch die Arena, mal hoch, mal tief
    if (u === 1) { B.f = seite(); B.tief = Math.random() < .6; } const an = 44 / s; if (u < an) zu(B.f > 0 ? L + 20 : R - 20, B.tief ? 184 : 118, .1, 9); else if (u < an + 22) { B.warn = 1; B.wy = B.y - 24; B.wh = 48; if (u < an + 1) Ton.spiel('warn'); } else { B.warn = 0; B.x += B.f * 9 * s; beruehrt(15, 76); if (B.f > 0 ? B.x > R - 20 : B.x < L + 20) { if (!nochmal()) muede(105); } }
  /* Skarabor */
  } else if (B.st === 'ramme') { // Horn gesenkt, volle Fahrt gegen die Wand
    if (u === 1) B.f = seite(); if (u < 60 / s) { geh(B.f > 0 ? L + 84 : R - 84, 6); B.f = B.x < mitte ? 1 : -1; if (u > 26) { B.bild = 'holt'; B.warn = 1; B.wy = GY - 70; B.wh = 70; } if (u === 27) Ton.spiel('warn'); } else { B.warn = 0; B.lauf = true; B.x += B.f * 8.2 * s; if (T % 3 === 0) staub(B.x - B.f * 50, GY, 3); beruehrt(17, 92); if (wand(82)) { B.x = klemm(B.x, L + 82, R - 82); knallen(12); for (let i = 0; i < 3; i++) BOESE({ k: 'brocken', x: rnd(L + 50, R - 50), y: -40, warte: 24 + i * 12, T: 200, dmg: 12, c: '#8a50c0' }); muede(140); } }
  } else if (B.st === 'beben') { // stampft, Felsen fallen, eine Lücke bleibt
    geh(mitte, 4); if (T < 40) B.bild = 'holt'; else { const q = (T - 40) % 100, n = Math.floor((T - 40) / 100); if (n >= 2) return muede(80); B.bild = q < 16 ? 'hieb' : 'holt'; if (q === 1) { knallen(10); const k = 7, l = Math.floor(rnd(0, k)); for (let i = 0; i < k; i++) if (i !== l) BOESE({ k: 'brocken', x: L + 40 + i * (W - 80) / (k - 1), y: -40, warte: 40 + (i * 5) % 14, T: 200, dmg: 13, c: '#8a50c0' }); } }
  } else if (B.st === 'bomben') { // fliegt über die Arena und wirft Stachelbomben
    if (u === 1) B.f = seite(); B.bild = 'flug'; if (u < 50) zu(B.f > 0 ? L + 50 : R - 50, 60, .09, 8); else if (B.phase !== 2) { B.x += B.f * 3.7 * s; B.y = 60 + sin(T * .1) * 6; if (T % 19 === 0) { BOESE({ k: 'stachel', kaputt: 1, x: B.x, y: B.y + 20, vx: 0, vy: .4, T: 180, dmg: 13 }); Ton.spiel('schuss'); } if (wand(50)) { if (B.wut && !B.phase) { B.phase = 1; B.f = -B.f; } else { B.phase = 2; B.vy = 0; } } } else { B.vy += .6; B.y += B.vy; if (B.y >= yB) { B.y = yB; knallen(11); staub(B.x, GY, 16); wellen(B.x); muede(110); } }
  } else if (B.st === 'hebel') { // reißt das Horn hoch
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 110, L + 80, R - 80), 3 * s) || u > 60) { B.phase = 1; B.z0 = T; Ton.spiel('warn'); } } else if (u < 30 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (u < 30 / s + 1) { knallen(7); BOESE({ k: 'welle', x: B.x + B.f * 110, y: GY, vx: B.f * 4.4 * s, T: 80, c: '#c05aff' }); } if (u < 30 / s + 7) { const a = (P.x - B.x) * B.f; if (a > -20 && a < 150 && P.y > B.y - 80) aua(16, B.x, 5); } if (u > 30 / s + 24 && !nochmal()) muede(95); }
  /* Panzorr */
  } else if (B.st === 'rolle') { // rollt als Kugel von Wand zu Wand
    B.bild = 'rolle'; if (u === 1) { B.f = seite(); B.zahl = wuetend(5, 4); } if (T < 50) { B.y += (KUGEL - B.y) * .2; geh(B.f > 0 ? L + 60 : R - 60, 6); B.roll += B.f * .1; if (T === 24) { Ton.spiel('warn'); } if (T > 24) { B.warn = 1; B.wy = GY - 80; B.wh = 82; B.roll += B.f * .5; } B.vx = 6.2 * s; } else { B.warn = 0; B.y = KUGEL; B.x += B.f * B.vx; B.roll += B.f * B.vx / 44; if (T % 3 === 0) staub(B.x - B.f * 30, GY, 2); if (abs(P.x - B.x) < 50 && P.y > GY - 74) aua(16, B.x, 4); if (B.f > 0 ? B.x > R - 50 : B.x < L + 50) { B.x = klemm(B.x, L + 50, R - 50); knallen(6); B.f = -B.f; B.vx = Math.min(B.vx + .5, 9.5); if (--B.zahl <= 0) muede(140); } }
  } else if (B.st === 'huepfer') { // springt als Kugel auf die Figur zu
    B.bild = 'rolle'; B.roll += B.f * .16; if (T < 24) B.y += (KUGEL - B.y) * .2; else if (!B.phase) { if (u < 24 + (B.zahl0 ? 0 : 20)) { if (T % 4 === 0) staub(B.x, GY, 2); drehZu(); } else { B.phase = 1; B.vy = -11.4; B.ziel = klemm(P.x, L + 56, R - 56); B.dx = (B.ziel - B.x) / 46; Ton.spiel('husch'); } } else { B.warn = 3; B.vy += .5; B.y += B.vy; B.x += B.dx; if (abs(P.x - B.x) < 46 && P.y > B.y - 36 && P.y - 84 < B.y + 36) aua(17, B.x, 4); if (B.y >= KUGEL && B.vy > 0) { B.y = KUGEL; B.warn = 0; knallen(9); staub(B.x, GY, 14); wellen(B.x, 3.6, '#ffd040'); B.zahl0 = 1; if (!nochmal()) { B.zahl0 = 0; muede(120); } } }
  } else if (B.st === 'sonne') { // ruft Sonnenstrahlen herab
    geh(P.x < mitte ? R - 80 : L + 80, 4); drehZu(); if (!B.lauf) B.bild = 'holt'; const q = T - 40; if (q > 0 && q % 54 === 1) { const n = Math.floor(q / 54); if (n >= wuetend(5, 4)) return bossWeiter(); Ton.spiel('warn'); if (n % 2) { for (let i = 0; i < 5; i++) BOESE({ k: 'lichtsaeule', x: L + 48 + i * 96 + (n % 4 === 1 ? 0 : 40) - 20, y: GY, warte: 44, T: 22, dmg: 14 }); } else for (let i = 0; i < 3; i++) BOESE({ k: 'lichtsaeule', x: klemm(P.x + (i - 1) * 62, L + 10, R - 10), y: GY, warte: 38 + i * 12, T: 22, dmg: 14 }); }
  } else if (B.st === 'schuppen') { // Panzerplatten fliegen wie Bumerangs
    geh(P.x < mitte ? R - 84 : L + 84, 5); drehZu(); const q = T - 40; if (q > 0) { B.bild = q % 46 < 14 ? 'hieb' : 'holt'; if (q % 46 === 1) { const i = Math.floor(q / 46); if (i >= wuetend(5, 4)) return muede(85); Ton.spiel('schwung'); BOESE({ k: 'sichel', x: B.x + B.f * 50, y: i % 2 ? GY - 98 : GY - 22, vx: B.f * 7.8, T: 126, dmg: 13 }); if (B.wut && i % 2 === 0) BOESE({ k: 'sichel', x: B.x + B.f * 50, y: GY - 150, vx: B.f * 7, T: 126, dmg: 13 }); } }
  }
}
