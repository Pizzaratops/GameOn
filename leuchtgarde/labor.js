/* Light Force – Entwickler-Optionen: alles frei wählbar zum Ausprobieren. Nichts davon ändert den Spielstand. */
'use strict';
{ const merke = Ton.merke; Ton.merke = (k, v) => { if (!LAB.an) merke(k, v); }; } // solange die Optionen offen sind, wird nichts gespeichert
Object.assign(LAB, { figur: 'kaya', kolox: 1, level: 1, tab: 'uebung', puppe: true, heil: true, voll: true, ruhig: false, langsam: false, ruest: false, mech: 'hai', gegen: 'hai', gegner: {}, waffe: '' });
const gross1 = s => s.toLowerCase().replace(/(^| )(?!von |im |morgen)(.)/g, (_, a, b) => a + b.toUpperCase());
const LAB_TABS = { uebung: 'Übung', kolox: 'Kolox', mechs: 'Mechs', riesen: 'Riesen', level: 'Level', musik: 'Musik', klang: 'Geräusche', szenen: 'Szenen', bilder: 'Animationen' };
const LAB_SCHALTER = { heil: 'Unverwundbar', voll: 'Kraft immer voll', ruhig: 'Gegner stehen still', langsam: 'Zeitlupe', ruest: 'Rüstung hält ewig' };

function labAn() { // merkt sich den Spielstand, damit er danach unverändert ist
  LAB.alt = { befreit: { ...befreit }, plus: { ...plus }, gelesen: { ...gelesen }, wahl: G.wahl, koop: G.koop, held: G.held }; LAB.an = true; G.koop = false; labor();
}
function labAus() {
  const A = LAB.alt; for (const [o, a] of [[befreit, A.befreit], [plus, A.plus], [gelesen, A.gelesen]]) { for (const k in o) delete o[k]; Object.assign(o, a); } G.wahl = A.wahl; G.koop = A.koop; G.held = A.held; LAB.an = false; LAB.art = LAB.ruf = null; titel();
}

/* ---------- Bausteine ---------- */
const labKnopf = (t, f, an) => { const b = el('button', { className: 'sm', textContent: t, onclick: f }); if (an !== undefined) b.setAttribute('aria-pressed', !!an); return b; };
const labReihe = (name, ...k) => el('div', { className: 'reihe' }, el('b', { textContent: name }), el('div', {}, ...k));
const labWahl = (name, L, jetzt, f) => labReihe(name, ...L.map(([k, t]) => labKnopf(t, () => f(k), k === jetzt)));
const labFiguren = neu => labWahl('Figur', team().map(k => [k, gross1(HELD[k].name)]), LAB.figur, k => { LAB.figur = k; neu(); });
const labSchalter = (neu, L = Object.keys(LAB_SCHALTER)) => labReihe('Schalter', ...L.map(k => labKnopf(LAB_SCHALTER[k], () => { LAB[k] = !LAB[k]; neu(); }, LAB[k])));
const labBild = (n, r, b = 92, h = 62) => klein(b, h, x => { const z = Math.min(1, (b - 4) / r[2], (h - 4) / r[3]); x.translate(b / 2, h / 2); x.scale(z, z); bild(n, r, r[4] - r[2] / 2, r[5] - r[3] / 2, 1, 1, null, x); });
function labKarte(n, name, r, an, f) { const c = klein(92, 62, () => {}), b = el('button', { className: 'karte', onclick: f }, c, el('span', { textContent: name })); b.setAttribute('aria-pressed', !!an); lade(n).then(i => i.decode().catch(() => 0)).then(() => c.replaceWith(labBild(n, r))); return b; }

/* ---------- Menü ---------- */
function labor(tab = LAB.tab) {
  LAB.tab = tab; LAB.art = null; LAB.ruf = 0; const neu = () => labor(), rolle = $('panel').querySelector('.dev')?.scrollTop || 0, gleich = LAB.zuletzt === tab; LAB.zuletzt = tab;
  const inhalt = { uebung: labUebung, kolox: labKolox, mechs: labMechs, riesen: labRiesen, level: labLevel, musik: labMusik, klang: labKlang, szenen: labSzenen, bilder: labBilder }[tab](neu);
  tafel(el('div', { className: 'devkopf' }, el('h2', { textContent: 'Entwickler-Optionen' }), labKnopf('Zum Titel', labAus)), el('div', { className: 'devtabs' }, ...Object.entries(LAB_TABS).map(([k, t]) => labKnopf(t, () => labor(k), k === tab))), el('div', { className: 'dev' }, ...inhalt)); if (gleich) $('panel').querySelector('.dev').scrollTop = rolle;
}
const labUebung = neu => [labFiguren(neu), labWahl('Schauplatz', LEVEL.slice(1).map(L => [L.n, L.n]), LAB.level, n => { LAB.level = n; neu(); }), el('p', { className: 'klein', textContent: LEVEL[LAB.level].name }), ...labGegner(neu), labSchalter(neu), el('p', { className: 'klein', textContent: 'In der Übung öffnet Pause diese Auswahl wieder.' }), el('div', { className: 'row' }, knopf('Übung starten', () => uebung()))];
function labGegner(neu) {
  const L = Object.keys(ART).filter(k => !ART[k].fest), von = f => L.filter(f), zahl = k => LAB.gegner[k] || 0, b = k => labKnopf(ART[k].name[1] === ART[k].name[1].toUpperCase() ? gross1(ART[k].name) + (k === 'bann' ? ' im Bann' : '') + (zahl(k) ? ' ✓' : '') : ART[k].name + (zahl(k) ? ' × ' + zahl(k) : ''), () => { if (ART[k].ranger) { const an = zahl(k); for (const q in ART) if (ART[q].ranger) delete LAB.gegner[q]; if (!an) LAB.gegner[k] = 1; } else LAB.gegner[k] = (zahl(k) + 1) % 5; neu(); }, zahl(k));
  return [labReihe('Puppe', labKnopf('Trainingspuppe', () => { LAB.puppe = !LAB.puppe; neu(); }, LAB.puppe)), labReihe('Tiefsee', ...von(k => !ART[k].ranger && !(ART[k].tier > 1)).map(b)), labReihe('Glutwüste', ...von(k => ART[k].tier === 2).map(b)), labReihe('Prisma', ...von(k => ART[k].tier === 3).map(b)), labReihe('Amt', ...von(k => ART[k].tier === 4).map(b)), labReihe('Ranger', ...von(k => ART[k].ranger).map(b)),
    labWahl('Waffe', [['', 'Keine'], ...Object.keys(WAFFE).map(k => [k, WAFFE[k].name])], LAB.waffe, k => { LAB.waffe = k; neu(); })];
}
const labKolox = neu => [el('div', { className: 'karten' }, ...LEVEL.slice(1).map(L => labKarte(L.boss, BOSSE[L.boss].kurz, BILDER[L.boss].frei[1], LAB.kolox === L.n, () => { LAB.kolox = L.n; neu(); }))), labFiguren(neu), labSchalter(neu),
  el('div', { className: 'row' }, knopf(BOSSE[LEVEL[LAB.kolox].boss].kurz + ' rufen', () => { LAB.ruf = LAB.kolox; uebung(true); }), knopf('Als Boss bekämpfen', () => labStart(LAB.kolox, KAMPF_BOSS), 1))];
const labMechs = neu => { const n = MECHKOLOX.indexOf(LAB.mech) + 1, name = k => BOSSE[k].kurz; return [el('div', { className: 'karten' }, ...MECHKOLOX.map(k => labKarte('m_' + k, name(k), BILDER['m_' + k].win[1], LAB.mech === k, () => { LAB.mech = k; neu(); }))), el('p', { className: 'klein', textContent: `${MECH[LAB.mech].art}: ${MECH[LAB.mech].wort}. Kraft: ${MECH[LAB.mech].kraft}.` }),
  labWahl('Gegen', MECHKOLOX.map(k => [k, 'Schatten-' + name(k)]), LAB.gegen, k => { LAB.gegen = k; neu(); }), labSchalter(neu), el('div', { className: 'row' }, knopf('Extra-Level ' + n, () => { LAB.art = 'mech'; mechStart(n); }), knopf('Duell gegen Schatten-' + name(LAB.gegen), () => { LAB.art = 'mech'; mechStart(n, true, { gegen: LAB.gegen }); }, 1))]; };
const labRiesen = neu => [labSchalter(neu, ['heil', 'voll', 'langsam']), el('div', { className: 'karten gross' }, ...Object.keys(DU).map(Number).flatMap(r => [labKarte(DU[r].a, DU[r].kurz + ': Zusammenbau und Duell', BILDER[DU[r].a].idle[0], false, () => labDuell(r, false)), labKarte(DU[r].b, 'Direkt gegen ' + gross1(DU[r].feind), BILDER[DU[r].b].idle[0], false, () => labDuell(r, true))]))];
const labLevel = neu => { const L = LEVEL[LAB.level]; return [labWahl('Level', LEVEL.slice(1).map(L => [L.n, L.n]), LAB.level, n => { LAB.level = n; neu(); }), el('p', { textContent: `Level ${L.n}: ${L.name}` }), labFiguren(neu), labSchalter(neu), el('div', { className: 'row' }, knopf('Von Anfang an', () => labStart(L.n, -1)), ...L.KAMPF.map((_, i) => knopf('Kampf ' + (i + 1), () => labStart(L.n, i), 1)), knopf('Boss ' + BOSSE[L.boss].kurz, () => labStart(L.n, KAMPF_BOSS), 1))]; };

/* ---------- Musik, Geräusche, Szenen ---------- */
const LAB_LIEDER = () => { const e = (k, t) => [k, t]; return [['Rahmen', [e('titel', 'Titelbild'), e('sieg', 'Level geschafft'), e('bau', 'Riese wird gebaut'), e('ende', 'Schluss')]], ['Level', LEVEL.slice(1).map(L => e(L.musik, `${L.n} ${L.name}`))], ['Kolox', LEVEL.slice(1).map(L => e(L.bossmusik, BOSSE[L.boss].kurz))], ['Ranger', ['rost', 'gift', 'blut', 'spiegel', 'bann', 'obsidian', 'grau', 'neun', 'sach', 'anwalt', 'morgen', 'mieter', 'fleck', 'monster', 'ersatz', 'kasse'].map(k => e('r_' + k, k === 'bann' ? 'Blutrot im Bann' : gross1(ART[k].name)))], ['Riesen', [e('g_grimm', 'Grimmschlund'), e('g_duerr', 'Dürrmahr'), e('g_umbra', 'Umbragor'), e('g_amt', 'Das Amt')]]]; };
function labMusik(neu) {
  const G_ = LAB_LIEDER(), alle = G_.flatMap(g => g[1]), jetzt = Ton.S.musik ? Ton.lied : null, i = alle.findIndex(l => l[0] === jetzt), spiel = k => { if (!Ton.S.musik) { Ton.musik(null); $('bMusik').onclick(); } Ton.musik(k); neu(); }, s = LIEDER[jetzt];
  return [el('div', { className: 'spieler' }, labKnopf('◀', () => spiel(alle[(Math.max(i, 0) + alle.length - 1) % alle.length][0])), el('p', { textContent: i < 0 ? 'Gerade spielt nichts' : `${i + 1} von ${alle.length}: ${alle[i][1]}, Tempo ${s.bpm}` }), labKnopf('▶', () => spiel(alle[(i + 1) % alle.length][0])), labKnopf('Stopp', () => { Ton.musik(null); neu(); })), ...G_.map(([n, L]) => labWahl(n, L, jetzt, spiel))];
}
const labKlang = () => [labReihe('Antippen', ...Ton.klaenge.map(k => labKnopf(k[0].toUpperCase() + k.slice(1), () => { if (!Ton.S.ton) $('bTon').onclick(); Ton.spiel(k); })))];
const labSzenen = () => [1, 2, 3, 4, 5].map(r => labReihe('Region ' + r, ...Object.keys(SZENEN).filter(k => region(SZENEN[k].level || 1) === r).map(k => labKnopf(SZENEN[k].titel, () => mitBildern(szeneBilder(k), () => szene(k, () => { Ton.musik('titel'); labor(); }, { nochmal: true }))))));

/* ---------- Animationen ---------- */
function labBilder(neu) {
  const L = [['Figuren', team()], ['Ranger', ['obsidian', 'grau', 'neun', 'sach', 'anwalt', 'morgen', 'mieter', 'fleck', 'monster', 'ersatz', 'kasse']], ['Kolox', LEVEL.slice(1).map(l => l.boss)], ...SATZ.slice(1).map((z, i) => ['Rüstung ' + (i + 1), TEAM.map(k => k + z).filter(k => BILDER[k])]), ['Mechs', MECHKOLOX.map(k => 'm_' + k)], ['Schatten', MECHKOLOX.map(k => 's_' + k)], ['Riesen', Object.keys(DU).flatMap(r => [DU[r].a, DU[r].b])], ['Gegner', ['fahl', 'stecher', 'schleuder', 'wirbler', 'brecher', 'qualle', 'tiere', 'tiere2', 'tiere3', 'tiere4']]], name = k => /^[ms]_/.test(k) ? BOSSE[k.slice(2)].kurz : /_[rwqfh]$/.test(k) ? gross1(HELD[k.slice(0, -2)].name) : HELD[k] ? gross1(HELD[k].name) : BOSSE[k] ? BOSSE[k].kurz : ART[k] ? (ART[k].ranger ? gross1(ART[k].name) : ART[k].name) : { tiere: 'Tiere der Tiefsee', tiere2: 'Tiere der Wüste', tiere3: 'Tiere des Prismas', tiere4: 'Wesen des Amts' }[k] || gross1(k === 'grimm' ? DU[1].feind : k === 'duerr' ? DU[2].feind : k === 'dasamt' ? DU[4].feind : k);
  const k = LAB.blatt ||= 'kaya', B = BILDER[k], P_ = LAB.pose = B[LAB.pose] ? LAB.pose : Object.keys(B)[0], F = Array.isArray(B[P_][0]) ? B[P_] : [B[P_]], c = klein(230, 190, () => {}), x = c.getContext('2d'), tempo = LAB.tempo ||= 10; let i = 0; c.className = 'buehne';
  lade(k).then(() => { const mal = () => { const r = F[i++ % F.length], z = Math.min(1.5, 220 / Math.max(...F.map(r => r[2])), 180 / Math.max(...F.map(r => r[3]))); x.setTransform(HD, 0, 0, HD, 0, 0); x.clearRect(0, 0, 230, 190); x.translate(115, 5 + z * Math.max(...F.map(r => r[5]))); x.scale(z, z); zb(x, IMG[k], r[0], r[1], r[2], r[3], -r[4], -r[5], r[2], r[3]); }; mal(); const u = setInterval(() => c.isConnected ? mal() : clearInterval(u), 1000 / tempo); });
  return [c, el('p', { className: 'klein', textContent: `${name(k)}, ${P_}: ${F.length} ${F.length === 1 ? 'Bild' : 'Bilder'}` }), labWahl('Bewegung', Object.keys(B).map(p => [p, p]), P_, p => { LAB.pose = p; neu(); }), labWahl('Tempo', [[4, 'langsam'], [10, 'normal'], [20, 'schnell']], tempo, t => { LAB.tempo = t; neu(); }), ...L.map(([n, K]) => labWahl(n, K.map(q => [q, name(q)]), k, q => { LAB.blatt = q; neu(); }))];
}

/* ---------- Starten ---------- */
const KAMPF_BOSS = 99, labLaden = (L, f) => mitBildern([...new Set(L)], f);
function labStart(n, kampf) { // Level ab Anfang, ab einem Kampf oder direkt beim Boss
  ebene(n); LAB.art = 'level'; LAB.ruf = 0; if (kampf < 0) return start(LAB.figur); const i = Math.min(kampf, KAMPF.length); G.stand = { x: kampf === KAMPF_BOSS ? BOSSX + 100 : KAMPF[i].x + 180, welle: 0, kampf: i, zeit: 0, besiegt: 0, ko: 0, energie: 50, waffe: null }; start(LAB.figur, 1);
}
function labDuell(r, direkt) { LAB.art = 'duell'; duellStart(direkt, r); }
function uebung(nurRuf) { // ein leerer Kampfplatz ohne Wellen, Fallen und Endgegner
  const n = nurRuf ? LAB.kolox : LAB.level; labLaden([...brauchtLevel(n), ...(LAB.ruf ? [LEVEL[LAB.ruf].boss] : []), ...TEAM.map(k => k + '_r'), ...labGegnerBilder()], () => {
    ebene(n); LAB.art = 'uebung'; LAB.nurRuf = nurRuf; los_geht(LAB.figur, 0, { energie: LAB.voll || LAB.ruf ? 300 : 50, waffe: null }); const x = KAMPF[0].x; Object.assign(G, { cut: null, lock: [x, x + W], kampf: KAMPF_BOSS, lose: [], dinge: [], gefahr: [], feder: [], camx: x }); G.plat = G.plat.filter(p => !p.licht && !p.morsch && !p.m); P.x = P.safe = x + 130;
    if (nurRuf) for (const [k, dx] of [['fahl', 250], ['stecher', 330], ['fahl', 400]]) labNeu(k, x + dx).ruhig = true; else labAufstellen(); sag('Übung', nurRuf ? (touch ? 'Die Taste Kolox ruft ihn' : 'B ruft den Kolox') : 'Pause öffnet die Einstellungen');
  });
}
const labGegnerBilder = () => Object.keys(LAB.gegner).filter(k => LAB.gegner[k] && !ART[k].tier).map(k => ART[k].sheet || k).filter(k => BILDER[k]);
function labNeu(k, x) { const e = neuerGegner(k, x, ART[k].flug ? 90 : GY); e.da = true; return e; }
function labAufstellen() { // Puppe, Waffe und gewählte Gegner auf den Platz stellen
  const x = G.lock[0]; let i = 0; LAB.summe = LAB.letzter = LAB.pauseT = 0; G.foes = []; G.shots = []; G.waffe = LAB.waffe ? { f: LAB.waffe, stufe: 3 } : null; G.perle = G.waffe ? { x: P.x, y: P.y - 150, t: 0 } : null;
  if (LAB.puppe) { const e = labNeu('fahl', x + 260); e.puppe = 1; e.hp = e.max = 1e6; }
  for (const k in LAB.gegner) for (let q = 0; q < LAB.gegner[k]; q++) { const e = labNeu(k, x + 300 + (i++ * 47) % 150); if (ART[k].ranger) { rangerKommt(e); } }
}
function uebungTafel() { // Pause in der Übung
  const neu = () => uebungTafel(), rolle = $('panel').querySelector('.dev')?.scrollTop || 0, los_ = () => labLaden([...labGegnerBilder(), LAB.figur], () => { weiter(); if (G.cut) return; if (G.held !== LAB.figur) { G.held = P.held = LAB.figur; G.hp[G.held] = 100; P.st = 'frei'; wer(); } if (!LAB.nurRuf) { Ton.musik(V.musik); labAufstellen(); } });
  tafel(el('div', { className: 'devkopf' }, el('h2', { textContent: 'Übung' }), labKnopf('Zum Menü', () => { G.pausiert = false; Ton.halt(false); titel(); })), el('div', { className: 'dev' }, labFiguren(neu), ...(LAB.nurRuf ? [] : labGegner(neu)), labSchalter(neu)), el('div', { className: 'row' }, knopf('Weiter', weiter), knopf('Neu aufstellen', los_, 1))); $('panel').querySelector('.dev').scrollTop = rolle;
}
function labTick() { // läuft bei offenen Optionen in jedem Schritt mit
  if (LAB.voll || LAB.ruf) G.energie = 300; if (LAB.ruest && G.panzer) G.panzer.t = PANZERZEIT; if (G.mech) return; if (G.duell) { if (LAB.heil && D.ph === 'kampf') D.A.hp = D.A.max; return; }
  if (LAB.heil) for (const k in G.hp) if (G.hp[k] > 0) G.hp[k] = 100; if (LAB.art !== 'uebung' || G.cut) return;
  if (LAB.nurRuf && !G.foes.some(e => e.st !== 'tot') && --LAB.pauseT < 0) { LAB.pauseT = 60; for (const dx of [250, 330, 400]) labNeu(dx === 330 ? 'stecher' : 'fahl', G.lock[0] + dx).ruhig = true; }
  const e = G.foes.find(e => e.puppe); if (!e) return; const v = e.max - e.hp; if (v > .5) { LAB.letzter = v; LAB.summe = (LAB.pauseT > 0 ? LAB.summe : 0) + v; LAB.pauseT = 100; e.hp = e.max; } else if (LAB.pauseT > 0) LAB.pauseT--;
}
const labText = () => LAB.art === 'uebung' && LAB.summe ? `Letzter Treffer ${Math.round(LAB.letzter)}, Serie ${Math.round(LAB.summe)} Schaden` : '';
Object.assign(window.LG, { LAB, labor, labAn, labAus, uebung, labStart, labDuell, uebungTafel });
