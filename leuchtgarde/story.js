/* Light Force – Geschichte: Szenen mit Sprechblasen, die Bilder dazu und die bösen Light Ranger als Zwischengegner */
'use strict';

/* ---------- Wer spricht ---------- */
const SPRECHER = {
  ...Object.fromEntries(TEAM.map(k => [k, { name: HELD[k].name, c: HELD[k].c }])),
  rost: { name: 'ROST', c: '#e08a50' }, gift: { name: 'GIFTGRÜN', c: '#a6f04a' }, blut: { name: 'BLUTROT', c: '#ff5a4a' }, obsidian: { name: 'OBSIDIAN', c: '#c88aff' }
};
Object.assign(KOPF, { rost: [5, -93], gift: [6, -86], blut: [5, -95], obsidian: [5, -100] });

/* ---------- Die Szenen: [wer, Text, Bild]. Ohne Namen erzählt die Geschichte selbst. ---------- */
const SZENEN = {
  l1: { titel: 'Der Urkristall', level: 1, z: [
    ['', 'Am Anfang gab es nur einen einzigen Kristall. In ihm lag das ganze Licht der Welt.', 'ganz'],
    ['', 'Dann zerbrach er. Sein Licht brach sich in unzählige Farben, und jeder Splitter wurde ein Light Crystal.', 'bruch'],
    ['', 'Wer einen findet, wird zum Light Ranger. Der Kristall verstärkt, was schon in einem steckt. Mut und Treue. Aber auch Gier, Wut und Angst.', 'splitter'],
    ['kaya', 'Fünf reine Kristalle, und ausgerechnet wir haben sie gefunden.'],
    ['ren', 'Da unten leuchtet noch mehr. Die Kolox sind wach, die alten Wächter des Lichts. Aber jemand hat sie mit trüben Splittern unterworfen.'],
    ['bero', 'Dann holen wir sie zurück. Alle.']] },
  l2: { titel: 'Trübe Splitter', level: 2, z: [['suri', 'Hammrak steckte voller trüber Splitter. Von allein wachsen die nicht.'], ['mika', 'Jemand hat sie ihm eingesetzt. Im Korallenwald leuchtet der nächste Kolox.']] },
  l3: { titel: 'Ein falsches Lied', level: 3, z: [['mika', 'Hört ihr das? Narvox singt. Früher klang das schön.'], ['ren', 'Jetzt klingt es nach Schmerzen. Beeilen wir uns.']] },
  l4: { titel: 'Frischer Rost', level: 4, z: [['bero', 'So viele Wracks. In den Laderäumen liegen leere Kristallkisten.'], ['kaya', 'Und an den Kisten klebt Rost. Ganz frischer.'], ['bero', 'Hier verdient jemand an den Splittern.']] },
  l5: { titel: 'Der letzte der Tiefsee', level: 5, z: [['suri', 'Mantaris ist der fünfte. Danach können sich die Kolox verbinden.'], ['kaya', 'Und dann zeigt sich, wer die Fahle Flut geschickt hat.']] },
  duell1: { titel: 'Etwas Großes', level: 5, z: [['mika', 'Da unten bewegt sich etwas. Etwas sehr Großes.'], ['kaya', 'Dann werden wir auch groß. Mechs, verbindet euch!']] },
  sieg1: { titel: 'Der schwarze Splitter', level: 5, z: [['ren', 'In Grimmschlund steckte ein Kristall. Schwarz. Er schluckt das Licht, statt zu leuchten.'], ['suri', 'Und an seinem Rand klebt Sand. Heißer Sand.'], ['kaya', 'Dann geht es in die Glutwüste.']] },
  l6: { titel: 'Spuren im Sand', level: 6, z: [['suri', 'Spuren von gepanzerten Stiefeln. Hier waren andere Ranger.'], ['bero', 'Dann sind wir nicht allein.'], ['kaya', 'Nicht allein heißt noch nicht unter Freunden.']] },
  l7: { titel: 'Leere Fassungen', level: 7, z: [['ren', 'Der Tempel ist geplündert. In keiner Fassung steckt mehr ein Kristall.'], ['bero', 'Und an den Wänden wieder dieser Rost.']] },
  rost_vor: { titel: 'Rost, der Korrupte', level: 7, gegner: 'rost', z: [['rost', 'Kundschaft! Fünf reine Kristalle auf einmal. So etwas sehe ich nicht alle Tage.'], ['bero', 'Du bist ein Ranger wie wir. Und du verkaufst die Splitter?'], ['rost', 'An jeden, der zahlt. Auch an den, der eure Kolox vergiftet hat. Und eure fünf bringen ein Vermögen.']] },
  rost_nach: { titel: 'Der Käufer', level: 7, gegner: 'rost', z: [['rost', 'Schon gut, schon gut! Der Käufer heißt Obsidian. Mehr weiß ich nicht.'], ['mika', 'Und wer ist noch bei ihm?'], ['rost', 'Giftgrün wartet in der Schlucht. Passt auf eure Farben auf.']] },
  l8: { titel: 'In der Schlucht', level: 8, z: [['mika', 'Obsidian. Jetzt hat die Flut einen Namen.'], ['suri', 'Seht euch die Kakteen an. Alles Grün ist aus ihnen herausgesaugt.']] },
  gift_vor: { titel: 'Giftgrün, die Verruchte', level: 8, gegner: 'gift', z: [['gift', 'Hübsche Farben habt ihr. Meine war auch einmal so hell.'], ['suri', 'Was ist mit ihr passiert?'], ['gift', 'Sie ist verblasst. Also nehme ich mir eure. Eine nach der anderen.']] },
  gift_nach: { titel: 'Ein Versprechen', level: 8, gegner: 'gift', z: [['gift', 'Ihr versteht das nicht. Obsidian macht aus allen Farben wieder ein Licht. Dann verblasst nie wieder jemand.'], ['suri', 'Und was wird dann aus uns? Aus dir?'], ['gift', 'Das hat er nicht gesagt.']] },
  l9: { titel: 'Kerben im Stein', level: 9, z: [['ren', 'Hier wurde der schwarze Kristall geschlagen.'], ['kaya', 'Diese Kerben stammen von einem Morgenstern. Ich kenne den Schwung.'], ['bero', 'Woher?'], ['kaya', 'Von meinem Lehrer.']] },
  l10: { titel: 'Vor der Festung', level: 10, z: [['kaya', 'Er ist da oben. Er hat mir alles beigebracht, was ich kann.'], ['mika', 'Alles? Von uns hast du auch etwas gelernt.'], ['kaya', 'Stimmt. Gehen wir.']] },
  blut_vor: { titel: 'Blutrot, Kayas Lehrer', level: 10, gegner: 'blut', z: [['blut', 'Kaya. Deine Deckung ist immer noch offen.'], ['kaya', 'Du hast mir beigebracht, andere zu schützen. Warum dienst du Obsidian?'], ['blut', 'Ich habe zu viele Schüler verloren. Wenn alles Licht eins ist, verliert niemand mehr jemanden.']] },
  blut_nach: { titel: 'Die letzte Lektion', level: 10, gegner: 'blut', z: [['blut', 'Diesen letzten Schlag habe ich dir nie gezeigt.'], ['kaya', 'Den habe ich von meinem Team.'], ['blut', 'Dann hör gut zu. Wenn Obsidian das Licht vereint, erlischt jeder Ranger. Halte ihn auf.']] },
  duell2: { titel: 'Obsidian', level: 10, gegner: 'obsidian', z: [['obsidian', 'Zehn Kolox, zehn Mechs, alle hellwach. Ich danke euch für die Arbeit.'], ['ren', 'Wir haben sie befreit!'], ['obsidian', 'Frei oder nicht, sie leuchten. Dürrmahr, bring mir ihr Licht.']] },
  sieg2: { titel: 'Das Prisma', level: 10, gegner: 'obsidian', z: [
    ['obsidian', 'Behaltet die Wüste. Das Prisma steht schon offen.', 'prisma'],
    ['', 'Das Prisma ist der Ort, an dem der Urkristall zerbrach.', 'prisma'],
    ['obsidian', 'Dort wird aus allen Farben wieder ein Licht. Rein, weiß und still.', 'weiss'],
    ['suri', 'Und jeder Ranger erlischt.'], ['kaya', 'Dann sehen wir uns am Prisma.'],
    ['', 'Der Weg führt weiter, mitten hinein ins Licht.', 'splitter']] },
  l11: { titel: 'Durch das Prisma', level: 11, z: [['', 'Hinter dem Prisma liegt kein Land. Nur Splitter, die seit dem Bruch nie den Boden berührt haben.', 'splitter'], ['suri', 'Es ist wunderschön hier.'], ['ren', 'Und still. Hört ihr das? Nicht einmal die Kristalle klingen.'], ['kaya', 'Obsidian sammelt ihr Licht ein. Weiter.']] },
  nach11: { titel: 'Ein schlechtes Geschäft', level: 11, gegner: 'rost', z: [['rost', 'Halt, nicht schlagen! Ich bin pleite.'], ['bero', 'Zahlt dein Käufer nicht mehr?'], ['rost', 'Er hat mir mein Licht genommen. Fast alles. Er hatte nie vor zu zahlen.'], ['bero', 'Dann arbeite es ab. Bei uns.'], ['rost', 'Ohne Lohn? Na gut. Aber meine Säge behalte ich.'], ['', 'Rost kämpft jetzt an eurer Seite. Du kannst ihn beim Start und beim Wechseln wählen.']] },
  l12: { titel: 'Brücken aus Licht', level: 12, gegner: 'rost', z: [['mika', 'Die Brücken bestehen aus Licht. Sie tragen nur, solange sie leuchten.'], ['rost', 'Also wie ein Versprechen von Obsidian.'], ['suri', 'Da vorn kämpft jemand gegen seine Leute. Jemand in Grün.']] },
  nach12: { titel: 'Mit Zinsen', level: 12, gegner: ['rost', 'gift'], z: [['gift', 'Ich habe gesehen, was er mit den Farben macht. Er gießt sie in ein Loch, und keine kommt zurück.'], ['suri', 'Dann hilf uns, sie zurückzuholen.'], ['gift', 'Ich habe euch bestohlen.'], ['suri', 'Dann stiehl jetzt für uns.'], ['gift', 'Das kann ich gut.'], ['', 'Giftgrün kämpft jetzt an eurer Seite.']] },
  l13: { titel: 'Der Spiegelsaal', level: 13, gegner: ['rost', 'gift'], z: [['ren', 'Überall Spiegel. Und in jedem sehen wir müder aus.'], ['gift', 'Seht nicht zu lange hinein. Das Prisma zeigt euch, wovor ihr Angst habt.']] },
  spiegel_vor: { titel: 'Das andere Ich', level: 13, gegner: 'spiegel', z: [['', 'Eines der Spiegelbilder bewegt sich nicht mit.'], ['spiegel', 'Ich bin ihr. Nur ohne die anderen. Schneller. Freier.'], ['mika', 'Und wer fängt dich auf?'], ['spiegel', 'Niemand. Das ist ja das Schöne.']] },
  spiegel_nach: { titel: 'Sprung im Glas', level: 13, gegner: 'spiegel', z: [['spiegel', 'Ihr wart zu viele …'], ['ren', 'Genau. Das ist ja das Schöne.']] },
  l14: { titel: 'Der Farbensturm', level: 14, gegner: ['rost', 'gift'], z: [['bero', 'Hier fällt nichts mehr richtig herunter. Nicht einmal ich.'], ['kaya', 'Blutrot ist hier. Ich erkenne seinen Schwung.'], ['mika', 'Und auf welcher Seite steht er?'], ['kaya', 'Das finden wir heraus.']] },
  bann_vor: { titel: 'Im Bann', level: 14, gegner: ['obsidian', 'bann'], z: [['bann', 'Kaya … lauf. Er hält meinen Kristall.'], ['obsidian', 'Er wollte mich ganz allein aufhalten. Rührend. Und dumm.'], ['kaya', 'Halt durch. Ich hole dich da raus.']] },
  bann_nach: { titel: 'Der Bann bricht', level: 14, gegner: 'blut', z: [['blut', 'Es ist vorbei. Du hast nicht gezögert.'], ['kaya', 'Doch. Aber ich war nicht allein.']] },
  nach14: { titel: 'Lehrer und Schülerin', level: 14, gegner: ['rost', 'gift', 'blut'], z: [['blut', 'Ich dachte immer, Licht wird weniger, wenn man es teilt.'], ['kaya', 'Und jetzt?'], ['blut', 'Jetzt zähle ich acht Farben, wo früher eine war. Ich komme mit.'], ['', 'Blutrot kämpft jetzt an eurer Seite.']] },
  l15: { titel: 'Das Herz des Prismas', level: 15, gegner: ['rost', 'gift', 'blut'], z: [['ren', 'Da ist er. Der Urkristall. Er ist fast wieder ganz.'], ['gift', 'Es fehlen nur noch unsere Farben.'], ['kaya', 'Die bekommt er nicht.']] },
  obsidian_vor: { titel: 'Der erste Ranger', level: 15, gegner: 'obsidian', z: [['obsidian', 'Vor euch gab es andere. Die ersten Ranger, meine Freunde. Ihre Farben stritten, bis nur ich übrig war.'], ['suri', 'Das tut mir leid.'], ['obsidian', 'Ein einziges Licht streitet nicht. Niemand muss mehr verlieren.'], ['kaya', 'Und niemand kann mehr lachen. Das ist kein Frieden. Das ist nur Stille.']] },
  obsidian_nach: { titel: 'Zu spät', level: 15, gegner: 'obsidian', z: [['obsidian', 'Ihr streitet doch auch. Ich habe euch gehört.'], ['ren', 'Ständig.'], ['bero', 'Vor allem beim Essen.'], ['obsidian', 'Und trotzdem steht ihr noch zusammen … Nein. Es ist zu spät. Umbragor ist schon wach.']] },
  duell3: { titel: 'Umbragor', level: 15, gegner: 'obsidian', z: [['mika', 'Der schwarze Kristall zieht Obsidian in sich hinein!'], ['obsidian', 'Kein Licht. Keine Farben. Kein Streit.'], ['kaya', 'Wenn er Licht fressen will, geben wir ihm mehr, als er schlucken kann. Mechs, verbindet euch!']] },
  sieg3: { titel: 'Alle Farben', level: 15, gegner: 'obsidian', z: [
    ['', 'Umbragor zerbricht. Aus seinem Inneren strömen alle gestohlenen Farben zurück in die Welt.', 'bruch'],
    ['obsidian', 'So viele … Ich hatte vergessen, wie sie aussehen.'], ['suri', 'Deine ist auch dabei. Siehst du? Ganz dunkles Blau.'], ['obsidian', 'Dunkelblau. Ja. Das war ich einmal.'],
    ['', 'Der Urkristall wurde nie wieder ganz. Das musste er auch nicht.', 'splitter'], ['', 'Denn Licht wird nicht weniger, wenn man es teilt.', 'acht'],
    ['kaya', 'Also gut. Wer hat Hunger?', 'acht'], ['rost', 'Ich lade euch ein.', 'acht'], ['bero', 'Du bist pleite.', 'acht'], ['', 'Alle Farben, alle an einem Tisch. So hätte es enden können.', 'acht']] }
};
let gelesen = {}; try { gelesen = JSON.parse(Ton.lies('lg-story', '{}')) || {}; } catch { gelesen = {}; }

/* ---------- Ablauf einer Szene ---------- */
// buehne: das Team steht auf einer eigenen Bühne; ohne sie spielt die Szene mitten im laufenden Level
function szene(id, danach, { buehne = true, nochmal = false } = {}) {
  if (G.stumm || LAB.an && !nochmal || !SZENEN[id] || !nochmal && (gelesen[id] || gelesen.alle)) return danach();
  G.szene = { id, i: -1, t: 0, an: 0, buehne, danach, ...SZENEN[id] }; if (buehne) { G.plat = []; G.feder = []; G.gefahr = []; G.fx = []; G.stopp = 0; G.wackel = 0; G.blitz = 0; }
  loslassen(); schliess(); if (buehne) $('bPause').disabled = true; $('msg').textContent = ''; G.msgT = 0; document.body.classList.add('szene'); $('szene').hidden = false; szeneWeiter(true);
}
function szeneWeiter(sofort) {
  const Z = G.szene; if (!Z) return; const n = Z.z[Z.i]; if (!sofort && n && Z.zeig < n[1].length) { Z.zeig = n[1].length; return szeneText(); }
  if (++Z.i >= Z.z.length) return szeneEnde(); Z.t = 0; Z.zeig = RUHIG ? 999 : 0; const [wer_, text, b] = Z.z[Z.i], S = SPRECHER[wer_]; Z.bild = b || '';
  $('szName').textContent = S ? S.name : ''; $('szName').style.color = S ? S.c : ''; $('szene').classList.toggle('erzaehlt', !S); const k = $('szKopf'), x = k.getContext('2d'); x.clearRect(0, 0, 52, 52); if (S) x.drawImage(kopf(S.bild || wer_), 0, 0); $('szene').style.setProperty('--c', S ? S.c : '#5affea');
  $('szText').replaceChildren(el('span'), el('i', { textContent: text })); if (!sofort) Ton.spiel('blatt'); szeneText();
}
function szeneText() { const Z = G.szene, t = Z.z[Z.i][1], n = Math.floor(Z.zeig), [a, b] = $('szText').children; a.textContent = t.slice(0, n); b.textContent = t.slice(n); $('szene').classList.toggle('fertig', n >= t.length); }
function szeneEnde() { const Z = G.szene; if (!Z) return; gelesen[Z.id] = 1; Ton.merke('lg-story', JSON.stringify(gelesen)); szeneZu(); vergessen(); Z.danach(); }
function szeneZu() { G.szene = null; document.body.classList.remove('szene'); $('szene').hidden = true; if (!G.menu) $('bPause').disabled = false; }
function szeneTick() {
  const Z = G.szene; Z.t++; Z.an++; const l = Z.z[Z.i][1].length; if (Z.zeig < l) { Z.zeig += .9; szeneText(); }
  if (Z.buehne) return; fuerAlle(() => { P.anim++; if (P.st !== 'ko') { P.vx = 0; falle(P); if (P.y > 380) { P.x = P.safe; P.y = GY; } } }); for (const e of G.foes) { e.anim++; if (e.weiss > 0) e.weiss--; if (e.st !== 'tot' && e.st !== 'auftritt') e.f = sign(P.x - e.x) || 1; if (!e.boden && !e.flug) falle(e); } kamera();
}
$('szBox').onclick = () => szeneWeiter(); $('szAus').onclick = e => { e.stopPropagation(); szeneEnde(); };

/* ---------- Bühne und Bilder ---------- */
function szeneMale() {
  const Z = G.szene, M = SZBILD[Z.bild]; C.globalAlpha = 1; if (M) { const q = LEINWAND, x = q.getContext('2d'); M(x, Z.t, Z); zb(C, q, 0, 0); if (Z.bild === 'prisma' || Z.bild === 'weiss') { const r = zyk(BILDER.obsidian.idle, Z.an, 70); bild('obsidian', r, 118, 214, 1); } if (Z.bild === 'acht') [...TEAM, ...Object.keys(VERB)].forEach((k, i) => { const x = 44 + i * 56, h = Z.z[Z.i][0] === k ? 5 : 0; schatten2(x, 208); bild(k, zyk(i % 3 ? BILDER[k].idle : BILDER[k].win, Z.an + i * 15, 58), x, 208 + h, i < 4 ? 1 : -1); }); amtSzeneVorn(Z); return; }
  ebene(Z.level); welt(R(70 + Z.an * .06), 0); const wer_ = Z.z[Z.i][0], gaeste = [].concat(Z.gegner || []), reihe = TEAM; reihe.forEach((k, i) => {
    const dran_ = k === wer_, x = (gaeste.length ? 36 : 74) + i * (gaeste.length > 1 ? 50 : gaeste.length ? 58 : 83), vor = Z['v' + k] = (Z['v' + k] || 0) + ((dran_ ? 1 : 0) - (Z['v' + k] || 0)) * .15; schatten2(x, 192); bild(k, zyk(BILDER[k].idle, Z.an + i * 13, 54), x + vor * 8, 192 + vor * 4, 1); if (wer_ && !dran_) bild(k, zyk(BILDER[k].idle, Z.an + i * 13, 54), x + vor * 8, 192 + vor * 4, 1, .38 * (1 - vor), '#070d22');
  });
  gaeste.forEach((g, i) => { const S = blattVon(g), B = BILDER[S], knie = Z.id.endsWith('_nach') && B.knie, F = knie ? B.knie.slice(2) : B.idle, r = zyk(F, Z.an + i * 17, 62), x = 414 - (gaeste.length - 1 - i) * 56 + (gaeste.length > 1 ? 14 : 0); schatten2(x, 194); bild(S, r, x, 194, -1); if (g === 'spiegel') bild(S, r, x, 194, -1, .5, '#241a5a'); if (wer_ && wer_ !== g) bild(S, r, x, 194, -1, .38, '#070d22'); });
  if (V.n > 5) luft(0); else { licht(); blasen(); }
}
const blattVon = g => SPRECHER[g].bild || g;
function schatten2(x, y) { C.fillStyle = '#03081a80'; for (let j = -3; j <= 3; j++) { const q = Math.round(26 * Math.sqrt(1 - j * j / 12)); C.fillRect(Math.round(x) - q, y + j, 2 * q, 1); } }
const LEINWAND = document.createElement('canvas'); LEINWAND.width = W; LEINWAND.height = H; LEINWAND.hd = 1;
const FARBEN = ['#ff5a5a', '#ffb03a', '#ffe65a', '#6ae08a', '#3fe0cf', '#5a9aff', '#b98aff', '#ff7ae0'];
function hell(c, k) { const q = rgb(c); return `rgb(${q.map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k))})`; }
function kristallBild(x, cx, cy, b, h, c, dreh = 0) { // geschliffener Kristall aus sechs Flächen
  x.save(); x.translate(cx, cy); x.rotate(dreh); const P_ = [[0, -h], [b, -h * .42], [b * .8, h * .5], [0, h], [-b * .8, h * .5], [-b, -h * .42]], M = [[b * .18, -h * .36], [b * .12, h * .42]];
  const F = (p, k) => { x.fillStyle = hell(c, k); x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.fill(); };
  F([P_[0], P_[1], M[0]], .35); F([P_[0], M[0], P_[5]], .75); F([P_[1], P_[2], M[1], M[0]], -.25); F([P_[5], M[0], M[1], P_[4]], .3); F([P_[2], P_[3], M[1]], -.5); F([P_[4], M[1], P_[3]], -.1); x.restore();
}
function nacht(x, t, a = '#0a0a24', b = '#1a1440') { for (let i = 0; i < 9; i++) { x.fillStyle = i % 2 ? a : a; x.fillRect(0, i * 30, W, 30); } const g = x.createRadialGradient(240, 110, 20, 240, 110, 260); g.addColorStop(0, b); g.addColorStop(1, a); x.fillStyle = g; x.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) { x.fillStyle = (i * 7 + (t >> 3)) % 11 ? '#8fa6d8' : '#ffffff'; x.fillRect(i * 197 % W, i * 83 % 230, i % 9 ? 1 : 2, i % 9 ? 1 : 2); } }
function strahlen(x, cx, cy, t, n, farben, a, lang = 330) { x.globalAlpha = a; for (let i = 0; i < n; i++) { const w = i * 2 * PI / n + t * .0025, d = .045 + .03 * sin(i * 3 + t * .03); x.fillStyle = farben[i % farben.length]; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + cos(w - d) * lang, cy + sin(w - d) * lang); x.lineTo(cx + cos(w + d) * lang, cy + sin(w + d) * lang); x.fill(); } x.globalAlpha = 1; }
const SCHERBEN = Array.from({ length: 34 }, (_, i) => ({ w: i * 2.4 + sin(i * 9) * .5, v: 1.1 + i * 37 % 17 / 9, b: 4 + i * 5 % 6, h: 9 + i * 7 % 13, c: FARBEN[i % 8], d: (i % 5 - 2) * .013 }));
const SZBILD = {
  ganz(x, t) { nacht(x, t); strahlen(x, 240, 104, t, 14, ['#ffffff', '#c8e8ff'], .1); const y = 104 + sin(t * .03) * 3; kristallBild(x, 240, y, 34, 74, '#d8ecff'); x.globalAlpha = .16 + .1 * sin(t * .06); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(240, y, 88, 0, 7); x.fill(); x.globalAlpha = 1; },
  bruch(x, t) {
    nacht(x, t); if (t < 34) { const r = t % 4 < 2 ? 1 : -1; kristallBild(x, 240 + r * t / 14, 104, 34, 74, '#d8ecff'); x.strokeStyle = '#26305c'; x.lineWidth = 2; x.beginPath(); for (const L of [[[-6, -60], [6, -30], [-8, -4], [10, 24], [0, 60]], [[6, -30], [26, -22]], [[-8, -4], [-28, 10]], [[10, 24], [24, 34]]]) { const n = Math.ceil(L.length * Math.min(1, t / 26)); L.slice(0, n).forEach((p, i) => i ? x.lineTo(240 + p[0], 104 + p[1]) : x.moveTo(240 + p[0], 104 + p[1])); } x.stroke(); return; }
    const s = t - 34, e = 1 - Math.pow(.972, s); strahlen(x, 240, 104, t, 24, FARBEN, .3 * Math.max(.35, 1 - s / 160)); for (const q of SCHERBEN) kristallBild(x, 240 + cos(q.w) * q.v * 96 * e, 104 + sin(q.w) * q.v * 62 * e, q.b, q.h, q.c, q.w + s * q.d); if (s < 24) { x.globalAlpha = 1 - s / 24; x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; } },
  splitter(x, t) { nacht(x, t, '#081028', '#14285a'); SCHERBEN.forEach((q, i) => { const y = (i * 61 + t * (.5 + q.v * .3)) % 330 - 40, px = (i * 137 + sin(t * .01 + i) * 14 + 500) % W; x.globalAlpha = .28; x.fillStyle = q.c; x.fillRect(px - 1.5, y - 60, 3, 56); x.globalAlpha = 1; kristallBild(x, px, y, q.b, q.h, q.c, sin(t * .02 + i) * .5); }); },
  acht(x, t, Z) { // alle acht Ranger unter dem Kranz aus Splittern
    nacht(x, t, '#1a1040', '#6a4ab0'); strahlen(x, 240, 96, Z.an, 24, FARBEN, .28); FARBEN.forEach((c, i) => { const a = i * PI / 4 + Z.an * .006; kristallBild(x, 240 + cos(a) * 74, 74 + sin(a) * 40, 9, 22, c, a + PI / 2); }); kristallBild(x, 240, 74, 15, 32, '#eaf4ff', sin(Z.an * .02) * .1); x.fillStyle = '#2e2560'; x.fillRect(0, 196, W, 74); x.fillStyle = '#8a7ad0'; x.fillRect(0, 196, W, 2); },
  prisma(x, t, Z) { prismaBild(x, Z.an, 0); }, weiss(x, t, Z) { prismaBild(x, Z.an, klemm(t / 150, 0, 1)); }
};
function prismaBild(x, t, k) { // k: 0 Licht wird in Farben gebrochen, 1 alle Farben laufen zurück ins Weiß
  nacht(x, t, '#0c0820', '#2a1a4a'); x.fillStyle = '#140e2a'; for (let i = 0; i < 12; i++) { const h = 16 + i * 29 % 34; x.beginPath(); x.moveTo(i * 44 - 20, 216); x.lineTo(i * 44 + 8, 216 - h); x.lineTo(i * 44 + 40, 216); x.fill(); } x.fillStyle = '#1e1638'; x.fillRect(0, 214, W, 56); x.fillStyle = '#3a2c60'; x.fillRect(0, 214, W, 2);
  const px = 270, py = 118; FARBEN.forEach((c, i) => { x.globalAlpha = .8; x.fillStyle = k ? hell(c, k) : c; const y0 = py - 8 + i * 4, y1 = 34 + i * 19 + (py + 6 - 34 - i * 19) * k * .82; x.beginPath(); x.moveTo(px + 6, y0); x.lineTo(W, y1); x.lineTo(W, y1 + 15 - 9 * k); x.lineTo(px + 6, y0 + 4); x.fill(); }); x.globalAlpha = .9; x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(0, 150 - 5 * k); x.lineTo(px - 18, py + 2 - 4 * k); x.lineTo(px - 18, py + 8 + 4 * k); x.lineTo(0, 158 + 7 * k); x.fill(); x.globalAlpha = 1;
  const F = (p, c, a) => { x.globalAlpha = a; x.fillStyle = c; x.beginPath(); p.forEach((q, i) => i ? x.lineTo(px + q[0], py + q[1]) : x.moveTo(px + q[0], py + q[1])); x.fill(); x.globalAlpha = 1; }; F([[0, -78], [62, 62], [-62, 62]], '#bcd8ff', .34); F([[0, -78], [14, 40], [-62, 62]], '#ffffff', .3); F([[14, 40], [62, 62], [-62, 62]], '#6a5aa8', .5); F([[0, -78], [3, -72], [-56, 62], [-62, 62]], '#ffffff', .85); F([[0, -78], [62, 62], [57, 62], [-1, -70]], '#e0ecff', .7); F([[-62, 62], [62, 62], [60, 58], [-60, 58]], '#cfd8ff', .8);
  if (k > .1) { x.globalAlpha = k * (.22 + .06 * sin(t * .08)); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(px, py + 8, 40 + 60 * k, 0, 7); x.fill(); x.globalAlpha = 1; }
}
const szeneBilder = id => { const Z = SZENEN[id], B = LEVEL[Z.level].bild; return [...TEAM, B.himmel, B.fern, B.mitte, B.boden, 'teile', 'teile2', 'teile3', ...(Z.level > 15 ? [...AMTSBILD, ...Object.keys(VERB), 'obsidian'] : []), ...(LEVEL[Z.level].decke === 'decke9' ? ['decke9'] : LEVEL[Z.level].decke ? ['decke'] : []), ...(Z.dazu || []), ...[].concat(Z.gegner || []).map(blattVon)]; };
function geschichte() { // alle schon gesehenen Szenen zum Nachlesen
  const L = Object.keys(SZENEN).filter(k => gelesen[k]); tafel(el('h2', { textContent: 'Geschichte' }), el('div', { className: 'row szenen' }, ...L.map(k => el('button', { className: 'sm', textContent: SZENEN[k].titel, onclick: () => mitBildern(szeneBilder(k), () => szene(k, geschichte, { nochmal: true })) }))), el('div', { className: 'row' }, knopf('Zum Titel', titel)));
}

/* ---------- Böse Light Ranger ---------- */
// halt: so viel Schaden, bis sie taumeln; zug: mögliche Angriffe [Name, Mindestabstand, Höchstabstand, Gewicht]
Object.assign(ART, {
  rost: { name: 'ROST', art: 'Der Korrupte', ranger: 1, hp: 620, v: 1.5, nah: 84, weit: 110, wind: 27, hit: 8, rec: 44, dmg: 13, halt: 150, g: '#7af0d0', R: 104, dick: 18, wut: 'Ausverkauf!', zug: [['abc', 0, 130, 3], ['c', 0, 150, 2], ['kristalle', 120, 480, 3], ['saege', 110, 480, 3]] },
  gift: { name: 'GIFTGRÜN', art: 'Die Verruchte', ranger: 1, hp: 540, v: 2.5, nah: 62, weit: 86, wind: 17, hit: 7, rec: 34, dmg: 9, halt: 105, g: '#c8ff3a', R: 84, dick: 12, wut: 'Alle Farben für mich!', zug: [['ab', 0, 110, 3], ['abc', 0, 110, 2], ['stich', 90, 340, 4], ['sprung', 60, 300, 2], ['sicheln', 130, 480, 3]] },
  blut: { name: 'BLUTROT', art: 'Der Schlimmste', ranger: 1, hp: 720, v: 2.1, nah: 96, weit: 128, wind: 23, hit: 8, rec: 36, dmg: 14, halt: 165, konter: 1, g: '#ff7a3a', R: 116, dick: 16, wut: 'Jetzt lernst du richtig!', zug: [['abc', 0, 150, 3], ['ab', 0, 150, 2], ['wirbel', 40, 260, 3], ['konter', 0, 200, 2], ['sprung', 100, 360, 2], ['feuer', 130, 480, 2]] }
});
const blatt = e => e.sheet || ART[e.k].sheet || (BILDER[e.k] ? e.k : 'ren'); // Bilderblatt eines Rangers
function rangerKommt(e) { if (e.k === 'spiegel') { const n = G.spiegelN = (G.spiegelN || 0) + 1; e.sheet = n % 2 && TEAM.includes(TRUPP[0].held) ? TRUPP[0].held : wahl(TEAM.filter(k => k !== TRUPP[0].held)); } // landet in einer Lichtsäule; ab hier geht es nach einer Niederlage weiter
  Object.assign(e, { x: G.lock[1] - 86, y: -70, st: 'auftritt', t: 0, da: true, vy: 3, boden: false, max: e.hp, halt: ART[e.k].halt, anim: 0, beute: 0, frei: 0 }); sichern(G.lock[0] + 60, G.welle); Ton.musik('r_' + e.k); G.fx.push({ k: 'saeule', x: e.x, y: GY, c: ART[e.k].g, t: 0, T: 30 });
}
function rangerTreffer(e, dmg, o, hx, hy, c) {
  const A = ART[e.k], r = sign(e.x - P.x) || P.f; if (e.st === 'auftritt' || e.st === 'weich') return false;
  if (e.st === 'konter' && !o.fern && !o.kraft && (P.x - e.x) * e.f > 0) { Ton.spiel('klirr'); stern(e.x + e.f * 26, e.y - 70, '#8ff0ff', 26); G.stopp = 8; e.st = 'holt'; e.t = 0; e.n = 'c'; e.serie = ''; e.eile = .45; if (!G.konterTipp) { G.konterTipp = 1; sag('Konter!', 'Leuchtet Blutrot blau, warte ab oder nimm deine Kraft'); } return false; }
  const offen = e.st === 'weh' || e.st === 'ruht'; dmg *= offen ? 1.3 : 1; e.hp -= dmg; e.weiss = 5; stern(hx, hy, c, o.heb ? 21 : 14); funken(hx, hy, c, o.heb ? 12 : 7); Ton.spiel('treffer'); if (e.hp <= 0) { e.vx = r * 2; sterbe(e); return true; }
  if (e.st !== 'weh') { e.halt -= dmg * (o.kraft ? 1.7 : o.heb ? 1.3 : 1); if (e.halt <= 0) { e.halt = A.halt; e.st = 'weh'; e.t = 0; e.T = 74; e.vx = r * 3.4; e.serie = ''; Ton.spiel('schwer'); wackel(4); if (e.beute) { G.items.push({ k: 'kern', x: e.x, y: e.y - 60, vy: -4, t: 0, gross: e.beute > 70 }); e.beute = 0; } } else if (e.st === 'geht') e.vx += r * 1.1; } else e.vx += r * .5;
  return true;
}
function rangerBesiegt(e) {
  if (e.st === 'tot') return; e.st = 'tot'; e.t = 0; e.hp = 0; e.boden = false; e.vy = -2; e.warn = 0; G.besiegt++; G.energie = Math.min(300, G.energie + 60); G.shots = G.shots.filter(s => s.von !== 'boese'); for (const q of G.foes) if (q !== e && q.st !== 'tot') sterbe(q); G.items.push({ k: 'herz', gross: true, x: e.x - e.f * 30, y: e.y - 40, vy: -4, t: 0 });
  G.lupe = 0; G.stopp = 22; wackel(9); Ton.musik(null); Ton.spiel('ko'); Ton.spiel('wumms'); loslassen(); sag(ART[e.k].name + ' ist besiegt'); for (const p of TRUPP) if (p.st !== 'ko') { p.st = 'frei'; p.vx = 0; } G.cut = { k: 'ranger', t: 0, e };
}
function rangerSchnitt(c) { // Kniefall, Gespräch, dann löst sich der Ranger im Licht auf
  const e = c.e; fuerAlle(() => { P.anim++; if (P.st === 'ko') { falle(P); P.t = Math.min(P.t + 1, 40); } else { falle(P); P.f = sign(e.x - P.x) || P.f; if (P.y > 380) { P.x = P.safe; P.y = GY; } } }); e.t++; e.anim++; if (e.weiss > 0) e.weiss--; falle(e); e.x += e.vx; e.vx *= .86; e.f = sign(P.x - e.x) || e.f; kamera();
  if (c.t === 70 && !c.da) { c.da = 1; szene(e.k + '_nach', () => { c.t = 71; }, { buehne: false }); }
  if (c.t === 74) { G.fx.push({ k: 'saeule', x: e.x, y: GY, c: ART[e.k].g, t: 0, T: 26 }); funken(e.x, e.y - 50, ART[e.k].g, 26, 5); Ton.spiel('wandel'); G.blitz = 8; e.weg = 1; e.fort = 1; } if (c.t > 104) { G.cut = null; Ton.musik(V.musik); vergessen(); }
}
function rangerHieb(e, A, dmg, weit = A.weit, hint = 16) { const a = (P.x - e.x) * e.f; if (a > -hint && a < weit && P.y > e.y - 92 && P.y - 90 < e.y && aua(dmg, e.x, 3.4)) { if (e.k === 'gift') raube(e); return true; } return false; }
function raube(e) { const n = Math.min(40, G.energie); if (n < 1) return; G.energie -= n; e.beute += n; for (let i = 0; i < 12; i++) G.fx.push({ k: 'p', x: P.x, y: P.y - 50 + rnd(-20, 20), vx: (e.x - P.x) / 22 + rnd(-1, 1), vy: rnd(-1.6, .6), c: wahl(['#ffc24a', HELD[G.held].g]), t: 0, T: 22, g: 0, s: 3 }); if (!G.raubTipp) { G.raubTipp = 1; sag('Kraft gestohlen!', 'Bring Giftgrün ins Taumeln, dann lässt sie sie fallen'); } }
function rangerZug(e, A, ad) { const L = A.zug.filter(z => ad >= z[1] && ad <= z[2] && z[0] !== e.letzt); let s = rnd(0, L.reduce((q, z) => q + z[3], 0)); for (const z of L) if ((s -= z[3]) <= 0) return z[0]; return A.zug[0][0]; }
function rangerTick(e, A, d, ad, L, R) {
  const wut = e.hp < e.max * .5, eile = (wut ? .8 : 1) * (e.eile || 1); if (e.weich > 0) e.weich--; const W_ = e.x + e.f * 50;
  if (wut && !e.rief && e.st !== 'auftritt') { e.rief = 1; sag(A.name + ':', A.wut); G.fx.push({ k: 'ring', x: e.x, y: e.y - 50, c: A.g, R: 120, t: 0, T: 22 }); wackel(6); Ton.spiel('kraft'); }
  if (e.st === 'auftritt') { falle(e); if (e.boden && !e.land) { e.land = 1; e.t = 0; wackel(9); Ton.spiel('wumms'); staub(e.x, e.y, 14); G.fx.push({ k: 'ring', x: e.x, y: e.y - 8, c: A.g, R: 90, t: 0, T: 18, flach: 1 }); } if (e.land && e.t === 16) szene(e.k + '_vor', () => { sag(A.name, A.art); e.t = 17; }, { buehne: false }); if (e.land && e.t > 40) { e.st = 'geht'; e.t = 0; e.warte = 20; } e.f = sign(d) || -1; return; }
  if (e.st === 'weh') { falle(e); e.x += e.vx; e.vx *= .86; if (e.t > e.T) { e.st = 'weich'; e.t = 0; e.df = -sign(d) || 1; } }
  else if (e.st === 'weich') { falle(e); e.x += (e.df || 1) * 6.4 * (1 - e.t / 26); if (e.t % 4 === 0) G.fx.push({ k: 'geist', n: blatt(e), r: BILDER[blatt(e)].dash[1], x: e.x, y: e.y, f: e.df || 1, c: A.g, t: 0, T: 12 }); if (e.t > 15) { e.st = 'geht'; e.t = 0; e.warte = e.warte > 0 ? Math.min(e.warte, 14) : 14; e.weich = 150; } }
  else if (e.st === 'geht') {
    e.f = sign(d) || 1; const z = P.st === 'ko' ? -e.f : ad > A.nah ? e.f : ad < A.nah - 40 ? -e.f * .7 : 0; e.vx += (z * A.v * (wut ? 1.15 : 1) - e.vx) * .18; e.x += e.vx; falle(e); e.warte--;
    if (e.k !== 'rost' && !e.weich && P.st === 'schlag' && P.t < 4 && ad < 120 && Math.random() < .4) { e.st = 'weich'; e.t = 0; e.df = -e.f; Ton.spiel('husch'); return; }
    if (e.warte <= 0 && P.st !== 'ko') { const z = rangerZug(e, A, ad); e.letzt = z; e.t = 0; e.eile = 1; e.serie = ''; e.traf = 0; Ton.spiel('warn');
      if (/^[abc]+$/.test(z)) { e.st = 'holt'; e.n = z[0]; e.serie = z.slice(1); } else if (z === 'konter') { e.st = 'konter'; G.fx.push({ k: 'ring', x: e.x, y: e.y - 50, c: '#8ff0ff', R: 60, t: 0, T: 18 }); } else { e.st = 'holt'; e.n = z; } }
  } else if (e.st === 'konter') { falle(e); e.vx = 0; if (e.t > 70) { e.st = 'geht'; e.t = 0; e.warte = 10; } }
  else if (e.st === 'holt') {
    e.vx *= .7; e.x += e.vx; falle(e); if (e.t < 6) e.f = sign(d) || 1; const lang = { kristalle: 30, saege: 34, stich: 30, sprung: 20, sicheln: 26, wirbel: 30, feuer: 34, schritt: 24, splitterregen: 34, strahl: 26 }[e.n]; if (e.t < (lang || A.wind + (e.n === 'c' ? 8 : 0)) * eile) return; const n = e.n; e.t = 0; e.traf = 0; e.st = 'haut'; if (dunkelZug(e, A, d, wut, L, R)) return;
    if (n === 'a' || n === 'b' || n === 'c') { e.vx = e.f * klemm((ad - 50) / 10, 0, 6); Ton.spiel(e.k === 'rost' ? 'schwer' : 'schwung'); hieb(e, n, A.R, A.dick, A.g); if (n === 'c' && (e.k !== 'gift')) { wackel(5); Ton.spiel('wumms'); staub(W_, GY, 8); for (const f of e.k === 'rost' ? [1, -1] : [e.f]) G.shots.push({ k: 'welle', von: 'boese', x: e.x + f * 70, y: GY, vx: f * (wut ? 4 : 3.2), vy: 0, t: 0, T: 70, dmg: A.dmg - 3, c: A.g }); } }
    else if (n === 'kristalle') { const m = wut ? 5 : 3; for (let i = 0; i < m; i++) G.shots.push({ k: 'kristall', von: 'boese', kaputt: 1, x: W_, y: e.y - 84, vx: klemm(d / 50, -5.6, 5.6) + (i - (m - 1) / 2) * 1.15, vy: -5.4 - i % 2, t: 0, T: 170, dmg: 9, c: FARBEN[(i * 3 + e.anim) % 8] }); Ton.spiel('schuss'); }
    else if (n === 'saege') { G.shots.push({ k: 'saege', von: 'boese', x: W_, y: GY - 15, vx: e.f * 5.4, vy: 0, t: 0, T: 170, dmg: 12, L, R }); if (wut) G.shots.push({ k: 'saege', von: 'boese', x: W_, y: GY - 15, vx: e.f * 3.2, vy: 0, t: 0, T: 200, dmg: 12, L, R }); Ton.spiel('schwer'); }
    else if (n === 'sicheln') { for (const y of wut ? [-34, -84] : [-52]) G.shots.push({ k: 'sichel', von: 'boese', x: W_, y: e.y + y, vx: e.f * 7.6, vy: 0, t: 0, T: 118, dmg: 9 }); Ton.spiel('husch'); }
    else if (n === 'stich') { e.vx = e.f * 10.5; Ton.spiel('husch'); hieb(e, 'a', A.R, A.dick, A.g); }
    else if (n === 'sprung') { e.vy = -8.4; e.boden = false; e.vx = klemm(d / 38, -6, 6); Ton.spiel('sprung'); }
    else if (n === 'wirbel') { e.vx = e.f * 2; }
    else if (n === 'feuer') { for (let i = 0; i < (wut ? 4 : 3); i++) G.shots.push({ k: 'glutball', von: 'boese', kaputt: 1, x: W_, y: e.y - 70, vx: e.f * (1.8 + i * 1.5), vy: -3.2 - i * .3, t: 0, T: 180, dmg: 10 }); Ton.spiel('schuss'); }
  } else if (e.st === 'haut') {
    const n = e.n; if (n !== 'sprung') falle(e);
    if (n === 'a' || n === 'b' || n === 'c') { e.x += e.vx; e.vx *= .84; if (e.t < A.hit && !e.traf) e.traf = rangerHieb(e, A, A.dmg + (n === 'c' ? 4 : 0)); if (e.t > A.hit + 5) { if (e.serie) { e.n = e.serie[0]; e.serie = e.serie.slice(1); e.st = 'holt'; e.t = 0; e.eile = .6; } else rangerRuht(e, 1); } }
    else if (n === 'stich') { e.x += e.vx; e.vx *= .95; if (e.t % 2) G.fx.push({ k: 'geist', n: blatt(e), r: BILDER[blatt(e)].a[9], x: e.x, y: e.y, f: e.f, c: A.g, t: 0, T: 12 }); if (!e.traf) e.traf = rangerHieb(e, A, A.dmg + 2, 60, 40); if (e.t > 22) { if (wut && !e.zwei) { e.zwei = 1; e.st = 'holt'; e.t = 8; e.f = sign(d) || 1; Ton.spiel('warn'); } else { e.zwei = 0; rangerRuht(e, 1.1); } } }
    else if (n === 'sprung') { falle(e); e.x += e.vx; if (e.t === 14) hieb(e, 'l', A.R, A.dick, A.g); if (e.vy > 0 && !e.traf) e.traf = rangerHieb(e, A, A.dmg + 2, 74, 40); if (e.boden && e.t > 4) { wackel(5); Ton.spiel('wumms'); staub(e.x, e.y, 9); if (ART[e.k].konter || wut) for (const f of [1, -1]) G.shots.push({ k: 'welle', von: 'boese', x: e.x + f * 26, y: GY, vx: f * 3.6, vy: 0, t: 0, T: 50, dmg: 9, c: A.g }); rangerRuht(e, 1); } }
    else if (n === 'wirbel') { e.vx += (sign(d) * (wut ? 3.6 : 2.8) - e.vx) * .07; e.x += e.vx; if (e.t % 7 === 1) { G.fx.push({ k: 'spur', e, dx: 0, dy: -62, R: 104, a0: 0, a1: 330, sy: .34, th: 16, col: A.g, f: e.t % 14 < 7 ? 1 : -1, t: 0, T: 9 }); Ton.spiel('schwung'); } if (ad < 96 && P.y > e.y - 84 && P.y - 90 < e.y) aua(A.dmg - 3, e.x, 4); if (e.t > 78) rangerRuht(e, 1.7); }
    else if (e.t > 16) rangerRuht(e, .7);
  } else if (e.st === 'ruht') { e.vx *= .8; e.x += e.vx; falle(e); if (e.t > e.T) { e.st = 'geht'; e.t = 0; e.warte = rnd(14, 44) * (wut ? .6 : 1); } }
  e.x = klemm(e.x, L + 26, R - 26);
}
function rangerRuht(e, m) { e.st = 'ruht'; e.t = 0; e.T = ART[e.k].rec * m; e.eile = 1; }
for (const k of ['rost', 'gift', 'blut']) EIGEN[k] = rangerTick;
const ZUGBILD = { kristalle: 'b', saege: 'a', stich: 'a', sicheln: 'c', wirbel: 'a', feuer: 'c' };
function rangerBild(e) {
  const Q = BILDER[blatt(e)], B = Q.knie ? Q : { ...Q, knie: [Q.ko[0], Q.hurt[1], Q.hurt[2], Q.hurt[2]] }, A = ART[e.k], n = B[e.n] ? e.n : ZUGBILD[e.n] || 'a'; if (e.st === 'tot') return e.t < 10 ? B.hurt[0] : e.t < 20 ? B.knie[Math.floor((e.t - 10) / 5)] : zyk(B.knie.slice(2), e.anim, 70);
  if (e.st === 'auftritt') return e.land ? e.t < 14 ? B.knie[1] : zyk(B.idle, e.anim, 62) : B.luft[5]; if (e.st === 'weh') return e.t < 9 ? hin(B.hurt, e.t, 9) : zyk(B.knie.slice(2), e.anim, 60); if (e.st === 'weich') return B.dash[1 + (e.t >> 2) % 2]; if (e.st === 'konter') return SF(B.b, -.35);
  if (e.n === 'sprung' && (e.st === 'holt' || e.st === 'haut')) return e.st === 'holt' ? B.knie[0] : e.t < 12 ? B.luft[Math.min(3, e.t >> 2)] : SF(B.l, Math.min(2, (e.t - 12) * .4));
  if (e.st === 'holt') return SF(B[n], Math.min(0, -1 + e.t / (A.wind * .5 * (e.eile || 1)))); if (e.st === 'haut') return e.n === 'wirbel' ? B.a[4 + (e.t >> 1) % 8] : SF(B[n], Math.min(2, e.t * .6)); if (e.st === 'ruht') return e.n === 'sprung' ? e.t < 16 ? B.knie[1] : zyk(B.idle, e.anim, 54) : SF(B[n], 2 + klemm((e.t - 6) / Math.max(8, e.T - 12), 0, 1) * 2);
  return abs(e.vx) > .5 ? zyk(B.run, e.anim, 100 / A.v) : zyk(B.idle, e.anim, 54);
}
// Geschosse der Ranger: geworfene Kristalle und ein Sägeblatt, das am Rand umkehrt
FLUG2.kristall = s => { s.vy += .2; if (s.y > GY - 8 && grund(s.x)) { s.t = s.T; funken(s.x, GY - 8, s.c, 12, 4); G.fx.push({ k: 'ring', x: s.x, y: GY - 6, c: s.c, R: 34, t: 0, T: 12, flach: 1 }); Ton.spiel('klirrtopf'); if (abs(P.x - s.x) < 30 && P.y > GY - 20) aua(s.dmg, s.x); } };
FLUG2.saege = s => { if ((s.x < s.L + 22 && s.vx < 0 || s.x > s.R - 22 && s.vx > 0)) { if (s.um) s.t = s.T; s.um = 1; s.vx *= -.85; funken(s.x, s.y, '#ffd08a', 10, 4); Ton.spiel('klirr'); } if (s.t % 3 === 0) G.fx.push({ k: 'p', x: s.x - sign(s.vx) * 12, y: GY - 3, vx: -s.vx * .3, vy: rnd(-2.4, -.6), c: wahl(['#ffd08a', '#ff9a4a', '#ffffff']), t: 0, T: 14, g: .12, s: 2 }); if (abs(P.x - s.x) < 23 && P.y > GY - 26) aua(s.dmg, s.x - s.vx * 4); s.x += s.vx; return true; };
MAL2.kristall = s => { C.save(); C.translate(s.x, s.y); kristallBild(C, 0, 0, 6, 12, s.c, s.t * .16); C.restore(); };
MAL2.saege = s => { C.save(); C.translate(R(s.x), R(s.y)); C.rotate(s.x * .09); for (let i = 0; i < 12; i++) { C.save(); C.rotate(i * PI / 6); C.fillStyle = '#d6c8b8'; C.beginPath(); C.moveTo(-4, -11); C.lineTo(5, -17); C.lineTo(4, -10); C.fill(); C.restore(); } for (const [r, c] of [[13, '#2a1c1c'], [12, '#8f7a68'], [8, '#a4542a'], [4, '#4a3230'], [2, '#7af0d0']]) { C.fillStyle = c; C.beginPath(); C.arc(0, 0, r, 0, 7); C.fill(); } C.restore(); };
Object.assign(window.LG, { szene, SZENEN, gelesen, geschichte, szeneWeiter });
