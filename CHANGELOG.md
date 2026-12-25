# flow-werk.de – Website-Changelog

Änderungen an der Website selbst (Design, Struktur, Deployment). Die
funktionalen Änderungen der Software sumFlow stehen ausschließlich in
`changelog.html`.

---

## 2026-12-24

- **Impressum:** Umsatzsteuer-Identifikationsnummer (§ 27a UStG) und
  Wirtschafts-Identifikationsnummer (§ 139c AO) ergänzt, in `index.html`,
  `websites.html` und `sumflow.html` (neue Felder `ustid`/`widnr` im
  Versionsblock). Der Hinweis nach § 19 UStG bleibt
- `links.html`: USt-IdNr. in der Impressum-Zeile ergänzt

## 2026-12-17

- **sumFlow 3.9.0 veröffentlicht:**
  - `changelog.html`: Eintrag „Version 3.9.0 – Dezember 2026“, wörtlich aus
    dem 3.9.0-Abschnitt der App-CHANGELOG; Badge „Aktuelle Version“ verschoben
  - `sumflow.html`: Versionsblock `v`/`date` und JSON-LD
    `softwareVersion`/`datePublished` auf 3.9.0 / Dezember 2026
  - Download-Links auf `sumFlow-Installer-3.9.0.dmg` und
    `sumFlow-Setup-3.9.0.exe`, Windows-Größe „ca. 27 MB“
  - `sitemap.xml`: `lastmod` für `sumflow.html` und `changelog.html`
- **Editionen auf `sumflow.html`:** Preiskarte heißt „sumFlow“
  („Einzellizenz für Kleinunternehmer nach § 19 UStG“); neue Karte
  „sumFlow Pro – In Vorbereitung“ ohne Preis, ohne Kaufmöglichkeit und
  ohne Funktionsliste; zwei FAQ-Einträge (Unterschied der Editionen,
  bisherige Schlüssel gelten weiter). JSON-LD `offers` und
  `SALES_ENABLED` unverändert
- **Markenstimme „wir“:** `websites.html` spricht nicht mehr als „ich“,
  sondern als „wir“ (11 Stellen). Das Kundenzitat bleibt im Wortlaut
- **sumFlow Pro vorbereitet (nicht sichtbar):** Schalter `PRO_ENABLED`
  und Datenblock `PRO` in `sumflow.html`. Bei `false` bleibt die Seite
  unverändert (gegen den Live-Stand geprüft). Bei `true` erscheint Pro als
  dritte Preiskarte mit Preis, Funktionen und eigenem Stripe-Link, und die
  FAQ-Antworten wechseln. Das Kauf-Fenster zeigt Edition und Betrag.
  Ablauf in der README unter „sumFlow Pro starten“
- `sumflow.html`: Konsolenfehler behoben, wenn der Mauszeiger eine Karte
  schnell verlässt
- `tools/changelog2html.py`: erzeugt den HTML-Block für `changelog.html`
  aus der CHANGELOG.md des App-Projekts (gegen 3.8.0/3.7.1/3.7.0 geprüft)

## 2026-12-12

- **Bewegung und Material nach Apple-Prinzipien** (Glas, Unschärfe und
  Schatten werden ins CI aufgenommen). Neu: `assets/flow-ui.css` und
  `assets/flow-ui.js`, geladen von `index`, `websites`, `sumflow`,
  `changelog`, `links`:
  - Mobilmenü: unter 861 px gab es bisher gar kein Menü. Jetzt runder
    Menüknopf, Glas-Sheet von unten, mit dem Finger ziehbar und
    wegwischbar (Federn, Schwung-Projektion, Gummiband), Escape, Fokusführung
  - Druck-Feedback auf Buttons, Linkkarten und Schließen-Knöpfen
  - Rechtstext- und Impressum-Fenster wachsen aus dem angeklickten Link
    und schrumpfen dorthin zurück; auf dem Handy nach unten wegwischbar;
    Escape schließt nur das oberste Fenster; Tab bleibt im Fenster;
    Fokus kehrt zum Auslöser zurück
  - FAQ auf `sumflow.html`: Antworten öffnen per Feder, jederzeit umkehrbar
  - „Weniger Transparenz“ und „Mehr Kontrast“ der Systemeinstellungen
    werden respektiert; „Weniger Bewegung“ blendet über statt zu gleiten
  - `index.html`: Navigation klappt einheitlich bei 860 px um
- `changelog.html`: Footer repariert. Impressum, AGB, Widerruf und EULA
  riefen eine Funktion auf, die es auf der Seite nicht gibt (Klick ohne
  Wirkung); jetzt Links auf `sumflow.html#impressum` usw., die das Fenster
  direkt öffnen. Produkt-/FAQ-Links zeigen auf `sumflow.html`, E-Mail-Link
  und Copyright/Version waren leer und sind gefüllt
- **Live-Stand wiederhergestellt:** Commit `cf7382b` vom 2026-12-03 (Live-Stand
  von flow-werk.de mit Referenzen und Instagram) lag nur auf dem Zweig
  `claude/adoring-darwin-d7bgnp` und fehlte in `main`, auf dem die Arbeit
  vom 11./12.12. aufbaute. Per Cherry-Pick übernommen: Abschnitt
  „Referenz“ auf `websites.html` (Plotterstüble, Physiotherapie Martin Ege)
  mit `referenzen/`, Instagram-Link im Footer aller Hauptseiten und
  `sameAs` im JSON-LD, Instagram-Absatz in beiden Datenschutzerklärungen,
  `sitemap.xml`-Daten. Konflikt im Footer von `sumflow.html` und
  `changelog.html` von Hand gelöst
- Durchgehend „du“: `websites.html` vom Siezen umgestellt (19 Stellen),
  „euren“ auf `index.html` → „deinen“
- `websites.html`: Hero-Button „Was ich mache“ → „Leistungen ansehen“
- `changelog.html`: Zurück-Link heißt „Zurück zu sumFlow“ (führte schon
  immer zu `sumflow.html`, hieß aber „Zurück zur Startseite“); toter
  Footer-Link „stafFlow“ zeigt auf `index.html#produkte`
- `sumflow.html`: vier Schließen-Buttons der Rechtstext-Fenster mit
  `aria-label="Schließen"`
- `.gitignore` für den lokalen Ordner `upload/`
- `404.html` neu: Wellen-Signet, das in der Mitte abreißt, Überschrift
  „Hier reißt der Flow ab.“, Wege zu Startseite, sumFlow und Websites;
  an die Design-Tokens angeschlossen, `<header>`/`<main>`, reduced-motion
- `sumflow.html`: nach Klick auf einen Download-Button erscheint darunter
  eine Bestätigung mit dem nächsten Installationsschritt
- Feinschliff `sumflow.html`: Etiketten „So einfach“, „Neu in 3.8“, „FAQ“
  wurden als große weiße Kästen dargestellt (Klasse `bc` kollidierte mit den
  Funktionskacheln) → Klasse `bl`; Mini-Übersicht der Dashboard-Kachel nicht
  mehr über der großen „01“; geschlossene Fenster (Impressum, AGB, Kauf …)
  jetzt wirklich verborgen (`visibility`), vorher per Tab erreichbar und für
  Screenreader lesbar; FAQ mit `aria-expanded`; Screenshots mit Breite/Höhe;
  Überschriftenfolge ohne Sprung (h4 → h3); Hinweisleiste als Bereich
- Alle Hauptseiten mit `<main>`; `links.html` mit `h1`; Footer-Link
  „Impressum“ sitzt auf derselben Linie wie die übrigen (`index.html`,
  `websites.html`); ausgewogene Zeilenumbrüche (`text-wrap`) auf
  `index.html`, `sumflow.html`, `websites.html`, `changelog.html`
- `websites.html`: „weiter laufen“ → „weiterlaufen“
- **Behoben:** Die beiden Screenshots auf `sumflow.html` wurden seit dem
  Feinschliff verzerrt dargestellt (feste `height`-Angabe ohne
  `height:auto`)
- Bilder `sumflow.html` als WebP in mehreren Breiten (`<picture>` +
  `srcset`, PNG bleibt als Rückfall): Ladevolumen der Seite von ≈ 1,1 MB auf
  198–324 KB je nach Gerät; der Hero-Screenshot wird unter 1025 px (dort
  ausgeblendet) gar nicht mehr geladen und hat sonst `fetchpriority="high"`.
  Neue Dateien: `screenshot-*-{800,1200,1600}.webp`,
  `beispiele/beispiel-*-{400,800}.webp`
- `.htaccess`: MIME-Typ und Caching für WebP, Komprimierung für Textdateien
  (nur wenn `mod_deflate` und `mod_filter` vorhanden sind)

## 2026-12-11

- Kontrast auf WCAG AA gebracht: `--ink-2` 66 → 74 %, `--ink-3` 44 → 64 %,
  `--on-navy-3` 44 → 55 %, `--teal-deep` `#0F8C7E` → `#0A7569` (alle
  gestalteten Seiten); hart codierte Grautöne in `changelog.html`,
  `sumflow.html` und den Datenschutzseiten ersetzt
- `sumflow.html`: Dashboard-Kachel unter 640 px einspaltig (Text lief auf dem
  Handy in eine schmale Spalte); Footer-Link „stafFlow“ zeigt auf
  `index.html#produkte` statt ins Leere und ist unterstrichen
- `PRODUCT.md` und `DESIGN.md` angelegt (nicht hochladen)
- `sumflow.html`, Preiskarte Einzellizenz: Solange `SALES_ENABLED=false`,
  zeigt sie statt des ausgegrauten „Aktuell nicht verfügbar“ den Hinweis
  „Kauf startet in Kürze …“ und einen aktiven Button „Kostenlos testen“
  (→ `#download`). Mit `true` erscheint wieder der Kaufen-Button.
- GitHub Pages abgeschaltet; die Website wird ausschließlich bei netcup
  (manueller Upload) betrieben
- Interne Umzugsnotiz `netcup-umzug.md` aus dem Repository entfernt
- `README.md` auf den aktuellen Veröffentlichungsablauf gebracht (manueller
  Upload statt GitHub Pages, vollständige Dateiliste, alte Installer nicht
  automatisch löschen)

## 2026-11-23

- **sumFlow 3.8.0** auf der Produktseite: Versionsangaben, Download-Links
  (`sumFlow-Installer-3.8.0.dmg`, `sumFlow-Setup-3.8.0.exe`) und JSON-LD
- `changelog.html`: Einträge 3.8.0 und 3.7.1 ergänzt (3.7.1 war auf der Seite
  noch nicht nachgetragen), Badge „Aktuelle Version" auf 3.8.0
- `sumflow.html`: neuer Abschnitt „PDFs aus einem Guss" mit den vier
  Beispiel-PDFs (Rechnung, Angebot, Mahnung, Lieferschein) als Bilder unter
  `beispiele/`; der interne Hinweis „assets/logo.png ersetzen" im
  Logo-Platzhalter ist auf den Bildern entfernt
- Funktionskacheln: Dashboard mit Beträgen und Doppelklick, einheitliches
  PDF-Layout, EÜR nach Zuflussprinzip, Sicherheitskopie vor Wiederherstellung
- Testversion präzisiert: Wasserzeichen „TESTVERSION", Lieferscheine ebenfalls
  nur in der Vollversion
- **Update-Regel geändert:** statt „Updates für 12 Monate" gilt jetzt „alle
  Updates der Hauptversion 3.x kostenlos, für 4.x neuer Schlüssel" — in
  Preisen, Produkttext, FAQ, AGB §3 und EULA Ziffer 3
- Lizenzschlüssel: Hinweis auf das neue Format (`SF1-`, digital signiert,
  Aktivierung beim ersten Start oder unter Einstellungen › Lizenz)
- FAQ: fünf neue Fragen (EÜR/Zuflussprinzip, Jahreswechsel, Kunden löschen,
  kostenlose Updates, Schlüssel wird nicht angenommen); „Was passiert nach
  12 Monaten?" entfällt, ebenso die Zusage einer vergünstigten Update-Lizenz
- `README.md`: Ablauf „Neue Version veröffentlichen" auf `sumflow.html`
  korrigiert

## 2026-11-13 (4)

- Hosting-Modell klargestellt: Vertrag und Domain laufen beim Kunden, flowWerk
  richtet ein und betreut. „Pflege und Hosting" heißt deshalb überall „Pflege
  und Betreuung" — `websites.html` (Leistungskarte, Aufzählung, Kontaktblock,
  strukturierte Daten), `index.html` und `links.html`
- `websites.html`: Formulierung „Auf Wunsch liegt die Seite bei mir" entfernt

## 2026-11-13 (3)

- `links.html` auf denselben variablen Schriftschnitt umgestellt wie die
  übrigen Seiten. Die drei statischen Dateien `fonts/manrope-latin-400-`,
  `-600-` und `-700-normal.woff2` werden nicht mehr gebraucht und müssen im
  Repo gelöscht werden — das Entpacken des Pakets entfernt sie nicht
- Im Ordner `fonts/` liegen damit genau zwei Schriftdateien und der Lizenztext

## 2026-11-13 (2)

- **Schriftart lokal eingebunden.** Manrope lag bisher bei Google Fonts; bei
  jedem Seitenaufruf ging die IP-Adresse der Besucher dorthin. Jetzt liefert
  der eigene Server die Schrift aus (`fonts/`, variabler woff2-Schnitt für die
  Strichstärken 200–800, SIL Open Font License). Betrifft alle acht Seiten;
  die `preconnect`- und Stylesheet-Verweise auf fonts.googleapis.com und
  fonts.gstatic.com sind ersatzlos entfallen
- Beide Datenschutzerklärungen: Absatz zur Schriftauslieferung ergänzt. Die
  Aussage „keine eingebetteten Drittdienste" stimmt damit jetzt auch

## 2026-11-13

- Neue Seite `websites.html`: Website-Erstellung als eigene Dienstleistung —
  Leistungen (Neubau, Überarbeitung, Pflege und Hosting), Arbeitsweise, Ablauf
  in vier Schritten, ein Abschnitt „wofür ich der Richtige bin und wofür nicht",
  Preise auf Anfrage, Kontakt per E-Mail mit vorbereitetem Betreff
- Startseite: neuer Abschnitt `#websites` unter dem Produktraster mit Verweis
  auf die neue Seite, dazu Einträge in Navigation und Fußzeile
- Startseite: Meta-Description erweitert, `knowsAbout` und `makesOffer` in den
  strukturierten Daten ergänzt
- `sitemap.xml` um `websites.html` erweitert

## 2026-11-11

- Beide Produkt-Screenshots gegen Aufnahmen aus sumFlow 3.7.0 getauscht
  (`screenshot-dashboard.png`, `screenshot-belege.png`)
- Kundennamen in beiden Screenshots durch Musternamen ersetzt, Kennzahlen
  im Dashboard durch Musterwerte — passend zur Mini-Vorschau in Kachel 01
  (Offen 2.430 €, Überfällig 480 €, Umsatz 11.840 €)

## 2026-11-06

- **Produkt umbenannt: finFlow heißt ab Version 3.7.0 sumFlow.** Alle Seiten,
  Titel, Meta-Angaben, strukturierten Daten und Schriftzüge umgestellt
- Produktseite liegt jetzt unter `sumflow.html`; unter `finflow.html` steht
  eine Weiterleitungsseite (Meta-Refresh, JavaScript und `canonical` auf die
  neue Adresse), damit alte Links und Lesezeichen weiter funktionieren
- `changelog.html`: Eintrag zu 3.7.0 ergänzt, Badge verschoben; Einträge bis
  3.6.2.2 nennen weiterhin finFlow, weil sie unter diesem Namen erschienen
  sind — dazu ein Hinweis unter der Überschrift
- `sumflow.html`: Version 3.7.0, Downloadpfade auf `sumFlow-Installer-3.7.0.dmg`
  und `sumFlow-Setup-3.7.0.exe`, `softwareVersion` und `datePublished` im
  JSON-LD nachgezogen
- `sitemap.xml` auf die neue Adresse umgestellt

## 2026-10-26

- `finflow.html`: Versionsbadge, Downloadlinks und strukturierte Daten auf
  finFlow 3.6.2.2 aktualisiert
- `changelog.html`: Versionen 3.6.2, 3.6.2.1 und 3.6.2.2 nachgetragen
- Suchmaschinen-Grundlagen ergänzt: `canonical`-Tags auf allen indexierbaren
  Seiten, `lastmod` in der Sitemap, fehlende Meta-Descriptions nachgetragen
- Strukturierte Daten als JSON-LD: `Organization` + `WebSite` auf der
  Startseite, `SoftwareApplication` (inkl. Preis und Systemvoraussetzungen)
  auf der finFlow-Seite
- `finflow.html`: Open-Graph- und Favicon-Angaben ergänzt (fehlten dort)
- `404.html`: auf `noindex` gesetzt
- **Impressum korrigiert**: Die Straße war in `finflow.html` zweimal als
  „Haldestraße" statt „Haldenstraße" hinterlegt (`pubStreet` und
  Muster-Widerrufsformular) — betraf Impressum, Datenschutzhinweis und AGB
  auf der Produktseite
- `index.html`: `og:image` auf absolute URL umgestellt (relative Pfade werden
  von manchen Diensten beim Teilen nicht aufgelöst), Bildmaße ergänzt
- Neues `logo-512.png` (quadratisches Primärlogo) als `logo` in den
  strukturierten Daten statt des 1200×630-Banners
- Produktabschnitt: Das nachgebaute Fenster „Rechnungsübersicht" ist entfernt —
  diese Ansicht gibt es in finFlow nicht. An seiner Stelle steht jetzt ein
  echter Screenshot der Ansicht „Belege & E-Rechnungen"
  (`screenshot-belege.png`), das zugehörige Attrappen-CSS wurde entfernt
- JSON-LD: beide Screenshots als `screenshot` hinterlegt
- `screenshot-dashboard.png` erneuert: zeigt jetzt die Oberfläche nach dem
  Rebrand. Die Kundennamen sind durch Musterdaten ersetzt (auf einer
  öffentlichen Seite haben echte Kundennamen nichts verloren), die
  macOS-Titelleiste ist abgeschnitten, weil die Seite einen eigenen
  Fensterrahmen zeichnet

## 2026-09-22 (2)

- Startseite neu gestaltet: Glasoberflächen, cursorgeführte Lichtreflexe und
  3D-Neigung auf den Produktkarten, animiertes Wellen-Logo, Scroll-Reveals
- Startseite um zwei Abschnitte ergänzt: Markensektion mit den vier CI-Werten
  und ein Kontaktabschluss
- `finflow.html` und `changelog.html` auf dieselbe Designsprache gehoben,
  Footer dort auf Graphite Navy umgestellt
- Datenschutzseiten: seitliches Scrollen auf schmalen Bildschirmen behoben

## 2026-09-22

- Website auf die neue flowWerk Corporate Identity umgestellt: Farben,
  Wellen-Logo, Manrope-Schrift und Layout auf allen Seiten (`index.html`,
  `finflow.html`, `changelog.html`, `404.html`, `datenschutz.html`,
  `datenschutz-flowwerk.html`) erneuert
- `favicon.svg` und `og-image.png` neu erstellt (neues Logo/CI)
- Ungenutzte alte Logo-Assets (`assets_*.png`) entfernt
- `finflow.html`: Versionsbadge und Downloadlinks auf 3.6.1 aktualisiert
- `changelog.html`: fehlende Versionen 3.5.1–3.6.1 nachgetragen
