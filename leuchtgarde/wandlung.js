/* Light Force – große Verwandlungen: Rüstung anlegen, zur Tiergestalt werden, Lichtwelle. Alles hier ist nur Ablauf und Zeichnung, die Bilder sind die vorhandenen. */
'use strict';

/* ---------- Bausteine ---------- */
const weich = k => { k = klemm(k, 0, 1); return k * k * (3 - 2 * k); }, streu = (i, n) => (i * 7919 + 13) % n / n; // streu: feste Zufallszahl je Teilchen
const grossName = k => HELD[k].name[0] + HELD[k].name.slice(1).toLowerCase();
function dunkelheit(a, x = G.camx, y = G.camy) { if (a <= 0) return; C.globalAlpha = Math.min(1, a); C.fillStyle = '#04081a'; C.fillRect(x - 30, y - 30, W + 60, H + 60); C.globalAlpha = 1; }
function heran(x, y, z) { // Kamera fährt heran: das fertige Bild vergrößern, alles Weitere im selben Maßstab zeichnen
  if (RUHIG || !(z > 1.01)) return; const w = W / z, h = H / z, cx = R(G.camx), cy = R(G.camy), x0 = klemm(x - cx - w / 2, 0, W - w), y0 = klemm(y - cy - h * .56, 0, H - h), q = K * z;
  C.setTransform(1, 0, 0, 1, 0, 0); C.drawImage(cv, x0 * K, y0 * K, w * K, h * K, 0, 0, W * K, H * K); C.setTransform(q, 0, 0, q, -(x0 + cx) * q, -(y0 + cy) * q);
}
function lichtkeile(x, y, c, t, a, n = 14, L = 420) { // drehende Lichtkeile hinter der Figur
  if (a <= 0) return; for (let i = 0; i < n; i++) { const w = i * 2 * PI / n + t * .012, b = (i % 2 ? .07 : .13); C.globalAlpha = a * (i % 2 ? .5 : .3); C.fillStyle = i % 2 ? '#ffffff' : c; C.beginPath(); C.moveTo(x, y); C.lineTo(x + cos(w - b) * L, y + sin(w - b) * L); C.lineTo(x + cos(w + b) * L, y + sin(w + b) * L); C.fill(); } C.globalAlpha = 1;
}
function bannkreis(x, y, r, c, t, a = 1) { // Kreis aus Licht am Boden, flach gesehen
  if (r < 2 || a <= 0) return; C.save(); C.translate(x, y); C.scale(1, .26); C.globalAlpha = .28 * a; C.fillStyle = c; C.beginPath(); C.arc(0, 0, r, 0, 7); C.fill(); C.globalAlpha = a;
  for (const [q, w, f] of [[1, 4, c], [.92, 2, '#ffffff'], [.62, 3, c]]) { C.strokeStyle = f; C.lineWidth = w; C.beginPath(); C.arc(0, 0, r * q, 0, 7); C.stroke(); }
  C.strokeStyle = '#ffffff'; C.lineWidth = 2.5; for (const o of [0, PI]) { C.beginPath(); for (let i = 0; i < 4; i++) { const w = o + t * .04 + i * 2 * PI / 3; C[i ? 'lineTo' : 'moveTo'](cos(w) * r * .92, sin(w) * r * .92); } C.stroke(); }
  C.restore(); for (let i = 0; i < 6; i++) { const w = i * PI / 3 - t * .05, h = 11 + 5 * sin(t * .2 + i * 2); C.globalAlpha = a; C.drawImage(kristallSprite(c, 4, 8), R(x + cos(w) * r - 5), R(y + sin(w) * r * .26 - h - 9), 10, 18); } C.globalAlpha = 1;
}
function sammeln(x, y, c, t, n, weit) { // Lichtfunken strömen in Spiralen zur Mitte
  for (let i = 0; i < n; i++) { const k = (t / 26 + streu(i, 97)) % 1, r = weit * (1 - k) ** 1.4 + 6, w = i * 2.4 + k * 2.6, s = 1 + 3 * k; C.fillStyle = i % 3 ? c : '#ffffff'; C.globalAlpha = Math.min(1, k * 3); C.fillRect(R(x + cos(w) * r), R(y + sin(w) * r * .8), s, s); } C.globalAlpha = 1;
}
function lichtsaeule(x, y, w, c) { if (w <= 0) return; for (const [q, f, a] of [[1, c, .35], [.62, c, .7], [.3, '#ffffff', .95]]) { C.globalAlpha = a; C.fillStyle = f; C.fillRect(R(x - w * q), y - 420, R(2 * w * q), 420); } C.globalAlpha = 1; }
function teileFlug(b, r, x, y, zx, zy, k, f, c) { // die Maschine zerspringt in Platten, die auf die Figur zufliegen
  const nx = 6, ny = 4, bw = r[2] / nx, bh = r[3] / ny; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const n = j * nx + i, p = klemm(k * 1.7 - streu(n, 23) * .7, 0, 1); if (p >= 1) continue; const lx = ((i + .5) * bw - r[4]) * f, ly = (j + .5) * bh - r[5], aus = 1 + 1.1 * sin(Math.min(1, p * 2.2) * PI / 2), e = p * p, w = n * 2.1 + p * 7;
    const px = (x + lx * aus) * (1 - e) + (zx + cos(w) * 12) * e, py = (y + ly * aus) * (1 - e) + (zy + (j - 1.5) * 24) * e, s = 1 - .62 * e; C.save(); C.translate(px, py); C.rotate(sin(n * 3) * p * 5); C.scale(f * s, s);
    zb(C, IMG[b], r[0] + i * bw, r[1] + j * bh, bw, bh, -bw / 2, -bh / 2, bw, bh); C.restore();
    if (p > .1) { C.fillStyle = n % 2 ? c : '#ffffff'; C.fillRect(R(px - 1), R(py - 1), 3, 3); }
  }
}
function einblendung(t, T, c, g, f, male_) { // schräger Bildstreifen quer über den Schirm, darin die Nahaufnahme; in Bildschirmmaßen
  if (t < 0 || t > T) return; const auf = weich(Math.min(t / 7, (T - t) / 7)), y = 136, h = 45 * auf, s = 13; if (h < 1) return; const form = q => { C.beginPath(); C.moveTo(-5, y - h - q + s); C.lineTo(W + 5, y - h - q - s); C.lineTo(W + 5, y + h + q - s); C.lineTo(-5, y + h + q + s); C.closePath(); };
  C.save(); C.fillStyle = '#ffffff'; form(4); C.fill(); C.fillStyle = g; form(2); C.fill(); form(0); C.clip(); C.fillStyle = '#0a1030'; C.fillRect(0, 60, W, 160); C.globalAlpha = .5; C.fillStyle = c; C.fillRect(0, 60, W, 160); C.globalAlpha = 1;
  for (let i = 0; i < 26; i++) { const l = 70 + i * 37 % 120, x = ((i * 97 - f * t * (16 + i % 5 * 5)) % (W + 200) + W + 200) % (W + 200) - 200; C.globalAlpha = .25 + i % 4 * .15; C.fillStyle = i % 3 ? g : '#ffffff'; C.fillRect(R(x), y - 58 + i * 31 % 116, l, 1 + i % 3); } C.globalAlpha = 1;
  male_(W / 2 - f * (150 * (1 - weich(t / 9)) - t * .7), y); C.restore();
}

const verwandelt = () => !!G.an && (!!G.mech && (M.ph === 'ankunft' && M.t > 56 || M.sturm > 0) || ['panzer', 'ruf'].includes(G.cut?.k)); // dann rückt die Schrift nach unten, damit sie nichts verdeckt

/* ---------- Rüstung anlegen ---------- */
// Laden bis 26, Maschine fliegt ein bis 58, Platten rasten bei 80, 90 und 100 ein, Nahaufnahme ab 106, Lichtwelle ab PWELLE
const PWELLE = 134, PWEIT = 15, istMini = e => !!(ART[e.k].ranger || ART[e.k].stark), WELLENCODE = () => CODE.ruest && CODE.ruf; // Schildbrecher und Ranger sind die Minibosse
const EINRAST = [[80, 0, .4], [90, .4, .72], [100, .72, 1.02]];
function panzerSchnitt(c) {
  dran(c.p); const h = HELD[c.held], x = P.x, y = P.y, t = c.t; if (t > 14 && t < 98 && ['hit', 'jump', 'spec', 'panzer'].some(k => frisch(k))) { c.t = 99; return; } // Abkürzung für Eilige
  if (t === 26) Ton.spiel('husch'); if (t === 58) { Ton.spiel('schwer'); wackel(4); }
  for (const [z, u, o] of EINRAST) if (t === z) { Ton.spiel('einrast'); wackel(3 + z / 25); funken(x, y - 112 * (u + o) / 2, h.g, 14, 5); G.fx.push({ k: 'ring', x, y: y - 112 * (u + o) / 2, c: h.g, R: 54, t: 0, T: 13 }); }
  if (t === 104) { G.panzer = { k: c.held, t: PANZERZEIT, r: c.r }; G.hp[c.held] = Math.max(G.hp[c.held], 60); G.blitz = 14; wackel(8); Ton.spiel('kraft'); }
  if (t === 118) sag(grossName(c.held).toUpperCase() + ' × ' + BOSSE[c.b].name, 'Rüstung angelegt');
  if (t === PWELLE) {
    G.blitz = 12; wackel(c.welle ? 14 : 8); Ton.spiel(c.welle ? 'nova' : 'wumms'); staub(x, y, 18); c.getroffen = new Set(); if (c.welle) { if (!G.boss) G.shots = G.shots.filter(s => s.von !== 'boese'); }
    else { G.fx.push({ k: 'ring', x, y: y - 50, c: h.g, R: 130, t: 0, T: 20 }); for (const e of G.foes) if (e.st !== 'tot' && !ART[e.k].ranger && !ART[e.k].fest && !e.flug && abs(e.x - x) < 110) { e.st = 'fliegt'; e.t = 0; e.T = 20; e.vx = (sign(e.x - x) || 1) * 4; e.vy = -4; e.boden = false; } }
  }
  if (c.welle && t >= PWELLE) wellenTick(c, x, y, h); if (t >= (c.welle ? PWELLE + 50 : PWELLE + 14)) { G.cut = null; P.st = 'frei'; P.inv = Math.max(P.inv, 40); vergessen(); }
}
function wellenTick(c, x, y, h) { // die Lichtwelle erreicht einen Gegner nach dem anderen
  const r = (c.t - PWELLE) * PWEIT; for (const e of G.foes) {
    if (e.st === 'tot') { if (c.getroffen.has(e)) { e.t++; e.anim++; e.x += e.vx; e.y += e.vy; e.vy += .22; if (!e.flug && e.y > GY && e.vy > 0 && grund(e.x)) { e.y = GY; e.vy = 0; e.vx *= .8; } } continue; }
    if (e.fort || istMini(e) || e.x < G.camx - 40 || e.x > G.camx + W + 40 || abs(e.x - x) > r) continue;
    const m = e.y - (e.flug ? 0 : (ART[e.k].h || 88) / 2), s = sign(e.x - x) || 1; c.getroffen.add(e); stern(e.x, m, '#ffffff', 34); funken(e.x, m, h.g, 18, 6); G.fx.push({ k: 'saeule', x: e.x, y: e.flug ? GY : e.y, c: h.g, t: 0, T: 18 }); e.weiss = 6; e.vx = s * rnd(3, 5.5); e.vy = -rnd(3.5, 6); sterbe(e);
  } G.stopp = 0;
}
const panzerNah = t => 1 + .55 * weich(t / 24) * (1 - weich((t - PWELLE + 6) / 8));
function panzerBild(c) {
  dran(c.p); const t = c.t, h = HELD[c.held], x = P.x, y = P.y, f = P.f, m = y - 56, n = c.held + SATZ[c.r], w = t - PWELLE, aus = 1 - weich(w / 14); heran(x, m, panzerNah(t));
  dunkelheit(.74 * weich(t / 14) * aus); lichtkeile(x, m, h.g, t, weich((t - 60) / 40) * .75 * aus); bannkreis(x, y + 1, 62 * weich(t / 18), h.g, t, aus); if (t < 104) sammeln(x, m, h.g, t, 34, 170);
  lichtsaeule(x, y + 2, t < 104 ? 15 * weich((t - 6) / 16) * (.86 + .14 * sin(t * .7)) : 46 * (1 - (t - 104) / 14), h.g); schatten(x, y, 26);
  const T = zyk(BILDER[c.held].win, t, 48), z = zyk(BILDER[n].win, t, 48), dx = t < 104 && t > 40 ? rnd(-.7, .7) : 0;
  if (t < 104) { // unten beginnend rastet ein Stück nach dem anderen ein
    const fertig = EINRAST.reduce((q, [a, , o]) => t >= a ? o : q, 0), teil_ = (u, o, g) => { C.save(); C.beginPath(); C.rect(x - 110, y - 112 * o - (o > 1 ? 60 : 0), 220, 112 * (o - u) + (u ? 0 : 20) + (o > 1 ? 60 : 0)); C.clip(); g(); C.restore(); };
    if (fertig < 1) teil_(fertig, 1.02, () => { bild(c.held, T, x + dx, y, f); if (t > 30) bild(c.held, T, x + dx, y, f, .5 * weich((t - 30) / 40), '#ffffff'); });
    for (const [a, u, o] of EINRAST) if (t >= a) teil_(u, o, () => { bild(n, z, x, y, f); if (t < a + 8) bild(n, z, x, y, f, 1 - (t - a) / 8, '#ffffff'); });
    const r = zyk(BILDER[c.b].frei, t, 30), k = klemm((t - 22) / 36, 0, 1), e = weich(k), a = -f * PI * .15 + f * e * PI * 1.65, bx = x - f * 250 * (1 - e) * cos(a), by = m - 26 - 74 * sin(k * PI), s = 1.1 - .45 * e;
    if (t > 22 && t < 58) { for (let i = 3; i > 0; i--) klBild(c.b, r, bx - f * i * 20 * (1 - e), by + i * 5, f, s, h.g, .26 - i * .05); klBild(c.b, r, bx, by, f, s); if (t > 44) klBild(c.b, r, bx, by, f, s, '#ffffff', (t - 44) / 14); }
    else if (t >= 58) teileFlug(c.b, r, x, m - 26, x, m, (t - 58) / 42, f, h.g);
  } else { bild(n, z, x, y, f); if (t < 114) bild(n, z, x, y, f, (114 - t) / 10, '#ffffff'); }
  if (c.welle && w >= 0) wellenBild(x, m, w, h);
}
function wellenBild(x, y, w, h) { // doppelter Lichtring, Säulen aus dem Boden und ein heller Kern
  const r = w * PWEIT, a = 1 - weich((w - 26) / 22); if (a <= 0) return; C.save(); C.globalAlpha = .2 * a; C.fillStyle = h.g; C.beginPath(); C.arc(x, y, r, 0, 7); C.fill();
  for (const [q, b, f] of [[1, 15, h.g], [1, 6, '#ffffff'], [.8, 5, h.c], [.62, 3, '#ffffff']]) { C.globalAlpha = a; C.strokeStyle = f; C.lineWidth = b; C.beginPath(); C.arc(x, y, Math.max(1, r * q), 0, 7); C.stroke(); }
  for (let i = 0; i < 40; i++) { const u = i * PI / 20 + .05, q = r * (.86 + streu(i, 11) * .2), l = 12 + i % 4 * 9; C.fillStyle = i % 2 ? '#ffffff' : h.g; C.save(); C.translate(x + cos(u) * q, y + sin(u) * q); C.rotate(u); C.fillRect(-l, -1, l, 2.5); C.restore(); }
  for (const s of [-1, 1]) for (let i = 1; i < 9; i++) { const p = w - i * 52 / PWEIT, H_ = 130 * Math.min(1, p / 5) * (1 - weich((p - 8) / 16)); if (p > 0 && H_ > 1) { C.fillStyle = h.g; C.globalAlpha = .7 * a; C.fillRect(R(x + s * i * 52 - 8), GY - H_, 16, H_); C.fillStyle = '#ffffff'; C.fillRect(R(x + s * i * 52 - 3), GY - H_, 6, H_); } } C.restore();
}
function panzerVorn(c) { // Nahaufnahme in der neuen Rüstung
  const h = HELD[c.held], n = c.held + SATZ[c.r], f = c.p.f, r = BILDER[n].win[2]; einblendung(c.t - 105, PWELLE - 106, h.c, h.g, f, (x, y) => { klBild(n, r, x - f * 12, y + 212, f, 2.6, h.g, .5); klBild(n, r, x, y + 212, f, 2.6); });
}

/* ---------- Der Kolox-Ruf: Licht wird zur Tiergestalt ---------- */
const RUFVOR = 92, RUFAB = 10, rufZeit = c => c.t < RUFVOR ? -1 : c.t - RUFVOR + RUFAB; // danach läuft der Angriff ab wie gehabt
const rufWeg = c => c.t > 26 && rufZeit(c) < 100; // so lange steckt die Figur in der Maschine
function rufVorTick(c) {
  dran(c.p); const t = c.t, h = HELD[P.held]; if (t > 14 && t < RUFVOR - 2 && ['hit', 'jump', 'spec', 'ruf'].some(k => frisch(k))) { c.t = RUFVOR - 1; return; }
  if (t === 26) { Ton.spiel('husch'); funken(P.x, P.y - 50, h.g, 26, 5); } if (t === 48) { Ton.spiel('schwer'); wackel(5); } if (t === 64) { G.blitz = 14; wackel(10); Ton.spiel('nova'); }
}
function rufVorBild(c) { // die Figur wird zu Licht, steigt auf, das Licht wächst zum Tier
  dran(c.p); const t = c.t, h = HELD[P.held], g = h.g, f = c.f, x = P.x, y = P.y, ox = klemm(x, G.camx + 130, G.camx + W - 130), oy = Math.min(y - 60, GY - 92), k = weich((t - 26) / 18), lx = x + (ox - x) * k, ly = y - 56 + (oy - y + 56) * k; heran(lx, ly + 10, 1 + .4 * weich(t / 20) * (1 - weich((t - 60) / 12)));
  dunkelheit(.76 * weich(t / 14)); lichtkeile(lx, ly, g, t * 1.6, weich((t - 30) / 26) * .85, 16); bannkreis(x, y + 1, 58 * weich(t / 16), g, t, 1 - weich((t - 70) / 16)); if (t < 64) sammeln(lx, ly, g, t, 44, 210);
  if (t < 40) { const n = blattHeld(), r = zyk(BILDER[n].win, t, 48), s = 1 - .9 * weich((t - 24) / 16); lichtsaeule(x, y + 2, 17 * weich(t / 14) * (1 - weich((t - 28) / 12)), g); C.save(); C.translate(0, ly - y + 56); klBild(n, r, x, y - 56 * (1 - s), f, s); if (t > 6) klBild(n, r, x, y - 56 * (1 - s), f, s, '#ffffff', weich((t - 6) / 16)); C.restore(); }
  if (t > 28 && t < 62) { const q = (6 + 16 * weich((t - 28) / 24)) * (1 + .1 * sin(t * .9)); for (const [m, w, a] of [[2.1, g, .3], [1.45, g, .6], [1, '#ffffff', 1]]) { C.globalAlpha = a; C.fillStyle = w; C.beginPath(); C.arc(lx, ly, q * m, 0, 7); C.fill(); } C.globalAlpha = 1; }
  if (t > 46) { // erst Umriss aus Licht, dann von der Nase her die echten Farben
    const r = zyk(BILDER[c.b].frei, t, 30), s = 1.25 * weich((t - 46) / 18) + .12 * sin(klemm((t - 60) / 16, 0, 1) * PI), p = weich((t - 62) / 18), b = r[2] * s; for (const q of [1.16, 1.08]) klBild(c.b, r, ox, oy, f, s * q, g, .3);
    if (p < 1) klBild(c.b, r, ox, oy, f, s, '#ffffff'); if (p > 0) { const l = ox - (f > 0 ? r[4] : r[2] - r[4]) * s, q = b * p; C.save(); C.beginPath(); C.rect(f > 0 ? l + b - q : l, oy - 260, q, 520); C.clip(); klBild(c.b, r, ox, oy, f, s); C.restore(); if (p < 1) { C.fillStyle = '#ffffff'; C.fillRect(R(f > 0 ? l + b - q : l + q) - 1.5, oy - 90, 3, 180); } }
    if (t > 63) for (let i = 0; i < 3; i++) { const q = (t - 63 - i * 5) * 9; if (q > 0) { C.globalAlpha = klemm(1 - q / 260, 0, 1); C.strokeStyle = i % 2 ? '#ffffff' : g; C.lineWidth = 5 - i; C.beginPath(); C.arc(ox, oy, q, 0, 7); C.stroke(); } } C.globalAlpha = 1;
  }
}
function rufVorn(c) { // Nahaufnahme der Maschine kurz vor dem Sprung
  const h = HELD[c.p.held], r = BILDER[c.b].frei[0], s = 2.3, f = c.f; einblendung(c.t - 74, 36, h.c, h.g, f, (x, y) => { const mx = x - f * (r[2] * .74 - r[4]) * s, my = y + (r[5] - r[3] * .42) * s; klBild(c.b, r, mx - f * 14, my, f, s, h.g, .5); klBild(c.b, r, mx, my, f, s); });
}
function rufEinschlag(x, t, g) { // Lichtsäulen laufen vom Einschlag nach außen
  for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const p = t - i * 3, h = 170 * Math.min(1, p / 4) * (1 - weich((p - 7) / 14)); if (p <= 0 || h < 1) continue; const q = x + s * (26 + i * 48); C.globalAlpha = .75; C.fillStyle = g; C.fillRect(R(q - 10), GY - h, 20, h); C.globalAlpha = 1; C.fillStyle = '#ffffff'; C.fillRect(R(q - 4), GY - h, 8, h); }
}

/* ---------- Mechs: vom Kolox zum Mech und zurück ---------- */
const STURMVOR = 44; // so lange lädt sich der Mech auf, bevor er wieder zum Tier wird
function mechGlanz() { // Licht hinter dem Mech, solange er sich verwandelt
  const { A } = M, g = HELD[MECH[A.k].held].g, an = M.ph === 'ankunft', t = an ? M.t - 56 : M.sturm || 0, T = an ? 124 : STURMVOR + 28; if (t <= 0 || t > T) return; const a = weich(t / 14) * weich((T - t) / 14), y = A.y - 64;
  heran(A.x, y, 1 + .3 * a); if (an) dunkelheit(.66 * a); lichtkeile(A.x, y, g, t * 1.3, .8 * a, 16); bannkreis(A.x, GY + 2, 92 * weich(t / 16), g, t, a); if (t < T - 26) sammeln(A.x, y, g, t, 46, 220); lichtsaeule(A.x, GY + 2, (an ? 26 : 20) * a * (.86 + .14 * sin(t * .7)), g);
}
function mechVorn() { // in Bildschirmmaßen
  const { A } = M, h = HELD[MECH[A.k].held], n = 'm_' + A.k; if (M.ph === 'ankunft') { const r = BILDER[n].idle[0]; einblendung(M.t - 164, 44, h.c, h.g, 1, (x, y) => { klBild(n, r, x - 12, y + r[5] * 2.2 - 62, 1, 2.2, h.g, .5); klBild(n, r, x, y + r[5] * 2.2 - 62, 1, 2.2); }); }
  else if (M.sturm > 0) { const r = BILDER[A.k].frei[0], f = A.f, s = 2.3; einblendung(M.sturm - 14, 34, h.c, h.g, f, (x, y) => { const mx = x - f * (r[2] * .74 - r[4]) * s, my = y + (r[5] - r[3] * .42) * s; klBild(A.k, r, mx - f * 14, my, f, s, h.g, .5); klBild(A.k, r, mx, my, f, s); }); }
}
