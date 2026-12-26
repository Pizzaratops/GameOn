/* Werkriesen – Spielablauf: Kai-Level, Kopplung der Maschinen, Roboterduell. */
(() => {
  const $ = id => document.getElementById(id), cv = $('cv'), g = cv.getContext('2d'), W = 384, H = 216, GY = 184;
  g.imageSmoothingEnabled = false;
  const { abs, min, max, sin, floor, random, sign, PI } = Math, clamp = (v, a, b) => max(a, min(b, v)), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Eingabe ---------- */
  const held = {}, hitNow = {};
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowDown: 'down', KeyS: 'down', ArrowUp: 'jump', KeyW: 'jump', Space: 'jump', KeyX: 'hit', KeyJ: 'hit', KeyC: 'spec', KeyK: 'spec', KeyV: 'alt', KeyL: 'alt' };
  const press = k => { if (!held[k]) hitNow[k] = true; held[k] = true; }, release = k => { held[k] = false; };
  const clearKeys = () => { for (const k in held) held[k] = false; for (const k in hitNow) delete hitNow[k]; };
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === 'Escape' || e.code === 'KeyP') { if (!e.repeat) pause(); return; }
    const k = KEYS[e.code]; if (!k || S.menu) return; e.preventDefault(); if (!e.repeat) press(k);
  });
  addEventListener('keyup', e => { const k = KEYS[e.code]; if (k) release(k); });
  addEventListener('blur', clearKeys);
  const touch = () => document.body.classList.add('touch');
  if (matchMedia('(pointer: coarse)').matches) touch();
  addEventListener('touchstart', touch, { passive: true, once: true });
  // Finger darf zwischen den Knöpfen gleiten
  const fingers = new Map(), pad = $('pad');
  const point = (id, k) => { const o = fingers.get(id); if (o === k) return; fingers.set(id, k); if (o && ![...fingers.values()].includes(o)) { release(o); pad.querySelector(`[data-k=${o}]`).classList.remove('on'); } if (k) { press(k); pad.querySelector(`[data-k=${k}]`).classList.add('on'); } };
  pad.addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (!b) return; e.preventDefault(); if (b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId); point(e.pointerId, b.dataset.k); });
  addEventListener('pointermove', e => { if (!fingers.has(e.pointerId)) return; const b = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('[data-k]'); point(e.pointerId, b ? b.dataset.k : null); });
  for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (fingers.has(e.pointerId)) { point(e.pointerId, null); fingers.delete(e.pointerId); } });
  addEventListener('contextmenu', e => { if (e.target.closest('.pad,canvas')) e.preventDefault(); });

  /* ---------- Daten ---------- */
  const HEROES = {
    ida: { name: 'Ida', job: 'Kranführerin am Hafen. Ihr Lasthaken reicht weit.', set: 'kran', hp: 12, sp: 1.75, reach: 50, dmg: 2, push: 2, t: [6, 5, 9] },
    runa: { name: 'Runa', job: 'Räumt den Bergpass. Ihre Schaufel haut alle um.', set: 'frost', hp: 14, sp: 1.55, reach: 38, dmg: 3, push: 3.6, t: [8, 5, 11] },
    till: { name: 'Till', job: 'Bauer von den Feldern. Sein Dreschflegel ist schnell.', set: 'muehle', hp: 11, sp: 2, reach: 39, dmg: 2, push: 1.6, t: [3, 4, 6] }
  };
  const ORDER = ['ida', 'runa', 'till'];
  const PARTS = [
    { slot: 'Beine', kran: ['Schlepper', 'Steht fest: weniger Rückstoß'], frost: ['Pistenraupe', 'Rammt mit mehr Wucht'], muehle: ['Traktor', 'Läuft am schnellsten'] },
    { slot: 'Rumpf', kran: ['Containerstapler', 'Hält am meisten aus'], frost: ['Streuwagen', 'Blockt fast alles ab'], muehle: ['Mühlenwagen', 'Lädt Kraft schneller'] },
    { slot: 'Kopf und Arme', kran: ['Hafenkran', 'Große Reichweite, wirft Container'], frost: ['Schneefräse', 'Harter Stoß, Schneestrahl'], muehle: ['Mähdrescher', 'Schnelle Hiebe, wirft Flügel'] }
  ];
  const robotName = p => ({ kran: 'Kran', frost: 'Frost', muehle: 'Mahl' })[p[2]] + ({ kran: 'olt', frost: 'rid', muehle: 'win' })[p[0]];
  const SEG = [[0, 640], [692, 1190], [1246, 1700], [1756, 2760]], LEVEL_W = 2720;
  const C = ['#c8503c', '#2a7080', '#d99a34', '#5a6fa8'];
  const BOX = [[430, 32, 80, 0], [462, 64, 48, 1], [780, 32, 72, 2], [852, 64, 72, 0], [924, 32, 60, 3], [1360, 32, 90, 1], [1390, 64, 90, 2], [1480, 32, 60, 0], [1880, 32, 76, 3]].map(([x, top, w, c]) => ({ x, y: GY - top, w, h: 32, c: C[c] }));
  const PLAT = [[600, 130, 70], [690, 104, 60], [1150, 128, 60], [1222, 100, 64], [1560, 118, 70], [1660, 96, 60], [1735, 122, 56], [2010, 122, 80]].map(([x, y, w]) => ({ x, y, w }));
  const SPAWN = [[330, 'tropf'], [420, 'tropf'], [560, 'funk'], [760, 'tropf'], [890, 'tropf', 64], [1060, 'wind'], [1310, 'funk'], [1420, 'tropf', 64], [1520, 'wind'], [1640, 'tropf'], [1830, 'funk'], [1930, 'wind'], [2050, 'tropf', 62], [2120, 'tropf']];
  const ITEMS = [[490, 64, 'rad'], [720, 80, 'brot'], [888, 64, 'rad'], [1254, 84, 'rad'], [1435, 64, 'brot'], [1690, 88, 'rad'], [2050, 62, 'brot']];
  const LOCK = [{ x: 960, wave: ['tropf', 'wind', 'tropf'] }, { x: 1480, wave: ['funk', 'tropf', 'wind', 'tropf'] }, { x: 2470, wave: ['hagel'], boss: true }];
  const FOES = { tropf: { hp: 5, w: 18, h: 24, sc: 100 }, wind: { hp: 7, w: 22, h: 36, sc: 200 }, funk: { hp: 4, w: 26, h: 24, sc: 200 }, hagel: { hp: 42, w: 44, h: 60, sc: 2000 } };

  /* ---------- Zustand ---------- */
  const S = { mode: 'title', menu: true, paused: false, t: 0, cam: 0, shake: 0, stop: 0, flash: 0, parts: ['kran', 'kran', 'kran'], score: 0, fx: [], foes: [], shots: [], items: [], back: null };
  let P, D; // P: Heldin oder Held im Level, D: Duell
  const shake = n => { if (!calm) S.shake = max(S.shake, n); };
  const say = (t, n = 90) => { $('msg').textContent = t; S.msgT = n; };
  const part = (x, y, n, col, sp = 2) => { for (let i = 0; i < n; i++) S.fx.push({ k: 'dot', x, y, vx: (random() - .5) * sp * 2, vy: -random() * sp * 1.4, l: 18 + random() * 18, col, s: 1 + floor(random() * 3) }); };
  const spark = (x, y, big) => S.fx.push({ k: 'star', x, y, l: big ? 14 : 9, m: big ? 14 : 9, big });

  function startLevel(k, check = 0) {
    clearKeys(); S.mode = 'level'; S.menu = false; S.t = 0; S.fx = []; S.shots = []; S.foes = []; S.flash = 0; S.shake = 0; S.stop = 0;
    if (!check) { S.score = 0; S.time = 0; S.check = 0; }
    const x0 = [50, 1030, 1600][check] || 50;
    P = { k, x: x0, y: GY, vx: 0, vy: 0, d: 1, on: true, st: 'idle', t: 0, inv: 60, combo: 0, comboT: 0, en: check ? 50 : 0, team: Object.fromEntries(ORDER.map(h => [h, HEROES[h].hp])), safe: x0, hurtT: 0 };
    S.cam = clamp(P.x - 150, 0, LEVEL_W - W); S.locks = LOCK.map((l, i) => ({ ...l, state: i < check ? 2 : 0 })); S.lock = null;
    S.spawn = SPAWN.filter(s => s[0] > x0 + 60).map(s => [...s]); S.items = ITEMS.filter(i => i[0] > x0 - 200).map(([x, h, t]) => ({ x, y: GY - h, t }));
    $('panel').hidden = true; document.body.classList.remove('menu'); labels(); Snd.music('kai'); say('Der Kai von Lotterlund', 120);
    $('tip').textContent = document.body.classList.contains('touch') ? '' : 'Pfeile: laufen und springen · X: Schlag · C: Kraftschlag · V: Wechsel'; S.tipT = 420;
  }
  function labels() { const d = S.mode === 'duel', t = { alt: d ? 'Rammen' : 'Wechsel', spec: d ? 'Spezial' : 'Kraft' }; for (const k in t) pad.querySelector(`[data-k=${k}]`).textContent = t[k]; pad.querySelector('[data-k=down]').setAttribute('aria-label', d ? 'Blocken' : 'Ducken'); }

  /* ---------- Level: Bewegung ---------- */
  const inSeg = x => SEG.some(s => x > s[0] - 3 && x < s[1] + 3);
  function move(o, hw, h) { // Kisten sind fest, Stege nur von oben
    o.x += o.vx;
    for (const b of BOX) if (o.y > b.y + 2 && o.y - h < b.y + b.h && o.x + hw > b.x && o.x - hw < b.x + b.w) { o.x = o.x < b.x + b.w / 2 ? b.x - hw : b.x + b.w + hw; o.wall = true; }
    if (o.y > GY + 6 && !inSeg(o.x)) o.x = clamp(o.x, ...(SEG.slice(1).map((s, i) => [SEG[i][1] + hw, s[0] - hw]).find(p => o.x > p[0] - 20 && o.x < p[1] + 20) || [o.x, o.x]));
    const py = o.y; o.y += o.vy; o.on = false;
    if (o.vy >= 0) {
      let f = 999; if (inSeg(o.x) && py <= GY + 6) f = GY;
      for (const b of BOX) if (o.x + hw - 2 > b.x && o.x - hw + 2 < b.x + b.w && py <= b.y + 4) f = min(f, b.y);
      for (const b of PLAT) if (o.x + hw - 2 > b.x && o.x - hw + 2 < b.x + b.w && py <= b.y + 4) f = min(f, b.y);
      if (o.y >= f) { o.y = f; o.vy = 0; o.on = true; }
    } else for (const b of BOX) if (o.x + hw - 2 > b.x && o.x - hw + 2 < b.x + b.w && py - h >= b.y + b.h - 2 && o.y - h < b.y + b.h) { o.vy = 0; o.y = py; }
  }
  const alive = () => ORDER.filter(k => P.team[k] > 0);
  function swap(k) { P.k = k; P.inv = max(P.inv, 30); P.st = 'idle'; part(P.x, P.y - 24, 14, Art.HERO[k].fx); Snd.fx('wechsel'); }
  function hurtHero(n, dir) {
    if (P.inv > 0 || P.st === 'ko' || P.st === 'spec') return;
    P.team[P.k] = max(0, P.team[P.k] - n); P.inv = 70; P.st = 'hurt'; P.t = 0; P.vx = dir * 2.2; P.vy = -2.4; shake(4); S.stop = 4; Snd.fx('aua'); spark(P.x, P.y - 24);
    if (P.team[P.k] <= 0) { P.st = 'ko'; P.t = 0; P.vy = -3.4; }
  }
  function hero() {
    const h = HEROES[P.k], act = P.st === 'hit' || P.st === 'spec', free = !act && P.st !== 'hurt' && P.st !== 'ko';
    P.t++; if (P.inv > 0) P.inv--; if (P.comboT > 0) P.comboT--; else P.combo = 0;
    const dx = (held.right ? 1 : 0) - (held.left ? 1 : 0);
    if (free) {
      P.duck = P.on && held.down;
      if (dx) P.d = dx; P.vx += ((P.duck ? 0 : dx * h.sp) - P.vx) * (P.on ? .35 : .18);
      if (hitNow.jump) P.buf = 7; if (P.on) P.coy = 6; else if (P.coy > 0) P.coy--;
      if (P.buf > 0) { P.buf--; if (P.coy > 0) { P.vy = -5.35; P.coy = P.buf = 0; P.on = false; Snd.fx('sprung'); part(P.x, P.y, 5, '#cbb9d8', 1); } }
      if (P.vy < -2 && !held.jump) P.vy *= .82;
      if (hitNow.alt) { const a = alive(); if (a.length > 1) swap(a[(a.indexOf(P.k) + 1) % a.length]); }
      if (hitNow.spec) { if (P.en >= 50) { P.en -= 50; P.st = 'spec'; P.t = 0; P.vx = 0; P.vy = min(P.vy, 0); P.did = new Set(); Snd.fx('spezial'); } else say('Zu wenig Kraft', 40); }
      if (hitNow.hit && P.st !== 'spec') { P.st = 'hit'; P.t = 0; P.did = new Set(); P.step = P.combo % 3; P.combo++; Snd.fx(P.step === 2 ? 'schwer' : 'schwung'); }
    } else if (P.st === 'hit') {
      if (P.on) P.vx *= .8; else P.vx += (dx * h.sp - P.vx) * .1;
      const [a, b, c] = h.t, x = P.step === 2 ? 3 : 0;
      if (hitNow.hit) P.queue = true;
      if (P.t === a + x && P.on) P.vx = P.d * (P.step === 2 ? 2.6 : 1.3);
      if (P.t >= a + x && P.t < a + b + x) strike(P.x + P.d * h.reach / 2, P.y - 26, h.reach + 12, P.step === 2 ? 48 : 40, h.dmg * (P.step === 2 ? 1.75 : 1), h.push * (P.step === 2 ? 1.8 : .7), P.step === 2);
      if (P.t >= a + b + x + (P.queue ? c * .35 : c)) { P.comboT = 26; P.st = 'idle'; if (P.queue) { P.queue = false; hitNow.hit = true; return hero(); } }
    } else if (P.st === 'spec') { // Kraftschlag: Druckwelle um die Figur
      P.vx *= .8; if (P.t === 14) { shake(7); Snd.fx('wumms'); S.fx.push({ k: 'wave', x: P.x, y: P.y, l: 22, m: 22, col: Art.HERO[P.k].fx }); }
      if (P.t >= 14 && P.t < 24) strike(P.x, P.y - 26, 190, 80, 7, 4.5, true); if (P.t > 36) P.st = 'idle';
    } else if (P.st === 'hurt') { if (P.t > 20 && P.on) P.st = 'idle'; }
    else if (P.st === 'ko') { P.vx *= .94; if (P.t > 70) { const a = alive(); if (a.length) { swap(a[0]); P.inv = 110; say(HEROES[a[0]].name + ' springt ein!'); if (P.y > GY + 6) fall(); } else return gameOver(); } }
    P.vy = min(P.vy + (P.st === 'spec' && P.t < 14 ? .05 : .27), 6); move(P, 7, 40);
    P.x = clamp(P.x, S.lock ? S.lock.l + 10 : 10, S.lock ? S.lock.r - 10 : LEVEL_W - 10);
    if (P.on && !S.lock && SEG.some(s => P.x > s[0] + 24 && P.x < s[1] - 24)) P.safe = P.x;
    if (P.y > H + 20 && P.st !== 'ko') { Snd.fx('platsch'); part(P.x, GY + 14, 20, '#8fd0ff', 3); P.inv = 0; const had = P.team[P.k]; hurtHero(2, 0); if (had > 2) fall(); }
    if (P.y > H + 60) { P.y = H + 60; P.vy = 0; }
    for (const i of S.items) if (abs(i.x - P.x) < 18 && abs(i.y - P.y + 10) < 34) {
      i.gone = true; Snd.fx('gut'); part(i.x, i.y - 8, 10, '#ffd23f'); S.score += 50;
      if (i.t === 'brot') { P.team[P.k] = min(HEROES[P.k].hp, P.team[P.k] + 5); say('+5 Leben', 45); } else { P.en = min(100, P.en + 40); say('+Kraft', 45); }
    }
    S.items = S.items.filter(i => !i.gone);
  }
  const fall = () => { P.x = P.safe; P.y = GY - 70; P.vy = 0; P.vx = 0; P.st = 'idle'; P.inv = 100; };
  function strike(x, y, w, h, dmg, push, heavy) {
    for (const f of S.foes) {
      if (P.did.has(f) || f.dead || abs(f.x - x) > (w + f.w) / 2 || abs(f.y - f.h / 2 - y) > (h + f.h) / 2) continue;
      P.did.add(f); f.hp -= dmg; f.fl = 6; const dir = P.st === 'spec' ? sign(f.x - P.x) || 1 : P.d; S.stop = heavy ? 6 : 3; spark(f.x - dir * 6, f.y - f.h * .55, heavy); part(f.x, f.y - f.h / 2, heavy ? 9 : 5, '#ffe9a8'); Snd.fx('treffer'); if (P.st !== 'spec') P.en = min(100, P.en + 5);
      if (f.t !== 'hagel') { f.st = 'hurt'; f.stun = heavy ? 26 : 15; f.vx = dir * push; f.vy = heavy ? -2.6 : -1; } else { f.vx += dir * push * .15; if (heavy) shake(3); }
      if (f.hp <= 0) { f.dead = 1; f.c = 0; f.vx = dir * 2.6; f.vy = -3; S.score += FOES[f.t].sc; Snd.fx(f.t === 'hagel' ? 'wumms' : 'puff'); if (f.t !== 'hagel' && random() < .16) S.items.push({ x: f.x, y: min(f.y, GY), t: 'rad' }); }
    }
  }

  /* ---------- Level: Wetterwesen ---------- */
  const addFoe = (t, x, y = GY) => { const d = FOES[t]; S.foes.push({ t, x, y: t === 'funk' ? y - 74 : y, by: y - 74, vx: 0, vy: 0, w: d.w, h: d.h, hp: d.hp, max: d.hp, st: 'walk', c: floor(random() * 30), d: -1, fl: 0, a: 0, on: t !== 'funk' }); };
  function foe(f) {
    f.c++; f.a++; if (f.fl > 0) f.fl--;
    if (f.dead) { f.vy += .2; f.x += f.vx; f.y += f.vy; if (f.c > (f.t === 'hagel' ? 50 : 16)) { f.gone = true; part(f.x, f.y - f.h / 2, 16, f.t === 'tropf' ? '#6fb8ff' : '#e8f4ff', 3); S.fx.push({ k: 'puff', x: f.x, y: f.y - f.h / 2, l: 14, m: 14 }); } return; }
    const dx = P.x - f.x, d = abs(dx), up = P.st === 'ko'; if (f.st !== 'hurt' && f.st !== 'hit' && f.st !== 'wind') f.d = sign(dx) || 1;
    const touchHit = n => { if (!up && d < (f.w + 12) / 2 && abs(P.y - 20 - f.y + f.h / 2) < (f.h + (P.duck ? 22 : 38)) / 2) hurtHero(n, sign(dx) || 1); };
    if (f.st === 'hurt') { if (f.t === 'funk') f.vy *= .9; if (--f.stun <= 0) { f.st = 'walk'; f.c = 0; } f.vx *= .92; }
    else if (f.t === 'tropf') {
      if (f.st === 'walk') { f.vx = f.d * .55; if (d < 62 && f.c > 50 && f.on) { f.st = 'wind'; f.c = 0; } }
      else if (f.st === 'wind') { f.vx = 0; if (f.c > 20) { f.st = 'hit'; f.c = 0; f.vy = -4; f.vx = f.d * 1.9; f.on = false; } }
      else if (f.on && f.c > 3) { f.vx = 0; if (f.c > 40) { f.st = 'walk'; f.c = 0; } } touchHit(1);
    } else if (f.t === 'wind') {
      if (f.st === 'walk') { f.vx = f.d * .35; if (d < 130 && f.c > 70) { f.st = 'wind'; f.c = 0; } }
      else if (f.st === 'wind') { f.vx = sin(f.c) * .8; if (f.c > 28) { f.st = 'hit'; f.c = 0; } }
      else { f.vx = f.d * 2.7; if (f.c > 48 || f.wall) { f.st = 'walk'; f.c = 0; f.wall = false; } } touchHit(f.st === 'hit' ? 2 : 1);
    } else if (f.t === 'funk') {
      const ty = f.by + sin(f.a / 24) * 7; if (f.st === 'walk') { f.vx += (clamp(dx, -1, 1) * .9 - f.vx) * .04; f.vy = (ty - f.y) * .05; if (d < 16 && f.c > 60) { f.st = 'wind'; f.c = 0; Snd.fx('warn'); } }
      else { f.vx *= .8; f.vy = 0; if (f.c === 30) { S.shots.push({ t: 'blitz', x: f.x, y: f.y + 6, l: 12 }); Snd.fx('blitz'); if (abs(P.x - f.x) < 15 && P.y > f.y && !up) hurtHero(2, sign(dx) || 1); } if (f.c > 50) { f.st = 'walk'; f.c = 0; } } touchHit(1);
    } else { // Hagelhauer: Faustschlag, Sprungstampfer, Hagelwurf
      const rage = f.hp < f.max / 2;
      if (f.st === 'walk') { f.vx = f.d * (rage ? .95 : .65); if (f.c > (rage ? 34 : 56)) { f.st = 'wind'; f.c = 0; f.do = d < 64 ? 'faust' : random() < .5 ? 'stampf' : 'wurf'; if (f.do !== 'faust') Snd.fx('warn'); } }
      else if (f.st === 'wind') { f.vx = 0; if (f.c > (rage ? 22 : 30)) { f.st = 'hit'; f.c = 0; if (f.do === 'stampf') { f.vy = -5.6; f.vx = clamp(dx / 42, -3, 3); f.on = false; } if (f.do === 'wurf') for (let i = 0; i < (rage ? 4 : 3); i++) S.shots.push({ t: 'hagel', x: f.x + f.d * 14, y: f.y - 64, vx: f.d * (1.1 + i * .75), vy: -3.2 + i * .25, l: 200 }); if (f.do === 'faust') Snd.fx('schwer'); } }
      else {
        if (f.do === 'faust') { f.vx = f.c < 8 ? f.d * 2 : 0; if (f.c < 12 && dx * f.d > -10 && dx * f.d < 58 && abs(P.y - f.y) < 46) hurtHero(2, f.d); }
        if (f.do === 'stampf' && f.on && f.c > 4 && !f.boom) { f.boom = true; f.vx = 0; f.c = 10; shake(8); Snd.fx('wumms'); for (const s of [-1, 1]) S.shots.push({ t: 'welle', x: f.x + s * 20, y: GY, vx: s * 2.6, vy: 0, l: 46 }); }
        if (f.c > 44 && f.on) { f.st = 'walk'; f.c = 0; f.boom = false; }
      }
      if (f.st !== 'hit') touchHit(1);
    }
    if (f.t === 'funk') { f.x += f.vx; f.y += f.vy; } else {
      const ox = f.x; f.vy = min(f.vy + .27, 6); move(f, f.w / 2, f.h);
      if (f.on && f.st === 'walk' && !inSeg(f.x + sign(f.vx) * 12) && f.y >= GY) f.x = ox; if (f.y > H + 40) f.gone = true;
      if (f.wall && f.st === 'walk' && f.on && f.t === 'tropf') { f.vy = -4.6; f.wall = false; }
    }
    if (S.lock) f.x = clamp(f.x, S.lock.l + 14, S.lock.r - 14);
  }
  function shots() {
    for (const s of S.shots) {
      s.l--; if (s.t === 'blitz') continue; s.x += s.vx; s.y += s.vy;
      if (s.t === 'hagel') { s.vy += .16; if (s.y > GY - 4) { s.l = 0; part(s.x, GY, 6, '#cfe8ff'); } }
      if (P.st !== 'ko' && abs(s.x - P.x) < 14 && (s.t === 'welle' ? P.y > GY - 12 : s.y > P.y - (P.duck ? 28 : 46) && s.y < P.y)) { hurtHero(s.t === 'welle' ? 2 : 1, sign(s.vx) || 1); s.l = 0; }
    }
    S.shots = S.shots.filter(s => s.l > 0);
  }
  function level() {
    S.time++; for (const s of S.spawn) if (s[0] < S.cam + W + 20 && !s.x) { s.x = 1; addFoe(s[1], s[0], GY - (s[2] || 0)); }
    S.spawn = S.spawn.filter(s => !s.x);
    hero(); if (S.mode !== 'level') return; S.foes.forEach(foe); S.foes = S.foes.filter(f => !f.gone); shots();
    for (const l of S.locks) if (l.state === 0 && P.x > l.x) {
      l.state = 1; S.lock = { l: clamp(l.x - 150, 0, LEVEL_W - W), def: l }; S.lock.r = S.lock.l + W; S.check = S.locks.indexOf(l); S.foes = S.foes.filter(f => f.x > S.lock.l);
      if (l.boss) { say('Hagelhauer!', 110); Snd.fx('horn'); addFoe('hagel', S.lock.r - 40); shake(6); } else { say('Wetterwesen!', 70); Snd.fx('warn'); l.wave.forEach((t, i) => { const x = i % 2 ? S.lock.l + 24 + i * 6 : S.lock.r - 24 - i * 10; addFoe(t, x, min(GY, ...BOX.filter(b => x > b.x - 14 && x < b.x + b.w + 14).map(b => b.y))); }); }
    }
    if (S.lock && !S.foes.length) {
      const boss = S.lock.def.boss; S.lock.def.state = 2; S.lock = null;
      if (boss) { S.mode = 'call'; S.t = 0; P.st = 'idle'; P.vx = 0; P.inv = 0; P.duck = false; Snd.music(null); Snd.fx('sieg'); } else { say('Weiter! →', 80); Snd.fx('gut'); }
    }
    const tx = S.lock ? S.lock.l : clamp(P.x - 160 + P.d * 24, 0, LEVEL_W - W); S.cam += clamp((tx - S.cam) * .09, -5, 5);
  }
  function call() { // Böe erscheint, die Maschinen werden gerufen
    if (!P.on) { P.vy += .27; move(P, 7, 40); }
    if (S.t === 80) { say('Der Himmel wird dunkel …', 100); Snd.fx('horn'); } if (S.t === 170) { shake(8); Snd.fx('blitz'); S.flash = calm ? 0 : 5; say('Böe ist da!', 110); }
    if (S.t === 300) { say('Schichttrupp, koppeln!', 90); Snd.fx('horn'); } if (S.t === 390) { Snd.save('wr-duell', '1'); dock(); }
  }

  /* ---------- Duell ---------- */
  const DW = 560, DG = 196;
  function startDuel() {
    clearKeys(); S.mode = 'form'; S.menu = false; S.t = 0; S.cam = 0; S.fx = []; S.shots = []; S.lock = null; $('panel').hidden = true; document.body.classList.remove('menu'); labels(); Snd.music(null);
    const [L, T, A] = S.parts, hp = T === 'kran' ? 130 : 100;
    D = { time: 0, r: { x: 120, y: DG, vx: 0, vy: 0, d: 1, st: 'idle', t: 0, hp, max: hp, en: 30, inv: 0, sp: L === 'muehle' ? 1.65 : 1.15, L, T, A, a: 0 }, b: { x: 430, y: DG, vx: 0, vy: 0, d: -1, st: 'idle', t: 0, hp: 210, max: 210, a: 0, fl: 0, gd: 0 }, sh: [], marks: [] };
  }
  const ARM = { kran: { w: 13, a: 7, r: 15, reach: 122, dmg: 7 }, frost: { w: 17, a: 7, r: 17, reach: 98, dmg: 10 }, muehle: { w: 8, a: 6, r: 9, reach: 98, dmg: 5.5 } };
  function hitB(dmg, push, x, y) {
    const { r, b } = D; if (b.hp <= 0) return; b.hp = max(0, b.hp - dmg); b.fl = 7; S.stop = dmg > 8 ? 8 : 5; shake(dmg > 8 ? 6 : 3); spark(x, y, true); part(x, y, 12, '#ffe9a8', 4); Snd.fx(dmg > 8 ? 'wumms' : 'treffer'); b.gd += dmg;
    r.en = min(100, r.en + dmg * (r.T === 'muehle' ? 1.5 : .9)); b.vx = r.d * push;
    if (b.hp <= 0) { b.st = 'ko'; b.t = 0; D.marks = []; Snd.music(null); return; }
    if (b.gd > 26 && !['charge', 'hurt'].includes(b.st)) { b.gd = 0; b.st = 'hurt'; b.t = 0; b.vx = r.d * 2.6; D.marks = []; }
  }
  function hitR(dmg, dir) {
    const { r } = D; if (r.inv > 0 || r.hp <= 0) return; const guard = r.st === 'block' && dir === -r.d;
    if (guard) { r.hp = max(1, r.hp - dmg * (r.T === 'frost' ? .08 : .25)); r.en = min(100, r.en + 7); r.inv = 14; r.vx = dir * .8; Snd.fx('block'); spark(r.x + r.d * 34, r.y - 84); return; }
    r.hp = max(0, r.hp - dmg); r.inv = 46; r.st = 'hurt'; r.t = 0; r.vx = dir * (r.L === 'kran' ? 1.2 : 2.8); r.en = min(100, r.en + 6); shake(6); S.stop = 6; Snd.fx('wumms'); spark(r.x, r.y - 80, true);
    if (r.hp <= 0) { r.st = 'ko'; r.t = 0; Snd.music(null); Snd.fx('ende'); }
  }
  function robot() {
    const { r, b } = D, w = ARM[r.A], dx = (held.right ? 1 : 0) - (held.left ? 1 : 0), dist = abs(b.x - r.x); r.t++; r.a++; if (r.inv > 0) r.inv--;
    if (['idle', 'walk', 'block', 'jump'].includes(r.st)) {
      const air = r.y < DG; if (!air) r.d = sign(b.x - r.x) || 1;
      if (held.down && !air) { r.st = 'block'; r.vx *= .7; }
      else {
        r.vx += (dx * r.sp - r.vx) * (air ? .06 : .25); r.st = air ? 'jump' : dx ? 'walk' : 'idle';
        if (r.st === 'walk' && r.a % (r.L === 'muehle' ? 18 : 24) === 0) { Snd.fx('schritt'); part(r.x, DG, 3, '#8d7f9c', 1); }
        if (hitNow.jump && !air) { r.vy = -5; r.y -= 1; r.st = 'jump'; Snd.fx('sprung'); }
      }
      if (!air && r.st !== 'jump') {
        if (hitNow.hit) { r.st = 'hit'; r.t = 0; r.did = false; }
        else if (hitNow.alt) { r.st = 'dash'; r.t = 0; r.did = false; Snd.fx('schwer'); }
        else if (hitNow.spec) { if (r.en >= 50) { r.en -= 50; r.st = 'cast'; r.t = 0; r.inv = 50; Snd.fx('spezial'); } else say('Kraft lädt noch', 40); }
      }
    } else if (r.st === 'hit') {
      r.vx *= .8; if (r.t === w.w) { r.vx = r.d * 2.4; Snd.fx('schwer'); }
      if (r.t >= w.w && r.t < w.w + w.a && !r.did && dist < w.reach && b.y > DG - 60) { r.did = true; hitB(w.dmg, 1.6, r.x + r.d * min(dist, w.reach) * .8, r.y - 92); }
      if (r.t > w.w + w.a + w.r) r.st = 'idle';
    } else if (r.st === 'dash') {
      r.vx = r.t < 7 ? -r.d * .6 : r.d * (r.L === 'frost' ? 4.4 : 3.9); if (r.t % 4 === 0) part(r.x - r.d * 20, DG, 4, '#b9a8c8', 2);
      if (r.t > 7 && !r.did && dist < 74) { r.did = true; hitB(r.L === 'frost' ? 10 : 6, 3.4, r.x + r.d * 44, r.y - 70); r.vx = -r.d * 1.6; r.st = 'rec'; r.t = 0; } if (r.t > 30) { r.st = 'rec'; r.t = 0; }
    } else if (r.st === 'rec') { r.vx *= .85; if (r.t > 15) r.st = 'idle'; }
    else if (r.st === 'cast') {
      r.vx = 0; const n = r.t - 16;
      if (r.A === 'kran' && n === 0) D.sh.push({ t: 'container', x: r.x + r.d * 50, y: r.y - 110, vx: r.d * clamp(dist / 40, 2.4, 6), vy: -3.4, g: .17, dmg: 24, l: 160 });
      if (r.A === 'frost' && n >= 0 && n % 4 === 0 && n < 36) { D.sh.push({ t: 'schnee', x: r.x + r.d * 52, y: r.y - 84, vx: r.d * 6, vy: (random() - .5) * .7, g: 0, dmg: 2.6, l: 90 }); Snd.fx('schwung'); }
      if (r.A === 'muehle' && n === 0) D.sh.push({ t: 'fluegel', x: r.x + r.d * 40, y: r.y - 86, vx: r.d * 5.4, vy: 0, g: 0, dmg: 12, l: 130, back: true, cd: 0 }); if (r.t > 56) r.st = 'idle';
    } else if (r.st === 'hurt') { r.vx *= .92; if (r.t > 24) r.st = 'idle'; }
    else if (r.st === 'ko') { r.vx *= .9; if (r.t > 130) return lost(); if (r.t % 14 === 0) { part(r.x + (random() - .5) * 60, r.y - random() * 110, 12, '#ff9d4a', 3); Snd.fx('treffer'); } }
    r.vy += .24; r.y = min(DG, r.y + r.vy); if (r.y >= DG) { if (r.vy > 3) { shake(4); Snd.fx('schritt'); } r.vy = 0; } r.x = clamp(r.x + r.vx, 50, DW - 50);
    if (b.hp > 0 && r.y > DG - 30 && b.y > DG - 30 && abs(b.x - r.x) < 62) { const push = (62 - abs(b.x - r.x)) / 2 * (sign(r.x - b.x) || -1); r.x = clamp(r.x + push, 50, DW - 50); b.x = clamp(b.x - push, 50, DW - 50); }
  }
  function storm() {
    const { r, b } = D, dx = r.x - b.x, d = abs(dx), rage = b.hp < b.max * .5; b.t++; b.a++; if (b.fl > 0) b.fl--; if (b.t % 90 === 0) b.gd *= .5; b.rage = rage;
    const go = st => { b.st = st; b.t = 0; b.did = false; };
    if (b.st === 'ko') { b.vx *= .9; if (b.t % 9 === 0 && b.t < 120) { part(b.x + (random() - .5) * 70, b.y - random() * 120, 14, '#cfe0ff', 4); Snd.fx('treffer'); shake(4); } if (b.t === 120) { S.flash = calm ? 0 : 8; Snd.fx('wumms'); part(b.x, b.y - 70, 60, '#e8f4ff', 7); b.gone = true; } if (b.t === 170) { r.st = 'win'; Snd.fx('sieg'); } if (b.t === 280) return won(); }
    else if (r.hp <= 0) { b.vx *= .8; if (b.st !== 'idle') go('idle'); }
    else if (b.st === 'idle' || b.st === 'walk') {
      b.d = sign(dx) || 1; b.st = d > 92 ? 'walk' : 'idle'; b.vx = b.st === 'walk' ? b.d * (rage ? 1 : .7) : 0;
      if (b.t > (rage ? 38 : 62)) { const z = random(); if (d < 112) go(z < .65 ? 'wind' : z < .85 ? 'cast' : 'ready'); else if (z < .45) go('cast'); else if (z < .8) go('ready'); }
    } else if (b.st === 'wind') { b.vx *= .8; if (b.t > (rage ? 22 : 30)) { go('hit'); Snd.fx('schwer'); b.vx = b.d * 3; } }
    else if (b.st === 'hit') { b.vx *= .86; if (!b.did && b.t < 10 && dx * b.d > 0 && d < 100 && r.y > DG - 50) { b.did = true; hitR(12, b.d); } if (b.t > 26) go('idle'); }
    else if (b.st === 'cast') { // Blitze schlagen dort ein, wo es vorher blinkt
      b.vx = 0; if (b.t === 1) { Snd.fx('warn'); D.marks = (rage ? [0, -95, 95, 180] : [0, 110]).map(o => ({ x: clamp(r.x + o * (random() < .5 ? 1 : -1), 40, DW - 40), t: 0 })); }
      if (b.t === 50) { Snd.fx('blitz'); S.flash = calm ? 0 : 3; shake(6); for (const m of D.marks) { m.t = 1; if (abs(m.x - r.x) < 34) hitR(14, r.st === 'block' ? -r.d : sign(r.x - b.x) || 1); } } if (b.t > 66) { D.marks = []; go('idle'); }
    } else if (b.st === 'ready') { b.vx = sin(b.t) * .8; if (b.t === 1) Snd.fx('warn'); if (b.t > (rage ? 26 : 36)) { b.d = sign(dx) || 1; go('charge'); Snd.fx('schwer'); } }
    else if (b.st === 'charge') { b.vx = b.d * (rage ? 5 : 4.2); if (b.t % 3 === 0) part(b.x - b.d * 30, b.y - random() * 90, 3, '#cfe0ff', 2); if (!b.did && d < 66 && r.y > DG - 56) { b.did = true; hitR(16, b.d); if (r.st === 'block') { go('hurt'); b.vx = -b.d * 2.4; } } if (b.t > 60 || b.x < 54 || b.x > DW - 54) { shake(4); go('idle'); } }
    else if (b.st === 'hurt') { b.vx *= .92; if (b.t > 34) go('idle'); }
    b.x = clamp(b.x + b.vx, 50, DW - 50);
    for (const s of D.sh) {
      s.l--; s.x += s.vx; s.y += s.vy; s.vy += s.g; if (s.back) { s.vx -= sign(s.x - r.x) * .1; if (s.cd > 0) s.cd--; if (s.l < 90 && abs(s.x - r.x) < 24) s.l = 0; }
      if (b.hp > 0 && abs(s.x - b.x) < 44 && s.y > b.y - 130 && s.y < b.y && !(s.cd > 0)) { hitB(s.dmg, 1.2, s.x, s.y); if (s.back) s.cd = 24; else s.l = 0; } if (s.y > DG - 8) { s.l = 0; part(s.x, DG, 14, '#6fb0bc', 4); shake(4); }
    }
    D.sh = D.sh.filter(s => s.l > 0);
  }
  function form() { // Kopplung: Maschinen rollen an und springen an ihren Platz
    const t = S.t; if (t === 1) Snd.fx('horn'); for (const [i, k] of [[0, 90], [1, 130], [2, 170]]) if (t === k + 18) { Snd.fx('koppel'); shake(5); part(120, DG - [20, 70, 110][i], 24, Art.PAL[S.parts[i]][2], 4); S.flash = calm ? 0 : 3; }
    if (t === 215) { say(robotName(S.parts), 80); Snd.fx('sieg'); } if (t > 300 || (t > 30 && (hitNow.hit || hitNow.jump))) { S.mode = 'duel'; S.t = 0; say('Los!', 50); Snd.music('duell'); labels(); $('tip').textContent = document.body.classList.contains('touch') ? '▼ halten: blocken' : 'X: Schlag · V: Rammen · C: Spezial · ↓: blocken'; S.tipT = 420; }
  }
  function duel() { D.time++; robot(); if (S.mode !== 'duel') return; storm(); S.cam += (clamp((D.r.x + D.b.x) / 2 - W / 2, 0, DW - W) - S.cam) * .1; }

  /* ---------- Menüs ---------- */
  const el = (t, a = {}, ...c) => { const e = document.createElement(t); for (const k in a) k === 'on' ? e.addEventListener('click', a.on) : k === 'cls' ? e.className = a.cls : e.setAttribute(k, a[k]); e.append(...c); return e; };
  function panel(...c) { S.menu = true; clearKeys(); $('tip').textContent = ''; $('msg').textContent = ''; $('foeName').textContent = ''; document.body.classList.add('menu'); const p = $('panel'); p.replaceChildren(...c); p.hidden = false; p.querySelector('.go,.card')?.focus({ preventScroll: true }); }
  const pic = (src, x, y, w, h) => { const c = el('canvas', { width: w, height: h }); c.getContext('2d').drawImage(src, x, y, w, h, 0, 0, w, h); return c; };
  function title() {
    S.mode = 'title'; S.cam = 0; S.foes = []; S.shots = []; S.fx = []; S.items = []; S.lock = null; Snd.music(null);
    panel(el('h1', {}, 'Werkriesen'), el('p', {}, 'Lebendiges Wetter greift Lotterlund an. Wer aus dem Schichttrupp geht zuerst los?'),
      el('div', { cls: 'row' }, ...ORDER.map(k => el('button', { cls: 'card', on: () => { S.parts = Array(3).fill(HEROES[k].set); startLevel(k); } }, pic(Art.hero(k, 'idle'), 36, 34, 64, 68), el('b', {}, HEROES[k].name), el('span', {}, HEROES[k].job)))),
      ...(Snd.store('wr-duell', '') ? [el('button', { cls: 'go alt', on: () => { S.score = 0; S.time = 0; dock(); } }, 'Direkt zum Roboterduell')] : []));
  }
  function dock() {
    S.mode = 'dock'; Snd.music('werft'); const box = el('div'), can = el('canvas', { width: 190, height: 176 }), nm = el('h2');
    const draw = () => {
      nm.textContent = robotName(S.parts); const c = can.getContext('2d'); c.clearRect(0, 0, 190, 176); c.drawImage(Art.robot(...S.parts, 'idle', 0), -10, -14);
      box.replaceChildren(...[2, 1, 0].map(i => { const q = PARTS[i], [n, t] = q[S.parts[i]], turn = d => () => { S.parts[i] = Art.SETS[(Art.SETS.indexOf(S.parts[i]) + d + 3) % 3]; Snd.fx('koppel'); draw(); box.children[2 - i].querySelectorAll('button')[d > 0 ? 1 : 0].focus(); }; return el('div', { cls: 'slot' }, el('button', { on: turn(-1), 'aria-label': q.slot + ': vorige Maschine' }, '◀'), el('span', {}, q.slot, el('b', {}, n), t), el('button', { on: turn(1), 'aria-label': q.slot + ': nächste Maschine' }, '▶')); }));
    };
    draw(); panel(nm, el('div', { cls: 'dock' }, can, box), el('button', { cls: 'go', on: startDuel }, 'Koppeln!'));
  }
  const clock = f => { const s = floor(f / 60); return floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function gameOver() { S.mode = 'over'; Snd.music(null); Snd.fx('ende'); const c = S.check || 0; panel(el('h2', {}, 'Der Trupp braucht eine Pause'), el('p', {}, c ? 'Ihr startet wieder kurz vor der letzten Welle.' : 'Tipp: Wechsle die Figur, bevor ihre Leben leer sind.'), el('div', { cls: 'row' }, el('button', { cls: 'go', on: () => startLevel(P.k, c) }, 'Weiter'), el('button', { cls: 'go alt', on: title }, 'Zum Titel'))); }
  function lost() { S.mode = 'over'; panel(el('h2', {}, robotName(S.parts) + ' ist zerlegt'), el('p', {}, 'Tipp: Halte ↓ gedrückt, wenn Böe ausholt oder anstürmt. Vielleicht helfen auch andere Teile.'), el('div', { cls: 'row' }, el('button', { cls: 'go', on: dock }, 'Umbauen und nochmal'), el('button', { cls: 'go alt', on: title }, 'Zum Titel'))); }
  function won() { S.mode = 'over'; const full = S.time > 0, sc = S.score + floor(D.r.hp) * 20; panel(el('h2', {}, 'Die Sonne scheint wieder!'), el('p', {}, `${robotName(S.parts)} hat Böe in ${clock(D.time)} vertrieben.` + (full ? ` Der Kai dauerte ${clock(S.time)}. Punkte: ${sc}` : '')), el('div', { cls: 'row' }, el('button', { cls: 'go', on: title }, 'Nochmal spielen'), el('button', { cls: 'go alt', on: dock }, 'Duell mit anderem Riesen'))); }
  function pause() {
    if (S.paused) { S.paused = false; S.menu = false; $('panel').hidden = true; document.body.classList.remove('menu'); Snd.hold(false); return; }
    if (S.menu) return; S.paused = true; Snd.hold(true); const d = S.mode === 'duel' || S.mode === 'form';
    panel(el('h2', {}, 'Pause'), el('p', {}, d ? 'Pfeile: laufen und springen. ↓: blocken. X: Schlag. V: Rammen. C: Spezial (halbe Kraftleiste).' : 'Pfeile: laufen, springen, ducken. X: Schlag. C: Kraftschlag (halbe Kraftleiste). V: Figur wechseln.'),
      el('div', { cls: 'row' }, el('button', { cls: 'go', on: pause }, 'Weiter'), el('button', { cls: 'go alt', on: () => { S.paused = false; Snd.hold(false); title(); } }, 'Zum Titel')));
  }
  $('bPause').onclick = e => { pause(); if (!S.paused) e.currentTarget.blur(); }; document.addEventListener('visibilitychange', () => { if (document.hidden && !S.menu) pause(); });
  for (const [b, k] of [['bMusic', 'music'], ['bSound', 'sound']]) { const x = $(b); x.setAttribute('aria-pressed', Snd.S[k]); x.onclick = () => { x.setAttribute('aria-pressed', Snd.toggle(k)); x.blur(); }; }

  /* ---------- Zeichnen ---------- */
  const spr = (c, x, y, ox, oy, d = 1, a = 1) => { g.save(); g.globalAlpha = a; g.translate(Math.round(x), Math.round(y)); if (d < 0) g.scale(-1, 1); g.drawImage(c, -ox, -oy); g.restore(); };
  const loop = (c, off, y) => { let x = -(((off % c.width) + c.width) % c.width); for (; x < W; x += c.width) g.drawImage(c, Math.round(x), y); };
  const rect = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const zack = (x, y0, y1, w = 1) => { let px = x; for (let y = y0; y < y1; y += 9) { const nx = x + (random() - .5) * 13; for (let i = 0; i < 9; i++) { const q = px + (nx - px) * i / 9; rect(q - 2 * w, y + i, 4 * w + 1, 1, '#ffd23f'); rect(q - w, y + i, 2 * w, 1, '#fffbe0'); } px = nx; } };
  const DUSK = ['#2b1f4e', '#4d2f6e', '#8a3f78', '#d05f66', '#f79a56', '#ffd07a'], STORM = ['#120f26', '#1f1b40', '#322c5e', '#4a4480', '#6a5f98'];
  function drawLevel() {
    const cx = Math.round(S.cam), dark = S.mode === 'call' ? clamp((S.t - 60) / 90, 0, 1) : 0;
    g.drawImage(Art.sky(DUSK, 160), 0, 0); rect(0, 160, W, 56, '#2b2550'); g.fillStyle = '#ffe9a8'; for (let y = -17; y <= 17; y++) { const w = Math.sqrt(289 - y * y); if (y < 4 || y % 4) g.fillRect(Math.round(270 - cx * .02 - w), 112 + y, Math.round(w * 2), 1); }
    loop(Art.city('fern', '#7a3f74', ['#f7a868', '#935088'], 5, 40), cx * .12, 26); loop(Art.harbor(), cx * .28, 36); loop(Art.city('nah', '#33224c', ['#ffc56b', '#4a3266'], 11, 58), cx * .5, 40);
    for (let y = 186; y < H; y += 5) for (let i = 0; i < 9; i++) rect(((i * 53 + y * 17 + S.t * .2 * (y % 2 ? 1 : -1)) % (W + 30) + W + 30) % (W + 30) - 20, y, 16 - (y % 7), 1, y < 198 ? '#e08a6a' : '#5a4a86');
    for (const [a, b] of SEG) { // Kaimauer
      const x0 = max(a - cx, -4), x1 = min(b - cx, W + 4); if (x1 < 0 || x0 > W) continue;
      rect(x0, GY, x1 - x0, 32, '#54465f'); rect(x0, GY, x1 - x0, 2, '#b9a3b8'); rect(x0, GY + 2, x1 - x0, 3, '#86738c'); rect(x0, GY + 14, x1 - x0, 1, '#3c3148'); rect(x0, GY + 23, x1 - x0, 1, '#3c3148');
      for (let x = Math.ceil((cx + x0) / 24) * 24; x < cx + x1; x += 24) { rect(x - cx, GY + 5, 1, 9, '#3c3148'); rect(x + 12 - cx, GY + 15, 1, 8, '#3c3148'); rect(x - cx, GY + 24, 1, 8, '#3c3148'); }
      for (const e of [a, b]) if (e > 0) for (let i = 0; i < 4; i++) rect(e - cx - (e === b ? 12 : 0) + i * 3, GY, 2, 3, i % 2 ? '#2a2036' : '#ffc933');
      rect(a - cx, GY, 1, 32, '#2a2036'); rect(b - cx - 1, GY, 1, 32, '#2a2036');
    }
    for (let x = 150; x < LEVEL_W; x += 310) if (inSeg(x) && !BOX.some(b => x > b.x - 8 && x < b.x + b.w + 8)) { const X = x - cx; if (X < -40 || X > W + 40) continue; rect(X, GY - 78, 3, 78, '#2a2036'); rect(X + 1, GY - 78, 1, 78, '#5b4770'); rect(X, GY - 80, 16, 3, '#2a2036'); rect(X + 9, GY - 77, 8, 3, '#ffe9a8'); g.globalAlpha = .1; g.fillStyle = '#ffe9a8'; g.beginPath(); g.moveTo(X + 9, GY - 74); g.lineTo(X + 17, GY - 74); g.lineTo(X + 36, GY); g.lineTo(X - 10, GY); g.fill(); g.globalAlpha = 1; }
    for (const p of PLAT) { const x = p.x - cx; if (x > W || x + p.w < 0) continue; rect(x + 5, 0, 1, p.y, '#2a2036'); rect(x + p.w - 6, 0, 1, p.y, '#2a2036'); rect(x - 1, p.y - 1, p.w + 2, 9, '#1c1626'); rect(x, p.y, p.w, 7, '#d99a34'); rect(x, p.y, p.w, 2, '#ffd98a'); for (let i = 3; i < p.w - 4; i += 9) rect(x + i, p.y + 3, 4, 3, '#7a4a24'); }
    for (const b of BOX) if (b.x - cx < W && b.x + b.w > cx) g.drawImage(Art.container(b.w, b.h, b.c), b.x - cx - 2, b.y - 2);
    for (const i of S.items) spr(Art.item(i.t), i.x - cx, i.y - 2 + sin(S.t / 14 + i.x) * 2, 16, 28);
    for (const f of S.foes) {
      const o = Art.FOE_O[f.t], an = f.dead || f.st === 'hurt' ? (f.t === 'hagel' ? 'walk' : 'hurt') : f.st === 'wind' ? 'wind' : f.st === 'hit' ? (f.t === 'tropf' ? (f.on ? 'walk' : 'air') : 'hit') : 'walk'; let c = Art.foe(f.t, an, floor(f.a / (f.t === 'wind' ? 3 : 6)) % 8); if (f.fl > 2 || (f.dead && f.c % 6 < 3)) c = Art.white(c);
      rect(f.x - cx - f.w / 2, GY, f.w, 1, inSeg(f.x) ? '#3c3148' : 'transparent'); spr(c, f.x - cx, f.y, o[0], o[1], f.d);
    }
    if (P && S.mode !== 'title') drawHero(cx);
    for (const s of S.shots) { if (s.t === 'blitz') zack(s.x - cx, s.y, GY); if (s.t === 'hagel') spr(Art.shot('hagel', floor(s.l / 3) % 8), s.x - cx, s.y, 36, 36); if (s.t === 'welle') for (let i = 0; i < 4; i++) rect(s.x - cx - 8 + i * 4, GY - 4 - (3 - abs(i - 1.5)) * 4, 4, (3 - abs(i - 1.5)) * 4 + 4, i % 2 ? '#eaf6ff' : '#9fc6e8'); }
    if (dark) { g.globalAlpha = dark * .62; rect(0, 0, W, H, '#0c0a20'); g.globalAlpha = 1; if (S.t > 170) { const b = Art.boe('idle', floor(S.t / 8) % 8); spr(b, 280, 178 - clamp((S.t - 170) * 1.2, 0, 60) + 40, Art.boe.ox, Art.boe.oy, -1, min(1, (S.t - 170) / 50)); drawHero(cx); } if (S.t > 170 && S.t % 47 < 5) zack(60 + (S.t * 37) % 270, 0, 150); }
  }
  function drawHero(cx) {
    const loco = P.st === 'ko' ? 'ko' : P.st === 'hurt' ? 'hurt' : !P.on ? (P.vy < 0 ? 'jump' : 'fall') : P.duck ? 'duck' : abs(P.vx) > .4 && P.st !== 'hit' ? 'run' : S.mode === 'call' && S.t < 80 ? 'win' : 'idle'; let an = loco, f = loco === 'run' ? floor(S.t / 4) % 8 : floor(S.t / 10) % 4, sl;
    if (P.st === 'hit') { const [a, b, c] = HEROES[P.k].t, x = P.step === 2 ? 3 : 0, i = P.t < a + x ? 0 : P.t < a + x + b * .6 ? 1 : P.t < a + x + b + c * .4 ? 2 : 3; an = loco + '+' + 'abc'[P.step] + i; f = 0; if (i === 1 || i === 2) sl = ['abc'[P.step], i - 1]; }
    if (P.st === 'spec') { an = loco + '+c' + (P.t < 14 ? 0 : P.t < 28 ? 2 : 3); f = 0; }
    if (P.inv > 0 && P.st !== 'hurt' && P.st !== 'spec' && S.t % 6 < 2) return;
    if (inSeg(P.x) && P.y <= GY) rect(P.x - cx - 9, GY, 18, 1, '#3c3148'); let c = Art.hero(P.k, an, f); if (P.st === 'spec' && P.t < 14 && P.t % 4 < 2) c = Art.white(c, '#fff3b0'); spr(c, P.x - cx, P.y, Art.hero.ox, Art.hero.oy, P.d);
    if (sl) spr(Art.slash(P.k, ...sl), P.x - cx, P.y, Art.hero.ox, Art.hero.oy, P.d, sl[1] ? .6 : .95);
  }
  function drawDuel() {
    const cx = Math.round(S.cam), won = D.b.gone; g.drawImage(Art.sky(won ? DUSK : STORM, 176), 0, 0); if (!won && S.t % 170 < 4) zack(80 + (S.t * 7) % 240, 0, 90);
    loop(Art.city('d1', won ? '#7a3f74' : '#26224a', [won ? '#ffc56b' : '#8d84c0', '#4a4480'], 21, 60), cx * .2, 18); loop(Art.city('d2', won ? '#4a2f5e' : '#1a1734', ['#ffc56b', '#3a3466'], 33, 34), cx * .45, 34);
    rect(0, 176, W, 40, '#3a3148'); for (let x = -(cx % 32) - 32; x < W; x += 32) { rect(x, 183, 14, 2, '#8a7a5a'); rect(x + 6, 208, 20, 2, '#8a7a5a'); } rect(0, 176, W, 1, '#6d5c80');
    // Kleine Häuser und Bäume zeigen, wie groß die Riesen sind
    for (let i = 0; i < 12; i++) { const x = i * 52 + 8 - cx; if (x < -30 || x > W) continue; const c = ['#8a4a4a', '#4a6a7a', '#7a6a3a'][i % 3]; rect(x, 168, 18, 11, c); rect(x - 1, 166, 20, 3, '#2a2036'); rect(x + 3, 171, 3, 3, '#ffd98a'); rect(x + 11, 171, 3, 3, '#ffd98a'); rect(x + 27, 172, 2, 7, '#3a2a30'); rect(x + 24, 165, 8, 8, '#3f6a48'); }
    for (const m of D.marks) { if (m.t) zack(m.x - cx, 0, DG, 3); else { const w = 30 - (D.b.t % 12); if (S.t % 8 < 5) { rect(m.x - cx - w, DG - 2, w * 2, 3, '#ffd23f'); rect(m.x - cx - 1, DG - 26, 3, 14, '#ff6b4a'); rect(m.x - cx - 1, DG - 10, 3, 3, '#ff6b4a'); } } }
    const { r, b } = D, shd = (x, y) => { g.globalAlpha = .35; rect(x - cx - 34, DG - 1, 68, 5, '#0c0a18'); rect(x - cx - 26, DG + 4, 52, 2, '#0c0a18'); g.globalAlpha = 1; };
    if (S.mode === 'form') {
      const t = S.t, show = (t > 108 ? 1 : 0) | (t > 148 ? 2 : 0) | (t > 188 ? 4 : 0); shd(120); if (show) { let c = Art.robot(...S.parts, t > 215 ? 'win' : 'idle', 0, show); if ([108, 148, 188].some(k => t > k && t < k + 6)) c = Art.white(c); spr(c, 120 - cx, DG, Art.robot.ox, Art.robot.oy); }
      [0, 1, 2].forEach(i => { const go = 90 + i * 40, u = clamp((t - go) / 18, 0, 1), px = [290, 204, 34][i], sx = min(px, -70 + t * 5.6 - i * 60); if (u >= 1) return; const c = Art.truck(S.parts[i], i), y1 = DG - [30, 80, 120][i]; spr(u > 0 && t % 4 < 2 ? Art.white(c, '#fff3b0') : c, sx + (120 - sx) * u, DG + (y1 - DG) * u - sin(u * PI) * 40 + (u ? 0 : t % 8 < 4 ? 0 : 1) - 2, 40, 52); }); fxDraw(cx); return;
    }
    shd(r.x); if (!b.gone) shd(b.x);
    if (!b.gone) { const an = { ready: 'charge', charge: 'charge' }[b.st] || b.st; let c = Art.boe(an, floor(b.a / 7) % 8, b.rage ? 1 : 0); if (b.fl > 3 || (b.st === 'ko' && b.t % 8 < 3)) c = Art.white(c); if ((b.st === 'wind' || b.st === 'ready') && b.t % 8 < 4) c = Art.white(c, '#ffd98a'); spr(c, b.x - cx, b.y + (b.st === 'ko' ? min(10, b.t / 8) : 0), Art.boe.ox, Art.boe.oy, b.d); }
    const w = ARM[r.A], an = r.st === 'hit' ? (r.t < w.w ? 'wind' : r.t < w.w + w.a + 5 ? 'hit' : 'idle') : { rec: 'idle', ko: 'hurt' }[r.st] || r.st, moving = ['walk', 'dash', 'cast'].includes(an); let c = Art.robot(r.L, r.T, r.A, an, floor(r.a / (moving ? (r.L === 'muehle' ? 4.5 : 6) : 9)) % 8); if (r.st === 'hurt' && r.t < 5) c = Art.white(c); if (!(r.inv > 0 && r.st !== 'cast' && r.st !== 'hurt' && S.t % 6 < 2)) spr(c, r.x - cx, r.y, Art.robot.ox, Art.robot.oy, r.d);
    for (const s of D.sh) spr(Art.shot(s.t, floor(s.l / 2) % 8), s.x - cx, s.y, 36, 36); fxDraw(cx);
  }
  function fxDraw(cx) {
    for (const f of S.fx) { const x = f.x - cx;
      if (f.k === 'dot') rect(x, f.y, f.s, f.s, f.col);
      if (f.k === 'star') { const u = 1 - f.l / f.m, R = (f.big ? 26 : 15) * (.4 + u); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + .3; for (let q = R * u; q < R; q += 2) rect(x + Math.cos(a) * q, f.y + sin(a) * q, i % 2 ? 1 : 2, i % 2 ? 1 : 2, q > R * .7 ? '#ff9d4a' : '#fff3b0'); } }
      if (f.k === 'wave') { const u = 1 - f.l / f.m; for (const s of [-1, 1]) for (let i = 0; i < 6; i++) rect(x + s * (u * 95 - i * 5) - 2, f.y - (30 - i * 4) * (1 - u * .6), 4, (30 - i * 4) * (1 - u * .6), i < 2 ? '#ffffff' : f.col); }
      if (f.k === 'puff') { const u = 1 - f.l / f.m; for (let i = 0; i < 7; i++) { const a = i * PI * 2 / 7, s = 8 * (1 - u) + 1; rect(x + Math.cos(a) * u * 24 - s / 2, f.y + sin(a) * u * 24 - s / 2, s, s, '#ffffff'); } }
    }
  }
  const bar = (x, y, w, h, v, c, back = '#3a2c49') => { rect(x - 1, y - 1, w + 2, h + 2, '#17121f'); rect(x, y, w, h, back); rect(x, y, w * clamp(v, 0, 1), h, c); g.globalAlpha = .4; rect(x, y, w * clamp(v, 0, 1), 1, '#ffffff'); g.globalAlpha = 1; };
  const energy = (x, y, w, v) => { bar(x, y, w, 4, v / 100, v >= 50 ? (S.t % 20 < 10 ? '#8ff0ea' : '#54d6d0') : '#3a8f98'); rect(x + w / 2, y, 1, 4, '#17121f'); };
  function hud() {
    if (S.menu && !S.paused) return;
    if (S.mode === 'level') {
      ORDER.forEach((k, i) => { const on = P.k === k, X = [6, 98, 124][(i - ORDER.indexOf(P.k) + 3) % 3], hp = P.team[k] / HEROES[k].hp; rect(X - 1, 5, 24, 24, on ? '#ffc933' : '#17121f'); rect(X, 6, 22, 22, hp > 0 ? '#4a3a60' : '#2a2036'); g.globalAlpha = hp > 0 ? 1 : .25; g.drawImage(Art.portrait(k), X, 6); g.globalAlpha = 1; if (on) { bar(X + 26, 8, 60, 7, hp, hp > .35 ? '#7ed957' : '#ff6b4a'); energy(X + 26, 20, 60, P.en); } else bar(X, 29, 22, 3, hp, '#7ed957'); });
      const b = S.foes.find(f => f.t === 'hagel'); $('foeName').textContent = b ? 'Hagelhauer' : ''; if (b) bar(W - 130, 18, 122, 7, b.hp / b.max, '#ff6b4a'); if (!S.lock && S.t % 60 < 30 && !S.foes.length && P.x < LOCK[2].x && S.t > 200) { for (let i = 0; i < 7; i++) rect(W - 22 + i, 92 - (6 - i), 1, (6 - i) * 2 + 1, '#ffc933'); }
    } else if (S.mode === 'duel') { const { r, b } = D; bar(8, 18, 150, 8, r.hp / r.max, r.hp > r.max * .3 ? '#7ed957' : '#ff6b4a'); energy(8, 30, 100, r.en); bar(W - 158, 18, 150, 8, b.hp / b.max, '#ff6b4a'); $('foeName').textContent = b.gone ? '' : 'Böe'; }
    else $('foeName').textContent = '';
  }
  function draw() {
    g.setTransform(1, 0, 0, 1, 0, 0); const d = ['duel', 'form'].includes(S.mode) || (S.mode === 'over' && D && D.time > 0 && (D.r.hp <= 0 || D.b.hp <= 0)); if (S.shake > .5) g.translate(Math.round((random() - .5) * S.shake), Math.round((random() - .5) * S.shake));
    if (d) drawDuel(); else { drawLevel(); fxDraw(Math.round(S.cam)); } g.setTransform(1, 0, 0, 1, 0, 0); if (S.flash > 0) { g.globalAlpha = min(.7, S.flash * .14); rect(0, 0, W, H, '#ffffff'); g.globalAlpha = 1; } hud();
  }

  /* ---------- Takt: 60 Schritte pro Sekunde ---------- */
  function tick() {
    if (S.paused) return; S.t++; if (S.mode === 'title') { S.cam = calm ? 0 : (S.t * .35) % (LEVEL_W - W); return; } if (S.menu) return;
    if (S.shake > 0) S.shake *= .86; if (S.flash > 0) S.flash--; if (S.msgT > 0 && --S.msgT === 0) $('msg').textContent = ''; if (S.tipT > 0 && --S.tipT === 0) $('tip').textContent = '';
    if (S.stop > 0) { S.stop--; return; } // Trefferstopp; Tasten bleiben gemerkt
    ({ level, call, form, duel })[S.mode]?.(); for (const k in hitNow) delete hitNow[k];
    for (const f of S.fx) { f.l--; if (f.k === 'dot') { f.x += f.vx; f.y += f.vy; f.vy += .13; } } S.fx = S.fx.filter(f => f.l > 0);
  }
  let last = 0, acc = 0, run = true;
  function frame(t) { requestAnimationFrame(frame); if (!run) return; acc += min(100, t - last); last = t; let n = 0; while (acc >= 1000 / 60 && n++ < 6) { tick(); acc -= 1000 / 60; } draw(); }
  // Häufige Bilder in Pausen vorzeichnen, damit im Spiel nichts ruckelt
  const jobs = []; for (const k of ORDER) { for (let i = 0; i < 8; i++) jobs.push(() => Art.hero(k, 'run', i)); for (const s of 'abc') for (let i = 0; i < 4; i++) jobs.push(() => Art.hero(k, 'idle+' + s + i)); }
  for (const a of ['idle', 'walk']) for (let i = 0; i < 8; i++) for (const q of [0, 1]) jobs.push(() => Art.boe(a, i, q));
  (function warm() { const e = performance.now() + 6; while (jobs.length && performance.now() < e) jobs.shift()(); if (jobs.length) setTimeout(warm, 30); })();
  title(); requestAnimationFrame(frame);
  window.WR = { S, get P() { return P; }, get D() { return D; }, press, release, tick, draw, dock, startLevel, stop: () => { run = false; } }; // für Tests
})();
