# Beispiel-Webseiten

Drei Webseiten für **erfundene** Kunden – als Portfolio für [derlocke.com](https://derlocke.com).

| Seite | Für | Besonderheit |
|---|---|---|
| [Schreinerei Brandl](https://derlocke-ng.github.io/webdemos/schreinerei/) | Handwerk | Werkzeichnungen als SVG, Zollstock-Kopf, Anfrage mit Maßen |
| [TV Musterhausen](https://derlocke-ng.github.io/webdemos/turnverein/) | Verein | Trainingsplan mit Filter, „Heute in der Halle“, Kalender-Abo (.ics) je Abteilung |
| [Physiotherapie am Lindenplatz](https://derlocke-ng.github.io/webdemos/physio/) | Praxis | Körperkarte „Wo tut es weh?“, Online-Terminbuchung mit freien Zeiten |

Alle Seiten sind reines HTML, CSS und etwas JavaScript – ohne Build-Schritt, ohne Cookies, ohne Tracking und ohne Anfragen an fremde Server. Schriften liegen lokal im Ordner der jeweiligen Seite (Open Font License, über [Fontsource](https://fontsource.org)). Die Formulare sind Demos und verschicken nichts. Alle Seiten tragen `noindex`, damit die erfundenen Betriebe nicht in Suchmaschinen auftauchen.

## Lokal ansehen

```bash
python3 -m http.server 8000
# → http://localhost:8000/
```

## Generierte Teile

Zollstock und Werkzeichnungen der Schreinerei sowie der Hallenboden des Turnvereins werden per Skript erzeugt:

```bash
python3 tools/gen_schreinerei.py                 # tools/schreinerei.src.html → schreinerei/index.html
python3 tools/gen_floor.py                       # tools/floor.svg
python3 -c "import pathlib as p; s=p.Path('tools/turnverein.src.html').read_text(); p.Path('turnverein/index.html').write_text(s.replace('{{FLOOR}}', p.Path('tools/floor.svg').read_text()))"
python3 tools/gen_ics.py                         # turnverein/kalender/*.ics (Kalender-Abos)
python3 tools/shot.py <url> <out.png> [breite] [full]   # Bildschirmfotos (Playwright)
```

## Veröffentlichen

GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## Lizenz

Code: MIT. Die erfundenen Namen und Inhalte dürfen als Vorlage verwendet werden.
