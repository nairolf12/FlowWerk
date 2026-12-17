# flowWerk · Produktkontext

Dauerhafter Kontext für Gestaltung und Texte von flow-werk.de. Wie die Seite
*aussieht* (Farben, Schrift, Abstände, Komponenten), gehört nach `DESIGN.md`.
Hier steht, *wofür* sie da ist und *wie sie klingt*.

## Was flowWerk ist

flowWerk ist die Ein-Personen-Entwicklungsschmiede von Florian Haußmann aus
Oberboihingen (Baden-Württemberg). Zwei Standbeine, beide gleich gewichtet:

1. **Eigene Software** – schlanke, lokale Werkzeuge für kleine Teams und
   Selbstständige.
   - **sumFlow** – Buchhaltung für Kleingewerbe (Rechnungen, Angebote,
     Lieferscheine, Mahnwesen, EÜR nach Zuflussprinzip, Belegscan).
     Mac & Windows, vollständig lokal, kein Account, kein Abo.
     Einmalig 69 €, Updates der Hauptversion 3.x inklusive. Kostenlose
     Testversion ohne Zeitlimit (Wasserzeichen „TESTVERSION“, Mahnwesen,
     EÜR-Export, Datensicherung und Lieferscheine nur in der Vollversion).
   - **stafFlow**, **docFlow** – Individuallösungen, im Einsatz bei
     Partnerbetrieben (Einsatzplanung; Organisation für Arztpraxen).
   - **packFlow** – Softwareverteilung über MECM, in Arbeit.
2. **Websites für kleine Betriebe** – neu bauen, überarbeiten, pflegen.
   Handgebaut ohne Baukasten, schnell, ohne Tracking, Festpreis.
   flow-werk.de selbst ist das Referenzstück dafür.

## Für wen

- **sumFlow:** Kleingewerbetreibende und Selbstständige (oft
  Kleinunternehmer nach §19 UStG), die Geld verdienen wollen, nicht Software
  bedienen. Misstrauen gegenüber Cloud, Abos und Datenweitergabe.
- **Websites:** Handwerk, Praxen, Kanzleien, Vereine, Kleingewerbe aus der
  Region. Wenig Zeit, wenig Technikinteresse, wollen einen direkten
  Ansprechpartner und eine Seite, die einfach läuft.
- **Individuallösungen:** kleine Betriebe mit einem konkreten Ablauf, der
  heute in Excel, Papier oder Köpfen steckt.

## Ziel der Website

Beide Standbeine gleich stark bedienen: **sumFlow-Testdownloads und
-Lizenzen** und **Website-Anfragen**. Die Startseite verteilt gleichwertig auf
beides; keines ist Fußnote des anderen. Individuallösungen sind
Glaubwürdigkeitsbeleg und Gesprächsöffner, kein eigener Funnel.

## Charakter

- **Werkstatt, ehrlich** – Handwerk statt Marketing. Klar sagen, was etwas
  kann und was nicht („Ehrlich gesagt: wann das zusammenpasst“). Keine
  Versprechen, keine Superlative, keine erfundenen Zahlen.
- **Ruhig, präzise** – wie ein gutes Werkzeug: aufgeräumt, exakt, verlässlich.
  Details stimmen (Beträge, Nummernkreise, Versionsstände).
- **Warm, regional** – ein Mensch aus Oberboihingen, nicht ein anonymer
  Anbieter. Nahbar, aber nicht kumpelhaft.

Leitsatz: *Apps. Tools. Alles im Flow.* – Flow heißt hier: weniger Reibung im
Arbeitsalltag, nicht Hype.

## Gestaltungsvorgabe

Verbindlich ist das CI-Datenblatt von flowWerk (Stand November 2026), gepflegt
außerhalb dieses Repositorys. `DESIGN.md` beschreibt den Ist-Zustand des Codes
und weicht heute noch davon ab.

## Wie es nicht aussehen soll

- **Steife Buchhaltungssoftware** – grau, vollgestopft, Formular-Ästhetik à la
  klassischer Steuer- und Buchhaltungsprogramme.
- **Template-Agentur** – Stockfotos, Baukasten-Look, austauschbare
  Hero-Sektionen. Gerade weil flowWerk Websites verkauft, muss jede Seite
  erkennbar von Hand gebaut sein.

## Sprache

- Deutsch. **Durchgehend „du“** auf allen Seiten, auch auf der
  Website-Dienstleistung.
  Seit 2026-12-12 umgesetzt (`websites.html`, `index.html`). Vorbereitete
  Mailtexte, die der Besucher selbst abschickt, bleiben neutral
  („Guten Tag, …“).
- Kurze Sätze, konkrete Wörter, Fachbegriffe nur, wo die Zielgruppe sie selbst
  benutzt (EÜR, Mahnung, Lieferschein).
- Die Marke spricht als „wir“ (entschieden am 2026-12-17). Fragen in
  Kundenstimme („Kann ich …“) und Rechtstexte bleiben unverändert.

## Seiten und ihr Modus

| Seite | Modus | Erfolg heißt |
|---|---|---|
| `index.html` | Persuade | Besucher versteht beide Standbeine und klickt weiter |
| `sumflow.html` | Persuade | Testversion geladen oder Lizenz gekauft |
| `websites.html` | Persuade | Anfrage geschrieben |
| `links.html` | Operate | Ziel in einem Tipp erreicht (Linkseite, oft vom Handy) |
| `changelog.html` | Read | Neuerungen einer Version schnell gefunden |
| `datenschutz*.html` | Read | Rechtstext lesbar und auffindbar |
| `404.html` | Operate | Zurück auf einen sinnvollen Weg |

## Feste Rahmenbedingungen

- Statisches HTML/CSS/JS, kein Build, kein Framework.
- Schrift lokal (Manrope), keine externen Requests, kein Tracking, keine
  Cookies, die eine Einwilligung bräuchten.
- Schnell auch auf schwachem Mobilnetz; die meisten Website-Kunden kommen vom
  Handy.
- Hosting bei netcup, Veröffentlichung per manuellem Upload.
- Rechtliches (Impressum §5 DDG, §19 UStG, Datenschutz, Widerruf) bleibt
  korrekt und vollständig; Gestaltung darf es nicht verstecken.
