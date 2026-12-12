#!/usr/bin/env python3
"""WebP-Fassungen der Bilder auf sumflow.html neu erzeugen.

Nach dem Austausch eines Screenshots oder Beispiel-PDFs ausführen:
    python3 tools/webp.py
Braucht Pillow (pip install pillow). Überschreibt vorhandene .webp-Dateien.
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
JOBS = [
    ("screenshot-dashboard.png", [800, 1200, 1600], 85),
    ("screenshot-belege.png", [800, 1200, 1600], 85),
] + [(f"beispiele/beispiel-{n}.png", [400, 800], 82)
     for n in ("rechnung", "angebot", "mahnung", "lieferschein")]

for src, widths, quality in JOBS:
    path = ROOT / src
    im = Image.open(path).convert("RGB")
    for w in widths:
        out = path.with_name(f"{path.stem}-{w}.webp")
        size = (w, round(im.height * w / im.width))
        (im if w == im.width else im.resize(size, Image.LANCZOS)).save(
            out, "WEBP", quality=quality, method=6)
        print(f"{out.relative_to(ROOT)}  {size[0]}x{size[1]}  {out.stat().st_size // 1024} KB")
