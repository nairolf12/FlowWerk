#!/usr/bin/env python3
"""Wandelt einen Versionsabschnitt aus der CHANGELOG.md des App-Projekts
wortgleich in den HTML-Block für changelog.html um.

Aufruf:
    python3 tools/changelog2html.py PFAD/ZU/CHANGELOG.md "Version 3.9.0"

Ausgabe auf stdout: <hr class="cl-hr">, <h2>, Badge „Aktuelle Version“ und
die <ul class="cl-list">. Der Text bleibt unverändert; umgesetzt werden nur
die Schreibweisen, die changelog.html schon verwendet:
  **fett** → <strong>, *kursiv* → <em>, < > & escapen,
  schließendes “ → &ldquo;, „z. B.“ → z.&nbsp;B.
Zeilen wie **Aktuelles Release** direkt unter der Überschrift entfallen.
Nicht hochladen (tools/ gehört nicht auf den Server).
"""
import html
import re
import sys


def section(md, title):
    lines = md.splitlines()
    out, inside = [], False
    for ln in lines:
        if ln.startswith('## '):
            if inside:
                break
            if ln[3:].strip().startswith(title):
                inside = True
                head = ln[3:].strip()
                continue
        elif inside:
            out.append(ln)
    if not inside:
        sys.exit('Abschnitt nicht gefunden: ' + title)
    return head, out


def inline(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', t)
    t = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', t)
    t = t.replace('\u201c', '&ldquo;')
    t = t.replace('z. B.', 'z.&nbsp;B.')
    return t


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    md = open(sys.argv[1], encoding='utf-8').read()
    head, body = section(md, sys.argv[2])
    items, skipped = [], []
    for ln in body:
        s = ln.strip()
        if s.startswith('- '):
            items.append(s[2:])
        elif items and s and not s.startswith('---'):
            items[-1] += ' ' + s          # Fortsetzungszeile
        elif s and s != '---':
            skipped.append(s)
    print('<hr class="cl-hr">')
    print('<h2>' + html.escape(head, quote=False) + '</h2>')
    print('<p class="cl-badge">&#9679; Live &middot; Aktuelle Version</p>')
    print('<ul class="cl-list">')
    for it in items:
        print('<li>' + inline(it) + '</li>')
    print('</ul>')
    if skipped:
        print('Nicht übernommen (keine Listenpunkte): ' + ' | '.join(skipped), file=sys.stderr)


if __name__ == '__main__':
    main()
