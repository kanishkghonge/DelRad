"""Regenerates the brochure PDFs and page images from brochure.html.

    pip install pypdf pypdfium2 pillow
    python brochure/build.py

Needs Microsoft Edge or Chrome, and an internet connection (web fonts).
"""
import os
import shutil
import subprocess
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pypdfium2
from pypdf import PdfReader, PdfWriter
from pypdf.generic import RectangleObject

HERE = Path(__file__).resolve().parent
A4 = HERE / "HotSeat22-Course-Brochure-2027.pdf"
PRINT = HERE / "HotSeat22-Course-Brochure-2027-PRINT.pdf"
MM = 72 / 25.4
BROWSERS = [
    os.environ.get("BROWSER_PATH", ""),
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    shutil.which("google-chrome") or "",
]
browser = next(b for b in BROWSERS if b and Path(b).exists())


def to_pdf(job):
    out, query = job
    out.unlink(missing_ok=True)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as profile:
        subprocess.run([browser, "--headless", "--disable-gpu", "--no-first-run", f"--user-data-dir={profile}",
                        "--no-pdf-header-footer", "--virtual-time-budget=15000", f"--print-to-pdf={out}",
                        (HERE / "brochure.html").as_uri() + query], check=True, capture_output=True, timeout=90)
    pages = len(PdfReader(out).pages)
    assert pages == 8, f"{out.name}: expected 8 pages, got {pages}"


with ThreadPoolExecutor() as pool:
    list(pool.map(to_pdf, [(A4, ""), (PRINT, "?bleed")]))

# Tell the print shop where to cut: 3 mm inside the page edge
writer = PdfWriter(clone_from=PRINT)
for page in writer.pages:
    w, h = float(page.mediabox.width), float(page.mediabox.height)
    page.trimbox = RectangleObject([3 * MM, 3 * MM, w - 3 * MM, h - 3 * MM])
    page.bleedbox = RectangleObject([0, 0, w, h])
writer.write(PRINT)

# One image per page for WhatsApp / Facebook
(HERE / "pages").mkdir(exist_ok=True)
for i, page in enumerate(pypdfium2.PdfDocument(A4), 1):
    page.render(scale=190 / 72).to_pil().convert("RGB").save(HERE / "pages" / f"HotSeat22-Brochure-Page-{i}.jpg", quality=88)

for f in (A4, PRINT):
    print(f.name, round(f.stat().st_size / 1e6, 1), "MB")
