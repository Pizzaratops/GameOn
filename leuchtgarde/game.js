/* Leuchtgarde – Level 1 "Versunkene Stadt". Eigene Figuren, Bilder aus quellen/bauen.py. */
'use strict';
const W = 480, H = 270, GY = 228, $ = id => document.getElementById(id), cv = $('cv'), C = cv.getContext('2d');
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
const TEAM = Object.keys(HELD);
const ART = {
  fahl: { name: 'Fahlklinge', hp: 62, v: 1.5, nah: 66, weit: 80, wind: 26, hit: 7, rec: 30, dmg: 9 },
  stecher: { name: 'Fahlstecher', hp: 54, v: 1.35, nah: 104, weit: 112, wind: 32, hit: 7, rec: 34, dmg: 11 },
  brecher: { name: 'Schildbrecher', hp: 420, v: 1.05, nah: 84, weit: 106, wind: 42, hit: 9, rec: 52, dmg: 17, stark: 1 },
  qualle: { name: 'Fahlqualle', hp: 24, v: 1, dmg: 8, flug: 1 }
};

/* ---------- Level ---------- */
const LEN = 4560, BOSSX = 4060;
const SEG = [[-60, 1130], [1262, 1420], [1560, 2540], [2660, 2790], [2950, LEN + 60]];
const PLAT = [ // x-Mitte, y, Art, Bewegung
  [860, 160, 'platte'], [1196, 190, 'platte2'], [1490, 176, 'platte2'], [1880, 158, 'platte'], [2040, 158, 'platte2'],
  [2330, 168, 'platte2'], [2440, 122, 'platte2'], [2600, 172, 'platte2'], [2870, 178, 'platte2', 34], [3250, 160, 'platte'], [4180, 162, 'platte2'], [4460, 162, 'platte2']
];
const DEKO = [[60, 'statue'], [170, 'saeule'], [262, 'kor1'], [330, 'lampe'], [470, 'bogen'], [620, 'kor2'], [700, 'saeule'], [800, 'stumpf'], [940, 'lampe'], [1010, 'kor3'], [1080, 'saeule'], [1340, 'statue'], [1290, 'kor1'],
  [1610, 'lampe'], [1700, 'saeule'], [1780, 'kor2'], [1960, 'bogen'], [2130, 'kor3'], [2200, 'saeule'], [2270, 'stumpf'], [2400, 'lampe'], [2500, 'kor1'], [2720, 'saeule'], [2990, 'kor2'], [3050, 'statue'], [3150, 'saeule'], [3250, 'bogen'], [3400, 'stumpf'], [3490, 'lampe'],
  [3580, 'kor1'], [3660, 'saeule'], [3780, 'statue'], [3860, 'saeule'], [3960, 'tor'], [4110, 'kor3'], [4300, 'bogen'], [4500, 'kor2'], [4540, 'saeule']];
const DINGE = [[300, 0, 'krug'], [350, 0, 'krug'], [865, 160, 'kiste', 'herz'], [1040, 0, 'krug'], [1340, 0, 'kiste', 'kern'], [1880, 158, 'krug'], [2040, 158, 'krug'], [2440, 122, 'kiste', 'herz'], [2230, 0, 'krug'], [2720, 0, 'krug'], [3020, 0, 'krug'], [3560, 0, 'krug'], [3610, 0, 'kiste', 'herz'], [3700, 0, 'kiste', 'kern'], [3820, 0, 'krug']];
const KAMPF = [ // Kampfplätze: linker Rand, Breite, Wellen (Gegner, Seite)
  { x: 560, b: 540, w: [['fahl r', 'fahl r'], ['fahl l', 'stecher r'], ['fahl l', 'fahl r', 'stecher r']] },
  { x: 1660, b: 560, w: [['stecher r', 'qualle r', 'fahl l'], ['fahl r', 'fahl l', 'fahl r'], ['stecher l', 'fahl r', 'qualle l', 'fahl r']] },
  { x: 3000, b: 540, w: [['fahl l', 'fahl r'], ['brecher r'], ['stecher l', 'fahl r', 'qualle r']] }
];
const LOSE = [[1200, 'qualle'], [1500, 'qualle'], [2620, 'qualle'], [2870, 'qualle'], [3680, 'fahl'], [3760, 'stecher']];
const TIPP = [ // von, bis, Tastatur, Touch
  [0, 210, '← → laufen, Leertaste springt', '◀ ▶ laufen, Sprung springt'], [230, 420, 'X schlägt. Drei Schläge hintereinander werden zur Schlagfolge.', 'Schlag dreimal drücken: Schlagfolge'],
  [560, 760, 'Umschalttaste weicht aus. Leuchtet ein Gegner rot, schlägt er gleich zu.', 'Weg! weicht aus. Rotes Leuchten heißt: gleich kommt ein Schlag.'],
  [1290, 1410, 'C löst die Kraft aus, V wechselt die Figur. Wer Pause macht, erholt sich.', 'Kraft und Wechsel ausprobieren. Wer Pause macht, erholt sich.'],
  [3560, 3900, 'Gleich wartet Hammrak. Hol dir noch, was in den Kisten steckt.', 'Gleich wartet Hammrak. Öffne vorher die Kisten.']
];

/* ---------- Bilder ---------- */
const IMG = {}, FARB = {};
const lade = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(IMG[n] = i); i.onerror = no; i.src = 'bilder/' + n + '.png'; });
function farbe(n, c) { const k = n + c; if (FARB[k]) return FARB[k]; const i = IMG[n], q = document.createElement('canvas'); q.width = i.width; q.height = i.height; const x = q.getContext('2d'); x.drawImage(i, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = c; x.fillRect(0, 0, q.width, q.height); return FARB[k] = q; }
function bild(n, r, x, y, f = 1, a = 1, c = null, ctx = C) {
  const s = c ? farbe(n, c) : IMG[n]; x = Math.round(x); y = Math.round(y); if (a < 1) ctx.globalAlpha = Math.max(0, a);
  if (f < 0) { ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); ctx.drawImage(s, r[0], r[1], r[2], r[3], -r[4], y - r[5], r[2], r[3]); ctx.restore(); if (a < 1) ctx.globalAlpha = 1; }
  else { ctx.drawImage(s, r[0], r[1], r[2], r[3], x - r[4], y - r[5], r[2], r[3]); if (a < 1) ctx.globalAlpha = 1; }
}
const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
// Hiebspur: spitz am Anfang, dick am Ende, drei Töne; sy staucht den Bogen; ab: schon verblasster Anteil
const SPUR = {};
function spur(R, a0, a1, th, col, sy, ab) {
  const key = [R, a0, a1, th, col, sy, ab].join(); if (SPUR[key]) return SPUR[key];
  const S = 2 * R + 4, q = document.createElement('canvas'); q.width = q.height = S; const x = q.getContext('2d'), D = x.createImageData(S, S), c = rgb(col), lo = Math.min(a0, a1);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const dx = i - R - 2, dy = (R + 2 - j) / sy, r = Math.hypot(dx, dy); if (r > R || r < R - th) continue;
    let a = Math.atan2(dy, dx) * 180 / PI; while (a < lo) a += 360; const t = (a - a0) / (a1 - a0); if (t <= ab || t >= 1) continue;
    const inn = R - th * ((t - ab) / (1 - ab)) ** .8 * (1 - ab * .5); if (r <= inn) continue; const k = (r - inn) / (R - inn + .001), w = k > .72 ? .8 : k > .35 ? .25 : 0, o = (j * S + i) * 4;
    if (k <= .35 && (i + j) % 2) continue; for (let n = 0; n < 3; n++) D.data[o + n] = c[n] + (255 - c[n]) * w; D.data[o + 3] = 255;
  }
  x.putImageData(D, 0, 0); return SPUR[key] = q;
}
const BOGEN = { a: [8, -74, 186, 352, .36], b: [12, -68, -84, 64, 1], c: [12, -64, 136, -36, 1], l: [8, -64, 146, -44, 1] };
function hieb(e, n, R, th, col) { const b = BOGEN[n]; G.fx.push({ k: 'spur', e, dx: b[0], dy: b[1], R, a0: b[2], a1: b[3], sy: b[4], th: n === 'a' ? th * 2.6 : th * 1.5, col, f: e.f, t: 0, T: 10 }); }

/* ---------- Eingabe ---------- */
const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump', KeyX: 'hit', KeyJ: 'hit', KeyC: 'spec', KeyK: 'spec', KeyV: 'alt', KeyL: 'alt', ShiftLeft: 'dash', ShiftRight: 'dash', KeyI: 'dash' };
const halt = {}, neu = {}; // gehalten / frisch gedrückt (kurz gemerkt)
const druck = k => { if (!halt[k]) neu[k] = 9; halt[k] = 1; }, los = k => { halt[k] = 0; };
const frisch = k => { if (neu[k] > 0) { neu[k] = 0; return true; } return false; };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.code === 'KeyP' || e.code === 'Escape') { if (!e.repeat) pause(); return; }
  const k = KEYS[e.code]; if (!k || G.menu) return; e.preventDefault(); if (!e.repeat) druck(k);
});
addEventListener('keyup', e => { const k = KEYS[e.code]; if (k) los(k); });
const loslassen = () => { for (const k in halt) halt[k] = 0; };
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
let P; // die Figur im Einsatz
function start(k, ab = 0) {
  const alt = ab && G.stand;
  Object.assign(G, { menu: false, an: true, t: 0, zeit: alt ? alt.zeit : 0, stopp: 0, wackel: 0, fx: [], foes: [], shots: [], items: [], boss: null, lock: null, kampf: alt ? alt.kampf : 0, serie: 0, serieT: 0, besiegt: alt ? alt.besiegt : 0, ko: alt ? alt.ko : 0, msgT: 0, energie: 50, cut: null, camx: 0, camy: 0, blitz: 0, blase: [], tippBoss: 0, lange: 0 });
  G.hp = Object.fromEntries(TEAM.map(n => [n, 100])); G.held = k;
  const x = alt ? alt.x : 90;
  P = { x, y: GY, vx: 0, vy: 0, f: 1, boden: true, st: 'frei', t: 0, inv: 0, dashCd: 0, wCd: 0, safe: x, anim: 0, luft: 0, sprungP: 0 };
  G.dinge = DINGE.filter(d => d[0] > x).map(([dx, y, k, i]) => ({ x: dx, y: y || GY, k, i })); G.lose = LOSE.filter(l => l[0] > x + 100).map(l => [...l]);
  G.plat = PLAT.map(([px, y, k, m]) => ({ x: px, x0: px, y, k, w: k === 'platte' ? 48 : 34, m: m || 0, dx: 0 }));
  if (!alt) G.stand = { x: 90, kampf: 0, zeit: 0, besiegt: 0, ko: 0 };
  G.camx = klemm(x - 180, 0, LEN - W); schliess(); sag(''); serieZeig(); wer(); Ton.musik('stadt');
  if (!alt) { G.cut = { k: 'wandel', t: 0 }; Ton.spiel('wandel'); } else sag('Weiter geht es', 'Alle fünf sind wieder dabei');
}
function sichern(x) { G.stand = { x, kampf: G.kampf, zeit: G.zeit, besiegt: G.besiegt, ko: G.ko }; }
function sag(a, b = '') { const m = $('msg'); m.textContent = a; if (b) { const s = document.createElement('small'); s.textContent = b; m.append(s); } G.msgT = 130; }
const wer = () => { $('wer').textContent = HELD[G.held].name; $('wer').style.color = HELD[G.held].c; };
const serieZeig = () => { $('serie').textContent = G.serie > 2 ? G.serie + ' Treffer' : ''; };

function funken(x, y, c, n = 8, v = 3) { for (let i = 0; i < n; i++) { const a = rnd(0, 2 * PI), s = rnd(.4, 1) * v; G.fx.push({ k: 'p', x, y, vx: cos(a) * s, vy: sin(a) * s - .5, c: i % 3 ? c : '#ffffff', t: 0, T: rnd(12, 26), g: .1, s: i % 4 ? 2 : 3 }); } }
function stern(x, y, c, R = 15) { G.fx.push({ k: 'stern', x, y, c, R, t: 0, T: 9 }); }
function staub(x, y, n = 4) { for (let i = 0; i < n; i++) G.fx.push({ k: 'p', x: x + rnd(-12, 12), y: y - 1, vx: rnd(-1, 1), vy: rnd(-.8, -.1), c: '#8fb6c8', t: 0, T: rnd(12, 22), g: -.01, s: 2 }); }
const wackel = n => { if (!RUHIG) G.wackel = Math.max(G.wackel, n); };

/* ---------- Boden und Bewegung ---------- */
const grund = x => SEG.some(s => x > s[0] && x < s[1]);
function falle(e, durch = false) { // Schwerkraft, Boden, Plattformen von oben
  e.vy = Math.min(e.vy + .42, 9); const alt = e.y; e.y += e.vy; const war = e.boden; e.boden = false; e.pf = null; if (e.vy < 0) return;
  if (!durch) for (const p of G.plat) if (abs(e.x - p.x) < p.w + 8 && alt <= p.y + 3 && e.y >= p.y) { e.y = p.y; e.vy = 0; e.boden = true; e.pf = p; break; }
  if (!e.boden && e.y >= GY && alt <= GY + 8 && (e !== P || grund(e.x))) // Gegner laufen auch vom Rand herein, wo die Straße fehlt
    { e.y = GY; e.vy = 0; e.boden = true; }
  if (e.boden && !war && e === P) { staub(e.x, e.y); }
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
    if (G.held === 'mika' && n === 'a') for (let i = 0; i < 5; i++) G.fx.push({ k: 'strich', x: P.x + P.f * 26, y: P.y - 82 + i * 5, l: 96 - abs(i - 2) * 16, f: P.f, c: i % 2 ? h.g : '#ffffff', t: 0, T: 8 });
    else { hieb(P, n, h.R, h.dick, h.g); if (G.held === 'ren' || G.held === 'suri') G.fx.push({ k: 'spur', e: P, dx: 4, dy: -58, R: h.R - 22, a0: G.held === 'suri' ? 300 : -60, a1: G.held === 'suri' ? 170 : 88, sy: .8, th: 8, col: h.g, f: P.f, t: 0, T: 9 }); }
    if (P.boden) P.vx = P.f * (n === 'c' ? 3.4 : 2.2); if (n === 'c' && G.held === 'bero' && P.boden) { wackel(4); staub(P.x + P.f * 70, P.y, 8); Ton.spiel('wumms'); }
  }
  if (P.t >= b && P.t < c) {
    const i = n === 'l' ? 1 : 'abc'.indexOf(n), hint = n === 'l' && G.held === 'suri' ? h.weit : h.hint, x0 = P.x - (P.f > 0 ? hint : h.weit), box = [x0, P.y - (n === 'a' ? 100 : n === 'b' ? 168 : 140), x0 + hint + h.weit, P.y + (n === 'l' ? 26 : 2)];
    treffe(box, h.dmg[i], { opfer: P.opfer, stoss: n === 'c' ? 4.6 : 1.8, heb: n === 'c' || n === 'b' && G.held === 'bero' ? 1 : 0, bricht: G.held === 'bero' });
  }
  if (frisch('hit')) P.folge = true;
  if (n === 'l') { if (P.boden) { P.st = 'frei'; staub(P.x, P.y); } else if (P.t >= c && P.vy > 0) P.st = 'frei'; return; }
  if (P.t >= c && P.folge && NAECHST[n]) return schlag(NAECHST[n]);
  if (P.t >= c && frisch('jump')) { neu.jump = 9; P.st = 'frei'; }
  if (P.t >= ende) P.st = 'frei';
}
// Schaden an allem, was in der Fläche steht
function treffe(b, dmg, o = {}) {
  let ja = 0; const op = o.opfer, drin = (x, y, w, h) => x + w > b[0] && x - w < b[2] && y > b[1] && y - h < b[3];
  for (const e of G.foes) if (!op?.has(e) && e.st !== 'tot' && e.da && drin(e.x, e.flug ? e.y + 26 : e.y, 16, e.flug ? 48 : e.st === 'liegt' ? 26 : 88)) { op?.add(e); if (gegnerTreffer(e, dmg, o)) ja++; }
  const B = G.boss; if (B && B.hp > 0 && B.st !== 'auftritt' && !op?.has(B) && drin(B.x, B.y + 26, 80, 54)) { op?.add(B); bossTreffer(dmg, o); ja++; }
  for (const d of G.dinge) if (!d.weg && drin(d.x, d.y, 12, 30)) { d.weg = true; Ton.spiel('klirrtopf'); for (let i = 0; i < 7; i++) G.fx.push({ k: 'scherbe', x: d.x, y: d.y - 14, vx: rnd(-2.5, 2.5), vy: rnd(-4, -1), t: 0, T: 34, g: .2 }); const it = d.i || (Math.random() < .3 ? 'herz' : 'kern'); G.items.push({ k: it, gross: !!d.i, x: d.x, y: d.y - 16, vy: -3, t: 0 }); }
  for (const s of G.shots) if (s.von === 'boese' && s.kaputt && drin(s.x, s.y + 6, 8, 12)) { s.t = s.T; funken(s.x, s.y, '#ff4a6a', 8); stern(s.x, s.y, '#ff9aa8', 10); Ton.spiel('treffer'); }
  if (ja) { G.stopp = Math.max(G.stopp, o.leise ? 2 : o.heb ? 7 : 4); G.serie += ja; G.serieT = 100; serieZeig(); if (!o.kraft) G.energie = Math.min(100, G.energie + 4 * ja); if (o.heb) wackel(3); }
  return ja;
}
function gegnerTreffer(e, dmg, o) {
  const A = ART[e.k], c = HELD[G.held].g, hx = e.x - sign(e.x - P.x) * 8, hy = e.flug ? e.y : e.y - 58;
  if (A.stark && !e.offen && (e.st === 'geht' || e.st === 'holt') && !o.bricht && !o.kraft) { // Deckung
    dmg *= .3; Ton.spiel('klirr'); stern(hx, hy, '#c8e4ff', 9); if (!e.tipp) { e.tipp = 1; sag('Deckung!', 'Bero und jede Kraft brechen sie'); }
    e.hp -= dmg; e.weiss = 3; if (e.hp <= 0) sterbe(e); return true;
  }
  e.hp -= dmg; e.weiss = 5; stern(hx, hy, c, o.heb ? 21 : 14); funken(hx, hy, c, o.heb ? 12 : 7); Ton.spiel('treffer');
  const r = sign(e.x - P.x) || P.f;
  if (e.hp <= 0) { e.vx = r * 3.6; e.vy = -4.4; sterbe(e); return true; }
  if (A.stark) { if (o.bricht || o.kraft) { e.riss = (e.riss || 0) + (o.kraft ? 2 : 1); if (e.riss >= 2 && !e.offen) { e.riss = 0; e.offen = 130; e.st = 'weh'; e.t = 0; e.T = 100; sag('Deckung gebrochen!'); wackel(4); } } e.vx = r * .8; return true; }
  if (e.flug) { e.vx = r * 3; e.vy = -.6; e.st = 'weh'; e.t = 0; e.T = 20; return true; }
  e.st = o.heb ? 'fliegt' : 'weh'; e.t = 0; e.T = 20; e.vx = r * (o.stoss || 2); if (o.heb) { e.vy = -4.6; e.boden = false; }
  return true;
}
const sign = Math.sign;
function sterbe(e) { e.st = 'tot'; e.t = 0; e.boden = false; G.besiegt++; Ton.spiel('ko'); if (e.k === 'brecher') { G.stopp = 14; wackel(6); G.items.push({ k: 'herz', gross: true, x: e.x, y: e.y - 40, vy: -4, t: 0 }); } }

function aua(dmg, vonX, wucht = 2.6) {
  if (P.inv > 0 || P.st === 'ko' || P.st === 'dash' || G.cut || P.st === 'kraft') return false;
  G.hp[G.held] = Math.max(0, G.hp[G.held] - dmg); P.inv = 62; P.weiss = 5; const r = sign(P.x - vonX) || -P.f; P.vx = r * wucht; P.st = 'weh'; P.t = 0; P.f = -r; G.stopp = 5; wackel(3); G.serie = 0; serieZeig(); Ton.spiel('aua'); funken(P.x, P.y - 55, '#ff8a8a', 9);
  if (G.hp[G.held] <= 0) { P.st = 'ko'; P.t = 0; P.vy = -4; P.boden = false; P.vx = r * 3; G.ko++; G.stopp = 14; Ton.spiel('ko'); }
  return true;
}
function wechsel(zwang) {
  let i = TEAM.indexOf(G.held); for (let n = 1; n <= 5; n++) { const k = TEAM[(i + n) % 5]; if (G.hp[k] > 0) { if (k === G.held) return false; G.held = k; break; } if (n === 5) return false; }
  P.st = 'frei'; P.t = 0; P.inv = zwang ? 90 : Math.max(P.inv, 18); P.wCd = 18; P.weiss = 9; wer(); Ton.spiel('wechsel'); G.fx.push({ k: 'saeule', x: P.x, y: P.y, c: HELD[G.held].g, t: 0, T: 16 }); return true;
}
function kraft() {
  if (G.energie < 50) { Ton.spiel('klirr'); G.leer = 24; return; }
  G.energie -= 50; P.st = 'kraft'; P.t = 0; P.opfer = new Set(); P.inv = Math.max(P.inv, 20); Ton.spiel('kraft'); G.fx.push({ k: 'ruf', txt: HELD[G.held].kraft, t: 0, T: 46, c: HELD[G.held].g });
}
function kraftTick() {
  const h = HELD[G.held], t = ++P.t, o = { kraft: 1, stoss: 3.2, opfer: P.opfer }; P.inv = Math.max(P.inv, 4); P.vx *= .8;
  if (G.held === 'kaya') { // Sternenwirbel: rundum
    P.bildK = ['a', Math.floor(t / 4) % 3]; if (t % 6 === 1) { P.f *= -1; G.fx.push({ k: 'spur', e: P, dx: 0, dy: -66, R: 112, a0: 0, a1: 330, sy: .34, th: 17, col: h.g, f: P.f, t: 0, T: 9 }); Ton.spiel('schwung'); }
    if (t % 12 === 6) { P.opfer.clear(); treffe([P.x - 118, P.y - 130, P.x + 118, P.y], 13, { ...o, heb: t > 40 }); } if (!P.boden) P.vy = Math.min(P.vy, 1); P.vx = (halt.right ? 1.6 : 0) - (halt.left ? 1.6 : 0); if (t > 52) P.st = 'frei';
  } else if (G.held === 'ren') { // Blitzschnitt: durch alle hindurch
    P.bildK = t < 8 ? ['a', 0] : t < 24 ? ['a', 2] : ['c', 2]; if (t >= 8 && t < 24) { P.vx = P.f * 10; P.vy = 0; if (t % 2) G.fx.push({ k: 'geist', n: 'ren', r: BILDER.ren.a[2], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 14 }); treffe([P.x - 50, P.y - 110, P.x + 50, P.y + 4], 26, o); }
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
function heldTick() {
  if (P.inv > 0) P.inv--; if (P.weiss > 0) P.weiss--; if (P.dashCd > 0) P.dashCd--; if (P.wCd > 0) P.wCd--; if (G.leer > 0) G.leer--;
  P.anim++; if (P.pf) P.x += P.pf.dx;
  const h = HELD[G.held], l = (halt.right ? 1 : 0) - (halt.left ? 1 : 0); let durch = false;
  if (P.st === 'ko') { P.vx *= .94; falle(P); P.x += P.vx; if (++P.t > 62 && (P.boden || P.y > 400)) { if (P.y > GY + 20) { P.x = P.safe; P.y = 60; P.vy = 0; } if (!wechsel(true)) return verloren(); } return rand(); }
  if (P.st === 'weh') { P.vx *= .9; if (++P.t > 17) P.st = 'frei'; }
  else if (P.st === 'schlag') { schlagTick(); if (P.boden) P.vx *= .82; else P.vx += (l * h.v - P.vx) * .1; }
  else if (P.st === 'kraft') kraftTick();
  else if (P.st === 'dash') { P.vx = P.df * 6.6 * (1 - P.t / 34); P.vy = 0; if (P.t % 4 === 0) G.fx.push({ k: 'geist', n: G.held, r: BILDER[G.held].dash[0], x: P.x, y: P.y, f: P.f, c: h.g, t: 0, T: 12 }); if (++P.t > 17) { P.st = 'frei'; P.dashCd = 20; } }
  if (P.st === 'frei') {
    if (l) P.f = l; P.vx += (l * h.v - P.vx) * (P.boden ? .32 : .16);
    P.luft = P.boden ? 0 : P.luft + 1;
    if (halt.down && P.pf && (frisch('jump') || neu.down)) { neu.down = 0; durch = true; P.y += 5; }
    else if (P.luft < 7 && !P.gesprungen && frisch('jump')) { P.vy = -8.7; P.boden = false; P.gesprungen = true; Ton.spiel('sprung'); staub(P.x, P.y); }
    if (P.boden && P.vy >= 0) P.gesprungen = false;
    if (P.gesprungen && P.vy < -3 && !halt.jump) P.vy *= .8;
    if (frisch('hit')) schlag(P.boden ? 'a' : 'l'); else if (frisch('spec')) kraft(); else if (P.wCd <= 0 && frisch('alt')) wechsel();
  }
  if (P.dashCd <= 0 && P.st !== 'dash' && P.st !== 'weh' && P.st !== 'kraft' && !(P.st === 'schlag' && P.t < P.z[0] + P.z[1]) && frisch('dash')) { P.st = 'dash'; P.t = 0; P.df = l || P.f; P.f = P.df; Ton.spiel('husch'); staub(P.x, P.y); }
  P.x += P.vx; if (P.st !== 'dash') falle(P, durch); else { if (!grund(P.x) && !P.pf && P.y >= GY) { P.boden = false; } }
  if (P.boden && !P.pf && P.y === GY && grund(P.x - 26) && grund(P.x + 26)) P.safe = P.x;
  if (P.y > 380) { G.hp[G.held] = Math.max(0, G.hp[G.held] - 14); Ton.spiel('aua'); P.x = P.safe; P.y = GY; P.vx = P.vy = 0; P.st = 'frei'; P.inv = 90; P.boden = true; G.fx.push({ k: 'saeule', x: P.x, y: P.y, c: h.g, t: 0, T: 18 }); if (G.hp[G.held] <= 0) { G.ko++; P.st = 'ko'; P.t = 0; } }
  rand();
  for (const k of TEAM) if (k !== G.held && G.hp[k] > 0 && G.hp[k] < 70) G.hp[k] = Math.min(70, G.hp[k] + .025);
}
function rand() { const a = G.lock ? G.lock[0] + 20 : 24, b = G.lock ? G.lock[1] - 20 : LEN - 24; P.x = klemm(P.x, a, b); }

/* ---------- Gegner ---------- */
function neuerGegner(k, x, y) { const A = ART[k]; const e = { k, x, y: y ?? GY, vx: 0, vy: 0, f: -1, hp: A.hp, st: 'geht', t: 0, warte: rnd(20, 60), boden: true, flug: A.flug, da: false, ph: rnd(0, 6), anim: Math.floor(rnd(0, 40)), nah: rnd(-8, 10) }; G.foes.push(e); return e; }
function gegnerTick(e) {
  const A = ART[e.k]; e.t++; e.anim++; if (e.weiss > 0) e.weiss--; if (e.offen > 0) e.offen--;
  if (e.st === 'tot') { if (e.flug) { e.vy += .2; e.y += e.vy; } else falle(e); e.x += e.vx; e.vx *= e.boden ? .8 : .98; if (e.t > 26 && e.t % 3 === 0) G.fx.push({ k: 'p', x: e.x + rnd(-30, 30), y: e.y - rnd(0, 20), vx: 0, vy: -1, c: wahl(['#ff4a6a', '#8fa6c0', '#ffffff']), t: 0, T: 24, g: -.02, s: 2 }); return; }
  const L = G.lock ? G.lock[0] : G.camx, R = G.lock ? G.lock[1] : G.camx + W; if (!e.da && e.x > L + 6 && e.x < R - 6) e.da = true;
  const d = P.x - e.x, ad = abs(d);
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
    e.f = sign(d) || 1; let z = 0; const nah = A.nah + e.nah; if (!e.da) z = e.x < L + 10 ? 1 : -1; else if (P.st === 'ko') z = ad < 120 ? -e.f : 0; else if (ad > nah) z = e.f; else if (ad < nah - 34 && e.k === 'stecher') z = -e.f;
    // Abstand unter Gegnern
    for (const o of G.foes) if (o !== e && !o.flug && o.st !== 'tot' && abs(o.x - e.x) < 34) e.x += (e.x < o.x ? -1 : 1) * .5;
    e.vx += (z * A.v - e.vx) * .2; e.x += e.vx; falle(e); e.warte--;
    const dran = G.foes.filter(o => o.st === 'holt' || o.st === 'haut').length;
    if (e.da && ad < A.weit - 6 && e.warte <= 0 && dran < 2 && abs(P.y - e.y) < 90 && P.st !== 'ko') { e.st = 'holt'; e.t = 0; e.n = A.stark && (Math.random() < .5 || e.hp < A.hp / 2) ? 'c' : e.k === 'fahl' && Math.random() < .35 ? 'c' : 'a'; Ton.spiel('warn'); }
  } else if (e.st === 'holt') { e.vx *= .7; falle(e); if (e.t > A.wind + (e.n === 'c' ? 6 : 0)) { e.st = 'haut'; e.t = 0; e.vx = e.f * (A.stark ? 2.4 : 3.4); Ton.spiel(A.stark ? 'schwer' : 'schwung'); hieb(e, e.k === 'stecher' ? 'a' : e.n, A.weit - 6, A.stark ? 18 : 9, A.stark ? '#ff7a3a' : '#ff4a6a'); if (A.stark && e.n === 'c') { wackel(6); Ton.spiel('wumms'); staub(e.x + e.f * 70, GY, 8); for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'boese', x: e.x + f * 60, y: GY, vx: f * 3.2, vy: 0, t: 0, T: 60, dmg: 12, c: '#ff7a3a' }); } } }
  else if (e.st === 'haut') { e.x += e.vx; e.vx *= .85; falle(e); const a = P.x - e.x; if (a * e.f > -14 && a * e.f < A.weit && P.y > e.y - 84 && P.y - 90 < e.y) aua(A.dmg, e.x, A.stark ? 4 : 2.6); if (e.t > A.hit) { e.st = 'ruht'; e.t = 0; } }
  else if (e.st === 'ruht') { e.vx *= .8; falle(e); if (e.t > A.rec) { e.st = 'geht'; e.t = 0; e.warte = rnd(30, 80); } }
  if (e.da) e.x = klemm(e.x, L + 18, R - 18);
}
function gegnerBild(e) {
  const B = BILDER[e.k]; if (e.flug) return B.idle[Math.floor(e.anim / 8) % 6];
  if (e.st === 'tot' || e.st === 'fliegt' || e.st === 'liegt') return e.boden && e.t > 3 || e.st === 'liegt' ? B.ko[0] : B.hurt[0];
  if (e.st === 'weh') return B.hurt[0]; if (e.st === 'holt') return B[e.n][0]; if (e.st === 'haut') return B[e.n][e.t < 2 ? 1 : 2]; if (e.st === 'ruht') return B[e.n][e.t < 10 ? 2 : 3];
  return abs(e.vx) > .4 ? B.run[Math.floor(e.anim / 6) % 8] : B.idle[Math.floor(e.anim / 9) % 6];
}

/* ---------- Kampfplätze ---------- */
function kampfTick() {
  const K = KAMPF[G.kampf]; if (G.lose.length && G.lose[0][0] < G.camx + W + 30) { const [x, k] = G.lose.shift(); const e = neuerGegner(k, x, k === 'qualle' ? 110 : GY); e.los = 1; }
  if (!G.lock && K && P.x > K.x + 170) { G.lock = [K.x, K.x + K.b]; G.welle = 0; G.pause = 20; sag('Achtung!', 'Die Fahle Flut greift an'); }
  if (G.lock && K && !G.boss && !G.foes.some(e => e.st !== 'tot') && --G.pause < 0) {
    if (G.welle < K.w.length) { K.w[G.welle].forEach((s, i) => { const [k, r] = s.split(' '); neuerGegner(k, r === 'l' ? G.lock[0] - 30 - i * 40 : G.lock[1] + 30 + i * 40, k === 'qualle' ? 90 : GY); if (k === 'brecher') sag('Schildbrecher', 'Seine Axt deckt ihn. Bero bricht die Deckung.'); }); G.welle++; G.pause = 40; }
    else { G.lock = null; G.kampf++; sichern(P.x); sag('Weiter!', 'Zwischenstand gesichert'); G.pfeil = 200; Ton.spiel('gut'); }
  }
  if (!G.boss && !G.lock && P.x > BOSSX + 90 && G.kampf >= KAMPF.length) {
    sichern(3900); G.lock = [BOSSX, BOSSX + W]; G.foes = G.foes.filter(e => e.st === 'tot'); G.shots = [];
    G.boss = { x: BOSSX + W + 160, y: 90, vx: 0, vy: 0, f: -1, hp: 1700, max: 1700, st: 'auftritt', t: 0, anim: 0, n: 0 }; Ton.musik('kampf'); sag('HAMMRAK', 'Die Fahle Flut hat den Kolox im Griff');
  }
}

/* ---------- Kampf um Hammrak ---------- */
const FOLGE = ['sturm', 'schnapp', 'sturz', 'schuss', 'sturm', 'sturz', 'schnapp'];
function bossWeiter() { const B = G.boss; B.wut = B.hp < B.max * .5; if (B.wut && !B.rief) { B.rief = 1; neuerGegner('qualle', BOSSX - 30, 90); neuerGegner('qualle', BOSSX + W + 30, 90); sag('Hammrak tobt!'); } B.st = FOLGE[B.n++ % FOLGE.length]; B.t = 0; B.opfer = 0; }
function bossTick() {
  const B = G.boss, L = BOSSX, R = BOSSX + W, s = B.wut ? 1.25 : 1; B.t++; B.anim++; if (B.weiss > 0) B.weiss--;
  const zu = (x, y, k = .05, v = 5) => { B.x += klemm((x - B.x) * k, -v, v); B.y += klemm((y - B.y) * k, -v, v); }, beruehrt = (dmg, w = 78) => { if (abs(P.x - B.x) < w && P.y > B.y - 14 && P.y - 84 < B.y + 20) aua(dmg, B.x, 4); };
  const T = B.t, mitte = L + W / 2;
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
function bossTreffer(dmg, o) {
  const B = G.boss, c = HELD[G.held].g, off = B.st === 'benommen'; B.hp -= dmg * (off ? 1.35 : .6); B.weiss = 5; const x = klemm(P.x + P.f * 60, B.x - 70, B.x + 70), y = B.y + rnd(-10, 14); stern(x, y, c, off ? 20 : 12); funken(x, y, c, 9); Ton.spiel(off ? 'treffer' : 'klirr');
  if (B.hp <= 0) { B.hp = 0; B.warn = 0; G.shots = []; for (const e of G.foes) if (e.st !== 'tot') sterbe(e); G.cut = { k: 'frei', t: 0 }; G.stopp = 24; wackel(10); Ton.musik(null); Ton.spiel('wumms'); loslassen(); if (P.st !== 'ko') { P.st = 'frei'; P.vx = 0; } sag(''); }
}

/* ---------- Geschosse, Funde ---------- */
function geschosse() {
  for (const s of G.shots) {
    s.t++;
    if (s.k === 'torpedo') { const a = Math.atan2(P.y - 48 - s.y, P.x - s.x); s.vx += cos(a) * .07; s.vy += sin(a) * .07; const v = Math.hypot(s.vx, s.vy); if (v > 3) { s.vx *= 3 / v; s.vy *= 3 / v; } if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x, y: s.y, vx: 0, vy: -.4, c: '#bff4ff', t: 0, T: 18, g: 0, s: 2 }); if (s.y > GY - 4) { s.t = s.T; funken(s.x, s.y, '#ff8a5a', 10); } }
    if (s.k === 'gleve') { if (s.t < 28) s.vx *= .955; else { const dx = P.x - s.x, dy = P.y - 60 - s.y, d = Math.hypot(dx, dy) || 1; s.vx += dx / d * .6; s.vy += dy / d * .6; const v = Math.hypot(s.vx, s.vy); if (v > 9) { s.vx *= 9 / v; s.vy *= 9 / v; } if (d < 24) s.t = s.T; } if (s.t % 9 === 0) s.opfer.clear(); treffe([s.x - 40, s.y - 40, s.x + 40, s.y + 40], s.dmg, { opfer: s.opfer, kraft: 1, leise: 1, stoss: 1 }); }
    s.x += s.vx; s.y += s.vy;
    if (s.k === 'welle') { if (!grund(s.x)) s.t = s.T; if (s.von === 'gut') treffe([s.x - 18, s.y - 66, s.x + 18, s.y + 4], s.dmg, { opfer: s.opfer, kraft: 1, heb: 1, stoss: 3 }); }
    if (s.von === 'boese' && s.t < s.T) { const hoch = s.k === 'welle'; if (abs(P.x - s.x) < (hoch ? 17 : 18) && (hoch ? P.y > s.y - 26 : s.y > P.y - 94 && s.y < P.y + 2) && aua(s.dmg, s.x - s.vx * 4) && !hoch) s.t = s.T; }
  }
  G.shots = G.shots.filter(s => s.t < s.T);
  for (const i of G.items) {
    i.t++; i.vy = Math.min(i.vy + .2, 4); i.y += i.vy; let b = grund(i.x) ? GY - 14 : 999; for (const p of G.plat) if (abs(p.x - i.x) < p.w && i.y <= p.y) b = Math.min(b, p.y - 14); if (i.y > b) { i.y = b; i.vy = 0; }
    if (abs(P.x - i.x) < 30 && i.y > P.y - 100 && i.y < P.y + 10 && i.t > 12 && P.st !== 'ko') {
      i.weg = true; Ton.spiel('gut'); funken(i.x, i.y, i.k === 'herz' ? '#ff5f7e' : '#5affea', 10, 2); if (i.k === 'kern') G.energie = Math.min(100, G.energie + (i.gross ? 50 : 25)); else if (i.gross) { for (const k of TEAM) if (G.hp[k] > 0) G.hp[k] = Math.min(100, G.hp[k] + 30); else { G.hp[k] = 40; sag(HELD[k].name + ' ist wieder dabei!'); break; } } else G.hp[G.held] = Math.min(100, G.hp[G.held] + 18);
    }
    if (i.t > 900 || i.y > 400) i.weg = true;
  }
  G.items = G.items.filter(i => !i.weg);
}

/* ---------- Takt ---------- */
function tick() {
  G.t++; if (G.wackel > 0) G.wackel *= .86; if (G.wackel < .3) G.wackel = 0; if (G.blitz > 0) G.blitz--;
  for (const f of G.fx) { f.t++; if (f.vx !== undefined) { f.x += f.vx; f.y += f.vy; f.vy += f.g; } } G.fx = G.fx.filter(f => f.t < f.T);
  if (G.msgT > 0 && --G.msgT === 0) $('msg').textContent = '';
  if (G.stopp > 0) { G.stopp--; return; }
  for (const k in neu) if (neu[k] > 0) neu[k]--;
  if (G.cut) return schnitt();
  G.zeit++; if (G.pfeil > 0) G.pfeil--; if (G.serieT > 0 && --G.serieT === 0) { G.serie = 0; serieZeig(); }
  for (const p of G.plat) if (p.m) { const x = p.x0 + sin(G.zeit * .018) * p.m; p.dx = x - p.x; p.x = x; }
  heldTick(); if (G.menu) return; kampfTick(); for (const e of G.foes) gegnerTick(e); G.foes = G.foes.filter(e => !(e.st === 'tot' && e.t > 74) && !(e.los && e.x < G.camx - 200)); if (G.boss) bossTick(); if (!G.cut) geschosse(); kamera();
}
function kamera() { const a = G.lock ? G.lock[0] : 0, b = (G.lock ? G.lock[1] : LEN) - W; G.camx += (klemm(P.x - W / 2 + P.f * 36, a, b) - G.camx) * .09; G.camy += (klemm((P.y - 172) * .8, -64, 0) - G.camy) * .07; }
function schnitt() {
  const c = G.cut; c.t++;
  if (c.k === 'wandel') { if (c.t > 24 && ['hit', 'jump', 'spec'].some(k => frisch(k))) c.t = Math.max(c.t, 196); if (c.t === 100) Ton.spiel('kraft'); if (c.t === 60) sag('LEUCHTGARDE', 'Bereit!'); if (c.t > 210) { G.cut = null; P.x = 90; sag('Versunkene Stadt', 'Region 1, Level 1'); } }
  if (c.k === 'frei') {
    const B = G.boss; if (P.st === 'ko') { P.t++; falle(P); if (P.t > 40) wechsel(true) || (G.hp[G.held] = 1, P.st = 'frei'); } else { falle(P); if (P.y > 380) { P.x = P.safe; P.y = GY; } }
    if (c.t < 90) { B.y += (150 - B.y) * .04; B.x += (BOSSX + W / 2 - B.x) * .04; if (c.t % 7 === 0) { stern(B.x + rnd(-80, 80), B.y + rnd(-30, 30), '#ff3a7a', 22); funken(B.x + rnd(-80, 80), B.y, '#ff7aa8', 10, 4); wackel(5); Ton.spiel('treffer'); } }
    if (c.t === 90) { G.blitz = 26; B.frei = 1; B.warn = 0; funken(B.x, B.y, '#ffd24a', 40, 6); Ton.spiel('wandel'); P.sieg = 1; }
    if (c.t === 120) { Ton.spiel('sieg'); sag('KOLOX BEFREIT', 'Hammrak gehört jetzt zur Leuchtgarde'); G.msgT = 400; }
    if (c.t > 100) { B.x = BOSSX + W / 2 + sin((c.t - 100) * .018) * 120; B.f = cos((c.t - 100) * .018) >= 0 ? 1 : -1; B.y = 128 + sin(c.t * .05) * 8; B.anim++; P.f = sign(B.x - P.x) || 1; }
    if (c.t > 400) gewonnen(); kamera();
  }
}

/* ---------- Zeichnen ---------- */
const TEIL = BILDER.teile;
function kachel(n, x, y, b) { x = -(((x % b) + b) % b); for (; x < W; x += b) C.drawImage(IMG[n], Math.round(x), Math.round(y)); }
function schatten(x, y, w) { let b = grund(x) ? GY : 0; for (const p of G.plat || []) if (abs(p.x - x) < p.w && y <= p.y + 2) b = b ? Math.min(b, p.y) : p.y; if (!b) return; const k = klemm(1 - (b - y) / 160, .3, 1); C.fillStyle = '#03081a80'; for (let j = -3; j <= 3; j++) { const q = Math.round(w * k * Math.sqrt(1 - j * j / 12)); C.fillRect(Math.round(x) - q, b + j, 2 * q, 1); } }
function welt(cx, cy) {
  C.drawImage(IMG.himmel, 0, 0); kachel('fern', cx * .18, 40 - cy * .25, 960); C.fillStyle = '#1a5f8a38'; C.fillRect(0, 0, W, H); C.fillStyle = '#0c2a52'; C.fillRect(0, 228 - cy * .3, W, 60); kachel('mitte', cx * .42, 34 - cy * .5, 960);
  C.fillStyle = '#0d3a6a48'; C.fillRect(0, 0, W, H);
  C.save(); C.translate(-Math.round(cx), -Math.round(cy)); const im = x => x > cx - 130 && x < cx + W + 130;
  for (const [x, k] of DEKO) if (im(x)) bild('teile', TEIL[k], x, GY - 4);
  C.fillStyle = '#0b1c4030'; C.fillRect(cx, 0, W, GY - 4);
  for (let i = 0; i < 6; i++) { C.fillStyle = ['#0f3f6c', '#0c325c', '#0a274b', '#081d3b', '#06142c', '#050d20'][i]; C.fillRect(cx, GY + 2 + i * 9, W, 200); } // Tiefe unter der Straße
  for (const [a, b] of SEG) { // Straße mit Abbruchkanten
    const l = Math.max(a, Math.floor(cx) - 1), r = Math.min(b, cx + W + 1); if (r <= l) continue; C.save(); C.beginPath(); C.rect(Math.round(l), GY - 12, Math.round(r - l), 190); C.clip(); for (let x = Math.floor(l / 480) * 480; x < r; x += 480) { C.drawImage(IMG.boden, x, GY - 9); C.fillStyle = '#0a1230'; C.fillRect(x, GY + 42, 480, 60); } C.restore();
    C.fillStyle = '#060d24'; for (const [k, s] of [[a, 1], [b, -1]]) for (let j = 0; j < 8; j++) { const w = 3 + (j * 7) % 5; C.fillRect(s > 0 ? k : k - w, GY + 2 + j * 7, w, 7); }
  }
  for (const p of G.plat || []) if (im(p.x)) bild('teile', TEIL[p.k], p.x, p.y + 4);
  C.restore();
}
function warnung(x, y, w, h) { if (Math.floor(G.t / 5) % 2) return; C.fillStyle = '#ff3a5a55'; C.fillRect(Math.round(x), Math.round(y), Math.round(w), h); C.fillStyle = '#ff8a9a'; C.fillRect(Math.round(x), Math.round(y), Math.round(w), 1); C.fillRect(Math.round(x), Math.round(y + h), Math.round(w), 1); }
function heldBild() {
  const B = BILDER[G.held]; if (P.sieg) return B.win[Math.floor(G.t / 14) % 4]; if (P.st === 'ko') return P.boden ? B.ko[0] : B.hurt[0]; if (P.st === 'weh') return B.hurt[0]; if (P.st === 'dash') return B.dash[0]; if (P.st === 'kraft' && P.bildK) return B[P.bildK[0]][P.bildK[1]];
  if (P.st === 'schlag') { const z = P.z, t = P.t, i = t < z[0] ? 0 : t < z[0] + z[1] ? 1 : t < z[0] + z[1] + z[2] ? 2 : 3; return B[P.n][Math.min(i, B[P.n].length - 1)]; }
  if (!P.boden) return P.vy < 1 ? B.jump[0] : B.fall[0]; return abs(P.vx) > .5 ? B.run[Math.floor(P.anim * HELD[G.held].v / 13) % 8] : B.idle[Math.floor(P.anim / 9) % 6];
}
function effekt(f) {
  const k = f.t / f.T;
  if (f.k === 'p') { C.fillStyle = f.c; const s = k > .7 ? 1 : f.s; C.fillRect(Math.round(f.x), Math.round(f.y), s, s); }
  else if (f.k === 'spur') { const s = spur(f.R, f.a0, f.a1, f.th, f.col, f.sy, f.t < 4 ? 0 : f.t < 6 ? .35 : f.t < 8 ? .6 : .8), x = Math.round(f.e.x), y = Math.round(f.e.y + f.dy); if (k > .7) C.globalAlpha = .6; if (f.f < 0) { C.save(); C.translate(x, 0); C.scale(-1, 1); C.drawImage(s, f.dx - f.R - 2, y - f.R - 2); C.restore(); } else C.drawImage(s, x + f.dx - f.R - 2, y - f.R - 2); C.globalAlpha = 1; }
  else if (f.k === 'stern') { const R = f.R * (.5 + k * .8); for (let i = 0; i < 10; i++) { const a = i * PI / 5 + .2, L = R * (i % 2 ? 1 : .55); for (let q = R * k; q < L; q++) { C.fillStyle = q < L * .55 ? '#fffff0' : f.c; C.fillRect(Math.round(f.x + cos(a) * q), Math.round(f.y + sin(a) * q), 1 + (q < L * .4), 1 + (q < L * .4)); } } }
  else if (f.k === 'strich') { C.fillStyle = f.c; const l = Math.round(f.l * (1 - k * .7)), x = f.x + f.f * (f.l - l); C.fillRect(Math.round(f.f > 0 ? x : x - l), Math.round(f.y), l, 1 + (f.t < 3)); }
  else if (f.k === 'geist') bild(f.n, f.r, f.x, f.y, f.f, .55 * (1 - k), f.c);
  else if (f.k === 'scherbe') bild('teile', TEIL.scherbe, f.x, f.y, f.vx > 0 ? 1 : -1);
  else if (f.k === 'saeule') { const w = Math.round(26 * (1 - k)); C.globalAlpha = .75; C.fillStyle = f.c; C.fillRect(Math.round(f.x) - w, f.y - 200, 2 * w, 200); C.fillStyle = '#ffffff'; C.fillRect(Math.round(f.x) - (w >> 1), f.y - 200, w, 200); C.globalAlpha = 1; }
  else if (f.k === 'strahl') { const w = Math.round(11 * sin(Math.min(1, k * 1.2) * PI) + 1), a = f.f > 0 ? f.x : f.x - 480; C.fillStyle = f.c; C.fillRect(a, f.y - w - 2, 480, 2 * w + 4); C.fillStyle = '#ffd0f6'; C.fillRect(a, f.y - w, 480, 2 * w); C.fillStyle = '#ffffff'; C.fillRect(a, f.y - (w >> 1), 480, w); }
}
function geschossBild(s) {
  const x = Math.round(s.x), y = Math.round(s.y), r = (a, b, w, h, c) => { C.fillStyle = c; C.fillRect(x + a, y + b, w, h); };
  if (s.k === 'kugel') { const p = s.t % 8 < 4 ? 1 : 0; r(-5 - p, -3, 10 + 2 * p, 6, '#ff4a6a'); r(-3, -5 - p, 6, 10 + 2 * p, '#ff4a6a'); r(-3, -3, 6, 6, '#ffd0d8'); }
  else if (s.k === 'torpedo') { const f = s.vx > 0 ? 1 : -1; r(-10, -4, 20, 8, '#241a3a'); r(-8, -3, 16, 5, '#8e2440'); r(-8, -3, 16, 2, '#d85a78'); r(f > 0 ? 6 : -10, -3, 4, 6, '#ff3a7a'); r(f > 0 ? -13 : 9, -6, 4, 12, '#3c3a5a'); }
  else if (s.k === 'welle') { for (let i = 0; i < 5; i++) { const h = Math.round((26 - abs(i - 2) * 8) * (.75 + .25 * sin(s.t * .8 + i)) * (s.von === 'gut' ? 1.9 : 1)); r(-15 + i * 6, -h, 5, h, s.c); r(-14 + i * 6, -h, 2, Math.max(2, h - 6), '#ffffff'); } }
  else if (s.k === 'gleve') { const a = s.t * 38 % 360, f = spur(44, 0, 150, 12, s.c, 1, 0); for (const o of [0, 180]) { C.save(); C.translate(x, y); C.rotate((a + o) * PI / 180); C.drawImage(f, -46, -46); C.restore(); } }
}
const KOPF = { kaya: [3, -87], ren: [-4, -83], mika: [-1, -85], bero: [2, -83], suri: [-1, -81] }; // Kopfmitte vom Fußpunkt aus
function portrait(k, x, y, g, tot) { const r = BILDER[k].idle[0], o = KOPF[k], s = 26; C.fillStyle = '#050b1e'; C.fillRect(x - 2, y - 2, g + 4, g + 4); C.fillStyle = tot ? '#26304a' : HELD[k].c; C.fillRect(x - 1, y - 1, g + 2, g + 2); C.fillStyle = '#10204a'; C.fillRect(x, y, g, g); C.save(); C.beginPath(); C.rect(x, y, g, g); C.clip(); if (tot) C.globalAlpha = .3; C.drawImage(IMG[k], r[0] + r[4] + o[0] - 13, r[1] + Math.max(0, r[5] + o[1] - 13), s, s, x, y, g, g); C.restore(); }
function balken(x, y, w, h, v, a, b) { C.fillStyle = '#050b1e'; C.fillRect(x - 2, y - 2, w + 4, h + 4); C.fillStyle = '#2a3560'; C.fillRect(x, y, w, h); C.fillStyle = a; C.fillRect(x, y, Math.ceil(w * klemm(v, 0, 1)), h); C.fillStyle = b; C.fillRect(x, y, Math.ceil(w * klemm(v, 0, 1)), Math.max(1, h >> 2)); }
function anzeige() {
  portrait(G.held, 8, 8, 32); balken(47, 18, 112, 8, G.hp[G.held] / 100, '#ff4a5e', '#ffb0b0'); const voll = G.energie >= 50; balken(47, 31, 80, 5, G.energie / 100, G.leer > 0 && G.leer % 8 < 4 ? '#ffffff' : voll ? '#ffc24a' : '#8a6a3a', voll ? '#fff0b0' : '#b08a50'); C.fillStyle = '#050b1e'; C.fillRect(86, 30, 1, 7);
  let x = 8; for (const k of TEAM) if (k !== G.held) { portrait(k, x, 48, 16, G.hp[k] <= 0); C.fillStyle = '#050b1e'; C.fillRect(x - 2, 67, 20, 4); C.fillStyle = G.hp[k] > 30 ? '#6ae08a' : '#ff8a4a'; C.fillRect(x - 1, 68, Math.ceil(18 * G.hp[k] / 100), 2); x += 23; }
  const B = G.boss, M = G.foes.find(e => e.k === 'brecher' && e.st !== 'tot'); let n = ''; if (B && !G.cut && !B.frei) { n = 'HAMMRAK'; balken(262, 20, 208, 8, B.hp / B.max, '#ff3a7a', '#ffb0cc'); } else if (M) { n = 'SCHILDBRECHER'; balken(342, 20, 128, 7, M.hp / ART.brecher.hp, '#ff7a3a', '#ffd0a0'); } if ($('gegner').textContent !== n) $('gegner').textContent = n;
  let t = ''; if (!G.cut) { const q = TIPP.find(q => P.x >= q[0] && P.x < q[1]); if (q) t = touch ? q[3] : q[2]; } if ($('tip').textContent !== t) $('tip').textContent = t;
  if (G.pfeil > 0 && !G.lock && Math.floor(G.t / 14) % 2) { C.fillStyle = '#ffc24a'; for (let i = 0; i < 12; i++) C.fillRect(446 + i, 118 + i, 4, 24 - 2 * i); }
}
function blasen() { if (G.blase.length < 26 && Math.random() < .12) G.blase.push({ x: rnd(0, W), y: H + 5, s: wahl([1, 2, 2, 3]), p: rnd(0, 6), z: rnd(.5, 1.1) }); for (const b of G.blase) { b.y -= .35 * b.z + b.s * .08; const x = (((b.x - G.camx * b.z * .6 + sin(G.t * .03 + b.p) * 4) % W) + W) % W; C.fillStyle = '#9df4ff66'; if (b.s < 3) C.fillRect(x | 0, b.y | 0, b.s, b.s); else { C.fillRect((x | 0) + 1, b.y | 0, 3, 1); C.fillRect((x | 0) + 1, (b.y | 0) + 4, 3, 1); C.fillRect(x | 0, (b.y | 0) + 1, 1, 3); C.fillRect((x | 0) + 4, (b.y | 0) + 1, 1, 3); } } G.blase = G.blase.filter(b => b.y > -6); }
function licht() { C.globalAlpha = .05; C.fillStyle = '#c8ffff'; for (let i = 0; i < 4; i++) { const x = ((i * 170 - G.camx * .25 + sin(G.t * .006 + i * 2) * 24) % 680 + 680) % 680 - 100; C.beginPath(); C.moveTo(x, 0); C.lineTo(x + 34, 0); C.lineTo(x - 50, H); C.lineTo(x - 130, H); C.fill(); } C.globalAlpha = 1; }
function male() {
  let cx = Math.round(G.camx || 0), cy = Math.round(G.camy || 0); if (G.wackel) { cx += Math.round(rnd(-1, 1) * G.wackel); cy += Math.round(rnd(-1, 1) * G.wackel * .6); }
  welt(cx, cy); if (!P) { licht(); return; }
  C.save(); C.translate(-cx, -cy);
  for (const d of G.dinge) if (!d.weg && abs(d.x - cx - 240) < 280) { schatten(d.x, d.y, 10); bild('teile', TEIL[d.k], d.x, d.y + 1); }
  const B = G.boss;
  if (B) {
    if (B.warn === 1) warnung(BOSSX, 160, W, 56); if (B.warn === 2) warnung(B.f > 0 ? B.x + 60 : B.x - 210, 150, 150, 60); if (B.warn === 3) warnung(B.ziel - 44, 60, 88, GY - 60);
    const S = BILDER.hai, r = B.frei ? S.frei[Math.floor(B.anim / 7) % 6] : B.st === 'benommen' || G.cut ? S.stun[0] : B.st === 'sturz' && B.t > 60 && !B.warn ? S.dive[0] : B.st === 'schnapp' && B.t > 46 && B.t < 100 ? S.bite[0] : S.swim[Math.floor(B.anim / (B.st === 'sturm' ? 3 : 7)) % 6];
    schatten(B.x, Math.min(B.y + 40, GY), 78); bild('hai', r, B.x, B.y, B.f); if (B.weiss > 0) bild('hai', r, B.x, B.y, B.f, .75, '#ffffff'); else if (B.warn && Math.floor(G.t / 4) % 2) bild('hai', r, B.x, B.y, B.f, .4, '#ff3a5a');
  }
  for (const e of G.foes) { const r = gegnerBild(e), a = e.st === 'tot' ? klemm((74 - e.t) / 40, 0, 1) : 1; if (e.st !== 'tot') schatten(e.x, e.flug ? GY : e.y, e.flug ? 14 : e.k === 'brecher' ? 34 : 26); bild(e.k, r, e.x, e.y, e.f, a); if (e.weiss > 0) bild(e.k, r, e.x, e.y, e.f, .8, '#ffffff'); else if ((e.st === 'holt' || e.lad > 0) && Math.floor(e.t / 4) % 2) bild(e.k, r, e.x, e.y, e.f, .55, '#ff2a4a'); if (e.offen > 0) stern(e.x + rnd(-14, 14), e.y - 122, '#ffd24a', 5); }
  for (const i of G.items) if (i.t < 760 || i.t % 8 < 4) bild('teile', TEIL[i.k], i.x, i.y + sin(i.t * .1) * 2, 1);
  if (G.cut?.k === 'wandel') wandel(); else {
    const hinten = G.fx.filter(f => f.k === 'geist' || f.k === 'saeule' || f.k === 'strahl'); hinten.forEach(effekt);
    if (P.st !== 'ko') schatten(P.x, P.y, 26); if (!(P.inv > 0 && P.inv % 6 < 2 && !G.cut && P.st !== 'kraft')) { const r = heldBild(); bild(G.held, r, P.x, P.y, P.f); if (P.weiss > 0) bild(G.held, r, P.x, P.y, P.f, .8, '#ffffff'); }
  }
  G.shots.forEach(geschossBild); for (const f of G.fx) if (!['geist', 'saeule', 'strahl', 'ruf'].includes(f.k)) effekt(f);
  C.restore(); licht(); blasen();
  if (G.blitz > 0) { C.globalAlpha = RUHIG ? .2 : G.blitz / 26; C.fillStyle = '#ffffff'; C.fillRect(0, 0, W, H); C.globalAlpha = 1; }
  const f = G.fx.find(f => f.k === 'ruf'); if (f) { $('serie').textContent = f.txt; $('serie').style.color = f.c; G.ruf = 1; } else if (G.ruf) { G.ruf = 0; $('serie').style.color = ''; serieZeig(); }
  if (G.cut?.k !== 'wandel') anzeige();
}
function wandel() { // Verwandlung: weiße Umrisse, das Licht wandert hoch und legt die Rüstung frei
  const t = G.cut.t, n = TEAM.length; TEAM.forEach((k, i) => {
    const x = 60 + i * 90, a = i * 8, p = klemm((t - 30 - a) / 34, 0, 1), an = t > 100 + i * 5, r = an ? BILDER[k].win[Math.floor(t / 12) % 4] : BILDER[k].idle[0], g = k === G.held ? 1 : t > 180 ? klemm((206 - t) / 26, 0, 1) : 1, X = k === G.held && t > 180 ? x + (90 - x) * klemm((t - 180) / 28, 0, 1) : x, y = GY - (t > 180 && k !== G.held ? (t - 180) * 3 : 0);
    schatten(X, GY, 26); if (p < 1) { bild(k, r, X, y, 1, klemm(t / 20, 0, 1), '#e8ffff'); C.save(); C.beginPath(); C.rect(X - 90, GY - 120 * p, 180, 130); C.clip(); bild(k, r, X, y); C.restore(); C.fillStyle = HELD[k].g; if (p > 0) { C.fillRect(X - 40, GY - 120 * p - 1, 80, 3); C.fillStyle = '#ffffff'; C.fillRect(X - 30, Math.round(GY - 120 * p), 60, 1); } }
    else bild(k, r, X, y, 1, g); if (an && t < 108 + i * 5) bild(k, r, X, y, 1, .8, '#ffffff'); if (t === 100 + i * 5) G.fx.push({ k: 'stern', x: X, y: GY - 60, c: HELD[k].g, R: 60, t: 0, T: 12 });
  }); C.globalAlpha = 1;
}

/* ---------- Menüs ---------- */
const el = (t, a = {}, ...k) => { const e = Object.assign(document.createElement(t), a); e.append(...k); return e; };
function tafel(...k) { G.menu = true; loslassen(); document.body.classList.add('menu'); const p = $('panel'); p.hidden = false; p.replaceChildren(...k); const b = p.querySelector('button'); if (b && !touch) b.focus({ preventScroll: true }); $('bPause').disabled = true; }
function schliess() { G.menu = false; document.body.classList.remove('menu'); $('panel').hidden = true; $('bPause').disabled = false; if (document.activeElement) document.activeElement.blur(); for (const k in neu) neu[k] = 0; }
const knopf = (t, f, alt) => el('button', { className: 'go' + (alt ? ' alt' : ''), textContent: t, onclick: f });
function figurKnopf(k, f) { const h = HELD[k], r = BILDER[k].idle[0], c = el('canvas', { width: 124, height: 112 }); bild(k, r, 62 + (r[4] - r[2] / 2), 110, 1, 1, null, c.getContext('2d')); const b = el('button', { className: 'held', onclick: f }, c, el('b', { textContent: h.name[0] + h.name.slice(1).toLowerCase() }), el('span', { textContent: h.waffe + '. ' + h.art + '.' })); b.style.setProperty('--c', h.c); return b; }
function titel() { G.an = false; G.boss = null; P = null; $('msg').textContent = $('tip').textContent = $('wer').textContent = $('gegner').textContent = $('serie').textContent = ''; Ton.musik('halle');
  tafel(el('h1', { textContent: 'LEUCHTGARDE' }), el('p', { textContent: 'Wer geht voran? Im Spiel wechselst du jederzeit zwischen allen fünf.' }), el('div', { className: 'helden' }, ...TEAM.map(k => figurKnopf(k, () => start(k))))); }
const TASTEN = () => touch ? 'Schlag dreimal für die Schlagfolge. Weg! weicht aus. ▼ lässt dich von Plattformen fallen.' : '← → laufen, Leertaste springen, X schlagen, C Kraft, V wechseln, Umschalttaste ausweichen, ↓ von Plattformen fallen.';
function pause() { if (!G.an) return; if (G.menu) { if (G.pausiert) weiter(); return; } G.pausiert = true; Ton.halt(true); tafel(el('h2', { textContent: 'Pause' }), el('p', { textContent: TASTEN() }), el('div', { className: 'row' }, knopf('Weiter', weiter), knopf('Zum Titel', () => { G.pausiert = false; Ton.halt(false); titel(); }, 1))); }
function weiter() { G.pausiert = false; Ton.halt(false); schliess(); }
function verloren() { G.an = false; Ton.musik(null); tafel(el('h2', { textContent: 'Die Garde ist erschöpft' }), el('p', { textContent: 'Am letzten Zwischenstand geht es mit allen fünf weiter.' }), el('div', { className: 'row' }, knopf('Noch einmal', () => start(G.held, 1)), knopf('Zum Titel', titel, 1))); }
function gewonnen() {
  G.an = false; G.cut = null; const s = Math.round(G.zeit / 60), z = n => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'), alt = +Ton.lies('lg-zeit1', 0), best = alt ? Math.min(alt, s) : s; Ton.merke('lg-zeit1', best); Ton.musik('halle'); $('msg').textContent = '';
  const c = el('canvas', { width: 230, height: 130 }); bild('hai', BILDER.hai.frei[1], 115, 68, 1, 1, null, c.getContext('2d')); const T = TEAM.map((k, i) => { const d = el('div', { className: i ? '' : 'da' }, i ? '?' : c); d.style.setProperty('--c', HELD[k].c); return d; });
  tafel(el('h2', { textContent: 'Hammrak ist frei' }), el('p', { textContent: `Zeit ${z(s)}, Bestzeit ${z(best)}. ${G.besiegt} Gegner besiegt, ${G.ko} Mal ging jemand zu Boden.` }), el('div', { className: 'teile' }, ...T), el('p', { textContent: '1 von 5 Kolox für Abyssar gefunden.' }), el('div', { className: 'row' }, knopf('Noch einmal spielen', titel)));
}
for (const [id, k] of [['bMusik', 'musik'], ['bTon', 'ton']]) { const b = $(id), z = () => b.setAttribute('aria-pressed', Ton.S[k]); z(); b.onclick = () => { Ton.schalte(k); z(); b.blur(); }; }
$('bPause').onclick = () => pause();

/* ---------- Los ---------- */
let zuletzt = 0, rest = 0;
function schleife(t) { requestAnimationFrame(schleife); const d = Math.min(80, t - zuletzt); zuletzt = t; if (G.stumm) return; if (!G.menu) { rest += d; while (rest > 16.6 && !G.menu) { rest -= 1000 / 60; tick(); } } else if (!P) { G.t++; G.camx = 380 + sin(G.t * .0015) * 300; } male(); }
G.blase = [];
Promise.all(['himmel', 'fern', 'mitte', 'boden', 'teile', 'hai', 'qualle', ...TEAM, 'fahl', 'stecher', 'brecher'].map(lade)).then(() => { titel(); requestAnimationFrame(schleife); }).catch(() => { $('panel').replaceChildren(el('h2', { textContent: 'Die Bilder konnten nicht geladen werden. Bitte die Seite neu laden.' })); });
window.LG = { G, get P() { return P; }, tick, male, start, halt, neu, druck, los };
