/* Light Force – Spielablauf. Level stehen in level.js, Bilder kommen aus quellen/bauen.py. */
'use strict';
const W = 480, H = 270, GY = 228, $ = id => document.getElementById(id), cv = $('cv'), C = cv.getContext('2d', { alpha: false });
const PI = Math.PI, abs = Math.abs, sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), klemm = (v, a, b) => v < a ? a : v > b ? b : v, wahl = a => a[Math.floor(Math.random() * a.length)];
const RUHIG = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Figuren ---------- */
// zeit: ausholen, schwingen, treffen, erholen (in Sechzigstelsekunden); weit: Reichweite nach vorn, hint: nach hinten
const HELD = {
  kaya: { name: 'KAYA', waffe: 'Morgenstern', art: 'Weite Schwünge gegen viele', c: '#ff5a5a', g: '#ffb03a', v: 2.6, weit: 106, hint: 46, R: 100, dick: 13, zeit: [6, 3, 6, 9], dmg: [11, 12, 19], kraft: 'Sternenwirbel' },
  ren: { name: 'REN', waffe: 'Doppelschwerter', art: 'Schnellste Schlagfolgen', c: '#3fe0cf', g: '#b8ff5a', v: 3.1, weit: 82, hint: 10, R: 80, dick: 12, zeit: [2, 2, 4, 5], dmg: [8, 8, 14], kraft: 'Blitzschnitt' },
  mika: { name: 'MIKA', waffe: 'Speer', art: 'Größte Reichweite', c: '#b98aff', g: '#ff7ae0', v: 2.7, weit: 118, hint: 0, R: 104, dick: 9, zeit: [5, 2, 6, 8], dmg: [11, 12, 18], kraft: 'Lichtlanze' },
  bero: { name: 'BERO', waffe: 'Streitaxt', art: 'Langsam, bricht Deckung', c: '#ffc24a', g: '#5ae8ff', v: 2.1, weit: 90, hint: 12, R: 88, dick: 20, zeit: [10, 3, 7, 12], dmg: [20, 22, 34], kraft: 'Beben' },
  suri: { name: 'SURI', waffe: 'Doppelgleve', art: 'Wirbelt durch die Luft', c: '#f4fbff', g: '#52ff9e', v: 2.9, weit: 94, hint: 30, R: 92, dick: 11, zeit: [4, 2, 5, 6], dmg: [9, 10, 16], kraft: 'Glevenflug' }
};
const TEAM = Object.keys(HELD); // die fünf vom Anfang; bekehrte Ranger kommen in region3.js dazu
const team = () => [...TEAM, ...Object.keys(VERB).filter(k => istFrei(VERB[k]))];
const ART = { // h: Trefferhöhe, fest: bleibt am Platz und zählt nicht für Wellen, tier: Bild aus tiere.png
  fahl: { name: 'Fahlklinge', hp: 62, v: 1.5, nah: 66, weit: 80, wind: 26, hit: 7, rec: 30, dmg: 9 },
  stecher: { name: 'Fahlstecher', hp: 54, v: 1.35, nah: 104, weit: 112, wind: 32, hit: 7, rec: 34, dmg: 11 },
  schleuder: { name: 'Fahlschleuder', hp: 66, v: 1.2, nah: 150, weit: 118, wind: 34, hit: 9, rec: 40, dmg: 12, wurf: 1 },
  wirbler: { name: 'Fahlwirbler', hp: 50, v: 1.9, nah: 120, weit: 84, wind: 22, hit: 6, rec: 38, dmg: 10, sprung: 1 },
  brecher: { name: 'Schildbrecher', hp: 420, v: 1.05, nah: 84, weit: 106, wind: 42, hit: 9, rec: 52, dmg: 17, stark: 1 },
  qualle: { name: 'Fahlqualle', hp: 24, v: 1, dmg: 8, flug: 1, h: 48 },
  igel: { name: 'Igelfisch', hp: 12, v: 1.1, dmg: 15, flug: 1, h: 44, tier: 1 },
  manta: { name: 'Kapselträger', hp: 26, v: 1.2, dmg: 0, flug: 1, h: 60, tier: 1, fest: 1 },
  krebs: { name: 'Panzerkrebs', hp: 46, v: 1.8, nah: 46, weit: 60, wind: 22, hit: 8, rec: 34, dmg: 10, h: 36, tier: 1 },
  muraene: { name: 'Muräne', hp: 40, dmg: 14, h: 96, tier: 1, fest: 1 },
  stern: { name: 'Rollstern', hp: 38, v: 4.2, dmg: 11, h: 56, tier: 1 },
  fass: { name: 'Fassläufer', hp: 74, v: .8, dmg: 11, h: 48, tier: 1 },
  mine: { name: 'Treibmine', hp: 8, dmg: 15, h: 44, tier: 1, fest: 1, flug: 1 },
  pferd: { name: 'Glutpferd', hp: 46, v: 1.3, dmg: 10, h: 66, tier: 1, flug: 1 },
  schnecke: { name: 'Kegelschnecke', hp: 44, dmg: 9, h: 42, tier: 1, fest: 1 }
};
// Waffen zum Einsammeln: der Begleiter feuert bei jedem Schlag mit, drei Stufen
const WAFFE = {
  rot: { name: 'Glutwelle', c: '#ff5a3a', hell: '#ffd0a0', takt: 16 }, blau: { name: 'Prallstrahl', c: '#3aa0ff', hell: '#d8f4ff', takt: 15 },
  gelb: { name: 'Bodenfunken', c: '#ffc828', hell: '#fff8d0', takt: 17 }, gruen: { name: 'Suchfische', c: '#4ae070', hell: '#e0ffe0', takt: 20 }
};

/* ---------- Level ---------- */
let V, LEN, BOSSX, SEG, PLAT, DEKO, DINGE, KAMPF, LOSE, TIPP, FEDER, GEFAHR;
function ebene(n) { V = LEVEL[n]; ({ LEN, BOSSX, SEG, PLAT, DEKO, DINGE, KAMPF, LOSE, TIPP, FEDER, GEFAHR = [] } = V); }
// Jede Figur ruft die Maschine ihres Tieres: Kaya Hammrak, Ren Fangor, Mika Narvox, Bero Krabrok, Suri Mantaris, in der Wüste zuerst die Maschine aus Region 2
const LAB = { an: false }; // Entwickler-Optionen, siehe labor.js
const CODES = { 1: ['ewig', 'Unsterblichkeit'], 2: ['schweb', 'Schweben'], 3: ['kraft', 'Unendliche Kraft'], 4: ['ruest', () => 'Rüstung mit ' + (touch ? 'der Taste Rüstung' : G.koop ? 'E oder U' : 'R')], 5: ['ruf', 'Kolox jederzeit'] }, CODE = { ewig: false, schweb: false, kraft: false, ruest: false, ruf: false }, codeName = ([, n]) => n.call ? n() : n; // Codes aus dem Pausenmenü, gelten bis zum Neuladen der Seite
const ewig = () => CODE.ewig || LAB.an && LAB.heil;
const befreit = {}, istFrei = n => !!LEVEL[n] && (LAB.an || !!befreit[n] || +Ton.lies('lg-zeit' + n, 0) > 0);
const region = n => Math.ceil(n / 5), kolox = n => HELD[TEAM[(n - 1) % 5]]; // jede Figur hat je Region eine Maschine
const rufbar = () => { if (LAB.an && LAB.ruf) return LAB.ruf; const n = TEAM.indexOf(HELD[G.held].pate || G.held) + 1; for (const q of V.n > 20 ? [20, 15, 10, 5, 0] : V.n > 15 ? [15, 10, 5, 0] : V.n > 10 ? [10, 5, 0] : V.n > 5 ? [5, 0, 10] : [0, 5, 10]) if (n && istFrei(n + q)) return n + q; for (let i = LEVEL.length - 1; i > 0; i--) if (istFrei(i)) return i; return CODE.ruf && n ? n === V.n ? n % 5 + 1 : n : 0; }, rufVoll = () => CODE.ruf || G.energie >= 300; // mit Code 5 kommt notfalls auch ein noch nicht befreiter Kolox

/* ---------- Bilder ---------- */
const IMG = {}, FARB = new Map(), HD = 2; // Bilder haben zwei Bildpunkte je Spielpunkt, BILDER rechnet in Spielpunkten
const EINFACH = /^himmel/; // diese Bilder liegen in einfacher Auflösung vor
const LADEN = {}, lade = n => LADEN[n] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => { i.hd = EINFACH.test(n) ? 1 : HD; IMG[n] = i; ok(i); }; i.onerror = e => { delete LADEN[n]; no(e); }; i.src = 'bilder/' + n + '.png'; });
let K = 2; // Punkte der Zeichenfläche je Spielpunkt, folgt der Anzeigegröße
const R = v => Math.round(v * K) / K;
function groesse(max = 4) { const b = cv.clientWidth * (devicePixelRatio || 1), k = Math.min(max, b > 1300 ? 4 : 2); if (cv.width !== W * k) { K = k; cv.width = W * k; cv.height = H * k; } C.setTransform(K, 0, 0, K, 0, 0); C.imageSmoothingEnabled = false; }
function zb(ctx, i, ...a) { // zeichnet mit Maßen in Spielpunkten
  if (!i) return; const h = i.hd || 1; if (a.length === 2) ctx.drawImage(i, a[0], a[1], i.width / h, i.height / h); else if (a.length === 4) ctx.drawImage(i, ...a); else ctx.drawImage(i, a[0] * h, a[1] * h, a[2] * h, a[3] * h, a[4], a[5], a[6], a[7]);
}
function farbe(n, r, c) { // ein einzelnes Bild einfarbig, die letzten 160 bleiben im Speicher
  const k = n + c + r[0] + ',' + r[1]; let q = FARB.get(k); if (q) return q; q = FARB.size > 160 ? FARB.get(FARB.keys().next().value) : document.createElement('canvas'); if (FARB.size > 160) FARB.delete(FARB.keys().next().value);
  q.width = r[2] * HD; q.height = r[3] * HD; q.hd = HD; const x = q.getContext('2d'); x.drawImage(IMG[n], r[0] * HD, r[1] * HD, q.width, q.height, 0, 0, q.width, q.height); x.globalCompositeOperation = 'source-in'; x.fillStyle = c; x.fillRect(0, 0, q.width, q.height); FARB.set(k, q); return q;
}
function bild(n, r, x, y, f = 1, a = 1, c = null, ctx = C) {
  if (!IMG[n]) return; const s = c ? farbe(n, r, c) : IMG[n], u = c ? 0 : r[0], v = c ? 0 : r[1]; x = R(x); y = R(y); if (a < 1) ctx.globalAlpha = Math.max(0, a);
  if (f < 0) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); zb(ctx, s, u, v, r[2], r[3], -r[4], y - r[5], r[2], r[3]); ctx.restore(); if (a < 1) ctx.globalAlpha = 1; }
  else { zb(ctx, s, u, v, r[2], r[3], x - r[4], y - r[5], r[2], r[3]); if (a < 1) ctx.globalAlpha = 1; }
}
const zyk = (F, t, dauer) => F[((Math.floor(t / dauer * F.length) % F.length) + F.length) % F.length]; // Ablauf in Schleife
const hin = (F, t, dauer) => F[klemm(Math.floor(t / dauer * F.length), 0, F.length - 1)]; // einmal durch, letztes Bild bleibt
const SF = (F, p) => F[klemm(Math.round((p + 1) * 3), 0, F.length - 1)]; // Schlag: -1 Stand, 0 ausgeholt, 2 getroffen, 4 Stand
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
// Hiebspur: spitz am Anfang, dick am Ende, drei Töne; sy staucht den Bogen; ab: schon verblasster Anteil
const SPUR = {};
function spur(R, a0, a1, th, col, sy, ab) {
  const key = [R, a0, a1, th, col, sy, ab].join(); if (SPUR[key]) return SPUR[key];
  const S = (2 * R + 4) * HD, q = document.createElement('canvas'); q.width = q.height = S; q.hd = HD; const x = q.getContext('2d'), D = x.createImageData(S, S), c = rgb(col), lo = Math.min(a0, a1);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const dx = i / HD - R - 2, dy = (R + 2 - j / HD) / sy, r = Math.hypot(dx, dy); if (r > R || r < R - th) continue;
    let a = Math.atan2(dy, dx) * 180 / PI; while (a < lo) a += 360; const t = (a - a0) / (a1 - a0); if (t <= ab || t >= 1) continue;
    const inn = R - th * ((t - ab) / (1 - ab)) ** .8 * (1 - ab * .5); if (r <= inn) continue; const k = (r - inn) / (R - inn + .001), w = k > .72 ? .8 : k > .35 ? .25 : 0, o = (j * S + i) * 4;
    if (k <= .35 && (i + j) % 2) continue; for (let n = 0; n < 3; n++) D.data[o + n] = c[n] + (255 - c[n]) * w; D.data[o + 3] = 255;
  }
  x.putImageData(D, 0, 0); return SPUR[key] = q;
}
const BOGEN = { a: [8, -74, 186, 352, .36], b: [12, -68, -84, 64, 1], c: [12, -64, 136, -36, 1], l: [8, -64, 146, -44, 1] };
function hieb(e, n, R, th, col) { const b = BOGEN[n]; G.fx.push({ k: 'spur', e, dx: b[0], dy: b[1], R, a0: b[2], a1: b[3], sy: b[4], th: n === 'a' ? th * 2.6 : th * 1.5, col, f: e.f, t: 0, T: 10 }); }

/* ---------- Eingabe ---------- */
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump', KeyX: 'hit', KeyJ: 'hit', KeyC: 'spec', KeyK: 'spec', KeyV: 'alt', KeyL: 'alt', KeyB: 'ruf', KeyH: 'ruf', KeyN: 'panzer' };
const EIN = [0, 1].map(() => ({ halt: {}, neu: {}, tipp: { k: '', t: 0 } })); // je Person: gehalten, frisch gedrückt (kurz gemerkt), Doppeltipp
const KEYS2 = [{ KeyA: 'left', KeyD: 'right', KeyS: 'down', KeyW: 'jump', Space: 'jump', KeyF: 'hit', KeyG: 'spec', KeyR: 'alt', KeyT: 'ruf', KeyE: 'panzer' },
  { ArrowLeft: 'left', ArrowRight: 'right', ArrowDown: 'down', ArrowUp: 'jump', KeyK: 'hit', KeyL: 'spec', KeyO: 'alt', KeyI: 'ruf', Numpad1: 'hit', Numpad2: 'spec', Numpad3: 'alt', Numpad0: 'ruf', KeyU: 'panzer', Numpad5: 'panzer' }];
let halt = EIN[0].halt, neu = EIN[0].neu; // gehören immer zur Figur P
// // zweimal schnell dieselbe Richtung: ausweichen
const druck = (k, e = EIN[0]) => { const { halt, neu, tipp } = e; if (!halt[k]) { neu[k] = 9; if (k === 'left' || k === 'right') { const t = performance.now(); if (tipp.k === k && t - tipp.t < 270) { neu.dash = 9; tipp.k = ''; } else { tipp.k = k; tipp.t = t; } } } halt[k] = 1; }, los = (k, e = EIN[0]) => { e.halt[k] = 0; };
const taste = c => { if (!G.koop) return [c === 'KeyR' && CODE.ruest ? 'panzer' : KEYS[c], EIN[0]]; const i = KEYS2[0][c] ? 0 : 1; return [KEYS2[i][c], EIN[G.duell || G.mech ? 0 : i]]; }; // den Riesen steuern beide gemeinsam
const frisch = k => { if (neu[k] > 0) { neu[k] = 0; return true; } return false; };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (G.szene && !G.menu) { // Szene: weiter mit jeder Aktionstaste, Esc überspringt
    if (e.code === 'Tab') return; const [k] = taste(e.code), b = document.activeElement; if ((e.code === 'Enter' || e.code === 'Space') && b && b.id === 'szAus') return; if (e.code !== 'KeyP') { e.preventDefault(); if (e.repeat) return; if (e.code === 'Escape') return szeneEnde(); if (e.code === 'Enter' || ['hit', 'jump', 'spec', 'right'].includes(k)) szeneWeiter(); return; }
  }
  if (e.code === 'KeyP' || e.code === 'Escape') { if (!e.repeat) pause(); return; }
  const [k, wem] = taste(e.code); if (!k || G.menu) return; e.preventDefault(); if (!e.repeat) druck(k, wem);
});
addEventListener('keyup', e => { const [k, wem] = taste(e.code); if (k) los(k, wem); });
const vergessen = () => { for (const e of EIN) for (const k in e.neu) e.neu[k] = 0; };
const loslassen = () => { for (const e of EIN) for (const k in e.halt) e.halt[k] = 0; };
addEventListener('blur', () => { loslassen(); if (!G.menu && G.an) pause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && !G.menu && G.an) pause(); });
let touch = matchMedia('(pointer: coarse)').matches; document.body.classList.toggle('touch', touch);
addEventListener('touchstart', () => { if (!touch) { touch = true; document.body.classList.add('touch'); } }, { passive: true });
{ // Finger dürfen von Taste zu Taste rutschen
  const pad = $('pad'), F = new Map(), zeig = () => pad.querySelectorAll('button').forEach(b => b.classList.toggle('on', !!halt[b.dataset.k]));
  const auf = e => { const b = document.elementFromPoint(e.clientX, e.clientY); return b && pad.contains(b) ? b.dataset.k : null; };
  const setz = (id, k) => { const a = F.get(id); if (a === k) return; F.set(id, k); if (a && ![...F.values()].includes(a)) los(a); if (k) druck(k); zeig(); };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); if (e.target.hasPointerCapture && e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId); setz(e.pointerId, auf(e)); });
  addEventListener('pointermove', e => { if (F.has(e.pointerId)) setz(e.pointerId, auf(e)); });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (F.has(e.pointerId)) { setz(e.pointerId, null); F.delete(e.pointerId); } });
  pad.addEventListener('contextmenu', e => e.preventDefault());
}

/* ---------- Spielzustand ---------- */
const G = { menu: true, an: false, fx: [], t: 0 };
let P; // die Figur, um die es gerade geht; allein ist es immer dieselbe
let TRUPP = []; // alle gesteuerten Figuren: eine, zu zweit zwei. P.i ist die Person, P.held die Figur
function dran(p) { if (P !== p) { P = p; G.held = p.held; halt = EIN[p.i].halt; neu = EIN[p.i].neu; } }
const wach = p => !p.raus && p.st !== 'ko';
function naechster(x, y) { if (TRUPP.length < 2) return; const [a, b] = TRUPP; if (!wach(a) || !wach(b)) return dran(wach(b) ? b : a); const d = p => abs(p.x - x) + (y === undefined ? 0 : abs(p.y - 44 - y) * .6); dran(d(b) < d(a) ? b : a); }
const fuerAlle = f => { for (const p of TRUPP) if (!p.raus) { dran(p); f(p); } dran(TRUPP[0].raus && TRUPP[1] || TRUPP[0]); };
const besetzt = k => TRUPP.some(p => p !== P && !p.raus && p.held === k);
function start(k, ab = 0, mit = null) { const n = V.n; mitBildern(brauchtLevel(n), () => { const los_ = () => { ebene(n); los_geht(k, ab, mit); }; ab ? los_() : szene('l' + n, los_); }); }
function los_geht(k, ab, mit) {
  const alt = ab && G.stand;
  Object.assign(G, { menu: false, an: true, boe: 0, t: 0, zeit: alt ? alt.zeit : 0, stopp: 0, wackel: 0, fx: [], foes: [], shots: [], items: [], boss: null, lock: null, kampf: alt ? alt.kampf : 0, serie: 0, serieT: 0, besiegt: alt ? alt.besiegt : 0, ko: alt ? alt.ko : 0, msgT: 0, energie: alt ? alt.energie : mit ? mit.energie : 50, duell: null, mech: null, cut: null, rohrFuer: 0, flur: 0, flurX: 0, flurV: 0, archiv: 0, camx: 0, camy: 0, blitz: 0, blase: [], waffe: alt ? alt.waffe && { ...alt.waffe } : mit && mit.waffe, perle: null, feuer: 0 });
  G.hp = Object.fromEntries(team().map(n => [n, 100])); G.held = k;
  const x = alt ? alt.x : 90;
  G.held2 = G.koop ? G.held2 && G.held2 !== k ? G.held2 : TEAM.find(n => n !== k) : null; TRUPP = (G.koop ? [k, G.held2] : [k]).map((held, i) => ({ i, held, x: x - i * 44, y: GY, vx: 0, vy: 0, f: 1, boden: true, st: 'frei', t: 0, inv: 0, dashCd: 0, wCd: 0, spruenge: 0, safe: x - i * 44, anim: i * 20, luft: 0, sprungP: 0 })); P = null; dran(TRUPP[0]);
  Object.assign(G, { lupe: 0, lupeN: 0, stil: 0, stilT: 0, stilArt: [], bestRang: 0, teamCd: 0, anker: hat('anker') ? 1 : 0 });
  G.dinge = DINGE.filter(d => d[0] > x).map(([dx, y, k, i]) => ({ x: dx, y: y || GY, k, i })); G.lose = LOSE.filter(l => l[0] > x + 100).map(l => [...l]);
  G.plat = PLAT.map(([px, y, k, m, achse]) => ({ x: px, x0: px, y, y0: y, k, w: k.endsWith('2') ? 34 : 48, m: m === 'b' || m === 'l' ? 0 : m || 0, morsch: m === 'b', licht: m === 'l' ? 1 + (achse || 0) : 0, last: 0, hoch: achse === 'y', dx: 0 })); G.feder = FEDER.map(x => ({ x, t: 0 })); G.gefahr = GEFAHR.map(([k, x, v]) => ({ k, x, v: v || 0, t: 0, y: 8, st: 0 }));
  if (!alt) G.stand = { x: 90, kampf: 0, zeit: 0, besiegt: 0, ko: 0, energie: G.energie, waffe: G.waffe && { ...G.waffe } };
  G.camx = klemm(x - 180, 0, LEN - W); schliess(); sag(''); serieZeig(); wer(); Ton.musik(V.musik); Ton.vor(...V.KAMPF.flatMap(k => k.w.flat()).map(z => z.split(' ')[0]).filter(k => ART[k].ranger).map(k => 'r_' + k), V.bossmusik);
  kristallStart(!alt);
  if (!alt) { G.cut = { k: 'wandel', t: 0 }; Ton.spiel('wandel'); } else sag('Weiter geht es', 'Alle sind wieder dabei');
}
function sichern(x, welle = 0) { G.stand = { x, welle, kampf: G.kampf, zeit: G.zeit, besiegt: G.besiegt, ko: G.ko, energie: Math.max(50, G.energie), waffe: G.waffe && { ...G.waffe } }; }
function sag(a, b = '') { const m = $('msg'); m.textContent = a; if (b) { const s = document.createElement('small'); s.textContent = b; m.append(s); } G.msgT = 130; }
const wer = () => { const k = TRUPP[0] ? TRUPP[0].held : G.held; $('wer').textContent = HELD[k].name; $('wer').style.color = HELD[k].c; };
// Kombo-Wertung: verschiedene Angriffe bringen Punkte, immer derselbe kaum noch. Der Rang gibt mehr Kraft je Treffer.
const RANG = [[0, '', ''], [24, 'D', 'Gut'], [60, 'C', 'Stark'], [110, 'B', 'Wild'], [175, 'A', 'Glanzvoll'], [250, 'S', 'Leuchtend']], RANGF = ['', '#9fc4e8', '#6ae08a', '#ffc24a', '#ff8a4a', '#ff7ae0'];
const rang = () => { let i = 5; while (G.stil < RANG[i][0]) i--; return i; }, stilStufe = d => RANG[klemm(rang() + d, 0, 5)][0];
function stilPlus(art, p) { if (G.duell || G.mech) return; const L = G.stilArt, n = L.filter(a => a === art).length; L.push(art); if (L.length > 6) L.shift(); const vor = rang(); G.stil = Math.min(300, G.stil + p * [1.3, .8, .4, .2, .1, .1, .1][n]); G.stilT = 110; const r = rang(); if (r > vor) { G.rangT = 24; if (r > 3) Ton.spiel('rang'); } G.bestRang = Math.max(G.bestRang, r); }
const serieZeig = () => { const r = G.duell || G.mech ? 0 : rang(), e = $('serie'); if (G.ruf) return; const k = (G.serie > 2 ? G.serie : '') + '|' + r; if (e.dataset.k === k && e.firstChild) return; e.dataset.k = k; e.textContent = G.serie > 2 ? G.serie + ' Treffer' : ''; if (r) { const b = document.createElement('b'), s = document.createElement('small'); b.textContent = RANG[r][1]; s.textContent = RANG[r][2]; b.style.color = s.style.color = RANGF[r]; e.append(b, s); } };

function funken(x, y, c, n = 8, v = 3) { for (let i = 0; i < n; i++) { const a = rnd(0, 2 * PI), s = rnd(.4, 1) * v; G.fx.push({ k: 'p', x, y, vx: cos(a) * s, vy: sin(a) * s - .5, c: i % 3 ? c : '#ffffff', t: 0, T: rnd(12, 26), g: .1, s: i % 4 ? 2 : 3 }); } }
function stern(x, y, c, R = 15) { G.fx.push({ k: 'stern', x, y, c, R, t: 0, T: 9 }); }
function staub(x, y, n = 4) { for (let i = 0; i < n; i++) G.fx.push({ k: 'p', x: x + rnd(-12, 12), y: y - 1, vx: rnd(-1, 1), vy: rnd(-.8, -.1), c: ['#8fb6c8', '#e8c890', '#d8c8ff', '#d8ceb0', '#d8b090'][region(V.n) - 1], t: 0, T: rnd(12, 22), g: -.01, s: 2 }); }
const wackel = n => { if (!RUHIG) G.wackel = Math.max(G.wackel, n); };

/* ---------- Boden und Bewegung ---------- */
const grund = x => SEG.some(s => x > s[0] && x < s[1]);
const SCHWEB = 10; // so hoch trägt der Code 2 über Lava und Abgründe
function schweben(e) { // hält die Figur in der Luft, sie läuft und springt dort wie auf festem Boden
  e.y += (GY - SCHWEB - e.y) * .25; e.vy = 0; e.boden = true;
  if (G.t % 12 === 0) { const c = HELD[e.held].g; G.fx.push({ k: 'ring', x: e.x, y: e.y + 4, c, R: 24, t: 0, T: 16, flach: 1 }); funken(e.x, e.y + 4, c, 3, 1); }
}
function falle(e, durch = false) { // Schwerkraft, Boden, Plattformen von oben
  e.vy = Math.min(e.vy + (V.leicht && TRUPP.includes(e) ? .25 : .42), 9); const alt = e.y; e.y += e.vy; const war = e.boden; e.boden = false; e.pf = null; if (e.vy < 0) return;
  if (!durch) for (const p of G.plat) if (!p.weg && abs(e.x - p.x) < p.w + 8 && alt <= p.y + 3 && e.y >= p.y) { e.y = p.y; e.vy = 0; e.boden = true; e.pf = p; break; }
  if (CODE.schweb && !e.boden && e.y >= GY - SCHWEB && TRUPP.includes(e) && !grund(e.x)) return schweben(e);
  if (!e.boden && e.y >= GY && alt <= GY + 8 && (!TRUPP.includes(e) && !e.los || grund(e.x))) // Gegnerwellen laufen auch vom Rand herein, wo die Straße fehlt
    { e.y = GY; e.vy = 0; e.boden = true; }
  if (e.boden && !war && TRUPP.includes(e)) { staub(e.x, e.y); }
}

/* ---------- Figur im Einsatz ---------- */
const NAECHST = { a: 'b', b: 'c' };
function schlag(n) {
  const h = HELD[G.held]; P.st = 'schlag'; P.n = n; P.t = 0; P.folge = false; P.opfer = new Set();
  const l = halt.left ? -1 : halt.right ? 1 : 0; if (l) P.f = l;
  P.z = n === 'l' ? [3, 2, 9, 0] : n === 'c' ? h.zeit.map((z, i) => z + (i === 3 ? 5 : 1)) : h.zeit;
}
function schlagTick() {
  const h = HELD[G.held], z = P.z, a = z[0], b = a + z[1], c = b + z[2], ende = c + z[3], n = P.n; P.t++;
  if (P.t === a) Ton.spiel(G.held === 'bero' ? 'schwer' : 'schwung');
  if (P.t === b) {
    feuern();
    if (G.held === 'mika' && n === 'a') for (let i = 0; i < 5; i++) G.fx.push({ k: 'strich', x: P.x + P.f * 26, y: P.y - 82 + i * 5, l: 96 - abs(i - 2) * 16, f: P.f, c: i % 2 ? h.g : '#ffffff', t: 0, T: 8 });
    else { hieb(P, n, h.R, h.dick, h.g); if (G.held === 'ren' || G.held === 'suri') G.fx.push({ k: 'spur', e: P, dx: 4, dy: -58, R: h.R - 22, a0: G.held === 'suri' ? 300 : -60, a1: G.held === 'suri' ? 170 : 88, sy: .8, th: 8, col: h.g, f: P.f, t: 0, T: 9 }); }
    if (n === 'c' && (hat('welle') || gepanzert())) G.shots.push({ k: 'welle', von: 'gut', x: P.x + P.f * 60, y: Math.min(GY, P.y), vx: P.f * 5, vy: 0, t: 0, T: 26, dmg: 16, c: h.g, opfer: new Set() });
    if (P.boden) P.vx = P.f * (n === 'c' ? 3.4 : 2.2); if (n === 'c' && G.held === 'bero' && P.boden) { wackel(4); staub(P.x + P.f * 70, P.y, 8); Ton.spiel('wumms'); }
  }
  if (P.t >= b && P.t < c) {
    const i = n === 'l' ? 1 : 'abc'.indexOf(n), hint = n === 'l' && G.held === 'suri' ? h.weit : h.hint, x0 = P.x - (P.f > 0 ? hint : h.weit), box = [x0, P.y - (n === 'a' ? 100 : n === 'b' ? 168 : 140), x0 + hint + h.weit, P.y + (n === 'l' ? 26 : 2)];
    treffe(box, h.dmg[i], { opfer: P.opfer, stoss: n === 'c' ? 4.6 : 1.8, heb: n === 'c' || n === 'b' && G.held === 'bero' ? 1 : 0, bricht: G.held === 'bero', luft: n === 'l' });
  }
  if (frisch('hit')) P.folge = true;
  if (n === 'l') { if (P.t >= b && doppelsprung()) return; if (P.boden) { P.st = 'frei'; staub(P.x, P.y); } else if (P.t >= c && P.vy > 0) P.st = 'frei'; return; }
  if (P.t >= c && P.folge && NAECHST[n]) return schlag(NAECHST[n]);
  if (P.t >= c && frisch('jump')) { neu.jump = 9; P.st = 'frei'; }
  if (P.t >= ende) P.st = 'frei';
}
// Schaden an allem, was in der Fläche steht
function treffe(b, dmg, o = {}) {
  if (!o.fern && !G.duell) dmg *= 1 + .1 * hat('klingen'); if (gepanzert()) dmg *= 1.4 + G.panzer.r * .2; let ja = 0; const op = o.opfer, drin = (x, y, w, h) => x + w > b[0] && x - w < b[2] && y > b[1] && y - h < b[3];
  for (const e of G.foes) if (!op?.has(e) && e.st !== 'tot' && e.da && drin(e.x, e.flug ? e.y + 26 : e.y, 16, ART[e.k].h || (e.st === 'liegt' ? 26 : 88))) { op?.add(e); if (gegnerTreffer(e, dmg, o)) ja++; }
  const B = G.boss; if (B && B.hp > 0 && !B.unten && B.st !== 'auftritt' && !op?.has(B) && drin(B.x, B.y + 26, BOSSE[V.boss].w, 54)) { op?.add(B); bossTreffer(dmg, o); ja++; }
  for (const d of G.dinge) if (!d.weg && drin(d.x, d.y, 12, 30)) { d.weg = true; Ton.spiel('klirrtopf'); for (let i = 0; i < 7; i++) G.fx.push({ k: 'scherbe', x: d.x, y: d.y - 14, vx: rnd(-2.5, 2.5), vy: rnd(-4, -1), t: 0, T: 34, g: .2 }); const it = d.i || (Math.random() < .3 ? 'herz' : 'kern'); G.items.push({ k: it, gross: !!d.i && it[0] !== 'w', x: d.x, y: d.y - 16, vy: -3, t: 0 }); }
  for (const s of G.shots) if (s.von === 'boese' && s.kaputt && drin(s.x, s.y + 6, 8, 12)) { s.t = s.T; funken(s.x, s.y, '#ff4a6a', 8); stern(s.x, s.y, '#ff9aa8', 10); Ton.spiel('treffer'); }
  if (ja) { stilPlus(o.team ? 't' : o.fern ? 's' : o.kraft ? 'k' : P.st === 'schlag' ? P.n : 'x', o.fern ? 5 * ja : (o.leise ? 5 : 12) + 3 * (ja - 1)); if (!o.fern) G.stopp = Math.max(G.stopp, o.leise ? 2 : o.heb ? 7 : 4); G.serie += ja; G.serieT = 100; serieZeig(); if (!o.kraft && !o.fern) G.energie = Math.min(300, G.energie + 5 * ja * (1 + rang() * .15) * (1 + .2 * hat('speicher'))); if (o.heb) wackel(3); }
  return ja;
}
function gegnerTreffer(e, dmg, o) {
  const A = ART[e.k], c = o.farbe || HELD[G.held].g, hx = e.x - sign(e.x - P.x) * 8, hy = e.flug ? e.y : e.y - (A.h ? A.h / 2 : 58);
  if (A.ranger) return rangerTreffer(e, dmg, o, hx, hy, c);
  if (e.k === 'igel') { if (e.st === 'bombe') return false; e.st = 'bombe'; e.t = 0; e.vx = (sign(e.x - P.x) || P.f) * (o.fern ? 3 : 6); e.vy = -1.6; e.weiss = 5; stern(e.x, e.y, c, 14); Ton.spiel('treffer'); return true; }
  if (e.k === 'mine') { e.st = 'tot'; e.t = 60; e.weg = 1; G.besiegt++; knall(e.x, e.y, true); return true; }
  if (e.k === 'fass' && e.st === 'geht' && !o.bricht && !o.kraft && !o.heb) { Ton.spiel('klirr'); stern(hx, hy, '#c8e4ff', 9); e.hp -= dmg * .25; e.weiss = 3; if (e.hp <= 0) sterbe(e); else if (!G.fassTipp && !o.fern) { G.fassTipp = 1; sag('Dickes Fass!', 'Schlag zu, wenn die Kanone herausschaut'); } return true; }
  if (e.k === 'krebs' && e.st !== 'um' && !o.heb && !o.luft && !o.bricht && !o.kraft) { Ton.spiel('klirr'); stern(hx, hy, '#c8e4ff', 9); if (!G.krebsTipp && !o.fern) { G.krebsTipp = 1; sag('Harter Panzer!', 'Aus der Luft oder mit dem dritten Schlag kippt er um'); } e.hp -= dmg * .3; e.weiss = 3; if (e.hp <= 0) sterbe(e); return true; }
  if (A.stark && !e.offen && (e.st === 'geht' || e.st === 'holt') && !o.bricht && !o.kraft) { // Deckung
    dmg *= .3; Ton.spiel('klirr'); stern(hx, hy, '#c8e4ff', 9); if (!e.tipp) { e.tipp = 1; sag('Deckung!', 'Bero und jede Kraft brechen sie'); }
    e.hp -= dmg; e.weiss = 3; if (e.hp <= 0) sterbe(e); return true;
  }
  e.hp -= dmg; e.weiss = 5; stern(hx, hy, c, o.heb ? 21 : 14); funken(hx, hy, c, o.heb ? 12 : 7); Ton.spiel('treffer');
  const r = sign(e.x - P.x) || P.f;
  if (e.hp <= 0) { e.vx = r * 3.6; e.vy = -4.4; sterbe(e); return true; }
  if (A.stark) { if (o.bricht || o.kraft) { e.riss = (e.riss || 0) + (o.kraft ? 2 : 1); if (e.riss >= 2 && !e.offen) { e.riss = 0; e.offen = 130; e.st = 'weh'; e.t = 0; e.T = 100; sag('Deckung gebrochen!'); wackel(4); } } e.vx = r * .8; return true; }
  if (A.fest || o.fern) return true;
  if (A.zaeh && !o.heb && !o.kraft && !o.bricht) { e.vx = r * .6; return true; }
  if (e.k === 'krebs') { e.st = 'um'; e.t = 0; e.T = 120; e.vx = r * 2.4; e.vy = -3.6; e.boden = false; return true; }
  if (e.flug) { e.vx = r * 3; e.vy = -.6; e.st = 'weh'; e.t = 0; e.T = 20; return true; }
  e.st = o.heb ? 'fliegt' : 'weh'; e.t = 0; e.T = 20; e.vx = r * (o.stoss || 2); if (o.heb) { e.vy = -4.6; e.boden = false; }
  return true;
}
const sign = Math.sign;
function sterbe(e) { if (e.puppe) { LAB.letzter = e.max - e.hp; e.hp = e.max; e.st = 'fliegt'; e.t = 0; e.T = 20; e.boden = false; return; } if (ART[e.k].ranger) return rangerBesiegt(e); if (e.last) G.items.push({ k: e.last, x: e.x, y: e.y + 14, vy: -2, t: 0 }); e.st = 'tot'; e.t = 0; e.boden = false; G.besiegt++; G.energie = Math.min(300, G.energie + 6); if (hat('ernte') && G.hp[G.held] > 0) G.hp[G.held] = Math.min(100, G.hp[G.held] + 1.5 * hat('ernte')); Ton.spiel('ko'); if (e.k === 'brecher') { G.stopp = 14; wackel(6); G.items.push({ k: 'herz', gross: true, x: e.x, y: e.y - 40, vy: -4, t: 0 }); } }

function knall(x, y, eigen) { // Igelfisch platzt; weggeschlagen trifft er auch Gegner
  wackel(6); Ton.spiel('wumms'); G.fx.push({ k: 'ring', x, y, c: '#ffb84a', R: 66, t: 0, T: 14 }); funken(x, y, '#ffb84a', 20, 5); stern(x, y, '#ffe0a0', 30);
  if (eigen) treffe([x - 60, y - 60, x + 60, y + 60], 34, { fern: 1, heb: 1, farbe: '#ffb84a' }); else if (Math.hypot(P.x - x, P.y - 46 - y) < 74) aua(ART.igel.dmg, x, 4);
}
/* ---------- Waffen zum Einsammeln ---------- */
function nimmWaffe(f) { const w = G.waffe; if (w && w.f === f) w.stufe = Math.min(3, w.stufe + 1); else G.waffe = { f, stufe: hat('meister') ? Math.max(2, w ? w.stufe : 0) : w ? Math.max(1, w.stufe - (w.stufe > 2 ? 1 : 0)) : 1 }; if (!G.perle) G.perle = { x: P.x, y: P.y - 150, t: 0 }; sag(WAFFE[f].name + (G.waffe.stufe > 1 ? ' Stufe ' + G.waffe.stufe : ''), 'Der Begleiter feuert bei jedem Schlag mit'); Ton.spiel('wechsel'); G.blitz = Math.max(G.blitz, 5); }
function feuern() {
  const w = G.waffe, q = G.perle; if (!w || !q || G.feuer > 0) return; const W_ = WAFFE[w.f], s = w.stufe, f = P.f, neuS = o => G.shots.push({ von: 'gut', waffe: w.f, x: q.x + f * 12, y: q.y, vx: f * 7, vy: 0, t: 0, T: 70, c: W_.c, hell: W_.hell, f, s, opfer: new Set(), ...o }); G.feuer = W_.takt; q.blitz = 6; Ton.spiel('feuer');
  if (w.f === 'rot') neuS({ k: 'glut', dmg: 7 + 3 * s, T: 34 + s * 8, vx: f * 6.4, R: 12 + s * 6 });
  if (w.f === 'blau') for (const a of s === 1 ? [-.6] : s === 2 ? [-.6, .6] : [-.6, 0, .6]) neuS({ k: 'prall', dmg: 9, T: 95, vx: f * Math.cos(a) * 8, vy: Math.sin(a) * 8, spur: [] });
  if (w.f === 'gelb') for (const r of s === 1 ? [f] : [f, -f]) neuS({ k: 'boden', dmg: 7 + 3 * s, T: 80, vx: r * 1.4, vy: 3, r });
  if (w.f === 'gruen') for (let i = 0; i < s + 1; i++) neuS({ k: 'fisch', dmg: 7, T: 120, vx: f * 3, vy: (i - s / 2) * 2.6 });
}
function perleTick() {
  if (G.feuer > 0) G.feuer--; const q = G.perle; if (!q && G.waffe) G.perle = { x: P.x, y: P.y - 120, t: 0 }; if (!q) return; if (!G.waffe) { G.perle = null; return; }
  q.t++; if (q.blitz > 0) q.blitz--; q.x += (P.x + P.f * 46 - q.x) * .17; q.y += (P.y - 74 + sin(q.t * .08) * 5 - q.y) * .2;
  for (const s of G.shots) if (s.von === 'boese' && s.kaputt && abs(s.x - q.x) < 16 && abs(s.y - q.y) < 17) { s.t = s.T; q.blitz = 5; funken(s.x, s.y, WAFFE[G.waffe.f].c, 8); Ton.spiel('klirr'); }
}
function waffenSchuss(s) {
  const o = { opfer: s.opfer, fern: 1, farbe: s.c }; let b = 9;
  if (s.k === 'glut') b = s.R;
  if (s.k === 'prall') { s.spur.unshift([s.x, s.y]); if (s.spur.length > 7) s.spur.pop(); const L = G.camx, R = G.camx + W; if (s.y > GY - 3 && s.vy > 0 && grund(s.x) || s.y < G.camy + 4 && s.vy < 0) { s.vy *= -1; s.opfer.clear(); funken(s.x, s.y, s.c, 3, 2); } if (s.x < L + 4 && s.vx < 0 || s.x > R - 4 && s.vx > 0) { s.vx *= -1; s.opfer.clear(); funken(s.x, s.y, s.c, 3, 2); } }
  if (s.k === 'boden') { let g = grund(s.x) ? GY : 999; for (const p of G.plat) if (abs(p.x - s.x) < p.w && s.y <= p.y + 7) g = Math.min(g, p.y); if (s.y >= g - 7) { s.y = g - 6; s.vy = 0; s.vx = s.r * 5.6; if (s.t % 2) G.fx.push({ k: 'p', x: s.x, y: s.y + 4, vx: -s.r, vy: rnd(-1.4, -.3), c: s.c, t: 0, T: 14, g: .05, s: 2 }); } else s.vy = Math.min(s.vy + .5, 8); b = 8 + s.s * 2; }
  if (s.k === 'fisch') { let z = null, m = 260; for (const e of G.foes) if (e.st !== 'tot' && e.da) { const d = Math.hypot(e.x - s.x, e.y - 30 - s.y); if (d < m) { m = d; z = [e.x, e.flug ? e.y : e.y - (ART[e.k].h || 88) * .55]; } } if (G.boss && !G.cut && !z) z = [G.boss.x, G.boss.y]; if (z) { const a = Math.atan2(z[1] - s.y, z[0] - s.x); s.vx += cos(a) * .7; s.vy += sin(a) * .7; } else s.vx += s.f * .2; const v = Math.hypot(s.vx, s.vy); if (v > 5.4) { s.vx *= 5.4 / v; s.vy *= 5.4 / v; } if (s.t % 4 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: -.3, c: s.c, t: 0, T: 12, g: 0, s: 2 }); }
  if (treffe([s.x - b, s.y - b, s.x + b, s.y + b], s.dmg, o) && s.k === 'fisch') s.t = s.T;
}

function perfekt() { // im letzten Moment ausgewichen: alles außer der eigenen Seite läuft langsam
  if (P.st !== 'dash' || P.t > 11 || P.perf) return; P.perf = true; G.lupe = 84 + 42 * hat('lupe'); G.lupeN = 0; G.energie = Math.min(300, G.energie + 20); stilPlus('p', 26); P.dashCd = 0; Ton.spiel('lupe'); G.fx.push({ k: 'ring', x: P.x, y: P.y - 46, c: '#8ff0ff', R: 90, t: 0, T: 20 }); sag('Perfekt ausgewichen!');
}
function aua(dmg, vonX, wucht = 2.6) {
  if (ewig() && P.st !== 'dash') return false;
  if (P.st === 'dash') perfekt();
  if (P.inv > 0 || P.st === 'ko' || P.st === 'dash' || P.st === 'team' || P.raus || G.cut || P.st === 'kraft') return false; dmg *= 1 - .1 * hat('panzer');
  if (gepanzert()) { G.hp[G.held] = Math.max(1, G.hp[G.held] - dmg * .35); P.inv = 34; P.weiss = 4; Ton.spiel('klirr'); stern(P.x, P.y - 56, '#c8f4ff', 20); wackel(2); return true; } // die Rüstung steckt Treffer weg, ohne zu wanken
  G.hp[G.held] = Math.max(0, G.hp[G.held] - dmg); P.inv = 62; P.weiss = 5; const r = sign(P.x - vonX) || -P.f; P.vx = r * wucht; P.st = 'weh'; P.t = 0; P.f = -r; G.stopp = 5; wackel(3); G.serie = 0; G.stil = Math.max(0, stilStufe(-2)); serieZeig(); Ton.spiel('aua'); funken(P.x, P.y - 55, '#ff8a8a', 9);
  if (G.hp[G.held] <= 0 && G.anker) { G.anker = 0; G.hp[G.held] = 40; P.inv = 120; G.blitz = 10; sag('Rettungsanker!', HELD[G.held].name + ' steht wieder auf'); Ton.spiel('wandel'); }
  if (G.hp[G.held] <= 0) { P.st = 'ko'; P.t = 0; P.vy = -4; P.boden = false; P.vx = r * 3; G.ko++; if (G.waffe && !hat('meister') && --G.waffe.stufe < 1) { G.waffe = null; sag('Waffe verloren'); } G.stopp = 14; Ton.spiel('ko'); }
  return true;
}
function wechsel(zwang) {
  const alt = G.held, alle = Object.keys(G.hp), i = alle.indexOf(alt), angriff = !zwang && G.teamCd <= 0; for (let n = 1; n <= alle.length; n++) { const k = alle[(i + n) % alle.length]; if (G.hp[k] > 0 && !besetzt(k)) { if (k === alt) return false; G.held = P.held = k; break; } if (n === alle.length) return false; }
  P.st = 'frei'; P.t = 0; P.inv = zwang ? 90 : Math.max(P.inv, 18); P.wCd = 18; P.weiss = zwang ? 9 : 4; if (!P.i) wer(); Ton.spiel('wechsel');
  if (angriff) { // Team-Angriff: die alte Figur springt ab, die neue mit einem Schlag herein
    G.teamCd = 210 - 50 * hat('team'); P.st = 'team'; P.opfer = new Set(); P.vy = -4.4; P.boden = false; P.pf = null; P.salto = 0; G.fx.push({ k: 'abgang', n: alt, x: P.x, y: P.y, vx: -P.f * 4.5, vy: -7.5, g: .3, f: P.f, t: 0, T: 34 });
  } else G.fx.push({ k: 'saeule', x: P.x, y: P.y, c: HELD[G.held].g, t: 0, T: 16 }); return true;
}
function teamTick() {
  const h = HELD[G.held], t = ++P.t; P.inv = Math.max(P.inv, 10); P.vx = t < 12 ? P.f * 6.4 : P.vx * .8; if (t % 3 === 0 && t < 14) G.fx.push({ k: 'geist', n: G.held, r: BILDER[G.held].l[Math.min(12, t)], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 12 });
  if (t === 7) { hieb(P, 'l', h.R + 10, h.dick + 5, h.g); Ton.spiel('schwer'); } if (t >= 6 && t < 15) treffe([Math.min(P.x - P.f * 40, P.x + P.f * 96), P.y - 118, Math.max(P.x - P.f * 40, P.x + P.f * 96), P.y + 6], 24 + 8 * hat('team'), { opfer: P.opfer, kraft: 1, heb: 1, stoss: 4, team: 1 });
  if (t > 13 && (P.boden || t > 24)) P.st = 'frei';
}
function rufen() { // drei volle Kraftbalken: ein befreiter Kolox räumt den Bildschirm
  if (G.cut) return; // der Schlag im selben Schritt hat den Endgegner schon besiegt, die Befreiung läuft
  const n = rufbar(); if (!n) { sag('Noch kein Kolox befreit'); return; } if (!rufVoll()) { Ton.spiel('klirr'); G.leer = 24; return; }
  const b = LEVEL[n].boss; if (!IMG[b]) { const p = P; lade(b).then(() => { if (G.an && !G.menu && !G.mech && !G.duell && TRUPP.includes(p) && wach(p)) { dran(p); rufen(); } }).catch(() => 0); return; }
  if (!CODE.ruf) G.energie = 0; G.cut = { k: 'ruf', t: 0, b, f: P.f, p: P }; P.sieg = 1; P.vx = 0; sag(BOSSE[b].name, HELD[P.held].name[0] + HELD[P.held].name.slice(1).toLowerCase() + ' wird zur Tiergestalt'); Ton.spiel('wandel'); Ton.spiel('laden');
}
function rufTreffer() {
  G.blitz = 20; wackel(12); Ton.spiel('wumms'); Ton.spiel('kraft'); G.shots = G.shots.filter(s => s.von !== 'boese');
  for (const e of G.foes) if (e.st !== 'tot' && ART[e.k].ranger) { if (e.st === 'weich') e.st = 'geht'; gegnerTreffer(e, e.max * .22, { kraft: 1, fern: 1 }); } else if (e.st !== 'tot' && e.x > G.camx - 40 && e.x < G.camx + W + 40) { funken(e.x, e.y - 40, '#ffe0a0', 12, 5); stern(e.x, e.y - 40, '#ffffff', 26); e.vx = rnd(-3, 3); e.vy = -5; sterbe(e); }
  const B = G.boss; if (B && B.hp > 0 && !B.frei) { B.unten = false; bossTreffer(B.max * .17 / (B.st === 'benommen' ? 1.35 : .6), { kraft: 1, fern: 1 }); }
}
function rufBild() {
  const c = G.cut; if (c.t < RUFVOR) return rufVorBild(c); const t = rufZeit(c), B = BILDER[c.b].frei, r = zyk(B, t, 30), cx = G.camx, f = c.f, g = kolox(LEVEL.findIndex(l => l && l.boss === c.b)).g;
  C.globalAlpha = .7 * klemm((112 - t) / 14, 0, 1); C.fillStyle = '#04081a'; C.fillRect(cx - 20, G.camy - 20, W + 40, H + 40); C.globalAlpha = 1;
  const strich = (y, n, h) => { C.fillStyle = g; for (let i = 0; i < n; i++) { const l = 60 + i * 37 % 90, x = cx + ((i * 97 - f * t * 26) % (W + 160) + W + 160) % (W + 160) - 80; C.fillRect(Math.round(x), Math.round(y + (i * 53) % h), l, 1 + i % 2); } };
  if (c.b !== 'hai' && BILDER[c.b].lauf) { // landet und schlägt zu
    const x = klemm(P.x + f * 110, cx + 110, cx + W - 110), u = r[3] - r[5], y = GY - u + 2 - Math.max(0, 46 - t) ** 2 * .16; strich(20, 14, 200); if (t > 58) rufEinschlag(x, t - 58, g); bild(c.b, r, x, y, f); if (t < 40) bild(c.b, r, x, y, f, .7, '#ffffff');
    if (t > 58) for (let q = 0; q < 3; q++) { const R = (t - 58 - q * 6) * 9; if (R > 0) { C.fillStyle = q % 2 ? '#ffffff' : g; for (let a = 0; a < 70; a++) { const w = a * PI / 35; C.fillRect(Math.round(x + cos(w) * R), Math.round(GY - 30 + sin(w) * R * .6), 4, 4); } } }
  } else { // rauscht quer über den Bildschirm
    const y = c.b === 'hai' ? GY - 70 : c.b === 'narwal' ? GY - 96 : 62, k = klemm((t - 14) / 74, 0, 1), x = cx + W / 2 + f * (k - .5) * (W + 460); strich(20, 22, 200);
    for (let i = 1; i < 5; i++) bild(c.b, r, x - f * i * 26, y, f, .3 - i * .05, g); bild(c.b, r, x, y, f);
    if (['rochen', 'geier', 'eule', 'libelle'].includes(c.b)) for (let i = 0; i < 9; i++) { const lx = cx + 30 + i * 54, an = f > 0 ? lx < x : lx > x; if (an && t < 100) { C.fillStyle = g; C.fillRect(lx - 7, y, 14, GY - y); C.fillStyle = '#ffffff'; C.fillRect(lx - 3, y, 6, GY - y); } }
    else for (let i = 0; i < 60; i++) { const q = x - f * (90 + i * 6), R = c.b === 'narwal' ? 34 : 22; C.fillStyle = i % 3 ? g : '#ffffff'; C.fillRect(Math.round(q), Math.round(y + sin(i * .4 + t * .5) * R * (1 - i / 80)), 4, 3); }
  }
}
function kraft() {
  if (G.energie < 50) { Ton.spiel('klirr'); G.leer = 24; return; }
  G.energie -= 50; P.st = 'kraft'; P.t = 0; P.opfer = new Set(); P.inv = Math.max(P.inv, 20); Ton.spiel('kraft'); G.fx.push({ k: 'ruf', txt: HELD[G.held].kraft, t: 0, T: 46, c: HELD[G.held].g });
}
function kraftTick() {
  const h = HELD[G.held], t = ++P.t, o = { kraft: 1, stoss: 3.2, opfer: P.opfer }; P.inv = Math.max(P.inv, 4); P.vx *= .8;
  if (KRAFT3[G.held]) KRAFT3[G.held](t, o, h);
  else if (G.held === 'kaya') { // Sternenwirbel: rundum
    P.bildK = ['a', Math.floor(t / 4) % 3]; if (t % 6 === 1) { P.f *= -1; G.fx.push({ k: 'spur', e: P, dx: 0, dy: -66, R: 112, a0: 0, a1: 330, sy: .34, th: 17, col: h.g, f: P.f, t: 0, T: 9 }); Ton.spiel('schwung'); }
    if (t % 12 === 6) { P.opfer.clear(); treffe([P.x - 118, P.y - 130, P.x + 118, P.y], 13, { ...o, heb: t > 40 }); } if (!P.boden) P.vy = Math.min(P.vy, 1); P.vx = (halt.right ? 1.6 : 0) - (halt.left ? 1.6 : 0); if (t > 52) P.st = 'frei';
  } else if (G.held === 'ren') { // Blitzschnitt: durch alle hindurch
    P.bildK = t < 8 ? ['a', 0] : t < 24 ? ['a', 2] : ['c', 2]; if (t >= 8 && t < 24) { P.vx = P.f * 10; P.vy = 0; if (t % 2) G.fx.push({ k: 'geist', n: 'ren', r: BILDER.ren.a[9], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 14 }); treffe([P.x - 50, P.y - 110, P.x + 50, P.y + 4], 26, o); }
    if (t === 24) { P.vx = 0; hieb(P, 'c', 90, 16, h.g); P.opfer.clear(); treffe([P.x - 170, P.y - 120, P.x + 170, P.y + 4], 18, { ...o, heb: 1 }); } if (t > 38) P.st = 'frei';
  } else if (G.held === 'mika') { // Lichtlanze: Strahl nach vorn
    P.bildK = t < 14 ? ['a', 0] : ['a', 2]; if (t === 14) { wackel(4); G.fx.push({ k: 'strahl', x: P.x + P.f * 88, y: P.y - 76, f: P.f, c: h.g, t: 0, T: 24 }); }
    if (t >= 14 && t < 32) { const a = P.x + P.f * 20, b = P.x + P.f * 420; treffe([Math.min(a, b), P.y - 100, Math.max(a, b), P.y - 40], 40, { ...o, heb: 1 }); } if (!P.boden) P.vy = Math.min(P.vy, .5); if (t > 44) P.st = 'frei';
  } else if (G.held === 'bero') { // Beben: Welle in beide Richtungen
    P.bildK = ['c', t < 16 ? 0 : t < 19 ? 1 : 2]; if (t === 1 && P.boden) P.vy = -3; if (t === 19) { hieb(P, 'c', 92, 22, h.g); wackel(8); Ton.spiel('wumms'); for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'gut', x: P.x + f * 30, y: Math.min(GY, P.y), vx: f * 5, vy: 0, t: 0, T: 46, dmg: 42, c: h.g, opfer: P.opfer }); } if (t > 44) P.st = 'frei';
  } else { // Glevenflug: kommt zurück
    P.bildK = t < 8 ? ['c', 0] : ['c', 2]; if (t === 8) G.shots.push({ k: 'gleve', von: 'gut', x: P.x + P.f * 30, y: P.y - 62, vx: P.f * 7.5, vy: 0, t: 0, T: 110, dmg: 12, c: h.g, opfer: new Set() }); if (t > 22) P.st = 'frei';
  }
}
function doppelsprung() { if (P.boden || P.spruenge >= 2 + hat('sprung') || P.luft < 4 || !frisch('jump')) return false; P.st = 'frei'; P.spruenge = Math.max(2, P.spruenge + 1); P.vy = -8; P.luft = 0; P.gesprungen = true; P.salto = 22; Ton.spiel('sprung2'); G.fx.push({ k: 'ring', x: P.x, y: P.y - 6, c: HELD[G.held].g, R: 26, t: 0, T: 12, flach: 1 }); funken(P.x, P.y - 4, HELD[G.held].g, 8, 2); return true; }
function heldTick() {
  if (P.inv > 0) P.inv--; if (P.weiss > 0) P.weiss--; if (P.dashCd > 0) P.dashCd--; if (P.wCd > 0) P.wCd--; if (G.leer > 0) G.leer--;
  P.anim++; if (P.salto > 0) P.salto--; if (P.pf) { P.x += P.pf.dx; P.y = P.pf.y; } P.luft = P.boden ? 0 : P.luft + 1; if (P.boden && P.vy >= 0) { P.gesprungen = false; P.spruenge = 0; P.salto = 0; P.luftDash = false; }
  perleTick();
  const h = HELD[G.held], l = (halt.right ? 1 : 0) - (halt.left ? 1 : 0); let durch = false;
  if (P.st === 'ko') { P.vx *= .94; falle(P); P.x += P.vx; if (++P.t > 62 && (P.boden || P.y > 400)) { if (P.y > GY + 20) { P.x = P.safe; P.y = 60; P.vy = 0; } if (!wechsel(true)) { P.raus = true; if (TRUPP.every(p => p.raus)) return verloren(); sag('Kommt schon!', 'Eine Figur hält noch durch'); } } return rand(); }
  if (P.st === 'weh') { P.vx *= .9; if (++P.t > 17) P.st = 'frei'; }
  else if (P.st === 'schlag') { schlagTick(); if (P.st === 'schlag' && P.t > P.z[0] + P.z[1] && P.wCd <= 0 && G.teamCd <= 0 && frisch('alt')) wechsel(); if (P.boden) P.vx *= V.glatt ? .94 : .82; else P.vx += (l * h.v - P.vx) * .1; }
  else if (P.st === 'kraft') kraftTick();
  else if (P.st === 'team') teamTick();
  else if (P.st === 'dash') { P.vx = P.df * 6.6 * (1 - P.t / 34); P.vy = 0; if (P.t % 4 === 0) G.fx.push({ k: 'geist', n: G.held, r: BILDER[G.held].dash[1], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 12 }); if (++P.t > 17) { P.st = 'frei'; P.dashCd = 20; } }
  if (P.st === 'frei') {
    if (l) P.f = l; P.vx += (l * h.v * (1 + .07 * hat('fuesse')) - P.vx) * (P.boden ? V.glatt && !P.pf ? .06 : .32 : .16);
    if (halt.down && P.pf && (frisch('jump') || neu.down)) { neu.down = 0; durch = true; P.y += 5; }
    else if (P.luft < 7 && !P.gesprungen && frisch('jump')) { P.vy = -8.7; P.boden = false; P.gesprungen = true; P.spruenge = 1; P.pf = null; Ton.spiel('sprung'); staub(P.x, P.y); }
    else doppelsprung();
    if (P.gesprungen && P.vy < -3 && !halt.jump) P.vy *= .8;
    if (frisch('hit')) schlag(P.boden ? 'a' : 'l'); else if (frisch('ruf')) rufen(); else if (frisch('panzer')) panzerAn(); else if (frisch('spec')) kraft(); else if (P.wCd <= 0 && frisch('alt')) wechsel();
  }
  if (P.dashCd <= 0 && P.st !== 'dash' && P.st !== 'weh' && P.st !== 'kraft' && P.st !== 'team' && !(P.st === 'schlag' && P.t < P.z[0] + P.z[1]) && !P.luftDash && frisch('dash')) { if (!P.boden) P.luftDash = true; P.salto = 0; P.st = 'dash'; P.t = 0; P.perf = false; P.df = l || P.f; P.f = P.df; Ton.spiel('husch'); staub(P.x, P.y); }
  P.x += P.vx; if (P.st !== 'dash') falle(P, durch); else { if (!grund(P.x) && !P.pf && P.y >= GY) { P.boden = false; } }
  if (P.boden && !P.pf && P.y === GY && grund(P.x - 26) && grund(P.x + 26)) P.safe = P.x;
  if (P.y > 380) { if (!ewig()) G.hp[G.held] = Math.max(0, G.hp[G.held] - 14); Ton.spiel('aua'); { const q = TRUPP.find(q => q !== P && wach(q) && q.boden && !q.pf); P.x = q && abs(P.safe - q.x) > 200 ? q.safe : P.safe; } P.y = GY; P.vx = P.vy = 0; P.st = 'frei'; P.inv = 90; P.boden = true; G.fx.push({ k: 'saeule', x: P.x, y: P.y, c: h.g, t: 0, T: 18 }); if (G.hp[G.held] <= 0) { G.ko++; P.st = 'ko'; P.t = 0; } }
  for (const q of G.feder) { if (q.t > 0) q.t--; if (abs(P.x - q.x) < 25 && P.vy >= 0 && P.y >= GY - 15 && P.y <= GY + 6 && P.st !== 'ko' && P.st !== 'dash') { q.t = 18; P.vy = -11.4; P.boden = false; P.y = GY - 16; P.gesprungen = false; P.spruenge = 1; P.luft = 9; if (P.st === 'schlag') P.st = 'frei'; Ton.spiel('feder'); staub(P.x, GY, 6); } }
  rand();
  if (P === TRUPP[0] || TRUPP[0].raus) for (const k in G.hp) if (k !== G.held && !besetzt(k) && G.hp[k] > 0 && G.hp[k] < 70 + 15 * hat('bank')) G.hp[k] = Math.min(70 + 15 * hat('bank'), G.hp[k] + .025 * (1 + hat('bank')));
}
function rand() { const a = G.lock ? G.lock[0] + 20 : 24, b = G.lock ? G.lock[1] - 20 : LEN - 24; P.x = klemm(P.x, a, b); if (TRUPP.length > 1 && !TRUPP.some(p => p.raus)) P.x = klemm(P.x, Math.max(a, G.camx + 18), Math.min(b, G.camx + W - 18)); }

/* ---------- Gefahren der Level ---------- */
const PEND = [-46, 196]; // Aufhängung und Kettenlänge der Anker
const pendel = g => { const a = sin(G.zeit * .031 + g.v) * .95; return [g.x + sin(a) * PEND[1], PEND[0] + cos(a) * PEND[1], a]; };
function gefahrTick() {
  for (const p of G.plat) if (p.licht) { p.zeit = (G.zeit + p.licht) % 270; const w = p.zeit > 176 ? 1 : 0; if (w && !p.weg) for (const q of TRUPP) if (q.pf === p) q.pf = null; p.weg = w; } // Lichtbrücken verlöschen im Takt
  for (const p of G.plat) if (p.morsch) { if (p.weg) { if (--p.weg === 0) { p.y = p.y0; p.last = 0; } } else if (p.last) { if (++p.last > 34) { p.y += (p.last - 34) * .3; if (p.last > 52) { p.weg = 170; Ton.spiel('klirrtopf'); for (const q of TRUPP) if (q.pf === p) q.pf = null; } } } else if (TRUPP.some(q => q.pf === p)) { p.last = 1; staub(p.x, p.y + 8, 5); } }
  if (V.sturm) fuerAlle((p) => boeen(p === TRUPP[0])); for (const p of TRUPP) if (p.imSand > 0) p.imSand--; else p.sinkt = 0;
  for (const g of G.gefahr) {
    naechster(g.x); if (abs(g.x - P.x) > (g.k === 'lore' ? 640 : 420)) continue; if (GEFAHR2[g.k]) { GEFAHR2[g.k](g); continue; }
    if (g.k === 'zapfen') { g.t++; if (g.st === 0) { if (abs(P.x - g.x) < 52) { g.st = 1; g.t = 0; Ton.spiel('klirr'); } } else if (g.st === 1) { if (g.t > 26) { g.st = 2; g.vy = 0; } } else if (g.st === 2) { g.vy += .34; g.y += g.vy; if (abs(P.x - g.x) < 20 && g.y + 46 > P.y - 88 && g.y < P.y) aua(12, g.x); for (const e of G.foes) if (e.st !== 'tot' && e.da && abs(e.x - g.x) < 24 && g.y + 46 > e.y - 60) gegnerTreffer(e, 40, { fern: 1, heb: 1, farbe: '#a8dcf4' }); if (g.y > GY - 44) { g.st = 3; g.t = 0; funken(g.x, GY - 16, '#a8dcf4', 14, 4); Ton.spiel('klirrtopf'); } } else if (g.t > 230) { g.st = 0; g.y = 8; } }
    if (g.k === 'pendel') { const [x, y, a] = pendel(g), hx = x + sin(a) * 26, hy = y + cos(a) * 26; if (Math.hypot(klemm(hx, P.x - 13, P.x + 13) - hx, klemm(hy, P.y - 88, P.y) - hy) < 25) aua(12, hx, 4); }
    if (g.k === 'geysir') { const t = (G.zeit + g.v) % 210; g.t = t; if (t === 120) Ton.spiel('warn'); if (t === 160) { Ton.spiel('schwer'); wackel(2); } if (t > 162 && t < 206) { if (abs(P.x - g.x) < 24 && P.y > GY - 150) aua(12, g.x + (P.x > g.x ? -5 : 5), 3.4); if (t % 2) G.fx.push({ k: 'p', x: g.x + rnd(-14, 14), y: GY - rnd(60, 150), vx: rnd(-1.4, 1.4), vy: rnd(-3, -1), c: wahl(['#ff6a1a', '#ffb030', '#fff0b0']), t: 0, T: 26, g: .14, s: 3 }); } }
  }
}
function gefahrBild(cx) {
  for (const g of G.gefahr || []) {
    if (abs(g.x - cx - 240) > 460) continue;
    if (GEFAHR2[g.k]) { gefahr2Bild(g); gefahr3Bild(g); gefahr4Bild(g); continue; }
    if (g.k === 'zapfen' && g.st < 3) { const x = g.x + (g.st === 1 ? (g.t % 4 < 2 ? -1 : 1) : 0); V.n === 13 ? teil('kronleuchter', x, g.y - 30) : zapfenBild(x, g.y); }
    if (g.k === 'pendel') { const [x, y, a] = pendel(g); for (let i = 0; i < 24; i++) { const k = i / 24, px = Math.round(g.x + (x - g.x) * k), py = Math.round(PEND[0] + (y - PEND[0]) * k); C.fillStyle = i % 2 ? '#8a98ac' : '#414c60'; C.fillRect(px - 2, py - 3, i % 2 ? 3 : 5, 8); } C.save(); C.translate(Math.round(x), Math.round(y)); C.rotate(-a); const r = TEIL.anker; zb(C, IMG.teile, r[0], r[1], r[2], r[3], -r[4], -r[5] + 9, r[2], r[3]); C.restore(); }
    if (g.k === 'geysir') { teil('riss', g.x, GY + 4); const t = g.t; if (t > 120 && t < 162 && t % 6 < 3) { C.fillStyle = '#ffb030'; for (let i = 0; i < 5; i++) C.fillRect(g.x - 14 + i * 6, GY - 8 - (t + i * 7) % 20, 3, 4); } if (t > 160 && t < 208) { const h = 150 * Math.min(1, (t - 160) / 8, (208 - t) / 8); for (const [w, c] of [[17, '#d83a10'], [12, '#ff7a1a'], [7, '#ffc040'], [3, '#fff4c0']]) for (let y = 0; y < h; y += 6) { const q = w * (.8 + .3 * sin(y * .2 + t * .9)); C.fillStyle = c; C.fillRect(Math.round(g.x - q + sin(y * .1 + t * .4) * 3), Math.round(GY - y - 6), Math.round(2 * q), 6); } } }
  }
}

/* ---------- Gegner ---------- */
function neuerGegner(k, x, y) { const A = ART[k]; const e = { k, x, y: y ?? GY, vx: 0, vy: 0, f: -1, hp: A.hp * (V.n > 5 ? 1.26 + (V.n - 6) * .05 : 1 + (V.n - 1) * .08), st: 'geht', t: 0, warte: rnd(20, 60), boden: true, flug: A.flug, da: false, ph: rnd(0, 6), anim: Math.floor(rnd(0, 40)), nah: rnd(-8, 10) }; G.foes.push(e); return e; }
function gegnerTick(e) {
  const A = ART[e.k]; e.t++; e.anim++; if (e.weiss > 0) e.weiss--; if (e.offen > 0) e.offen--;
  if (e.st === 'tot') { if (e.flug) { e.vy += .2; e.y += e.vy; } else falle(e); e.x += e.vx; e.vx *= e.boden ? .8 : .98; if (e.t > 26 && e.t % 3 === 0) G.fx.push({ k: 'p', x: e.x + rnd(-30, 30), y: e.y - rnd(0, 20), vx: 0, vy: -1, c: wahl(['#ff4a6a', '#8fa6c0', '#ffffff']), t: 0, T: 24, g: -.02, s: 2 }); return; }
  const L = G.lock ? G.lock[0] : G.camx, R = G.lock ? G.lock[1] : G.camx + W; if (!e.da && e.x > L + 6 && e.x < R - 6) e.da = true;
  if (e.los && !e.flug && e.y > GY + 110) return sterbe(e); // in die Grube gestürzt
  const d = P.x - e.x, ad = abs(d);
  if (e.puppe || e.ruhig || LAB.an && LAB.ruhig) if (e.st === 'geht' || A.fest) { if (!e.flug) falle(e); e.vx = 0; e.f = sign(d) || 1; return; } // bleibt für die Übung stehen
  if (EIGEN[e.k]) return EIGEN[e.k](e, A, d, ad, L, R);
  if (e.flug) {
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    const zy = klemm(P.y - 98, 78, 140) + sin(G.t * .04 + e.ph) * 14, zx = klemm(P.x + (d > 0 ? -1 : 1) * 120, L + 50, R - 50); e.vx = e.vx * .97 + klemm((zx - e.x) * .004, -.06, .06); e.vx = klemm(e.vx, -A.v, A.v); e.vy = klemm((zy - e.y) * .03, -1, 1); e.x += e.vx; e.y += e.vy; e.f = sign(d) || 1;
    if (e.da && --e.warte <= 0 && P.st !== 'ko') { e.lad = (e.lad || 0) + 1; if (e.lad === 1) Ton.spiel('warn'); if (e.lad > 34) { e.lad = 0; e.warte = rnd(120, 190); const a = Math.atan2(P.y - 50 - e.y, P.x - e.x); G.shots.push({ k: 'kugel', von: 'boese', kaputt: 1, x: e.x, y: e.y + 6, vx: cos(a) * 2.5, vy: sin(a) * 2.5, t: 0, T: 200, dmg: A.dmg }); Ton.spiel('schuss'); } }
    if (ad < 20 && abs(P.y - 45 - e.y) < 34) aua(6, e.x); return;
  }
  if (e.st === 'weh' || e.st === 'fliegt' || e.st === 'liegt') {
    falle(e); e.x += e.vx; if (e.boden) e.vx *= .84; if (e.st === 'fliegt' && e.boden && e.t > 4) { e.st = 'liegt'; e.t = 0; e.T = 34; staub(e.x, e.y, 6); }
    if (e.st !== 'fliegt' && e.t > e.T) { e.st = 'geht'; e.t = 0; e.warte = rnd(8, 36); }
  } else if (e.st === 'geht') {
    e.f = sign(d) || 1; let z = 0; const nah = A.nah + e.nah, sprung = A.sprung && ad > 76, wurf = A.wurf && ad > A.weit - 10; if (!e.da) z = e.x < L + 10 ? 1 : -1; else if (P.st === 'ko') z = ad < 120 ? -e.f : 0; else if (ad > nah) z = e.f; else if (ad < nah - 34 && e.k === 'stecher') z = -e.f;
    // Abstand unter Gegnern
    for (const o of G.foes) if (o !== e && !o.flug && o.st !== 'tot' && abs(o.x - e.x) < 34) e.x += (e.x < o.x ? -1 : 1) * .5;
    e.vx += (z * A.v - e.vx) * .2; e.x += e.vx; falle(e); e.warte--;
    const dran = G.foes.filter(o => o.st === 'holt' || o.st === 'haut').length;
    if (e.da && ad < (sprung ? 210 : wurf ? 270 : A.weit - 6) && e.warte <= 0 && dran < 2 && abs(P.y - e.y) < 90 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; e.n = A.stark && (Math.random() < .5 || e.hp < A.hp / 2) ? 'c' : e.k === 'fahl' && Math.random() < .35 ? 'c' : 'a'; e.sprung = sprung; e.wurf = wurf; if (sprung || wurf) e.n = 'c'; Ton.spiel('warn'); }
  } else if (e.st === 'holt') { e.vx *= .7; falle(e); if (e.t > A.wind + (e.n === 'c' ? 6 : 0)) { e.st = 'haut'; e.t = 0; if (e.sprung) { e.st = 'wirbel'; e.vy = -7.6; e.boden = false; e.vx = klemm(d / 36, -5, 5); Ton.spiel('husch'); return; } if (e.wurf) G.shots.push({ k: 'stachel', von: 'boese', kaputt: 1, x: e.x + e.f * 40, y: e.y - 96, vx: klemm(d / 46, -5, 5), vy: -5, t: 0, T: 160, dmg: A.dmg }); e.vx = e.f * (A.stark ? 2.4 : 3.4); Ton.spiel(A.stark ? 'schwer' : 'schwung'); hieb(e, e.k === 'stecher' ? 'a' : e.n, A.weit - 6, A.stark ? 18 : 9, A.stark ? '#ff7a3a' : '#ff4a6a'); if (A.stark && e.n === 'c') { wackel(6); Ton.spiel('wumms'); staub(e.x + e.f * 70, GY, 8); for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'boese', x: e.x + f * 60, y: GY, vx: f * 3.2, vy: 0, t: 0, T: 60, dmg: 12, c: '#ff7a3a' }); } } }
  else if (e.st === 'wirbel') { falle(e); e.x += e.vx; if (e.t % 5 === 1) { G.fx.push({ k: 'spur', e, dx: 0, dy: -52, R: 54, a0: e.t * 40, a1: e.t * 40 + 200, sy: 1, th: 10, col: '#d07aff', f: e.f, t: 0, T: 8 }); } if (abs(P.x - e.x) < 44 && P.y > e.y - 100 && P.y - 90 < e.y) aua(A.dmg, e.x); if (e.boden) { e.st = 'ruht'; e.t = 0; staub(e.x, e.y, 5); } }
  else if (e.st === 'haut') { e.x += e.vx; e.vx *= .85; falle(e); const a = P.x - e.x; if (a * e.f > -14 && a * e.f < A.weit && P.y > e.y - 84 && P.y - 90 < e.y) aua(A.dmg, e.x, A.stark ? 4 : 2.6); if (e.t > A.hit) { e.st = 'ruht'; e.t = 0; } }
  else if (e.st === 'ruht') { e.vx *= .8; falle(e); if (e.t > A.rec) { e.st = 'geht'; e.t = 0; e.warte = rnd(30, 80); } }
  if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
}
const EIGEN = {
  igel(e, A, d, ad, L, R) {
    if (e.st === 'bombe') { e.x += e.vx; e.y += e.vy; e.vy += .1; e.vx *= .97; const o = G.foes.some(o => o !== e && o.st !== 'tot' && o.da && abs(o.x - e.x) < 26 && abs(o.y - (ART[o.k].h || 88) / 2 - e.y) < 50); if (e.t > 26 || e.y > GY - 12 || o || G.boss && !G.cut && abs(G.boss.x - e.x) < 80 && abs(G.boss.y - e.y) < 40) { e.st = 'tot'; e.t = 60; G.besiegt++; e.weg = 1; knall(e.x, e.y, true); } return; }
    if (e.st === 'holt') { e.vx *= .9; e.x += e.vx; if (e.t > 42) { e.st = 'tot'; e.t = 60; e.weg = 1; knall(e.x, e.y, false); } return; }
    const a = Math.atan2(P.y - 52 - e.y, d), v = Math.hypot(d, P.y - 52 - e.y); e.vx += (cos(a) * A.v - e.vx) * .05; e.vy = sin(a) * A.v * .8 + sin(G.t * .07 + e.ph) * .5; e.x += e.vx; e.y += e.vy; e.f = sign(d) || 1; if (e.da && v < 58 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); }
  },
  manta(e, A) { e.f = -1; e.x -= A.v; e.y = e.y0 ??= e.y; e.y = e.y0 + sin(e.anim * .04) * 16; if (e.st === 'weh') e.st = 'geht'; },
  krebs(e, A, d, ad, L, R) {
    if (e.st === 'um' || e.st === 'weh' || e.st === 'fliegt' || e.st === 'liegt') { falle(e); e.x += e.vx; if (e.boden) e.vx *= .86; if (e.t > (e.T || 60)) { e.st = 'geht'; e.t = 0; e.warte = 20; } }
    else if (e.st === 'geht') { if (!e.da) e.f = e.x < L + 10 ? 1 : -1; else if (e.t % 30 === 0) e.f = sign(d) || 1; const z = e.da && (ad < A.nah || P.st === 'ko') ? 0 : e.f; e.vx += (z * A.v - e.vx) * .15; e.x += e.vx; falle(e); if (e.los && !grund(e.x + e.vx * 6)) { e.x -= e.vx * 2; e.vx = 0; } if (e.da && --e.warte <= 0 && ad < A.weit && abs(P.y - e.y) < 60 && P.st !== 'ko') { e.f = sign(d) || 1; e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); if (e.t > A.wind) { e.st = 'haut'; e.t = 0; e.vx = e.f * 5; Ton.spiel('schwung'); } }
    else if (e.st === 'haut') { e.x += e.vx; e.vx *= .86; falle(e); const a = (P.x - e.x) * e.f; if (a > -10 && a < A.weit && P.y > e.y - 30) aua(A.dmg, e.x); if (e.t > A.hit) { e.st = 'ruht'; e.t = 0; } }
    else { falle(e); if (e.t > A.rec) { e.st = 'geht'; e.t = 0; e.warte = rnd(20, 60); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  muraene(e, A, d, ad) { // hoch: 0 im Loch bis 1 ganz draußen
    e.hoch ??= 0; if (e.st === 'weh') e.st = 'geht';
    if (e.st === 'geht') { e.hoch = Math.max(0, e.hoch - .07); e.da = e.hoch > .4; e.f = sign(d) || 1; if (ad < 96 && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { e.da = false; if (e.t % 5 === 0) staub(e.x, e.y - 6, 2); if (e.t > 36) { e.st = 'haut'; e.t = 0; Ton.spiel('schwer'); } }
    else { e.hoch = Math.min(1, e.hoch + .16); e.da = true; if (e.t < 26 && abs(d) < 34 && P.y > e.y - 100 * e.hoch) aua(A.dmg, e.x); if (e.t > 84) { e.st = 'geht'; e.t = 0; e.warte = rnd(40, 80); } }
  },
  stern(e, A, d, ad, L, R) { // duckt sich, rollt dann durch
    if (e.st === 'weh' || e.st === 'fliegt' || e.st === 'liegt') { falle(e); e.x += e.vx; if (e.boden) e.vx *= .85; e.roll = (e.roll || 0) - e.vx / 28; if (e.t > 34) { e.st = 'geht'; e.t = 0; } }
    else if (e.st === 'geht') { falle(e); e.f = e.da ? sign(d) || 1 : e.x < L + 10 ? 1 : -1; if (!e.da) { e.x += e.f * 1.6; e.roll = (e.roll || 0) + e.f * .06; } else if (e.t > 34 + e.warte && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); e.roll = (e.roll || 0) - e.f * .1; if (e.t > 26) { e.st = 'haut'; e.t = 0; e.vx = e.f * A.v; e.warte = rnd(0, 40); Ton.spiel('husch'); } }
    else { falle(e); e.x += e.vx; e.roll = (e.roll || 0) + e.vx / 28; if (abs(P.x - e.x) < 32 && P.y > e.y - 50) aua(A.dmg, e.x); if (e.t % 5 === 0) staub(e.x, e.y, 1); if (e.x < L + 26 && e.vx < 0 || e.x > R - 26 && e.vx > 0) { e.vx *= -.8; e.x = klemm(e.x, L + 26, R - 26); wackel(2); } if (!grund(e.x + e.vx * 6)) e.vx *= -1; if (e.t > 88) { e.st = 'geht'; e.t = 0; } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 18, R - 18);
  },
  fass(e, A, d, ad, L, R) { // im Fass geschützt, zum Schießen muss er heraus
    if (e.st === 'weh' || e.st === 'fliegt' || e.st === 'liegt') { falle(e); e.x += e.vx; if (e.boden) e.vx *= .8; if (e.t > 22) { e.st = 'ruht'; e.t = 30; } }
    else if (e.st === 'geht') { falle(e); e.f = e.da ? sign(d) || 1 : e.x < L + 10 ? 1 : -1; const z = !e.da || ad > 190 ? e.f : ad < 90 ? -e.f : 0; if (z && grund(e.x + z * 24) || !e.da) e.x += z * A.v; e.vx = z * A.v; if (e.da && --e.warte <= 0 && ad < 290 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.st === 'holt') { falle(e); if (e.t > 40) { e.st = 'ruht'; e.t = 0; Ton.spiel('schwer'); staub(e.x + e.f * 40, e.y - 34, 5); G.shots.push({ k: 'kanone', von: 'boese', kaputt: 1, x: e.x + e.f * 46, y: e.y - 36, vx: e.f * 4.6, vy: 0, t: 0, T: 120, dmg: A.dmg }); } }
    else { falle(e); if (e.t > 62) { e.st = 'geht'; e.t = 0; e.warte = rnd(60, 110); } }
    if (e.da && !e.los) e.x = klemm(e.x, L + 24, R - 24);
  },
  mine(e, A, d) { e.y0 ??= e.y; e.y = e.y0 + sin(e.anim * .04 + e.ph) * 7; const n = Math.hypot(d, P.y - 46 - e.y); if (e.st === 'holt') { if (e.t > 26) { e.st = 'tot'; e.t = 60; e.weg = 1; knall(e.x, e.y, false); } } else if (e.da && n < 58 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } },
  pferd(e, A, d, ad, L, R) {
    if (e.st === 'weh') { e.vx *= .9; e.x += e.vx; e.y += e.vy; if (e.t > e.T) { e.st = 'geht'; e.t = 0; } return; }
    const zx = klemm(P.x - (sign(d) || 1) * 160, L + 40, R - 40), zy = 128 + sin(G.t * .035 + e.ph) * 26; e.f = sign(d) || 1; if (e.st === 'geht' || !e.da) { e.x += klemm((zx - e.x) * .02, -A.v, A.v); e.y += klemm((zy - e.y) * .04, -1.2, 1.2); if (e.da && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; Ton.spiel('warn'); } }
    else if (e.t > 34) { if ((e.t - 35) % 9 === 0) { const i = (e.t - 35) / 9; G.shots.push({ k: 'glutball', von: 'boese', kaputt: 1, x: e.x + e.f * 22, y: e.y - 28, vx: klemm(d / 62, -4, 4) + (i - 1) * .7, vy: -2.6, t: 0, T: 180, dmg: A.dmg }); Ton.spiel('schuss'); if (i >= 2) { e.st = 'geht'; e.t = 0; e.warte = rnd(80, 130); } } }
  },
  schnecke(e, A, d, ad) { if (e.st === 'weh') e.st = 'geht'; if (e.st === 'holt') { if (e.t > 34) { e.st = 'ruht'; e.t = 0; G.shots.push({ k: 'pfeil', von: 'boese', kaputt: 1, x: e.x + e.f * 44, y: e.y - 20, vx: e.f * 3.6, vy: 0, t: 0, T: 120, dmg: A.dmg }); Ton.spiel('schuss'); } } else { e.f = sign(d) || 1; if (e.st === 'ruht' && e.t > 24) e.st = 'geht'; if (ad < 260 && --e.warte <= 0 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; e.warte = rnd(80, 130); Ton.spiel('warn'); } } }
};
function gegnerBild(e) {
  if (ART[e.k].ranger) return rangerBild(e);
  if (ART[e.k].tier === 2) return tier2Bild(e); if (ART[e.k].tier === 3) return tier3Bild(e); if (ART[e.k].tier === 4) return tier4Bild(e);
  if (ART[e.k].tier) { const T = BILDER.tiere; if (e.k === 'igel') return e.st === 'holt' ? hin(T.igelA, e.t, 27) : e.st === 'bombe' ? T.igelA[3] : zyk(T.igel, e.anim, 28); if (e.k === 'manta') return zyk(T.manta, e.anim, 36); if (e.k === 'krebs') return e.st === 'holt' ? hin(T.krebsA, e.t, 9) : e.st === 'haut' || e.st === 'ruht' && e.t < 10 ? hin(T.krebsB, e.st === 'ruht' ? 9 : e.t, 4) : abs(e.vx) > .3 || e.st === 'um' ? zyk(T.krebs, e.anim, 16) : T.krebs[0]; if (e.k === 'stern') return zyk(T.stern, e.roll || 0, PI * .4); if (e.k === 'fass') return e.st === 'holt' && e.t > 8 || e.st === 'ruht' ? hin(T.fassA, e.st === 'ruht' ? 9 : e.t - 8, 9) : abs(e.vx) > .2 ? zyk(T.fass, e.anim, 24) : T.fass[0]; if (e.k === 'mine') return zyk(T.mine, e.anim, 40); if (e.k === 'pferd') return e.st === 'holt' ? hin(T.pferdA, e.t, 9) : zyk(T.pferd, e.anim, 28); if (e.k === 'muraene') return T.muraene[e.st === 'haut' ? klemm(Math.floor(e.t < 40 ? e.t / 2 : (52 - e.t) / 3), 0, 3) : 0]; return T.schnecke[e.st === 'holt' ? klemm(Math.floor(e.t / 6), 0, 3) : e.st === 'ruht' ? klemm(3 - Math.floor(e.t / 4), 0, 3) : 0]; }
  const B = BILDER[e.k], A = ART[e.k]; if (e.flug) return zyk(B.idle, e.anim, 48);
  if (e.st === 'tot' || e.st === 'fliegt') return e.boden && e.t > 3 ? B.ko[3] : e.t < 5 ? B.hurt[0] : B.ko[Math.min(2, Math.floor((e.t - 5) / 6))]; if (e.st === 'liegt') return B.ko[3];
  if (e.st === 'wirbel') return B.l[3 + Math.floor(e.t * .9) % 7]; if (e.st === 'weh') return hin(B.hurt, e.t, e.T || 16);
  if (e.st === 'holt') return SF(B[e.n], Math.min(0, -1 + e.t / (A.wind * .55))); if (e.st === 'haut') return SF(B[e.n], Math.min(2, e.t * .7)); if (e.st === 'ruht') return SF(B[e.n], 2 + klemm((e.t - 6) / (A.rec - 10), 0, 1) * 2);
  return abs(e.vx) > .4 ? zyk(B.run, e.anim, 48) : zyk(B.idle, e.anim, 54);
}

/* ---------- Kampfplätze ---------- */
const FAHL = () => ['Die Fahle Flut', 'Die Fahle Dürre', 'Die Fahle Leere', 'Das Amt', 'Das Haus'][region(V.n) - 1];
function kampfTick() {
  const K = KAMPF[G.kampf]; if (G.lose.length && G.lose[0][0] < G.camx + W + 30) { const [x, k, y, last] = G.lose.shift(); const e = neuerGegner(k, x, y || (ART[k].flug ? 100 : GY)); e.los = 1; e.last = last; if (ART[k].fest) e.da = k !== 'muraene' && !ART[k].grab; }
  const vorn = Math.max(...TRUPP.filter(p => !p.raus).map(p => p.x)), hinten = Math.min(...TRUPP.filter(p => !p.raus).map(p => p.x));
  if (!G.lock && K && vorn > K.x + 170 && hinten > K.x + 24) { G.lock = [K.x, K.x + K.b]; G.welle = G.stand?.kampf === G.kampf && G.stand.welle || 0; G.pause = 20; sag('Achtung!', FAHL() + (V.n > 20 ? ' rückt näher' : V.n > 15 ? ' ruft euch auf' : ' greift an')); }
  if (G.lock && K && !G.boss && !G.foes.some(e => e.st !== 'tot' && !e.los) && --G.pause < 0) {
    if (G.welle < K.w.length) { K.w[G.welle].forEach((s, i) => { const [k, r] = s.split(' '); neuerGegner(k, r === 'l' ? G.lock[0] - 30 - i * 40 : G.lock[1] + 30 + i * 40, ART[k].flug ? 90 : GY); if (k === 'brecher') sag('Schildbrecher', 'Seine Axt deckt ihn. Bero bricht die Deckung.'); if (ART[k].ranger) rangerKommt(G.foes.at(-1)); }); G.welle++; G.pause = 40; }
    else { G.lock = null; G.kampf++; sichern(P.x); sag('Weiter!', 'Zwischenstand gesichert'); G.pfeil = 200; Ton.spiel('gut'); }
  }
  if (!G.boss && !G.lock && vorn > BOSSX + 90 && hinten > BOSSX + 24 && G.kampf >= KAMPF.length) {
    sichern(BOSSX - 160); G.lock = [BOSSX, BOSSX + W]; G.foes = G.foes.filter(e => e.st === 'tot'); G.shots = [];
    const O = BOSSE[V.boss]; G.boss = { x: BOSSX + W + 160, y: O.y, vx: 0, vy: 0, f: -1, hp: O.hp, max: O.hp, st: 'auftritt', t: 0, anim: 0, n: 0 }; Ton.musik(V.bossmusik); sag(O.name, V.n === 25 ? 'Er weiß noch, wo du eben standest' : V.n === 24 ? 'Er schaukelt, und das Haus schaukelt mit' : V.n === 23 ? 'Sie sieht dich. Du siehst nur ihre Augen.' : V.n === 22 ? 'Er wäscht, bis nichts übrig ist' : V.n > 20 ? 'Er weiß, wie spät es wird' : V.n > 15 ? 'Niemand hält ihn. Er hält euch.' : FAHL() + ' hat den Kolox im Griff');
  }
}

/* ---------- Kampf um die Kolox ---------- */
const FY = GY + 2 - (BILDER.fang.lauf[0][3] - BILDER.fang.lauf[0][5]); // Fangors Körpermitte im Stand
const stand = b => { const r = BILDER[b].lauf[0]; return GY + 2 - (r[3] - r[5]); }, FYK = stand('krabbe');
const BOSSE = {
  hai: { name: 'HAMMRAK', kurz: 'Hammrak', hp: 1700, y: 90, w: 80, folge: ['sturm', 'schnapp', 'sturz', 'schuss', 'sturm', 'sturz', 'schnapp'], hilfe: 'qualle' },
  fang: { name: 'FANGOR', kurz: 'Fangor', hp: 2000, y: FY, w: 84, folge: ['hagel', 'welle', 'sprung', 'strahl', 'welle', 'hagel', 'sprung'], hilfe: 'igel' },
  narwal: { name: 'NARVOX', kurz: 'Narvox', hp: 2100, y: 90, w: 84, folge: ['lanze', 'regen', 'stoss', 'gesang', 'lanze', 'stoss', 'regen'], hilfe: 'stern' },
  krabbe: { name: 'KRABROK', kurz: 'Krabrok', hp: 2400, y: FYK, w: 84, folge: ['walze', 'moerser', 'schere', 'sog', 'walze', 'schere', 'moerser'], hilfe: 'igel' },
  rochen: { name: 'MANTARIS', kurz: 'Mantaris', hp: 2500, y: 80, w: 84, folge: ['bogen', 'klinge', 'regen', 'strom', 'bogen', 'klinge', 'strom'], hilfe: 'pferd' }
};
function bossWeiter() { const B = G.boss; B.wut = B.hp < B.max * .5; if (B.wut && !B.rief) { B.rief = 1; const O = BOSSE[V.boss]; const hy = ART[O.hilfe].flug ? 90 : GY; neuerGegner(O.hilfe, BOSSX - 30, hy); neuerGegner(O.hilfe, BOSSX + W + 30, hy); sag(O.kurz + ' tobt!'); } const F = BOSSE[V.boss].folge; B.st = F[B.n++ % F.length]; B.t = 0; B.opfer = 0; }
function bossTick() {
  const B = G.boss, L = BOSSX, R = BOSSX + W, s = B.wut ? 1.25 : 1; B.t++; B.anim++; if (B.weiss > 0) B.weiss--;
  const zu = (x, y, k = .05, v = 5) => { B.x += klemm((x - B.x) * k, -v, v); B.y += klemm((y - B.y) * k, -v, v); }, beruehrt = (dmg, w = 78) => { if (abs(P.x - B.x) < w && P.y > B.y - 14 && P.y - 84 < B.y + 20) aua(dmg, B.x, 4); };
  const T = B.t, mitte = L + W / 2; if (V.boss === 'fang') return fangTick(B, L, R, s, T, mitte); if (V.n > 15) return amtTick(B, L, R, s, T, mitte, zu, beruehrt); if (V.n > 10) return prismaTick(B, L, R, s, T, mitte, zu, beruehrt); if (V.n > 5) return wuesteTick(B, L, R, s, T, mitte, zu, beruehrt); if (V.boss !== 'hai') return koloxTick(B, L, R, s, T, mitte, zu, beruehrt);
  if (B.st === 'auftritt') { zu(R - 110, 100, .03, 4); if (T > 110) bossWeiter(); }
  else if (B.st === 'sturm') { // Ansturm knapp über dem Boden, endet an der Wand
    if (T === 1) { B.f = P.x < mitte ? -1 : 1; if (Math.random() < .5) B.f = -B.f; } const an = 58 / s;
    if (T < an + 26) { zu(B.f > 0 ? L + 40 : R - 40, 186, .07, 7); if (T > 26) B.warn = 1; if (T === 27) Ton.spiel('warn'); }
    else { B.warn = 0; if (T === Math.ceil(an + 26)) Ton.spiel('schwer'); B.x += B.f * 7.4 * s; B.y = 186; if (T % 3 === 0) staub(B.x - B.f * 60, GY, 2); beruehrt(16); if (B.f > 0 ? B.x > R - 84 : B.x < L + 84) { B.x = klemm(B.x, L + 84, R - 84); wackel(8); Ton.spiel('wumms'); B.st = 'benommen'; B.t = 0; B.T = 92 / s; funken(B.x + B.f * 90, B.y, '#ffd0a0', 16, 5); } }
  } else if (B.st === 'schnapp') { // Biss aus der Nähe
    if (T < 46) { B.f = sign(P.x - B.x) || 1; zu(klemm(P.x - B.f * 150, L + 70, R - 70), 172, .06, 5); } else if (T < 78 / s) { B.warn = 2; if (T === 46) Ton.spiel('warn'); } else if (T < 78 / s + 16) { B.warn = 0; B.x += B.f * 6.5; beruehrt(15, 92); } else if (T > 150) bossWeiter(); B.x = klemm(B.x, L + 60, R - 60);
  } else if (B.st === 'sturz') { // Sturzflug auf die markierte Stelle
    if (T < 70 / s) { B.f = sign(P.x - B.x) || B.f; zu(P.x - B.f * 26, 34, .08, 6); B.ziel = klemm(P.x, L + 60, R - 60); if (T === 30) Ton.spiel('warn'); }
    else if (T < 92 / s) { B.warn = 3; zu(B.ziel - B.f * 26, 26, .2, 8); } else { B.warn = 0; B.y += 11; beruehrt(18, 56); if (B.y > 176) { B.y = 176; wackel(10); Ton.spiel('wumms'); staub(B.x, GY, 14); for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'boese', x: B.x + f * 50, y: GY, vx: f * 3.6 * s, vy: 0, t: 0, T: 90, dmg: 13, c: '#ff3a7a' }); B.st = 'benommen'; B.t = 0; B.T = 135 / s; } }
  } else if (B.st === 'schuss') { // Torpedos, zerschlagbar
    B.f = sign(P.x - B.x) || 1; zu(P.x < mitte ? R - 90 : L + 90, 96 + sin(T * .06) * 10, .05, 5); const n = B.wut ? 5 : 3; if (T > 50 && (T - 50) % 24 === 0 && (T - 50) / 24 <= n) { G.shots.push({ k: 'torpedo', von: 'boese', kaputt: 1, x: B.x + B.f * 40, y: B.y + 18, vx: B.f * 2.4, vy: 1, t: 0, T: 210, dmg: 12 }); Ton.spiel('schuss'); } if (T > 90 + n * 24) bossWeiter();
  } else if (B.st === 'benommen') { B.y += (184 - B.y) * .12; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 20, vx: 0, vy: -1, c: '#ffffff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); }
}
function fangTick(B, L, R, s, T, mitte) {
  const vorn = (weit, dmg) => { const a = (P.x - B.x) * B.f; if (a > -20 && a < weit && P.y > B.y - 40) aua(dmg, B.x, 4); }, geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return abs(d) <= v; }, muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; };
  B.lauf = false; B.bild = null;
  if (B.st === 'auftritt') { geh(R - 110, 2.4); if (T > 110) bossWeiter(); }
  else if (B.st === 'hagel') { // schnelle Schläge im Vorwärtsgehen
    const an = 70, los_ = an + 30 / s; if (T < an) { B.f = sign(P.x - B.x) || B.f; const z = P.x - B.f * 130; if (geh(klemm(z, L + 80, R - 80), 2.4 * s) && T > 20) B.t = an; } else if (T < los_) { B.warn = 2; B.bild = 'holt'; if (T === an + 1) Ton.spiel('warn'); }
    else { B.warn = 0; const u = Math.floor(T - los_), i = u % 12; if (i === 0) Ton.spiel('schwung'); B.bild = i < 5 ? 'holt' : 'hieb'; B.x = klemm(B.x + B.f * (i < 5 ? 2.4 : .6), L + 80, R - 80); if (i >= 5 && i < 9) vorn(168, 13); if (i === 5) stern(B.x + B.f * 150, B.y - 4, '#ff9ac0', 14); if (u >= (B.wut ? 71 : 47)) muede(95); }
  } else if (B.st === 'welle') { // Druckwellen: unten springen, oben stehen bleiben
    const weg = P.x < mitte ? R - 90 : L + 90; if (T < 60) { if (T === 1) B.ziel = weg; if (geh(B.ziel, 4 * s)) B.f = sign(P.x - B.x) || B.f; else B.f = sign(B.ziel - B.x) || B.f; } else { B.f = sign(mitte - B.x) || 1; const u = T - 60, n = Math.floor(u / 34), i = u % 34; if (n >= (B.wut ? 6 : 4)) return muede(70); if (i === 1) Ton.spiel('warn'); B.bild = i < 22 ? 'holt' : 'hieb'; B.lad = i < 22 ? (n % 2 ? 'hoch' : 'tief') : null; if (i === 22) { Ton.spiel('schwer'); wackel(3); G.shots.push({ k: 'druck', von: 'boese', x: B.x + B.f * 120, y: n % 2 ? GY - 108 : GY - 16, vx: B.f * 4.4 * s, vy: 0, t: 0, T: 130, dmg: 13 }); } }
  } else if (B.st === 'sprung') { // Satz auf die markierte Stelle
    if (T < 34) { B.f = sign(P.x - B.x) || B.f; B.bild = 'holt'; B.ziel = klemm(P.x, L + 70, R - 70); B.von = B.x; B.warn = 3; if (T === 8) Ton.spiel('warn'); } else { B.bild = 'flug'; B.warn = 3; const k = Math.min(1, (T - 34) / (44 / s)); B.x = B.von + (B.ziel - B.von) * k; B.y = FY - sin(k * PI) * 130; if (k > .55 && abs(P.x - B.x) < 74 && P.y - 84 < B.y + 30 && P.y > B.y - 30) aua(17, B.x, 4); if (k >= 1) { B.y = FY; wackel(10); Ton.spiel('wumms'); staub(B.x, GY, 16); for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'boese', x: B.x + f * 60, y: GY, vx: f * 3.8 * s, vy: 0, t: 0, T: 90, dmg: 13, c: '#ff3a7a' }); muede(135); } }
  } else if (B.st === 'strahl') { // Augenstrahl wandert über den Boden
    if (T < 50) { B.f = sign(P.x - B.x) || B.f; geh(B.f > 0 ? L + 90 : R - 90, 4); B.zx = B.x + B.f * 100; } else if (T < 50 + 34) { B.f = sign(mitte - B.x) || 1; B.zx = B.x + B.f * 100; B.zielen = true; if (T === 51) Ton.spiel('warn'); } else { B.zielen = false; B.brennt = true; const u = T - 84; B.zx += B.f * 5 * s; if (u % 6 === 0) Ton.spiel('schuss'); staub(B.zx, GY, 1); funken(B.zx, GY - 3, '#ff7aa8', 2, 3); if (abs(P.x - B.zx) < 22 && P.y > GY - 30) aua(15, B.zx, 3); if (B.zx > R + 20 || B.zx < L - 20) { B.brennt = false; muede(80); } }
  } else if (B.st === 'benommen') { B.y = FY; B.brennt = B.zielen = false; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 30, vx: 0, vy: -1, c: '#ffffff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); }
}
const BALL = o => G.shots.push({ von: 'boese', vx: 0, vy: 0, t: 0, T: 160, dmg: 12, ...o });
function koloxTick(B, L, R, s, T, mitte, zu, beruehrt) {
  const boden = V.boss === 'krabbe', muede = t => { B.st = 'benommen'; B.t = 0; B.T = t / s; B.warn = 0; B.unten = false; }, seite = () => P.x < mitte ? 1 : -1;
  const geh = (x, v) => { const d = x - B.x; B.x += klemm(d, -v, v); B.lauf = abs(d) > v; return !B.lauf; }, vorn = (weit, dmg) => { const a = (P.x - B.x) * B.f; if (a > -20 && a < weit && P.y > B.y - 50) aua(dmg, B.x, 4); };
  B.lauf = false; B.bild = null;
  if (B.st === 'auftritt') { if (boden) geh(R - 110, 2.4); else zu(R - 110, 96, .03, 4); if (T > 110) bossWeiter(); return; }
  if (B.st === 'benommen') { B.y += ((boden ? FYK : 184) - B.y) * .14; B.bild = 'stun'; if (T % 9 === 0) G.fx.push({ k: 'p', x: B.x + rnd(-60, 60), y: B.y - 24, vx: 0, vy: -1, c: '#ffffff', t: 0, T: 20, g: 0, s: 2 }); if (T > B.T) bossWeiter(); return; }
  /* Narvox */
  if (B.st === 'lanze') { // zwei bis drei Stöße auf Höhe der Figur
    if (T === 1) { B.zahl = B.wut ? 3 : 2; B.f = seite(); B.z0 = 0; } const u = T - B.z0;
    if (u < 44 / s) { zu(B.f > 0 ? L + 30 : R - 30, B.ziel = klemm(P.y - 44, 96, 184), .1, 9); } else if (u < 66 / s) { B.bild = 'stoss'; B.warn = 1; B.wy = B.y - 20; B.wh = 40; if (u < 45 / s + 1) Ton.spiel('warn'); }
    else { B.warn = 0; B.bild = 'stoss'; if (u % 3 === 0) funken(B.x - B.f * 60, B.y, '#ff7ae0', 2, 2); B.x += B.f * 9.4 * s; beruehrt(16, 96); if (B.f > 0 ? B.x > R - 60 : B.x < L + 60) { wackel(6); Ton.spiel('wumms'); B.x = klemm(B.x, L + 60, R - 60); if (--B.zahl > 0) { B.f = -B.f; B.z0 = T; } else muede(105); } }
  } else if (B.st === 'regen' && V.boss === 'narwal') { // rammt die Decke, Zapfen fallen
    if (T < 50) zu(mitte, 74, .06, 6); else if (T < 72) { B.bild = 'steil'; zu(mitte, 104, .1, 4); if (T === 51) Ton.spiel('warn'); } else if (T < 84) { B.bild = 'steil'; B.y -= 5; if (T === 83) { wackel(10); Ton.spiel('wumms'); const n = B.wut ? 9 : 7, luecke = Math.floor(rnd(0, n)); for (let i = 0; i < n; i++) if (i !== luecke) BALL({ k: 'zapfen', x: L + 36 + i * (W - 72) / (n - 1), y: 8, warte: 34 + (i * 5) % 16, T: 260, dmg: 13 }); } } else { zu(mitte, 80, .04, 3); if (T > 190) bossWeiter(); }
  } else if (B.st === 'stoss') { // taucht unter und bricht von unten durch
    if (T === 1) { B.zahl = B.wut ? 3 : 2; B.z0 = 0; } const u = T - B.z0;
    if (u < 40 && B.z0 === 0) { zu(P.x < mitte ? R - 110 : L + 110, 70, .06, 6); } else if (u < 70 && !B.unten) { B.bild = 'sturz'; B.y += 9; if (B.y > 340) { B.unten = true; staub(B.x, GY, 14); wackel(5); Ton.spiel('schwer'); } }
    else { B.unten = true; B.v0 ??= T; const w = T - B.v0; if (w < 40 / s) B.ziel = klemm(P.x, L + 50, R - 50); else if (w < 66 / s) { B.warn = 3; if (T % 4 === 0) staub(B.ziel, GY, 3); if (w < 40 / s + 1) Ton.spiel('warn'); } else { B.warn = 0; B.unten = false; B.bild = 'steil'; if (w < 66 / s + 1) { B.x = B.ziel; B.y = 330; Ton.spiel('wumms'); wackel(8); staub(B.x, GY, 16); for (const f of [1, -1]) BALL({ k: 'welle', x: B.x + f * 30, y: GY, vx: f * 3.6 * s, T: 80, c: '#8adcff' }); } B.y -= 12; if (abs(P.x - B.x) < 38 && P.y > B.y - 90 && P.y - 84 < B.y + 90) aua(17, B.x, 4); if (B.y < 40) { B.v0 = undefined; if (--B.zahl > 0) { B.z0 = T - 41; B.unten = false; B.y = 40; } else muede(125); } } }
  } else if (B.st === 'gesang') { // Klangringe mit Lücken
    zu(P.x < mitte ? R - 130 : L + 130, 88 + sin(T * .05) * 10, .05, 5); B.f = sign(P.x - B.x) || 1; const n = B.wut ? 5 : 4; if (T > 46 && (T - 46) % 34 === 0) { const i = (T - 46) / 34; Ton.spiel('feder'); G.fx.push({ k: 'ring', x: B.x, y: B.y, c: '#ff7ae0', R: 50, t: 0, T: 14 }); for (let q = 0; q < 11; q++) { const a = q * 2 * PI / 11 + i * .28; BALL({ k: 'ton', kaputt: 1, x: B.x, y: B.y, vx: cos(a) * 2.3, vy: sin(a) * 2.3, T: 220, dmg: 10 }); } if (i >= n) muede(60); }
  /* Krabrok */
  } else if (B.st === 'walze') {
    if (T === 1) B.f = seite(); if (T < 62 / s) { geh(B.f > 0 ? L + 84 : R - 84, 6); if (T > 24) { B.warn = 1; B.wy = GY - 70; B.wh = 70; B.bild = 'holt'; } if (T === 25) Ton.spiel('warn'); } else { B.warn = 0; B.lauf = true; B.x += B.f * 6.6 * s; if (T % 3 === 0) staub(B.x - B.f * 50, GY, 2); beruehrt(16, 80); if (B.f > 0 ? B.x > R - 80 : B.x < L + 80) { B.x = klemm(B.x, L + 80, R - 80); wackel(10); Ton.spiel('wumms'); muede(125); } }
  } else if (B.st === 'moerser') {
    B.f = sign(P.x - B.x) || B.f; if (T < 40) geh(P.x < mitte ? R - 90 : L + 90, 4); else { const u = T - 40, n = B.wut ? 9 : 6, i = u % 17; B.bild = i < 9 ? 'holt' : 'hieb'; if (i === 9) { const z = P.x + rnd(-70, 70), x = B.x + B.f * 40, y = B.y - 40; BALL({ k: 'stachel', kaputt: 1, x, y, vx: klemm((z - x) / 56, -6, 6), vy: -5.4, T: 170 }); Ton.spiel('schuss'); } if (u > n * 17) bossWeiter(); }
  } else if (B.st === 'schere') { // zwei schwere Hiebe
    if (T === 1) { B.zahl = B.wut ? 3 : 2; B.z0 = 0; } const u = T - B.z0;
    if (B.phase !== 1) { B.f = sign(P.x - B.x) || B.f; if (geh(klemm(P.x - B.f * 120, L + 80, R - 80), 3 * s) || u > 60) { B.phase = 1; B.z0 = T; Ton.spiel('warn'); } } else if (u < 30 / s) { B.bild = 'holt'; B.warn = 2; } else { B.warn = 0; B.bild = 'hieb'; if (u < 30 / s + 1) { wackel(7); Ton.spiel('wumms'); staub(B.x + B.f * 110, GY, 10); BALL({ k: 'welle', x: B.x + B.f * 130, y: GY, vx: B.f * 4 * s, T: 80, c: '#ff3a7a' }); } if (u < 30 / s + 7) vorn(165, 16); if (u > 30 / s + 22) { B.phase = 0; B.z0 = T; if (--B.zahl <= 0) muede(95); } }
  } else if (B.st === 'sog') { // zieht die Figur heran und schnappt zu
    if (T < 34) { geh(mitte, 5); B.f = sign(P.x - B.x) || B.f; } else if (T < 140) { B.bild = 'holt'; B.f = sign(P.x - B.x) || B.f; if (T === 35) Ton.spiel('schwer'); P.x += sign(B.x - P.x) * (P.st === 'dash' ? 0 : B.wut ? 1.9 : 1.6); rand(); for (let i = 0; i < 2; i++) { const a = rnd(0, 2 * PI), x = B.x + cos(a) * 200, y = B.y - 20 + sin(a) * 60; G.fx.push({ k: 'p', x, y, vx: -cos(a) * 7, vy: -sin(a) * 2, c: '#c8e0d0', t: 0, T: 24, g: 0, s: 2 }); } if (abs(P.x - B.x) < 96 && P.y > B.y - 40) { aua(18, B.x, 6); B.t = 140; } } else { B.bild = 'hieb'; if (T === 141) { wackel(6); Ton.spiel('wumms'); } if (T > 160) muede(100); }
  /* Mantaris */
  } else if (B.st === 'bogen') { // Sturzbogen quer durch die Arena
    if (T === 1) { B.zahl = B.wut ? 3 : 2; B.f = seite(); B.z0 = 0; } const u = T - B.z0, an = 40 / s;
    if (u < an) zu(B.f > 0 ? L + 40 : R - 40, 58, .1, 9); else if (u < an + 20) { B.warn = 3; B.ziel = mitte; if (u < an + 1) Ton.spiel('warn'); } else { B.warn = 0; const k = (u - an - 20) / (58 / s); B.x = (B.f > 0 ? L + 40 : R - 40) + B.f * (W - 80) * Math.min(1, k); B.y = 58 + sin(Math.min(1, k) * PI) * 128; B.bild = k < .5 ? 'sturz' : 'steil'; beruehrt(16, 80); if (k >= 1) { if (--B.zahl > 0) { B.f = -B.f; B.z0 = T; } else { wackel(5); muede(115); } } }
  } else if (B.st === 'regen') { // Glut regnet in Reihen, eine Lücke bleibt
    if (T === 1) { B.f = seite(); } if (T < 40) zu(B.f > 0 ? L + 20 : R - 20, 52, .1, 9); else { B.x += B.f * 3.9; B.y = 52 + sin(T * .1) * 6; if (T % 13 === 0) { BALL({ k: 'tropfen', x: B.x, y: B.y + 20, vy: 1.6, T: 140 }); Ton.spiel('schuss'); } if (B.x > R + 30 || B.x < L - 30) { if (B.wut && !B.zwei) { B.zwei = 1; B.f = -B.f; } else { B.zwei = 0; bossWeiter(); } } }
  } else if (B.st === 'klinge') { // Flügelklingen fliegen hin und zurück
    zu(P.x < mitte ? R - 80 : L + 80, 104, .06, 6); B.f = sign(P.x - B.x) || 1; const u = T - 44; if (u > 0 && u % 52 === 1) { const i = Math.floor(u / 52); if (i >= (B.wut ? 4 : 3)) return muede(70); Ton.spiel('schwung'); BALL({ k: 'sichel', x: B.x + B.f * 40, y: i % 2 ? GY - 96 : GY - 24, vx: B.f * 7.6, T: 130, dmg: 13 }); }
  } else if (B.st === 'strom') { // Boden blitzt: springen oder auf eine Plattform
    zu(mitte, 66, .06, 5); B.f = sign(P.x - B.x) || 1; const u = (T - 40) % 92, n = Math.floor((T - 40) / 92); if (T > 40) { if (n >= (B.wut ? 3 : 2)) { B.strom = 0; B.warn = 0; return muede(100); } if (u < 54 / s) { B.warn = 1; B.wy = GY - 12; B.wh = 16; B.strom = 0; if (u === 1) Ton.spiel('warn'); } else { B.warn = 0; B.strom = u < 54 / s + 22 ? 1 : 0; if (u < 54 / s + 1) { Ton.spiel('kraft'); wackel(5); } if (B.strom && P.y > GY - 8) aua(14, P.x - P.f, 1); } }
  }
}
function bossBild(B) {
  const S = BILDER[V.boss], cut = G.cut?.k === 'frei'; if (B.frei) return zyk(S.frei, B.anim, 42); if (B.st === 'benommen' || cut) return zyk(S.stun, B.anim, 40);
  if (V.boss === 'hai') return B.st === 'sturz' && B.t > 60 && !B.warn ? hin(S.dive, B.t - 60, 8) : B.st === 'schnapp' && B.t > 46 && B.t < 100 ? hin(S.bite, B.t - 46, 8) : zyk(S.swim, B.anim, B.st === 'sturm' ? 18 : 42);
  if (B.bild === 'rolle') return zyk(S.rolle, B.roll, PI / 5); if (B.bild === 'stun') return zyk(S.stun, B.anim, 40); if (S[B.bild]) { const F = S[B.bild], n = Math.floor(B.pose / 4); return F[n < F.length ? n : F.length > 5 ? 3 + n % 3 : F.length - 1]; }
  const z = Math.round(B.zug ?? 4); return z === 4 && (S.swim || B.lauf) ? zyk(S.swim || S.lauf, B.anim, S.swim ? 28 : 16) : S.zug[z];
}
const ZIEL = { holt: 0, steil: 0, hieb: 8, sturz: 8 };
function bossPose(B) { // holt sichtbar aus und schlägt schnell zu, statt zwischen den Posen zu springen
  B.pose = B.bild === B.altBild ? (B.pose || 0) + 1 : 0; B.altBild = B.bild; const z = ZIEL[B.bild] ?? 4, a = B.zug ?? 4, v = z === 8 ? 1.7 : z === 0 ? .55 : .45; B.zug = a + klemm(z - a, -v, v);
}
function bossTreffer(dmg, o) {
  const B = G.boss, c = o.farbe || HELD[G.held].g, off = B.st === 'benommen'; B.hp -= dmg * (off ? 1.35 : .6); B.weiss = 5; const x = o.fern ? B.x + rnd(-60, 60) : klemm(P.x + P.f * 60, B.x - 70, B.x + 70), y = B.y + rnd(-10, 14); stern(x, y, c, off ? 20 : 12); funken(x, y, c, 9); Ton.spiel(off ? 'treffer' : 'klirr');
  if (B.hp <= 0) { B.hp = 0; B.warn = 0; B.brennt = B.zielen = false; B.lad = null; B.strom = 0; B.unten = false; G.shots = []; for (const e of G.foes) if (e.st !== 'tot') sterbe(e); G.cut = { k: 'frei', t: 0 }; G.stopp = 24; wackel(10); Ton.musik(null); Ton.spiel('wumms'); loslassen(); for (const p of TRUPP) if (p.st !== 'ko') { p.st = 'frei'; p.vx = 0; } G.lupe = 0; sag(''); }
}

/* ---------- Geschosse, Funde ---------- */
function geschosse() {
  for (const s of G.shots) {
    if (s.von === 'boese') naechster(s.x + s.vx, s.y);
    s.t++; if (FLUG2[s.k] && FLUG2[s.k](s)) continue;
    if (s.k === 'zapfen') { if (s.warte > 0) { s.warte--; continue; } s.vy += .3; if (s.y > GY - 44) { s.t = s.T; funken(s.x, GY - 14, '#a8dcf4', 10, 4); Ton.spiel('klirrtopf'); } if (abs(P.x - s.x) < 18 && s.y + 46 > P.y - 88 && s.y < P.y) aua(s.dmg, s.x); s.y += s.vy; continue; }
    if (s.k === 'glutball' || s.k === 'tropfen') { s.vy += s.k === 'tropfen' ? .07 : .1; if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: -.5, c: '#ff8a2a', t: 0, T: 14, g: 0, s: 2 }); if (s.y > GY - 6 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 6, '#ffb030', 6, 3); if (s.k === 'tropfen') { G.shots.push({ k: 'welle', von: 'boese', x: s.x, y: GY, vx: 0, vy: 0, t: 0, T: 30, dmg: 9, c: '#ff7a1a' }); } } }
    if (s.k === 'sichel') { s.vx -= sign(s.vx0 ??= s.vx) * .125; }
    if (s.k === 'stachel') { s.vy += .22; if (s.y > GY - 8 && grund(s.x)) { s.t = s.T; wackel(3); staub(s.x, GY, 6); funken(s.x, s.y, '#ffb84a', 10); Ton.spiel('treffer'); if (abs(P.x - s.x) < 34 && P.y > GY - 24) aua(s.dmg, s.x); } }
    if (s.k === 'torpedo') { const a = Math.atan2(P.y - 48 - s.y, P.x - s.x); s.vx += cos(a) * .07; s.vy += sin(a) * .07; const v = Math.hypot(s.vx, s.vy); if (v > 3) { s.vx *= 3 / v; s.vy *= 3 / v; } if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: -.4, c: '#bff4ff', t: 0, T: 18, g: 0, s: 2 }); if (s.y > GY - 4) { s.t = s.T; funken(s.x, s.y, '#ff8a5a', 10); } }
    if (s.k === 'gleve') { const w = TRUPP.find(p => p.held === 'suri' && !p.raus); if (w) dran(w); if (s.t < 28) s.vx *= .955; else { const dx = P.x - s.x, dy = P.y - 60 - s.y, d = Math.hypot(dx, dy) || 1; s.vx += dx / d * .6; s.vy += dy / d * .6; const v = Math.hypot(s.vx, s.vy); if (v > 9) { s.vx *= 9 / v; s.vy *= 9 / v; } if (d < 24) s.t = s.T; } if (s.t % 9 === 0) s.opfer.clear(); treffe([s.x - 40, s.y - 40, s.x + 40, s.y + 40], s.dmg, { opfer: s.opfer, kraft: 1, leise: 1, stoss: 1 }); }
    s.x += s.vx; s.y += s.vy; if (s.waffe) waffenSchuss(s);
    if (s.k === 'welle') { if (!grund(s.x)) s.t = s.T; if (s.von === 'gut') treffe([s.x - 18, s.y - 66, s.x + 18, s.y + 4], s.dmg, { opfer: s.opfer, kraft: 1, heb: 1, stoss: 3 }); }
    if (s.von === 'boese' && s.t < s.T) { const hoch = s.k === 'welle'; if (s.k === 'druck' || s.k === 'sichel') { if (abs(P.x - s.x) < (s.k === 'sichel' ? 28 : 20) && P.y - 88 < s.y + 13 && P.y > s.y - 13) aua(s.dmg, s.x - s.vx * 4); continue; } if (abs(P.x - s.x) < (hoch ? 17 : 18) && (hoch ? P.y > s.y - 26 : s.y > P.y - 94 && s.y < P.y + 2) && aua(s.dmg, s.x - s.vx * 4) && !hoch) s.t = s.T; }
  }
  G.shots = G.shots.filter(s => s.t < s.T);
  for (const i of G.items) {
    naechster(i.x, i.y);
    i.t++; i.vy = Math.min(i.vy + .2, 4); i.y += i.vy; let b = grund(i.x) ? GY - 14 : 999; for (const p of G.plat) if (abs(p.x - i.x) < p.w && i.y <= p.y) b = Math.min(b, p.y - 14); if (i.y > b) { i.y = b; i.vy = 0; }
    if (abs(P.x - i.x) < 30 && i.y > P.y - 100 && i.y < P.y + 10 && i.t > 12 && P.st !== 'ko') {
      i.weg = true; Ton.spiel('gut'); funken(i.x, i.y, i.k[0] === 'w' ? '#ffffff' : i.k === 'herz' ? '#ff5f7e' : '#5affea', 10, 2); if (i.k[0] === 'w') nimmWaffe(i.k.slice(1)); else if (i.k === 'kern') G.energie = Math.min(300, G.energie + (i.gross ? 100 : 40)); else if (i.gross) { for (const k in G.hp) if (G.hp[k] > 0) G.hp[k] = Math.min(100, G.hp[k] + 30); else { G.hp[k] = 40; sag(HELD[k].name + ' ist wieder dabei!'); break; } } else G.hp[G.held] = Math.min(100, G.hp[G.held] + 18);
    }
    if (i.t > (i.k[0] === 'w' ? 1500 : 900) || i.y > 400) i.weg = true;
  }
  G.items = G.items.filter(i => !i.weg);
}

/* ---------- Takt ---------- */
const lupeRuht = () => G.lupe > 1 && G.lupe % 3 !== 0;
function tick() {
  G.t++; if (G.wackel > 0) G.wackel *= .86; if (G.wackel < .3) G.wackel = 0; if (G.blitz > 0) G.blitz--;
  for (const f of G.fx) { f.t++; if (f.vx !== undefined) { f.x += f.vx; f.y += f.vy; f.vy += f.g; } } G.fx = G.fx.filter(f => f.t < f.T);
  if (G.msgT > 0 && --G.msgT === 0) $('msg').textContent = '';
  if (G.szene) return szeneTick(); if (LAB.an) labTick(); if (CODE.kraft) G.energie = 300;
  if (G.stopp > 0) { G.stopp--; return; }
  for (const e of EIN) for (const k in e.neu) if (e.neu[k] > 0) e.neu[k]--;
  if (G.duell) return duellTick(); if (G.mech) return mechTick();
  if (G.cut) return schnitt();
  if (!lupeRuht()) G.zeit++; if (G.pfeil > 0) G.pfeil--; if (G.serieT > 0 && --G.serieT === 0) { G.serie = 0; serieZeig(); } if (G.stilT > 0) G.stilT--; else if (G.stil > 0) { G.stil = Math.max(0, G.stil - .55); serieZeig(); } if (G.teamCd > 0) G.teamCd--;
  if (!lupeRuht()) for (const p of G.plat) if (p.m) { const v = sin(G.zeit * .018) * p.m; if (p.hoch) p.y = p.y0 + v; else { p.dx = p.x0 + v - p.x; p.x = p.x0 + v; } }
  fuerAlle(heldTick); if (G.menu || G.cut) return; const ruht = lupeRuht(); if (G.lupe > 0) { G.lupe--; G.lupeN = ruht ? G.lupeN + 1 : 0; }
  if (ruht) { const F = G.shots; G.shots = F.filter(s => s.von === 'gut'); geschosse(); G.shots = [...F.filter(s => s.von !== 'gut'), ...G.shots]; return kamera(); } // Zeitlupe: nur jeder dritte Schritt zählt für die anderen
  gefahrTick(); flurTick(); rohrTick(); ZIMMER[V.n]?.tick?.(); if (G.szene || G.cut) return; kampfTick(); kristallTick(); for (const e of G.foes) { naechster(e.x); gegnerTick(e); } G.foes = G.foes.filter(e => !(e.st === 'tot' && (e.t > 74 || e.weg)) && !(e.los && e.x < G.camx - 200)); if (G.boss) { naechster(G.boss.x); bossTick(); if (G.boss) bossPose(G.boss); } if (!G.cut) geschosse(); kamera();
}
function kamera() {
  const T = TRUPP.filter(p => !p.raus), a = G.lock ? G.lock[0] : 0, b = (G.lock ? G.lock[1] : LEN) - W, m = f => T.reduce((q, p) => q + f(p), 0) / T.length;
  G.camx += (klemm(m(p => p.x) - W / 2 + (T.length > 1 ? 0 : T[0].f * 36), a, b) - G.camx) * .09; G.camy += (klemm((m(p => p.y) - 172) * .8, -64, 0) - G.camy) * .07; dran(T[0]);
}
function schnitt() {
  const c = G.cut; c.t++; if (c.k === 'ranger') return rangerSchnitt(c); if (c.k === 'panzer') return panzerSchnitt(c); if (c.k === 'rohr') return rohrSchnitt(c);
  if (c.k === 'ruf') { dran(c.p); if (c.t < RUFVOR) return rufVorTick(c); const t = rufZeit(c); if (t === 100) { G.fx.push({ k: 'saeule', x: P.x, y: P.y, c: HELD[P.held].g, t: 0, T: 18 }); stern(P.x, P.y - 56, '#ffffff', 34); P.weiss = 6; Ton.spiel('husch'); } if (t === 62) { rufTreffer(); if (G.cut !== c) { P.sieg = 0; return; } } for (const e of G.foes) if (e.st === 'tot') { e.x += e.vx || 0; e.y += e.vy || 0; e.vy = Math.min(4, (e.vy || 0) + .2); if (e.y > GY && !e.flug) e.y = GY; } if (t > 112) { G.cut = null; P.sieg = 0; P.inv = Math.max(P.inv, 60); vergessen(); } return; }
  if (c.k === 'wandel') { if (c.t > 24 && ['hit', 'jump', 'spec'].some(k => frisch(k))) c.t = Math.max(c.t, 196); if (c.t === 100) Ton.spiel('kraft'); if (c.t === 60) sag('LIGHT FORCE', 'Bereit!'); if (c.t > 210) { G.cut = null; TRUPP.forEach((p, i) => { p.x = 90 + i * 46; }); sag(V.name, `Region ${region(V.n)}, Level ${V.n}`); } }
  if (c.k === 'frei') {
    const B = G.boss; fuerAlle(() => { P.anim++; if (P.st === 'ko') { P.t++; falle(P); if (P.t > 40) wechsel(true) || (G.hp[G.held] = 1, P.st = 'frei'); } else { falle(P); if (P.y > 380) { P.x = P.safe; P.y = GY; } } });
    const fliegt = !BILDER[V.boss].lauf, FYB = fliegt ? 0 : BOSSE[V.boss].y; if (c.t < 90) { B.y += ((fliegt ? 150 : FYB) - B.y) * (fliegt ? .04 : .2); B.x += (BOSSX + W / 2 - B.x) * .04; if (c.t % 7 === 0) { stern(B.x + rnd(-80, 80), B.y + rnd(-30, 30), '#ff3a7a', 22); funken(B.x + rnd(-80, 80), B.y, '#ff7aa8', 10, 4); wackel(5); Ton.spiel('treffer'); } }
    if (c.t === 90) { G.blitz = 26; B.frei = 1; B.warn = 0; funken(B.x, B.y, '#ffd24a', 40, 6); Ton.spiel('wandel'); for (const p of TRUPP) p.sieg = 1; }
    if (c.t === 120) { Ton.spiel('sieg'); sag(V.n === 16 ? 'DIE TÜR IST OFFEN' : 'KOLOX BEFREIT', V.n === 16 ? 'Falenor war der letzte Riegel' : BOSSE[V.boss].kurz + ' gehört jetzt zur Light Force'); G.msgT = 400; }
    if (c.t > 100) { B.x = BOSSX + W / 2 + sin((c.t - 100) * .018) * 120; B.f = cos((c.t - 100) * .018) >= 0 ? 1 : -1; B.y = fliegt ? 128 + sin(c.t * .05) * 8 : FYB; B.anim++; for (const p of TRUPP) p.f = sign(B.x - p.x) || 1; }
    if (c.t > 400) gewonnen(); kamera();
  }
}

/* ---------- Zeichnen ---------- */
const TEIL = BILDER.teile;
function teil(k, x, y, f = 1, a = 1, c = null) { const n = TEIL[k] ? 'teile' : BILDER.teile2[k] ? 'teile2' : BILDER.teile3[k] ? 'teile3' : 'teile4'; bild(n, BILDER[n][k], x, y, f, a, c); }
function kachel(n, x, y, b) { x = -(((x % b) + b) % b); for (; x < W; x += b) zb(C, IMG[n], R(x), R(y)); }
function schatten(x, y, w) { let b = grund(x) ? GY : 0; for (const p of G.plat || []) if (!p.weg && abs(p.x - x) < p.w && y <= p.y + 2) b = b ? Math.min(b, p.y) : p.y; if (!b) return; const k = klemm(1 - (b - y) / 160, .3, 1); C.fillStyle = '#03081a80'; for (let j = -3; j <= 3; j++) { const q = Math.round(w * k * Math.sqrt(1 - j * j / 12)); C.fillRect(Math.round(x) - q, b + j, 2 * q, 1); } }
function welt(cx, cy) {
  const I = V.bild, F = V.ton; zb(C, IMG[I.himmel], 0, 0); const px = cx + (G.flurV || 0); kachel(I.fern, px * .18, I.fy - cy * .25, 960); C.fillStyle = F.h1; C.fillRect(0, 0, W, H); C.fillStyle = F.unten; C.fillRect(0, 228 - cy * .3, W, 60); kachel(I.mitte, px * .42, I.my - cy * .5, 960);
  C.fillStyle = F.h2; C.fillRect(0, 0, W, H);
  C.save(); C.translate(-cx, -cy); const im = x => x > cx - 130 && x < cx + W + 130;
  for (const [x, k] of DEKO) if (im(x)) teil(k, x, GY - 4);
  C.fillStyle = F.h3; C.fillRect(cx, cy, W, GY - 4 - cy);
  for (let i = 0; i < 6; i++) { C.fillStyle = F.tief[i]; C.fillRect(cx, GY + 2 + i * 9, W, 200); } // Tiefe unter der Straße
  for (const [a, b] of SEG) { // Straße mit Abbruchkanten
    const l = Math.max(a, Math.floor(cx) - 1), r = Math.min(b, cx + W + 1); if (r <= l) continue; C.save(); C.beginPath(); C.rect(Math.round(l), GY - 12, Math.round(r - l), 190); C.clip(); for (let x = Math.floor(l / 480) * 480; x < r; x += 480) { zb(C, IMG[I.boden], x, GY - 9); C.fillStyle = F.sockel; C.fillRect(x, GY + 42, 480, 60); } C.restore();
    C.fillStyle = F.kante; for (const [k, s] of [[a, 1], [b, -1]]) for (let j = 0; j < 8; j++) { const w = 3 + (j * 7) % 5; C.fillRect(s > 0 ? k : k - w, GY + 2 + j * 7, w, 7); }
  }
  for (const p of G.plat || []) if (im(p.x) && p.licht) teil(p.k, p.x, p.y + 4, 1, p.weg ? .13 : p.zeit > 134 && p.zeit % 10 < 5 ? .45 : 1); else if (p.wort) im(p.x) && wortBild(p); else if (im(p.x) && !p.weg) teil(p.k, p.x + (p.last && p.last % 4 < 2 ? 1 : 0), p.y + 4);
  rohrBild(cx); ZIMMER[V.n]?.welt?.(cx); gefahrBild(cx); if (V.decke) for (let x = Math.floor(cx / 480) * 480; x < cx + W; x += 480) zb(C, IMG[V.decke === true ? 'decke' : V.decke], x, -42);
  for (const q of G.feder || []) if (im(q.x)) teil(V.n > 15 ? (q.t > 0 ? 'papierfeder2' : 'papierfeder') : V.n > 10 ? (q.t > 0 ? 'kristallfeder' : 'kristallfeder2') : V.n > 5 ? (q.t > 0 ? 'trommel2' : 'trommel') : q.t > 0 ? 'muschel2' : 'muschel', q.x, GY + 3);
  C.restore();
}
function warnung(x, y, w, h) { if (Math.floor(G.t / 5) % 2) return; C.fillStyle = '#ff3a5a55'; C.fillRect(Math.round(x), Math.round(y), Math.round(w), h); C.fillStyle = '#ff8a9a'; C.fillRect(Math.round(x), Math.round(y), Math.round(w), 1); C.fillRect(Math.round(x), Math.round(y + h), Math.round(w), 1); }
function heldBild() {
  const B = BILDER[blattHeld()]; if (P.sieg) return zyk(B.win, G.t, 56); if (P.st === 'ko') return hin(B.ko, P.t, 26); if (P.st === 'weh') return hin(B.hurt, P.t, 18); if (P.st === 'dash') return B.dash[P.t < 2 ? 0 : P.t > 14 ? 3 : 1 + (P.t >> 2) % 2];
  if (P.st === 'kraft' && P.bildK) { const z = 3 + P.bildK[1] * 3, n = P.bildK[0]; if (P.t < 2 || P.kN !== n) { P.kI = P.t < 2 ? 0 : 3; P.kN = n; } if (P.kT !== P.t) { P.kT = P.t; P.kI += klemm(z - P.kI, -2, z > 3 ? 2 : .5); } return B[n][Math.round(P.kI)]; }
  if (P.st === 'team') return SF(B.l, P.t < 6 ? P.t / 6 - 1 : Math.min(3, (P.t - 5) * .5)); if (P.st === 'schlag') { const [a, b, c, d] = P.z, t = P.t, n = P.n; return SF(B[n], t < a ? t / a - 1 : t < a + b ? (t - a + 1) / b * 1.6 : t < a + b + c ? 2 : 2 + (t - a - b - c) / Math.max(4, d) * 2); }
  if (!P.boden) return B.luft[P.vy < -6 ? 0 : P.vy < -3.6 ? 1 : P.vy < -1.2 ? 2 : P.vy < 1 ? 3 : P.vy < 3.2 ? 4 : 5 + (G.t >> 2) % 2]; return abs(P.vx) > .5 ? zyk(B.run, P.anim, 104 / HELD[G.held].v) : zyk(B.idle, P.anim, 54);
}
function effekt(f) { if ((f.k === 'zettel' || f.k === 'abdruck') && effekt4(f)) return;
  const k = f.t / f.T;
  if (f.k === 'p') { C.fillStyle = f.c; const s = k > .7 ? 1 : f.s; C.fillRect(Math.round(f.x), Math.round(f.y), s, s); }
  else if (f.k === 'spur') { const s = spur(f.R, f.a0, f.a1, f.th, f.col, f.sy, f.t < 4 ? 0 : f.t < 6 ? .35 : f.t < 8 ? .6 : .8), x = Math.round(f.e.x), y = Math.round(f.e.y + f.dy); if (k > .7) C.globalAlpha = .6; if (f.f < 0) { C.save(); C.translate(x, 0); C.scale(-1, 1); zb(C, s, f.dx - f.R - 2, y - f.R - 2); C.restore(); } else zb(C, s, x + f.dx - f.R - 2, y - f.R - 2); C.globalAlpha = 1; }
  else if (f.k === 'stern') { const R = f.R * (.5 + k * .8); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + .2, L = R * (i % 2 ? 1 : .55); for (let q = R * k; q < L; q++) { C.fillStyle = q < L * .55 ? '#fffff0' : f.c; C.fillRect(Math.round(f.x + cos(a) * q), Math.round(f.y + sin(a) * q), 1 + (q < L * .4), 1 + (q < L * .4)); } } }
  else if (f.k === 'ring') { const R = f.R * (.3 + .7 * k); C.fillStyle = k < .4 ? '#ffffff' : f.c; for (let a = 0; a < 48; a++) { const w = a * PI / 24, q = k < .6 ? 3 : 2; C.fillRect(Math.round(f.x + cos(w) * R), Math.round(f.y + sin(w) * R * (f.flach ? .3 : 1)), q, q); } }
  else if (f.k === 'strich') { C.fillStyle = f.c; const l = Math.round(f.l * (1 - k * .7)), x = f.x + f.f * (f.l - l); C.fillRect(Math.round(f.f > 0 ? x : x - l), Math.round(f.y), l, 1 + (f.t < 3)); }
  else if (f.k === 'geist') bild(f.n, f.r, f.x, f.y, f.f, .55 * (1 - k), f.c);
  else if (f.k === 'abgang') bild(f.n, BILDER[f.n].luft[f.vy < -2 ? 1 : f.vy < 1 ? 3 : 5], f.x, f.y, f.f, 1 - k * k); else if (f.k === 'scherbe') teil('scherbe', f.x, f.y, f.vx > 0 ? 1 : -1);
  else if (f.k === 'saeule') { const w = Math.round(26 * (1 - k)); C.globalAlpha = .75; C.fillStyle = f.c; C.fillRect(Math.round(f.x) - w, f.y - 200, 2 * w, 200); C.fillStyle = '#ffffff'; C.fillRect(Math.round(f.x) - (w >> 1), f.y - 200, w, 200); C.globalAlpha = 1; }
  else if (f.k === 'strahl') { const w = Math.round(11 * sin(Math.min(1, k * 1.2) * PI) + 1), a = f.f > 0 ? f.x : f.x - 480; C.fillStyle = f.c; C.fillRect(a, f.y - w - 2, 480, 2 * w + 4); C.fillStyle = '#ffd0f6'; C.fillRect(a, f.y - w, 480, 2 * w); C.fillStyle = '#ffffff'; C.fillRect(a, f.y - (w >> 1), 480, w); }
}
function geschossBild(s) {
  const x = Math.round(s.x), y = Math.round(s.y), r = (a, b, w, h, c) => { C.fillStyle = c; C.fillRect(x + a, y + b, w, h); };
  if (MAL2[s.k]) return MAL2[s.k](s, x, y, r);
  if (s.k === 'zapfen') zapfenBild(s.x + (s.warte > 0 && s.warte % 4 < 2 ? 1 : 0), s.y);
  else if (s.k === 'glutball' || s.k === 'tropfen') { const p = s.t % 6 < 3 ? 1 : 0; r(-6, -6 - p, 12, 12, '#d83a10'); r(-4, -5, 8, 9, '#ff8a2a'); r(-2, -3, 4, 5, '#fff0a0'); r(-3, s.vy > 0 ? -11 : 6, 6, 5, '#ff6a1a'); }
  else if (s.k === 'ton') { const p = s.t % 10 < 5 ? 1 : 0; r(-6 - p, -2, 12 + 2 * p, 4, '#ff7ae0'); r(-2, -6 - p, 4, 12 + 2 * p, '#ff7ae0'); r(-3, -3, 6, 6, '#ffffff'); }
  else if (s.k === 'kanone') { r(-7, -5, 14, 10, '#2a3040'); r(-5, -7, 10, 14, '#2a3040'); r(-4, -5, 5, 4, '#9aa8bc'); }
  else if (s.k === 'sichel') { const f = spur(30, 20, 170, 13, '#ff7aa8', 1, 0); C.save(); C.translate(x, y); C.rotate(s.t * .5); zb(C, f, -32, -32); C.rotate(PI); zb(C, f, -32, -32); C.restore(); }
  else if (s.k === 'glut') { const R = s.R, q = spur(R + 6, -78, 78, 12 + s.s * 2, s.c, 1, 0), q2 = spur(R + 6, 78, -78, 9 + s.s * 2, s.c, 1, 0); C.save(); C.translate(x, y); if (s.f < 0) C.scale(-1, 1); if (s.t > s.T - 8) C.globalAlpha = .5; zb(C, q, -R - 14, -R - 8); zb(C, q2, -R - 14, -R - 8); C.restore(); }
  else if (s.k === 'prall') { let a = [s.x, s.y]; s.spur.forEach((b, i) => { for (let t = 0; t < 1; t += .2) { const w = i < 2 ? 4 : i < 5 ? 3 : 2; C.fillStyle = i < 4 ? s.hell : s.c; C.fillRect(Math.round(a[0] + (b[0] - a[0]) * t - w / 2), Math.round(a[1] + (b[1] - a[1]) * t - w / 2), w, w); } a = b; }); r(-3, -3, 6, 6, '#ffffff'); }
  else if (s.k === 'boden') { const n = 6 + s.s * 2; for (let i = 0; i < 6; i++) { const h = Math.round((n - abs(i - 2) * 2) * (1 + .4 * sin(s.t * .9 + i))); r((i - 3) * 4, 6 - h * 2, 4, h * 2, s.c); r((i - 3) * 4 + 1, 6 - h, 2, h, s.hell); } }
  else if (s.k === 'fisch') { const f = s.vx >= 0 ? 1 : -1; r(-5, -2, 10, 5, s.c); r(-3, -3, 6, 7, s.c); r(f > 0 ? 1 : -4, -1, 3, 2, '#ffffff'); r(f > 0 ? -9 : 6, s.t % 6 < 3 ? -4 : -1, 3, 5, s.hell); }
  else if (s.k === 'stachel') { const p = s.t % 6 < 3; r(-6, -6, 12, 12, '#39465e'); r(-4, -6, 5, 4, '#8fa6c0'); C.fillStyle = '#e2ebf7'; for (let i = 0; i < 8; i++) { const a = i * PI / 4 + (p ? .4 : 0); C.fillRect(Math.round(x + cos(a) * 9 - 1), Math.round(y + sin(a) * 9 - 1), 3, 3); } r(-2, -1, 4, 3, '#ffb84a'); }
  else if (s.k === 'pfeil') { const f = s.vx > 0 ? 1 : -1; r(-9, -1, 18, 3, '#e2ebf7'); r(f > 0 ? 6 : -10, -2, 4, 5, '#ff4a6a'); r(f > 0 ? -11 : 8, -3, 3, 7, '#8a5a7a'); }
  else if (s.k === 'druck') { for (let q = 0; q < 3; q++) { const R = 15 - q * 4 + sin(s.t * .5) * 1.5; C.fillStyle = ['#ff7aa8', '#ffd0e0', '#ffffff'][q]; for (let a = 0; a < 22; a++) { const w = a * PI / 11; C.fillRect(Math.round(s.x - sign(s.vx) * q * 5 + cos(w) * R * .55), Math.round(s.y + sin(w) * R), 2, 2); } } }
  else if (s.k === 'kugel') { const p = s.t % 8 < 4 ? 1 : 0; r(-5 - p, -3, 10 + 2 * p, 6, '#ff4a6a'); r(-3, -5 - p, 6, 10 + 2 * p, '#ff4a6a'); r(-3, -3, 6, 6, '#ffd0d8'); }
  else if (s.k === 'torpedo') { const f = s.vx > 0 ? 1 : -1; r(-10, -4, 20, 8, '#241a3a'); r(-8, -3, 16, 5, '#8e2440'); r(-8, -3, 16, 2, '#d85a78'); r(f > 0 ? 6 : -10, -3, 4, 6, '#ff3a7a'); r(f > 0 ? -13 : 9, -6, 4, 12, '#3c3a5a'); }
  else if (s.k === 'welle') { for (let i = 0; i < 5; i++) { const h = Math.round((26 - abs(i - 2) * 8) * (.75 + .25 * sin(s.t * .8 + i)) * (s.von === 'gut' ? 1.9 : 1)); r(-15 + i * 6, -h, 5, h, s.c); r(-14 + i * 6, -h, 2, Math.max(2, h - 6), '#ffffff'); } }
  else if (s.k === 'gleve') { const a = s.t * 38 % 360, f = spur(44, 0, 150, 12, s.c, 1, 0); for (const o of [0, 180]) { C.save(); C.translate(x, y); C.rotate((a + o) * PI / 180); zb(C, f, -46, -46); C.restore(); } }
}
const KOPF = { kaya: [6, -86], ren: [7, -85], mika: [4, -87], bero: [4, -89], suri: [4, -85] }; // Kopfmitte vom Fußpunkt aus
const KOEPFE = {};
function kopf(k) { if (KOEPFE[k]) return KOEPFE[k]; const r = BILDER[k].idle[0], o = KOPF[k], q = document.createElement('canvas'); q.width = q.height = 26 * HD; q.hd = HD; q.getContext('2d').drawImage(IMG[k], (r[0] + r[4] + o[0] - 13) * HD, (r[1] + Math.max(0, r[5] + o[1] - 13)) * HD, 52, 52, 0, 0, 52, 52); return KOEPFE[k] = q; }
function portrait(k, x, y, g, tot) { C.fillStyle = '#050b1e'; C.fillRect(x - 2, y - 2, g + 4, g + 4); C.fillStyle = tot ? '#26304a' : HELD[k].c; C.fillRect(x - 1, y - 1, g + 2, g + 2); C.fillStyle = '#10204a'; C.fillRect(x, y, g, g); if (tot) C.globalAlpha = .3; zb(C, kopf(k), 0, 0, 26, 26, x, y, g, g); C.globalAlpha = 1; }
function balken(x, y, w, h, v, a, b) { C.fillStyle = '#050b1e'; C.fillRect(x - 2, y - 2, w + 4, h + 4); C.fillStyle = '#2a3560'; C.fillRect(x, y, w, h); C.fillStyle = a; C.fillRect(x, y, Math.ceil(w * klemm(v, 0, 1)), h); C.fillStyle = b; C.fillRect(x, y, Math.ceil(w * klemm(v, 0, 1)), Math.max(1, h >> 2)); }
function kraftBalken(x, y, b) { // drei Balken, je 100 Kraft; ab der Hälfte reicht es für die eigene Kraft
  const voll = G.energie >= 300 && G.t % 30 < 15, leer = G.leer > 0 && G.leer % 8 < 4;
  for (let i = 0; i < 3; i++) { const e = klemm(G.energie / 100 - i, 0, 1); balken(x + i * (b + 2), y, b, 5, e, leer ? '#ffffff' : voll ? '#ffffff' : e >= .5 || G.energie >= 50 ? '#ffc24a' : '#8a6a3a', '#fff0b0'); }
  const n = rufVoll() && !G.cut && !G.duell && !G.mech ? rufbar() : 0, t = n ? (touch ? '' : 'B: ') + BOSSE[LEVEL[n].boss].name + ' rufen' : G.duell && G.energie >= 300 ? (touch ? '' : 'B: ') + DU[G.duell.r].sturm : G.mech && G.energie >= 300 ? (touch ? '' : 'B: ') + 'Tiergestalt' : ''; if ($('ruf').textContent !== t) { $('ruf').textContent = t; $('ruf').style.left = 23 + Math.max(0, Object.keys(G.hp || {}).length - 5) * 4.75 + 'cqw'; document.body.classList.toggle('bereit', !!t); }
}
function anzeige() {
  kristallAnzeige();
  const [p1, p2] = TRUPP, HP = k => G.hp[k] / 100; portrait(p1.held, 8, 8, 32, p1.raus); balken(47, 18, 112, 8, HP(p1.held), '#ff4a5e', '#ffb0b0'); kraftBalken(47, 31, 36);
  let x = 8; if (p2) { portrait(p2.held, 8, 48, 22, p2.raus); balken(37, 52, 90, 7, HP(p2.held), '#ff4a5e', '#ffb0b0'); C.fillStyle = HELD[p2.held].c; C.fillRect(35, 63, 94, 1); x = 138; }
  for (const k in G.hp) if (!TRUPP.some(p => p.held === k)) { portrait(k, x, 48, 16, G.hp[k] <= 0); C.fillStyle = '#050b1e'; C.fillRect(x - 2, 67, 20, 4); C.fillStyle = G.hp[k] > 30 ? '#6ae08a' : '#ff8a4a'; C.fillRect(x - 1, 68, Math.ceil(18 * G.hp[k] / 100), 2); x += 23; }
  if (!G.cut) { C.fillStyle = '#050b1e'; C.fillRect(x - 1, 51, 12, 12); const v = 1 - klemm(G.teamCd / 160, 0, 1), voll = v >= 1; C.fillStyle = voll ? '#ffc24a' : '#4a5a86'; const h = Math.round(10 * v); C.fillRect(x, 62 - h, 10, h); C.fillStyle = voll ? '#2b1b00' : '#0a1534'; C.fillRect(x + 2, 55, 6, 1); C.fillRect(x + 6, 53, 1, 5); C.fillRect(x + 2, 59, 6, 1); C.fillRect(x + 3, 57, 1, 5); }
  const B = G.boss, M = G.foes.find(e => e.k === 'brecher' && e.st !== 'tot'), Q = G.foes.find(e => ART[e.k].ranger && e.st !== 'tot'); if (G.waffe) { const w = G.waffe; teil('w' + w.f, 182, 32); for (let i = 0; i < 3; i++) { C.fillStyle = '#050b1e'; C.fillRect(202 + i * 7, 28, 6, 7); C.fillStyle = i < w.stufe ? WAFFE[w.f].c : '#2a3560'; C.fillRect(203 + i * 7, 29, 4, 5); } }
  let n = ''; if (B && !G.cut && !B.frei) { n = BOSSE[V.boss].name; balken(262, 20, 208, 8, B.hp / B.max, '#ff3a7a', '#ffb0cc'); } else if (Q) { n = ART[Q.k].name; balken(262, 20, 208, 8, Q.hp / Q.max, ART[Q.k].g, '#ffffff'); C.fillStyle = '#050b1e'; C.fillRect(364, 19, 1, 9); balken(262, 32, 90, 2, Q.st === 'weh' ? 0 : Q.halt / ART[Q.k].halt, '#ffc24a', '#ffe8a0'); } else if (M) { n = 'SCHILDBRECHER'; balken(342, 20, 128, 7, M.hp / ART.brecher.hp, '#ff7a3a', '#ffd0a0'); } if ($('gegner').textContent !== n) $('gegner').textContent = n;
  let t = ''; if (!G.cut) { const q = TIPP.find(q => P.x >= q[0] && P.x < q[1]); if (q) t = touch ? q[3] : (TRUPP[1] && q[4]) || q[2]; if (LAB.an) t = LAB.art === 'uebung' ? labText() : t; } if ($('tip').textContent !== t) $('tip').textContent = t;
  if (G.pfeil > 0 && !G.lock && Math.floor(G.t / 14) % 2) { C.fillStyle = '#ffc24a'; for (let i = 0; i < 12; i++) C.fillRect(446 + i, 118 + i, 4, 24 - 2 * i); }
}
function blasen() { if (G.blase.length < 26 && Math.random() < .12) G.blase.push({ x: rnd(0, W), y: H + 5, s: wahl([1, 2, 2, 3]), p: rnd(0, 6), z: rnd(.5, 1.1) }); for (const b of G.blase) { b.y -= .35 * b.z + b.s * .08; const x = (((b.x - G.camx * b.z * .6 + sin(G.t * .03 + b.p) * 4) % W) + W) % W; C.fillStyle = '#9df4ff66'; if (b.s < 3) C.fillRect(x | 0, b.y | 0, b.s, b.s); else { C.fillRect((x | 0) + 1, b.y | 0, 3, 1); C.fillRect((x | 0) + 1, (b.y | 0) + 4, 3, 1); C.fillRect(x | 0, (b.y | 0) + 1, 1, 3); C.fillRect((x | 0) + 4, (b.y | 0) + 1, 1, 3); } } G.blase = G.blase.filter(b => b.y > -6); }
function licht() { C.globalAlpha = .05; C.fillStyle = '#c8ffff'; for (let i = 0; i < 4; i++) { const x = ((i * 170 - G.camx * .25 + sin(G.t * .006 + i * 2) * 24) % 680 + 680) % 680 - 100; C.beginPath(); C.moveTo(x, 0); C.lineTo(x + 34, 0); C.lineTo(x - 50, H); C.lineTo(x - 130, H); C.fill(); } C.globalAlpha = 1; }
function figurBild() {
  if (P.st !== 'ko') schatten(P.x, P.y, 26); if (!(P.inv > 0 && P.inv % 6 < 2 && !G.cut && P.st !== 'kraft')) { const r = heldBild(), dreh = P.salto > 0 && P.st === 'frei'; if (dreh) { C.save(); C.translate(R(P.x), R(P.y - 56)); C.rotate(P.f * (1 - P.salto / 22) * 2 * PI); C.translate(-R(P.x), -R(P.y - 56)); } const sink = P.sinkt > 0 ? Math.min(40, P.sinkt * .42) : 0; if (sink) { C.save(); C.beginPath(); C.rect(P.x - 120, GY - 200, 240, 203); C.clip(); } bild(blattHeld(), r, P.x, P.y + sink, P.f); if (sink) C.restore(); if (P.weiss > 0) bild(blattHeld(), r, P.x, P.y, P.f, .8, '#ffffff'); if (dreh) C.restore(); }
  if (TRUPP.length > 1) { const x = R(P.x), y = R(P.y - 122 + sin(G.t * .1) * 2); C.fillStyle = '#050b1e'; C.fillRect(x - 7, y - 2, 14, 11); C.fillStyle = HELD[G.held].c; for (let i = 0; i < 5; i++) C.fillRect(x - 5 + i, y + 8 + i, 10 - 2 * i, 1); C.fillRect(x - 6, y - 1, 12, 9); C.fillStyle = '#050b1e'; if (P.i) { C.fillRect(x - 2, y, 5, 1.5); C.fillRect(x + 1.5, y, 1.5, 4); C.fillRect(x - 2, y + 3, 5, 1.5); C.fillRect(x - 2, y + 3, 1.5, 4); C.fillRect(x - 2, y + 5.5, 5, 1.5); } else { C.fillRect(x - .5, y, 2, 7); C.fillRect(x - 2, y + 1, 2, 1.5); } }
}
function male() {
  document.body.classList.toggle('verwandelt', verwandelt());
  if (G.szene?.buehne) return szeneMale();
  if (G.duell) return duellMale(); if (G.mech) return mechMale();
  let cx = R(G.camx || 0), cy = R(G.camy || 0); if (G.wackel) { cx += Math.round(rnd(-1, 1) * G.wackel); cy += Math.round(rnd(-1, 1) * G.wackel * .6); }
  welt(cx, cy); if (!P) { V.n > 5 ? luft(cx) : licht(); return; }
  C.save(); C.translate(-cx, -cy);
  for (const d of G.dinge) if (!d.weg && abs(d.x - cx - 240) < 280) { schatten(d.x, d.y, 10); teil(d.k, d.x, d.y + 1); }
  const B = G.boss;
  if (V.n === 16) flurBild(); if (B && V.n === 16) amtHinten(B); if (B && V.n === 17) postArena(B); ZIMMER[V.n]?.hinten?.(B);
  if (B) {
    if (B.warn === 1) warnung(BOSSX, B.wy ?? 160, W, B.wh ?? 56); if (B.strom) for (let i = 0; i < 40; i++) { C.fillStyle = i % 3 ? '#ff7aa8' : '#ffffff'; C.fillRect(BOSSX + i * 12, GY - Math.round(rnd(2, 20)), 3, 14); C.fillRect(BOSSX + i * 12, GY - 4, 12, 2); } if (B.warn === 2) warnung(B.f > 0 ? B.x + 60 : B.x - 210, 150, 150, 60); if (B.warn === 3) warnung(B.ziel - 44, 60, 88, GY - 60);
    const r = bossBild(B), n = V.boss; if (B.unten) C.globalAlpha = 0; if (!B.tarn) schatten(B.x, Math.min(B.y + 40, GY), 78); if (!B.unten) bild(n, r, B.x, B.y, B.f, B.tarn ? 1 - B.tarn * .94 : 1); else if (B.st === 'tarnung') bild(n, r, B.x + sin(G.t * .4) * 2, B.y, B.f, .07 + .05 * sin(G.t * .21), '#dfe0ff'); C.globalAlpha = 1; if (B.unten); else if (B.weiss > 0) bild(n, r, B.x, B.y, B.f, .75, '#ffffff'); else if ((B.warn || B.lad || B.zielen) && Math.floor(G.t / 4) % 2) bild(n, r, B.x, B.y, B.f, .4, '#ff3a5a');
    if (B.lad) warnung(B.f > 0 ? B.x + 90 : BOSSX, B.lad === 'hoch' ? GY - 124 : GY - 32, B.f > 0 ? BOSSX + W - B.x - 90 : B.x - 90 - BOSSX, 32);
    if (B.zielen || B.brennt) { const ax = B.x + B.f * 66, ay = B.y - 52; for (let t = 0; t < 1; t += B.brennt ? .008 : .03) { const x = Math.round(ax + (B.zx - ax) * t), y = Math.round(ay + (GY - ay) * t); if (B.brennt) { C.fillStyle = '#ff3a7a'; C.fillRect(x - 4, y - 4, 8, 8); } else { C.fillStyle = '#ff8a9a'; C.fillRect(x, y, 2, 2); } } if (B.brennt) for (let t = 0; t < 1; t += .008) { C.fillStyle = '#ffffff'; C.fillRect(Math.round(ax + (B.zx - ax) * t) - 2, Math.round(ay + (GY - ay) * t) - 2, 4, 4); } }
  }
  for (const e of G.foes) {
    if (e.fort) continue; const r = gegnerBild(e), A = ART[e.k], n = A.tier ? ['', 'tiere', 'tiere2', 'tiere3', 'tiere4'][A.tier] : V.n > 15 && IMG[e.k + '_a'] ? e.k + '_a' : V.n > 10 && IMG[e.k + '_p'] ? e.k + '_p' : V.n > 5 && IMG[e.k + '_s'] ? e.k + '_s' : blatt(e), loch = e.k === 'muraene' || A.grab, a = e.st === 'tot' && !A.ranger ? klemm((74 - e.t) / 40, 0, 1) : 1, um = e.k === 'krebs' && (e.st === 'um' || e.st === 'tot'), rot = !G.szene && (e.st === 'holt' || e.lad > 0) && Math.floor(e.t / 4) % 2; let y = e.y;
    if (e.st !== 'tot' && !loch) schatten(e.x, e.flug ? GY : e.y, e.flug ? 14 : e.k === 'brecher' ? 34 : 26);
    if (e.k === 'stern') y -= 30; if (e.k === 'mine') { C.fillStyle = '#6a7890'; for (let q = e.y + 50; q < GY; q += 6) C.fillRect(Math.round(e.x) - (q % 12 < 6 ? 1 : 0), Math.round(q), q % 12 < 6 ? 3 : 1, 5); }
    if (e.k === 'linse') linsenLinie(e);
    if (e.k === 'skara' && !e.kugel && e.st !== 'tot') { const q = zyk(T2.kugel, e.anim, 20); bild('tiere2', q, e.x + e.f * 34, e.y - 17, e.f); }
    if (loch) { if (!A.grab || e.hoch || e.st === 'holt') teil(A.grab ? 'duese' : 'loch', e.x, e.y + 4); if (!e.hoch) continue; y = e.y + 112 * (1 - e.hoch); C.save(); C.beginPath(); C.rect(e.x - 90, e.y - 200, 180, 197); C.clip(); } else if (um) { C.save(); C.translate(0, 2 * Math.round(e.y) - 34); C.scale(1, -1); }
    bild(n, r, e.x, y, e.f, a); if (A.dunkel) bild(n, r, e.x, y, e.f, .5, '#241a5a'); if (e.weiss > 0) bild(n, r, e.x, y, e.f, .8, '#ffffff'); else if (rot) bild(n, r, e.x, y, e.f, .55, '#ff2a4a'); else if (e.st === 'konter' && e.t % 12 < 8) bild(n, r, e.x, y, e.f, .5, '#5ac8ff'); if (loch || um) C.restore(); if (e.offen > 0) stern(e.x + rnd(-14, 14), e.y - 122, '#ffd24a', 5);
  }
  if (B && V.n > 10 && V.n < 16) boss3Vorn(B); kristalleBild();
  for (const i of G.items) if (i.t < (i.k[0] === 'w' ? 1360 : 760) || i.t % 8 < 4) teil(i.k, i.x, i.y + sin(i.t * .1) * 2, 1);
  if (G.cut?.k === 'ruf') rufBild();
  if (G.cut?.k === 'wandel') wandel(); else {
    const hinten = G.fx.filter(f => f.k === 'geist' || f.k === 'saeule' || f.k === 'strahl'); hinten.forEach(effekt);
    if (G.cut?.k === 'rohr') rohrFahrt(); else if (G.cut?.k === 'panzer') { panzerBild(G.cut); const p = P; for (const q of TRUPP) if (q !== p && !q.raus) { dran(q); figurBild(); } dran(p); } else { fuerAlle(p => { if (!(G.cut?.k === 'ruf' && G.cut.p === p && rufWeg(G.cut))) figurBild(); }); dran(TRUPP[0]); }
    if (G.perle && G.waffe) { const q = G.perle; bild('tiere', zyk(BILDER.tiere['perle_' + G.waffe.f], q.t, 20), q.x, q.y, P.f); if (q.blitz > 0) bild('tiere', BILDER.tiere['perle_' + G.waffe.f][0], q.x, q.y, P.f, .7, '#ffffff'); }
  }
  G.shots.forEach(geschossBild); for (const f of G.fx) if (!['geist', 'saeule', 'strahl', 'ruf'].includes(f.k)) effekt(f);
  C.restore(); if (V.n > 5) luft(cx); else { licht(); blasen(); } if (B && B.dunkel > 0 && B.hp > 0) nachtBild(B.dunkel, cx, cy);
  if (G.lupe > 0) { const a = Math.min(1, G.lupe / 20); C.globalAlpha = .2 * a; C.fillStyle = '#4a8aff'; C.fillRect(0, 0, W, H); C.globalAlpha = .5 * a; C.fillStyle = '#8ff0ff'; C.fillRect(0, 0, W, 2); C.fillRect(0, H - 2, W, 2); C.globalAlpha = 1; }
  if (G.cut?.k === 'panzer') panzerVorn(G.cut); else if (G.cut?.k === 'ruf') rufVorn(G.cut);
  if (G.blitz > 0) { C.globalAlpha = RUHIG ? .2 : G.blitz / 26; C.fillStyle = '#ffffff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; }
  const f = G.fx.find(f => f.k === 'ruf'); if (f) { $('serie').textContent = f.txt; $('serie').style.color = f.c; G.ruf = 1; } else if (G.ruf) { G.ruf = 0; $('serie').style.color = ''; $('serie').dataset.k = 'x'; serieZeig(); }
  if (G.cut?.k !== 'wandel' && !G.szene) { ZIMMER[V.n]?.vorn?.(cx, cy); anzeige(); }
}
function wandel() { // Verwandlung: weiße Umrisse, das Licht wandert hoch und legt die Rüstung frei
  const t = G.cut.t, wer_ = TEAM.includes(G.held) ? TEAM : [...TEAM.slice(0, 4), G.held]; wer_.forEach((k, i) => {
    const x = 60 + i * 90, a = i * 8, p = klemm((t - 30 - a) / 34, 0, 1), an = t > 100 + i * 5, r = an ? zyk(BILDER[k].win, t, 48) : BILDER[k].idle[0], g = k === G.held ? 1 : t > 180 ? klemm((206 - t) / 26, 0, 1) : 1, X = k === G.held && t > 180 ? x + (90 - x) * klemm((t - 180) / 28, 0, 1) : x, y = GY - (t > 180 && k !== G.held ? (t - 180) * 3 : 0);
    schatten(X, GY, 26); if (p < 1) { bild(k, r, X, y, 1, klemm(t / 20, 0, 1), '#e8ffff'); C.save(); C.beginPath(); C.rect(X - 90, GY - 120 * p, 180, 130); C.clip(); bild(k, r, X, y); C.restore(); C.fillStyle = HELD[k].g; if (p > 0) { C.fillRect(X - 40, GY - 120 * p - 1, 80, 3); C.fillStyle = '#ffffff'; C.fillRect(X - 30, Math.round(GY - 120 * p), 60, 1); } }
    else bild(k, r, X, y, 1, g); if (an && t < 108 + i * 5) bild(k, r, X, y, 1, .8, '#ffffff'); if (t === 100 + i * 5) G.fx.push({ k: 'stern', x: X, y: GY - 60, c: HELD[k].g, R: 60, t: 0, T: 12 });
  }); C.globalAlpha = 1;
}

/* ---------- Menüs ---------- */
const el = (t, a = {}, ...k) => { const e = Object.assign(document.createElement(t), a); e.append(...k); return e; };
function tafel(...k) { G.menu = true; loslassen(); document.body.classList.add('menu'); const p = $('panel'); p.hidden = false; p.replaceChildren(...k); const b = p.querySelector('.held, .go'); if (b && !touch) b.focus({ preventScroll: true }); $('bPause').disabled = true; }
function schliess() { G.menu = false; document.body.classList.remove('menu'); $('panel').hidden = true; $('bPause').disabled = false; if (document.activeElement) document.activeElement.blur(); vergessen(); }
const knopf = (t, f, alt) => el('button', { className: 'go' + (alt ? ' alt' : ''), textContent: t, onclick: f });
const klein = (b, h, f) => { const c = el('canvas', { width: b * HD, height: h * HD }), x = c.getContext('2d'); x.scale(HD, HD); x.imageSmoothingEnabled = false; f(x); return c; };
function figurKnopf(k, f) { const h = HELD[k], r = BILDER[k].idle[0], c = klein(124, 112, x => bild(k, r, 62 + (r[4] - r[2] / 2), 110, 1, 1, null, x)); const b = el('button', { className: 'held', onclick: f }, c, el('b', { textContent: h.name[0] + h.name.slice(1).toLowerCase() }), el('span', { textContent: h.waffe.replace('schw', '\u00adschw') + '. ' + h.art + '.' })); b.style.setProperty('--c', h.c); return b; }
function titel() { grau(0); if (G.szene) szeneZu(); G.an = false; G.boss = null; P = null; TRUPP = []; G.lupe = 0; halt = EIN[0].halt; neu = EIN[0].neu; $('msg').textContent = $('tip').textContent = $('wer').textContent = $('gegner').textContent = $('serie').textContent = $('ruf').textContent = ''; G.duell = G.mech = G.panzer = G.mit = null; document.body.classList.remove('bereit', 'panzerbar'); Ton.musik('titel'); if (LAB.an) return labor();
  ebene(G.wahl); const name = el('p', { className: 'lname', textContent: `Level ${G.wahl}: ${V.name}` }), lv = el('div', { className: 'row wahl' }, ...LEVEL.slice(1).map(L => { const b = el('button', { className: 'sm' + (istFrei(L.n) ? ' ok' : ''), textContent: L.n, title: L.name + (istFrei(L.n) ? ' (geschafft)' : ''), onclick: () => { G.wahl = L.n; ebene(L.n); name.textContent = `Level ${L.n}: ${L.name}`; lv.querySelectorAll('[role=radio]').forEach((q, i) => q.setAttribute('aria-checked', i + 1 === L.n)); } }); b.setAttribute('role', 'radio'); b.setAttribute('aria-label', `Level ${L.n}: ${L.name}`); b.setAttribute('aria-checked', L.n === G.wahl); return b; })); lv.setAttribute('role', 'radiogroup');
  if (istFrei(1)) lv.append(el('button', { className: 'sm riese', textContent: 'Mechs', onclick: () => mechMenue() }));
  for (const i of Object.keys(DU).map(Number)) if (duellFrei(i)) lv.append(el('button', { className: 'sm riese', textContent: 'Duell: ' + DU[i].kurz, onclick: () => duellStart(false, i) }));
  if (Object.keys(SZENEN).some(k => gelesen[k])) lv.append(el('button', { className: 'sm riese', textContent: 'Geschichte', onclick: geschichte })); { const b = el('button', { className: 'sm riese', textContent: 'Dev', title: 'Entwickler-Optionen', onclick: labAn }); b.setAttribute('aria-label', 'Entwickler-Optionen'); lv.append(b); }
  const alle = team(); let wahl1 = null; const frage = el('p', { className: 'klein' }), text = () => { frage.textContent = !G.koop ? 'Wer geht voran? Im Spiel wechselst du jederzeit zwischen allen.' : wahl1 ? `${HELD[wahl1].name[0] + HELD[wahl1].name.slice(1).toLowerCase()} ist dabei. Wen nimmt Person 2?` : 'Wen nimmt Person 1?'; }, waehle = k => { if (!G.koop) return start(k); if (!wahl1) { wahl1 = k; knoepfe[alle.indexOf(k)].disabled = true; return text(); } G.held2 = k; start(wahl1); }, knoepfe = alle.map(k => figurKnopf(k, () => waehle(k)));
  const zwei = touch ? [] : [el('div', { className: 'row zahl' }, name, ...['Allein', 'Zu zweit'].map((t, i) => { const b = el('button', { className: 'sm', textContent: t, onclick: () => { G.koop = !!i; wahl1 = null; knoepfe.forEach(k => { k.disabled = false; }); b.parentNode.querySelectorAll('button').forEach((q, j) => q.setAttribute('aria-checked', j === i)); text(); } }); b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', !!G.koop === !!i); return b; }))]; if (touch) G.koop = false; text();
  tafel(el('h1', { textContent: 'LIGHT FORCE' }), lv, ...(touch ? [name] : zwei), frage, el('div', { className: 'helden' + (alle.length > 5 ? ' viele' : '') }, ...knoepfe)); }
const TASTEN = () => G.koop ? 'Person 1: A und D laufen, W springt, F schlägt, G Kraft, R wechselt, T ruft den Kolox, E legt die Rüstung an, S lässt dich fallen.\nPerson 2: Pfeiltasten laufen und springen, K schlägt, L Kraft, O wechselt, I ruft den Kolox, U legt die Rüstung an. Auch der Ziffernblock geht: 1, 2, 3, 0 und 5.\nZweimal schnell zur Seite tippen weicht aus.' : touch ? 'Schlag dreimal für die Schlagfolge. Zweimal Sprung für den Doppelsprung. Zweimal schnell ◀ oder ▶ weicht aus. Mit drei vollen Balken erscheint die Taste Kolox, mit drei Light Crystals die Taste Rüstung. ▼ lässt dich von Plattformen fallen.' : '← → laufen, zweimal schnell tippen weicht aus. Leertaste springt, noch einmal für den Doppelsprung. X schlagen, C Kraft, V wechselt mit Team-Angriff, B ruft mit drei vollen Balken einen Kolox, N legt für drei Light Crystals die Rüstung an, ↓ von Plattformen fallen.';
function pause() { if (!G.an) return; if (G.menu) { if (G.pausiert) weiter(); return; } G.pausiert = true; Ton.halt(true); if (LAB.an && LAB.art === 'uebung') return uebungTafel(); tafel(el('h2', { textContent: 'Pause' }), ...(G.mech ? MECHTASTEN() : TASTEN()).split('\n').map(t => el('p', { textContent: t })), ...besitz(), codeFeld(), el('div', { className: 'row' }, knopf('Weiter', weiter), knopf(RAUS(), () => { G.pausiert = false; Ton.halt(false); titel(); }, 1))); }
function codeFeld() { // derselbe Code noch einmal schaltet wieder aus
  const an = () => { const L = Object.values(CODES).filter(([k]) => CODE[k]).map(codeName); return L.length ? 'Aktiv: ' + L.join(', ') : ''; };
  const feld = el('input', { id: 'code', type: 'text', inputMode: 'numeric', autocomplete: 'off', maxLength: 4 }), text = el('span', { textContent: an() }); text.setAttribute('role', 'status');
  return el('form', { className: 'code', onsubmit: e => { e.preventDefault(); const c = CODES[feld.value.trim()]; if (!feld.value.trim()) return; feld.value = ''; if (!c) { text.textContent = 'Diesen Code gibt es nicht'; Ton.spiel('klirr'); return; } CODE[c[0]] = !CODE[c[0]]; text.textContent = an() || codeName(c) + ' ist aus'; Ton.spiel('gut'); } }, el('label', { htmlFor: 'code', textContent: 'Code' }), feld, el('button', { className: 'sm', textContent: 'OK' }), text);
}
function weiter() { G.pausiert = false; Ton.halt(false); schliess(); }
function verloren() { dran(TRUPP[0]); if (LAB.an && LAB.art === 'uebung') return uebung(LAB.nurRuf); G.an = false; Ton.musik(null); tafel(el('h2', { textContent: 'Das Team ist erschöpft' }), el('p', { textContent: 'Am letzten Zwischenstand geht es mit allen weiter.' }), el('div', { className: 'row' }, knopf('Noch einmal', () => start(G.held, 1)), knopf(RAUS(), titel, 1))); }
const RAUS = () => LAB.an ? 'Zum Dev-Menü' : 'Zum Titel';
const alleFrei = (r = 1) => [1, 2, 3, 4, 5].every(i => istFrei(i + r * 5 - 5));
function gewonnen() { dran(TRUPP[0]);
  befreit[V.n] = 1;
  G.an = false; G.cut = null; $('msg').textContent = ''; const n = V.n; mitBildern(SZENEN['nach' + n] ? szeneBilder('nach' + n) : [], () => szene('nach' + n, () => geschafft(n)));
}
function geschafft(n) {
  ebene(n); const reg = region(n), ab = reg * 5 - 5, s = Math.round(G.zeit / 60), z = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'), alt = +Ton.lies('lg-zeit' + n, 0), best = alt ? Math.min(alt, s) : s; Ton.merke('lg-zeit' + n, best); Ton.musik('sieg'); $('msg').textContent = '';
  const frei = i => LEVEL[i] && istFrei(i); let zahl = 0;
  const T = TEAM.map((k, i) => { let c = '?'; if (frei(ab + i + 1)) { zahl++; const b = LEVEL[ab + i + 1].boss, r = BILDER[b].frei[1]; c = klein(230, 130, x => bild(b, r, 115 + r[4] - r[2] / 2, 65 + r[5] - r[3] / 2, 1, 1, null, x)); } const d = el('div', { className: frei(ab + i + 1) ? 'da' : '' }, c); d.style.setProperty('--c', HELD[k].c); return d; });
  const riese = n % 5 === 0 && duellFrei(reg), mitMech = reg <= MECHREG, extra = mitMech && !mechFrei(n) && hatMech(n) ? n : mitMech && n % 5 === 0 && !riese ? [1, 2, 3, 4].map(i => ab + i).find(i => istFrei(i) && !mechFrei(i)) : 0, weiter_ = LEVEL[n + 1] && !riese && !(mitMech && n % 5 === 0) ? [knopf('Weiter zu Level ' + (n + 1), () => { verbessere(() => { ebene(G.wahl = n + 1); start(G.held, 0, { waffe: G.waffe && { ...G.waffe }, energie: G.energie }); }); })] : riese ? [knopf(DU[reg].kurz + ' zusammenbauen', () => verbessere(() => duellStart(false, reg)))] : [];
  tafel(el('h2', { textContent: BOSSE[V.boss].kurz + ' ist frei' }), el('p', { textContent: `Zeit ${z(s)}, Bestzeit ${z(best)}. ${G.besiegt} Gegner besiegt, ${G.ko} Mal ging jemand zu Boden.${G.bestRang ? ` Bester Rang: ${RANG[G.bestRang][1]}, ${RANG[G.bestRang][2]}.` : ''}` }), el('div', { className: 'teile' }, ...T), el('p', { textContent: extra ? `In ${BOSSE[LEVEL[extra].boss].kurz} steckt noch mehr. Das Extra-Level zeigt, was er kann.` : zahl > 4 && DU[reg] ? 'Alle fünf Kolox sind frei. Jetzt können sie sich verbinden.' : DU[reg] ? `${zahl} von 5 Kolox für ${DU[reg].kurz} gefunden.` : LEVEL[n + 1] ? 'Die Tür steht offen. Das Amt ist größer, als es von draußen aussah.' : `Fortsetzung folgt in Level ${n + 1}.` }), el('div', { className: 'row' }, ...(extra ? [knopf('Extra-Level: ' + BOSSE[LEVEL[extra].boss].kurz, () => { G.mit = { waffe: G.waffe && { ...G.waffe }, energie: G.energie }; mechStart(extra); })] : []), ...weiter_.map(b => { if (extra) b.className = 'go alt'; return b; }), knopf(RAUS(), () => verbessere(titel), weiter_.length || extra)));
}
for (const [id, k] of [['bMusik', 'musik'], ['bTon', 'ton']]) { const b = $(id), z = () => b.setAttribute('aria-pressed', Ton.S[k]); z(); b.onclick = () => { Ton.schalte(k); z(); b.blur(); }; }
$('bPause').onclick = () => pause();

/* ---------- Verbesserungen: nach jedem Level eine von dreien ---------- */
const PLUS = { // [Name, Wirkung, höchste Stufe, Bild]
  klingen: ['Scharfe Klingen', 'Schläge richten 10 % mehr Schaden an', 3, 'wrot'], panzer: ['Dicker Panzer', 'Treffer kosten 10 % weniger Energie', 3, 'platte2'], speicher: ['Kraftspeicher', 'Schläge füllen die Kraft 20 % schneller', 3, 'kern'],
  bank: ['Ruhebank', 'Wartende Figuren erholen sich schneller und weiter', 2, 'herz'], fuesse: ['Leichte Füße', 'Alle laufen 7 % schneller', 2, 'wgruen'], lupe: ['Lange Zeitlupe', 'Perfektes Ausweichen wirkt länger', 2, 'wblau'],
  team: ['Teamgeist', 'Der Team-Angriff ist schneller bereit und stärker', 3, 'wgelb'], ernte: ['Lichternte', 'Besiegte Gegner geben etwas Energie zurück', 2, 'krug'], welle: ['Bebenschlag', 'Der dritte Schlag schickt eine Welle los', 1, 'trommel2'],
  sprung: ['Dreifachsprung', 'Ein weiterer Sprung in der Luft', 1, 'muschel2'], anker: ['Rettungsanker', 'Einmal je Level steht eine Figur wieder auf', 1, 'anker'], meister: ['Waffenmeister', 'Waffen starten auf Stufe 2 und gehen nicht verloren', 1, 'kiste']
};
let plus = {}; try { plus = JSON.parse(Ton.lies('lg-plus', '{}')) || {}; } catch { plus = {}; }
function hat(k) { return Math.min(plus[k] || 0, PLUS[k][2]); }
const besitz = () => { const L = Object.keys(PLUS).filter(hat); return L.length ? [el('p', { className: 'klein', textContent: 'Verbesserungen: ' + L.map(k => PLUS[k][0] + (hat(k) > 1 ? ' ' + hat(k) : '')).join(', ') + '.' })] : []; };
function verbessere(danach) {
  if (LAB.an) return danach();
  const frei = Object.keys(PLUS).filter(k => hat(k) < PLUS[k][2]).sort(() => Math.random() - .5).slice(0, 3); if (!frei.length) return danach();
  tafel(el('h2', { textContent: 'Wähle eine Verbesserung' }), el('div', { className: 'helden plus' }, ...frei.map(k => { const [n, w, m, b] = PLUS[k], r = TEIL[b] || BILDER.teile2[b], z = Math.min(1.5, 60 / r[3], 84 / r[2]), c = klein(92, 66, x => { x.translate(46, 33); x.scale(z, z); bild(TEIL[b] ? 'teile' : 'teile2', r, r[4] - r[2] / 2, r[5] - r[3] / 2, 1, 1, null, x); });
    const q = el('button', { className: 'held', onclick: () => { plus[k] = hat(k) + 1; Ton.merke('lg-plus', JSON.stringify(plus)); Ton.spiel('kraft'); danach(); } }, c, el('b', { textContent: n + (m > 1 ? ' ' + (hat(k) + 1) : '') }), el('span', { textContent: w + '.' })); q.style.setProperty('--c', '#ffc24a'); return q; })));
}

/* ---------- Los ---------- */
// Das Spiel rechnet fest 60 Schritte je Sekunde. Gezeichnet wird so oft, wie der Bildschirm es kann, und zwischen zwei Schritten weich gemischt.
const SCHRITT = 1000 / 60; let zuletzt = 0, rest = 0, traege = 0, KMAX = 4;
const schnell = () => [...G.duell ? [] : TRUPP, G.perle, G.duell?.A, G.mech?.A, ...G.fx, ...(G.shots || []).filter(s => s.von === 'gut')].filter(Boolean), traeg = () => [G.boss, G.duell?.B, ...G.mech?.E || [], ...G.foes || [], ...(G.shots || []).filter(s => s.von !== 'gut'), ...G.items || [], ...G.plat || [], ...G.gefahr || []].filter(Boolean); // träge: läuft in der Zeitlupe nur jeden dritten Schritt
function merken() { for (const o of lupeRuht() && !G.stopp ? schnell() : [...schnell(), ...traeg()]) { o._x = o.x; o._y = o.y; } G._cx = G.camx; G._cy = G.camy; }
function zeichne(a) {
  const L = [], b = G.lupe > 0 ? Math.min(1, (G.lupeN + a) / 3) : a; for (const [M, a_] of [[schnell(), a], [traeg(), b]]) for (const o of M) { if (o._x === undefined) continue; const dx = o.x - o._x, dy = o.y - o._y; if ((dx || dy) && abs(dx) + abs(dy) < 60) { L.push(o, o.x, o.y); o.x -= dx * (1 - a_); o.y -= dy * (1 - a_); } }
  const cx = G.camx, cy = G.camy; if (G._cx !== undefined && abs(cx - G._cx) < 60) { G.camx -= (cx - G._cx) * (1 - a); G.camy -= (cy - G._cy) * (1 - a); }
  male(); G.camx = cx; G.camy = cy; for (let i = 0; i < L.length; i += 3) { L[i].x = L[i + 1]; L[i].y = L[i + 2]; }
}
function schleife(t) {
  requestAnimationFrame(schleife); const roh = t - zuletzt, d = Math.min(80, roh); zuletzt = t; if (G.stumm) return;
  if (K > 2 && !G.menu) { traege = roh > 22 ? traege + 1 : Math.max(0, traege - .25); if (traege > 24) { KMAX = 2; traege = 0; groesse(KMAX); } } // schafft das Gerät die feine Fläche nicht, dann die einfache
  if (!G.menu) { rest += LAB.an && LAB.langsam ? d * .35 : d; while (rest >= SCHRITT && !G.menu) { rest -= SCHRITT; merken(); tick(); } zeichne(G.menu ? 1 : rest / SCHRITT); } else { if (!P) { G.t += d / SCHRITT; G.camx = 380 + sin(G.t * .0015) * 300; G._cx = undefined; } male(); }
}
new ResizeObserver(() => { groesse(KMAX); if (G.menu && LEVEL && IMG.teile) male(); }).observe(cv); groesse();
G.blase = []; G.wahl = LEVEL.slice(1).map(l => l.n).find(n => !istFrei(n)) || 1; ebene(G.wahl);
// Welche Bilder ein Level braucht; der Rest lädt im Hintergrund nach
const IMMER = [...TEAM, 'teile', 'teile2', 'teile3', 'tiere', 'tiere2', 'tiere3'], AMTSBILD = ['teile4', 'tiere4'];
function brauchtLevel(n) { const L = LEVEL[n], k = new Set([...IMMER, ...(n > 15 ? AMTSBILD : []), ...team(), L.boss, BOSSE[L.boss].hilfe, L.bild.himmel, L.bild.fern, L.bild.mitte, L.bild.boden, ...(L.decke ? [L.decke === true ? 'decke' : L.decke] : [])]); for (const [, e] of L.LOSE) k.add(e); for (const w of L.KAMPF) for (const z of w.w) for (const e of z) k.add(e.split(' ')[0]); for (const e of [...k]) if (ART[e]) { if (ART[e].tier) k.delete(e); else if (ART[e].ranger) { if (!BILDER[e]) k.delete(e); if (ART[e].sheet) k.add(ART[e].sheet); } else if (n > 5 && !ART[e].flug) { k.delete(e); k.add(e + (n > 15 ? '_a' : n > 10 ? '_p' : '_s')); } } for (let i = 1; i < LEVEL.length; i++) if (istFrei(i)) { k.add(LEVEL[i].boss); if (i <= MECHREG * 5 && region(i) <= region(n) && BILDER[TEAM[(i - 1) % 5] + SATZ[region(i)]]) k.add(TEAM[(i - 1) % 5] + SATZ[region(i)]); } return [...k]; }
const brauchtDuell = r => [...(r > 1 ? ['obsidian'] : []), ...(r > 2 ? Object.keys(VERB) : []), 'mitte' + r * 5, 'teile2', 'teile3', DU[r].a, DU[r].b, DU[r].stadt, ...DU[r].bau.map(b => (r <= MECHREG ? 'm_' : '') + b[0]), ...['himmel', 'fern', 'boden'].map(b => LEVEL[r * 5].bild[b]), ...TEAM, 'teile'];
function mitBildern(L, f) { // startet sofort, wenn alles da ist, sonst nach kurzer Ladeanzeige
  const los_ = () => { for (const n of L) zb(C, IMG[n], 0, 0, 1, 1, -9, -9, 1, 1); f(); }; if (L.every(n => IMG[n])) return los_();
  tafel(el('h2', { textContent: 'Gleich geht es los' })); Promise.all(L.map(n => lade(n).then(i => i.decode().catch(() => 0)))).then(los_).catch(ladeFehler);
}
const ladeFehler = () => tafel(el('h2', { textContent: 'Die Bilder konnten nicht geladen werden. Bitte die Seite neu laden.' }));
window.LG = { G, EIN, get TRUPP() { return TRUPP; }, hat, PLUS, verbessere, get P() { return P; }, tick, male, zeichne, merken, start, ebene, nimmWaffe, titel, rufen, befreit, halt, neu, druck, los };
addEventListener('load', () => Promise.all([...team(), ...['himmel', 'fern', 'mitte', 'boden'].map(b => V.bild[b]), 'teile', 'teile2', 'teile3'].map(lade)).then(async () => {
  titel(); requestAnimationFrame(schleife); for (let n = G.wahl, i = 0; i < LEVEL.length - 1; i++, n = n % (LEVEL.length - 1) + 1) await Promise.all(brauchtLevel(n).map(lade)); for (const r of Object.keys(DU).map(Number)) await Promise.all(brauchtDuell(r).map(lade)); for (const n of [1, 2, 3, 4, 5]) if (istFrei(n)) await Promise.all(brauchtMech(n).map(lade)); LG.alles = true;
}).catch(ladeFehler));
