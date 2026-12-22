# flowWerk · Website

Statische Website von flowWerk unter [flow-werk.de](https://flow-werk.de):
Dachmarke, Produkte (u. a. sumFlow mit Downloads) und Website-Dienstleistung.
Reines HTML/CSS/JavaScript ohne Build, Schrift lokal eingebunden, kein Tracking.

## Hosting und Veröffentlichung
Die Website liegt bei **netcup Webhosting**. Veröffentlicht wird **manuell**:
geänderte Dateien per SFTP oder über den Dateimanager in den Webroot hochladen.

- `git push` veröffentlicht **nicht**. GitHub Pages ist abgeschaltet.
- Nicht hochladen: `README.md`, `CHANGELOG.md`, `PRODUCT.md`, `DESIGN.md`, `tools/` und alles, was mit `.git` beginnt.
- Nach dem Upload prüfen: Startseite, geänderte Seiten, Downloads, 404-Seite.

## Dateien
```
index.html                 ← Startseite flowWerk
sumflow.html               ← Produktseite sumFlow (finflow.html leitet hierher)
websites.html              ← Website-Dienstleistung
links.html                 ← Linkseite
changelog.html             ← Versionshistorie sumFlow (gestylt)
datenschutz.html           ← Datenschutzerklärung sumFlow
datenschutz-flowwerk.html  ← Datenschutzerklärung flowWerk
404.html                   ← Fehlerseite (absolute Pfade)
assets/flow-ui.css, .js     ← Mobilmenü, Fenster-Animation, FAQ, Bedienungshilfen (gemeinsam für 5 Seiten)
.htaccess                  ← HTTPS/Weiterleitungen, Caching, Sicherheits-Header
beispiele/                 ← Beispiel-PDFs als Bilder für sumflow.html (PNG + WebP 400/800)
downloads/                 ← Installer (versionsnummeriert)
fonts/                     ← Manrope (WOFF2, lokal) inkl. Lizenz
favicon.svg, logo-512.png, og-image.png, screenshot-*.png (+ screenshot-*-800/1200/1600.webp)
robots.txt, sitemap.xml    ← Crawler-Steuerung und SEO
CHANGELOG.md               ← Website-Changelog (nicht der Produkt-Changelog)
PRODUCT.md                 ← Produktkontext für Gestaltung und Texte (intern)
DESIGN.md                  ← Visuelles System: Tokens, Typo, Komponenten (intern)
```

## Bilder auf sumflow.html austauschen
Die Seite zeigt WebP-Fassungen in mehreren Breiten, das PNG ist nur Rückfall.
Nach dem Austausch von `screenshot-*.png` oder `beispiele/*.png` die
WebP-Dateien neu erzeugen und mit hochladen:
```
python3 tools/webp.py
```
Breite und Höhe im `<img>` an das neue PNG anpassen, falls sich das
Seitenverhältnis ändert. `tools/` nicht hochladen.

## Neue sumFlow-Version veröffentlichen
1. Installer nach `downloads/` legen, mit Versionsnummer benannt:
   `sumFlow-Installer-X.Y.Z.dmg` und `sumFlow-Setup-X.Y.Z.exe`
   (die Build-Skripte erzeugen sie ohne Nummer).
   Ob alte Installer entfernt werden, wird jeweils entschieden – nicht
   automatisch löschen.
2. In `sumflow.html` den `V`-Block anpassen (`v`, `date`, `dlMac`, `dlWin`)
   **und** `softwareVersion` / `datePublished` im JSON-LD.
3. `changelog.html` ergänzen (Text wortgleich aus der `CHANGELOG.md` des
   App-Projekts), Badge „Aktuelle Version“ auf den neuen Eintrag verschieben.
   Den HTML-Block erzeugt
   `python3 tools/changelog2html.py PFAD/CHANGELOG.md "Version X.Y.Z"`;
   die Badge-Zeile beim bisherigen Eintrag entfernen.
4. `lastmod` in `sitemap.xml` für die geänderten Seiten setzen.
5. Committen und pushen (Versionierung), dann die geänderten Dateien und
   neuen Installer manuell hochladen.

Niemals interne Werkzeuge oder Schlüsseldateien in `downloads/` ablegen.

## Kauf-Button aktivieren/deaktivieren
1. In `sumflow.html`: `const SALES_ENABLED=false;` auf `true` setzen.
2. Im JSON-LD `availability` von `OutOfStock` auf `InStock` ändern.
3. Committen und `sumflow.html` hochladen.

## sumFlow Pro starten
Bis zum Start zeigt `sumflow.html` die Karte „sumFlow Pro – In Vorbereitung“
ohne Preis und ohne Funktionsliste. Preis und Funktionen kommen erst zum
Start in die Datei, weil Seite und Repository öffentlich sind.

1. In `sumflow.html` den Block `const PRO={…}` füllen: `price` (z. B.
   `'149'`), `desc` (ein Satz zur Zielgruppe), `features` (Liste der
   Pro-Funktionen, nur was in der App wirklich vorhanden ist) und
   `stripeUrl` (eigener Stripe-Zahlungslink für Pro).
2. `const PRO_ENABLED=false;` auf `true` setzen. Die Preisübersicht zeigt
   dann drei Karten. Die FAQ „Für wen ist sumFlow geeignet?“ und „Was ist der
   Unterschied …?“ wechseln von selbst. Der Kaufknopf folgt `SALES_ENABLED`.
3. Von Hand ändern: `<title>`, `description`, `og:title`,
   `og:description`, JSON-LD `description` und die Fußzeile von
   „Kleingewerbe (und Freiberufler)“ auf „Selbstständige und kleine
   Unternehmen“. Auf `index.html` gilt das Gleiche für die sumFlow-Karte.
4. JSON-LD `offers` als Liste mit einem zweiten Angebot „sumFlow Pro“ zum
   Pro-Preis. `availability` wie beim Standardangebot.
5. AGB (§3 „Einzellizenz“) und EULA müssen beide Editionen abdecken. Das
   klärt der Inhaber vorher.
6. Changelog-Eintrag, `lastmod` in `sitemap.xml`, committen, hochladen.

## Hinweis
Dieses Repository ist öffentlich. Keine Zugangsdaten, internen
Infrastrukturdetails oder Kundendaten ablegen.

## Kontakt
info@flow-werk.de · flow-werk.de · flowWerk · Florian Haußmann
