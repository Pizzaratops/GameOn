# GameOn

Unsere Spielesammlung. Jedes Spiel liegt in einem eigenen Ordner mit einer `index.html`, die Übersicht ist die `index.html` im Hauptordner.

| Spiel | Ordner | Beschreibung |
|---|---|---|
| Blitzgoblin | [`blitzgoblin/`](blitzgoblin/) | Brettspiel mit zwei Stockwerken für 2 Teams à 2, am selben Gerät oder gegen ein KI-Team. Würfeln, Felder aufdecken, vor dem Goblin fliehen. |

## Online spielen (GitHub Pages)

Settings → Pages → Source „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.
Danach ist die Sammlung unter `https://pizzaratops.github.io/GameOn/` erreichbar.

## Neues Spiel hinzufügen

1. Ordner anlegen, z. B. `meinspiel/index.html`.
2. In der `index.html` im Hauptordner eine neue Karte (`<a class="game" ...>`) ergänzen.

## Quellen und Lizenzen

- **Grafik Blitzgoblin:** [Tiny Dungeon](https://kenney.nl/assets/tiny-dungeon) von Kenney, Lizenz CC0 (gemeinfrei). Das Spritesheet ist in `blitzgoblin/index.html` eingebettet, eine Kopie mit Lizenztext liegt in `blitzgoblin/assets/`. Der Goblin ist eine umgefärbte Figur aus diesem Paket.
- **Musik und Soundeffekte Blitzgoblin:** eigene Komposition, wird zur Laufzeit per Web Audio im Browser erzeugt (keine fremden Audiodateien).
- **Schriften:** Pirata One, Pixelify Sans, Press Start 2P über Google Fonts (SIL Open Font License).
