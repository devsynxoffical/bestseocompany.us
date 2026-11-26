"""
Burns a bestseocompany.us watermark into every result screenshot.

The watermark is part of the image pixels, so it stays when someone saves the image
from the website or extracts it from the PDF.

Originals (never watermarked) live in portfolio/originals/. Outputs:
  - portfolio/images/wm/<name>.webp   used by the PDF
  - public/gsc/<name>.webp            used by the website (only files that came from public/gsc)

Run: npm run watermark   (npm run portfolio runs it first)
"""
import math
import shutil
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ORIG = ROOT / "portfolio" / "originals"
OUT_PDF = ROOT / "portfolio" / "images" / "wm"
FONT = "/usr/share/fonts/opentype/inter/InterDisplay-ExtraBold.otf"
TEXT = "bestseocompany.us"


def seed_originals() -> None:
    """Copy untouched sources into portfolio/originals once, so we never watermark twice."""
    (ORIG / "gsc").mkdir(parents=True, exist_ok=True)
    (ORIG / "new").mkdir(parents=True, exist_ok=True)
    for f in sorted((ROOT / "public" / "gsc").glob("*.webp")):
        dst = ORIG / "gsc" / f.name
        if not dst.exists():
            shutil.copy2(f, dst)
    for f in sorted((ROOT / "portfolio" / "images").glob("*.webp")):
        dst = ORIG / "new" / f.name
        if not dst.exists():
            shutil.copy2(f, dst)


def watermark(src: Path) -> Image.Image:
    im = Image.open(src).convert("RGBA")
    w, h = im.size
    # 1) Diagonal tiled pattern
    size = max(18, int(w / 26))
    font = ImageFont.truetype(FONT, size)
    tile = Image.new("RGBA", (w * 2, h * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(tile)
    tw = d.textlength(TEXT, font=font)
    step_x, step_y = int(tw + size * 2.2), int(size * 4.2)
    for row, y in enumerate(range(0, h * 2, step_y)):
        offset = (row % 2) * step_x // 2
        for x in range(-step_x, w * 2, step_x):
            d.text((x + offset, y), TEXT, font=font, fill=(17, 17, 17, 34))
    tile = tile.rotate(24, resample=Image.BICUBIC, center=(w, h))
    tile = tile.crop((w // 2, h // 2, w // 2 + w, h // 2 + h))
    im = Image.alpha_composite(im, tile)
    # 2) Solid corner badge
    bsize = max(14, int(w / 52))
    bfont = ImageFont.truetype(FONT, bsize)
    label = f"© {TEXT}"
    d = ImageDraw.Draw(im)
    lw = d.textlength(label, font=bfont)
    pad_x, pad_y = int(bsize * 0.8), int(bsize * 0.5)
    bw, bh = int(lw + pad_x * 2), int(bsize + pad_y * 2.2)
    m = int(bsize * 0.8)
    x0, y0 = w - bw - m, h - bh - m
    badge = Image.new("RGBA", im.size, (0, 0, 0, 0))
    bd = ImageDraw.Draw(badge)
    bd.rounded_rectangle((x0, y0, x0 + bw, y0 + bh), radius=bh // 2, fill=(17, 17, 17, 215))
    bd.text((x0 + pad_x, y0 + pad_y * 0.9), label, font=bfont, fill=(162, 242, 127, 255))
    im = Image.alpha_composite(im, badge)
    return im.convert("RGB")


def main() -> None:
    seed_originals()
    OUT_PDF.mkdir(parents=True, exist_ok=True)
    n = 0
    for f in sorted((ORIG / "gsc").glob("*.webp")):
        out = watermark(f)
        out.save(OUT_PDF / f.name, "WEBP", quality=88)
        out.save(ROOT / "public" / "gsc" / f.name, "WEBP", quality=88)
        n += 1
    for f in sorted((ORIG / "new").glob("*.webp")):
        watermark(f).save(OUT_PDF / f.name, "WEBP", quality=88)
        n += 1
    print(f"Watermarked {n} result images")


if __name__ == "__main__":
    main()
