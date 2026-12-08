# Dual-Studienkompass

Kampagnen-Website „Welches Studium passt zu mir?“ von Bjarne & Felix, Studienprojekt an der VWA.
Quiz zu Studienform (dual oder Vollzeit) und Fachrichtung (Medien/IT, BWL, Soziales), dazu die Studiengänge der BA Lüneburg, ein Vergleich dual vs. Vollzeit und eine Podcast-Unterseite.

Das Ergebnis des Quiz dient nur zur Orientierung und ersetzt keine persönliche Studienberatung.

## Aufbau

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite als One-Pager: Quiz, Studiengänge, Vergleich, Kampagne. Enthält Fragen und Auswertungslogik |
| `podcast.html` | Podcast-Unterseite mit Player, Kapiteln und Transkript |
| `styles.css` | Gestaltung für beide Seiten |
| `site.js` | gemeinsame Einstellungen und Funktionen |
| `fonts/` | selbst gehostete Schriften mit Lizenztexten |
| `podcast/` | Podcast-Folge (M4A) und Transkript (Text, `## mm:ss · Titel` = Kapitel) |
| `tests/` | automatisierte Tests |
| `docs/abhaengigkeiten.md` | eingesetzte Schriften, Werkzeuge und Dienste |

Statische Dateien, kein Build-Schritt, keine Cookies, kein Tracking, keine Anfragen an fremde Server.

## Inhalte ändern

Oben in `site.js`:

- `LINKS`: Links zur VWA und zu Instagram. Leer = Button „bald verfügbar“
- `PODCAST`: Podcast-Datei, Länge, Kapitel und Transkript
- `PHOTOS` und `PHOTO_EFFECT`: Fotos und Poster-Effekt
- `QUOTES`: Zitate von Bjarne und Felix

Fragen und Ergebnistexte stehen in `index.html` im Script-Block `kompass-logic` und darunter.

## Lokal ansehen

```bash
python3 -m http.server 8765
```

Dann http://localhost:8765 im Browser öffnen.

## Tests

```bash
npm test
```

Benötigt Node.js ab Version 20, keine weiteren Pakete.

## Änderungen und Releases

`main` und `development` sind geschützt, Änderungen laufen nur über Pull Requests.

1. Neuen Branch von `development` anlegen: `feature/…`, `fix/…` oder `chore/…`
2. Vor dem Push per Rebase auf den aktuellen Stand von `development` bringen
3. Pull Request nach `development`, zusammenführen mit **„Rebase and merge“** (`development` bleibt linear)
4. Release: Pull Request von `development` nach `main`, zusammenführen mit **„Create a merge commit“**

Für Schritt 4 bitte keinen Rebase verwenden: GitHub schreibt dabei die Commits neu, `main` und `development` laufen auseinander und der nächste Release endet im Konflikt. Mit Merge-Commit bleibt `development` immer im Stammbaum von `main`.

Nach dem Zusammenführen in `main` veröffentlicht GitHub Pages die Seite automatisch neu, das dauert meist ein bis zwei Minuten.
