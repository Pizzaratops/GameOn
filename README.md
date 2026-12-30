# GameOn

Unsere Spielesammlung. Jedes Spiel liegt in einem eigenen Ordner mit einer `index.html`, die Übersicht ist die `index.html` im Hauptordner.

| Spiel | Ordner | Beschreibung |
|---|---|---|
| Blitzgoblin | [`blitzgoblin/`](blitzgoblin/) | Brettspiel mit zwei Stockwerken für 2 Teams à 2, am selben Gerät oder gegen ein KI-Team. Würfeln, Felder aufdecken, vor dem Goblin fliehen. |
| First Down | [`first-down/`](first-down/) | Football einfach erklärt: Entscheidungsbaum, Play-Calling-Spiel, Karriere und eine Kids-Version (`first-down/kids.html`). |
| Light Force | [`leuchtgarde/`](leuchtgarde/) | Side-Scroller für eine Person oder zwei an einer Tastatur: fünf gepanzerte Figuren mit eigenen Waffen, jederzeit wechselbar. Dazu vier Waffen zum Einsammeln, Team-Angriff beim Wechseln, Zeitlupe nach perfektem Ausweichen, Kombo-Wertung und nach jedem Level eine Verbesserung zur Wahl. Storyszenen erzählen vom zerbrochenen Urkristall, in der Glutwüste warten drei böse Light Ranger als Zwischengegner. Im Prisma schließen sie sich an und werden spielbar. Region 1: versunkene Stadt (Hammrak), Korallenwald (Fangor), Eisgraben (Narvox), Wrackfriedhof (Krabrok), Tiefseevulkan (Mantaris). Region 2: Dünenmeer (Skorvax), Tempelruinen (Kobrion), Felsenschlucht (Geyrax), Obsidianmine (Skarabor), Sonnenfestung (Panzorr). Region 3, das Prisma: Scherbenhain (Cervox), Himmelsbrücken (Libellor), Spiegelsaal (Chamyx), Farbensturm (Ursaro), Herz des Prismas (Strigara). Drei versteckte Light Crystals legen für 20 Sekunden eine Power-Rüstung an, und jeder befreite Kolox verwandelt sich in einem Extra-Level in seinen eigenen Mech gegen einen Schattenmech. Befreite Kolox lassen sich mit drei vollen Kraftbalken rufen, am Ende jeder Region verbinden sich ihre fünf Maschinen zu einem Riesen: Abyssar gegen Grimmschlund, Solkaron gegen Dürrmahr, Luminar gegen Umbragor. Danach geht die Geschichte weiter: Region 4, das Amt für verlorenes Licht, besteht aus Level 16 (Falenor, ein Flur, der sich wiederholt, ein Ranger ohne Farbe), Level 17 (Skolendor, Rohrpost, Nummer Neun), Level 18 (Tintaron, Wörter zum Draufspringen, der Sachbearbeiter), Level 19 (Testugor, Waagen, „Ruhe im Saal“, der Verteidiger) und Level 20 (Volparon, ein Durchschlag, der alles nachmacht, Suri von morgen). Am Ende steht das Amt selbst auf und kämpft mit Vorschriften gegen Paragon. Region 5, das fremde Zuhause, umfasst Level 21 (Kukkorax, eine Uhr, die alle zurückstellt, Pendelbretter, der Untermieter), Level 22 (Prokyrax, ein Keller, der sich mit Wasser füllt und schleudert, schwimmende Zuber, der Fleck), Level 23 (Lynxor, Licht an und Licht aus, Spielzeug, das sich im Hellen tot stellt, das Monster unter dem Bett), Level 24 (Kaballor, ein schaukelnder Dachboden, der Ersatzmann) und Level 25 (Olifaron, eine Küche mit heißen Herdplatten und Topfdeckeln, der Kassierer). Im letzten Duell kämpft Heimaron gegen das Vergessen, das nach und nach das ganze Bild weiß macht. Damit ist die Geschichte zu Ende. |

## Online spielen (GitHub Pages)

Settings → Pages → Source „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.
Danach ist die Sammlung unter `https://pizzaratops.github.io/GameOn/` erreichbar.

## Als App installieren

Auf der Übersicht oben rechts „📲 Installieren“ antippen. Chrome, Edge und Android öffnen den Installationsdialog, auf iPhone und iPad erscheint eine kurze Anleitung. Name, Farben und Symbole stehen in `manifest.webmanifest` und `icons/`. Zum Spielen braucht auch die App Internet.

## Neues Spiel hinzufügen

1. Ordner anlegen, z. B. `meinspiel/index.html`.
2. In der `index.html` im Hauptordner eine neue Karte (`<a class="game" ...>`) ergänzen.

## Quellen und Lizenzen

- **Grafik Blitzgoblin:** [Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon) von Kenney, Lizenz CC0 (gemeinfrei). Das Spritesheet ist in `blitzgoblin/index.html` eingebettet, eine Kopie mit Lizenztext liegt in `blitzgoblin/assets/`. Der Goblin ist eine umgefärbte Figur aus diesem Paket.
- **Musik und Soundeffekte Blitzgoblin:** eigene Komposition, wird zur Laufzeit per Web Audio im Browser erzeugt (keine fremden Audiodateien).
- **Schriften:** Pirata One, Pixelify Sans, Press Start 2P über Google Fonts (SIL Open Font License).
- **First Down:** Kopie aus MFHFB HQ (Stand 21.12.2026), hier eigenständig. Teams, Spieler, Pixel-Grafik, Musik und Sounds selbst gemacht; Schriften über Google Fonts (OFL). Die NFL-Zahlen in `first-down/data/nfl-week.js` sind ein fester Stand (Woche 15, 17.12.2026) aus nflverse/FTN Data (CC-BY-SA 4.0) und werden hier nicht automatisch aktualisiert.
- **Light Force, Codes:** Das Pausenmenü hat ein Code-Feld. `1` macht unsterblich, `2` lässt die Figuren über Lava, Abgründe und Treibsand schweben, `3` hält die Kraftbalken immer voll, `4` legt mit R (zu zweit E und U, am Handy die Taste Rüstung) die Rüstung jederzeit an und ab, `5` ruft den Kolox auch ohne volle Balken. Sind `4` und `5` zusammen an, besiegt das Anlegen der Rüstung mit einer Lichtwelle alle normalen Gegner auf dem Bildschirm, nur Minibosse und Bosse bleiben stehen. Derselbe Code noch einmal schaltet wieder aus, nach dem Neuladen sind alle aus.
- **Light Force, Entwickler-Optionen:** Der Knopf „Dev“ im Startbild öffnet Kampfübung, Kolox, Mechs, Riesenduelle, alle Level, Musik, Geräusche, Szenen und Animationen zum Ausprobieren. Der Spielstand bleibt dabei unverändert.
- **Light Force:** Figuren, Maschinen und Kulissen sind eigene Entwürfe und werden mit den Skripten in `leuchtgarde/quellen/` erzeugt (`python3 bauen.py`, braucht numpy und Pillow, etwa 20 Minuten; mit Namen wie `python3 bauen.py kaya tiere` entstehen nur diese Bilder neu). Musik und Geräusche sind eigene Komposition und entstehen im Browser. Keine fremden Grafiken oder Audiodateien. Schriften über Google Fonts (OFL).
