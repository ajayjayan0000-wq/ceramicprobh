"""
Regenerate the responsive WebP images the site serves.

  python scripts/optimize-images.py

Reads the full-size originals in source-images/ (e.g. hero.jpg), writes
resized WebP files to public/images/ (hero-640.webp, hero-1024.webp ...)
and updates the matching width/height/sizes entries in src/data/content.js,
so a replacement photo of any size or shape just works. It also rebuilds
the 1200x630 WhatsApp/social share card (public/images/share.jpg) from the
hero photo.

Needs Python 3 and Pillow:  pip install pillow
To replace a photo: drop the new file into source-images/ with the SAME
filename, run this script, then `npm run build`.
"""

import os
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-images"
OUT = ROOT / "public" / "images"
CONTENT = ROOT / "src" / "data" / "content.js"

# Target widths per image. Full-bleed images get more steps; the largest
# step is capped at the source width so nothing is upscaled.
WIDE = [640, 1024, 1600, 2400]
TALL = [480, 800, 1200]
WIDTHS = {
    "hero": WIDE,
    "protection-banner": WIDE,
    "contact": WIDE,
    "process": WIDE,
    "gallery-2": [640, 1024, 1800],
    "gallery-4": [640, 1024, 1800],
    "gallery-6": [640, 1024, 1800],
    "technology": [480, 800, 1400],
    "statement-detail-1": [480, 900],
    "statement-detail-2": [480, 900],
}
WEBP_QUALITY = 74


def widths_for(name, src_w):
    wanted = WIDTHS.get(name, TALL)
    out = sorted({min(w, src_w) for w in wanted})
    return out


def build_variants():
    updates = {}
    for src in sorted(SRC.glob("*.jp*g")):
        name = src.stem
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        for old in OUT.glob(f"{name}-*.webp"):
            if re.fullmatch(rf"{re.escape(name)}-\d+\.webp", old.name):
                old.unlink()
        ws = widths_for(name, im.width)
        for w in ws:
            h = round(im.height * w / im.width)
            r = im if w == im.width else im.resize((w, h), Image.LANCZOS)
            r.save(OUT / f"{name}-{w}.webp", "WEBP", quality=WEBP_QUALITY, method=6)
        updates[name] = (im.width, im.height, ws)
        print(f"{name}: {im.width}x{im.height} -> {', '.join(map(str, ws))}")
    return updates


def update_content(updates):
    text = CONTENT.read_text(encoding="utf-8")
    pattern = re.compile(r"name: '([\w-]+)', w: \d+, h: \d+, sizes: \[[\d, ]+\]")

    def repl(m):
        name = m.group(1)
        if name not in updates:
            return m.group(0)
        w, h, ws = updates[name]
        return f"name: '{name}', w: {w}, h: {h}, sizes: [{', '.join(map(str, ws))}]"

    CONTENT.write_text(pattern.sub(repl, text), encoding="utf-8")


def font(names, size):
    dirs = ["C:/Windows/Fonts", "/System/Library/Fonts", "/Library/Fonts", "/usr/share/fonts/truetype/dejavu"]
    for d in dirs:
        for n in names:
            p = os.path.join(d, n)
            if os.path.exists(p):
                return ImageFont.truetype(p, size)
    return ImageFont.load_default(size)


def build_share_card():
    src = SRC / "hero.jpg"
    if not src.exists():
        return
    W, H = 1200, 630
    im = ImageOps.fit(Image.open(src).convert("RGB"), (W, H), Image.LANCZOS)
    im = Image.blend(im, Image.new("RGB", (W, H), (8, 8, 8)), 0.45)
    d = ImageDraw.Draw(im)
    bold = font(["segoeuib.ttf", "Helvetica.ttc", "DejaVuSans-Bold.ttf"], 84)
    light = font(["segoeuil.ttf", "Helvetica.ttc", "DejaVuSans.ttf"], 40)
    small = font(["segoeui.ttf", "Helvetica.ttc", "DejaVuSans.ttf"], 22)

    def centred(y, text, f, fill, spacing=0):
        widths = [d.textlength(c, font=f) for c in text]
        x = (W - (sum(widths) + spacing * (len(text) - 1))) / 2
        for c, w in zip(text, widths):
            d.text((x, y), c, font=f, fill=fill)
            x += w + spacing
        return x

    # Text stays inside the centre 630px so WhatsApp's square crop keeps it.
    label = "BAHRAIN"
    lw = sum(d.textlength(c, font=small) for c in label) + 6 * (len(label) - 1)
    x0 = (W - (lw + 22)) / 2
    d.ellipse([x0, 209, x0 + 10, 219], fill=(237, 45, 138))
    x = x0 + 22
    for c in label:
        d.text((x, 199), c, font=small, fill=(245, 245, 245))
        x += d.textlength(c, font=small) + 6
    centred(244, "CERAMIC PRO", bold, (255, 255, 255), spacing=2)
    centred(356, "Protection. Perfected.", light, (230, 230, 230))
    centred(448, "CERAMIC COATING  ·  KAVACA PPF  ·  DETAILING  ·  WINDOW FILM", small, (163, 163, 163), spacing=1)
    d.rectangle([0, H - 6, W, H], fill=(237, 45, 138))
    im.save(OUT / "share.jpg", "JPEG", quality=84, optimize=True, progressive=True)
    print("share.jpg: 1200x630 share card")


if __name__ == "__main__":
    if not SRC.exists():
        sys.exit(f"Missing folder: {SRC}")
    OUT.mkdir(parents=True, exist_ok=True)
    update_content(build_variants())
    build_share_card()
    print("Done. Run `npm run build` to rebuild the site.")
