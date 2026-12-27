/* Leuchtgarde – Aufbau der Level. Boden liegt bei y = 228, alle Maße in Spielpixeln.
   seg: Straßenstücke von/bis · plat: Mitte, y, Art, Bewegung, Achse · deko: x, Bauteil · dinge: x, y (0 = Boden), Behälter, Inhalt
   kampf: linker Rand, Breite, Wellen (Gegner, Seite) · lose: x, Gegner, y (0 = Standard), Ladung · feder: Sprungmuscheln */
const LEVEL = [null, {
  n: 1, name: 'Versunkene Stadt', LEN: 4560, BOSSX: 4060, boss: 'hai', musik: 'stadt', bossmusik: 'kampf',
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
    [0, 130, '← → laufen, Leertaste springt', '◀ ▶ laufen, Sprung springt'], [130, 250, 'In der Luft noch einmal Leertaste: Doppelsprung', 'In der Luft noch einmal Sprung: Doppelsprung'],
    [250, 430, 'X schlägt, dreimal hintereinander wird es eine Schlagfolge. In der Kiste steckt eine Waffe.', 'Schlag dreimal: Schlagfolge. In der Kiste steckt eine Waffe.'],
    [560, 760, 'Zweimal schnell ← oder → tippen weicht aus. Rotes Leuchten heißt: gleich kommt ein Schlag.', 'Zweimal schnell ◀ oder ▶ tippen weicht aus. Rot heißt: gleich kommt ein Schlag.'],
    [1290, 1410, 'C löst die Kraft aus, V wechselt die Figur. Wer Pause macht, erholt sich.', 'Kraft und Wechsel ausprobieren. Wer Pause macht, erholt sich.'],
    [3560, 3900, 'Gleich wartet Hammrak. Hol dir noch, was in den Kisten steckt.', 'Gleich wartet Hammrak. Öffne vorher die Kisten.']]
}, {
  n: 2, name: 'Korallenwald', LEN: 4880, BOSSX: 4380, boss: 'fang', musik: 'wald', bossmusik: 'kampf2',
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
}];
