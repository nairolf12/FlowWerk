# flowWerk · Design

Beschreibt das visuelle System von flow-werk.de **so, wie es im Code steht**
(Stand 2026-12-11, abgeleitet aus `index.html`, `sumflow.html`,
`websites.html`, `changelog.html`, `links.html`, `404.html`,
`datenschutz*.html`). Wofür die Seite da ist und wie sie klingt, steht in
`PRODUCT.md`.

> **Verbindlich ist das CI-Datenblatt von flowWerk** (Stand November 2026),
> nicht dieses Dokument. Es wird außerhalb dieses Repositorys gepflegt und
> kann sich noch ändern. Laut CI (Stand November 2026): nur die sieben
> Markenfarben als Volltöne, keine Farbflecken, Verläufe, Korn;
> Text nur in Graphite Navy oder Off White, Teal nur als grafischer Akzent;
> Schnitte Regular bis Bold; Logos aus dem Logopaket. **Seit 2026-12-12:**
> Glas, Unschärfe und Schatten werden ins CI aufgenommen (Aussage des
> Inhabers); die Glas-Bausteine dieses Dokuments sind damit gedeckt.
> Ein Umbau der Startseite nach dem älteren CI-Stand liegt auf dem Zweig
> `claude/adoring-darwin-d7bgnp` (Commit `9f19698`), ist aber nicht übernommen.

Jede Seite trägt ihr CSS inline im `<style>`-Block und definiert die Tokens
in `:root` selbst. Einzige Ausnahme: `assets/flow-ui.css` und
`assets/flow-ui.js` (siehe „Interaktion“) werden von `index`, `websites`,
`sumflow`, `changelog` und `links` gemeinsam geladen und nutzen deren Tokens. Wer einen Token
ändert, ändert ihn **in jeder Seite**. Maßgeblich ist `index.html`;
Abweichungen anderer Seiten stehen unter „Bekannte Abweichungen“.

---

## Bildwelt in einem Satz

Helles, warmes Off-White mit weichem Farblicht im Hintergrund, darauf
Milchglas-Karten mit feiner Lichtkante, ein tiefes Navy als Gegengewicht und
Teal als einziger Markenakzent. Ruhig, hochwertig, präzise – Werkzeug, kein
Spielzeug.

## Farbe

### Marke

| Token | Wert | Einsatz |
|---|---|---|
| `--off` | `#F6F7F4` | Seitenhintergrund (leicht warmes Off-White, nie reines Weiß) |
| `--navy` | `#17212B` | Text, Primärbuttons, dunkle Markensektion, Logo |
| `--navy-soft` | `#1F2C39` | Navy-Variante für Verläufe |
| `--teal` | `#19B8A6` | Markenakzent: Punkte, Linien, Markierungen, Fokusring, Akzent auf Navy |
| `--teal-deep` | `#0A7569` | Teal als Text- und Iconfarbe auf hellem Grund (Eyebrows, Links) |

Navy-Flächen bekommen einen leichten Verlauf:
`linear-gradient(165deg,#1B2735,var(--navy) 58%)`; Primärbuttons
`linear-gradient(140deg,#243342,var(--navy) 55%)`.

### Produktfarben

Jedes Produkt hat genau eine Akzentfarbe. Sie färbt Kachel, Hover-Licht und
Hover-Rand der Produktkarte (per `--accent` / `--accent-rgb` am Element) und
auf der Produktseite deren Akzente.

| Produkt | Token | Wert |
|---|---|---|
| sumFlow | `--blue` | `#3B82F6` (Text: `--blue-deep` `#2563EB`) |
| stafFlow | `--amber` | `#F59E0B` |
| docFlow | `--green` | `#22C55E` |
| packFlow | `--violet` | `#8B5CF6` |

Teal gehört der Dachmarke und dem Website-Angebot, nicht einem Produkt.
`--red` `#DC4C5C` gibt es nur in `sumflow.html` (überfällige Beträge,
Mahnungen im Mock-UI).

### Text

| Token | Wert | Kontrast auf `--off` | Einsatz |
|---|---|---|---|
| `--ink` | `#17212B` | 15,2 : 1 | Überschriften, betonter Text |
| `--ink-2` | Navy 74 % | 6,5 : 1 | Fließtext, Leads |
| `--ink-3` | Navy 64 % | 4,8 : 1 | Nebentexte, Trust-Zeile, graue Pills |
| `--on-navy` | `#F6F7F4` | – | Text auf Navy |
| `--on-navy-2` | Off-White 68 % | 7,7 : 1 auf Navy | Fließtext auf Navy |
| `--on-navy-3` | Off-White 55 % | 5,5 : 1 auf Navy | Nebeninfos auf Navy |

Akzentfarben als Text auf `--off`: `--teal` 2,3 : 1 (nie für Text),
`--teal-deep` 5,2 : 1, `--blue-deep` 4,8 : 1. Teal auf Navy: 6,6 : 1.
Regel: Jede Textfarbe erreicht mindestens 4,5 : 1 auf ihrem Grund; kein
Grau unterhalb von `--ink-3`.

### Hintergrundlicht

`.ambient` mit unscharfen Farbflecken (`.blob`, `filter:blur(90px)`,
radiale Verläufe aus Teal, Blau, Violett, Amber bei 18–36 % Deckkraft), die
langsam driften (24–34 s, `alternate`). Hinter Glasflächen gehört immer etwas
Licht, sonst wirkt das Glas grau. Darüber ein festes Rauschkorn
(`body::after`, SVG-Noise, `opacity:.038`), das den Flächen Textur gibt.

## Typografie

- **Schrift:** Manrope, variabel (`fonts/manrope-latin-wght-normal.woff2`
  + `latin-ext`), lokal eingebunden und vorgeladen. Fallback-Stack:
  `-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, Arial,
  sans-serif`. Monospace nur in `sumflow.html` (`--mono`) für Belegnummern.
- **Gewichte:** 700 ist das Arbeitsgewicht (Buttons, Labels, h2), 800 für
  h1, 600 für Navigation und Listen, 400 für Fließtext.
- **Laufweite:** Überschriften eng (h1 `-.042em`, h2 `-.032em`, Logo
  `-.035em`); Versal-Labels weit (`.14em`–`.2em`).

| Rolle | Größe | Gewicht | Zeilenhöhe |
|---|---|---|---|
| h1 | `clamp(2.6rem, 6.4vw, 4.6rem)` | 800 | 1.04 |
| h2 | `clamp(1.9rem, 3.6vw, 2.7rem)` | 700 | 1.14 |
| h2 auf Navy | `clamp(2rem, 4vw, 3rem)` | 700 | 1.1 |
| Lead | `clamp(1.02rem, 1.5vw, 1.16rem)` | 400 | 1.74, max. 610 px |
| Fließtext | `1rem`–`1.02rem` | 400 | 1.6–1.76 |
| Kartentext | `.9rem`–`.92rem` | 400 | 1.58–1.68 |
| Button | `.95rem` | 700 | – |
| Navigation | `.88rem` | 600 | – |
| Eyebrow | `.72rem`, Versal, `.2em` | 700 | – |
| Pill / Badge | `.71rem`–`.74rem`, Versal | 700 | – |

**Markierung (`.mark`):** ein Wort in h1 bekommt einen schräg (−0,7°)
eingewischten Teal-Balken hinter der Grundlinie. Ein Wort pro Seite, nur im
Hero.

**Wortmarke:** `flow` 700 + `Werk` 400, ebenso bei Produktnamen (`sum` 700 +
`Flow` 400). Diese Gewichtsteilung ist die Markenzeichnung; Produktnamen
immer so setzen, nie in einem Gewicht.

## Logo

Wellen-Signet (`svg.wv`, 32 × 16, Strich in Teal und Navy) links der
Wortmarke. Beim Laden zeichnet sich die Welle per `stroke-dashoffset` in
1,5 s ein. `favicon.svg` und `logo-512.png` tragen dasselbe Signet.

## Form und Raum

- **Radien:** `--r-s 14px` (Listenzeilen), `--r-m 20px` (Wertekarten),
  `--r-l 28px` (Produktkarten), `--r-xl 36px` (große Angebotskarte).
  Produktkacheln 24 px. Buttons, Pills, Nav-Links: `999px`.
- **Inhaltsbreite:** `--max 1200px`, Seitenrand 28 px (20 px unter 560 px).
- **Navigation:** fest, `--nav-h 74px`.
- **Sektionen:** `104px` vertikal; Hero `nav-h + 96px` oben, `110px` unten;
  Navy-Sektion `110px`. Sektionskopf zentriert, max. 620 px, 58 px Abstand
  zum Inhalt.
- **Raster:** Produkte 4 Spalten → 2 (≤ 1040 px) → 1 (≤ 600 px), Abstand
  22 px. Zweispaltige Blöcke klappen bei ≤ 940 px ein.
- **Breakpoints in Gebrauch:** 1040, 940, 820 (Nav-Links weg), 600, 560,
  520 px.

## Material: Glas

Das tragende Material. Zwei Ausführungen:

- **Hell** (auf `--off`):
  `--glass` (Verlauf 150°, Weiß 74 % → 44 %), Rand `--glass-brd`
  (Weiß 75 %), `backdrop-filter: blur(14–24px) saturate(160–180%)`,
  Schatten `--glass-shadow` (innere Lichtkante oben, feiner Schatten unten,
  langer weicher Schlagschatten). Hover: `--glass-shadow-hi`.
- **Dunkel** (auf Navy): `--glass-d` (Weiß 10 % → 4 %), Rand
  `--glass-d-brd` (Weiß 14 %), `blur(16px)`.

Großen Glaskarten sitzt oben eine 1-px-Lichtkante (`::after`, Verlauf
transparent → Weiß 95 % → transparent, eingerückt 14–18 %).

## Komponenten

- **Primärbutton** (`.btn-primary`, `.nav-cta`): Navy-Verlauf, Pill-Form,
  Off-White-Text, Pfeil-Icon rechts. Hover hebt um 2–3 px an, Schatten
  wächst, Pfeil wandert 4 px nach rechts.
- **Sekundärbutton** (`.btn-ghost`): helles Glas, Navy-Text.
- **Badge** (`.badge`): Glas-Pill mit pulsierendem Teal-Punkt, Versal; steht
  über h1.
- **Trust-Zeile** (`.trust`): kurze Aussagen mit 5-px-Teal-Punkt, unter den
  Hero-Buttons.
- **Eyebrow + h2 + Satz** als Sektionskopf.
- **Produktkarte** (`.card`): Glas, zentriert; farbige Kachel (86 px,
  Produktfarbe, Glanzverlauf, farbiger Schatten); Produktname in
  Wortmarken-Gewichtung; Status-Pill (`.pill`, `.pill.live` in Teal für
  „Verfügbar“). Hover: Licht folgt dem Cursor (`--mx/--my`), Rand färbt sich,
  Kachel hebt sich, Glanzstreifen wandert durch, „Zur Produktseite“
  blendet ein.
- **Angebotskarte** (`.svc-card`): große Glaskarte, Text links, Liste
  (`.svc-list`, halbtransparente Zeilen mit Teal-Icon) rechts.
- **Markensektion** (`.brand`): Navy mit Teal- und Blau-Licht, Teal-Linie
  (`.rule`, 64 × 4 px), Wertekarten in dunklem Glas.
- **Schritte** (`.step`, `.how-s`): nummeriert `01`–`04`, Nummer als Teal-Pill.
- **Passt / passt nicht** (`.fitbox.yes/.no`, `websites.html`): zwei Listen
  nebeneinander, ehrliche Abgrenzung.
- **Produkt-Mock-UI** (`sumflow.html`): nachgebaute App-Fenster
  (`.mcard`, `.mbar` mit Fensterpunkten), Laufband mit Belegereignissen
  (`.ticker`), Bento-Raster der Funktionen (`.bento`, `.bc`), Rechnungsvorschau,
  Versionsleiste (`.vstrip`), Download-Karten (`.dlc`).
- **Impressum** als Modal (`.ov` / `.modal`) aus dem Footer.
- **Download-Bestätigung** (`.dlok`, `sumflow.html`): erscheint nach dem
  Klick unter dem Download-Button, Teal-Fläche mit eingezeichnetem Haken,
  nennt den nächsten Schritt; `role="status"`.
- **404** (`404.html`): großes Wellen-Signet, dessen Teal-Hälfte nach dem
  Einzeichnen absackt („Hier reißt der Flow ab.“), dazu drei Wege weiter.

## Bewegung

- **Kurven:** `--ease cubic-bezier(.2,.8,.2,1)` (Standard, weich auslaufend),
  `--ease-soft cubic-bezier(.4,0,.2,1)` (Farb- und Hintergrundwechsel).
- **Dauern:** Hover .2–.55 s; Einblenden beim Scrollen (`.rv`); Logo-Zeichnung
  1,5 s; Markierung 1 s ab .75 s; Hintergrundlicht 24–34 s.
- **Hover-Grammatik:** anheben (`translateY(-2…-5px)`), Schatten wächst,
  Pfeil wandert. Kein Skalieren ganzer Karten, keine Farbblitze.
- **`prefers-reduced-motion`** wird auf allen gestalteten Seiten respektiert:
  Animationen und Übergänge auf ~0, Endzustände sofort sichtbar.

## Interaktion (`assets/flow-ui.*`)

Nach Apples Bewegungsprinzipien: Reaktion beim Drücken, Bewegung folgt dem
Finger, jede Animation lässt sich mittendrin umkehren.

- **Federn statt fester Dauern.** Zwei Größen: Ansprechzeit (s) und
  Dämpfung (1 = kein Überschwingen). Standard 1,0 / .34–.42 s. Überschwingen
  (Dämpfung .8) nur nach einem schnellen Wisch, der zurückfedert.
  Federn starten immer am aktuellen Bildschirmwert und übernehmen die
  Fingergeschwindigkeit.
- **Wischen:** Ziel wird aus dem Schwung vorausberechnet
  (`y + v/1000·.998/.002`), über Grenzen hinaus Gummiband.
- **Druck-Feedback:** Buttons, Linkkarten, Schließen-Knöpfe geben beim
  Drücken nach (`scale(.97)`, 100 ms). Nicht auf Karten mit Neigeeffekt.
- **Mobilmenü (`.fu-menu`, `.fu-sheet`):** unter 861 px runder Glasknopf
  rechts in der Navigation; öffnet ein Glas-Sheet von unten (Radius 30 px,
  `blur(30px)`, tiefer Schatten, Abdunkelung 38 %). Nach unten ziehen oder
  wischen schließt; Escape, Tippen daneben, Fokus bleibt im Sheet.
- **Fenster (`.ov`):** wachsen aus dem angeklickten Link (Ursprung =
  Mitte des Auslösers, Maßstab .2 → 1, Unschärfe 10 px → 0) und schrumpfen
  auf demselben Weg zurück. Auf Touch-Geräten nach unten wegwischbar, wenn
  der Text ganz oben steht. Escape schließt nur die oberste Ebene.
  `om()`/`cm()` der Seiten werden ersetzt; `sumflow.html#impressum`,
  `#agb`, `#widerruf`, `#eula` öffnen das Fenster direkt.
- **FAQ:** Antworthöhe per Feder, ein zweiter Klick kehrt mitten in der
  Bewegung um.
- **Bedienungshilfen:** `prefers-reduced-motion` → Überblenden statt Gleiten
  und Wachsen; `prefers-reduced-transparency` → Glas wird deckend, keine
  Unschärfe; `prefers-contrast: more` → kräftigere Grautöne, deckende
  Flächen, Navy-Kanten.

## Zugänglichkeit

- Fokus: `outline: 2px solid var(--teal)`, Abstand 3 px.
- Textauswahl: Teal 26 %.
- Kein Dunkelmodus auf der Website (sumFlow selbst hat einen; die Seite
  zeigt ihn nur im Mock-UI).

## Was dieses System nicht macht

- Keine Fotos, keine Stockbilder. Bilder sind echte Produkt-Screenshots und
  Beispiel-PDFs.
- Keine externen Schriften, Skripte oder Icons-Bibliotheken; Icons sind
  inline-SVG mit Strich.
- Keine reinen Weiß- oder Schwarzflächen.
- Keine zweite Akzentfarbe neben Teal für die Dachmarke.

---

## Bekannte Abweichungen und offene Punkte

Festgehalten, nicht behoben.

1. **Tokens pro Seite kopiert und auseinandergelaufen.**
   `sumflow.html` nutzt `--r 12px / --r2 20px / --r3 28px` und
   `--max 1240px` statt der Skala aus `index.html`, dazu Alias-Tokens
   (`--s1`, `--t1`, `--blue2`, `--border` …) für Inline-Styles.
   Die Glas-Deckkraft schwankt leicht (74/44 % vs. 76/46 %).
2. **Nicht ans System angeschlossen:** `datenschutz*.html` haben kein
   `:root` und keine Tokens (`404.html` seit 2026-12-12 angeschlossen); `links.html`
   setzt Schriftgrößen in px (12–17 px) statt rem.
3. ~~Kontrast unter WCAG AA~~ – behoben am 2026-12-11 (Tokens angehoben,
   hart codierte Grautöne auf Datenschutz- und Changelog-Seite ersetzt).
4. **Viele Zwischengrößen:** `sumflow.html` allein nutzt über 30
   verschiedene `font-size`-Werte zwischen .71 und 1.3 rem; eine feste
   Stufenleiter fehlt.
5. **Abweichung vom CI-Datenblatt:** Farbflecken, Verläufe, Korn und
   ExtraBold (h1, 800) sind laut CI nicht vorgesehen, prägen aber alle
   Seiten außer `index.html` auf dem CI-Zweig. Glas, Unschärfe und Schatten
   gehören seit 2026-12-12 zum CI.
6. **Spannung zu `PRODUCT.md`:** Glas, driftendes Farblicht und
   Hover-Effekte sind die aufwendigste Schicht des Systems. `PRODUCT.md`
   verlangt „ruhig, präzise, Werkstatt“ und schnelle Seiten auf schwachen
   Geräten. Wo beides kollidiert, gewinnt Ruhe und Lesbarkeit.
