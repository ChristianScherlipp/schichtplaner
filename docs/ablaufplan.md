# Schichtplaner: Ablaufplan

Stand 10.12.2026

## Projekt und Umfang

Wir bauen in Angular ein Planungsraster, mit dem eine Produktion Mitarbeiter in Schichten einteilt und Regelverstöße sofort sieht. Hauptziel ist flüssiges Scrollen bei großen Datenmengen.

| In Version 1 | Später, optional |
|---|---|
| Raster mit 2D-Virtual-Scrolling im 15-Minuten-Takt | Web Worker für Massenprüfung |
| Warnungen: Ruhezeit, Qualifikation, Überschneidung | Auto-Scheduling |
| Stundensaldo und Besetzung gegen Bedarf | Undo/Redo |
| Schichten anlegen, ziehen, verlängern, löschen | Backend mit Login |
| Testdaten, Speichern im Browser | Maschinen und Räume als eigene Zeilen |
| Navigation: Seitenleiste und obere Leiste, mobil als Menü | Seiten für Dashboard, Abwesenheiten, Mitarbeiter, Stationen, Konflikte, Berichte, Einstellungen |


## Zusammenarbeit

Der Plan funktioniert allein und zu dritt. Phase 0 und 1 macht man zusammen, danach gibt es drei getrennte Pakete.

| Paket | Inhalt | Ordner | Zu dritt | Allein |
|---|---|---|---|---|
| A Logik | Zeitrechnung, Regeln, Tests | `core/` | Person 1 | zuerst |
| B Elemente | Buttons und weitere Bausteine, Navigation, Toolbar, Konfliktliste | `shared/`, `layout/` | Person 2 | danach |
| C Raster | Zeitachse, Seitenleiste, Scrolling | `features/` | Person 3 | zuletzt |


Steigt jemand aus, bleibt sein Paket als offene Issues liegen und wird von den anderen übernommen. Kein Paket wartet auf ein anderes, solange die Datenmodelle aus Phase 1 stehen.

## Arbeitsablauf

Sechs Phasen nacheinander; nur in Phase 2 wird parallel gearbeitet. Eine Phase ist fertig, wenn alle Punkte in der Spalte „Fertig, wenn“ erfüllt sind.

### Phase 0: Vorbereitung (alle)

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| 0.1 | Mitstreiter fragen, verfügbare Zeit klären | Zusagen oder Absagen liegen vor |
| 0.2 | GitHub-Repo und Projekt-Board anlegen | alle haben Zugriff |
| 0.3 | `ng new schichtplaner --style=scss`, Linting und Prettier | Projekt startet bei allen |
| 0.4 | Ordnerstruktur anlegen | Struktur ist auf main |
| 0.5 | Farben, Abstände, Schrift als SCSS-Variablen | `_variables.scss` ist abgestimmt |
| 0.6 | Aufgaben aus diesem Plan als Issues erfassen | jede Aufgabe hat ein Issue |


### Phase 1: Fundament (alle zusammen)

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| 1.1 | Datenmodelle: Mitarbeiter, Schicht, Station, Qualifikation, Konflikt | alle verstehen jedes Feld |
| 1.2 | Regeln fachlich festlegen und Ruhezeiten im Arbeitszeitgesetz nachlesen | Regeln stehen in `docs/regeln.md` |
| 1.3 | Testdaten-Generator | 200 Mitarbeiter über 4 Wochen erzeugbar |
| 1.4 | Menüpunkte und Routen festlegen | alle Routen stehen in app.routes.ts |


### Phase 2, Paket A: Logik

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| A1 | Zeitrechnung: Dauer, Raster, Zeit zu Pixelposition | Tests inklusive Nachtschicht und Zeitumstellung grün |
| A2 | Regel Überschneidung | Tests grün |
| A3 | Regel Ruhezeit | Tests grün |
| A4 | Regel Qualifikation | Tests grün |
| A5 | Stundensaldo und Besetzung je Zeitfenster | Tests grün |


### Phase 2, Paket B: Elemente

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| B1 | Button und Icon-Button | alle Varianten und Zustände sichtbar |
| B2 | Button-Gruppe für den Zoom | Auswahl wird gemeldet |
| B3 | Badge, Tooltip, Toast | per Tastatur und Maus nutzbar |
| B4 | Suchfeld und Dropdown | Auswahl wird gemeldet |
| B5 | Dialog | schließt mit Escape und Button |
| B6 | Toolbar und Konfliktliste aus den Elementen | läuft mit Testdaten |
| B7 | Navigation: Menü-Eintrag, Seitenleiste, obere Leiste | aktiver Punkt ist markiert, Seiten wechseln |
| B8 | Mobiles Menü | öffnet per Button, schließt mit Escape und Klick daneben |


### Phase 2, Paket C: Raster

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| C1 | Statisches Raster mit wenigen Daten | entspricht dem Entwurf |
| C2 | Feststehende Zeitachse und Mitarbeiterliste | beide scrollen synchron mit |
| C3 | Vertikales Virtual Scrolling | nur sichtbare Zeilen im DOM |
| C4 | Horizontales Virtual Scrolling | nur sichtbarer Zeitraum im DOM |
| C5 | Schichtbalken mit Signal-Inputs | Balken sitzen zeitlich richtig |


### Phase 3: Zusammenführen

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| 3.1 | SignalStore mit flachen Maps und Zellen-Index | Raster liest nur aus dem Store |
| 3.2 | Regeln als `computed` anbinden | Warnungen erscheinen an der Schicht und in der Liste |
| 3.3 | Zoom, Suche, Filter | Raster reagiert ohne Neuladen |
| 3.4 | Raster in das App-Gerüst mit Navigation setzen | Raster läuft neben der Navigation und scrollt weiter flüssig |


### Phase 4: Interaktion

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| 4.1 | Schicht anlegen, bearbeiten, löschen | Dialog schreibt in den Store |
| 4.2 | Schicht ziehen | rastet auf 15 Minuten ein |
| 4.3 | Schicht verlängern und kürzen | Warnungen aktualisieren sich sofort |
| 4.4 | Speichern im Browser | Stand bleibt nach Neuladen |


### Phase 5: Abschluss

| Nr. | Aufgabe | Fertig, wenn |
|---|---|---|
| 5.1 | Scroll-Leistung mit den Browser-Werkzeugen messen und verbessern | Messwerte stehen in der README |
| 5.2 | Tastaturbedienung und Fehlerfälle prüfen | gefundene Fehler sind Issues |
| 5.3 | README mit Screenshots und Architektur | Fremde verstehen das Projekt |
| 5.4 | Auf eigenem Server veröffentlichen | Live-Link funktioniert |


## Ordnerstruktur

Siehe [architektur.md](architektur.md).

## Wiederverwendbare Elemente

Alles, was mehrfach vorkommt, wird einmal in `shared/ui` gebaut und nur über Inputs und Outputs gesteuert.

| Element | Inputs | Outputs | Verwendet in |
|---|---|---|---|
| Button | label, variant, disabled | clicked | Toolbar, Dialog |
| Icon-Button | icon, ariaLabel, disabled | clicked | Wochenwechsel, Dialog schließen, obere Leiste, Menü-Button |
| Button-Gruppe | options, selected | selectedChange | Zoomstufe |
| Badge | text, tone | keine | Konfliktzähler, Qualifikationen |
| Tooltip | text | keine | Schichtbalken, Icon-Buttons |
| Toast | message, tone | closed | Rückmeldungen |
| Suchfeld | value, placeholder | valueChange | Mitarbeitersuche |
| Dropdown | options, selected | selectedChange | Stationsfilter, Dialog |
| Dialog | title, open | closed | Schicht bearbeiten |
| Nav-Eintrag | label, icon, route, children | keine | Seitenleiste (Desktop und mobiles Menü) |


Neue Elemente erst bauen, wenn sie an einer zweiten Stelle gebraucht werden oder in dieser Tabelle stehen.

## Regeln für alle

- Ein Issue je Aufgabe, ein Branch je Issue, zum Beispiel `feature/a3-rest-time`.
- Merge auf main nur per Pull Request. Im Team prüft eine zweite Person, allein prüft man selbst.
- Commits nach Conventional Commits, zum Beispiel `feat: add rest time rule`.
- Gemeinsame Dateien (Modelle, Store, Variablen, `package.json`) nur nach Absprache ändern.
- Eine Funktion hat eine Aufgabe und höchstens 14 Zeilen.
- Dateinamen in kebab-case, Code und Kommentare auf Englisch, CSS-Klassen nach BEM, kein `!important`.
- Standalone-Komponenten, Signals, `OnPush`.
- Regeln und Zeitrechnung bekommen Tests, bevor sie ins Raster eingebaut werden.

## Rahmen und Zeitplan

Die Mitstreiter sind dabei. Deadline ist Mitte April 2027, jede Person hat nur ein paar Stunden pro Woche. Veröffentlicht wird auf dem eigenen Server.

Die Termine sind ein Vorschlag mit Pause über den Jahreswechsel und einer Pufferwoche am Ende.

| Phase | Fertig bis |
|---|---|
| 0 Vorbereitung | 20.12.2026 |
| 1 Fundament | 17.01.2027 |
| 2 Pakete A, B, C | 28.02.2027 |
| 3 Zusammenführen | 14.03.2027 |
| 4 Interaktion | 28.03.2027 |
| 5 Abschluss | 11.04.2027 |

## Offene Punkte

- [ ] Wie viele Stunden pro Woche hat jede Person?
