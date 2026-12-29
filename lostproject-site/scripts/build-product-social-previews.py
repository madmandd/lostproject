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

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont, ImageOps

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
ORANGE = (255, 143, 38)
ORANGE_DARK = (205, 102, 20)
WHITE = (246, 248, 250)
MUTED = (160, 173, 184)
GREEN = (81, 178, 125)
AMBER = (223, 160, 76)
CONTACT_PHONE = "0877 950 877"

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

def model_title(meta: dict[str, str]) -> str:
    """Keep the model name as the visual headline, not a concatenated SKU string."""
    value = re.sub(r"\s+", " ", meta.get("product_name", "")).strip()
    brand = meta.get("brand_name", "").strip()
    sku = meta.get("sku", "").strip()

    if brand:
        value = re.sub(rf"^\s*{re.escape(brand)}\s*", "", value, flags=re.IGNORECASE)
    if sku:
        value = re.sub(rf"\b{re.escape(sku)}\b", " ", value, flags=re.IGNORECASE)

    # Remove the already-separated size and service description from the name.
    value = re.sub(
        r"\b(?:LT|P)?\s*\d{3}\s*(?:/|-|\s)\s*\d{2,3}\s*(?:ZR|R)\s*\d{2}\b",
        " ",
        value,
        flags=re.IGNORECASE,
    )
    load_speed = meta.get("load_speed", "").strip()
    if load_speed:
        value = re.sub(rf"\b{re.escape(load_speed)}\b", " ", value, flags=re.IGNORECASE)
    # JP/VN are catalogue-market suffixes in some R2 titles, not part of the model name.
    value = re.sub(r"\b(?:JP|VN)\b", " ", value, flags=re.IGNORECASE)
    value = re.sub(r"\s+", " ", value).strip(" -–—|·,;/")
    return value or meta.get("product_name", "Lốp ô tô")


def draw_chip(
    draw: ImageDraw.ImageDraw,
    x: int,
    y: int,
    text: str,
    face: ImageFont.FreeTypeFont,
) -> int:
    box = draw.textbbox((0, 0), text, font=face)
    text_w = box[2] - box[0]
    text_h = box[3] - box[1]
    width = text_w + 26
    height = text_h + 19
    draw.rounded_rectangle(
        (x, y, x + width, y + height),
        radius=6,
        fill=(24, 34, 44),
        outline=ORANGE,
        width=2,
    )
    draw.text((x + 13, y + 9 - box[1]), text, font=face, fill=WHITE)
    return x + width + 9


def make_preview(meta: dict[str, str], photo: Image.Image, destination: Path, source_is_exact: bool) -> None:
    # Keep the supplied product photo intact in the left-hand frame.
    photo_area_width = 770
    canvas = Image.new("RGB", CANVAS, DARK)
    blurred = ImageOps.fit(
        photo,
        (photo_area_width, CANVAS[1]),
        method=Image.Resampling.LANCZOS,
        centering=(0.50, 0.50),
    )
    blurred = blurred.filter(ImageFilter.GaussianBlur(25))
    blurred = ImageEnhance.Brightness(blurred).enhance(0.48)
    blurred = ImageEnhance.Color(blurred).enhance(0.52)
    canvas.paste(blurred, (0, 0))

    photo_frame = ImageOps.contain(
        photo,
        (photo_area_width - 42, 468),
        method=Image.Resampling.LANCZOS,
    )
    photo_frame = ImageEnhance.Contrast(photo_frame).enhance(1.04)
    photo_frame = ImageEnhance.Color(photo_frame).enhance(0.92)
    photo_x = (photo_area_width - photo_frame.width) // 2
    photo_y = (CANVAS[1] - photo_frame.height) // 2

    shadow = Image.new("RGBA", CANVAS, (0, 0, 0, 0))
    shadow_draw = ImageDraw.Draw(shadow)
    shadow_draw.rounded_rectangle(
        (photo_x - 6, photo_y + 8, photo_x + photo_frame.width + 6, photo_y + photo_frame.height + 8),
        radius=10,
        fill=(0, 0, 0, 135),
    )
    shadow = shadow.filter(ImageFilter.GaussianBlur(13))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), shadow)

    photo_mask = Image.new("L", photo_frame.size, 0)
    ImageDraw.Draw(photo_mask).rounded_rectangle(
        (0, 0, photo_frame.width - 1, photo_frame.height - 1),
        radius=7,
        fill=255,
    )
    canvas.paste(photo_frame.convert("RGBA"), (photo_x, photo_y), photo_mask)
    ImageDraw.Draw(canvas).rounded_rectangle(
        (photo_x - 1, photo_y - 1, photo_x + photo_frame.width, photo_y + photo_frame.height),
        radius=8,
        outline=(223, 229, 235, 225),
        width=2,
    )

    draw = ImageDraw.Draw(canvas)
    # Small orange brand tag on the image side.
    draw.rounded_rectangle((28, 26, 258, 78), radius=7, fill=(9, 15, 22, 238))
    draw.polygon([(42, 39), (51, 39), (43, 64), (34, 64)], fill=ORANGE)
    draw.polygon([(57, 39), (66, 39), (58, 64), (49, 64)], fill=ORANGE_DARK)
    draw.text((79, 36), "LOSTPROJECT", font=font(17, bold=True), fill=WHITE)
    draw.text((80, 58), "TIRES  /  KNOWLEDGE  /  CAR CARE", font=font(7), fill=(186, 197, 207))
    photo_caption = "ẢNH SẢN PHẨM THAM CHIẾU" if source_is_exact else "HÌNH ẢNH MINH HỌA"
    draw.text((29, 594), photo_caption, font=font(10, bold=True), fill=(237, 241, 244))

    # Technical/JDM information panel: graphite, white, and orange.
    panel_x = 770
    draw.rectangle((panel_x, 0, CANVAS[0], CANVAS[1]), fill=(12, 19, 27))
    draw.rectangle((panel_x, 0, panel_x + 7, CANVAS[1]), fill=ORANGE)

    x = 812
    right = 1170
    content_width = right - x

    draw.text((x, 24), "LOSTPROJECT", font=font(15, bold=True), fill=WHITE)
    draw.text((x, 46), "PRODUCT FILE     /     TIRES", font=font(8, bold=True), fill=ORANGE)
    draw.line((x, 67, right, 67), fill=(54, 69, 83), width=1)

    brand = (meta.get("brand_name") or "TIRE").upper()
    draw.text((x, 82), brand, font=font(16, bold=True), fill=ORANGE)

    title = model_title(meta)
    title_face = font(29, bold=True)
    title_lines = wrap_lines(draw, title, title_face, content_width, max_lines=2)
    if len(title_lines) > 2:
        title_face = font(25, bold=True)
        title_lines = wrap_lines(draw, title, title_face, content_width, max_lines=2)
    if len(title_lines) > 2:
        title_face = font(22, bold=True)
        title_lines = wrap_lines(draw, title, title_face, content_width, max_lines=2)

    title_y = 111
    for line in title_lines[:2]:
        draw.text((x, title_y), line, font=title_face, fill=WHITE)
        title_y += title_face.size + 7

    sku = meta.get("sku", "").strip()
    if sku:
        draw.text((x, title_y + 1), "SKU  " + sku, font=font(9, bold=True), fill=(145, 158, 170))

    chip_y = max(190, title_y + (20 if sku else 8))
    size_line = meta.get("tire_size", "").strip()
    load_speed = meta.get("load_speed", "").strip()
    next_x = x
    if size_line:
        next_x = draw_chip(draw, next_x, chip_y, size_line, font(14, bold=True))
    if load_speed and next_x + 110 < right:
        draw_chip(draw, next_x, chip_y, load_speed, font(14, bold=True))

    divider_y = chip_y + 45
    draw.line((x, divider_y, right, divider_y), fill=(54, 69, 83), width=1)

    price = format_price(meta.get("price_vnd", ""))
    price_top = divider_y + 17
    price_bottom = price_top + 145
    draw.rounded_rectangle(
        (x, price_top, right, price_bottom),
        radius=9,
        fill=(18, 28, 38),
        outline=ORANGE,
        width=2,
    )
    draw.rectangle((x, price_top + 1, x + 6, price_bottom - 1), fill=ORANGE)
    draw.text((x + 20, price_top + 15), "GIÁ BÁN THAM KHẢO", font=font(11, bold=True), fill=(206, 215, 223))
    draw.text((x + 20, price_top + 34), "MỖI LỐP", font=font(8, bold=True), fill=(139, 153, 166))

    if price:
        price_face = font(42, bold=True)
        while text_width(draw, price, price_face) > content_width - 44 and price_face.size > 30:
            price_face = font(price_face.size - 1, bold=True)
        draw.text((x + 20, price_top + 62), price, font=price_face, fill=ORANGE)
        source = meta.get("price_source") or "Nguồn đối chiếu"
        date = format_date(meta.get("snapshot_at", ""))
        source_line = source + (("   ·   " + date) if date else "")
        draw.text((x + 20, price_bottom - 23), source_line, font=font(9), fill=(176, 188, 198))
    else:
        draw.text((x + 20, price_top + 59), "LIÊN HỆ", font=font(39, bold=True), fill=ORANGE)
        draw.text((x + 20, price_bottom - 23), "ĐỂ XÁC NHẬN GIÁ HIỆN TẠI", font=font(9), fill=(176, 188, 198))

    stock, stock_color = status_text(meta.get("stock_status", ""))
    stock_fill = (28, 56, 43) if stock_color == GREEN else (68, 48, 29) if stock_color == AMBER else (38, 49, 60)
    stock_ink = (120, 220, 157) if stock_color == GREEN else (242, 190, 119) if stock_color == AMBER else (183, 195, 205)
    rounded_label(
        draw,
        (x, price_bottom + 14),
        stock,
        stock_fill,
        font(9, bold=True),
        stock_ink,
        11,
        6,
    )

    # Hotline CTA: number is included in every generated product share card.
    phone_top = 501
    phone_bottom = 594
    draw.rounded_rectangle(
        (x, phone_top, right, phone_bottom),
        radius=9,
        fill=ORANGE,
    )
    draw.text((x + 17, phone_top + 13), "HOTLINE  /  TƯ VẤN LỐP", font=font(9, bold=True), fill=(45, 31, 20))
    draw.text((x + 17, phone_top + 39), CONTACT_PHONE, font=font(27, bold=True), fill=(15, 22, 29))
    draw.text((x + 18, phone_top + 72), "Giá và tồn kho cần xác nhận trước khi mua.", font=font(7), fill=(66, 48, 32))

    destination.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(destination, format="JPEG", quality=91, optimize=True, progressive=True)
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
