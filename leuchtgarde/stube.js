/* Light Force – Level 18, die Schreibstube: Wörter, die wahr werden, der Erzähler, die Tinte, der Sachbearbeiter, Tintaron und die Szenen */
'use strict';
const BLAU = '#3a4ad0', SCHRIFT = (z, k = 700) => `${k} ${z}px "Pixelify Sans", monospace`;
/* ---------- Gegner ---------- */
Object.assign(ART, {
  feder: { name: 'Schreibfeder', hp: 48, v: 2.1, dmg: 11, h: 50, tier: 4, flug: 1 },
  klecks: { name: 'Tintenklecks', hp: 70, v: 1.4, dmg: 11, h: 36, tier: 4 },
  tipper: { name: 'Tippmaschine', hp: 104, v: 1, dmg: 10, h: 52, tier: 4, zaeh: 1 },
  sach: { name: 'DER SACHBEARBEITER', art: 'Er kennt euren Text', ranger: 1, hp: 1180, v: 2.2, nah: 94, weit: 126, wind: 20, hit: 8, rec: 32, dmg: 14, halt: 180, g: '#5a8aff', R: 112, dick: 14, wut: 'Dieser Satz endet hier.', zug: [['abc', 0, 150, 3], ['ab', 0, 150, 1], ['zeile', 60, 480, 3], ['schrift', 110, 480, 3], ['stich', 120, 380, 2], ['sprung', 110, 360, 1]] }
});
Object.assign(ZUGBILD, { zeile: 'c', schrift: 'b' });
Object.assign(SPRECHER, { sach: { name: 'DER SACHBEARBEITER', c: '#e8d8a8' } }); KOPF.sach = [5, -98];
Object.assign(EIGEN, {
  sach: rangerTick,
  feder(e, A, d, ad, L, R) { // richtet sich auf, stürzt mit der Spitze voran und bleibt kurz stecken
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    if (e.st === 'geht') { e.f = sign(d) || 1; const zx = klemm(P.x - e.f * 100 + sin(e.anim * .03 + e.ph) * 60, L + 30, R - 30); e.x += klemm((zx - e.x) * .04, -A.v, A.v); e.y += klemm((92 + sin(e.anim * .09 + e.ph) * 10 - e.y) * .07, -2.4, 2.4); if (e.da && --e.warte <= 0 && ad < 190 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.f = sign(d) || 1; e.y -= .5; if (e.t > 30) { e.st = 'haut'; e.t = 0; e.vx = klemm(d / 20, -7, 7); e.steckt = 0; Ton.spiel('husch'); } }
    else if (e.st === 'haut') { if (!e.steckt) { e.x += e.vx; e.y += 6.2; if (!e.biss && ad < 26 && P.y > e.y - 12 && P.y - 88 < e.y + 30 && aua(A.dmg, e.x)) e.biss = 1; if (e.y > GY - 44) { e.y = GY - 44; e.steckt = 1; e.t = 0; Ton.spiel('klirr'); wackel(2); if (grund(e.x)) BOESE({ k: 'lache', x: e.x + e.f * 12, y: GY, T: 110, dmg: 7, c: BLAU }); } } else if (e.t > 46) { e.st = 'geht'; e.t = 0; e.biss = 0; e.warte = rnd(60, 110); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  klecks(e, A, d, ad, L, R) { // hüpft heran und hinterlässt bei jeder Landung eine Pfütze
    if (umgehauen(e)) return amBoden(e, 22); falle(e);
    if (e.st === 'geht') { e.vx = 0; if (e.boden && e.t > 26) { e.f = sign(d) || 1; const v = e.f * A.v * 1.7; e.t = 0; if (!e.los || grund(e.x + v * 26)) e.hx = v; else e.hx = 0; e.vy = -4.6; e.boden = false; } if (!e.boden) { e.x += e.hx || 0; e.vx = e.hx || 0; } if (e.da && e.boden && --e.warte <= -30 && ad < 170 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.f = sign(d) || 1; if (e.t > 32) { e.st = 'haut'; e.t = 0; e.vy = -8.2; e.boden = false; e.vx = klemm(d / 38, -5, 5); if (e.los && !grund(e.x + e.vx * 39)) e.vx = 0; Ton.spiel('sprung'); } }
    else if (e.st === 'haut') { e.x += e.vx; if (!e.biss && ad < 30 && P.y > e.y - 36 && P.y - 88 < e.y && aua(A.dmg, e.x)) e.biss = 1; if (e.boden && e.t > 3) { e.st = 'ruht'; e.t = 0; e.vx = 0; e.biss = 0; Ton.spiel('klirrtopf'); if (e.y > GY - 3 && grund(e.x)) { BOESE({ k: 'lache', x: e.x, y: GY, T: 150, dmg: 8, c: BLAU }); funken(e.x, GY - 6, BLAU, 12, 4); } } }
    else if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(20, 60); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 26, R - 26);
  },
  tipper(e, A, d, ad, L, R) { // hält Abstand und tippt ein Wort in Richtung der Figur
    if (umgehauen(e)) return amBoden(e, 20); falle(e);
    if (e.st === 'geht') { zufuss(e, d, L, ad > 230 ? sign(d) : ad < 120 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 330 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; e.wort = wahl(['NEIN', 'HALT', 'AKTE', 'SPÄT', 'FALSCH']); Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.f = sign(d) || 1; if (e.t > 30) { e.st = 'haut'; e.t = 0; } }
    else if (e.st === 'haut') { const i = (e.t - 1) / 8; if (Number.isInteger(i) && i < e.wort.length) { BOESE({ k: 'letter', kaputt: 1, w: e.wort[e.f > 0 ? e.wort.length - 1 - i : i], x: e.x + e.f * 24, y: e.y - 46, vx: e.f * 3.3, vy: 0, T: 150, dmg: A.dmg }); Ton.spiel('klirr'); } if (e.t > e.wort.length * 8 + 12) { e.st = 'ruht'; e.t = 0; } }
    else if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(60, 110); }
    if (e.da && !e.los) e.x = klemm(e.x, L + 28, R - 28);
  }
});
{ const alt = tier4Bild; tier4Bild = e => { const k = e.k; if (k !== 'feder' && k !== 'klecks' && k !== 'tipper') return alt(e); const F = T4[k + 'A'];
  if (e.st === 'holt') return F[Math.min(2, e.t >> 3)]; if (e.st === 'haut') return k === 'tipper' ? F[e.t % 8 < 4 ? 5 : 2] : F[k === 'klecks' && e.vy > 2 ? 4 : 5]; if (e.st === 'ruht') return F[e.t < 24 ? 1 : 0]; if (k === 'klecks' && !e.boden) return F[4]; return k === 'tipper' && abs(e.vx) < .2 ? F[0] : zyk(T4[k], e.anim, k === 'feder' ? 40 : 30); }; }
{ const alt = dunkelZug; dunkelZug = (e, A, d, wut, L, R) => {
  if (e.n === 'zeile') { const n = wut ? 7 : 5; for (let i = 0; i < n; i++) BOESE({ k: 'zacke18', x: e.x + e.f * (62 + i * 52), y: GY, warte: 30 + i * 9, T: 34, dmg: 13 }); Ton.spiel('blatt'); return true; }
  if (e.n === 'schrift') { const w = wut ? 'ENDE.' : 'AUS'; for (let i = 0; i < w.length; i++) { const a = Math.atan2(P.y - 46 - (e.y - 64), P.x - e.x) + (i - (w.length - 1) / 2) * .2; BOESE({ k: 'letter', kaputt: 1, w: w[e.f > 0 ? i : w.length - 1 - i], x: e.x + e.f * 34, y: e.y - 64, vx: cos(a) * 5, vy: sin(a) * 5, T: 120, dmg: 11 }); } Ton.spiel('blatt'); Ton.spiel('schwung'); return true; }
  return alt(e, A, d, wut, L, R); }; }

/* ---------- Geschosse ---------- */
const letter = (w, x, y, z, c = '#efe4c8', rand = '#12142c', dreh = 0) => { C.save(); C.translate(x, y); if (dreh) C.rotate(dreh); C.font = SCHRIFT(z); C.textAlign = 'center'; C.textBaseline = 'middle'; C.fillStyle = rand; for (const [a, b] of [[-2, 0], [2, 0], [0, -2], [0, 2], [2, 3], [-2, 3], [0, 4]]) C.fillText(w, a, b); C.fillStyle = c; C.fillText(w, 0, 0); C.restore(); };
function fangarmBild(x0, y0, x1, y1, r, c, c2, ph = 0) { // ein Arm aus Kreisen, der sich zur Spitze hin verjüngt
  const n = Math.max(6, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 7)), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1; for (const [a, f] of [[2, '#0e1022'], [0, c]]) for (let i = 0; i <= n; i++) { const k = i / n, q = sin(k * 5 + ph) * 9 * k, z = r * (1 - k * .74) + a; C.fillStyle = f; C.beginPath(); C.arc(x0 + dx * k - dy / l * q, y0 + dy * k + dx / l * q, z, 0, 7); C.fill(); }
  for (let i = 1; i < n; i += 2) { const k = i / n, q = sin(k * 5 + ph) * 9 * k, z = r * (1 - k * .74); C.fillStyle = c2; C.beginPath(); C.arc(x0 + dx * k - dy / l * (q + z * .5), y0 + dy * k + dx / l * (q + z * .5), z * .34, 0, 7); C.fill(); }
}
Object.assign(FLUG2, {
  letter(s) { s.x += s.vx; s.y += s.vy; if (nah(s, 13, s.y - 11, s.y + 11) && aua(s.dmg, s.x) || s.y > GY - 3 && s.vy > 0 && grund(s.x)) { s.t = s.T; funken(s.x, s.y, '#efe4c8', 5, 3); } return true; },
  zacke18(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) { Ton.spiel('klirr'); wackel(2); funken(s.x, GY - 10, BLAU, 6, 4); } if (s.t < 14 && abs(P.x - s.x) < 24 && P.y > GY - 62) aua(s.dmg, s.x); return true; },
  federfall(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t < 8) { s.y = -30 + (GY + 30) * (s.t / 7) ** 2; if (abs(P.x - s.x) < 26 && P.y > s.y - 90 && P.y - 80 < s.y) aua(s.dmg, s.x + (P.x > s.x ? -4 : 4), 4); if (s.t === 7) { wackel(5); Ton.spiel('wumms'); staub(s.x, GY, 6); } } else s.y = GY; return true; },
  sturzletter(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } s.vy += .5; s.y += s.vy; if (nah(s, 24, s.y - 22, s.y + 18) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 16) { s.t = s.T; wackel(4); Ton.spiel('schwer'); staub(s.x, GY, 7); funken(s.x, GY - 14, '#efe4c8', 9, 4); } return true; },
  arm18(s) { // Fangarm quer durch den Raum: warnen, ausfahren, einziehen
    if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) { Ton.spiel('schwer'); Ton.spiel('husch'); } s.l = 430 * (s.t < 16 ? s.t / 16 : s.t < 30 ? 1 : Math.max(0, 1 - (s.t - 30) / 14)); const a = (P.x - s.x) * s.f; if (s.t < 34 && a > 0 && a < s.l && P.y > s.y - 12 && P.y - 82 < s.y + 12) aua(s.dmg, P.x - s.f * 20, 4); return true; },
  tintenball(s) { s.vy += .16; s.x += s.vx; s.y += s.vy; if (nah(s, 13, s.y - 10, s.y + 10) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 6 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 6, BLAU, 9, 4); Ton.spiel('klirrtopf'); BOESE({ k: 'lache', x: s.x, y: GY, T: 170, dmg: 8, c: BLAU }); } return true; }
});
Object.assign(MAL2, {
  letter(s) { letter(s.w, s.x, s.y, 21, '#efe4c8', '#12142c', sin(s.t * .2) * .25); },
  zacke18(s) { if (s.warte > 0) { C.fillStyle = BLAU; C.globalAlpha = .9; C.fillRect(s.x - 26, GY - 2, 52 * Math.min(1, (40 - Math.min(40, s.warte)) / 20), 3); C.globalAlpha = 1; if (s.warte < 24) warnung(s.x - 20, GY - 8, 40, 9); return; } const h = 62 * Math.min(1, s.t / 4, (s.T - s.t) / 12); for (const [dx, m] of [[-13, .55], [12, .65], [0, 1]]) for (const [w, c] of [[9, '#12142c'], [6, BLAU], [2, '#aab8ff']]) { C.fillStyle = c; C.beginPath(); C.moveTo(s.x + dx - w, GY + 3); C.lineTo(s.x + dx + 3, GY + 3 - h * m - (w > 8 ? 4 : 0)); C.lineTo(s.x + dx + w, GY + 3); C.fill(); } },
  federfall(s) { if (s.warte > 0) { if (s.warte < 40) warnung(s.x - 24, 40, 48, GY - 40); return; } C.globalAlpha = Math.min(1, (s.T - s.t) / 10); C.save(); C.translate(s.x, s.y + 6); C.fillStyle = '#12142c'; C.beginPath(); C.moveTo(-8, -40); C.lineTo(0, 0); C.lineTo(8, -40); C.fill(); C.fillStyle = '#cfe0ea'; C.beginPath(); C.moveTo(-5, -38); C.lineTo(0, -4); C.lineTo(5, -38); C.fill(); C.fillStyle = '#12142c'; C.fillRect(-.5, -34, 1, 24); C.fillStyle = '#d8a448'; C.fillRect(-5, -56, 10, 18); C.fillRect(-2, -80, 4, 26); C.fillStyle = '#12142c'; C.beginPath(); C.ellipse(2, -122, 17, 48, .1, 0, 7); C.fill(); C.fillStyle = '#efe4c8'; C.beginPath(); C.ellipse(2, -122, 15, 46, .1, 0, 7); C.fill(); C.strokeStyle = '#a89674'; C.lineWidth = 1; for (let i = 0; i < 9; i++) { C.beginPath(); C.moveTo(-10, -96 - i * 8); C.lineTo(2, -88 - i * 8); C.lineTo(14, -98 - i * 8); C.stroke(); } C.fillStyle = '#d8a448'; C.fillRect(0, -160, 2, 90); C.restore(); C.globalAlpha = 1; },
  sturzletter(s) { const w = s.warte > 0 ? (s.warte < 26 && s.warte % 4 < 2 ? 2 : 0) : 0; if (s.warte > 0 && s.warte < 34) warnung(s.x - 26, GY - 12, 52, 14); letter(s.w, s.x + w, s.y, 46, s.warte > 0 && s.warte < 34 ? '#ff8a9a' : '#efe4c8'); },
  arm18(s) { if (s.warte > 0) { warnung(s.f > 0 ? s.x : s.x - 430, s.y - 14, 430, 28); return; } if (s.l > 4) fangarmBild(s.x, s.y, s.x + s.f * s.l, s.y, 17, '#4a4a62', '#b8ac90', s.t * .3); },
  tintenball(s) { const a = Math.atan2(s.vy, s.vx); for (let i = 3; i >= 0; i--) { C.fillStyle = i ? '#1c2466' : BLAU; C.beginPath(); C.arc(s.x - cos(a) * i * 6, s.y - sin(a) * i * 6, 9 - i * 1.8, 0, 7); C.fill(); } C.fillStyle = '#c8d4ff'; C.fillRect(s.x - 4, s.y - 5, 3, 3); }
});

/* ---------- Wörter, die wahr werden ---------- */
const LETTERB = 25; // Breite eines Buchstabens
function wort(text, x, y, art = '') { const p = { wort: text, x, x0: x, y, y0: y, k: 'wort', w: text.length * LETTERB / 2, m: 0, morsch: false, licht: 0, last: 0, hoch: false, dx: 0, weg: 9e9, n: 0, z: 0, art }; G.plat.push(p); return p; }
function wortTick(p) { // die Feder schreibt Buchstabe für Buchstabe; erst das ganze Wort trägt
  if (p.n >= p.wort.length) { if (p.streich && ++p.streich > 24) { p.fertig = 1; p.weg = 9e9; for (const q of TRUPP) if (q.pf === p) q.pf = null; } return; }
  if (++p.z % 5) return; p.n++; Ton.spiel('blatt'); funken(p.x - p.w + p.n * LETTERB - 12, p.y - 6, BLAU, 3, 2); if (p.n < p.wort.length) return; p.weg = 0; Ton.spiel('gut'); if (p.art === 'f') p.morsch = true; if (p.art === 'm') { p.m = 46; } if (p.art === 'y') { p.m = 30; p.hoch = true; }
}
function wortBild(p) {
  if (p.fertig) return; const geist = p.weg && p.n >= p.wort.length, bebt = p.last && p.last % 4 < 2 ? 1 : 0; C.save(); C.globalAlpha = geist ? .2 : 1; const l = p.x - p.w;
  for (let i = 0; i < p.n; i++) letter(p.wort[i], l + (i + .5) * LETTERB + bebt, p.y + 11 + (p.last ? sin(i * 2 + p.last * .5) * Math.min(3, p.last * .1) : 0), 32, p.art === 'f' ? '#ff9a8a' : p.art ? '#c8b4ff' : '#efe4c8'); C.fillStyle = p.n < p.wort.length ? '#5a6ae0' : p.art === 'f' ? '#ff5a4a' : '#8a9aff'; C.fillRect(l, p.y - 2, p.n * LETTERB, 2);
  if (p.streich) { C.fillStyle = '#ff3a4a'; C.fillRect(l - 4, p.y + 9, (2 * p.w + 8) * Math.min(1, p.streich / 14), 5); }
  if (p.n < p.wort.length) bild('tiere4', T4.federA[0], l + (p.n + (p.z % 5) / 5) * LETTERB - 8, p.y - 34 + sin(p.z * .9) * 4, 1); C.restore();
}

/* ---------- Der Erzähler ---------- */
const ERZ = {
  geht: ['{n} geht weiter.', '{n} glaubt, das sei eine Entscheidung.', '{n} läuft. Hier läuft jeder.', 'Es sind noch viele Seiten. {n} weiß es nicht.', '{n} geht dorthin, wo der Text hingeht.'],
  steht: ['{n} bleibt stehen.', '{n} liest diesen Satz.', '{n} wartet darauf, dass etwas passiert. Es passiert dieser Satz.', '{n} überlegt, ob jemand zusieht. Ja.'],
  springt: ['{n} springt.', '{n} springt, wie vorgesehen.', '{n} springt höher, als es im Entwurf stand.', 'Gleich springt {n}. Schon geschehen.'],
  schlag: ['{n} schlägt zu.', 'Der Schlag trifft. Er war abgetippt.', '{n} schlägt zu und fühlt sich frei.'],
  weh: ['Das tut weh. Zeile sieben.', '{n} hatte die Zeile davor nicht gelesen.', 'Autsch, schreibt die Feder.'],
  ko: ['{n} geht zu Boden. Der Absatz ist zu Ende.'],
  fall: ['Hier fällt {n}. Nur im ersten Entwurf.'],
  kampf: ['Drei Schatten kommen. {n} hat sie schon besiegt.', 'Es wird gekämpft. Das Ergebnis liegt bei.', 'Sie rufen euch auf. Ihr seid nicht dran.'],
  zurueck: ['{n} geht zurück. Das steht hier nicht.', '{n} geht rückwärts durch den Text.']
};
function erzaehle(k, eilt) { const E = G.erz; if (!E || E.sperre > 0 && !eilt) return; const L = ERZ[k], i = (E.nr[k] = (E.nr[k] ?? -1) + 1) % L.length, n = gross1(HELD[G.held].name); E.text = L[i].replaceAll('{n}', n); E.z = 0; E.t = 0; E.sperre = 190; E.steht = 0; }
function erzTick() {
  const E = G.erz ||= { nr: {}, text: '', z: 0, t: 0, sperre: 60, steht: 0, vor: 0 }; E.t++; if (E.sperre > 0) E.sperre--; if (E.z < E.text.length && E.t % 2 === 0) E.z++;
  if (G.lock && !E.lock) erzaehle('kampf', 1); E.lock = !!G.lock; if (P.st === 'weh' && E.st !== 'weh') erzaehle('weh'); else if (P.st === 'ko' && E.st !== 'ko') erzaehle('ko', 1); else if (!P.boden && P.vy < -4 && E.boden) erzaehle('springt'); else if (P.st === 'schlag' && E.st !== 'schlag') erzaehle('schlag'); else if (P.boden && !G.lock && P.x < E.vor - 200) { erzaehle('zurueck'); E.vor = P.x; } else if (abs(P.vx) < .3 && P.st === 'frei') { if (++E.steht > 150) erzaehle('steht'); } else { E.steht = 0; if (E.sperre === 0 && E.t > 420) erzaehle('geht'); }
  if (P.y > GY + 60 && E.sperre < 150) erzaehle('fall', 1); E.vor = Math.max(E.vor, P.x); E.st = P.st; E.boden = P.boden;
}
function tintenmeer(cx, y0, a = .96) { // Tinte steht unter der Straße und in den Lücken
  const t = G.t; for (const [d, c, h] of [[0, '#1c2466', 0], [3, '#141a48', 5], [9, '#0c1030', 12]]) { C.fillStyle = c; C.globalAlpha = a; C.beginPath(); C.moveTo(cx - 4, 400); for (let x = Math.floor(cx / 12) * 12 - 12; x <= cx + W + 12; x += 12) C.lineTo(x, y0 + h + sin(x * .031 + t * .035 + d) * 2.4 + sin(x * .013 - t * .02) * 2); C.lineTo(cx + W + 14, 400); C.fill(); } C.globalAlpha = .8; C.fillStyle = '#6a7aff'; for (let i = 0; i < 12; i++) { const x = ((i * 91 + t * .3) % (W + 40)) + Math.floor(cx / (W + 40)) * (W + 40); for (const q of [x, x + W + 40]) if (q > cx - 20 && q < cx + W) C.fillRect(q, y0 + 2 + sin(q * .031 + t * .035) * 2.4 + sin(q * .013 - t * .02) * 2, 10 + i % 3 * 5, 1); } C.globalAlpha = 1;
}
ZIMMER[18] = {
  tick() {
    erzTick(); if (G.wortFuer !== G.lose) { G.wortFuer = G.lose; G.worte = (V.WORT || []).map(w => ({ w, da: 0 })); }
    const vorn = Math.max(...TRUPP.filter(p => !p.raus).map(p => p.x)); for (const o of G.worte) if (!o.da && vorn > o.w[0] && vorn < o.w[2] + 500 && !G.lock) { o.da = 1; wort(o.w[1], o.w[2], o.w[3], o.w[4]); } for (const p of G.plat) if (p.wort) wortTick(p); G.plat = G.plat.filter(p => !p.fertig);
    for (const p of TRUPP) if (!p.raus && p.y > GY + 22 && !p.nass) { p.nass = 1; funken(p.x, GY + 12, BLAU, 18, 5); Ton.spiel('klirrtopf'); } else if (p.y <= GY) p.nass = 0;
  },
  welt(cx) { C.save(); C.beginPath(); for (let i = 0; i <= SEG.length; i++) { const a = i ? SEG[i - 1][1] - 4 : -200, b = i < SEG.length ? SEG[i][0] + 4 : LEN + 300; if (b > cx && a < cx + W) C.rect(a, 0, b - a, 400); } C.clip(); tintenmeer(cx, GY + 16); C.restore(); },
  hinten(B) { if (B && B.flut > .02) tintenmeer(BOSSX, GY + 6 - B.flut * 40, .8); },
  vorn(cx, cy) {
    const B = G.boss; if (B && B.flut > .02) { C.save(); C.translate(-cx, -cy); C.globalAlpha = .45; C.fillStyle = '#1c2466'; const y = GY + 8 - B.flut * 40; C.fillRect(cx, y, W, 80); C.globalAlpha = 1; C.restore(); }
    const E = G.erz; if (!E || !E.text || G.cut || G.shots.some(s => s.k === 'sturzletter')) return; const a = klemm((300 - E.t) / 40, 0, 1); if (!a) return; const s = E.text.slice(0, E.z); C.save(); C.globalAlpha = a; C.font = 'italic 12px "Pixelify Sans", monospace'; C.textAlign = 'left'; const l = C.measureText(E.text).width, x = Math.round(240 - l / 2), y = 88; C.fillStyle = '#0a0c1cb0'; C.fillRect(x - 10, y - 12, l + 20, 18); C.fillStyle = '#5a6ae0'; C.fillRect(x - 6, y + 4, C.measureText(s).width + 4, 1); C.fillStyle = '#e8ecff'; C.fillText(s, x, y); if (E.z < E.text.length) { const q = x + C.measureText(s).width; C.fillStyle = '#efe4c8'; C.beginPath(); C.moveTo(q, y); C.lineTo(q + 9, y - 14); C.lineTo(q + 14, y - 22); C.lineTo(q + 6, y - 14); C.fill(); } C.restore();
  }
};

/* ---------- Tintaron ---------- */
BOSSE.krake = { name: 'TINTARON', kurz: 'Tintaron', hp: 4000, y: 96, w: 74, folge: ['satz', 'arme', 'federn', 'flut', 'spritzer', 'arme', 'satz', 'federn'], hilfe: 'feder' };
AMTBOSS.krake = (B, L, R, s, T, mitte, zu, beruehrt) => {
  const wild = (a, c) => B.wut ? a : c, muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.bild = 'stun'; }, drehZu = () => { B.f = sign(P.x - B.x) || B.f; }, fern = () => P.x < mitte ? R - 86 : L + 86; B.bild = null; B.flut ||= 0;
  if (B.st !== 'flut' && B.flut > 0) B.flut = Math.max(0, B.flut - .02);
  if (B.st === 'auftritt') { B.f = -1; zu(R - 110, 100, .03, 4); if (T > 115) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += (168 - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#8a9aff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (T === 1) { B.zahl = 0; B.z0 = 0; B.phase = 0; } const u = T - B.z0;
  if (B.st === 'satz') { // schreibt ein Wort mit acht Buchstaben, dann stürzen sie einzeln herab
    zu(fern(), 116 + sin(T * .06) * 6, .05, 6); drehZu(); if (T < 60) B.bild = T % 20 < 10 ? 'holt' : 'hieb';
    if (T === 34) { const w = B.zeil = B.zeil === 'SCHULDIG' ? 'VERGEHEN' : 'SCHULDIG', o = [0, 1, 2, 3, 4, 5, 6, 7]; if (Math.random() < .5) o.reverse(); else o.sort(() => Math.random() - .5); Ton.spiel('blatt'); for (let i = 0; i < 8; i++) BOESE({ k: 'sturzletter', w: w[i], x: L + 30 + i * 60, y: 104, vy: 0, warte: 54 + o.indexOf(i) * 17 / s, T: 200, dmg: 14 }); }
    if (T > 34 + (54 + 8 * 17) / s + 24) muede(130);
  } else if (B.st === 'arme') { // Fangarme fahren aus der Wand, unten heißt springen, oben heißt stehen bleiben
    if (T === 1) B.f = P.x < mitte ? -1 : 1; const x = B.f > 0 ? L + 66 : R - 66; zu(x, 108 + sin(T * .05) * 6, .07, 7); const q = T - 30, n = Math.floor(q / 66); B.bild = q % 66 < 34 ? 'holt' : 'hieb'; if (q >= 0 && q % 66 === 0) { if (n >= wild(6, 4)) return muede(120); B.tief = n && Math.random() < .3 ? B.tief : n % 2 === 0; Ton.spiel('warn'); BOESE({ k: 'arm18', x: B.f > 0 ? L : R, y: B.tief ? GY - 15 : GY - 96, f: B.f, warte: Math.round(30 / s), T: 46, dmg: 14 }); }
  } else if (B.st === 'federn') { // große Schreibfedern stechen dort ein, wo man gerade steht
    zu(P.x < mitte ? R - 110 : L + 110, 66, .05, 5); drehZu(); const q = T - 26, n = Math.floor(q / 34); B.bild = q % 34 < 20 ? 'holt' : 'hieb'; if (q >= 0 && q % 34 === 0) { if (n >= wild(9, 6)) return muede(115); Ton.spiel('warn'); const x = klemm(P.x + P.vx * 6, L + 26, R - 26); BOESE({ k: 'federfall', x, y: -30, warte: 34, T: 40, dmg: 14 }); if (B.wut || n % 3 === 2) BOESE({ k: 'federfall', x: klemm(x + (x < mitte ? 96 : -96), L + 26, R - 26), y: -30, warte: 42, T: 40, dmg: 14 }); }
  } else if (B.st === 'flut') { // die Tinte steigt; zwei Wörter tragen
    zu(mitte, 70 + sin(T * .05) * 8, .05, 5); drehZu(); if (T === 6) { Ton.spiel('warn'); sag('Die Tinte steigt', 'Das Wort trägt dich'); B.insel = [wort('INSEL', L + 104, 158), wort('INSEL', R - 104, 158)]; } if (T > 80) B.flut = T < 330 ? Math.min(1, B.flut + .012) : Math.max(0, B.flut - .02); if (B.flut > .55 && T % 4 === 0) for (const p of TRUPP) { if (p.raus || p.y < GY - 6) continue; dran(p); aua(8, p.x + p.f * 9, 2); } dran(TRUPP.find(p => !p.raus) || TRUPP[0]);
    if (T > 120 && T < 310 && T % Math.round(62 / s) === 0) { const a = Math.atan2(P.y - 40 - B.y, P.x - B.x); B.haut = 10; for (const w of wild([-.16, .16], [0])) BOESE({ k: 'letter', kaputt: 1, w: wahl(['X', '§', '!', '?']), x: B.x, y: B.y + 20, vx: cos(a + w) * 3.4, vy: sin(a + w) * 3.4, T: 150, dmg: 10 }); Ton.spiel('klirr'); } B.bild = B.haut > 0 ? (B.haut--, 'hieb') : null;
    if (T === 336) for (const p of B.insel) p.streich = 1; if (T > 380) muede(140);
  } else if (B.st === 'spritzer') { // Tintenbälle im Bogen
    zu(fern(), 104, .06, 6); drehZu(); const q = T - 36, n = Math.floor(q / 30); B.bild = q % 30 < 18 ? 'holt' : 'hieb'; if (q >= 0 && q % 30 === 0) { if (n >= wild(8, 5)) return muede(110); const z = P.x + rnd(-30, 30) + (n % 3 - 1) * 46, t = 58; BOESE({ k: 'tintenball', x: B.x + B.f * 44, y: B.y - 10, vx: (z - B.x - B.f * 44) / t, vy: (GY - B.y) / t - .16 * t / 2, T: 200, dmg: 12 }); Ton.spiel('schuss'); }
  }
};

/* ---------- Die Szenen ---------- */
Object.assign(SZENEN, {
  l18: { titel: 'Die Schreibstube', level: 18, z: [
    ['', 'Tausend Pulte. Auf jedem schreibt eine Feder. Niemand hält sie.'], ['bero', 'Was schreiben die da?'], ['ren', '„Was schreiben die da?“, fragt Bero.'], ['bero', 'Hör auf damit.'], ['ren', '„Hör auf damit“, sagt Bero. Das bin nicht ich. Das steht hier.'],
    ['mika', 'Dann sage ich einfach nichts mehr.'], ['', 'Mika sagt nichts mehr. Die Feder wartet. Sie kann sehr lange warten.'], ['mika', 'Na gut.'], ['kaya', 'Suri, zeig mir noch mal deine Hand.'], ['suri', 'Das ist nur Tinte. Das geht wieder ab.'], ['', 'Das Blau reicht jetzt bis zum Handgelenk.', 'hand']] },
  diktat: { titel: 'Seite eins', level: 18, z: [
    ['kaya', 'Ich habe die erste Seite gefunden.'], ['kaya', '„Es waren einmal fünf Kinder an einem Strand. Sie fanden fünf leuchtende Steine.“', 'seite'], ['bero', 'So hat es angefangen. Genau so.', 'seite'], ['mika', 'Da ist etwas durchgestrichen.', 'seite'],
    ['mika', '„Es waren einmal sechs Kinder.“', 'seite2'], ['', 'Eine Weile sagt niemand etwas. Die Federn schreiben es auf.', 'seite2'], ['ren', 'Das hier ist nicht Suris Schrift. Die ist älter. Unterschrieben ist es mit „Der Sachbearbeiter“.', 'seite2']] },
  sach_vor: { titel: 'Der Sachbearbeiter', level: 18, gegner: 'sach', z: [
    ['sach', 'Bitte treten Sie zurück. Sie stehen in meinem Satz.'], ['kaya', 'Obsidian?'], ['sach', 'Der Name sagt mir nichts. Noch nicht.'], ['mika', 'Du hast das alles geschrieben. Unser ganzes Leben.'], ['sach', 'Nur die ersten fünfzehn Kapitel. Sie sollten schlecht ausgehen. So war es bestellt.'], ['kaya', 'Von wem?'], ['sach', 'Das darf ich Ihnen nur sagen, wenn Sie verlieren.']] },
  sach_nach: { titel: 'Ein gestrichener Absatz', level: 18, gegner: 'sach', z: [
    ['sach', 'Ich habe nur einen Absatz gestrichen. Darin stand, wie Sie sterben.'], ['kaya', 'Du hast uns gerettet?'], ['sach', 'Dafür wurde ich versetzt. In den Text hinein.'], ['mika', 'Deshalb hast du uns bekämpft. Du wolltest, dass niemand die Tür findet.'],
    ['sach', 'Wer hineingeschrieben wird, vergisst, dass er einmal geschrieben hat. Fragen Sie mich ruhig. Ich werde es abstreiten.'], ['', 'Er zerläuft. Auf dem Boden bleibt ein Fleck in der Form eines Mantels.']] },
  nach18: { titel: 'Der letzte Satz', level: 18, gegner: 'obsidian', z: [
    ['', 'Tintaron senkt alle acht Arme. Die Federn hören auf zu schreiben. Zum ersten Mal ist es still.'], ['kaya', 'Obsidian. Warst du das, dort unten?'], ['obsidian', 'Nein.'], ['ren', '„Nein“, sagt Obsidian. „Ich werde es abstreiten.“'],
    ['obsidian', 'Ich erinnere mich an ein Pult. Und an einen Satz, den ich nicht schreiben wollte.'], ['suri', 'Wer war das sechste Kind?'], ['obsidian', 'Welches sechste Kind?'], ['', 'Eine letzte Feder kratzt noch. Ganz langsam.', 'letzte'],
    ['ren', '„Im nächsten Zimmer wird das Urteil verlesen.“', 'letzte'], ['bero', 'Welches Urteil? Gegen wen?', 'letzte'], ['ren', 'Hier steht nur ein Name.', 'letzte2'], ['', 'Alle sehen Bero an.', 'letzte2'], ['', 'Fortsetzung folgt', 'letzte2']] }
});
{ const blatt = (x, Z, f) => { raum(x, '#0e1228', '#2a3060', '#12142c'); x.save(); x.translate(240, 104 + sin(Z.an * .03) * 2); x.rotate(-.03); x.fillStyle = '#00000066'; x.fillRect(-128, -84, 268, 176); x.fillStyle = '#efe4c8'; x.fillRect(-134, -90, 268, 176); x.fillStyle = '#d8c8a0'; for (let i = 0; i < 9; i++) x.fillRect(-118, -56 + i * 16, 236, 1); f(x); x.restore(); }, t = (x, s, a, b, z = 12, c = '#1c2040') => { x.fillStyle = c; x.font = `italic ${z}px "Pixelify Sans", monospace`; x.fillText(s, a, b); };
  const seite = zwei => (x, q, Z) => blatt(x, Z, x => { t(x, 'Seite 1', -118, -70, 10, '#8a7a60'); t(x, 'Es waren einmal sechs Kinder', -118, -44, 12, zwei ? '#1c2040' : '#8a8470'); if (!zwei) { x.fillStyle = '#1c2040'; x.fillRect(-120, -50, 196, 3); x.fillRect(-120, -45, 190, 2); } else { x.fillStyle = '#d8303a55'; x.fillRect(-122, -57, 208, 17); } for (const [i, s] of ['Es waren einmal fünf Kinder', 'an einem Strand. Sie fanden fünf', 'leuchtende Steine. Niemand fragte,', 'warum sie dort lagen.'].entries()) t(x, s, -118, -12 + i * 16); t(x, 'Der Sachbearbeiter', 10, 76, 11, BLAU); });
  const letzte = name => (x, q, Z) => { blatt(x, Z, x => { t(x, 'Im nächsten Zimmer wird', -118, -44); t(x, 'das Urteil verlesen.', -118, -28); t(x, 'In der Sache gegen', -118, 4); if (name) { x.fillStyle = '#1c2040'; x.font = SCHRIFT(26); x.fillText('BERO', -118, 40); x.fillStyle = '#d8303a'; x.fillRect(-120, 46, 78, 2); } }); const a = name ? -40 : 0, y = name ? 126 : 104; x.save(); x.translate(240 + a + sin(Z.an * .2) * 3, y); x.rotate(.5); x.fillStyle = '#d8a448'; x.fillRect(-1, -40, 3, 34); x.fillStyle = '#5a6ae0'; x.beginPath(); x.ellipse(1, -72, 9, 34, 0, 0, 7); x.fill(); x.fillStyle = '#c8d4ff'; x.fillRect(0, -100, 1, 60); x.fillStyle = '#12142c'; x.beginPath(); x.moveTo(-4, -8); x.lineTo(1, 4); x.lineTo(6, -8); x.fill(); x.restore(); };
  Object.assign(SZBILD, { seite: seite(0), seite2: seite(1), letzte: letzte(0), letzte2: letzte(1) }); }
