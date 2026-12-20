# GameOn

Unsere Spielesammlung. Jedes Spiel liegt in einem eigenen Ordner mit einer `index.html`, die Übersicht ist die `index.html` im Hauptordner.

| Spiel | Ordner | Beschreibung |
|---|---|---|
| Blitzgoblin | [`blitzgoblin/`](blitzgoblin/) | Brettspiel mit zwei Stockwerken für 2 Teams à 2 (Hotseat). Würfeln, Felder aufdecken, vor dem Goblin fliehen. |

## Online spielen (GitHub Pages)

Settings → Pages → Source „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.
Danach ist die Sammlung unter `https://pizzaratops.github.io/GameOn/` erreichbar.

## Neues Spiel hinzufügen

1. Ordner anlegen, z. B. `meinspiel/index.html`.
2. In der `index.html` im Hauptordner eine neue Karte (`<a class="game" ...>`) ergänzen.
