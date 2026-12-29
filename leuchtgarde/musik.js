/* Light Force – die Stücke. Eigene Kompositionen als Noten, gespielt von audio.js.
   Kopfzeile: Name, Tonleiter, Grundton (MIDI), Tempo, Stufen je Takt, Führung, zweite Führung, Trommeln, Bass, Gitarre, Fläche, Begleitfigur.
   Darunter die Melodie, je Takt 16 (oder 12, 14) Schritte: Ziffer = Leiterton über dem Akkordgrund, a b c = darunter, - hält, . schweigt, =n wiederholt Takt n über dem neuen Akkord. */
'use strict';
const NOTEN = `
titel harm 38 76 00530514 chor glocke herz lang - streich glocken
0-------4------- 5---4---2------- 4-------6---4--- 2-------1---0--- =1 0---2---4---7--- 6-------4---2--- 0---------------
sieg moll 45 84 0503 geige glocke leer lang - chor glocken
0-----2-4------- 4---2---0------- 2-----1-0------- 4-------2-------
bau harm 40 104 00550344 horn chor schlacht acht - chor -
0---0-0-4------- 0---0-0-7------- 2---1-0-4------- 7---6---4------- 0---0-0-4------- 2-----4-7------- 0-2-4---4-2-4--- 4-------4-6-7---
ende moll 38 66 05320534 geige chor leer lang - streich harfe
4-------2---0--- 4-----5-4------- 2-------1---0--- 0-------4------- 7-------6---4--- 4-----2-0------- 2-------4---7--- 4---------------

stadt moll 40 104 00530064 glocke chor ritual puls - chor harfe
0---..4-2---..1- 0-------4------- 4---..2-0------- 2-------1---0--- 7---..4-5---4--- 2---4---7------- 4---..2-1---..0- 2---1---0-------
wald lokr 38 112 01006150 spieluhr geige ritual kriech - streich harfe
0-2-4--.2-4-6--. 4---2---0------- 0-2-4--.6-4-2--. 4-------b------- 2-4-2--.0------- 4---5---4-2-0--- 0---2---4------- 2-------0-------
eis harm 45 96 00354304 spieluhr chor leer lang - streich glocken
7-----4-2-----4- 0-------.------- 4-----2-0-----2- 4---------2-0--- 2---4---7---6--- 4-------0------- 7---4---2---1--- 2-------4-------
wrack moll 43 92 00350164 orgel horn seemann seemann - orgel -
0--2--4--2-- 4-----0----- 7--6--4--2-- 4--------... 2--2--4--2-- 0--2--4----- 4--2--0--2-- 4-----6-----
vulkan phryg 40 134 00100156 horn chor jagd galopp x.xxx.xxx.xxx.xx chor -
0---0-1-2---0--- 0-------b------- 4---2-1-0---2--- 0--------------- 4---4-5-4---2--- 4---2---0------- 2---4---7---4--- 4-------2---0---
wueste doppel 40 102 00010651 oboe chor ritual kriech - drone harfe
0---1-2-1-0-a-0- 0------------... 4---5-4-2---1--- 0-1-0-------2--- 7---6-4-5-4-2--- 4-------2---0--- 2-3-2-0-0------- 4---2---0-------
tempel doppel 37 88 00110010 chor oboe opfer lang - chor glocken
0-------1------- 0-------------.. 2---1---0------- 4--------------- 4-------5---4--- 2---1---0------- 0---2---4---2--- 0---------------
schlucht moll 45 126 00635064 geige horn jagd galopp - streich -
0-----2-4---2--- 7-------4------- 4-----2-0---2--- 4-------0------- 2-----4-7---6--- 7---4---2---0--- 0-2-4---4-2-0--- 2-------4---6---
mine phryg 37 112 00010060 cembalo horn amboss maschine x..x..x.....x..x drone -
0-0---2-0-0---1- 0-0---4---2-0--- 0-0---2-4-4---2- 2---1---0------- 4-4---5-4-4---2- 0-2-4---2-1-0--- 2-2---4-2-2---0- 0-------0-0-----
festung harm 38 116 00430544 orgel chor marsch acht - orgel -
0---0-2-4---2--- 7-----6-4------- 2---2-4-7---4--- 4-----2-0------- 0---2-4-7---4--- 4-----5-4---2--- 2---4---2---0--- 4---6---4-------
scherben ungar 41 108 00140350 glocke geige leer puls - chor harfe
4-----2-0------- 0---2---4------- 4-----2-0---1--- 2---4---6------- 7-----4-2------- 4---2---0------- 0-----2-4---5--- 4---------------
bruecken moll 43 122 05260534 geige glocke jagd puls - streich harfe
4---7---4---2--- 2-------4------- 4---2---0---2--- 4------------... 7---4---5---4--- 2---4---7------- 4---2---0---2--- 4---2---4---6---
spiegel harm 45 138 00430544 spieluhr orgel walzer walzer - streich -
7---4---2--- 4-------0--- 2---4---7--- 6---4---2--- 4---2---0--- 2-------4--- 4---2---1--- 0-----------
sturm lokr 38 146 00300156 synth chor sturm acht x.x.x.xxx.x.x.xx streich -
0-2-4---4-2-0--- 0-2-6---4------- 4---2-0-2---4--- 0-------b------- 7---6-4-6---4--- 4---2---0-2-4--- 2-4-2-0-4---2--- 0-------4-------
herz harm 36 98 00550344 chor glocke herz puls - chor glocken
0-------4---2--- 0-----------b--- 2-------4---5--- 4--------------- 7-------6---4--- 2---4---2---0--- 4-------2-----0- 4-------6-------
amt lokr 41 92 00130054 cembalo oboe ritual kriech - drone spieluhr
0-.-0-.-2-1-0--- 0-.-0-.-4---2--- 3-2-1-0-2------- 1---0---a---0--- 0-.-0-.-2-1-0--- 4-.-4-.-6-5-4--- 3-2-1-2-0---2--- 1-------0------.

k_hammrak moll 40 148 00530056 horn geige hart galopp x.xxx.xxx.xxx.xx chor -
0-0-4---2---0--- 0-0-7---4------- 4-4-2---0---2--- 4-------2---0--- =1 7-7-6---4---2--- 4-4-5---4---2--- 2---4---4-2-0---
k_fangor lokr 38 160 00100010 synth horn sturm acht x..x..x.x..x..x. drone -
0--0--1-0--0--4- 0--0--4-2------- 2--2--4-2--2--0- 0---1---0------- 4--4--6-4--4--2- 0--2--4-6------- 4--4--2-0--0--2- 2---1---0-------
k_narvox harm 45 142 00430454 geige spieluhr jagd puls x...x.x.x...x.x. streich harfe
4-2-0-2-4---7--- 6---4---2------- 2-4-7-4-2---0--- 4------------... 7-4-2-4-7---4--- 2-4-2-0-2---4--- 0-2-4-2-7---4--- 4---6---4-------
k_krabrok moll 43 132 00300643 orgel horn seemann seemann seemann orgel -
0--0--4--2-- 4-----2--0-- 4--4--2--0-- 2-----0----- 7--7--4--2-- 4--2--0--2-- 4--4--5--4-- 2-----0-----
k_mantaris phryg 36 156 00110651 chor synth metall galopp x.xxx.xxx.xxx.xx chor -
0-------1---0--- 4-------2---0--- 4---2---0------- 2-------4------- 7-------4---5--- 4---2---1---0--- 2-------4---2--- 4-------0-------
k_skorvax doppel 40 144 00100151 oboe synth ritual galopp x.xxx.x.x.xxx.x. drone -
0-1-2-1-0-1-0-a- 0---2---4------- 2-1-0-1-2---4--- 0------------... 4-5-7-5-4-5-4-2- 2---1---0---2--- 4-2-1-2-0---1--- 2-1-0-----------
k_kobrion doppel 37 136 00010651 geige oboe taumel taumel - drone harfe
0---1-0-a-0--- 2---4-2-1-0--- 0---1-2-4-5--- 4-----2---0--- 7---5-4-5-4--- 2---4-----4--- 4---2-1-2-0--- 2---1---0-----
k_geyrax moll 45 154 00650634 horn geige hart acht x.x.xxx.x.x.xxx. streich -
0---4---7---4--- 2-4-2-0-4------- 0---2---4---2--- 4------------... 7---6---4---2--- 4-2-0-2-4------- 2---4---7---4--- 4---2---4---6---
k_skarabor phryg 37 128 00001000 cembalo chor amboss maschine x.xx..x.x.xx..x. drone -
0-0-0-1-0-0-0-2- 0-0-4-2-1-0----. 4-4-4-5-4-4-2-1- 0-------0------- 2-2-2-4-2-2-0-0- 7-7-4-4-2-2-1-1- 0-2-1-0-4-2-1-0- 0-0-----0-0-----
k_panzorr harm 38 150 00440354 orgel horn metall acht x...x.xxx...x.xx orgel -
0-0-2-0-4---2--- 7---6---4---2--- 4-4-2-4-7---4--- 2---4---6------- =1 4---2---0-2-4--- 2-2-4-2-5---4--- 4---6---4-------
k_cervox ungar 41 146 00400414 horn glocke jagd galopp x..xx..xx..xx..x chor -
0---2-3-4---2--- 7---5---4------- 4---2-0-2---4--- 2---1---0------- 4---4-5-7---4--- 2---4---7------- 4---2---0---2--- 4---6---4-------
k_libellor lokr 44 168 00130150 synth spieluhr sturm acht - streich harfe
0-2-4-2-6-4-2-0- 4---2---0------- 4-2-4-2-0-2-4--- 2---4---7------- 7-6-4-6-4-2-0-2- 4---5---4---2--- 0-2-4-6-4---2--- 0---4---0-------
k_chamyx harm 40 124 04010354 cembalo spieluhr taumel taumel x..x...x..x... streich -
0-4-2---1-0--- 2-4-6---4----- 4-2-0---2-4--- 4-5-4---2-0--- 7-4-2---4-2--- 0-2-4---7----- 4-2-1---0-2--- 4-------6-----
k_ursaro moll 36 118 00300530 horn chor schlepp kriech x.....x.x....... chor -
0-----0-2---0--- 4-------0------- 4-----4-2---0--- 0-------b------- 7-----7-4---2--- 2---4---7------- 4-----2-0---2--- 0---------------
k_strigara harm 42 158 00530414 chor geige metall puls x.xxx...x.xxx... streich glocken
4---2---0---2--- 4-------7------- 2---4---5---4--- 2---1---0------- 7---6---4---6--- 4---2---4------- 2---4---7---5--- 4---6---4---2---
post phryg 38 108 00130064 oboe spieluhr ritual puls - orgel cembalo
0-0-..0-1---0--- 4-4-..4-5---4--- 2-1-0---a---0--- 1-------------.. 0-0-..0-4---5--- 7-6-4---2------- 1-2-1---0---a--- 0-------------..
k_skolendor phryg 36 160 01000156 horn cembalo schlacht galopp xxx.xxx.xxx.xx.x orgel -
0-1-0-a-0-1-4--- 5-4-1-0-1---0--- 0-1-4-5-7---5--- 4---1---0------- 7-5-4-5-7---8--- 7-5-4-1-4------- 0-1-0-4-5-4-1--- 0---a---0---0---
k_falenor lokr 43 150 00650134 cembalo chor hart galopp x..x.xx.x..x.xxx orgel spieluhr
0-0-2-0-4---2--- 6-6-4-2-1---0--- 0-2-4-6-7---6--- 4---2-1-0------- 2-2-4-2-6---4--- 7-6-4-2-4------- 0-0-2-0-4-6-7--- 6---4---1---0---

r_rost phryg 36 126 00100060 synth horn maschine maschine x..xx.x...x.x.x. drone -
0--0..1-0--0..4- 0--0..2-1---0--- 2--2..4-2--2..0- 0-0-0---0------- 4--4..5-4--4..2- 0--2--4-2---0--- 4--4..2-0--0..2- 2---1---0-------
r_gift lokr 42 152 00100650 oboe spieluhr jagd kriech - drone harfe
0-1-0-a-0-2-4--- 6---4---2-0----- 2-3-2-0-2-4-2--- 0---4---0------- 4-5-4-2-4-6-7--- 6-4-2---4------- 2-1-0-2-4---2--- 0------------...
r_blut harm 38 138 00530514 geige horn marsch galopp x...x.xxx...x.xx streich -
0-----4-5---4--- 2---4---7------- 4-----2-0---2--- 4---2---1---0--- 7-----6-4---2--- 4---5---4---2--- 0-----2-4---7--- 4-------6-------
r_spiegel ungar 45 144 00140014 spieluhr cembalo taumel taumel - streich -
0-2-4-7-4-2-0- 4---2---0----- 4-2-0-2-4-7-4- 2---4---6----- 7-4-2-0-2-4-7- 4---7---4----- 0-2-4-2-0-2-4- 6---4---2-----
r_bann harm 37 146 00510543 chor geige hart galopp x.xxx.x.x.xxx.x. chor -
4-----2-0------- 7---6---4------- 2-----4-5---4--- 2---4---0------- 7-----4-2---4--- 4---2---0------- 4-----6-4---2--- 0---2---4-------
r_obsidian ungar 36 134 00100454 orgel chor schlacht puls x..x..x.x.x.x... chor glocken
0-------3---2--- 4-------2---0--- 0---2---4---5--- 4------------... 7-------5---4--- 4---6---7------- 2---4---5---7--- 6-------4-------
r_neun harm 46 138 00350344 spieluhr geige hart galopp x.x.x.xxx.x.x.xx streich glocken
0-2-4-2-6---4--- 7-6-4-2-1---0--- 0-2-4-7-9---7--- 6---4---2------- 4-4-2-4-7---6--- 2-1-0-1-2------- 0-2-4-2-6-7-9--- 7---4---1---0---
stube lokr 40 96 00230051 spieluhr cembalo ritual puls - orgel oboe
0---4-0---4-3--- 0---4-0---5-4--- 7---5-4---3-1--- 0-----a---0----- 0---4-0---4-3--- 1---5-4---7-8--- 7-5-4-3-1---a--- 0-------------..
k_tintaron doppel 35 146 01000144 orgel horn schlacht maschine x.xxx.xxx.xxx.x. streich -
0---1-4---5-4--- 1-0-a-0-1------- 4---5-7---8-7--- 5-4-1-4-0------- 7-7-8-7-5---4--- 5-5-7-5-4---1--- 0-1-4-5-7-5-4-1- 0-------a---0---
r_sach harm 41 126 00230054 cembalo geige hart puls x..xx..xx..xx.xx streich glocken
0-0-2-3-4---3--- 2-2-3-4-5---4--- 7-6-5-4-3---2--- 1---2---0------- 4-4-5-6-7---6--- 5-5-4-3-2---1--- 0-2-4-6-7---9--- 8---6---7-------
r_grau phryg 39 124 00110054 oboe cembalo amboss maschine x...x...x.x.x... orgel -
0-.-0-.-0-1-0--- 4-.-4-.-4-5-4--- 2-1-0-1-2---4--- 1-------0------- 7-.-7-.-7-5-4--- 4-2-4-5-4---2--- 0-1-2-4-5---4--- 2---1---0-------

g_grimm phryg 38 112 00100651 horn chor schlacht lang x.....x.x...x... chor -
0-------0-1-0--- 4-------2------- 2-------2-1-0--- 0-------4------- 7-------7-5-4--- 4---2---0------- 0---2---4---7--- 4---2---0-------
g_duerr doppel 36 120 00110651 oboe chor schlacht galopp x..x..x...x.x... chor -
0---1-2-1---0--- 4-------5---4--- 0---2-4-2---0--- 2-------0------- 7---5-4-5---4--- 4---2---4------- 2---4---4-2-0--- 2---1---0-------
g_umbra ungar 33 128 00540314 chor orgel metall puls x.x.x.xxx.x.x.xx orgel glocken
0-------4------- 5---4---3---2--- 2-------4---7--- 6-------4------- 7-------6---4--- 4---2---0---2--- 0-------4---5--- 7---6---4-------
`;

const LEITER = { moll: [0, 2, 3, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], phryg: [0, 1, 3, 5, 7, 8, 10], doppel: [0, 1, 4, 5, 7, 8, 10], lokr: [0, 1, 3, 5, 6, 8, 10], ungar: [0, 2, 3, 6, 7, 8, 11] };
// Trommeln: k große Trommel, p Pauke, s kleine Trommel, m Metall, h Becken
const TROMMELN = {
  leer: { k: 'x...............' }, herz: { k: 'x..x............', p: '............x...' },
  ritual: { p: 'x..x..x.x..x..x.', k: 'x.......x.......', h: '..x...x...x...x.' }, opfer: { p: 'x.......x..x....', m: '............x...' },
  marsch: { k: 'x.......x.......', s: '....x..x....x.xx', p: 'x.........x.....' }, jagd: { k: 'x..x..x.x..x..x.', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' },
  amboss: { k: 'x.......x.......', m: 'x..x..x...x.x...', p: '....x.......x...' }, maschine: { k: 'x.x.....x.x.....', s: '....x.......x...', m: '..x..x....x..x..' },
  schlepp: { k: 'x.....x.........', s: '........x.......', p: '............x.xx', h: 'x...x...x...x...' }, schlacht: { p: 'x..x..x.x.x.x...', k: 'x.......x.......', s: '....x.......x..x', m: 'x...............' },
  hart: { k: 'x..x..x...x..x..', s: '....x.......x...', h: 'x.x.x.x.x.x.x.x.' }, metall: { k: 'x.xxx.xxx.xxx.xx', s: '....x.......x...', h: 'x...x...x...x...' },
  sturm: { k: 'x.x.x.x.x.x.x.x.', s: '..x...x...x...x.', h: 'x...x...x...x...', p: '..............xx' },
  walzer: { k: 'x...........', h: '....x...x...', p: 'x.........x.' }, seemann: { p: 'x.....x..x..', k: 'x.....x.....', s: '......x.....', h: '...x.....x..' }, taumel: { k: 'x.....x...x...', s: '....x.......x.', h: 'x.x.x.x.x.x.x.' }
};
// Bass in Halbtönen über dem Akkordgrund: o Oktave, 7 Quinte, 1 Halbton darüber; der Ton hält bis zum nächsten
const BAESSE = { lang: '0...............', acht: '0.0.0.0.0.0.0.0.', galopp: '0.000.000.000.o0', puls: '0..0..0.0..0..o.', kriech: '0.....0.1.....0.', maschine: '0.0..0..0.0..0o.', walzer: '0...7...7...', seemann: '0.....7..o..', taumel: '0...0.7...o...' };

const LIEDER = {};
for (const block of NOTEN.trim().split('\n').filter(Boolean).reduce((a, z) => { /^[a-z_]+ [a-z]+ \d+ \d+ /.test(z) ? a.push([z, '']) : a.at(-1)[1] += ' ' + z; return a; }, [])) {
  const [name, art, g, bpm, stufen, l1, l2, tr, bass, git, flaeche, arp] = block[0].split(' '), B = [];
  for (const x of block[1].trim().split(' ')) B.push(x[0] === '=' ? B[x[1] - 1] : x);
  const L = LEITER[art], n = B[0].length, ton = s => +g + 12 * Math.floor(s / 7) + L[((s % 7) + 7) % 7], M = []; let vor = 14; // die Melodie beginnt zwei Oktaven über dem Grundton
  B.forEach((b, i) => { // jeder Takt rückt in die Oktave, die am nächsten an der Melodie liegt
    const st = +stufen[i % stufen.length], T = []; for (let q = 0; q < n; q++) { const c = b[q]; if (c === '-' || c === '.') continue; let l = 1; while (b[q + l] === '-') l++; T.push([q, 'abc'.includes(c) ? -1 - 'abc'.indexOf(c) : +c, l]); }
    const m = T.reduce((a, t) => a + t[1], 0) / T.length + st, weg = o => Math.abs(T[0][1] + st + o - vor) + .7 * Math.abs(m + o - 16), o = [0, 7, 14, 21].sort((a, b) => weg(a) - weg(b))[0]; vor = T.at(-1)[1] + st + o; M.push(T.map(([q, s, l]) => [q, s + st + o, l]));
  });
  LIEDER[name] = { name, bpm: +bpm, n, takte: B.length, M, ton, l1, l2: l2 === '-' ? l1 : l2, tr: TROMMELN[tr], bass: BAESSE[bass], git: git === '-' ? null : git === 'seemann' ? 'x..x..x..x..' : git, flaeche, arp, stufe: i => +stufen[i % stufen.length] };
}
