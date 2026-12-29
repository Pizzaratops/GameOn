/* Light Force – Level 17, die Poststelle: Rohrpost, Pakete, Brieftauben, Nummer Neun, Skolendor und die Szenen */
'use strict';
/* ---------- Gegner ---------- */
Object.assign(ART, {
  paket: { name: 'Falsches Paket', hp: 84, v: 1.5, dmg: 13, h: 44, tier: 4 },
  taube: { name: 'Brieftaube', hp: 42, v: 2.2, dmg: 9, h: 34, tier: 4, flug: 1 },
  neun: { name: 'NUMMER NEUN', art: 'Eine von euch', ranger: 1, hp: 1120, v: 2.5, nah: 96, weit: 116, wind: 18, hit: 8, rec: 30, dmg: 13, halt: 170, g: '#cfd8ff', R: 104, dick: 14, wut: 'Ihr habt für mich gedeckt. Jeden Abend.', zug: [['abc', 0, 150, 3], ['ab', 0, 150, 1], ['briefe', 110, 480, 3], ['durchschlag', 60, 480, 2], ['sprung', 100, 360, 2], ['stich', 120, 360, 2]] }
});
Object.assign(ZUGBILD, { briefe: 'b', durchschlag: 'a' });
Object.assign(SPRECHER, { neun: { name: 'NUMMER NEUN', c: '#aab8ff' } }); KOPF.neun = [5, -90];
Object.assign(EIGEN, {
  neun: rangerTick,
  paket(e, A, d, ad, L, R) { // liegt still wie ein Paket, bis jemand nahe kommt; dann springt es und schnappt zu
    if (umgehauen(e)) return amBoden(e, 22);
    if (e.los && !e.wach) { falle(e); e.vx = 0; e.f = -1; if (ad < 92 || e.hp < (e.max || A.hp)) { e.wach = 1; e.st = 'holt'; e.t = 6; Ton.spiel('warn'); } return; }
    if (e.st === 'geht') { falle(e); zufuss(e, d, L, ad > 116 ? sign(d) : ad < 60 ? -sign(d) : 0, A.v); if (e.da && --e.warte <= 0 && ad < 200 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); e.f = sign(d) || 1; if (e.t > 30) { e.st = 'haut'; e.t = 0; e.vy = -6.6; e.boden = false; e.vx = klemm(d / 30, -5.4, 5.4); if (e.los && !grund(e.x + e.vx * 32)) e.vx = 0; Ton.spiel('sprung'); } }
    else if (e.st === 'haut') { falle(e); e.x += e.vx; if (!e.biss && ad < 34 && P.y > e.y - 34 && P.y - 88 < e.y && aua(A.dmg, e.x)) { e.biss = 1; Ton.spiel('klirr'); } if (e.boden && e.t > 3) { e.st = 'ruht'; e.t = 0; e.vx = 0; e.biss = 0; staub(e.x, e.y, 6); Ton.spiel('schwer'); } }
    else { falle(e); if (e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = rnd(50, 110); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 26, R - 26);
  },
  taube(e, A, d, ad, L, R) { // fliegt über die Figur hinweg und lässt einen heißen Brief fallen
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    if (e.st === 'geht') { e.fl ||= sign(d) || 1; const z = klemm(P.x + e.fl * 120, L + 30, R - 30); e.x += klemm((z - e.x) * .05, -A.v, A.v); if (abs(z - e.x) < 14) e.fl = -e.fl; e.f = e.fl; e.y += klemm((74 + sin(e.anim * .07 + e.ph) * 12 - e.y) * .06, -1.8, 1.8); if (e.da && --e.warte <= 0 && ad < 40 && P.st !== 'ko') { e.st = 'haut'; e.t = 0; Ton.spiel('warn'); } }
    else { e.x += e.f * .7; if (e.t === 12) { BOESE({ k: 'eilbrief', kaputt: 1, x: e.x, y: e.y + 16, vx: e.f * .5, vy: .4, T: 170, dmg: A.dmg }); Ton.spiel('blatt'); } if (e.t > 34) { e.st = 'geht'; e.t = 0; e.warte = rnd(70, 120); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  }
});
{ const alt = tier4Bild; tier4Bild = e => { // Bilder der neuen Gegner
  if (e.k === 'taube') return e.st === 'haut' ? hin(T4.taubeA, e.t, 14) : zyk(T4.taube, e.anim, 22); if (e.k !== 'paket') return alt(e);
  const F = T4.paketA; if (e.los && !e.wach) return F[0]; if (e.st === 'holt') return F[Math.min(2, e.t >> 3)]; if (e.st === 'haut') return F[e.t < 5 ? 4 : 5]; if (e.st === 'ruht') return F[e.t < 26 ? 1 : 0]; return abs(e.vx) > .2 ? zyk(T4.paket, e.anim, 28) : F[0]; }; }
{ const alt = dunkelZug; dunkelZug = (e, A, d, wut, L, R) => {
  if (e.n === 'briefe') { const a = Math.atan2(P.y - 44 - (e.y - 60), P.x - e.x); for (let i = -1; i <= (wut ? 2 : 1); i++) BOESE({ k: 'briefpfeil', kaputt: 1, x: e.x + e.f * 34, y: e.y - 60, vx: cos(a + i * .24) * 5.4, vy: sin(a + i * .24) * 5.4, T: 120, dmg: 10 }); Ton.spiel('blatt'); Ton.spiel('schwung'); return true; }
  if (e.n === 'durchschlag') { for (const o of wut ? [90, -90, 180] : [90, -90]) BOESE({ k: 'abzug', x: klemm(P.x + o, L + 24, R - 24), y: GY, f: -sign(o), warte: 42 + abs(o) * .06, T: 40, dmg: 12 }); Ton.spiel('wandel'); return true; }
  return alt(e, A, d, wut, L, R); }; }

/* ---------- Geschosse ---------- */
const umschlag = (x, y, w, z = 1, rot = 0) => { C.save(); C.translate(x, y); C.rotate(w); C.scale(z, z); C.fillStyle = '#2a2024'; C.fillRect(-11, -8, 22, 16); C.fillStyle = rot ? '#ffd8b0' : '#efe4c8'; C.fillRect(-10, -7, 20, 14); C.strokeStyle = '#a89674'; C.lineWidth = 1; C.beginPath(); C.moveTo(-10, -7); C.lineTo(0, 1); C.lineTo(10, -7); C.stroke(); C.fillStyle = '#c0242e'; C.beginPath(); C.arc(0, 1, 2.6, 0, 7); C.fill(); C.restore(); };
Object.assign(FLUG2, {
  eilbrief(s) { s.vy = Math.min(3.4, s.vy + .06); s.x += s.vx + sin(s.t * .12) * .8; s.y += s.vy; if (nah(s, 13, s.y - 7, s.y + 7) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 6 && grund(s.x)) { s.t = s.T; Ton.spiel('klirrtopf'); wackel(2); papier(s.x, GY - 8, 4); BOESE({ k: 'lache', x: s.x, y: GY, T: 60, dmg: 7, c: '#ff8a3a' }); } return true; },
  briefpfeil(s) { s.x += s.vx; s.y += s.vy; if (nah(s, 14, s.y - 7, s.y + 7) && aua(s.dmg, s.x) || s.y > GY - 3 && grund(s.x)) { s.t = s.T; papier(s.x, s.y, 3); } return true; },
  abzug(s) { // ein blauer Durchschlag von Nummer Neun taucht auf und sticht zu
    if (s.warte > 0) { s.warte--; s.t = 0; return true; } if (s.t === 1) Ton.spiel('schwung'); if (s.t < 14) s.x += s.f * 7; if (s.t < 16 && !s.traf && abs(P.x - s.x) < 44 && P.y > GY - 56 && aua(s.dmg, s.x)) s.traf = 1; return true; },
  paketfall(s) { if (s.warte > 0) { s.warte--; s.t = 0; return true; } s.vy += .36; s.y += s.vy; if (nah(s, 24, s.y - 16, s.y + 16) && aua(s.dmg, s.x)) s.t = s.T; if (s.y > GY - 16 && grund(s.x)) s.t = s.T; if (s.t >= s.T) { papier(s.x, GY - 12, 5); staub(s.x, GY, 6); Ton.spiel('klirrtopf'); wackel(3); } return true; }
});
Object.assign(MAL2, {
  eilbrief(s) { umschlag(s.x, s.y, sin(s.t * .12) * .5, 1, s.t % 10 < 5); }, briefpfeil(s) { for (let i = 1; i < 4; i++) { C.globalAlpha = .3 - i * .07; C.fillStyle = '#aab8ff'; C.fillRect(s.x - s.vx * i * 2.4 - 5, s.y - s.vy * i * 2.4 - 1, 10, 3); } C.globalAlpha = 1; umschlag(s.x, s.y, Math.atan2(s.vy, s.vx), .9); },
  abzug(s) { const B = BILDER.neun, r = s.warte > 0 ? SF(B.a, -Math.min(1, (46 - Math.min(46, s.warte)) / 20)) : SF(B.a, Math.min(3, s.t * .25)), a = s.warte > 0 ? .18 + .3 * (1 - s.warte / 50) + (s.warte % 8 < 4 ? .1 : 0) : .75 * Math.min(1, (s.T - s.t) / 14); bild('neun', r, s.x, GY, s.f, a, '#6a7ae0'); bild('neun', r, s.x, GY, s.f, a * .6); if (s.warte > 0) warnung(s.f > 0 ? s.x : s.x - 120, GY - 50, 120, 48); },
  paketfall(s) { if (s.warte > 0) { if (s.warte < 40) warnung(s.x - 24, GY - 12, 48, 14); return; } teil('paketberg2', s.x, s.y + 28); }
});

/* ---------- Rohrpost ---------- */
function rohrStart() { G.rohrweg = (V.ROHR || []).map(r => ({ ...r, voll: 0 })); }
function rohrTick() {
  if (!V.ROHR) return; if (G.rohrFuer !== V.n || !G.rohrweg) { G.rohrFuer = V.n; rohrStart(); } if (G.lock || G.boss) return;
  for (const r of G.rohrweg) { if (r.zu) continue; for (const p of TRUPP) if (!p.raus && p.boden && p.y > GY - 6 && abs(p.x - r.x) < 13 && ['frei', 'schlag'].includes(p.st)) { G.cut = { k: 'rohr', t: 0, r, von: p.x, T: 26 + klemm(abs(r.z - r.x) / 11, 24, 62) }; loslassen(); Ton.spiel('husch'); Ton.spiel('schwung'); for (const q of TRUPP) { q.vx = 0; q.st = q.st === 'ko' ? 'ko' : 'frei'; } G.shots = G.shots.filter(s => s.von === 'gut'); return; } }
}
function rohrSchnitt(c) { // die Figuren sausen durch das Rohr, die Kamera fährt mit
  const { r, t, T } = { r: c.r, t: c.t, T: c.T }, k = klemm((t - 18) / (T - 26), 0, 1), e = k * k * (3 - 2 * k); c.x = r.x + (r.z - r.x) * e; G.camx += (klemm(c.x - W / 2, 0, LEN - W) - G.camx) * (t < 18 ? .1 : .3); G.camy += -G.camy * .1;
  if (t % 7 === 0 && t > 14 && t < T - 6) Ton.spiel('klirr'); if (t === 14) wackel(3);
  if (t >= T) { G.cut = null; TRUPP.forEach((p, i) => { if (p.raus) return; p.x = p.safe = r.z + (i ? -26 : 0); p.y = GY - 84; p.vy = 1; p.boden = false; p.f = 1; p.inv = Math.max(p.inv, 40); }); Ton.spiel('sprung'); papier(r.z, GY - 80, 9); vergessen(); for (const f of G.foes) if (f.los && abs(f.x - r.z) < 60) f.x += 90;
    if (r.falsch) { r.voll++; if (r.voll > 1) { r.zu = 1; sag('Außer Betrieb', 'Das Rohr gibt auf. Geh einfach vorbei.'); } else sag('Unzustellbar', 'Zurück an den Absender'); } else sag('Zugestellt', 'Bitte quittieren Sie den Empfang'); }
}
function rohrBild(cx) { // Rohre hängen von der Decke, die Lampe zeigt, wohin die Reise geht
  if (!V.ROHR) return; const im = x => x > cx - 90 && x < cx + W + 90; for (const r of G.rohrweg || []) { const z = G.cut?.k === 'rohr' && G.cut.r === r && G.cut.t < 20 ? (G.t % 4 < 2 ? 1 : -1) : 0;
    if (im(r.x)) { teil('rohrmund', r.x + z, GY + 2); const c = r.zu ? '#3a3440' : r.falsch ? '#ff3a4a' : '#7aff9a'; C.fillStyle = '#1a1014'; C.fillRect(r.x - 7, GY - 132, 14, 14); C.fillStyle = c; C.beginPath(); C.arc(r.x, GY - 125, 5, 0, 7); C.fill(); if (!r.zu && G.t % 50 < 30) { C.globalAlpha = .25; C.beginPath(); C.arc(r.x, GY - 125, 11, 0, 7); C.fill(); C.globalAlpha = 1; } if (!r.zu) for (let i = 0; i < 4; i++) { const q = (G.t * .9 + i * 17) % 66; C.globalAlpha = .5 * (q / 66); C.fillStyle = '#fff2cc'; C.fillRect(r.x - 9 + (i * 13) % 19, GY - 4 - q, 1, 7); } C.globalAlpha = 1; }
    if (!r.falsch && im(r.z)) teil('rohrmund', r.z, GY + 2); const a = Math.min(r.x, r.z), b = Math.max(r.x, r.z); if (!r.falsch) { const l = Math.max(a, cx - 20), q = Math.min(b, cx + W + 20); if (q > l) { C.fillStyle = '#2a1a14'; C.fillRect(l, -29, q - l, 34); C.fillStyle = '#80562a'; C.fillRect(l, -27, q - l, 30); C.fillStyle = '#c89a4a'; C.fillRect(l, -23, q - l, 5); C.fillStyle = '#d8a448'; for (let x = Math.ceil(l / 60) * 60; x < q; x += 60) C.fillRect(x, -29, 7, 34); C.fillStyle = '#9ab8a8'; for (let x = Math.ceil(l / 120) * 120 + 30; x < q; x += 120) { C.fillRect(x, -20, 34, 14); } } } }
}
function rohrFahrt() { // Figuren im Rohr
  const c = G.cut, r = c.r, t = c.t; TRUPP.forEach((p, i) => { if (p.raus) return; const B = BILDER[p.held], k = klemm((t - i * 3) / 14, 0, 1); if (t < 18) { const x = p.x + (r.x - p.x) * k, y = GY - k * k * 150; C.save(); C.beginPath(); C.rect(r.x - 60, GY - 84, 120, 90); C.clip(); bild(p.held, B.luft[1], x, y, p.f); C.restore(); } });
  if (t >= 18 && t < c.T) { C.fillStyle = '#fff2cc'; for (let i = 0; i < 5; i++) { C.globalAlpha = .8 - i * .15; C.fillRect(c.x - sign(r.z - r.x) * i * 14 - 8, -17, 16, 8); } C.globalAlpha = 1; if (r.falsch) { C.globalAlpha = .7; C.fillStyle = '#ffd8b0'; C.fillRect(c.x - 5, 30, 10, 4); C.globalAlpha = 1; } }
}

/* ---------- Skolendor ---------- */
const STANDL = stand('laeufer');
BOSSE.laeufer = { name: 'SKOLENDOR', kurz: 'Skolendor', hp: 3900, y: STANDL, w: 80, folge: ['rohrjagd', 'stoss', 'paketregen', 'trampeln', 'eilpost', 'stoss'], hilfe: 'taube' };
const AMTBOSS = { laeufer(B, L, R, s, T, mitte, zu, beruehrt) {
  const wild = (a, c) => B.wut ? a : c, yB = STANDL, muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.bild = 'stun'; B.unten = false; B.rohr = null; }, drehZu = () => { B.f = sign(P.x - B.x) || B.f; }, geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return !B.lauf; };
  B.lauf = false; B.bild = null; if (B.st === 'auftritt') { B.f = -1; geh(R - 104, 2.4); if (T > 115) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += (yB - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffcf6a', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  if (T === 1) { B.zahl = 0; B.z0 = 0; B.phase = 0; } const u = T - B.z0; if (B.st !== 'rohrjagd') B.y += (yB - B.y) * .3;
  if (B.st === 'rohrjagd') { // verschwindet in der Wand und schießt aus einem der vier Rohre quer durch den Raum
    if (!B.phase) { if (T === 1) B.f = B.x > mitte ? 1 : -1; B.x += B.f * 7; B.lauf = true; if (T % 4 === 0) staub(B.x, GY, 3); if (B.x > R + 130 || B.x < L - 130) { B.phase = 1; B.z0 = T; B.unten = true; } }
    else if (B.phase === 1) { if (u === 6) { const f = Math.random() < .5 ? 1 : -1, hoch = Math.random() < .5; B.rohr = { f, hoch }; B.f = f; B.x = f > 0 ? L - 130 : R + 130; B.y = hoch ? GY - 118 : GY - 22; Ton.spiel('warn'); } if (u > 6 && u % 6 === 0) { wackel(1); G.fx.push({ k: 'zettel', x: B.f > 0 ? L + 14 : R - 14, y: B.y, vx: B.f * rnd(1, 3), vy: rnd(-1, 1), g: .05, ph: 0, t: 0, T: 26 }); } if (u > 50 / s) { B.phase = 2; B.unten = false; B.z0 = T; Ton.spiel('husch'); Ton.spiel('schwer'); } }
    else if (B.phase === 2) { B.bild = 'rohr'; B.x += B.f * 10.5 * s; if (T % 3 === 0) papier(B.x - B.f * 60, B.y, 1); if (abs(P.x - B.x) < 96 && P.y > B.y - 12 && P.y - 84 < B.y + 14) aua(15, B.x, 4); if (B.x > R + 130 && B.f > 0 || B.x < L - 130 && B.f < 0) { B.unten = true; B.rohr = null; if (++B.zahl >= wild(4, 3)) { B.x = B.f > 0 ? L - 90 : R + 90; B.y = yB; B.unten = false; B.phase = 3; B.z0 = T; } else { B.phase = 1; B.z0 = T; } }  }
    if (B.phase === 3) { B.bild = null; if (geh(B.f > 0 ? L + 100 : R - 100, 5)) muede(150); }
  } else if (B.st === 'stoss') { // bäumt sich auf und stößt mit den Klauen vor
    if (!B.phase) { drehZu(); if (geh(klemm(P.x - B.f * 132, L + 80, R - 80), 3.6 * s) || u > 60) { B.phase = 1; B.z0 = T; drehZu(); Ton.spiel('warn'); } } else if (u < 30 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (u < 30 / s + 1) { Ton.spiel('schwer'); wackel(4); } if (u < 30 / s + 9) { B.x = klemm(B.x + B.f * 7, L + 60, R - 60); const a = (P.x - B.x) * B.f; if (a > -40 && a < 112 && P.y > B.y - 40) aua(16, B.x, 4); } if (u > 30 / s + 24) { B.z0 = T; B.phase = 0; if (++B.zahl >= wild(4, 3)) muede(110); } }
  } else if (B.st === 'trampeln') { // hundert Beine im Takt: Wellen laufen in beide Richtungen, danach ein Ansturm
    geh(mitte, 4.6); if (!B.lauf) drehZu(); const q = T - 34, n = Math.floor(q / 30); if (q > 0) { if (n >= wild(6, 5)) return muede(120); B.lauf = true; if (q % 30 < 18) B.bild = 'holt'; if (q % 30 === 4) Ton.spiel('warn'); if (q % 30 === 20) { wackel(5); Ton.spiel('wumms'); for (const f of n % 3 === 2 ? [1, -1] : [n % 2 ? 1 : -1]) BOESE({ k: 'welle', x: B.x + f * 60, y: GY, vx: f * 4.2 * s, T: 80, c: '#ffcf6a' }); } }
  } else if (B.st === 'paketregen') { // Pakete fallen aus den Rohren, eine Lücke wandert mit
    geh(P.x < mitte ? R - 84 : L + 84, 4.4); if (!B.lauf) drehZu(); const q = T - 40; if (q > 0) { B.bild = 'holt'; if (q % 70 === 1) { const n = Math.floor(q / 70); if (n >= wild(4, 3)) return muede(110); if (!n) B.l = Math.floor(rnd(1, 6)); else B.l = klemm(B.l + wahl([-2, -1, 1, 2]), 0, 6); Ton.spiel('warn'); for (let i = 0; i < 8; i++) if (i !== B.l && i !== B.l + 1) BOESE({ k: 'paketfall', x: L + 30 + i * 60, y: -40, vy: 1, warte: 40 + (i * 5) % 9, T: 200, dmg: 13 }); } }
  } else if (B.st === 'eilpost') { // spuckt Briefe im Fächer
    if (T < 36) geh(P.x < mitte ? R - 96 : L + 96, 4.6); else { drehZu(); const q = T - 36, i = q % 46; B.bild = i < 26 ? 'holt' : 'hieb'; if (i === 2) Ton.spiel('warn'); if (i === 26) { const n = Math.floor(q / 46), a = Math.atan2(P.y - 40 - (B.y - 60), P.x - B.x - B.f * 60); for (let j = -2; j <= 2; j++) BOESE({ k: 'briefpfeil', kaputt: 1, x: B.x + B.f * 60, y: B.y - 40, vx: cos(a + j * .2 + n % 2 * .1) * 4.8, vy: sin(a + j * .2 + n % 2 * .1) * 4.8, T: 140, dmg: 11 }); Ton.spiel('blatt'); Ton.spiel('schuss'); } if (q > wild(5, 4) * 46) muede(100); }
  }
} };
{ const alt = amtTick; amtTick = (B, ...a) => AMTBOSS[V.boss] ? AMTBOSS[V.boss](B, ...a) : alt(B, ...a); }
function postArena(B) { // vier Rohröffnungen in den Wänden der Arena
  for (const f of [1, -1]) for (const hoch of [0, 1]) { const x = f > 0 ? BOSSX + 6 : BOSSX + W - 6, y = hoch ? GY - 118 : GY - 24, an = B.rohr && B.rohr.f === f && !!B.rohr.hoch === !!hoch && B.phase === 1, z = an ? (G.t % 4 < 2 ? 2 : -2) : 0; for (const [r, c] of [[34, '#2a1a14'], [32, '#80562a'], [28, '#d8a448'], [23, '#80562a'], [20, '#120c10']]) { C.fillStyle = c; C.beginPath(); C.ellipse(x + z, y, r * .5, r, 0, 0, 7); C.fill(); } if (an) { C.globalAlpha = .4 + .3 * sin(G.t * .5); C.fillStyle = '#ff4a3a'; C.beginPath(); C.ellipse(x + z, y, 10, 20, 0, 0, 7); C.fill(); C.globalAlpha = 1; warnung(BOSSX, y - 14, W, 28); } }
}

/* ---------- Die Szenen ---------- */
Object.assign(SZENEN, {
  l17: { titel: 'Nicht angetroffen', level: 17, z: [
    ['', 'Kaya drückt die Klinke. Hinter der Tür steht niemand. Auf dem Boden liegt ein Zettel.', 'offen'],
    ['ren', '„Wir haben Sie leider nicht angetroffen. Ihre Sendung liegt in der Poststelle bereit.“', 'zettel'], ['bero', 'Wir standen doch direkt davor!', 'zettel'], ['mika', 'Da ist noch eine Unterschrift.', 'zettel'], ['kaya', 'Suri.', 'zettel'],
    ['suri', 'Ich habe das nicht geschrieben.'], ['kaya', 'Wir glauben dir.'], ['', 'Niemand sieht sie dabei an.'], ['suri', 'Dann holen wir jetzt diese Sendung.']] },
  briefe: { titel: 'Unzustellbar', level: 17, z: [
    ['ren', 'Hier. Tausende Briefe. Alle zurückgeschickt. „Empfänger unbekannt.“'], ['mika', 'An wen?'], ['ren', 'An uns.'],
    ['bero', '„Lieber Bero, du hast heute wieder für neun gedeckt. Danke.“'], ['bero', 'Das war ich also doch?'], ['kaya', 'Weißt du das nicht mehr?'], ['bero', 'Nein.'],
    ['mika', 'Der hier ist von heute. „Ihr lest gerade meinen letzten Brief. Dreht euch bitte nicht um.“'], ['', 'Alle drehen sich um.']] },
  neun_vor: { titel: 'Nummer Neun', level: 17, gegner: 'neun', z: [
    ['neun', 'Endlich. Ich habe so oft geschrieben.'], ['kaya', 'Du trägst Suris Rüstung.'], ['neun', 'Sie trägt meine.'], ['suri', 'Wer bist du?'], ['neun', 'Es dürfen nur acht hinaus. So steht es im Formular. Ihr seid zu acht hinausgegangen. Rechnet nach, wer fehlt.'], ['suri', 'Ich möchte nicht gegen dich kämpfen.'], ['neun', 'Ich weiß. Das wollte ich auch nie.']] },
  neun_nach: { titel: 'Der Durchschlag', level: 17, gegner: 'neun', z: [
    ['', 'Die Maske springt auf. Darunter ist Suris Gesicht.', 'spiegelung'], ['neun', 'Wenn das Amt etwas schreibt, legt es ein blaues Blatt darunter. Dann gibt es alles zweimal.', 'spiegelung'], ['neun', 'Eine von uns ist das Original. Die andere ist der Durchschlag.', 'spiegelung'],
    ['suri', 'Und welche bin ich?', 'spiegelung'], ['neun', 'Das wird noch geprüft. Seit elf Jahren.', 'spiegelung'], ['', 'Als Kaya nach ihr greift, hält sie nur noch blaues Papier in der Hand.']] },
  nach17: { titel: 'Die Sendung', level: 17, gegner: 'obsidian', z: [
    ['', 'Skolendor legt euch ein Paket vor die Füße. Er wirkt erleichtert.'], ['ren', 'Absender: Zimmer 20. Empfänger: das Licht, draußen.'], ['kaya', 'Mach es auf.'],
    ['', 'Im Paket liegt ein Kristall, nicht größer als eine Faust. Er ist warm.', 'kugel'], ['mika', 'Da bewegt sich etwas.', 'kugel'], ['ren', 'Ein Strand. Und eine Tür ohne Haus.', 'kugel'], ['bero', 'Da sitzen acht Leute am Tisch. Und einer hebt gerade den Kopf.', 'kugel'], ['', 'Bero hebt den Kopf.', 'kugel'],
    ['obsidian', 'Ihr habt geglaubt, der Urkristall sei in eurer Welt zerbrochen.'], ['kaya', 'Ist er das nicht?'], ['obsidian', 'Eure Welt war in ihm.'], ['suri', 'Dann sind wir nie draußen gewesen.'], ['obsidian', 'Nein. Aber jetzt steht die Tür offen. Und es sind schon Dinge hereingekommen.'],
    ['', 'Suri sieht auf ihre Hand. An den Fingerspitzen ist sie blau.', 'hand'], ['', 'Fortsetzung folgt', 'hand']] }
});
Object.assign(SZBILD, {
  offen(x, t, Z) { raum(x, '#0a0a0e', '#1a1614', '#120e0c'); const g = x.createRadialGradient(240, 120, 10, 240, 120, 190); g.addColorStop(0, '#ffe0a0aa'); g.addColorStop(1, '#ffe0a000'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.fillStyle = '#1c1014'; x.fillRect(196, 34, 88, 158); x.fillStyle = '#ffeec0'; x.fillRect(203, 41, 74, 151); x.fillStyle = '#e0b870'; for (let i = 0; i < 6; i++) x.fillRect(203 + i * 6, 41 + i * 9, 74 - i * 12, 1); x.fillStyle = '#6e4630'; x.beginPath(); x.moveTo(203, 41); x.lineTo(168, 26); x.lineTo(168, 210); x.lineTo(203, 192); x.fill(); x.fillStyle = '#462c24'; x.fillRect(176, 56, 18, 48); x.fillRect(176, 118, 18, 56); x.fillStyle = '#ffe9b0'; x.globalAlpha = .25; x.beginPath(); x.moveTo(203, 192); x.lineTo(277, 192); x.lineTo(340, 240); x.lineTo(140, 240); x.fill(); x.globalAlpha = 1; x.save(); x.translate(240, 212); x.rotate(-.2); x.fillStyle = '#efe4c8'; x.fillRect(-13, -5, 26, 10); x.fillStyle = '#d8303a'; x.fillRect(6, -2, 4, 4); x.restore(); },
  zettel(x, t, Z) { raum(x, '#3a2a1c', '#6a4a30', '#2a1c14'); x.save(); x.translate(240, 104 + sin(Z.an * .03) * 2); x.rotate(.04); x.fillStyle = '#00000055'; x.fillRect(-104, -76, 216, 164); x.fillStyle = '#ffe27a'; x.fillRect(-110, -82, 216, 164); x.fillStyle = '#3a2410'; x.font = '700 12px "Pixelify Sans", monospace'; x.fillText('BENACHRICHTIGUNG', -94, -60); x.font = '10px "Pixelify Sans", monospace'; for (const [i, s] of ['Wir haben Sie nicht angetroffen.', '[x] Sie waren nicht da.', '[x] Sie waren da.', '[ ] Es gibt Sie nicht.', '', 'Abholung: gestern'].entries()) x.fillText(s, -94, -38 + i * 15); x.font = 'italic 15px "Pixelify Sans", monospace'; x.fillStyle = '#3a4ac0'; x.fillText('Suri', 44, 62); x.fillRect(38, 66, 54, 1); x.restore(); },
  spiegelung(x, t, Z) { raum(x, '#141624', '#2c3050', '#10121c'); const g = x.createLinearGradient(236, 0, 244, 0); g.addColorStop(0, '#7a8ae000'); g.addColorStop(.5, '#c8d4ffcc'); g.addColorStop(1, '#7a8ae000'); x.fillStyle = g; x.fillRect(230, 0, 20, 210); for (let i = 0; i < 18; i++) { x.globalAlpha = .3; x.fillStyle = i % 2 ? '#aab8ff' : '#efe4c8'; const q = (i * 67 + Z.an * .4) % 230; x.fillRect((i * 97) % W, q, 8, 5); } x.globalAlpha = 1; Z.vorn = 'spiegelung'; },
  kugel(x, t, Z) { // der Kristall und die Welt darin
    raum(x, '#1a1218', '#3a2824', '#1c1412'); const p = 1 + .015 * sin(Z.an * .05), g = x.createRadialGradient(240, 104, 20, 240, 104, 150); g.addColorStop(0, '#ffd8a066'); g.addColorStop(1, '#ffd8a000'); x.fillStyle = g; x.fillRect(0, 0, W, H); x.save(); x.translate(240, 104); x.scale(p, p); const K6 = [[0, -92], [62, -52], [66, 34], [0, 92], [-66, 34], [-62, -52]]; x.beginPath(); K6.forEach(([a, b], i) => i ? x.lineTo(a, b) : x.moveTo(a, b)); x.closePath(); x.save(); x.clip(); x.fillStyle = '#8ab0c8'; x.fillRect(-70, -95, 140, 190); x.fillStyle = '#e8c0a0'; x.fillRect(-70, -34, 140, 34); x.fillStyle = '#4a7a90'; x.fillRect(-70, 0, 140, 20); x.fillStyle = '#d8b884'; x.fillRect(-70, 20, 140, 80); x.fillStyle = '#5a3828'; x.fillRect(26, -2, 16, 32); x.fillStyle = '#ffeec0'; x.fillRect(29, 1, 10, 29); x.fillStyle = '#5a3828'; x.fillRect(-48, 44, 66, 4); for (let i = 0; i < 9; i++) { if (i === 4) continue; const k = [...TEAM, 'rost', 'gift', 'blut'][i > 4 ? i - 1 : i]; x.fillStyle = HELD[k]?.c || '#888'; const h = i === 3 && t > 60 && Z.i > 5 ? 3 : 0; x.fillRect(-47 + i * 7, 32 - h, 5, 12 + h); x.fillStyle = '#f0d0b0'; x.fillRect(-46 + i * 7, 28 - h, 3, 4); } x.restore(); x.strokeStyle = '#ffffff'; x.lineWidth = 3; x.globalAlpha = .85; x.stroke(); x.globalAlpha = .35; x.lineWidth = 1.5; for (const [a, b, c, d] of [[-62, -52, 0, -24], [62, -52, 0, -24], [0, -24, 0, 92], [0, -92, 0, -24]]) { x.beginPath(); x.moveTo(a, b); x.lineTo(c, d); x.stroke(); } x.globalAlpha = .22; x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(-62, -52); x.lineTo(0, -92); x.lineTo(0, -24); x.fill(); x.restore(); x.globalAlpha = 1; },
  hand(x, t, Z) { raum(x, '#0c0e18', '#1c2034', '#0a0c14'); const k = klemm(t / 160, 0, 1); x.save(); x.translate(240, 190); x.rotate(-.12); x.fillStyle = '#4c6a88'; x.fillRect(-24, -20, 48, 70); x.fillStyle = '#e8eef4'; x.fillRect(-28, -30, 56, 26); x.fillStyle = '#52ff9e'; x.fillRect(-28, -18, 56, 3); const F_ = [[-30, -88, 11, 34, -.18], [-14, -106, 12, 48, -.05], [2, -110, 12, 52, .03], [18, -100, 11, 44, .12]]; x.fillStyle = '#e8c4a4'; x.fillRect(-30, -74, 60, 48); x.save(); x.translate(34, -44); x.rotate(.7); x.fillRect(-6, -30, 13, 36); x.fillStyle = '#5a6ae0'; x.globalAlpha = k * .8; x.fillRect(-6, -30, 13, 14 * k); x.globalAlpha = 1; x.restore(); for (const [a, b, w, h, r] of F_) { x.save(); x.translate(a + w / 2, b + h); x.rotate(r); x.fillStyle = '#e8c4a4'; x.fillRect(-w / 2, -h, w, h + 4); x.fillStyle = '#c89a80'; x.fillRect(-w / 2, -h * .5, w, 1); const n = Math.round(h * .62 * k); for (let i = 0; i < n; i += 2) { x.globalAlpha = (1 - i / (h * .7)) * .95; x.fillStyle = '#4a5ae0'; x.fillRect(-w / 2, -h + i, w, 2); } x.globalAlpha = 1; x.restore(); } x.restore(); }
});
{ const alt = amtSzeneVorn; amtSzeneVorn = Z => { alt(Z); if (Z.vorn === 'spiegelung' && Z.bild === 'spiegelung') { const r = zyk(BILDER.suri.idle, Z.an, 60), s = 1.0; schatten2(176, 200); schatten2(304, 200); bild('suri', r, 176, 200, 1); bild('neun', zyk(BILDER.neun.idle, Z.an, 60), 304, 200, -1); } }; }
Object.assign(window.LG, { rohrTick });
