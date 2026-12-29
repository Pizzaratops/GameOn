/* Light Force – Region 4, das Amt für verlorenes Licht: ab Level 16. Aufbau wie in level.js und level3.js.
   gefahr: aufruf (Lichtkegel sucht die Figur, dann stürzen Akten herab, Versatz) · stampf und pfeil wie in der Wüste, hier als Stempelarm und Rohrpost
   schleife: [Ende, Länge] eines Flurs, der sich wiederholt, bis jemand umkehrt */
'use strict';
LEVEL.push({
  n: 16, name: 'Das Amt für verlorenes Licht', LEN: 6620, BOSSX: 6120, boss: 'motte', musik: 'amt', bossmusik: 'k_falenor', schleife: [3760, 480],
  bild: { himmel: 'himmel16', fern: 'fern16', mitte: 'mitte16', boden: 'boden16', fy: 38, my: 24 }, ton: { h1: '#1a2a2440', unten: '#1a2422', h2: '#0a121048', h3: '#ffe0900a', tief: ['#2c3836', '#24302e', '#1c2626', '#141c1e', '#0e1416', '#080c0e'], kante: '#10181a', sockel: '#1a2224' },
  SEG: [[-60, 960], [1110, 1660], [1830, 2660], [2810, 5060], [5230, 6680]],
  PLAT: [[560, 158, 'regalplatte'], [1035, 176, 'regalplatte2'], [1360, 154, 'regalplatte'], [1540, 100, 'regalplatte2'], [1745, 176, 'regalplatte2', 34], [2140, 158, 'regalplatte2'], [2400, 158, 'regalplatte'], [2735, 174, 'regalplatte2', 28, 'y'], [4560, 158, 'regalplatte'], [4800, 158, 'regalplatte2'], [5145, 174, 'regalplatte2', 'b'], [5560, 156, 'regalplatte'], [5760, 102, 'regalplatte2'], [6240, 156, 'regalplatte2'], [6500, 156, 'regalplatte2']],
  FEDER: [1230, 5660],
  GEFAHR: [['stampf', 1300, 0], ['stampf', 1450, 110], ['pfeil', 1640, 0], ['stampf', 2880, 60], ['aufruf', 4300, 0], ['stampf', 5320, 0], ['stampf', 5430, 74], ['aufruf', 5560, 0], ['stampf', 5860, 148], ['pfeil', 6020, 60]],
  DEKO: [[60, 'tuer2'], [190, 'leuchte'], [310, 'bank'], [430, 'schrank2'], [560, 'schalter'], [710, 'nummer'], [820, 'bank'], [910, 'uhr'], [1140, 'aktenturm2'], [1380, 'schrank3'], [1560, 'gestell'], [1880, 'schrank'], [1990, 'aktenturm'], [2130, 'gestell'], [2260, 'leiter'], [2360, 'gestell'], [2500, 'leuchte'], [2590, 'aktenturm2'],
    ...[2960, 3440, 3920].flatMap(x => [[x, 'tuer'], [x + 90, 'leuchte'], [x + 190, 'tuer'], [x + 280, 'bank'], [x + 385, 'nummer']]), // der Flur, alle 480 gleich
    [4400, 'tuer2'], [4490, 'schrank3'], [4600, 'gestell'], [4710, 'archivtisch'], [4830, 'gestell'], [4930, 'aktenturm'], [5020, 'schrank2'], [5270, 'aktenturm2'], [5380, 'schrank'], [5520, 'uhr'], [5620, 'gestell'], [5720, 'leiter'], [5840, 'schalter'], [5970, 'aktenturm'], [6070, 'leuchte'], [6200, 'schrank3'], [6370, 'tuer'], [6540, 'schrank']],
  DINGE: [[170, 0, 'krug'], [260, 0, 'kiste', 'wgelb'], [560, 158, 'krug'], [930, 0, 'krug'], [1190, 0, 'krug'], [1540, 100, 'kiste', 'herz'], [1860, 0, 'kiste', 'kern'], [2140, 158, 'krug'], [2400, 158, 'krug'], [2620, 0, 'krug'], [4370, 0, 'krug'], [4560, 158, 'krug'], [4800, 158, 'kiste', 'herz'], [5030, 0, 'krug'], [5270, 0, 'krug'], [5760, 102, 'kiste', 'herz'], [5940, 0, 'krug'], [5990, 0, 'kiste', 'kern']],
  KAMPF: [
    { x: 340, b: 560, w: [['schreiber r', 'fahl l', 'fahl r'], ['akte r', 'akte l', 'schreiber r'], ['stempler r', 'schreiber l', 'schleuder r']] },
    { x: 1960, b: 580, w: [['siegel r', 'schreiber l', 'akte r'], ['stempler l', 'stempler r'], ['siegel l', 'siegel r', 'wirbler r', 'akte l']] },
    { x: 4420, b: 560, w: [['akte r', 'akte l', 'schreiber r'], ['stempler r', 'siegel l', 'schreiber r'], ['grau r']] }],
  LOSE: [[420, 'manta', 0, 'wblau'], [1180, 'schreiber'], [1380, 'akte'], [1580, 'siegel'], [1880, 'schreiber'], [2620, 'akte'], [2860, 'manta', 0, 'wrot'], [4240, 'siegel'], [4330, 'schreiber'], [5280, 'akte'], [5480, 'schreiber'], [5600, 'manta', 0, 'wgruen'], [5720, 'siegel'], [5880, 'stempler'], [5960, 'akte']],
  TIPP: [[0, 260, 'Ziehen Sie eine Nummer. Es wird immer die 16 sein.', 'Ziehen Sie eine Nummer. Es wird immer die 16 sein.'], [1120, 1290, 'Zittert der Stempelarm, schlägt er gleich zu. Warte ab.', 'Zittert der Stempelarm, schlägt er gleich zu. Warte ab.'], [4180, 4330, 'Bleib nicht stehen, wenn das Licht dich aufruft.', 'Bleib nicht stehen, wenn das Licht dich aufruft.'], [5960, 6120, 'Falenor stürzt sich dorthin, wo eine Lampe brennt.', 'Falenor stürzt sich dorthin, wo eine Lampe brennt.']]
});
