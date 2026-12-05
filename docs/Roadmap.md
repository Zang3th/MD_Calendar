# MD_Calendar

#Archived
## Projektbasis

#Version
- 0.0.1

#Date
- 09.11.2026

### Konzept

- [x] ~Optionen evaluieren (Google-Frontend, Plugin, eigene Entwicklung, ...)~
- [x] ~Open-Source-Recherche (Kalender, Todo-Planer)~
- [x] ~Konzept ausarbeiten~
- [x] ~Tech-Stack festlegen~
- [x] ~Projekt-Doku erstellen~

### Design

- [x] ~5 UI-Mockups evaluieren~
- [x] ~Favoriten auswählen => *Aurora*~
- [x] ~UI anpassen, Typografie und Radien bestimmen~
- [x] ~Control- und Headerbar ausarbeiten~
- [x] ~Farbschema festlegen => *Nord* (Intern: `03b`)~
- [x] ~Logo erstellen => *Orbit C*~
- [x] ~Finished-Sound erstellen => *Arpeggio*~

### Repo-Grundgerüst

- [x] ~`MD_Calendar.html`, `app.js` und `styles.css` erstellen~
- [x] ~`vendor/`: SortableJS, dayjs, Plus Jakarta Sans~
- [x] ~`jsconfig.json` mit `checkJs`~
- [x] ~Harness: `npm run verify` (Typen, Lint, Architektur, Unit, E2E)~

### Format

- [x] ~Golden File `Calendar`~
- [x] ~Golden File `Backlog`~
- [x] ~Golden File `Contacts`~
- [x] ~Golden File `Holidays`~
- [x] ~Golden File `Config`~

#Archived
## Wochenkalender

#Version
- 0.1.0

#Date
- 10.11.2026

#Info
Erste nutzbare Version: Ordner öffnen, Woche ansehen, Einträge pflegen und speichern.

### Daten

- [x] ~Speicher-Adapter für den lokalen Ordner umsetzen (Basis: MD_Manager `io/files.js`)~
- [x] ~Parser + Serializer für `Calendar.md` gegen die Golden File entwickeln~
- [x] ~Letzten Ordner merken => Öffnen mit einem Klick~
- [x] ~Externe Änderungen erkennen => neu laden oder überschreiben~

### Shell

- [x] ~Headerbar umsetzen (Logo, Monat, KW, Navigation, View-Switcher)~
- [x] ~Farben + Glas-Optik aus `03b` übernehmen~
- [x] ~Icon-Sprite übernehmen + Icon-Test ergänzen~
- [x] ~Notificationssystem + Tooltips aus MD_Manager übernehmen~
- [x] ~Startprüfung umsetzen~

### Woche

- [x] ~Wochenansicht quer + hochkant umsetzen~
- [x] ~Tageskopf mit Heute-Markierung~
- [x] ~Erledigte + überfällige Einträge darstellen~
- [x] ~Vergangene Tage dimmen~
- [x] ~Abstände verfeinern und vereinheitlichen~

### Bearbeiten

- [x] ~Eintragsdialog umsetzen (Titel, Datum, Uhrzeit, Ort, Notiz)~
- [x] ~Anlegen über „+ Neu" und den Knopf am Tag~
- [x] ~Löschen ohne Rückfrage, Hinweis auf `Strg+Z`~
- [x] ~Soundsystem aus MD_Manager übernehmen~
- [x] ~Abhaken mit *Arpeggio* + Lautsprecher-Knopf zum Stummschalten~
- [x] ~Drag & Drop innerhalb eines Tages und zwischen Tagen~

### Speichern

- [x] ~Undo/Redo-System aus MD_Manager übernehmen~
- [x] ~Speichern per `Strg+S` + Anzeige im Header~
- [x] ~Versionsprüfung vor jedem Schreiben~
- [x] ~Warnung beim Schließen mit ungespeicherten Änderungen~

### Release

- [x] ~Docs aktualisieren~

#Archived
## Monatskalender und Serien

#Version
- 0.2.0

#Date
- 10.11.2026

### Monat

- [x] ~Monatsansicht umsetzen (KW-Spalte, Überlauf „+N")~
- [x] ~Standardansicht je Ausrichtung => quer *Woche*, hochkant *Monat*~
- [x] ~Drag & Drop im Monat~

### Serien

- [x] ~Regeln umsetzen (täglich, wöchentlich, monatlich nach Datum + Position, jährlich)~
- [x] ~Vorkommen für den sichtbaren Zeitraum berechnen + cachen~
- [x] ~Serie im Dialog anlegen + bearbeiten~
- [x] ~Vorkommen abhaken + löschen~
- [x] ~Serie ab hier beenden~

### Mehrtägig

- [x] ~`## Multi-day` parsen + schreiben~
- [x] ~Balken in Woche + Monat, überlappende stapeln~
- [x] ~Umschalten im Dialog per Icon => Von-bis-Zeitraum~

### Release

- [x] ~Docs aktualisieren~

#Archived
## Backlog und Tags

#Version
- 0.3.0

#Date
- 10.11.2026

### Backlog

- [x] ~`Backlog.md` parsen + schreiben~
- [x] ~Panel umsetzen (quer rechts, hochkant unten)~
- [x] ~Drag & Drop zwischen Backlog und Tagen~
- [x] ~Sortieren + zwischen Gruppen verschieben~
- [x] ~„Ins Backlog" im Dialog~

### Feiertage

- [x] ~Skript für `Holidays.md` (NRW) außerhalb des Repos schreiben => Python im ClaudeHub, Daten per API~
- [x] ~Feiertage parsen und im Tageskopf anzeigen~
- [x] ~Knopf + Ansicht der Feiertagsübersicht festlegen~
- [x] ~Feiertagsübersicht umsetzen (Icon im Header, Panel mit Feiertagen + Schulferien)~

### Tags

- [x] ~Festlegen, wo das Tag-Icon erscheint => Kachel + Balken~
- [x] ~Einträge mit Tag-Farbe darstellen~
- [x] ~`Config.md` einlesen~
- [x] ~Tag im Dialog wählen können~

### Mehrtägig

- [x] ~Balken ziehen => verschieben + Anfang/Ende ändern~

### Release

- [x] ~Docs aktualisieren~

#Archived
## Kontakte

#Version
- 0.4.0

#Date
- 10.11.2026

#Info
Die Kontakte-Ansicht wird ein vollwertiger Kontakt-Editor. `Contacts.md` bleibt die Datenquelle.

### Vorbereitung

- [x] ~Informieren + Recherchieren => An Best-Practices anderer Parser orientieren~
- [x] ~Offene Fragen klären (29.02., Duplikate beim Import, Fotos, Spitzname im Badge)~
- [x] ~Parser + Serializer für `Contacts.md` gegen die Golden File entwickeln~

### Editor

- [x] ~Liste mit Suche, Filtern + Sortierung umsetzen~
- [x] ~Detailansicht mit allen Feldern umsetzen~
- [x] ~Anlegen, Löschen, Gruppen verwalten~
- [x] ~`tel:` / `mailto:` + Adresse kopieren~

### Kalender

- [x] ~Geburtstage + Jahrestage im Tageskopf, mit Alter + „+X"~
- [x] ~Klick auf Badge öffnet den Kontakt~

### vCard

- [x] ~Import mit Duplikat-Erkennung~
- [x] ~Export pro Kontakt und als ganze Liste~

### Tag-Icons

- [x] ~Icon-Satz für Tags gestalten (`res/tag-icons/`)~
- [x] ~Tag-Icon auf Kachel + Balken anzeigen~
- [x] ~Unbekannte Icon-ID in `Config.md` als Fehler melden~
- [x] ~Tags als Dropdown-Liste zur Auswahl => Default ist leer~

### Release

- [x] ~Docs aktualisieren~

#Archived
## Suche, Shortcuts und Import

#Version
- 0.5.0

#Date
- 10.11.2026

### Suche

- [x] ~Fuzzy-Suche über den ganzen Kalender~
- [x] ~Sprung zum Treffer~

### Shortcuts

- [x] ~Weitere Shortcuts festlegen => Nutzer fragen + Vorschläge machen~
- [x] ~Shortcuts umsetzen (T mit Scroll-Animation)~
- [x] ~Hilfe-Übersicht umsetzen~
- [x] ~Rechtsklick kopiert Aufgaben~
- [x] ~Gedrückte linke Maustaste multiselektiert Aufgaben~
- [x] ~Mausrad-Scrollen durch die Wochen und Monate aktivieren (one-at-a-time)~

### Import

- [x] ~ICS-Import der Google-Historie in `Calendar.md`~
- [x] ~ICS-Import einzelner Einladungen~

### Bugs und Verbesserungen

- [x] ~Logo überall rahmenlos anzeigen (bspw. Browser-Tab)~
- [x] ~Startseite nur mit minimaler Ansicht (Headerbar zeigt nicht funktionale Dinge an)~
- [x] ~Erstmal alle Tooltips rauswerfen => einzelne werden später wieder nachgepflegt~
- [x] ~"+ Eintrag"-Button kann raus => Doppelklick auf Tag triggert Neu-Dialog mit dem Tag als Vorauswahl~
- [x] ~"+ Neu"-Button auf "+" kürzen~
- [x] ~New-Menu aufräumen: Kalenderauswahl, Uhrzeitauswahl, sauber + klare Pre-Selection, Dropdown und Auswahl in passendem CSS~
- [x] ~Notifications anzeigen wenn bspw. versucht eine Serie zu verschieben~
- [x] ~Der aktuelle Tag ist nicht gut genug erkennbar, wenn er nicht mittig liegt. Man schaut erstmal auf das Licht in der Mitte~
- [x] ~Mute-Button in Options-Menü rechts vom New-Button schieben~
- [x] ~Das Holiday-Skript sollte sich an deutsche Normen und übliche Bezeichnungen für Feiertage halten~
- [x] ~Wenn Urlaube hinterlegt sind, werden sie auch im Menü "Feiertage ..." angezeigt (oberhalb der Schulferien)~
- [x] ~Die Aufgaben einer gesamten Woche brauchen sich nicht nach unten verschieben, wenn irgendwann am Ende der Woche ein Multi-day Event startet~
- [x] ~Rechtsklick auf Item => Nicht erledigt, Kopieren, Löschen~
- [x] ~Die Navigation (rechts/links) springt mit unterschiedlich langen Monatsnamen~

### Release

- [x] ~Docs aktualisieren~

#Archived
## Refactorings

#Version
- 0.6.0

#Date
- 10.11.2026 - 16.11.2026

### MD_Libs

- [x] ~Auf MD_Libs als Applikationskern umsteigen~
- [x] ~Tests anpassen und reduzieren~
- [x] ~Dokumentation und README anpassen~

### Bugs und Verbesserungen

- [x] ~Tag-Icons für Spielen + Finanzen ergänzen~
- [x] ~Header: Pfeile + KW raus, „+“, Undo, Redo + Speichern wie MD_Manager~
- [x] ~Header rechts: Hilfe, Ton, Ferien, Backlog => Optionsmenü entfällt~
- [x] ~Suche nur per `F`, als Leiste unten mittig~
- [x] ~Hilfe als Panel wie die Ferienansicht, mit Tastenkappen in drei Spalten~
- [x] ~Heute auf `H`~
- [x] ~Kalender importieren nur noch auf der Startseite~
- [x] ~Notifications knapp, zentriert + nur so breit wie nötig~
- [x] ~Ordner-Meldung eindeutig („Ordner „…“ geöffnet“)~
- [x] ~Kontextmenü ohne Tastenkürzel~
- [x] ~Kein Hover-Highlight in reinen Anzeige-Panels~
- [x] ~Wiederholungs-Icon größer + vertikal zentriert~
- [x] ~Hintergrundlicht in der Mitte entfernt~
- [x] ~Rahmen von Header + Hintergrund entfernt~
- [x] ~Undo-Zähler: unveränderter Stand gilt als gespeichert~
- [x] ~Übersetzung: Das ganze Projekt auf Englisch umstellen~

### Release

- [x] ~Docs + README aktualisieren~

#Archived
## Dummy-Daten

#Version
- 0.7.0

#Date
- 16.11.2026 - 19.11.2026

### Allgemeines

- [x] ~Dummy-Daten erstellen und ablegen~
- [x] ~Holidays korrekt erzeugen und ablegen~
- [x] ~MD_Calendar.json ausarbeiten und erstellen~

### Backlog

- [x] ~Gruppen minimieren können~
- [x] ~Gruppen und Tag-Zuordnungen reparieren~
- [x] ~Controls reparieren~
- [x] ~Single-Left-Click: New ToDo~

### Kontakte

- [x] ~Jeder Tag-Wechsel bspw. bei Telefonnummer erzeugt einen Save-State?~
- [x] ~Grundsätzlich überarbeiten~

### Neu-Dialog

- [x] ~Grundsätzlich überarbeiten~

### Startseite

- [x] ~Grundsätzlich überarbeiten~

### Suche

- [x] ~Scrollbar fixen~
- [x] ~Springen + Highlighting fixen~

### Controls

#### Wochen- und Monatsansicht
- [x] ~Single-Left-Click auf den Body vom Tag: New ToDo~
- [x] ~STRG + X ergänzen~
- [x] ~Hover mit Tastatureingabe muss funktionieren~
- [x] ~Single-Right-Click auf ToDo: Schnelle, einzelne Kopie~
- [x] ~Right-Click: Ansonsten komplett abklemmen~

#### Nur in der Wochenansicht
- [x] ~Double-Left-Click den Header vom Tag: Focus-Mode~
- [x] ~Middle-Click-Hold: Drag View (Ziehen + Snap auf Tage)~

### Bugs und Verbesserungen

- [x] ~Tabs in der Feiertage-/Urlaubsansicht~
- [x] ~Notifications verbessern~
- [x] ~Zeiträume: CSS verbessern~
- [x] ~+-Button: New/Import~
- [x] ~Alignment von Karten links/rechts anpassen~
- [x] ~Größe von Icons anpassen~
- [x] ~Monatsansicht: +X Verhalten anpassen~
- [x] ~Hochkantansicht: CSS fixen~
- [x] ~Tastaturhighlighting abklemmen~
- [x] ~Drag-and-Drop Test zwischen Backlog und Tagen ist wackelig im parallelen Lauf~
- [x] ~Highlighting von markierten ToDos fixen~
- [x] ~?-Menü überarbeiten + Rechtsklick ergänzen~
- [x] ~Überfällige Einträge visuell markieren~
- [x] ~Sprung-Animation verformt Icons => Visual Glitch~
- [x] ~Loading-Animation beim Save hinzufügen um Schreibzyklen zu maskieren~
- [x] ~Save/Saving/Saved muss immer gleich breit bleiben~
- [x] ~Notification für "Changed externally" anpassen~

### Release

- [x] ~Screenshots erneuern~
- [x] ~Docs + README aktualisieren~

## Umstieg und Nutzung

#Version
- 0.8.0

#Date
- 23.11.2026 - 26.11.2026

#Info
Ab hier ersetzt MD_Calendar den Google-Kalender als Daily-Driver.

### Umstieg

- [x] ~Ordner ins NAS-Backup aufnehmen~
- [x] ~Stichtag festlegen => 23.11.2026~
- [x] ~Kalenderdaten exportieren~
- [x] ~Kalender: Einträge neutralisieren, einordnen und taggen~
- [x] ~Kontaktdaten exportieren~

### Tags

- [x] ~Friends ergänzen~
- [x] ~Tech ergänzen~

### Bugs und Verbesserungen

- [x] ~Farben für die Tags finalisieren~
- [x] ~Highlight-Animation verbessern~
- [x] ~Serien löschen verbessern~
- [x] ~Rechtschreibkorrektur überall ausschalten~
- [x] ~Enter und CTRL + Enter in Notes~
- [x] ~Links und URLs navigierbar machen~
- [x] ~Erneuter Klick auf den +-Button darf nichts bewirken~
- [x] ~New-Dialog: Markieren darf die Sicht nicht schließen~
- [x] ~Focus-View verbessern~
- [x] ~CSS anpassen~
- [x] ~DayOff ergänzen~
- [x] ~Copy/Paste bestmöglich der Mauszeigerposition nach ausführen~

### Release

- [x] ~Docs + README aktualisieren~

## Synchronisierung

#Version
- 0.9.0

#Date
- 26.11.2026 - 28.11.2026

### Synchronisierung

- [x] ~Feature ausarbeiten~
- [x] ~Feature implementieren~
- [x] ~Google-Auth hinterlegen~
- [x] ~Feature testen~

### Bugs und Verbesserungen

- [x] ~Sync: Dünne Schrift neben dem Header wegnehmen~
- [x] ~Sync: Nach Überprüfung ob lokal mit Google kolidiert muss sich das Icon wieder ändern~
- [x] ~Sync: Status-Icon verschönern => Schwarze Border etc.~
- [x] ~Sync: Solange keine Transaktion läuft, sind Klicks in den Hintergrund zum Schließen noch erlaubt~
- [x] ~Sync: Kein separater Close-Button im Footer~
- [x] ~Sync: Startseite verbessern~

### Release

- [x] ~Docs + README aktualisieren~

#Pinned
## Feintuning

#Version
- 0.9.1

#Date
- 01.12.2026 - TBD

### Statistiken und Analyse

- [ ] Feature ausarbeiten

### Bugs und Verbesserungen

- [x] ~Monatsansicht: Highlighting vom aktuellen Tag verbessern~
- [x] ~Länge der Feiertagsübersicht anpassen~
- [x] ~Leere Tags aus dem Backlog entfernen~
- [x] ~Icons nach Backlog-Collapse fixen~
- [x] ~Lösung im UI finden, wenn Termine Notizen haben~

### Release

- [ ] Docs + README aktualisieren