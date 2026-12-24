# Architektur

Stand 10.12.2026, Planung.

## Technik
Angular mit Standalone-Komponenten, Signals, `computed` und `OnPush`, NgRx SignalStore, TypeScript und SCSS.

## Schichten

| Ordner | Aufgabe | Darf nutzen |
|---|---|---|
| `core` | Modelle, Zeitrechnung, Regeln, reines TypeScript | nichts aus Angular |
| `data-access` | Store, Speicherung, Testdaten | `core` |
| `shared` | wiederverwendbare UI-Elemente | nichts Fachliches |
| `layout` | App-Gerüst, Seitenleiste, obere Leiste | `shared` |
| `features` | Planungsraster, Platzhalterseite | `core`, `data-access`, `shared` |

## Datenfluss
Eine Aktion im Raster ändert den Store. Salden, Konflikte und Besetzung werden daraus mit `computed` abgeleitet. Die Komponenten zeigen sie nur an.

## Datenmodell (Entwurf)

| Objekt | Felder |
|---|---|
| Employee | id, name, qualifications, Soll-Stunden |
| Station | id, name, requiredQualification, Bedarf |
| Qualification | id, name |
| Shift | id, employeeId, stationId, start, end |
| Conflict | Art, betroffene Schichten, Mitarbeiter, Meldung |

Start und Ende sind vollständige Zeitpunkte. Die Daten liegen flach nach ID vor, ein Index nach Mitarbeiter und Datum findet die Schichten einer Zelle.

## Entscheidungen
- Nur sichtbare Zeilen und Zeitbereiche liegen im DOM, plus ein Puffer.
- Das Zusammenspiel von horizontalem und vertikalem Scrollen wird selbst gebaut.
- Virtual Scrolling berechnet die sichtbaren Zeilen selbst (`viewport-range.service.ts`) statt mit dem Virtual Scroll des Angular CDK. Grund:        Kalenderkopf und Mitarbeiterspalte bleiben per `position: sticky` in einem gemeinsamen Scrollbereich stehen, und die Logik bleibt   klein und testbar (entschieden am 24.12.2026).
- Rasterlinien per CSS statt einzelner Zellen.
- Keine Bibliothek für Datum und Zeit.
- Speicherung im Browser. Der Zugriff liegt in `data-access`, damit später ein Backend möglich ist.

## Ordnerstruktur

```text
schichtplaner/
├── .github/                                            # Vorlagen für GitHub
│   ├── ISSUE_TEMPLATE/task.md                          # Aufgabe: Ziel, Fertig-wenn, Paket
│   └── pull_request_template.md                        # Checkliste vor dem Merge
├── docs/                                               # Projektdokumentation
│   ├── ablaufplan.md                                   # Phasen und Aufgaben
│   ├── architektur.md                                  # Ordner, Datenfluss, Entscheidungen
│   ├── regeln.md                                       # Fachregeln mit Beispielen
│   └── screenshots/                                    # Bilder für die README
├── public/                                             # wird unverändert ausgeliefert
│   ├── assets/
│   │   ├── fonts/                                      # lokale Schriftdateien (Inter)
│   │   └── icons/                                      # SVG-Icons
│   └── styles/
│       ├── abstract/                                   # erzeugt selbst kein CSS
│       │   ├── _variables.scss                         # Farben, Abstände, Maße
│       │   └── _mixins.scss                            # Breakpoints, Fokus-Rahmen
│       └── base/                                       # gilt für die ganze App
│           ├── _reset.scss                             # Browser-Standards zurücksetzen
│           └── _typography.scss                        # Schrift und Größen
├── src/
│   ├── main.ts                                         # startet die App
│   ├── index.html                                      # Seitentitel, Favicon
│   ├── styles.scss                                     # bindet die globalen Styles ein
│   └── app/
│       ├── app.ts / app.html / app.scss                # bindet das App-Gerüst ein
│       ├── app.config.ts                               # Provider (Router usw.)
│       ├── app.routes.ts                               # Routen
│       ├── core/                                       # reines TypeScript, kein Angular
│       │   ├── models/                                 # nur Interfaces und Typen
│       │   │   ├── employee.model.ts                   # Person, Qualifikationen, Soll-Stunden
│       │   │   ├── shift.model.ts                      # Schicht: wer, wo, Start, Ende
│       │   │   ├── station.model.ts                    # Station, nötige Qualifikation, Bedarf
│       │   │   ├── qualification.model.ts              # z. B. Stapler, Presse P2
│       │   │   └── conflict.model.ts                   # Art, Schichten, Meldung
│       │   ├── time-math/                              # Rechnen mit Zeiten
│       │   │   ├── time.constants.ts                   # 15-Minuten-Raster, Millisekunden
│       │   │   ├── duration.ts (+ .spec.ts)            # Dauer, auch über Nacht
│       │   │   ├── snap-to-grid.ts (+ .spec.ts)        # auf 15 Minuten runden
│       │   │   └── time-to-position.ts (+ .spec.ts)    # Zeit zu Pixel und zurück
│       │   └── rules-engine/                           # Prüfungen als reine Funktionen
│       │       ├── overlap.rule.ts (+ .spec.ts)        # doppelt verplant
│       │       ├── rest-time.rule.ts (+ .spec.ts)      # Ruhezeit zu kurz
│       │       ├── qualification.rule.ts (+ .spec.ts)  # Qualifikation fehlt
│       │       ├── hours-balance.ts (+ .spec.ts)       # Soll gegen Ist
│       │       ├── capacity.ts (+ .spec.ts)            # Besetzung gegen Bedarf
│       │       └── validate-schedule.ts (+ .spec.ts)   # ruft alle Regeln auf
│       ├── data-access/                                # Daten holen, halten, speichern
│       │   ├── mock/mock-data.generator.ts             # erzeugt Testdaten
│       │   ├── storage/schedule-storage.service.ts     # speichert im Browser
│       │   ├── store/
│       │   │   ├── schedule.store.ts                   # Mitarbeiter, Schichten, Konflikte
│       │   │   └── view-settings.store.ts              # Zoom, Suche, Filter, Zeitraum
│       │   └── workers/                                # später: Prüfung im Hintergrund
│       ├── layout/                                     # Rahmen um jede Seite
│       │   ├── app-shell/                              # Navigation plus router-outlet
│       │   ├── main-nav/                               # Seitenleiste, mobil als Menü
│       │   ├── top-bar/                                # Benachrichtigungen, Hilfe, Konto
│       │   └── navigation.config.ts                    # Menüpunkte und Untermenü
│       ├── features/                                   # fachliche Seiten
│       │   ├── placeholder/                            # Seite für noch fehlende Menüpunkte
│       │   └── planning-matrix/
│       │       ├── planning-matrix.ts / .html / .scss  # Seite, setzt alles zusammen
│       │       ├── components/
│       │       │   ├── planning-toolbar/               # Datum, Zoom, Suche, Filter
│       │       │   ├── matrix-viewport/                # Scrollbereich, Virtual Scrolling
│       │       │   ├── timeline-header/                # Tage und Stunden oben
│       │       │   ├── employee-sidebar/               # feste Mitarbeiterspalte links
│       │       │   ├── employee-cell/                  # Name, Qualifikation, Saldo
│       │       │   ├── matrix-row/                     # Zeitzeile eines Mitarbeiters
│       │       │   ├── shift-block/                    # ein Schichtbalken
│       │       │   ├── rest-gap/                       # schraffierte Ruhezeit-Lücke
│       │       │   ├── capacity-row/                   # Besetzung je Zeitfenster
│       │       │   ├── conflict-panel/                 # Liste aller Konflikte
│       │       │   └── shift-dialog/                   # Schicht anlegen und ändern
│       │       ├── directives/
│       │       │   ├── shift-drag.directive.ts         # Schicht ziehen
│       │       │   └── shift-resize.directive.ts       # verlängern und kürzen
│       │       └── services/
│       │           └── viewport-range.service.ts       # was ist gerade sichtbar
│       └── shared/                                     # wiederverwendbar, ohne Fachwissen
│           ├── ui/                                     # je Element ein Ordner
│           │   ├── button/
│           │   │   ├── button.ts                       # Inputs und Outputs
│           │   │   ├── button.html                     # Aufbau
│           │   │   ├── button.scss                     # Varianten und Zustände
│           │   │   └── button.spec.ts                  # Tests
│           │   ├── nav-item/                           # Menü-Eintrag mit Icon
│           │   ├── icon-button/                        # Button nur mit Icon
│           │   ├── button-group/                       # Auswahl, z. B. Zoomstufe
│           │   ├── badge/                              # Zähler und Kennzeichen
│           │   ├── toast/                              # kurze Rückmeldung
│           │   ├── search-input/                       # Suchfeld
│           │   ├── dropdown/                           # Auswahlliste
│           │   └── dialog/                             # Fenster über der Seite
│           ├── directives/tooltip.directive.ts         # Hinweis bei Hover und Fokus
│           └── pipes/
│               ├── clock-time.pipe.ts                  # Zeitpunkt zu 06:00
│               └── hours-balance.pipe.ts               # Saldo zu +1,5 h
├── angular.json                                        # Build-Einstellungen
├── package.json                                        # Abhängigkeiten und Skripte
└── README.md                                           # Projekt, Start, Screenshots
```
