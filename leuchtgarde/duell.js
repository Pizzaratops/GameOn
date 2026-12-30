/* Light Force – die fünf Kolox verbinden sich zu Abyssar, danach das Duell der Riesen */
'use strict';
const RB = { // Schläge: ausholen, treffen, erholen, Reichweite, Schaden
  a: { z: [9, 7, 9], weit: 138, dmg: 34 }, b: { z: [10, 7, 10], weit: 172, dmg: 38 }, c: { z: [15, 8, 18], weit: 146, dmg: 66 }
};
const GB = {
  a: { z: [30, 8, 26], weit: 150, dmg: 75 }, b: { z: [38, 9, 30], weit: 176, dmg: 85 }, c: { z: [54, 9, 62], weit: 158, dmg: 145, schwer: 1 }, spei: { z: [44, 40, 40], weit: 999, dmg: 55 }, sprung: { z: [30, 40, 44], weit: 110, dmg: 110, schwer: 1 }, riss: { z: [38, 12, 40], weit: 999, dmg: 70 }, dunkel: { z: [50, 26, 46], weit: 999, dmg: 85 }
};
const DU = { // die beiden Duelle: Riese, Gegner und Schauplatz
  1: { a: 'abyssar', b: 'grimm', kurz: 'Abyssar', name: 'ABYSSAR', art: 'Giga-Kolox der Tiefsee', feind: 'GRIMMSCHLUND', feindArt: 'Der Riese der Fahlen Flut', wut: 'Grimmschlund rast!', strahl: 'Strahl', sturm: 'ABYSS-STURM', hp: 4000, c: '#5ae8ff', stadt: 'fern', stadtH: 190, sieg: 'REGION 1 IST FREI', siegArt: 'Die Tiefsee leuchtet wieder', ende: 'Die Tiefsee ist frei', text: 'Abyssar hat Grimmschlund besiegt.', aus: 'Die Spur des schwarzen Splitters führt in die Glutwüste.', nie: 'Abyssar geht in die Knie', h: ['#4a182870', '#2a0c1c60'], bau: [['hai', -34, -92], ['fang', 0, -30], ['narwal', 40, -98], ['krabbe', 0, -112], ['rochen', 4, -150]] },
  2: { a: 'solkaron', b: 'duerr', kurz: 'Solkaron', name: 'SOLKARON', art: 'Giga-Kolox der Glutwüste', feind: 'DÜRRMAHR', feindArt: 'Der Riese der Fahlen Dürre', wut: 'Dürrmahr bricht auf!', strahl: 'Strahl', sturm: 'SONNENSTURM', hp: 4500, c: '#ffc040', stadt: 'mitte7', stadtH: 205, sieg: 'REGION 2 IST FREI', siegArt: 'Über der Wüste fällt der erste Regen', ende: 'Die Glutwüste ist frei', text: 'Solkaron hat Dürrmahr besiegt.', aus: 'Das Prisma steht offen, und Obsidian wartet dort.', nie: 'Solkaron geht in die Knie', h: ['#a8604050', '#5a284040'], bau: [['skorpion', 0, -110], ['kobra', -36, -92], ['geier', 4, -150], ['kaefer', 40, -96], ['guertel', 0, -34]] },
  3: { a: 'luminar', b: 'umbragor', kurz: 'Luminar', name: 'LUMINAR', art: 'Giga-Kolox des Prismas', feind: 'UMBRAGOR', feindArt: 'Der Riese ohne Licht', wut: 'Umbragor frisst die Farben!', strahl: 'Regenbogenlanze', sturm: 'ALLE FARBEN', hp: 5800, kopf: 44, c: '#ffd0ff', stadt: 'mitte12', stadtH: 205, sieg: 'DAS LICHT IST FREI', siegArt: 'Alle Farben kehren zurück', ende: 'Das Licht ist frei', text: 'Luminar hat Umbragor besiegt.', aus: 'Fünfzehn Kolox, drei Riesen und acht Ranger. Nur eine Frage ist offen: Für wen ist der neunte Teller?', nie: 'Luminar geht in die Knie', h: ['#a88ae060', '#6a4eb050'], bau: [['hirsch', 0, -104], ['libelle', 4, -140], ['chamaeleon', -38, -92], ['baer', 0, -34], ['eule', 38, -100]] }
};
let D, U = DU[1]; const RIESENLIED = () => ['', 'g_grimm', 'g_duerr', 'g_umbra', 'g_amt', 'g_vergessen'][D.r], BUNT = () => D.r === 3 ? FARBEN : [...TEAM.map(k => HELD[k].g), ...(D.lior ? [LIORC] : [])];
function duellStart(ohneBau, r = 1) { mitBildern(brauchtDuell(r), () => ohneBau ? duellLos(ohneBau, r) : szene('duell' + r, () => duellLos(ohneBau, r))); }
function duellLos(ohneBau, r) {
  grau(0);
  U = DU[r];
  Object.assign(G, { an: true, t: 0, zeit: 0, stopp: 0, wackel: 0, fx: [], foes: [], shots: [], items: [], boss: null, lock: null, cut: null, camx: 0, camy: 0, blitz: 0, serie: 0, serieT: 0, msgT: 0, energie: 50, leer: 0, ruf: 0, waffe: null, plat: [], feder: [], gefahr: [], mech: null, panzer: null });
  ebene(r * 5); TRUPP = []; halt = EIN[0].halt; neu = EIN[0].neu; P = { i: 0, x: 140, y: GY, f: 1, st: 'frei', t: 0, vx: 0 }; G.lupe = 0; G.stil = 0;
  D = G.duell = { r, t: 0, ph: ohneBau ? 'auftritt' : 'bau', A: { x: 140, y: GY, vx: 0, vy: 0, f: 1, hp: 1150, max: 1150, st: 'frei', t: 0, inv: 0, anim: 0, weiss: 0, bild: ['idle', 0] }, B: { x: 372, y: ohneBau ? -240 : -400, vx: 0, vy: 0, f: -1, hp: U.hp, max: U.hp, st: 'geht', t: 0, warte: 60, anim: 0, weiss: 0, bild: ['idle', 0] } };
  $('gegner').textContent = $('serie').textContent = $('tip').textContent = $('wer').textContent = ''; $('wer').style.color = U.c; schliess(); sag(''); Ton.musik(ohneBau ? RIESENLIED() : 'bau');
}
const SCHWUNG = { a: 1, b: 1, c: 1 };
/* ---------- Sprünge der Riesen und Mechs ---------- */
// e.duck: Schritte bis zum Absprung, e.salto: läuft durch den Doppelsprung, e.land: Schritte seit der Landung, e.druck: federndes Stauchen (+) und Strecken (-)
const SALTO = 26, LANDUNG = 13, ENTE = 4;
function flugRahmen(e, S) { // welches Bild passt gerade zum Sprung
  const p = e.pn, F = S[p]; if (p === 'salto') return F[klemm(Math.floor(e.salto / SALTO * F.length), 0, F.length - 1)]; if (p === 'luft') return F[klemm(Math.round((e.vy + 8.6) / 13 * (F.length - 1)), 0, F.length - 1)]; if (p === 'land') return F[klemm(Math.floor((e.land || 0) / LANDUNG * F.length), 0, F.length - 1)]; return null;
}
const sprungPose = e => e.stampf ? ['stampf', 0] : e.salto > 0 ? ['salto', 0] : ['luft', 0];
function sprungTick(e) { if (e.druck) { e.druck *= .8; if (abs(e.druck) < .01) e.druck = 0; } if (e.salto > 0 && ++e.salto > SALTO) e.salto = 0; if (e.land !== undefined && ++e.land >= LANDUNG) delete e.land; }
function abheben(e, vy, c) { e.vy = vy; e.y -= 1; e.zwei = 0; e.salto = 0; e.druck = -.13; delete e.land; Ton.spiel('sprung'); staub(e.x - 14, GY, 7); staub(e.x + 14, GY, 7); G.fx.push({ k: 'ring', x: e.x, y: GY - 3, c, R: 54, t: 0, T: 12, flach: 1 }, { k: 'duese', e, c, t: 0, T: 12 }); }
function doppelSprung(e, vy, c, n, h) { // Schubstoß unter den Füßen, Lichtbänder um den Körper, Nachbilder
  e.zwei = 1; e.vy = vy; e.salto = 1; e.druck = -.1; Ton.spiel('sprung2'); Ton.spiel('schwung'); wackel(3); G.fx.push({ k: 'ring', x: e.x, y: e.y - 6, c, R: h * .72, t: 0, T: 16, flach: 1 }, { k: 'ring', x: e.x, y: e.y - 2, c: '#ffffff', R: h * .42, t: 0, T: 11, flach: 1 }, { k: 'duese', e, c, t: 0, T: 18 }, { k: 'band', e, c, h, n, t: 0, T: SALTO }); funken(e.x, e.y - 6, c, 14, 5);
}
function saltoSpur(e, n, c) { if (e.salto > 2 && e.salto % 4 === 0 && BILDER[n].salto) G.fx.push({ k: 'geist', n, r: flugRahmen({ ...e, pn: 'salto' }, BILDER[n]), x: e.x, y: e.y, f: e.f, c, t: 0, T: 11 }); }
function gestaucht(e, y, f) { // zeichnet f gestaucht oder gestreckt, der Fußpunkt bleibt stehen
  if (!e.druck) return f(); C.save(); C.translate(e.x, y); C.scale(1 + e.druck, 1 - e.druck); C.translate(-e.x, -y); f(); C.restore();
}
function flugEffekt(f) { // true, wenn gezeichnet
  const k = f.t / f.T, e = f.e; if (f.k === 'duese') { const y = e.y - 4, l = (34 + 10 * sin(f.t * 2.3)) * (1 - k); for (const s of [-13, 13]) for (const [b, m, c] of [[8, 1, f.c], [5, .72, '#fff0c0'], [2.4, .46, '#ffffff']]) { C.globalAlpha = .9 * (1 - k * .6); C.fillStyle = c; C.beginPath(); C.moveTo(e.x + s - b, y); C.lineTo(e.x + s + b, y); C.lineTo(e.x + s - e.vx * 2, y + l * m); C.fill(); } C.globalAlpha = 1; return true; }
  if (f.k === 'band') { const a0 = f.t * .52, R = f.h * (.5 + .14 * k), cy = e.y - f.h * .55; for (let j = 0; j < 2; j++) for (let i = 0; i < 15; i++) { const a = a0 + j * PI - i * .15 , q = 1 - i / 15; C.globalAlpha = q * (1 - k); C.fillStyle = i < 4 ? '#ffffff' : f.c; const z = 5 * q + 1, x = f.n === 'schraube' ? cos(a) * R * .75 : cos(a) * R * e.f, y = f.n === 'schraube' ? sin(a) * R * .22 - (i - 7) * 5 + (j ? 14 : -14) : sin(a) * R; C.fillRect(Math.round(e.x + x - z / 2), Math.round(cy + y - z / 2), z, z); } C.globalAlpha = 1; return true; }
  return false;
}
function posiere(e) { // die Riesen gehen fließend von Pose zu Pose; Schläge laufen Stand, ausgeholt (2), getroffen (5), zurück (8)
  sprungTick(e);   const [n, i] = e.bild; if (SCHWUNG[n]) { if (e.pn !== n) { e.pn = n; e.pi = 0; } const z = i ? 5 : 2; e.pi = e.pi > z ? z : Math.min(z, e.pi + (i ? 1.2 : .3)); return; }
  if (SCHWUNG[e.pn] && (n === 'idle' || n === 'lauf' || n === 'block') && e.pi < 8) { e.pi = Math.max(5, e.pi) + .7; if (e.pi < 8) return; }
  if (e.pn !== n) { e.pn = n; e.pi = 0; } else e.pi += n === 'win' && e.pi >= 2 ? .05 : n === 'hurt' ? .14 : .25;
}
function riesenPose(n, e) {
  const S = BILDER[n], p = e.pn || 'idle', F = S[p], L = flugRahmen(e, S); if (L) return L; if (p === 'idle') return zyk(F, e.anim, 52); if (p === 'lauf') return e.bild[1] ? zyk(F, e.x * e.f, 84) : zyk(F, e.anim, 52); if (p === 'win' && e.pi >= 2) return F[2 + Math.floor(e.pi * 1.2) % 2]; return F[klemm(Math.round(e.pi), 0, F.length - 1)];
}
// Beim Zusammenbau fliegt jeder Kolox an seinen Platz im Riesen: Blatt, Versatz x und y
function duellTick() { duellSchritt(); if (D && G.duell) { posiere(D.A); posiere(D.B); D.hoch = (D.hoch || 0) + (klemm((206 - Math.min(D.A.y, D.ph === 'kampf' && D.B.n === 'sprung' ? D.B.y : GY)) * .92, 0, 150) - (D.hoch || 0)) * .16; } } // D.hoch: so weit schwenkt der Blick nach oben mit
function duellSchritt() {
  const { A, B } = D; D.t++; A.anim++; B.anim++; for (const e of [A, B]) { if (e.weiss > 0) e.weiss--; if (e.inv > 0) e.inv--; } if (G.leer > 0) G.leer--;
  if (D.ph === 'bau') {
    const t = D.t; if (t === 20) sag(D.r <= MECHREG ? 'Mechs, verbindet euch!' : 'Kolox, verbindet euch!'); if (t === 40 || t === 80 || t === 120) Ton.spiel('husch'); if (t === 170) Ton.spiel('wandel');
    if (t > 170 && t < 226 && t % 5 === 0) { funken(240 + rnd(-60, 60), 120 + rnd(-70, 70), wahl(TEAM.map(k => HELD[k].g)), 6, 4); }
    if (t === 226) { G.blitz = 26; wackel(12); Ton.spiel('wumms'); Ton.spiel('sieg'); G.fx.push({ k: 'ring', x: 240, y: 120, c: '#5ae8ff', R: 210, t: 0, T: 26 }); } if (t === 262) sag(U.name, U.art);
    if (t > 60 && t < 220 && ['hit', 'jump'].some(k => frisch(k))) { D.t = 225; } if (t > 372) { D.ph = 'auftritt'; D.t = 0; A.x = 240; B.y = -240; Ton.musik(RIESENLIED()); } return;
  }
  if (D.ph === 'auftritt') { const t = D.t; A.x += (140 - A.x) * .06; A.bild = abs(140 - A.x) > 3 ? ['lauf', 0] : ['idle', 0]; if (t < 46) { B.y += (GY - B.y) * .02 + 7; if (B.y > GY) B.y = GY; } if (B.y >= GY && !D.land) { D.land = 1; wackel(16); Ton.spiel('wumms'); staub(B.x, GY, 30); sag(U.feind, U.feindArt); } if (B.y >= GY && !D.gelandet) { D.gelandet = 1; B.land = 0; B.druck = .16; } B.bild = B.y < GY ? ['stampf', 0] : B.land !== undefined ? ['land', 0] : t < 110 ? ['spei', 0] : ['idle', 0]; if (t > 140) { D.ph = 'kampf'; D.t = 0; vergessen(); $('wer').textContent = U.name; } return; }
  if (D.ph === 'sieg') { const t = D.t; if (t < 130 && t % 8 === 0) { stern(B.x + rnd(-60, 60), B.y - rnd(10, 150), '#ff3a5a', 30); funken(B.x + rnd(-50, 50), B.y - rnd(10, 140), '#ffb0c0', 14, 5); wackel(7); Ton.spiel('treffer'); } B.bild = t < 90 ? ['hurt', 0] : ['ko', 0]; if (t === 90) { wackel(16); Ton.spiel('wumms'); staub(B.x, GY, 30); } if (t === 140) { G.blitz = 26; D.weg = 1; Ton.spiel('sieg'); sag(U.sieg, U.siegArt); G.msgT = 400; } A.bild = t > 120 ? ['win', 0] : ['idle', 0]; if (t > 330) duellGewonnen(); return; }
  if (D.ph === 'aus') { A.bild = ['ko', 0]; B.bild = ['win', 0]; if (D.t > 110) duellVerloren(); return; }
  if (D.sturm) { if (D.r > 3) G.shots = []; return sturmTick(); }
  G.zeit++; if (G.serieT > 0 && --G.serieT === 0) { G.serie = 0; serieZeig(); }
  if (D.r === 3) farbenRaub(A, B); riesenHeld(A, B); if (D.r === 4 && D.ph === 'kampf' && !D.sturm) amtRegel(A, B); if (D.r === 5 && D.ph === 'kampf' && !D.sturm) vergissRegel(A, B); if (D.ph !== 'kampf' || D.sturm) return; const ruht = lupeRuht(); if (G.lupe > 0) { G.lupe--; G.lupeN = ruht ? G.lupeN + 1 : 0; } if (!ruht && !(D.leer > 0 && D.leer < 1e4 && D.t % 2)) grimmTick(B, A);
  // nicht ineinander laufen
  const n = abs(A.x - B.x); if (n < 104 && A.y > GY - 60 && B.y > GY - 60) { const s = sign(A.x - B.x) || -1, d = (104 - n) / 2; A.x += s * d; B.x -= s * d; } A.x = klemm(A.x, 60, W - 60); B.x = klemm(B.x, 60, W - 60);
  if (ruht) return; for (const s of G.shots) { s.t++; if (s.k === 'stempel') { stempelTick(s, A); if (D.ph !== 'kampf') return; continue; } if (s.k === 'riss') { s.x += s.vx; if (s.t % 3 === 0) { G.fx.push({ k: 'zacke', x: s.x, y: GY, t: 0, T: 26 }); wackel(2); } if (abs(s.x - A.x) < 34 && A.y > GY - 20) trifftA(s.dmg, s.x - s.vx * 9, false); if (s.x < -40 || s.x > W + 40) s.t = s.T; continue; } s.vy += .13; s.x += s.vx; s.y += s.vy; if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: -.5, c: '#c04a80', t: 0, T: 16, g: 0, s: 3 }); if (abs(s.x - A.x) < 40 && s.y > A.y - 170 && s.y < A.y) { s.t = s.T; trifftA(s.dmg, s.x, false); funken(s.x, s.y, '#ff7aa8', 12, 4); } if (s.y > GY - 4) { s.t = s.T; staub(s.x, GY, 8); funken(s.x, GY - 6, '#ff7aa8', 10, 4); wackel(3); } } G.shots = G.shots.filter(s => s.t < s.T);
}
function farbenRaub(A, B) { // letzter Kampf: bei halber Kraft löscht Umbragor die Farben, acht Ranger bringen sie zurück
  if (!D.raub && B.hp < B.max * .5) { D.raub = 1; Ton.spiel('schwer'); } else if (D.raub > 0 && D.raub < 1e4) { D.raub++; if (D.raub === 380 || D.raub < 380 && D.raub > 60 && A.hp < A.max * .25) { D.raub = 1e4; G.blitz = 24; A.hp = Math.min(A.max, A.hp + A.max * .4); G.energie = 300; sag('Acht Farben!', 'Rost, Giftgrün und Blutrot leihen euch ihr Licht'); G.msgT = 200; Ton.spiel('wandel'); Ton.spiel('sieg'); FARBEN.forEach((c, i) => G.fx.push({ k: 'ring', x: A.x, y: A.y - 100, c, R: 90 + i * 26, t: 0, T: 24 + i * 3 })); } }
  grau(D.raub > 0 && D.raub < 1e4 ? Math.min(1, D.raub / 40) : 0);
}
let GRAU = 0; const grau = v => { if (v === GRAU) return; GRAU = v; cv.style.filter = v ? `saturate(${(1 - v * .92).toFixed(2)})` : ''; };
const bogenR = (e, n, R, th, col) => { const b = { a: [186, 352, .32, -104], b: [170, 10, .3, -98], c: [130, -44, 1, -96] }[n]; G.fx.push({ k: 'spur', e, dx: 12, dy: b[3], R, a0: b[0], a1: b[1], sy: b[2], th, col, f: e.f, t: 0, T: 11 }); };
function trifftB(dmg, schwer, kraft) {
  const { A, B } = D, off = B.st === 'ruht' || B.st === 'weh'; B.hp -= dmg * (off ? 1.35 : 1) * (1 + .1 * hat('klingen')); B.weiss = 5; if (D.leer > 0 && D.leer < 1e4) B.hp = Math.max(B.hp, B.max * .2); const x = B.x - B.f * 0 - sign(B.x - A.x) * 30, y = B.y - rnd(70, 130); stern(x, y, '#ffe0a0', schwer ? 40 : 26); funken(x, y, '#5ae8ff', 14, 5); wackel(schwer ? 9 : 4); G.stopp = schwer ? 9 : 5; Ton.spiel(schwer ? 'wumms' : 'treffer'); G.serie++; G.serieT = 110; serieZeig(); if (!kraft) G.energie = Math.min(300, G.energie + 11);
  if (B.hp <= 0) { B.hp = 0; D.ph = 'sieg'; D.t = 0; D.sturm = 0; G.shots = []; G.stopp = 30; Ton.musik(null); loslassen(); return; }
  if (schwer && !(B.st === 'holt' && GB[B.n].schwer) && B.st !== 'haut' && B.y >= GY || kraft) { B.st = 'weh'; B.t = 0; B.vx = (sign(B.x - A.x) || 1) * 4; B.y = GY; B.vy = 0; }
}
function trifftA(dmg, x, schwer) {
  const { A } = D; if (A.st === 'dash' && A.t < 13 && !A.perf) { A.perf = 1; G.lupe = 90 + 42 * hat('lupe'); G.lupeN = 0; G.energie = Math.min(300, G.energie + 25); sag('Perfekt ausgewichen!'); Ton.spiel('lupe'); G.fx.push({ k: 'ring', x: A.x, y: A.y - 100, c: '#8ff0ff', R: 130, t: 0, T: 22 }); } dmg *= 1 - .1 * hat('panzer'); if (CODE.ewig || A.inv > 0 || A.st === 'ko' || D.sturm || A.st === 'strahl') return; const r = sign(A.x - x) || -1;
  if (A.st === 'block' && !schwer) { A.hp -= dmg * .12; A.vx = r * 2; A.weiss = 3; G.energie = Math.min(300, G.energie + 8); Ton.spiel('klirr'); stern(A.x - r * 40, A.y - 110, '#c8f4ff', 22); G.stopp = 3; }
  else { if (A.st === 'block') sag('Block durchbrochen!', 'Schweren Schlägen weichst du besser aus'); A.hp -= dmg; A.st = 'weh'; A.t = 0; A.vx = r * 5; A.inv = 46; A.weiss = 5; G.serie = 0; serieZeig(); G.stopp = 8; wackel(9); Ton.spiel('aua'); Ton.spiel('wumms'); stern(A.x, A.y - 100, '#ff8a8a', 34); }
  if (A.hp <= 0) { A.hp = 0; A.st = 'ko'; D.ph = 'aus'; D.t = 0; G.shots = []; wackel(14); loslassen(); Ton.musik(null); }
}
function riesenHeld(A, B) {
  const l = (halt.right ? 1 : 0) - (halt.left ? 1 : 0); A.t++; let b = ['idle', 0]; if (!['frei', 'block'].includes(A.st)) A.duck = A.salto = 0; if (A.st === 'weh') A.stampf = 0;
  if (A.y < GY || A.vy < 0) { A.vy += .42; A.y += A.vy; if (A.y >= GY) { A.y = GY; A.vy = 0; A.salto = 0; A.land = 0; A.druck = A.stampf ? .2 : .13; wackel(A.stampf ? 12 : 6); Ton.spiel(A.stampf ? 'wumms' : 'schwer'); staub(A.x, GY, A.stampf ? 26 : 12); if (A.stampf) { A.stampf = 0; A.st = 'landet'; A.t = 0; G.fx.push({ k: 'ring', x: A.x, y: GY - 4, c: U.c, R: 130, t: 0, T: 18, flach: 1 }); if (abs(B.x - A.x) < 142 && B.y > GY - 40) { trifftB(58, 1); if (D.ph !== 'kampf') return; } } } }
  if (A.st === 'weh') { A.vx *= .9; b = ['hurt', 0]; if (A.t > 22) A.st = 'frei'; }
  else if (A.st === 'landet') { A.vx *= .7; b = ['land', 0]; if (A.t > LANDUNG) A.st = 'frei'; }
  else if (A.st === 'dash') { A.vx = A.df * 6 * (1 - A.t / 36); A.inv = Math.max(A.inv, 2); b = ['dash', 0]; if (A.t % 5 === 0) G.fx.push({ k: 'geist', n: U.a, r: BILDER[U.a].dash[1], x: A.x, y: A.y, f: A.f, c: '#5ae8ff', t: 0, T: 12 }); if (A.t > 18) { A.st = 'frei'; A.cd = 16; } }
  else if (A.st === 'strahl') { A.vx = 0; b = ['b', A.t < 20 ? 0 : 1]; if (A.t === 20) { wackel(8); Ton.spiel('kraft'); G.fx.push({ k: 'strahl', x: A.x + A.f * 118, y: A.y - 96, f: A.f, c: '#ff7ae0', t: 0, T: 26 }); if ((B.x - A.x) * A.f > 0) trifftB(150, 1, 1); if (D.ph !== 'kampf') return; } if (A.t > 50) A.st = 'frei'; }
  else if (A.st === 'schlag') {
    const S = RB[A.n], [p, q, z] = S.z; if (A.t === p) { Ton.spiel(A.n === 'c' ? 'schwer' : 'schwung'); bogenR(A, A.n, S.weit - 4, A.n === 'c' ? 26 : 34, { a: '#ffb03a', b: '#ff7ae0', c: '#ffb03a' }[A.n]); A.vx = A.f * (A.n === 'c' ? 5 : 3.4); if (A.n === 'c') wackel(4); }
    if (A.t >= p && A.t < p + q && !A.traf && (B.x - A.x) * A.f > -20 && (B.x - A.x) * A.f < S.weit + 36 && abs(A.y - B.y) < 130) { A.traf = 1; trifftB(S.dmg, A.n === 'c'); if (D.ph !== 'kampf') return; }
    A.vx *= .84; b = [A.n, A.t < p ? 0 : 1]; if (frisch('hit')) A.folge = 1; if (A.t > p + q + 3 && A.folge && NAECHST[A.n]) return riesenSchlag(A, NAECHST[A.n]); if (A.t > p + q + z) A.st = 'frei';
  } else {
    A.st = halt.down && A.y >= GY ? 'block' : 'frei'; const v = A.st === 'block' ? 0 : l * 2; A.vx += (v - A.vx) * .2; A.f = sign(B.x - A.x) || A.f; if (A.st === 'block') b = ['block', 0]; else if (A.duck) b = ['ab', 0]; else if (A.y < GY) b = sprungPose(A); else if (abs(A.vx) > .5) b = ['lauf', 1]; else if (A.land !== undefined) b = ['land', 0];
    if (A.duck) { A.vx *= .8; if (--A.duck === 0) { A.st = 'frei'; abheben(A, -8.6, U.c); b = sprungPose(A); } } else if (frisch('jump')) { if (A.y >= GY) A.duck = ENTE; else if (!A.zwei && !A.stampf) doppelSprung(A, -7.2, U.c, 'salto', 150); }
    saltoSpur(A, U.a, U.c); if (A.y < GY && frisch('hit')) { if (!A.stampf) { A.stampf = 1; A.salto = 0; A.vy = Math.max(A.vy, 4.5); Ton.spiel('schwer'); } } else if (!A.duck && frisch('hit')) return riesenSchlag(A, 'a'); if (frisch('spec')) { if (G.energie >= 50 && A.y >= GY) { G.energie -= 50; A.st = 'strahl'; A.t = 0; Ton.spiel('warn'); G.fx.push({ k: 'ruf', txt: U.strahl, t: 0, T: 46, c: '#ff7ae0' }); } else { G.leer = 24; Ton.spiel('klirr'); } }
    if (frisch('ruf')) { if (G.energie >= 300 && A.y >= GY) { G.energie = 0; D.sturm = 1; sag(U.sturm); Ton.spiel('wandel'); return; } G.leer = 24; Ton.spiel('klirr'); }
  }
  if (A.cd > 0) A.cd--; else if (['frei', 'block'].includes(A.st) && !A.stampf && !A.duck && frisch('dash')) { A.st = 'dash'; A.salto = 0; A.t = 0; A.perf = 0; A.df = l || -A.f; Ton.spiel('husch'); staub(A.x, GY, 8); }
  A.x += A.vx; A.bild = b;
}
function riesenSchlag(A, n) { A.st = 'schlag'; A.n = n; A.t = 0; A.folge = 0; A.traf = 0; A.bild = [n, 0]; }
function sturmTick() { // drei volle Balken: alle fünf Farben auf einmal
  const { A, B } = D, t = D.sturm++; A.f = sign(B.x - A.x) || 1; A.bild = t < 50 ? ['win', 0] : ['spei', 0]; A.inv = 30; if (t > 50 && t < 108) { wackel(8); if (t % 6 === 0) { funken(B.x + rnd(-40, 40), B.y - rnd(40, 150), wahl(BUNT()), 10, 5); Ton.spiel('treffer'); } B.weiss = 2; B.bild = ['hurt', 0]; } if (t === 50) Ton.spiel('kraft'); if (t > 112) { D.sturm = 0; A.st = 'frei'; trifftB(520, 1, 1); }
}
function grimmTick(B, A) {
  const d = A.x - B.x, ad = abs(d), wut = B.hp < B.max * .5, s = wut ? 1.22 : 1; B.t++; let b = ['idle', 0]; if (wut && !B.rief) { B.rief = 1; sag(U.wut); Ton.spiel('schwer'); wackel(8); }
  if (B.st === 'weh') { B.x += B.vx; B.vx *= .88; b = ['hurt', 0]; if (B.t > 26) { B.st = 'geht'; B.t = 0; B.warte = rnd(10, 40); } }
  else if (B.st === 'geht') { B.f = sign(d) || B.f; const z = ad > 150 ? B.f : ad < 120 ? -B.f * .6 : 0; B.x += z * 1.5 * s; if (z) b = ['lauf', 0]; if (--B.warte <= 0) { const x = Math.random(); B.n = D.r > 3 && Math.random() < .24 ? 'hagel' : D.r > 2 && ad > 130 && Math.random() < .3 ? 'dunkel' : D.r > 1 && ad > 150 && Math.random() < .45 ? 'riss' : ad > 230 ? (x < .55 ? 'spei' : 'sprung') : ad > 185 ? (x < .4 ? 'spei' : x < .7 ? 'sprung' : 'b') : x < .34 ? 'a' : x < .62 ? 'b' : x < .84 ? 'c' : 'spei'; B.st = 'holt'; B.t = 0; Ton.spiel('warn'); } }
  else if (B.st === 'holt') { const S = GB[B.n]; b = B.n === 'riss' ? ['c', 0] : B.n === 'spei' ? ['idle', 0] : B.n === 'dunkel' ? ['spei', 0] : B.n === 'hagel' ? ['win', 0] : B.n === 'sprung' ? ['block', 0] : [B.n, 0]; if (B.t < 12) B.f = sign(d) || B.f; if (B.t > S.z[0] / s) { B.st = 'haut'; B.t = 0; B.traf = 0; Ton.spiel(S.schwer ? 'schwer' : 'schwung'); if (B.n === 'sprung') { B.vy = -9.6; B.zx = A.x; B.salto = 1; B.druck = -.13; G.fx.push({ k: 'band', e: B, c: '#ff3a5a', h: 150, n: 'salto', t: 0, T: SALTO }); } else if (!['spei', 'riss', 'dunkel', 'hagel'].includes(B.n)) bogenR(B, B.n, S.weit - 6, B.n === 'c' ? 26 : 32, '#ff3a5a'); } }
  else if (B.st === 'haut') { const S = GB[B.n];
    if (B.n === 'sprung') { b = B.vy > 2.5 ? ['stampf', 0] : sprungPose(B); saltoSpur(B, U.b, '#ff3a5a'); B.vy += .42; B.y += B.vy; B.x += klemm((B.zx - B.x) * .06, -5, 5); if (B.y >= GY) { B.y = GY; B.vy = 0; B.salto = 0; B.land = 0; B.druck = .18; wackel(14); Ton.spiel('wumms'); staub(B.x, GY, 26); if (ad < S.weit && A.y > GY - 24) trifftA(S.dmg, B.x, true); B.st = 'ruht'; B.t = 0; } }
    else if (B.n === 'riss') { b = ['c', 1]; if (B.t === 2) { wackel(10); Ton.spiel('wumms'); staub(B.x + B.f * 80, GY, 16); G.shots.push({ k: 'riss', x: B.x + B.f * 80, y: GY, vx: B.f * 4.6 * s, vy: 0, t: 0, T: 160, dmg: S.dmg }); } if (B.t > S.z[1]) { B.st = 'ruht'; B.t = 0; } }
    else if (B.n === 'hagel') { b = ['win', 0]; if (B.t % 24 === 1 && B.t < 80) { const i = Math.floor(B.t / 24); stempelAuf(i === 1 ? A.x + 90 : i === 2 ? A.x - 90 : A.x, 44, S.dmg); } if (B.t > S.z[1]) { B.st = 'ruht'; B.t = 0; } } // Stempelregen
    else if (B.n === 'dunkel') { b = ['spei', 0]; if (B.t === 1) { Ton.spiel('kraft'); wackel(8); } if (!B.traf && d * B.f > 0 && A.y > GY - 44) { const v = A.hp; trifftA(S.dmg, B.x, false); if (A.hp < v) B.traf = 1; } if (B.t > S.z[1]) { B.st = 'ruht'; B.t = 0; } } // flacher Strahl: springen, blocken oder ausweichen
    else if (B.n === 'spei') { b = ['spei', 0]; if (B.t % 13 === 3) { const i = Math.floor(B.t / 13); G.shots.push({ k: 'brocken', x: B.x + B.f * 40, y: B.y - 128, vx: d / 62 + (i - 1) * .9, vy: -3.4, t: 0, T: 200, dmg: S.dmg }); Ton.spiel('schuss'); } if (B.t > S.z[1]) { B.st = 'ruht'; B.t = 0; } }
    else { b = [B.n, 1]; if (B.t < 5) B.x += B.f * 4; if (!B.traf && d * B.f > -20 && d * B.f < S.weit + 30 && A.y > GY - 70) { B.traf = 1; trifftA(S.dmg, B.x, S.schwer); } if (B.n === 'c' && B.t === 2) { wackel(10); Ton.spiel('wumms'); staub(B.x + B.f * 110, GY, 16); } if (B.t > S.z[1]) { B.st = 'ruht'; B.t = 0; } } }
  else { const S = GB[B.n]; b = B.n === 'sprung' && B.land !== undefined ? ['land', 0] : ['sprung', 'spei', 'dunkel', 'hagel'].includes(B.n) ? ['idle', 0] : [B.n === 'riss' ? 'c' : B.n, 1]; if (B.t > S.z[2] / s) { B.st = 'geht'; B.t = 0; B.warte = rnd(18, 60) / s; } }
  B.bild = b;
}
function duellMale() {
  if (!D) return; const { A, B } = D, F = V.ton, I = V.bild; let wx = 0, wy = 0; if (G.wackel) { wx = Math.round(rnd(-1, 1) * G.wackel); wy = Math.round(rnd(-1, 1) * G.wackel * .6); } const cx = ((A.x + B.x) / 2 - 240) * .2, ho = R(D.hoch || 0); wy -= ho;
  zb(C, IMG[I.himmel], 0, 0); kachel(I.fern, cx * .3 + 200, 52 + ho * .22, 960); C.fillStyle = F.h1; C.fillRect(0, 0, W, H);
  // winzige Stadt zu Füßen der Riesen
  for (const [sk, y, v, h] of [[.36, GY - 58, .5, U.h[0]], [.5, GY - 82, .8, U.h[1]]]) { const b = Math.round(960 * sk), hh = Math.round(U.stadtH * sk); for (let x = -(((cx * v + 300) % b) + b) % b; x < W; x += b) zb(C, IMG[U.stadt], R(x), y + R(ho * sk), b, hh); C.fillStyle = h; C.fillRect(0, y + R(ho * sk), W, hh); }
  C.fillStyle = F.h2; C.fillRect(0, 0, W, H); C.save(); C.translate(-wx, -wy); zb(C, IMG[I.boden], 0, GY - 9); C.fillStyle = F.sockel; C.fillRect(-20, GY + 42, W + 40, 40);
  const fig = (n, e, a = 1) => { const r = riesenPose(n, e), hw = 62 * klemm(1 - (GY - e.y) / 300, .3, 1); C.fillStyle = '#0a020680'; for (let j = -4; j <= 4; j++) { const q = Math.round(hw * Math.sqrt(1 - j * j / 18)); C.fillRect(Math.round(e.x) - q, GY + j + 2, 2 * q, 1); } gestaucht(e, e.y + 5, () => { bild(n, r, e.x, e.y + 5, e.f, a); if (e.weiss > 0) bild(n, r, e.x, e.y + 5, e.f, .75, '#ffffff'); }); };
  if (D.ph === 'bau') bauBild(); else {
    if (D.sturm > 0) { C.fillStyle = '#04081aa0'; C.fillRect(-20, -20, W + 40, H + 40); }
    G.fx.filter(f => f.k === 'geist').forEach(effekt);
    if (!D.weg) { fig(U.b, B); if (B.st === 'holt' && D.ph === 'kampf' && Math.floor(B.t / 4) % 2) bild(U.b, riesenPose(U.b, B), B.x, B.y + 5, B.f, .5, GB[B.n].schwer ? '#ffb030' : '#ff2a4a'); if (B.st === 'haut' && B.n === 'sprung') warnung(B.zx - 60, GY - 16, 120, 18); }
    if (!(A.inv > 0 && A.inv % 6 < 2 && !D.sturm && !A.salto && A.st !== 'dash')) fig(U.a, A);
    if (D.sturm > 0) { const t = D.sturm, f = A.f, x0 = A.x + f * 34, y0 = A.y - 124; if (t > 50 && t < 110) BUNT().forEach((k, i, Q) => { const w = 9 * sin(klemm((t - 50) / 60, 0, 1) * PI) + 2, y = y0 + (i - (Q.length - 1) / 2) * 15 + sin(t * .4 + i) * 5; for (let q = 0; q < 480; q += 6) { const e = Math.min(1, .12 + q / 70), yy = y0 + (y - y0) * e, u = w * e * .8; C.fillStyle = k; C.fillRect(Math.round(x0 + f * q) - 3, Math.round(yy - u), 7, Math.round(2 * u)); C.fillStyle = '#ffffff'; C.fillRect(Math.round(x0 + f * q) - 3, Math.round(yy - u / 3), 7, Math.max(1, Math.round(u * .7))); } }); else if (t <= 50) BUNT().forEach((k, i, Q) => { const a = i * 2 * PI / Q.length + t * .12, R = 120 * (1 - t / 56); C.fillStyle = k; C.fillRect(Math.round(A.x + cos(a) * R - 5), Math.round(y0 + sin(a) * R - 5), 10, 10); }); }
    if (B.n === 'dunkel' && D.ph === 'kampf' && (B.st === 'holt' || B.st === 'haut')) { const x = B.x + B.f * 24, y = GY - 28, an = B.st === 'haut', w = an ? 16 * Math.min(1, B.t / 4, (28 - B.t) / 6) : 1; if (an || B.t % 6 < 3) for (const [k, c] of an ? D.r === 5 ? [[1, '#6a6a98'], [.84, '#dcdff2'], [.45, '#ffffff']] : D.r === 4 ? [[1, '#1c2050'], [.8, '#3a4ad0'], [.4, '#8a9aff']] : LILA : [[1, '#b06aff']]) { C.fillStyle = c; C.fillRect(B.f > 0 ? x : x - 500, y - w * k, 500, 2 * w * k); } if (!an) { C.fillStyle = '#e8d0ff'; const q = B.t / 5; C.fillRect(x - q, y - q, 2 * q, 2 * q); } }
    for (const f of G.fx) if (f.k === 'zacke') { const h = 46 * Math.min(1, f.t / 4, (f.T - f.t) / 8), x = Math.round(f.x); for (const [dx, m] of [[-9, .6], [0, 1], [9, .7]]) for (let y = 0; y < h * m; y += 2) { const w = Math.round(6 * (1 - y / (h * m)) + 1); C.fillStyle = '#2c2436'; C.fillRect(x + dx - w, GY + 3 - y, 2 * w, 2); C.fillStyle = '#ff6a3a'; C.fillRect(x + dx - 1, GY + 3 - y, 1, 2); } }
    for (const s of G.shots) { if (s.k === 'riss') continue; if (s.k === 'stempel') { (D.r === 5 ? radierBild : stempelBild)(s); continue; } const x = Math.round(s.x), y = Math.round(s.y); if (D.r === 5) { for (const [z, c] of [[12, '#5a5a88'], [10, '#dcdff2'], [5, '#ffffff']]) { C.fillStyle = c; C.fillRect(x - z, y - z * .7, 2 * z, 1.4 * z); C.fillRect(x - z * .7, y - z, 1.4 * z, 2 * z); } continue; } if (D.r === 4) { C.save(); C.translate(x, y); C.rotate(s.t * .2); C.fillStyle = '#1c131f'; C.fillRect(-13, -9, 26, 18); C.fillStyle = '#7e5a58'; C.fillRect(-11, -7, 22, 14); C.fillStyle = '#efe4c8'; C.fillRect(-9, -10, 18, 6); C.fillStyle = '#d8a44c'; C.fillRect(-4, 1, 8, 3); C.restore(); continue; } C.fillStyle = '#43306a'; C.fillRect(x - 10, y - 8, 20, 16); C.fillRect(x - 8, y - 10, 16, 20); C.fillStyle = '#ff3a5a'; C.fillRect(x - 5, y - 5, 10, 10); C.fillStyle = '#ffd0d8'; C.fillRect(x - 3, y - 4, 4, 4); }
  }
  for (const f of G.fx) if (!['geist', 'ruf'].includes(f.k) && !flugEffekt(f)) effekt(f); C.restore();
  if (D.r === 4) regelBild(); if (D.r === 5) nebelBild();
  if (G.lupe > 0) { C.globalAlpha = .2 * Math.min(1, G.lupe / 20); C.fillStyle = '#4a8aff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; }
  if (G.blitz > 0) { C.globalAlpha = RUHIG ? .2 : G.blitz / 26; C.fillStyle = '#ffffff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; }
  const f = G.fx.find(f => f.k === 'ruf'); if (f) { $('serie').textContent = f.txt; $('serie').style.color = f.c; G.ruf = 1; } else if (G.ruf) { G.ruf = 0; $('serie').style.color = ''; serieZeig(); }
  if (D.ph === 'kampf') { balken(47, 18, 150, 8, A.hp / A.max, '#ff4a5e', '#ffb0b0'); kraftBalken(47, 31, 36); balken(300, 20, 170, 8, B.hp / B.max, '#ff3a7a', '#ffb0cc'); $('gegner').textContent = U.feind; const r = BILDER[U.a].idle[0]; C.fillStyle = U.c; C.fillRect(7, 7, 34, 34); C.fillStyle = '#10204a'; C.fillRect(8, 8, 32, 32); zb(C, IMG[U.a], r[0] + r[4] - 8, r[1] + (U.kopf || 18), 32, 32, 8, 8, 32, 32);
    const t = D.regel && (D.regel.k || D.regel.strich > 0) ? '' : D.t < 420 ? touch ? 'Schlag für die Schlagfolge, in der Luft stampft der Riese. ▼ halten blockt, Kraft für den Strahl' : TRUPP[1] ? 'F und K schlagen, S oder ↓ halten blockt, G und L Strahl. Orange Schläge brechen den Block.' : 'X schlägt, zweimal Leertaste macht einen Salto, X in der Luft stampft. ↓ blockt, C Strahl. Orange Schläge brechen den Block.' : D.t < 780 ? touch ? 'Leuchtet er orange, bricht er den Block: ausweichen oder springen' : 'Zweimal schnell ← oder → tippen weicht aus' : D.r === 5 && D.t < 1200 ? 'Das Bild verblasst. Fang die Fotos, sie holen es zurück und heilen.' : ''; if ($('tip').textContent !== t) $('tip').textContent = t; } else if (D.ph !== 'sieg') $('tip').textContent = ''; else { $('gegner').textContent = $('tip').textContent = ''; }
}
function bauBild() {
  const t = D.t, X = 240; U.bau.forEach(([n, dx, dy], i) => {
    let y0_ = 0;    if (D.r <= MECHREG) { n = 'm_' + n; dy += 62; } const S = BILDER[n].frei || (t < 150 ? BILDER[n].idle : [BILDER[n].win[2]]), r = zyk(S, t, 34), an = i * 22, k = klemm((t - 20 - an) / 60, 0, 1), e = 1 - (1 - k) ** 3, a = i * 2 * PI / 5 + t * .012, kx = X + cos(a) * 150, ky = 116 + sin(a) * 62, z = klemm((t - 180) / 44, 0, 1), f = cos(a + PI / 2) >= 0 ? 1 : -1;
    const x0 = i % 2 ? W + 160 : -160, x = (x0 + (kx - x0) * e) * (1 - z * z) + (X + dx) * z * z, y = ky * (1 - z * z) + (GY + dy) * z * z; if (t < 228 && k > 0) { const s = (1 - z * .55) * (D.r <= MECHREG ? .8 : 1); if (D.r <= MECHREG && z < 1) y0_ = 50; C.save(); C.translate(Math.round(x), Math.round(y + y0_ * (1 - z))); C.scale(f * s, s); zb(C, z > .15 ? farbe(n, r, z > .6 ? '#ffffff' : HELD[TEAM[i]].g) : IMG[n], z > .15 ? 0 : r[0], z > .15 ? 0 : r[1], r[2], r[3], -r[4], -r[5], r[2], r[3]); C.restore(); }
  });
  if (t > 180 && t < 228) { C.globalAlpha = .5; for (let i = 0; i < 5; i++) { C.fillStyle = HELD[TEAM[i]].g; C.fillRect(X - 30 + i * 13, 0, 5, GY); } C.globalAlpha = 1; }
  if (t >= 226) { const p = klemm((t - 236) / 60, 0, 1), r = BILDER[U.a].win[2]; C.fillStyle = '#0a020680'; C.fillRect(X - 60, GY + 2, 120, 5); bild(U.a, r, X, GY + 5, 1); if (p < 1) { C.save(); C.beginPath(); C.rect(0, 0, W, GY + 10 - 240 * p); C.clip(); bild(U.a, r, X, GY + 5, 1, 1, '#eaffff'); C.restore(); C.fillStyle = '#5ae8ff'; C.fillRect(X - 90, Math.round(GY + 8 - 240 * p), 180, 3); } }
}
function duellGewonnen() {
  grau(0);  G.an = false; const s = Math.round(G.zeit / 60), z = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'), alt = +Ton.lies('lg-duell' + D.r, 0), best = alt ? Math.min(alt, s) : s; Ton.merke('lg-duell' + D.r, best); Ton.musik(D.r > 2 ? 'ende' : 'titel'); $('msg').textContent = '';
  szene('sieg' + D.r, () => { G.duell = D; ebene(D.r * 5); tafel(el('h2', { textContent: U.ende }), el('p', { textContent: `${U.text} Zeit ${z(s)}, Bestzeit ${z(best)}.` }), el('p', { textContent: U.aus }), el('div', { className: 'row' }, ...(LEVEL[D.r * 5 + 1] ? [knopf('Weiter zu Level ' + (D.r * 5 + 1), () => { const n = D.r * 5 + 1; G.duell = null; ebene(G.wahl = n); start(G.held || 'kaya', 0); })] : []), knopf(RAUS(), titel, 1), knopf('Noch ein Duell', () => duellStart(true, D.r), 1))); });
}
function duellVerloren() { grau(0); G.an = false; tafel(el('h2', { textContent: U.nie }), el('p', { textContent: 'Halte ↓, um normale Schläge zu blocken. Weiche aus, wenn der Gegner orange leuchtet.' }), el('div', { className: 'row' }, knopf('Noch einmal', () => duellStart(true, D.r)), knopf(RAUS(), titel, 1))); }
window.LG.duellStart = duellStart; Object.defineProperty(window.LG, 'D', { get: () => D });
