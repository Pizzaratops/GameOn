/* Werkriesen – Grafik. Alle Figuren werden hier beim Start aus Formen gezeichnet, es gibt keine Bilddateien. */
const Art = (() => {
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const pack = c => ((255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0]) >>> 0;
  const SHADE = [26, 16, 58], LIGHT = [255, 244, 205], INK = pack([22, 16, 34]);
  const ramps = {};
  // Fünf Farbstufen je Grundton: 0 Kontur, 1 Schatten, 2 Grundton, 3 Licht, 4 Glanz
  const ramp = h => ramps[h] || (ramps[h] = [mix(hex(h), SHADE, .72), mix(hex(h), SHADE, .38), hex(h), mix(hex(h), LIGHT, .32), mix(hex(h), LIGHT, .7)].map(pack));

  class Ras { // kleiner Pixel-Zeichner mit Drehung und Schattierung
    constructor(w, h, ox, oy) {
      this.w = w; this.h = h; this.buf = new Uint32Array(w * h); this.mask = new Int32Array(w * h); this.id = 0;
      this.m = [1, 0, 0, 1, ox, oy]; this.st = [];
    }
    save() { this.st.push(this.m.slice()); return this; }
    restore() { this.m = this.st.pop(); return this; }
    tr(x, y) { const m = this.m; m[4] += m[0] * x + m[2] * y; m[5] += m[1] * x + m[3] * y; return this; }
    rot(t) { const [a, b, c, d, e, f] = this.m, s = Math.sin(t), k = Math.cos(t); this.m = [a * k + c * s, b * k + d * s, c * k - a * s, d * k - b * s, e, f]; return this; }
    shape(x0, y0, x1, y1, fn, col, ol = true) {
      const [a, b, c, d, e, f] = this.m, det = a * d - b * c, R = ramp(col), { w, h, buf, mask } = this, id = ++this.id;
      const xs = [], ys = [];
      for (const [x, y] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { xs.push(a * x + c * y + e); ys.push(b * x + d * y + f); }
      const X0 = Math.max(1, Math.floor(Math.min(...xs)) - 1), X1 = Math.min(w - 2, Math.ceil(Math.max(...xs)) + 1);
      const Y0 = Math.max(1, Math.floor(Math.min(...ys)) - 1), Y1 = Math.min(h - 2, Math.ceil(Math.max(...ys)) + 1);
      for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) {
        const u = X + .5 - e, v = Y + .5 - f, t = fn((d * u - c * v) / det, (a * v - b * u) / det);
        if (t >= 0) { mask[Y * w + X] = id; buf[Y * w + X] = R[t]; }
      }
      if (ol) for (let Y = Y0; Y <= Y1; Y++) for (let X = X0; X <= X1; X++) {
        const i = Y * w + X;
        if (mask[i] !== id && (mask[i - 1] === id || mask[i + 1] === id || mask[i - w] === id || mask[i + w] === id)) buf[i] = R[0];
      }
      return this;
    }
    lit(nx, ny, big) { const m = this.m, l = -((m[0] * nx + m[2] * ny) * .5 + (m[1] * nx + m[3] * ny) * .8); return l > .78 && big ? 4 : l > .4 ? 3 : l > -.35 ? 2 : 1; }
    box(x, y, w, h, col, ol) {
      const T = Math.max(1, h * .15), B = Math.max(1, h * .2), S = Math.max(1, w * .13);
      return this.shape(x, y, x + w, y + h, (a, b) => a < x || b < y || a >= x + w || b >= y + h ? -1 : b - y < T ? 3 : (y + h - b <= B || x + w - a <= S) ? 1 : 2, col, ol);
    }
    ell(cx, cy, rx, ry, col, ol) {
      return this.shape(cx - rx, cy - ry, cx + rx, cy + ry, (a, b) => { const nx = (a - cx) / rx, ny = (b - cy) / ry; return nx * nx + ny * ny > 1 ? -1 : this.lit(nx, ny, rx > 5); }, col, ol);
    }
    cap(x1, y1, x2, y2, r1, r2, col, ol) {
      const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1, r = Math.max(r1, r2);
      return this.shape(Math.min(x1, x2) - r, Math.min(y1, y2) - r, Math.max(x1, x2) + r, Math.max(y1, y2) + r, (a, b) => {
        const t = Math.max(0, Math.min(1, ((a - x1) * dx + (b - y1) * dy) / L)), R = r1 + (r2 - r1) * t, nx = (a - x1 - dx * t) / R, ny = (b - y1 - dy * t) / R;
        return nx * nx + ny * ny > 1 ? -1 : this.lit(nx, ny, R > 5);
      }, col, ol);
    }
    poly(p, col, tone, ol) {
      const xs = p.map(q => q[0]), ys = p.map(q => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), x1 = Math.max(...xs), x0 = Math.min(...xs);
      return this.shape(x0, y0, x1, y1, (a, b) => {
        let c = false;
        for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > b) !== (p[j][1] > b) && a < (p[j][0] - p[i][0]) * (b - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c;
        if (!c) return -1;
        if (tone !== undefined) return tone;
        const t = (b - y0) / (y1 - y0); return t < .18 ? 3 : t > .78 || (x1 - a) < (x1 - x0) * .12 ? 1 : 2;
      }, col, ol);
    }
    px(x, y, w, h, col, tone = 2) { return this.shape(x, y, x + w, y + h, (a, b) => a < x || b < y || a >= x + w || b >= y + h ? -1 : tone, col, false); }
    ring(cx, cy, r0, r1, a0, a1, col) { // Schweif: außen dick, läuft spitz aus
      return this.shape(cx - r1, cy - r1, cx + r1, cy + r1, (x, y) => {
        const d = Math.hypot(x - cx, y - cy), a = Math.atan2(x - cx, y - cy); let t = (a - a0) / (a1 - a0);
        if (t < 0 || t > 1) return -1; const inner = r1 - (r1 - r0) * t;
        return d > r1 || d < inner ? -1 : d > r1 - 2 ? 4 : t > .6 ? 3 : 2;
      }, col, false);
    }
    done(outline = true) {
      const { w, h, buf } = this, c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d'), im = g.createImageData(w, h), out = new Uint32Array(im.data.buffer);
      for (let i = 0; i < buf.length; i++) out[i] = buf[i] || (outline && ((i % w && buf[i - 1]) || ((i + 1) % w && buf[i + 1]) || buf[i - w] || buf[i + w]) ? INK : 0);
      g.putImageData(im, 0, 0); return c;
    }
  }
  const cache = new Map();
  const memo = (key, make) => { let c = cache.get(key); if (!c) cache.set(key, c = make()); return c; };
  const { sin, cos, PI } = Math;

  /* ---------- Helden ---------- */
  const HERO = {
    ida: { skin: '#e8a878', hair: '#4a2c2a', top: '#f07c2a', sleeve: '#2a6f80', leg: '#2a6f80', boot: '#6b4630', glove: '#f2d9a0', hat: '#ffc933', fx: '#54d6d0' },
    runa: { skin: '#f3c9a5', hair: '#e8dcc0', top: '#d9e2f0', sleeve: '#d9e2f0', leg: '#7a4682', boot: '#3b3f5c', glove: '#ff8c64', hat: '#ff8c64', fx: '#a8e6ff' },
    till: { skin: '#a86b48', hair: '#2b1d1a', top: '#5c9440', sleeve: '#b85a34', leg: '#5c9440', boot: '#4a3424', glove: '#a86b48', hat: '#ecc96a', fx: '#ffd95a' }
  };
  // Winkel: 0 zeigt nach unten, positiv nach vorn
  function heroPose(anim, f) {
    const p = { t: .1, lf: [.38, .3], lb: [-.32, .22], af: [.45, 1.35], ab: [-.15, 1.25], w: 2.5, ext: 0, dy: 0 }, ph = f / 8 * PI * 2;
    const loco = anim.split('+')[0], act = anim.split('+')[1];
    if (loco === 'idle') { const b = [0, .03, .06, .03][f % 4]; p.t += b; p.af[0] += b * 2; p.lf[1] += b * 3; p.lb[1] += b * 3; }
    if (loco === 'run') {
      const q = o => [.95 * sin(ph + o), .25 + 1.15 * Math.max(0, cos(ph + o))];
      p.lf = q(0); p.lb = q(PI); p.t = .28; p.af = [-.9 * sin(ph), 1.2]; p.ab = [.9 * sin(ph), 1.2]; p.dy = -Math.abs(sin(ph)) * 2;
    }
    if (loco === 'jump') { p.lf = [1.15, 1.5]; p.lb = [-.1, 1]; p.t = .2; p.af = [1.5, .8]; p.ab = [-.9, .6]; p.air = 1; }
    if (loco === 'fall') { p.lf = [.65, .6]; p.lb = [-.5, .4]; p.t = .05; p.af = [2, .4]; p.ab = [-1.6, .3]; p.air = 1; }
    if (loco === 'duck') { p.lf = [1.45, 2.2]; p.lb = [.35, 1.95]; p.t = .35; }
    if (loco === 'hurt') { p.t = -.4; p.lf = [.7, .4]; p.lb = [-.1, .5]; p.af = [1.4, .3]; p.ab = [.9, .4]; p.w = 1.2; p.hurt = 1; }
    if (loco === 'ko') { p.lie = 1; p.t = 0; p.lf = [.2, .3]; p.lb = [-.1, .1]; p.af = [2.6, .2]; p.ab = [.3, .2]; p.w = 2.6; p.hurt = 1; }
    if (loco === 'win') { p.t = -.05; p.af = [2.9, .1]; p.ab = [-.5, 1.6]; p.w = PI; p.dy = [0, -1, -2, -1][f % 4]; }
    if (act) {
      const s = act[0], i = +act[1]; // a, b, c: Schlagfolge; i: Phase
      const S = {
        a: [[-.9, 1, 3.9, .1, -.1], [1.55, .1, 1.62, 1, .3], [1.3, .1, 1.3, 1, .32], [.8, .8, 1.6, .3, .15]],
        b: [[-.4, .6, .2, .1, .3], [1.75, .1, 1.75, 1, .15], [2.2, .1, 2.3, 1, 0], [1.2, .8, 2.4, .3, .05]],
        c: [[2.9, .6, 4.1, .1, -.25], [1.4, .05, 1.45, 1.35, .5], [.95, .05, .95, 1.35, .55], [.7, .6, 1.3, .4, .25]]
      }[s][i];
      p.af = [S[0], S[1]]; p.w = S[2]; p.ext = S[3]; p.t = S[4]; p.ab = [-.8, .9];
      if (!p.air && loco !== 'duck' && loco !== 'run' && i > 0) { p.lf = [.8, .7]; p.lb = [-.65, .1]; }
    }
    return p;
  }
  function weapon(r, k, p, h) {
    r.save().tr(h[0], h[1]).rot(-p.w);
    if (k === 'ida') { // Kette mit Lasthaken
      const L = 8 + p.ext * 30; r.cap(0, -4, 0, 4, 1.6, 1.6, '#6b4630');
      for (let y = 5; y < L; y += 3) r.px(-1, y, 2, 2, y % 2 ? '#aeb6c6' : '#7d8599');
      r.box(-3, L, 6, 4, '#ffc933');
      r.shape(-7, L + 3, 7, L + 16, (x, y) => { const d = Math.hypot(x, y - L - 9); return d < 6 && d > 3 && !(x < -1 && y < L + 9) ? (d > 5 ? 3 : 2) : -1; }, '#c9d2e0');
    } else if (k === 'runa') { // Schneeschaufel
      r.cap(0, -10, 0, 18, 1.2, 1.2, '#8a5a3c'); r.box(-4, -13, 8, 3, '#3b3f5c');
      r.poly([[-7, 17], [7, 17], [8, 29], [4, 32], [-4, 32], [-8, 29]], '#ff8c64'); r.px(-1, 20, 2, 8, '#ff8c64', 1); r.px(-7, 30, 14, 1, '#ffffff');
    } else { // Dreschflegel
      r.cap(0, -8, 0, 17, 1.3, 1.3, '#8a5a3c'); r.tr(0, 19).rot(p.ext > .5 ? -.15 : p.w > 2 ? 1.5 : -1); r.px(-1, -2, 2, 4, '#aeb6c6'); r.cap(0, 4, 0, 15, 2.6, 3, '#c98d4a'); r.px(-3, 8, 6, 1, '#6b4630');
    }
    r.restore();
  }
  const hero = (k, anim, f = 0) => memo(`h|${k}|${anim}|${f}`, () => {
    const c = HERO[k], p = heroPose(anim, f), r = new Ras(144, 112, 64, 98);
    const leg = a => { const kx = sin(a[0]) * 10, ky = cos(a[0]) * 10, b = a[0] - a[1]; return [kx, ky, kx + sin(b) * 10, ky + cos(b) * 10]; };
    const F = leg(p.lf), B = leg(p.lb), hy = -(Math.max(F[3], B[3]) + 3) + p.dy, hx = 0;
    if (p.lie) r.tr(-4, -5).rot(-PI / 2).tr(0, 22);
    const sx = hx + sin(p.t) * 13, sy = hy - cos(p.t) * 13;
    const arm = a => { const ex = sx + sin(a[0]) * 7.5, ey = sy + 2 + cos(a[0]) * 7.5, b = a[0] + a[1]; return [ex, ey, ex + sin(b) * 8, ey + cos(b) * 8]; };
    const drawLeg = (L, back) => {
      r.cap(hx, hy, hx + L[0], hy + L[1], 3.6, 3, c.leg); r.cap(hx + L[0], hy + L[1], hx + L[2], hy + L[3], 3, 2.4, back ? c.leg : c.leg);
      r.cap(hx + L[0] + (L[2] - L[0]) * .55, hy + L[1] + (L[3] - L[1]) * .55, hx + L[2], hy + L[3], 3, 3, c.boot); r.cap(hx + L[2], hy + L[3] + 1, hx + L[2] + 4, hy + L[3] + 1, 2.2, 1.9, c.boot);
      if (k === 'ida') r.px(hx + L[0] - 2, hy + L[1] + 1, 5, 1, '#ffe88a');
    };
    const drawArm = A => { r.cap(sx, sy + 2, A[0], A[1], 2.8, 2.5, c.sleeve); r.cap(A[0], A[1], A[2], A[3], 2.4, 2, k === 'till' ? c.skin : c.sleeve); r.ell(A[2], A[3], 2.4, 2.4, c.glove); };
    const AF = arm(p.af), AB = arm(p.ab);
    drawArm(AB); drawLeg(B, true); drawLeg(F);
    // Oberkörper
    r.save().tr(hx, hy).rot(p.t);
    if (k === 'runa') { r.cap(0, -1, 0, -11, 5.4, 6, c.top); r.px(-5, -4, 10, 1, c.top, 1); r.px(-6, -8, 12, 1, c.top, 1); }
    else if (k === 'ida') { r.cap(0, 0, 0, -11, 4.4, 5.2, c.top); r.px(-4, -5, 9, 2, '#fff2a8'); r.px(-1, -13, 2, 12, '#fff2a8'); r.px(-4, 0, 9, 2, '#6b4630'); }
    else { r.cap(0, 0, 0, -11, 4.8, 5.6, c.sleeve); r.box(-3, -8, 8, 9, c.top, false); r.px(-3, -13, 2, 6, c.top, 3); r.px(3, -13, 2, 6, c.top, 3); r.px(-2, -7, 1, 1, '#ffd95a'); r.px(3, -7, 1, 1, '#ffd95a'); }
    r.restore();
    // Kopf
    r.save().tr(sx + sin(p.t) * 3, sy - 7).rot(p.t * .4);
    if (k === 'ida') { r.cap(-4, 0, -9 - p.dy, 6, 2.4, 1.4, c.hair); r.ell(0, 0, 5.2, 5.6, c.skin); r.ell(-3, 0, 2.6, 4, c.hair, false); }
    if (k === 'runa') { r.ell(0, 0, 5.2, 5.6, c.skin); r.ell(-3, 1, 2.8, 4.6, c.hair, false); }
    if (k === 'till') { r.ell(0, 0, 5.4, 5.8, c.skin); r.ell(-3, 0, 2.6, 4, c.hair, false); r.px(1, 3, 4, 2, c.hair); }
    if (p.hurt) r.px(1, -1, 3, 1, '#2b1d1a'); else { r.px(2, -2, 1, 3, '#1c1626'); r.px(1, -2, 1, 1, '#ffffff'); }
    r.px(5, 0, 1, 2, c.skin, 1);
    if (k === 'ida') { r.poly([[-6, -2], [-6, -5], [-3, -8.5], [3, -8.5], [6, -5], [6, -2]], c.hat); r.px(4, -3, 5, 2, c.hat, 1); r.px(-1, -8, 2, 5, c.hat, 4); }
    if (k === 'runa') { r.cap(-3, -6, 3, -6, 3.6, 3.6, c.hat); r.px(-6, -5, 12, 2, '#ffffff', 3); r.ell(-1, -11, 2.4, 2.4, '#ffffff'); r.cap(-4, 7, 4, 7, 2, 2, c.hat); r.cap(-5, 6, -11, 8 + p.dy, 1.8, 1.4, c.hat); }
    if (k === 'till') { r.cap(-9, -3, 9, -3, 1.5, 1.5, c.hat); r.ell(0, -6, 5, 3.6, c.hat); r.px(-5, -5, 10, 1, '#b85a34'); }
    r.restore();
    weapon(r, k, p, [AF[2], AF[3]]); drawArm(AF);
    return r.done();
  });
  hero.ox = 64; hero.oy = 98;
  const slash = (k, s, i) => memo(`s|${k}|${s}|${i}`, () => {
    const r = new Ras(144, 112, 64, 98), R = { ida: 46, runa: 37, till: 38 }[k] + (s === 'c' ? 6 : 0), col = HERO[k].fx, th = i ? 4 : 10;
    if (s === 'b') r.ring(4, -28, R - th, R, .5, i ? 2.7 : 1.9, col); else r.ring(4, -30, R - th, R, 2.9, i ? .8 : 1.4, col);
    return r.done(false);
  });

  /* ---------- Wetterwesen ---------- */
  const eyes = (r, x, y, s = 2) => { for (const d of [0, s * 2.4]) { r.ell(x + d, y, s, s * 1.15, '#ffffff', false); r.px(x + d, y - .5, Math.max(1, s * .7), Math.max(1.5, s * .9), '#1c1626'); } r.px(x - s, y - s - 1, s * 1.6, 1, '#1c1626'); r.px(x + s * 2, y - s - 1, s * 1.6, 1, '#1c1626'); };
  const foe = (t, anim, f = 0) => memo(`f|${t}|${anim}|${f}`, () => {
    const ph = f / 8 * PI * 2, hurt = anim === 'hurt', wind = anim === 'wind', hit = anim === 'hit';
    if (t === 'tropf') { // Tropfling
      const r = new Ras(64, 64, 32, 56), sq = anim === 'air' ? -2 : wind ? 4 : Math.round(sin(ph)), c = '#3f8fe0';
      if (anim !== 'air') { r.cap(-4, -6, -5 + sin(ph) * 3, -2, 1.8, 2.2, '#25508f'); r.cap(4, -6, 5 - sin(ph) * 3, -2, 1.8, 2.2, '#25508f'); }
      r.poly([[-7, -18 + sq], [-2, -32 + sq], [1, -35 + sq], [3, -30 + sq], [8, -18 + sq]], c); r.ell(0, -14 + sq / 2, 10 + sq / 2, 10 - sq / 2, c); r.poly([[-5, -19 + sq], [0, -30 + sq], [6, -19 + sq]], c, 2, false);
      r.ell(-5, -17 + sq, 1.6, 2.6, '#d8f2ff', false); eyes(r, 1, -15 + sq); if (hurt) r.px(1, -9, 5, 2, '#1c1626'); else r.px(1, -9 + sq, 6, 1, '#1c1626'); return r.done();
    }
    if (t === 'wind') { // Windling, ein kleiner Wirbel
      const r = new Ras(64, 64, 32, 58), c = hit ? '#ff9f7a' : '#8fd8c0';
      for (let i = 0; i < 7; i++) { const w = 3 + i * 2.1; r.ell(sin(ph + i * .9) * (hit ? 4 : 2.4), -3 - i * 5.4, w, 3.6, i % 2 ? c : '#d9f5e8'); r.px(sin(ph * 2 + i) * w * .5 - 2, -3 - i * 5.4, 5, 1, c, 1); }
      eyes(r, sin(ph + 4) * 2 - 1, -27, 2.4); r.cap(-12, -36, -17, -40 + sin(ph) * 2, 1.6, .8, c); r.cap(12, -36, 17, -40 - sin(ph) * 2, 1.6, .8, c); return r.done();
    }
    if (t === 'funk') { // Funkel, ein Gewitterwölkchen
      const r = new Ras(64, 64, 32, 44), c = wind ? '#c8a63c' : '#6b5fa8';
      r.poly([[-3, -4], [3, -4], [1, 2], [4, 2], [-2, 11], [-1, 4], [-4, 4]], '#ffd23f'); r.ell(-9, -10, 7, 6, c); r.ell(9, -10, 7, 6, c); r.ell(0, -15 + sin(ph), 9, 8, c); r.ell(0, -9, 10, 6, c, false);
      eyes(r, -1, -12 + sin(ph), 2); r.px(0, -7, 5, 2, '#1c1626'); return r.done();
    }
    // Hagelhauer, der Brocken am Kai
    const r = new Ras(128, 112, 58, 102), c = '#9fc6e8', d = '#5f7fb8', st = anim === 'walk' ? sin(ph) * 5 : 0, up = wind ? 2.7 : hit ? .9 : .35 + sin(ph) * .1;
    const fist = (x, y, a, l) => { const hx = x + sin(a) * l, hy = y + cos(a) * l; r.cap(x, y, hx, hy, 5, 6, d); r.ell(hx, hy, 9.5, 9.5, c); r.poly([[hx - 5, hy - 6], [hx, hy - 9], [hx + 3, hy - 4]], '#eaf6ff', 3, false); };
    fist(14, -48, up * .9 + .2, 21); r.cap(9, -22, 11 - st, -6, 6.5, 6, d); r.box(4 - st, -7, 16, 7, c); r.cap(-9, -22, -10 + st, -6, 6.5, 6, d); r.box(-17 + st, -7, 16, 7, c);
    r.ell(0, -38, 22, 20, c); r.poly([[-20, -44], [-12, -62], [-6, -52], [1, -68], [8, -53], [16, -61], [19, -44]], '#d6ecfa');
    r.poly([[-15, -34], [-6, -40], [-9, -26]], '#eaf6ff', 3, false); r.poly([[3, -28], [13, -31], [8, -22]], d, 2, false); eyes(r, 4, -42, 3.4); r.poly([[2, -34], [16, -35], [13, -29], [5, -29]], '#27304f', 2); r.px(5, -34, 2, 2, '#ffffff'); r.px(11, -34, 2, 2, '#ffffff');
    fist(-14, -48, up, 22); return r.done();
  });
  const FOE_O = { tropf: [32, 56], wind: [32, 58], funk: [32, 44], hagel: [58, 102] };

  // Böe, die große Sturmwolke (Duellgegnerin)
  const boe = (anim, f = 0, rage = 0) => memo(`b|${anim}|${f}|${rage}`, () => {
    const r = new Ras(224, 184, 112, 170), ph = f / 8 * PI * 2, c = rage ? '#8a4a86' : '#6272b4', d = rage ? '#5a2e68' : '#46508f', l = rage ? '#c884b0' : '#9fb0e6';
    const b = sin(ph) * 2, A = { idle: [.5, .9], walk: [.5 + sin(ph) * .4, .9 - sin(ph) * .4], wind: [-1.2, 1.2], hit: [1.55, .6], cast: [2.8, 2.9], charge: [-.9, -.7], hurt: [2, -.4], ko: [.2, -.2] }[anim], lean = { wind: -.18, hit: .22, charge: .35, hurt: -.28, ko: -.5 }[anim] || 0;
    const st = anim === 'walk' ? sin(ph) * 9 : 0;
    const leg = (x, s) => { r.ell(x, -34, 13, 13, d); r.ell(x + s * .5, -21, 11, 10, c); r.ell(x + s, -10, 9, 8, d); r.ell(x + s + 4, -5, 13, 6, l); };
    const arm = (x, y, a, near) => { const u = [sin(a), cos(a)]; r.ell(x, y, 13, 13, near ? c : d); r.ell(x + u[0] * 14, y + u[1] * 14, 11, 11, near ? d : c); r.ell(x + u[0] * 27, y + u[1] * 27, 11, 11, near ? c : d);
      r.save().tr(x + u[0] * 35, y + u[1] * 35).rot(-a); for (const o of [-7, 0, 7]) r.poly([[o - 3, 0], [o + 3, 0], [o + 1, 7], [o + 4, 7], [o - 1, 17], [o, 9], [o - 3, 9]], '#ffd23f'); r.restore(); };
    r.tr(0, 0); leg(15, -st); r.save().tr(0, -40).rot(lean);
    arm(30, -46 + b, A[1], false); r.restore(); leg(-13, st); r.save().tr(0, -40).rot(lean);
    r.ell(0, -14, 27, 20, d); r.ell(-19, -32 + b, 20, 19, c); r.ell(19, -32 + b, 20, 19, c); r.ell(0, -40 + b, 28, 25, c); r.ell(-17, -58 + b, 17, 15, c); r.ell(16, -60 + b, 18, 16, c); r.ell(0, -70 + b, 20, 17, l); r.ell(0, -44 + b, 26, 22, c, false);
    r.poly([[-14, -80 + b], [-17, -97 + b], [-7, -88 + b], [0, -104 + b], [7, -88 + b], [18, -97 + b], [14, -80 + b]], '#ffd23f');
    r.ell(-14, -10, 9, 5, l, false); r.ell(4, -4, 11, 5, l, false);
    for (const x of [2, 20]) { r.ell(x, -52 + b, 6.5, 7.5, '#ffffff'); r.ell(x + 2, -51 + b, 2.6, 3.6, rage ? '#d8323c' : '#1c1626', false); }
    r.poly([[-6, -63 + b], [8, -58 + b], [8, -55 + b], [-6, -59 + b]], d, 0, false); r.poly([[14, -58 + b], [28, -63 + b], [28, -59 + b], [14, -55 + b]], d, 0, false);
    if (anim === 'hurt' || anim === 'ko') r.ell(10, -34 + b, 6, 5, '#2a1c44'); else { r.poly([[-2, -40 + b], [24, -40 + b], [18, -27 + b], [4, -27 + b]], '#2a1c44', 2); for (let i = 0; i < 4; i++) r.poly([[1 + i * 5.5, -40 + b], [5 + i * 5.5, -40 + b], [3 + i * 5.5, -35 + b]], '#ffffff', 2, false); }
    arm(-28, -46 + b, A[0], true); r.restore(); return r.done();
  });
  boe.ox = 112; boe.oy = 170;

  /* ---------- Werkriesen ---------- */
  const SETS = ['kran', 'frost', 'muehle'];
  const PAL = { kran: ['#e8962c', '#2a7080', '#f6e2aa'], frost: ['#dde5f0', '#7a4682', '#ff8c64'], muehle: ['#689646', '#b05c34', '#f4d678'] };
  const STEEL = '#8a94a8', DARK = '#454860', GLASS = '#8fe6f0';
  const wheel = (r, x, y, R, c, a = 0) => { r.ell(x, y, R, R, DARK); r.ell(x, y, R * .55, R * .55, c); for (let i = 0; i < 3; i++) { const t = a + i * PI * 2 / 3; r.px(x + cos(t) * R * .32 - .5, y + sin(t) * R * .32 - .5, 1.5, 1.5, DARK); } };
  const blades = (r, x, y, n, c, a) => { for (let i = 0; i < 4; i++) { r.save().tr(x, y).rot(a + i * PI / 2); r.cap(0, 0, 0, -n, 1.2, 1.2, '#6b4630'); r.poly([[1, -n * .22], [n * .3, -n * .22], [n * .3, -n], [1, -n]], c); r.px(1, -n * .6, n * .28, 1, c, 1); r.px(1, -n * .8, n * .28, 1, c, 1); r.restore(); } r.ell(x, y, 4, 4, STEEL); };
  function leg(r, k, x, a, kn, near) {
    const [A, B, C] = PAL[k], kx = x + sin(a) * 17, ky = -48 + cos(a) * 17, b = a - kn, fx = kx + sin(b) * 14, fy = ky + cos(b) * 14;
    if (k === 'kran') { r.cap(x, -48, kx, ky, 6, 5, STEEL); r.cap(kx, ky, fx, fy, 5, 5, B); r.box(kx - 6, ky - 5, 13, 9, A); r.poly([[fx - 13, fy + 1], [fx + 19, fy + 1], [fx + 13, fy + 16], [fx - 11, fy + 16]], B); r.px(fx - 10, fy + 5, 25, 2, C); r.box(fx - 9, fy - 5, 13, 7, A); r.px(fx - 6, fy - 3, 7, 3, GLASS); }
    if (k === 'frost') { r.cap(x, -48, kx, ky, 7, 6.5, A); r.cap(kx, ky, fx, fy, 7, 7, B); r.ell(kx + 2, ky, 5.5, 5.5, C); r.cap(fx - 9, fy + 9, fx + 14, fy + 9, 7.5, 7.5, DARK); for (let i = 0; i < 4; i++) r.ell(fx - 9 + i * 7.6, fy + 9, 3, 3, STEEL); r.box(fx - 10, fy - 3, 20, 6, B); }
    if (k === 'muehle') { r.cap(x, -48, kx, ky, 6, 5.5, B); r.cap(kx, ky, fx, fy, 5, 5, A); r.box(kx - 5, ky - 5, 12, 9, A); wheel(r, fx + 2, fy + 3, near ? 13.5 : 12.5, C, a * 4); r.box(fx - 9, fy - 12, 20, 5, A); }
    return fy;
  }
  function torso(r, k, spin) {
    const [A, B, C] = PAL[k];
    if (k === 'kran') { r.box(-21, -44, 42, 44, A); for (const [y, c] of [[-38, B], [-20, C]]) { r.box(-15, y, 31, 14, c); for (let i = 0; i < 6; i++) r.px(-12 + i * 5, y + 2, 1, 10, c, 1); } r.px(-19, -41, 2, 2, C); r.px(17, -41, 2, 2, C); }
    if (k === 'frost') { r.box(-17, -44, 34, 44, B); r.ell(1, -22, 20, 19, A); r.ell(3, -22, 11, 11, B); r.ell(3, -22, 9, 9, GLASS); r.px(-1, -28, 4, 2, '#ffffff'); r.box(-9, -4, 20, 5, C); }
    if (k === 'muehle') { r.poly([[-15, -45], [15, -45], [22, 0], [-22, 0]], B); for (const y of [-36, -26, -16, -6]) r.px(-15 + y * .12, y, 30, 1, B, 1); r.box(-5, -22, 14, 20, A); r.px(-1, -18, 7, 7, C); r.box(-16, -46, 32, 4, C); }
  }
  function head(r, k) {
    const [A, B, C] = PAL[k];
    if (k === 'kran') { r.box(-11, -20, 23, 19, A); r.box(-5, -16, 18, 8, GLASS); r.px(1, -14, 3, 4, '#1c1626'); r.px(8, -14, 3, 4, '#1c1626'); r.box(-5, -28, 5, 7, C); r.px(-9, -5, 18, 2, B); }
    if (k === 'frost') { r.poly([[-12, 0], [-9, -20], [9, -20], [13, 0]], A); r.box(-5, -14, 18, 7, '#2a2038'); r.px(1, -12, 3, 3, C); r.px(8, -12, 3, 3, C); r.box(-5, -26, 10, 6, C); r.px(-9, -4, 20, 2, B); }
    if (k === 'muehle') { r.poly([[-11, 0], [-11, -13], [0, -23], [12, -13], [12, 0]], A); r.ell(1, -9, 4, 4, C); r.ell(9, -9, 4, 4, C); r.px(2, -10, 2, 2, '#1c1626'); r.px(9, -10, 2, 2, '#1c1626'); r.px(-13, -12, 27, 2, B); }
  }
  function arm(r, k, near, x, a, e, ext, spin) {
    const [A, B, C] = PAL[k]; r.save().tr(x, -40).rot(-a);
    if (k === 'kran') {
      r.cap(0, 0, 0, 18, 5, 5, STEEL); r.box(-8, -9, 17, 16, A); r.tr(0, 18).rot(-e); r.ell(0, 0, 6, 6, B);
      if (near) { const L = 26 + ext * 26; r.box(-5, 2, 10, L, A); for (let y = 6; y < L; y += 6) { r.px(-3, y, 3, 2, A, 0); r.px(0, y + 3, 3, 2, A, 0); } r.tr(0, L + 2).rot(a + e); r.px(-1, 0, 2, 6, '#aeb6c6'); r.box(-4, 5, 9, 5, C); r.shape(-9, 9, 9, 28, (X, Y) => { const d = Math.hypot(X, Y - 18); return d < 8.5 && d > 4.5 && !(X < -1 && Y < 18) ? (d > 7 ? 3 : 2) : -1; }, '#c9d2e0'); }
      else { r.box(-5, 2, 10, 14, A); r.box(-8, 14, 16, 12, B); r.px(-5, 24, 3, 5, STEEL); r.px(3, 24, 3, 5, STEEL); }
    } else if (k === 'frost') {
      r.cap(0, 0, 0, 18, 6, 6, A); r.ell(0, -1, 11, 11, B); r.tr(0, 18).rot(-e); r.cap(0, 0, 0, 15, 6.5, 7.5, B);
      if (near) { r.poly([[-19, 13 + ext * 11], [-10, 21 + ext * 11], [10, 21 + ext * 11], [20, 13 + ext * 11], [23, 25 + ext * 11], [13, 35 + ext * 11], [-13, 35 + ext * 11], [-22, 25 + ext * 11]], C); r.px(-13, 31 + ext * 11, 26, 2, '#ffffff'); r.box(-5, 12, 10, 9 + ext * 11, STEEL); }
      else { r.box(-8, 12, 16, 13, A); r.ell(0, 26, 7, 4, DARK); r.ell(0, 26, 4, 2, GLASS); }
    } else {
      r.cap(0, 0, 0, 18, 4.5, 4.5, STEEL); r.box(-8, -9, 17, 16, A); r.tr(0, 18).rot(-e); r.cap(0, 0, 0, 12 + ext * 12, 5, 5, A);
      if (near) { const y = 21 + ext * 12; r.cap(-14, y, 14, y, 8.5, 8.5, B); for (let i = 0; i < 6; i++) { const t = spin * 2 + i; r.poly([[-15 + i * 6, y + sin(t) * 6 - 2], [-11 + i * 6, y + sin(t) * 6 - 2], [-13 + i * 6, y + sin(t) * 6 + 5]], C, 3); } }
      else { r.box(-9, 12, 18, 7, B); for (const o of [-7, 0, 7]) r.cap(o, 19, o + 1, 32, 1.1, .8, C); }
    }
    r.restore();
  }
  function robotPose(anim, f) {
    const ph = f / 8 * PI * 2, p = { lean: 0, sh: 0, F: [-.2, .1], B: [.42, .35], n: [.15, .5], v: [.35, .7], ext: 0, dy: sin(ph) * 1.2, spin: ph / 4, hd: 0 };
    if (anim === 'walk') { p.F = [.45 * sin(ph), .15 + .5 * Math.max(0, cos(ph))]; p.B = [-.45 * sin(ph), .15 + .5 * Math.max(0, -cos(ph))]; p.n = [-.35 * sin(ph), .6]; p.v = [.35 * sin(ph) + .2, .6]; p.lean = .05; }
    if (anim === 'wind') { p.lean = -.16; p.n = [-1.1, .9]; p.v = [.9, .5]; p.F = [.3, .4]; p.B = [-.3, .1]; }
    if (anim === 'hit') { p.lean = .2; p.sh = 20; p.n = [1.22, .12]; p.ext = 1; p.v = [-.6, .6]; p.F = [.8, .6]; p.B = [-.65, 0]; }
    if (anim === 'dash') { p.lean = .42; p.n = [.9, 1.2]; p.v = [1, 1]; p.F = [.6, .7]; p.B = [-.7, 0]; p.spin = ph; }
    if (anim === 'block') { p.lean = -.08; p.n = [1.1, 1.3]; p.v = [1.2, 1.2]; p.F = [.35, .6]; p.B = [-.2, .5]; }
    if (anim === 'cast') { p.lean = -.06; p.n = [1.5, 0]; p.v = [1.6, 0]; p.F = [.35, .3]; p.B = [-.4, .1]; p.spin = ph; }
    if (anim === 'hurt') { p.lean = -.32; p.n = [.9, .2]; p.v = [1.3, .2]; p.F = [.5, .3]; p.B = [0, .4]; p.hd = -.2; }
    if (anim === 'jump') { p.F = [.7, 1.1]; p.B = [0, .7]; p.n = [1.8, .3]; p.v = [2, .3]; }
    if (anim === 'win') { p.n = [-2.5, -.3]; p.v = [2.5, .2]; }
    return p;
  }
  const robot = (L, T, A, anim, f = 0, show = 7) => memo(`r|${L}|${T}|${A}|${anim}|${f}|${show}`, () => {
    const r = new Ras(248, 200, 110, 186), p = robotPose(anim, f), foot = { kran: 16, frost: 16.5, muehle: 16 }[L];
    const low = q => 17 * cos(q[0]) + 14 * cos(q[0] - q[1]); r.tr(0, 48 - Math.max(low(p.F), low(p.B)) - foot);
    if (show & 4) { r.save().tr(0, -50 + p.dy).rot(p.lean); arm(r, A, false, 19, p.v[0], p.v[1], 0, p.spin); r.restore(); }
    if (show & 2 && T === 'muehle') { r.save().tr(0, -50 + p.dy).rot(p.lean); blades(r, -4, -40, 44, PAL.muehle[2], p.spin + .4); r.restore(); }
    if (show & 1) { leg(r, L, 12, p.B[0], p.B[1], false); leg(r, L, -11, p.F[0], p.F[1], true); r.box(-17, -56, 35, 11, PAL[L][0]); r.px(-3, -53, 7, 5, PAL[L][2]); }
    r.save().tr(0, -50 + p.dy).rot(p.lean);
    if (show & 2) { r.box(-22, -43, 46, 8, STEEL); r.box(-3, -52, 9, 10, STEEL); torso(r, T, p.spin); }
    if (show & 4) { r.save().tr(2, -46).rot(p.hd); head(r, A); r.restore(); arm(r, A, true, -21 + p.sh, p.n[0], p.n[1], p.ext, p.spin); }
    r.restore(); return r.done();
  });
  robot.ox = 110; robot.oy = 186;

  /* ---------- Maschinen als Fahrzeuge ---------- */
  const truck = (k, n) => memo(`v|${k}|${n}`, () => {
    const r = new Ras(80, 60, 8, 8), [a, b, c] = PAL[k], W = (l, y, R) => l.forEach(x => { r.ell(x, y, R, R, DARK); r.ell(x, y, R * .5, R * .5, STEEL); });
    const cab = (x, y, w, h, col) => { r.box(x, y, w, h, col); r.box(x + 3, y + 3, w - 5, h * .45, GLASS); };
    if (k === 'kran' && n === 0) { cab(20, 14, 20, 14, a); r.box(43, 8, 6, 20, c); r.poly([[4, 28], [62, 28], [53, 45], [10, 45]], b); r.px(9, 32, 46, 2, c); }
    if (k === 'kran' && n === 1) { r.box(5, 16, 38, 18, b); r.box(5, 3, 38, 12, c); for (let x = 9; x < 41; x += 5) { r.px(x, 18, 1, 13, b, 1); r.px(x, 5, 1, 8, c, 1); } cab(45, 13, 15, 22, a); W([14, 32, 51], 39, 5.5); }
    if (k === 'kran' && n === 2) { cab(24, 13, 17, 14, a); r.box(6, 26, 38, 10, a); r.save().tr(16, 27).rot(-1.05); r.box(-2, -3, 5, 5, a); r.restore(); r.cap(16, 26, 56, 4, 2.6, 2, a); r.px(56, 5, 1, 15, '#aeb6c6'); r.box(51, 19, 11, 7, b); W([14, 26, 38], 40, 5); }
    if (k === 'frost' && n === 0) { r.cap(11, 38, 53, 38, 7.5, 7.5, DARK); for (let i = 0; i < 6; i++) r.ell(11 + i * 8.4, 38, 3, 3, STEEL); r.box(8, 19, 44, 12, b); cab(27, 6, 22, 14, a); r.box(50, 24, 5, 8, c); }
    if (k === 'frost' && n === 1) { r.box(3, 28, 56, 7, b); cab(39, 11, 19, 18, a); r.ell(20, 18, 14, 12, a); r.ell(20, 18, 7, 7, GLASS); r.box(0, 34, 7, 7, c); W([17, 49], 40, 6); }
    if (k === 'frost' && n === 2) { r.box(7, 19, 34, 16, a); cab(11, 6, 18, 14, b); r.cap(36, 19, 36, 6, 2, 2, c); r.cap(36, 6, 28, 2, 2, 2.6, c); r.poly([[45, 13], [56, 18], [62, 43], [47, 43]], c); W([14, 34], 39, 6); }
    if (k === 'muehle' && n === 0) { r.box(47, 6, 3, 14, DARK); r.box(18, 19, 40, 13, a); cab(14, 4, 21, 17, a); r.ell(17, 33, 13, 13, DARK); r.ell(17, 33, 6, 6, c); r.ell(51, 38, 8, 8, DARK); r.ell(51, 38, 4, 4, c); }
    if (k === 'muehle' && n === 1) { r.box(4, 35, 56, 5, STEEL); r.poly([[23, 11], [41, 11], [47, 35], [17, 35]], b); r.box(27, 24, 10, 11, a); blades(r, 32, 14, 18, c, .4); W([13, 51], 42, 5); }
    if (k === 'muehle' && n === 2) { r.box(3, 15, 41, 19, a); cab(26, 3, 17, 14, a); r.cap(44, 30, 52, 32, 2, 2, STEEL); r.cap(50, 34, 60, 34, 6, 6, b); W([33], 40, 5.5); r.ell(13, 37, 9, 9, DARK); r.ell(13, 37, 4.5, 4.5, c); }
    return r.done();
  });

  /* ---------- Kleinteile ---------- */
  const item = t => memo('i|' + t, () => {
    const r = new Ras(32, 32, 16, 28);
    if (t === 'brot') { r.box(-8, -12, 16, 11, '#e0433b'); r.px(-8, -8, 16, 1, '#ffffff'); r.box(-3, -15, 6, 3, STEEL); r.px(-1, -7, 2, 5, '#ffffff'); r.px(-3, -5, 6, 1, '#ffffff'); }
    if (t === 'rad') { for (let i = 0; i < 8; i++) { r.save().tr(0, -9).rot(i * PI / 4); r.box(-2, -9, 4, 5, '#ffd23f'); r.restore(); } r.ell(0, -9, 6.5, 6.5, '#ffd23f'); r.ell(0, -9, 2.5, 2.5, '#6b4630'); }
    if (t === 'kiste') { r.box(-11, -22, 22, 22, '#b07a48'); r.px(-9, -18, 18, 2, '#b07a48', 1); r.px(-9, -7, 18, 2, '#b07a48', 1); for (let i = 0; i < 14; i++) r.px(-7 + i, -5 - i, 2, 2, '#b07a48', 1); }
    return r.done();
  });
  const container = (w, h, col) => memo(`c|${w}|${h}|${col}`, () => { const r = new Ras(w + 4, h + 4, 2, 2); r.box(0, 0, w, h, col); for (let x = 5; x < w - 5; x += 5) { r.px(x, 5, 2, h - 10, col, 1); r.px(x + 2, 5, 1, h - 10, col, 3); } r.box(0, 0, 4, h, col); r.box(w - 4, 0, 4, h, col); r.px(2, 1, w - 4, 1, col, 4); return r.done(); });
  const shot = (t, f = 0) => memo(`p|${t}|${f}`, () => {
    const r = new Ras(72, 72, 36, 36), a = f / 8 * PI * 2;
    if (t === 'container') { r.rot(a); r.box(-15, -10, 30, 20, PAL.kran[1]); for (let x = -11; x < 12; x += 5) r.px(x, -7, 1, 14, PAL.kran[1], 1); }
    if (t === 'fluegel') blades(r, 0, 0, 30, PAL.muehle[2], a);
    if (t === 'schnee') { r.ell(0, 0, 9 + sin(a) * 2, 9 - sin(a) * 2, '#e6f4ff'); r.ell(-7, 4, 4, 4, '#a8e6ff'); }
    if (t === 'hagel') { r.rot(a); r.poly([[-5, -4], [1, -7], [7, -2], [5, 5], [-3, 6], [-7, 1]], '#bfe0f7'); }
    return r.done();
  });
  const portrait = k => memo('po|' + k, () => { const c = document.createElement('canvas'); c.width = c.height = 22; c.getContext('2d').drawImage(hero(k, 'idle', 0), hero.ox - 10, hero.oy - 53, 22, 22, 0, 0, 22, 22); return c; });
  const white = (src, col = '#ffffff') => { const w = src._w || (src._w = {}); if (w[col]) return w[col]; const c = document.createElement('canvas'); c.width = src.width; c.height = src.height; const g = c.getContext('2d'); g.drawImage(src, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height); return w[col] = c; };

  /* ---------- Kulissen ---------- */
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const sky = (cols, h) => memo('sky' + cols.join(), () => { // Himmel mit gerasterten Übergängen
    const c = document.createElement('canvas'); c.width = 384; c.height = h; const g = c.getContext('2d'), im = g.createImageData(384, h), o = new Uint32Array(im.data.buffer), C = cols.map(x => pack(hex(x)));
    for (let y = 0; y < h; y++) for (let x = 0; x < 384; x++) { const t = y / h * (C.length - 1), i = Math.floor(t); o[y * 384 + x] = C[t - i > (BAYER[(y % 4) * 4 + x % 4] + .5) / 16 ? i + 1 : i]; }
    g.putImageData(im, 0, 0); return c;
  });
  const layer = (name, w, h, fn) => memo('l' + name, () => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); fn((x, y, a, b, col) => { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(a), Math.round(b)); }, w, h); return c; });
  const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const crane = (q, x, y, s, c) => { q(x, y - 70 * s, 4 * s, 70 * s, c); q(x + 26 * s, y - 70 * s, 4 * s, 70 * s, c); q(x - 34 * s, y - 74 * s, 92 * s, 5 * s, c); q(x + 8 * s, y - 92 * s, 4 * s, 20 * s, c); q(x, y - 34 * s, 30 * s, 3 * s, c); for (let i = 0; i < 18; i++) { q(x + 8 * s - i * 2.3 * s, y - 92 * s + i * s, 2 * s, 1, c); q(x + 12 * s + i * 2.4 * s, y - 92 * s + i * s, 2 * s, 1, c); } q(x - 22 * s, y - 70 * s, 1, 26 * s, c); q(x - 26 * s, y - 46 * s, 9 * s, 6 * s, c); };
  const city = (name, base, lit, seed, tall) => layer(name, 512, 150, (q, w, h) => {
    const R = rnd(seed); for (let x = 0; x < w;) { const bw = 22 + R() * 30, bh = 26 + R() * tall; const W = Math.min(bw, w - x); q(x, h - bh, W, bh, base); q(x, h - bh, W, 1, lit[1]); if (R() > .6) q(x + W / 2, h - bh - 9, 1, 9, base); for (let a = x + 4; a < x + W - 4; a += 6) for (let b = h - bh + 6; b < h - 4; b += 8) if (R() > .55) q(a, b, 2, 3, lit[0]); x += W; }
  });
  const harbor = () => layer('harbor', 512, 150, (q, w, h) => { crane(q, 60, h - 14, 1.2, '#4a2f5e'); crane(q, 300, h - 14, 1, '#4a2f5e'); q(0, h - 14, w, 14, '#4a2f5e'); const R = rnd(9), C = ['#6b3a5e', '#5a4478', '#7d4a5a']; for (let x = 130; x < 260; x += 27) for (let i = 0; i < 1 + R() * 3; i++) { q(x, h - 26 - i * 12, 25, 11, C[Math.floor(R() * 3)]); q(x, h - 26 - i * 12, 25, 1, '#8e5f80'); } q(390, h - 34, 96, 20, '#3d274f'); q(400, h - 48, 26, 14, '#5a4478'); q(408, h - 60, 7, 12, '#7d4a5a'); for (let i = 0; i < 6; i++) q(432 + i * 8, h - 28, 3, 3, '#ffc56b'); });
  return { hero, slash, foe, FOE_O, boe, robot, truck, item, container, shot, portrait, white, sky, city, harbor, SETS, PAL, HERO, cache };
})();
