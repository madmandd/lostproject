#!/usr/bin/env python3
"""Create branded Open Graph preview cards for every static tire product page.

The Astro page emits the exact matched supplier price and source-image URL as
private build metadata. This renderer converts that metadata into a 1200x630
JPEG so Facebook/Twitter previews show the price inside the image itself.
Supplier source images are retained as-is; watermarks are not removed.
"""
from __future__ import annotations

from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime
from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path
from urllib.request import Request, urlopen
import re
import sys

from PIL import Image, ImageDraw, ImageEnhance, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
DIST = ROOT / "lostproject-site" / "dist"
PRODUCT_ROOT = DIST / "lop-xe"
FALLBACK_IMAGE = DIST / "assets" / "images" / "tires" / "tires-stack.webp"
OUTPUT_ROOT = DIST / "assets" / "images" / "social-products"
CANVAS = (1200, 630)
PHOTO_WIDTH = 790
PANEL_X = 790

DARK = (9, 13, 18)
PANEL = (12, 18, 25)
RED = (224, 39, 54)
WHITE = (246, 248, 250)
MUTED = (160, 173, 184)
GREEN = (81, 178, 125)
AMBER = (223, 160, 76)

FONT_BOLD_CANDIDATES = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)
FONT_REGULAR_CANDIDATES = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/lato/Lato-Regular.ttf",
)

class MetaParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.meta: dict[str, str] = {}

    def handle_starttag(self, tag: str, attrs) -> None:
        if tag.lower() != "meta":
            return
        values = dict(attrs)
        key = values.get("name") or values.get("property")
        content = values.get("content")
        if key and content is not None:
            self.meta[key] = content

def font(size: int, bold: bool = False):
    candidates = FONT_BOLD_CANDIDATES if bold else FONT_REGULAR_CANDIDATES
    for item in candidates:
        if Path(item).is_file():
            return ImageFont.truetype(item, size=size)
    return ImageFont.load_default()

def text_width(draw: ImageDraw.ImageDraw, text: str, face) -> int:
    box = draw.textbbox((0, 0), text, font=face)
    return box[2] - box[0]

def wrap_lines(draw: ImageDraw.ImageDraw, text: str, face, max_width: int, max_lines: int = 3) -> list[str]:
    words = re.sub(r"\s+", " ", text).strip().split(" ")
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else current + " " + word
        if text_width(draw, candidate, face) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and text_width(draw, last + "…", face) > max_width:
            last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
        lines[-1] = last.rstrip(" ,.;:-") + "…"
    return lines

def parse_page(path: Path) -> dict[str, str] | None:
    parser = MetaParser()
    parser.feed(path.read_text(encoding="utf-8"))
    meta = parser.meta
    if meta.get("lp:share-card") != "product":
        return None
    return {
        "slug": path.parent.name,
        "product_name": meta.get("lp:share-product-name", "").strip(),
        "brand_name": meta.get("lp:share-brand-name", "").strip(),
        "tire_size": meta.get("lp:share-tire-size", "").strip(),
        "load_speed": meta.get("lp:share-load-speed", "").strip(),
        "sku": meta.get("lp:share-sku", "").strip(),
        "source_image": meta.get("lp:share-source-image", "").strip(),
        "price_vnd": meta.get("lp:share-price-vnd", "").strip(),
        "price_source": meta.get("lp:share-price-source", "").strip(),
        "snapshot_at": meta.get("lp:share-snapshot-at", "").strip(),
        "stock_status": meta.get("lp:share-stock-status", "").strip(),
    }

def download_photo(url: str) -> Image.Image:
    request = Request(
        url,
        headers={
            "User-Agent": "LOSTPROJECT-Product-Social-Preview/1.0",
            "Accept": "image/avif,image/webp,image/png,image/jpeg,*/*",
        },
    )
    with urlopen(request, timeout=35) as response:
        data = response.read(12 * 1024 * 1024 + 1)
    if not data or len(data) > 12 * 1024 * 1024:
        raise ValueError("source image is empty or exceeds 12 MB")
    with Image.open(BytesIO(data)) as image:
        image.load()
        return ImageOps.exif_transpose(image).convert("RGB")

def format_price(raw: str) -> str | None:
    if not raw:
        return None
    try:
        value = int(float(raw))
    except (TypeError, ValueError, OverflowError):
        return None
    if value <= 0:
        return None
    return f"{value:,}".replace(",", ".") + " ₫"

def format_date(raw: str) -> str:
    if not raw:
        return ""
    try:
        cleaned = raw.replace("Z", "+00:00")
        value = datetime.fromisoformat(cleaned)
        return value.strftime("%d/%m/%Y")
    except ValueError:
        return raw[:10]

def status_text(raw: str) -> tuple[str, tuple[int, int, int]]:
    value = raw.strip().lower()
    if value in {"in_stock", "instock", "in stock", "available"}:
        return "CÒN HÀNG THEO NGUỒN", GREEN
    if value in {"out_of_stock", "out of stock", "outofstock"}:
        return "HẾT HÀNG THEO NGUỒN", AMBER
    return "TỒN KHO CHƯA XÁC ĐỊNH", MUTED

def rounded_label(draw: ImageDraw.ImageDraw, xy, text: str, fill, face, text_fill=WHITE, pad_x=13, pad_y=7):
    x, y = xy
    box = draw.textbbox((0, 0), text, font=face)
    width = box[2] - box[0]
    height = box[3] - box[1]
    rect = (x, y, x + width + pad_x * 2, y + height + pad_y * 2)
    draw.rounded_rectangle(rect, radius=7, fill=fill)
    draw.text((x + pad_x, y + pad_y - box[1]), text, font=face, fill=text_fill)
    return rect[3]

def make_preview(meta: dict[str, str], photo: Image.Image, destination: Path, source_is_exact: bool) -> None:
    canvas = Image.new("RGB", CANVAS, DARK)
    photo_panel = ImageOps.fit(
        photo,
        (PHOTO_WIDTH, CANVAS[1]),
        method=Image.Resampling.LANCZOS,
        centering=(0.53, 0.48),
    )
    photo_panel = ImageEnhance.Contrast(photo_panel).enhance(1.04)
    photo_panel = ImageEnhance.Color(photo_panel).enhance(0.92)
    canvas.paste(photo_panel, (0, 0))

    # Subtle darkening keeps the photography readable while separating the
    # photo from the branded data panel. It does not erase or alter watermarks.
    shade = Image.new("RGBA", (PHOTO_WIDTH, CANVAS[1]), (4, 7, 10, 38))
    canvas.paste(Image.alpha_composite(photo_panel.convert("RGBA"), shade).convert("RGB"), (0, 0))

    draw = ImageDraw.Draw(canvas)
    draw.rectangle((PANEL_X, 0, CANVAS[0], CANVAS[1]), fill=PANEL)
    draw.rectangle((PANEL_X, 0, PANEL_X + 8, CANVAS[1]), fill=RED)

    # LOSTPROJECT identity stays visible even when the card is shown without text.
    rounded_label(
        draw,
        (36, 34),
        "LOSTPROJECT  /  TIRES",
        (7, 12, 18),
        font(17, True),
        WHITE,
        16,
        10,
    )
    draw.text((36, 574), "ẢNH SẢN PHẨM THAM CHIẾU" if source_is_exact else "HÌNH ẢNH MINH HỌA", font=font(12, True), fill=(242, 244, 246))

    x = 836
    max_text_width = 316
    brand = (meta.get("brand_name") or "TIRE").upper()
    draw.text((x, 40), brand, font=font(18, True), fill=RED)

    name = meta.get("product_name") or "Lốp ô tô"
    name_face = font(25, True)
    name_lines = wrap_lines(draw, name, name_face, max_text_width, 3)
    y = 78
    for line in name_lines:
        draw.text((x, y), line, font=name_face, fill=WHITE)
        y += 34

    y += 3
    size_line = meta.get("tire_size", "")
    load_speed = meta.get("load_speed", "")
    spec = "  ·  ".join(part for part in (size_line, load_speed) if part)
    if spec:
        draw.text((x, y), spec[:42], font=font(17, True), fill=(220, 226, 232))
        y += 35

    draw.line((x, y + 2, 1150, y + 2), fill=(54, 66, 78), width=2)
    y += 25

    draw.text((x, y), "GIÁ BÁN THAM KHẢO  /  1 LỐP", font=font(13, True), fill=MUTED)
    y += 29
    price = format_price(meta.get("price_vnd", ""))
    if price:
        price_face = font(43, True)
        while text_width(draw, price, price_face) > max_text_width and price_face.size > 31:
            price_face = font(price_face.size - 2, True)
        draw.text((x, y), price, font=price_face, fill=WHITE)
        y += 54
        source = meta.get("price_source") or "Nguồn đối chiếu"
        date = format_date(meta.get("snapshot_at", ""))
        source_line = source + (("  ·  " + date) if date else "")
        draw.text((x, y), source_line, font=font(12), fill=MUTED)
        y += 28
    else:
        draw.text((x, y), "LIÊN HỆ", font=font(39, True), fill=WHITE)
        y += 48
        draw.text((x, y), "để xác nhận giá hiện tại", font=font(13), fill=MUTED)
        y += 25

    stock, stock_color = status_text(meta.get("stock_status", ""))
    rounded_label(draw, (x, y + 3), stock, (31, 42, 50), font(10, True), stock_color, 10, 6)

    # Footer is intentionally short: the visible price remains the focal point.
    draw.line((x, 557, 1150, 557), fill=(54, 66, 78), width=1)
    draw.text((x, 572), "LOSTPROJECT", font=font(13, True), fill=WHITE)
    draw.text((x, 594), "Giá và tồn kho cần được xác nhận trước khi mua.", font=font(9), fill=MUTED)

    destination.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(destination, format="JPEG", quality=88, optimize=True, progressive=True)
    with Image.open(destination) as check:
        if check.size != CANVAS or check.format != "JPEG":
            raise ValueError(f"{destination}: invalid output dimensions or format")
    if destination.stat().st_size > 700_000:
        raise ValueError(f"{destination}: preview exceeds 700 KB")

def process(meta: dict[str, str], fallback_bytes: bytes) -> tuple[str, bool, str]:
    slug = meta["slug"]
    photo: Image.Image
    source_ok = False
    source_url = meta.get("source_image", "")
    if source_url:
        try:
            photo = download_photo(source_url)
            source_ok = True
        except Exception as error:
            with Image.open(BytesIO(fallback_bytes)) as image:
                photo = image.convert("RGB")
            print(f"WARNING {slug}: source image unavailable; used generic tire fallback ({error})", file=sys.stderr)
    else:
        with Image.open(BytesIO(fallback_bytes)) as image:
            photo = image.convert("RGB")

    output = OUTPUT_ROOT / (slug + ".jpg")
    make_preview(meta, photo, output, source_ok)
    return slug, source_ok, str(output)

def main() -> int:
    if not PRODUCT_ROOT.is_dir():
        print(f"ERROR: missing Astro output directory: {PRODUCT_ROOT}", file=sys.stderr)
        return 1
    if not FALLBACK_IMAGE.is_file():
        print(f"ERROR: missing fallback tire image: {FALLBACK_IMAGE}", file=sys.stderr)
        return 1

    pages = []
    for html_path in sorted(PRODUCT_ROOT.glob("*/index.html")):
        meta = parse_page(html_path)
        if meta:
            pages.append(meta)
    if not pages:
        print("ERROR: no product share-card metadata found in generated tire pages.", file=sys.stderr)
        return 1

    fallback_bytes = FALLBACK_IMAGE.read_bytes()
    OUTPUT_ROOT.mkdir(parents=True, exist_ok=True)
    successes = 0
    source_images = 0
    failures = []

    workers = min(10, max(2, (len(pages) + 49) // 50))
    with ThreadPoolExecutor(max_workers=workers) as pool:
        futures = {pool.submit(process, meta, fallback_bytes): meta["slug"] for meta in pages}
        for future in as_completed(futures):
            slug = futures[future]
            try:
                _, used_source, _ = future.result()
                successes += 1
                source_images += int(used_source)
            except Exception as error:
                failures.append((slug, str(error)))
                print(f"ERROR {slug}: {error}", file=sys.stderr)

    if failures:
        print(f"ERROR: {len(failures)} product social previews failed.", file=sys.stderr)
        return 1

    print(
        f"Generated {successes} branded product social previews "
        f"({source_images} exact product photos, {successes - source_images} generic fallbacks), "
        f"each 1200x630 JPEG with price/source/stock fields."
    )
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
