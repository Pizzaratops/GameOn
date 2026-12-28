/* Light Force – Aufbau der Level. Boden liegt bei y = 228, alle Maße in Spielpixeln.
   seg: Straßenstücke von/bis · plat: Mitte, y, Art, Bewegung, Achse · deko: x, Bauteil · dinge: x, y (0 = Boden), Behälter, Inhalt
   kampf: linker Rand, Breite, Wellen (Gegner, Seite) · lose: x, Gegner, y (0 = Standard), Ladung · feder: Sprungmuscheln
   gefahr: zapfen (fällt), pendel (Anker), geysir (x, Versatz) · plat mit 'b' bröckelt · glatt: Eisboden */
const LEVEL = [null, {
  n: 1, name: 'Versunkene Stadt', LEN: 4560, BOSSX: 4060, boss: 'hai', musik: 'stadt', bossmusik: 'k_hammrak',
  bild: { himmel: 'himmel', fern: 'fern', mitte: 'mitte', boden: 'boden', fy: 40, my: 34 }, ton: { h1: '#1a5f8a38', unten: '#0c2a52', h2: '#0d3a6a48', h3: '#0b1c4030', tief: ['#0f3f6c', '#0c325c', '#0a274b', '#081d3b', '#06142c', '#050d20'], kante: '#060d24', sockel: '#0a1230' },
  SEG: [[-60, 1130], [1262, 1420], [1560, 2540], [2660, 2790], [2950, 4620]],
  PLAT: [[860, 160, 'platte'], [1196, 190, 'platte2'], [1490, 176, 'platte2'], [1880, 158, 'platte'], [2040, 158, 'platte2'], [2330, 168, 'platte2'], [2440, 122, 'platte2'], [2600, 172, 'platte2'], [2870, 178, 'platte2', 34], [3250, 160, 'platte'], [4180, 162, 'platte2'], [4460, 162, 'platte2']],
  FEDER: [],
  DEKO: [[60, 'statue'], [170, 'saeule'], [262, 'kor1'], [330, 'lampe'], [470, 'bogen'], [620, 'kor2'], [700, 'saeule'], [800, 'stumpf'], [940, 'lampe'], [1010, 'kor3'], [1080, 'saeule'], [1340, 'statue'], [1290, 'kor1'],
    [1610, 'lampe'], [1700, 'saeule'], [1780, 'kor2'], [1960, 'bogen'], [2130, 'kor3'], [2200, 'saeule'], [2270, 'stumpf'], [2400, 'lampe'], [2500, 'kor1'], [2700, 'saeule'], [2990, 'kor2'], [3050, 'statue'], [3150, 'saeule'], [3250, 'bogen'], [3400, 'stumpf'], [3490, 'lampe'],
    [3580, 'kor1'], [3660, 'saeule'], [3780, 'statue'], [3860, 'saeule'], [3960, 'tor'], [4110, 'kor3'], [4300, 'bogen'], [4500, 'kor2'], [4540, 'saeule']],
  DINGE: [[290, 0, 'krug'], [350, 0, 'kiste', 'wgelb'], [865, 160, 'kiste', 'herz'], [1040, 0, 'krug'], [1340, 0, 'kiste', 'kern'], [1880, 158, 'krug'], [2040, 158, 'krug'], [2440, 122, 'kiste', 'herz'], [2230, 0, 'krug'], [2690, 0, 'krug'], [3020, 0, 'krug'], [3560, 0, 'krug'], [3610, 0, 'kiste', 'herz'], [3700, 0, 'kiste', 'kern'], [3820, 0, 'krug']],
  KAMPF: [
    { x: 560, b: 540, w: [['fahl r', 'fahl r'], ['krebs r', 'fahl l'], ['fahl l', 'stecher r', 'krebs r']] },
    { x: 1660, b: 560, w: [['stecher r', 'qualle r', 'fahl l'], ['schleuder r', 'igel l'], ['wirbler r', 'fahl l', 'qualle r']] },
    { x: 3000, b: 540, w: [['krebs l', 'schleuder r'], ['brecher r'], ['wirbler l', 'stecher r', 'igel r']] }],
  LOSE: [[500, 'manta', 0, 'wrot'], [1200, 'qualle'], [1330, 'krebs'], [1500, 'igel'], [2300, 'manta', 0, 'wblau'], [2500, 'igel'], [2744, 'muraene'], [2870, 'igel'], [3640, 'manta', 0, 'wgruen'], [3680, 'fahl'], [3760, 'schleuder']],
  TIPP: [
    [0, 130, '← → laufen, Leertaste springt', '◀ ▶ laufen, Sprung springt', 'Person 1: A und D laufen, W springt. Person 2: Pfeiltasten'], [130, 250, 'In der Luft noch einmal Leertaste: Doppelsprung', 'In der Luft noch einmal Sprung: Doppelsprung', 'In der Luft noch einmal springen: Doppelsprung'],
    [250, 430, 'X schlägt, dreimal hintereinander wird es eine Schlagfolge. In der Kiste steckt eine Waffe.', 'Schlag dreimal: Schlagfolge. In der Kiste steckt eine Waffe.', 'F und K schlagen, dreimal hintereinander wird es eine Schlagfolge.'],
    [560, 760, 'Zweimal schnell ← oder → tippen weicht aus. Rotes Leuchten heißt: gleich kommt ein Schlag.', 'Zweimal schnell ◀ oder ▶ tippen weicht aus. Rot heißt: gleich kommt ein Schlag.', 'Zweimal schnell zur Seite tippen weicht aus. Rotes Leuchten heißt: gleich kommt ein Schlag.'],
    [1290, 1410, 'C löst die Kraft aus, V wechselt die Figur. Wer Pause macht, erholt sich.', 'Kraft und Wechsel ausprobieren. Wer Pause macht, erholt sich.', 'G und L lösen die Kraft aus, R und O wechseln die Figur.'],
    [3560, 3900, 'Gleich wartet Hammrak. Hol dir noch, was in den Kisten steckt.', 'Gleich wartet Hammrak. Öffne vorher die Kisten.']]
}, {
  n: 2, name: 'Korallenwald', LEN: 4880, BOSSX: 4380, boss: 'fang', musik: 'wald', bossmusik: 'k_fangor',
  bild: { himmel: 'himmel2', fern: 'fern2', mitte: 'mitte2', boden: 'boden2', fy: 26, my: 24 }, ton: { h1: '#8a3a7a40', unten: '#5a2458', h2: '#3a1a5a58', h3: '#2a104028', tief: ['#5a2a6a', '#4a2060', '#3a1852', '#2a1042', '#1c0a32', '#120622'], kante: '#1a0a2a', sockel: '#1c1232' },
  SEG: [[-60, 900], [1030, 1500], [1700, 2420], [2620, 2760], [2900, 3640], [3780, 4940]],
  PLAT: [[560, 160, 'regal'], [965, 182, 'regal2'], [1200, 88, 'regal2'], [1330, 150, 'regal'], [1560, 178, 'regal2'], [1645, 140, 'regal2', 30, 'y'], [2060, 158, 'regal'], [2200, 110, 'regal2'], [2520, 170, 'regal2', 44], [2830, 176, 'regal2'], [3200, 160, 'regal'], [3380, 160, 'regal2'], [3710, 172, 'regal2', 34, 'y'], [4500, 160, 'regal2'], [4780, 160, 'regal2']],
  FEDER: [1110, 2690, 4130],
  DEKO: [[50, 'fels1'], [150, 'baum'], [260, 'anemone'], [340, 'schwamm'], [450, 'bogen2'], [600, 'baum2'], [690, 'kor1'], [770, 'fels1'], [850, 'anemone'], [1060, 'schwamm'], [1180, 'baum'], [1290, 'kor3'], [1400, 'baum2'], [1470, 'anemone'],
    [1730, 'fels1'], [1830, 'baum'], [1950, 'schwamm'], [2060, 'kor2'], [2160, 'baum2'], [2280, 'bogen2'], [2390, 'anemone'], [2650, 'kor1'], [2735, 'anemone'], [2930, 'schwamm'], [3040, 'baum2'], [3140, 'fels1'], [3260, 'bogen2'], [3400, 'baum'], [3500, 'kor2'], [3600, 'fels1'],
    [3810, 'anemone'], [3900, 'baum'], [4010, 'schwamm'], [4210, 'baum2'], [4300, 'fels1'], [4410, 'anemone'], [4480, 'baum'], [4620, 'bogen2'], [4760, 'baum2'], [4850, 'schwamm']],
  DINGE: [[180, 0, 'krug'], [250, 0, 'kiste', 'wgruen'], [560, 160, 'krug'], [1200, 88, 'kiste', 'herz'], [1450, 0, 'krug'], [1725, 0, 'kiste', 'kern'], [2060, 158, 'krug'], [2200, 110, 'kiste', 'wgelb'], [2640, 0, 'krug'], [2925, 0, 'krug'], [3380, 160, 'kiste', 'kern'], [3830, 0, 'krug'], [4040, 0, 'krug'], [4190, 0, 'kiste', 'herz'], [4260, 0, 'kiste', 'kern']],
  KAMPF: [
    { x: 340, b: 540, w: [['krebs r', 'krebs l'], ['wirbler r', 'fahl l'], ['wirbler l', 'krebs r', 'stecher r']] },
    { x: 1760, b: 600, w: [['schleuder r', 'igel l', 'krebs r'], ['wirbler r', 'wirbler l', 'igel r'], ['schleuder l', 'fahl r', 'fahl r', 'qualle l']] },
    { x: 2960, b: 620, w: [['krebs l', 'krebs r', 'igel r'], ['brecher r', 'igel l'], ['wirbler l', 'schleuder r', 'stecher l']] }],
  LOSE: [[320, 'manta', 0, 'wblau'], [960, 'qualle'], [1330, 'schnecke', 150], [1420, 'muraene'], [1600, 'igel'], [1690, 'qualle'], [2440, 'manta', 0, 'wrot'], [2530, 'igel'], [2620, 'igel'], [2820, 'qualle'], [3700, 'igel'], [3880, 'muraene'], [3990, 'krebs'], [4080, 'schnecke'], [4170, 'manta', 0, 'wgelb']],
  TIPP: [[0, 230, 'Der Korallenwald. Fangor ist irgendwo dort hinten.', 'Der Korallenwald. Fangor ist irgendwo dort hinten.'], [1040, 1180, 'Sprungmuscheln schleudern dich weit nach oben.', 'Sprungmuscheln schleudern dich weit nach oben.'], [4200, 4400, 'Gleich wartet Fangor. Seine Schläge sind schnell, danach ist er müde.', 'Gleich wartet Fangor. Nach seinen Schlägen ist er müde.']]
}, {
  n: 3, name: 'Eisgraben', LEN: 5000, BOSSX: 4500, boss: 'narwal', musik: 'eis', bossmusik: 'k_narvox', glatt: true, decke: true,
  bild: { himmel: 'himmel3', fern: 'fern3', mitte: 'mitte3', boden: 'boden3', fy: 38, my: 24 }, ton: { h1: '#2a6aa838', unten: '#143c70', h2: '#123e7a58', h3: '#0a2a5a28', tief: ['#2a78b0', '#1e629c', '#164c84', '#0f386a', '#0a2650', '#061838'], kante: '#0a2348', sockel: '#0e2850' },
  SEG: [[-60, 1000], [1140, 1700], [1900, 2700], [2860, 3060], [3240, 5060]],
  PLAT: [[640, 158, 'eisplatte'], [1070, 180, 'eisplatte2'], [1350, 150, 'eisplatte'], [1500, 96, 'eisplatte2'], [1800, 176, 'eisplatte2', 40], [2200, 158, 'eisplatte'], [2400, 158, 'eisplatte2'], [2780, 178, 'eisplatte2'], [3150, 172, 'eisplatte2', 34, 'y'], [3600, 160, 'eisplatte'], [4620, 160, 'eisplatte2'], [4880, 160, 'eisplatte2']],
  FEDER: [1240, 4100],
  GEFAHR: [['zapfen', 250], ['zapfen', 335], ['zapfen', 1300], ['zapfen', 1425], ['zapfen', 1630], ['zapfen', 2630], ['zapfen', 2930], ['zapfen', 3000], ['zapfen', 4010], ['zapfen', 4180], ['zapfen', 4260], ['zapfen', 4340]],
  DEKO: [[60, 'kristall2'], [190, 'kristall'], [330, 'eisbogen'], [470, 'kristall'], [580, 'kristall2'], [760, 'eisbogen'], [900, 'kristall'], [1170, 'kristall'], [1320, 'kristall2'], [1480, 'eisbogen'], [1640, 'kristall'], [1940, 'kristall2'], [2080, 'kristall'], [2250, 'eisbogen'], [2430, 'kristall2'], [2600, 'kristall'], [2960, 'kristall2'], [3280, 'kristall'], [3420, 'eisbogen'], [3600, 'kristall2'], [3780, 'kristall'], [3900, 'kristall2'], [4060, 'eisbogen'], [4220, 'kristall'], [4360, 'kristall2'], [4560, 'kristall'], [4740, 'eisbogen'], [4930, 'kristall2']],
  DINGE: [[180, 0, 'krug'], [390, 0, 'kiste', 'wblau'], [640, 158, 'krug'], [1200, 0, 'krug'], [1500, 96, 'kiste', 'herz'], [1680, 0, 'kiste', 'kern'], [2200, 158, 'krug'], [2400, 158, 'krug'], [2660, 0, 'krug'], [3040, 0, 'kiste', 'kern'], [3600, 160, 'krug'], [4040, 0, 'krug'], [4300, 0, 'kiste', 'herz'], [4390, 0, 'kiste', 'kern']],
  KAMPF: [
    { x: 420, b: 540, w: [['stern r', 'fahl l'], ['stern l', 'stecher r', 'krebs r'], ['wirbler r', 'stern l', 'fahl r']] },
    { x: 2000, b: 560, w: [['schleuder r', 'stern l'], ['stern r', 'stern l', 'qualle r'], ['wirbler l', 'wirbler r', 'krebs r']] },
    { x: 3360, b: 560, w: [['stern l', 'stern r', 'schleuder r'], ['brecher r', 'stern l'], ['wirbler l', 'stecher r', 'igel r', 'krebs l']] }],
  LOSE: [[340, 'manta', 0, 'wgelb'], [1070, 'qualle'], [1400, 'stern'], [1600, 'stern'], [1800, 'igel'], [2640, 'schnecke'], [2780, 'igel'], [2940, 'manta', 0, 'wrot'], [3150, 'qualle'], [3300, 'muraene'], [4000, 'stern'], [4070, 'krebs'], [4230, 'manta', 0, 'wblau'], [4300, 'stern']],
  TIPP: [[0, 260, 'Vorsicht, Eis ist glatt. Und schau nach oben.', 'Vorsicht, Eis ist glatt. Und schau nach oben.'], [4320, 4500, 'Gleich wartet Narvox. Er greift auch von unten an.', 'Gleich wartet Narvox. Er greift auch von unten an.']]
}, {
  n: 4, name: 'Wrackfriedhof', LEN: 5200, BOSSX: 4700, boss: 'krabbe', musik: 'wrack', bossmusik: 'k_krabrok',
  bild: { himmel: 'himmel4', fern: 'fern4', mitte: 'mitte4', boden: 'boden4', fy: 38, my: 24 }, ton: { h1: '#1e403038', unten: '#12281e', h2: '#0a201c58', h3: '#06141428', tief: ['#2c4a34', '#20382c', '#172a24', '#101e1c', '#0a1414', '#060c0e'], kante: '#1a100c', sockel: '#141218' },
  SEG: [[-60, 820], [1000, 1560], [1800, 2640], [2820, 3040], [3260, 5260]],
  PLAT: [[500, 160, 'planke'], [870, 182, 'planke2', 'b'], [950, 166, 'planke2', 'b'], [1250, 150, 'planke'], [1420, 100, 'planke2'], [1620, 178, 'planke2', 'b'], [1690, 156, 'planke2', 'b'], [1755, 178, 'planke2', 'b'], [2100, 158, 'planke'], [2320, 158, 'planke2'], [2730, 176, 'planke2', 34], [3095, 178, 'planke2', 'b'], [3155, 152, 'planke2'], [3215, 178, 'planke2', 'b'], [3700, 160, 'planke'], [4820, 160, 'planke2'], [5080, 160, 'planke2']],
  FEDER: [2900],
  GEFAHR: [['pendel', 1130, 0], ['pendel', 1490, 2], ['pendel', 2580, 1], ['pendel', 2985, 0], ['pendel', 3350, 3], ['pendel', 4190, 0], ['pendel', 4420, 2]],
  DEKO: [[90, 'mast'], [230, 'fass'], [270, 'fass'], [400, 'rumpf'], [650, 'kanone'], [740, 'steuer'], [790, 'fass'], [1040, 'kanone'], [1200, 'mast'], [1330, 'steuer'], [1450, 'fass'], [1530, 'kor3'], [1880, 'rumpf'], [2110, 'fass'], [2200, 'mast'], [2360, 'kanone'], [2460, 'steuer'], [2600, 'fass'], [2860, 'mast'], [3010, 'kanone'], [3300, 'fass'], [3480, 'rumpf'], [3740, 'mast'], [3860, 'kanone'], [3980, 'fass'], [4100, 'steuer'], [4260, 'rumpf'], [4480, 'fass'], [4560, 'mast'], [4760, 'kanone'], [4940, 'rumpf'], [5140, 'mast']],
  DINGE: [[130, 0, 'kiste', 'wrot'], [200, 0, 'krug'], [500, 160, 'krug'], [1060, 0, 'krug'], [1420, 100, 'kiste', 'herz'], [1540, 0, 'kiste', 'kern'], [2100, 158, 'krug'], [2320, 158, 'krug'], [2630, 0, 'krug'], [2850, 0, 'kiste', 'kern'], [3290, 0, 'krug'], [3700, 160, 'krug'], [4080, 0, 'krug'], [4530, 0, 'kiste', 'herz'], [4620, 0, 'kiste', 'kern']],
  KAMPF: [
    { x: 240, b: 540, w: [['fass r', 'fahl l'], ['stecher r', 'krebs l', 'fahl r'], ['schleuder r', 'wirbler l', 'fass r']] },
    { x: 1940, b: 560, w: [['fass l', 'fass r', 'qualle r'], ['wirbler r', 'stecher l', 'igel r'], ['brecher r', 'krebs l']] },
    { x: 3440, b: 580, w: [['schleuder l', 'fass r', 'igel r'], ['wirbler l', 'wirbler r', 'fahl r', 'stern l'], ['brecher r', 'schleuder l', 'qualle r']] }],
  LOSE: [[905, 'mine', 96], [1060, 'manta', 0, 'wgruen'], [1310, 'fass'], [1400, 'mine', 150], [1690, 'mine', 70], [2560, 'fass'], [2700, 'igel'], [2860, 'manta', 0, 'wrot'], [3000, 'mine', 110], [3155, 'mine', 60], [3340, 'fass'], [4150, 'muraene'], [4290, 'fass'], [4330, 'manta', 0, 'wblau'], [4490, 'mine', 130], [4580, 'krebs']],
  TIPP: [[0, 210, 'Morsche Planken halten nicht lange. Bleib in Bewegung.', 'Morsche Planken halten nicht lange. Bleib in Bewegung.'], [1000, 1110, 'Die Anker schwingen. Warte den richtigen Moment ab.', 'Die Anker schwingen. Warte den richtigen Moment ab.'], [4540, 4700, 'Gleich wartet Krabrok. Nach einem Lauf gegen die Wand ist er wehrlos.', 'Gleich wartet Krabrok. Nach einem Lauf gegen die Wand ist er wehrlos.']]
}, {
  n: 5, name: 'Tiefseevulkan', LEN: 5300, BOSSX: 4800, boss: 'rochen', musik: 'vulkan', bossmusik: 'k_mantaris', glut: true,
  bild: { himmel: 'himmel5', fern: 'fern5', mitte: 'mitte5', boden: 'boden5', fy: 38, my: 24 }, ton: { h1: '#5a141838', unten: '#34101a', h2: '#2a081858', h3: '#18040c28', tief: ['#ffb040', '#ff7a20', '#e04a14', '#b02c10', '#7a1a10', '#4a0e10'], kante: '#160810', sockel: '#1c0c14' },
  SEG: [[-60, 900], [1050, 1400], [1560, 1800], [1990, 2720], [2900, 3100], [3300, 5360]],
  PLAT: [[520, 160, 'lavaplatte'], [975, 178, 'lavaplatte2'], [1230, 150, 'lavaplatte'], [1480, 176, 'lavaplatte2'], [1700, 98, 'lavaplatte2'], [1895, 174, 'lavaplatte2', 36], [2300, 158, 'lavaplatte'], [2500, 158, 'lavaplatte2'], [2810, 176, 'lavaplatte2'], [3200, 170, 'lavaplatte2', 32, 'y'], [3700, 160, 'lavaplatte'], [4920, 162, 'lavaplatte2'], [5180, 162, 'lavaplatte2']],
  FEDER: [1620, 4440],
  GEFAHR: [['geysir', 1140, 0], ['geysir', 1340, 100], ['geysir', 1765, 40], ['geysir', 2950, 0], ['geysir', 3050, 105], ['geysir', 3390, 30], ['geysir', 4150, 0], ['geysir', 4290, 70], ['geysir', 4590, 140]],
  DEKO: [[80, 'schlot'], [220, 'basalt'], [380, 'glutstein'], [520, 'rippen'], [700, 'basalt'], [840, 'schlot'], [1090, 'glutstein'], [1230, 'basalt'], [1370, 'schlot'], [1590, 'basalt'], [1720, 'glutstein'], [2030, 'schlot'], [2180, 'rippen'], [2380, 'basalt'], [2520, 'glutstein'], [2660, 'schlot'], [3000, 'basalt'], [3340, 'schlot'], [3500, 'basalt'], [3680, 'rippen'], [3860, 'glutstein'], [3980, 'schlot'], [4090, 'basalt'], [4220, 'glutstein'], [4360, 'schlot'], [4520, 'basalt'], [4680, 'rippen'], [4860, 'schlot'], [5050, 'basalt'], [5230, 'glutstein']],
  DINGE: [[150, 0, 'krug'], [260, 0, 'kiste', 'wgruen'], [520, 160, 'krug'], [1080, 0, 'krug'], [1700, 98, 'kiste', 'herz'], [1790, 0, 'kiste', 'kern'], [2300, 158, 'krug'], [2500, 158, 'krug'], [2700, 0, 'krug'], [3000, 0, 'kiste', 'kern'], [3700, 160, 'krug'], [4090, 0, 'krug'], [4200, 0, 'krug'], [4660, 0, 'kiste', 'herz'], [4730, 0, 'kiste', 'kern']],
  KAMPF: [
    { x: 320, b: 540, w: [['pferd r', 'fahl l', 'krebs r'], ['schleuder r', 'stern l', 'fahl r'], ['wirbler l', 'pferd r', 'stecher r']] },
    { x: 2060, b: 580, w: [['pferd l', 'pferd r', 'fass r'], ['brecher r', 'igel l'], ['wirbler l', 'wirbler r', 'schleuder r', 'krebs l']] },
    { x: 3460, b: 580, w: [['stern l', 'stern r', 'pferd r'], ['brecher l', 'pferd r', 'fahl r'], ['schleuder l', 'wirbler r', 'fass r', 'igel l'], ['brecher r', 'stecher l', 'wirbler l']] }],
  LOSE: [[330, 'manta', 0, 'wblau'], [1230, 'schnecke', 150], [1300, 'stern'], [1480, 'igel'], [1680, 'pferd'], [1890, 'qualle'], [2930, 'manta', 0, 'wgelb'], [3020, 'fass'], [3200, 'igel'], [3345, 'muraene'], [4120, 'fass'], [4250, 'pferd'], [4360, 'manta', 0, 'wrot'], [4520, 'stern'], [4640, 'pferd']],
  TIPP: [[0, 250, 'Der letzte Kolox der Tiefsee. Halte Abstand zu den Glutspalten.', 'Der letzte Kolox der Tiefsee. Halte Abstand zu den Glutspalten.'], [4660, 4800, 'Gleich wartet Mantaris. Springe, wenn der Boden aufblitzt.', 'Gleich wartet Mantaris. Springe, wenn der Boden aufblitzt.']]
}];
