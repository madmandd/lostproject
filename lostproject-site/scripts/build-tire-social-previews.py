#!/usr/bin/env python3
"""Build product-specific 1200x630 JPEG cards for Open Graph and Facebook.

The tire library lives in public Cloudflare R2. This script fetches its compressed
metadata and one product-specific image per product. Records requiring review,
known cross-SKU galleries, and images whose filenames identify another SKU use
a neutral illustrated fallback instead of a potentially incorrect product photo.
"""
from __future__ import annotations

import gzip
import io
import json
import re
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
OUTPUT = PUBLIC / "assets" / "images" / "tires" / "social"
LIBRARY_URL = (
    "https://pub-c6b367d25956410cb059bef089e610a5.r2.dev/"
    "assets/data/lostproject-tire-library-v2.json.gz"
)
CANVAS = (1200, 630)
BG = (8, 11, 16)
PANEL = (17, 22, 29)
PANEL_ALT = (25, 31, 39)
RED = (225, 38, 53)
WHITE = (245, 247, 249)
MUTED = (163, 172, 183)
SUBTLE = (115, 126, 138)

# Known cross-SKU or wrong-size galleries from the 2026-12-28 source audit.
# These IDs deliberately receive no product photo until their galleries are fixed.
BLOCKED_PRODUCT_PHOTOS = {
    # Confirmed high-confidence gallery mismatches from the 2026-12-28 audit.
    "kumho-kuh2267913-c9fe82bc",
    "michelin-mcl384716-eff085af",
    # Suspected swapped TA51a / Solus gallery assignments; isolate pending review.
    "kumho-kuh2285693-9dee48ca",
    "kumho-kuh2285693-0ef011d6",
    # Firestone records are ambiguously classified under the Bridgestone brand tree.
    "bridgestone-bst000010-9f22f853",
    "bridgestone-bst000040-67a4d25c",
}
FONT_BOLD = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)
FONT_REGULAR = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/lato/Lato-Regular.ttf",
)
TECHNICAL_REFERENCE_PATH = ROOT / "src" / "data" / "tire-technical-reference.json"


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    for candidate in FONT_BOLD if bold else FONT_REGULAR:
        if Path(candidate).is_file():
            return ImageFont.truetype(candidate, size=size)
    raise FileNotFoundError("DejaVu Sans fonts are required for Vietnamese social cards.")


def text_width(draw: ImageDraw.ImageDraw, value: str, font: ImageFont.FreeTypeFont) -> int:
    box = draw.textbbox((0, 0), value, font=font)
    return box[2] - box[0]


def wrap_text(
    draw: ImageDraw.ImageDraw,
    value: str,
    font: ImageFont.FreeTypeFont,
    max_width: int,
) -> list[str]:
    lines: list[str] = []
    current = ""
    for word in str(value).split():
        candidate = word if not current else current + " " + word
        if text_width(draw, candidate, font) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit_title(
    draw: ImageDraw.ImageDraw,
    value: str,
    max_width: int = 548,
    max_lines: int = 2,
) -> tuple[ImageFont.FreeTypeFont, list[str]]:
    for size in range(58, 35, -2):
        font = load_font(size, bold=True)
        lines = wrap_text(draw, value, font, max_width)
        if len(lines) <= max_lines:
            return font, lines
    font = load_font(36, bold=True)
    lines = wrap_text(draw, value, font, max_width)
    if len(lines) > max_lines:
        lines = lines[:max_lines]
        last = lines[-1]
        while last and text_width(draw, last + "…", font) > max_width:
            last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
        lines[-1] = last.rstrip(" ,.;:-") + "…"
    return font, lines


def download_bytes(url: str, attempts: int = 3) -> bytes:
    last_error: Exception | None = None
    for attempt in range(attempts):
        request = urllib.request.Request(
            url,
            headers={
                "User-Agent": "LOSTPROJECT-OpenGraph-Builder/1.0",
                "Accept": "image/webp,image/avif,image/*,*/*;q=0.8",
            },
        )
        try:
            with urllib.request.urlopen(request, timeout=35) as response:
                data = response.read(15 * 1024 * 1024 + 1)
            if not data or len(data) > 15 * 1024 * 1024:
                raise ValueError(f"Unexpected image payload size: {len(data)}")
            return data
        except (OSError, urllib.error.URLError, ValueError) as error:
            last_error = error
            if attempt + 1 < attempts:
                time.sleep(0.6 * (attempt + 1))
    raise RuntimeError(f"Unable to download {url}: {last_error}")


def load_technical_reference() -> dict[str, Any]:
    with TECHNICAL_REFERENCE_PATH.open("r", encoding="utf-8") as handle:
        reference = json.load(handle)
    if reference.get("schemaVersion") != 1:
        raise ValueError("Unsupported tire technical reference schema.")
    if reference.get("loadIndexKg", {}).get("101") != 825:
        raise ValueError("Load index reference is missing the verified 101 = 825 kg mapping.")
    if reference.get("speedSymbolKmh", {}).get("V") != 240:
        raise ValueError("Speed symbol reference is missing the verified V = 240 km/h mapping.")
    return reference


def capacity_for_load_index(value: Any, reference: dict[str, Any]) -> int | None:
    if value is None or str(value).strip() == "":
        return None
    try:
        key = str(int(value))
    except (TypeError, ValueError):
        return None
    result = reference["loadIndexKg"].get(key)
    return int(result) if result is not None else None


def speed_for_symbol(value: Any, reference: dict[str, Any]) -> int | str | None:
    symbol = str(value or "").strip().upper()
    if symbol == "(Y)":
        return "trên 300"
    if symbol == "(W)":
        return "trên 270"
    if symbol in {"Z", "ZR"}:
        return "trên 240*"
    result = reference["speedSymbolKmh"].get(symbol)
    return int(result) if result is not None else None


def construction_label(product: dict[str, Any]) -> str:
    raw = str(product.get("construction") or "").strip()
    if re.search(r"bias|diagonal", raw, re.IGNORECASE):
        return "BIAS"
    if re.search(r"radial|^r$", raw, re.IGNORECASE) or re.search(r"R\d{2}", str(product.get("tire_size") or ""), re.IGNORECASE):
        return "RADIAL"
    return raw.upper()[:12] if raw else "—"


def technology_profile(product: dict[str, Any], reference: dict[str, Any]) -> dict[str, Any] | None:
    identity = " ".join(str(product.get(key) or "") for key in ("brand_name", "name", "sku", "id")).upper()
    tire_size = re.sub(r"\s+", "", str(product.get("tire_size") or "")).upper()
    for profile in reference.get("profiles", []):
        if profile.get("brandId") != product.get("brand_id"):
            continue
        if profile.get("exactTireSizes") and tire_size not in profile["exactTireSizes"]:
            continue
        required_identity_strings = profile.get("requiredIdentityStrings", [])
        if required_identity_strings and not all(str(required).upper() in identity for required in required_identity_strings):
            continue
        token_matches = any(
            re.search(r"(?<![A-Z0-9])" + re.escape(str(token).upper()) + r"(?![A-Z0-9])", identity)
            for token in profile.get("tokens", [])
        )
        if token_matches:
            return profile
    return None


def load_library() -> dict[str, Any]:
    raw = download_bytes(LIBRARY_URL)
    try:
        decoded = gzip.decompress(raw)
    except OSError:
        decoded = raw
    data = json.loads(decoded.decode("utf-8"))
    if data.get("schema_version") != 2:
        raise ValueError("Unsupported tire library schema.")
    products = data.get("products")
    if not isinstance(products, list) or len(products) != int(data.get("summary", {}).get("product_count", -1)):
        raise ValueError("Tire product count does not match library summary.")
    if not data.get("asset_base_url"):
        raise ValueError("Tire library has no public R2 asset base URL.")
    return data


def detected_skus(filename: str, known_skus: set[str]) -> set[str]:
    upper = str(filename or "").upper()
    return {sku for sku in known_skus if sku and sku in upper}


def choose_photo(product: dict[str, Any], known_skus: set[str]) -> dict[str, Any] | None:
    if product.get("review_required") or product.get("id") in BLOCKED_PRODUCT_PHOTOS:
        return None

    own_skus = {
        str(value).strip().upper()
        for value in [product.get("sku"), *(product.get("sku_codes") or [])]
        if value
    }
    images = sorted(product.get("images") or [], key=lambda item: int(item.get("display_order") or 999))

    # Prefer the first filename carrying this product's own SKU. This avoids
    # generic "cover SP <brand> copy" files being used as a model-specific hero.
    for image in images:
        filename = str(image.get("source_filename") or "")
        if re.search(r"^cover\s*sp\b", filename, flags=re.IGNORECASE):
            continue
        found = detected_skus(filename, known_skus)
        if found and found.issubset(own_skus):
            return image

    # If a filename contains another known SKU, do not use it as this product's
    # share image. If there is no SKU in the filename, keep it as a last resort.
    for image in images:
        filename = str(image.get("source_filename") or "")
        if re.search(r"^cover\s*sp\b", filename, flags=re.IGNORECASE):
            continue
        found = detected_skus(filename, known_skus)
        if found and not found.issubset(own_skus):
            continue
        if not found:
            return image
    return None


def model_label(product: dict[str, Any]) -> str:
    name = str(product.get("name") or product.get("brand_name") or "Lốp xe")
    brand = str(product.get("brand_name") or "")
    name = re.sub(r"^\s*" + re.escape(brand) + r"\s*", "", name, flags=re.IGNORECASE)
    codes = [product.get("sku"), *(product.get("sku_codes") or [])]
    for code in codes:
        if code:
            name = re.sub(r"\b" + re.escape(str(code)) + r"\b", " ", name, flags=re.IGNORECASE)
    name = re.sub(r"\b(?:LT|P)?\s*\d{3}\s*(?:[/\-\s])\s*\d{2,3}\s*(?:ZR|R)\s*\d{2}\b", " ", name, flags=re.IGNORECASE)
    name = re.sub(r"\b\d{2,3}(?:/\d{2,3})?[A-Z]\b", " ", name, flags=re.IGNORECASE)
    name = re.sub(r"\b(?:TL|TUBELESS|VN|JP)\b", " ", name, flags=re.IGNORECASE)
    name = re.sub(r"\s+", " ", name).strip(" -–|")
    return name or "Sản phẩm lốp"


def paste_rounded(canvas: Image.Image, photo: Image.Image, xy: tuple[int, int], radius: int = 16) -> None:
    mask = Image.new("L", photo.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, photo.width - 1, photo.height - 1),
        radius=radius,
        fill=255,
    )
    canvas.paste(photo, xy, mask)


def draw_tire_placeholder(draw: ImageDraw.ImageDraw) -> None:
    # Neutral vector fallback: no unverified product photo is substituted.
    draw.rounded_rectangle((35, 106, 545, 586), radius=18, fill=PANEL, outline=(54, 63, 75), width=2)
    cx, cy = 290, 324
    draw.ellipse((120, 153, 460, 493), fill=(4, 6, 9), outline=(74, 83, 95), width=8)
    draw.ellipse((158, 191, 422, 455), fill=(27, 34, 43), outline=(100, 108, 120), width=4)
    draw.ellipse((214, 247, 366, 399), fill=(9, 13, 18), outline=RED, width=5)
    draw.ellipse((243, 276, 337, 370), outline=(122, 132, 144), width=3)
    for offset in range(-125, 126, 31):
        draw.line((cx + offset, cy - 135, cx + offset + 42, cy - 92), fill=(70, 78, 88), width=5)
        draw.line((cx + offset - 35, cy + 91, cx + offset + 8, cy + 134), fill=(70, 78, 88), width=5)
    label = "ẢNH ĐANG ĐƯỢC XÁC MINH"
    font = load_font(15, bold=True)
    draw.rounded_rectangle((114, 525, 466, 560), radius=5, fill=(37, 43, 52), outline=(81, 92, 106))
    draw.text((290 - text_width(draw, label, font) // 2, 535), label, font=font, fill=MUTED)


def create_card(
    product: dict[str, Any],
    photo_bytes: bytes | None,
    output: Path,
    reference: dict[str, Any],
) -> bool:
    canvas = Image.new("RGB", CANVAS, BG)
    draw = ImageDraw.Draw(canvas)

    # Subtle technical grid and a controlled red accent, matching LOSTPROJECT.
    for x in range(0, CANVAS[0], 48):
        draw.line((x, 0, x, CANVAS[1]), fill=(15, 19, 25), width=1)
    for y in range(0, CANVAS[1], 48):
        draw.line((0, y, CANVAS[0], y), fill=(15, 19, 25), width=1)
    draw.rectangle((0, 0, 12, CANVAS[1]), fill=RED)
    draw.rounded_rectangle((35, 106, 545, 586), radius=18, fill=PANEL, outline=(54, 63, 75), width=2)

    photo_used = False
    if photo_bytes:
        try:
            with Image.open(io.BytesIO(photo_bytes)) as source:
                source = ImageOps.exif_transpose(source).convert("RGB")
                if source.width >= 320 and source.height >= 240:
                    # Preserve the complete tire/photo; do not crop away sidewall markings.
                    fitted = ImageOps.contain(source, (470, 420), method=Image.Resampling.LANCZOS)
                    backdrop = Image.new("RGB", (470, 420), (16, 21, 28))
                    backdrop.paste(fitted, ((470 - fitted.width) // 2, (420 - fitted.height) // 2))
                    paste_rounded(canvas, backdrop, (72, 136), 12)
                    photo_used = True
        except Exception as error:
            print(f"Warning: {product.get('id')}: invalid product image ({error}); using safe placeholder.", file=sys.stderr)

    draw = ImageDraw.Draw(canvas)
    if not photo_used:
        draw_tire_placeholder(draw)

    # Brand and title area.
    x = 600
    draw.rounded_rectangle((x, 50, x + 13, 78), radius=3, fill=RED)
    draw.text((x + 27, 48), "LOSTPROJECT", font=load_font(25, bold=True), fill=WHITE)
    draw.text((x + 29, 81), "TIRE REFERENCE / PRODUCT SPECIFICATION", font=load_font(11, bold=True), fill=SUBTLE)

    brand = str(product.get("brand_name") or "BRAND").upper()
    badge_font = load_font(15, bold=True)
    badge_width = min(220, text_width(draw, brand, badge_font) + 30)
    draw.rounded_rectangle((x, 120, x + badge_width, 155), radius=5, fill=(35, 42, 52), outline=RED, width=2)
    draw.text((x + 14, 129), brand, font=badge_font, fill=WHITE)

    model = model_label(product)
    title_font, title_lines = fit_title(draw, model, max_width=548, max_lines=2)
    y = 180
    line_height = title_font.size + 5
    for line in title_lines:
        draw.text((x, y), line, font=title_font, fill=WHITE)
        y += line_height

    size = str(product.get("tire_size") or "Chưa xác định kích thước")
    size_font = load_font(37, bold=True)
    draw.text((x, 300), size, font=size_font, fill=RED)

    # Decode the marked service description into rated load and speed limits.
    primary_load_kg = capacity_for_load_index(product.get("load_index"), reference)
    secondary_load_kg = capacity_for_load_index(product.get("secondary_load_index"), reference)
    if primary_load_kg and secondary_load_kg:
        load_value = f"{primary_load_kg} / {secondary_load_kg} kg"
        load_label = "LI ĐƠN / KÉP · MỖI LỐP"
    elif primary_load_kg:
        load_value = f"{primary_load_kg} kg"
        load_label = f"LI {product.get('load_index')} · TẢI ĐƠN"
    else:
        load_value = "Chưa xác minh"
        load_label = "CHỈ SỐ TẢI (LI)"

    speed_symbol = str(product.get("speed_symbol") or "").strip().upper()
    speed_value = speed_for_symbol(speed_symbol, reference)
    if isinstance(speed_value, int):
        speed_display = f"{speed_symbol} · {speed_value} km/h"
    elif speed_value:
        speed_display = f"{speed_symbol} · {speed_value} km/h"
    else:
        speed_display = "Chưa xác minh"

    specs = [
        (load_label, load_value),
        ("CẤP TỐC ĐỘ (SI)", speed_display),
        ("KẾT CẤU BỐ", construction_label(product)),
    ]
    cell_y, cell_h, gap = 370, 84, 12
    cell_w = (548 - 2 * gap) // 3
    for index, (label, value) in enumerate(specs):
        left = x + index * (cell_w + gap)
        draw.rounded_rectangle((left, cell_y, left + cell_w, cell_y + cell_h), radius=8, fill=PANEL_ALT, outline=(49, 58, 69), width=1)
        draw.text((left + 11, cell_y + 13), label, font=load_font(8, bold=True), fill=MUTED)
        value_font = load_font(22 if len(value) > 12 else 25, bold=True)
        draw.text((left + 11, cell_y + 42), value, font=value_font, fill=WHITE)

    profile = technology_profile(product, reference)
    verified_sku_facts = (profile or {}).get("verifiedSkus", {}).get(str(product.get("sku") or "").upper(), {})
    tubeless_confirmed = product.get("tubeless") is True or (
        product.get("tubeless") is None and verified_sku_facts.get("tubeless") is True
    )
    technology_label = profile.get("badge") if profile else "CHƯA CÓ HỒ SƠ CÔNG NGHỆ RIÊNG"
    draw.text((x, 463), "CÔNG NGHỆ THEO HỒ SƠ NHÀ SẢN XUẤT", font=load_font(8, bold=True), fill=SUBTLE)
    tech_font = load_font(12 if len(technology_label) <= 38 else 10, bold=True)
    tech_lines = wrap_text(draw, technology_label, tech_font, 548)
    tech_y = 477
    for line in tech_lines[:2]:
        draw.text((x, tech_y), line, font=tech_font, fill=WHITE)
        tech_y += tech_font.size + 1

    card_highlights = (profile or {}).get("cardHighlights", [])
    if card_highlights:
        highlights_font = load_font(8, bold=True)
        highlights_text = "  ·  ".join(str(item) for item in card_highlights[:2])
        if text_width(draw, highlights_text, highlights_font) > 548:
            highlights_text = str(card_highlights[0])
        draw.text((x, 506), highlights_text, font=highlights_font, fill=RED)

    feature_flags = []
    if tubeless_confirmed:
        feature_flags.append("TUBELESS")
    if product.get("xl") is True:
        feature_flags.append("XL / EXTRA LOAD")
    if product.get("run_flat") is True:
        feature_flags.append("RUN-FLAT")
    if product.get("ply_rating"):
        feature_flags.append(str(product["ply_rating"]) + " PR")
    if feature_flags:
        label_font = load_font(9, bold=True)
        feature_x = x
        for flag in feature_flags[:4]:
            width = text_width(draw, flag, label_font) + 18
            if feature_x + width > x + 548:
                break
            draw.rounded_rectangle((feature_x, 527, feature_x + width, 550), radius=4, outline=(82, 93, 106), width=1)
            draw.text((feature_x + 9, 533), flag, font=label_font, fill=MUTED)
            feature_x += width + 8

    sku = str(product.get("sku") or product.get("id") or "N/A")
    draw.text((x, 558), "SKU / MÃ THAM CHIẾU", font=load_font(9, bold=True), fill=SUBTLE)
    draw.text((x, 574), sku, font=load_font(15, bold=True), fill=WHITE)

    footer = "LI/SI THEO ĐIỀU KIỆN HÃNG  •  TẢI CÓ THỂ GIẢM Ở TỐC ĐỘ CAO"
    footer_font = load_font(8, bold=True)
    draw.text((x, 606), footer, font=footer_font, fill=MUTED)

    output.parent.mkdir(parents=True, exist_ok=True)
    for quality in (87, 83, 79, 75, 71):
        canvas.save(output, "JPEG", quality=quality, optimize=True, progressive=True, subsampling=1)
        if output.stat().st_size <= 650_000:
            break
    if not output.is_file() or output.stat().st_size < 10_000 or output.stat().st_size > 650_000:
        raise ValueError(f"{product.get('id')}: generated social JPEG has invalid size.")
    with Image.open(output) as verification:
        if verification.format != "JPEG" or verification.size != CANVAS:
            raise ValueError(f"{product.get('id')}: generated social JPEG must be 1200x630.")
    return photo_used


def report_rating_coverage(products: list[dict[str, Any]], reference: dict[str, Any]) -> None:
    known_load_indices = set(reference.get("loadIndexKg", {}))
    known_speed_symbols = set(reference.get("speedSymbolKmh", {})) | {"Z", "ZR", "(W)", "(Y)"}
    missing_load_indices: set[str] = set()
    missing_speed_symbols: set[str] = set()
    for product in products:
        for field in ("load_index", "secondary_load_index"):
            value = product.get(field)
            if value is not None and str(value).strip():
                try:
                    key = str(int(value))
                except (TypeError, ValueError):
                    missing_load_indices.add(str(value))
                else:
                    if key not in known_load_indices:
                        missing_load_indices.add(key)
        symbol = str(product.get("speed_symbol") or "").strip().upper()
        if symbol and symbol not in known_speed_symbols:
            missing_speed_symbols.add(symbol)
    if missing_load_indices:
        print("Rating coverage warning — load indices without a kg table entry: " + ", ".join(sorted(missing_load_indices)))
    if missing_speed_symbols:
        print("Rating coverage warning — speed symbols without a km/h table entry: " + ", ".join(sorted(missing_speed_symbols)))
    if not missing_load_indices and not missing_speed_symbols:
        print(f"Rating coverage: all {len(products)} products with LI/SI data are covered by the reference tables.")


def report_model_technology_coverage(products: list[dict[str, Any]], reference: dict[str, Any]) -> None:
    covered: dict[tuple[str, str], int] = {}
    uncovered: dict[tuple[str, str], int] = {}
    for product in products:
        key = (str(product.get("brand_name") or "Unknown"), model_label(product))
        bucket = covered if technology_profile(product, reference) else uncovered
        bucket[key] = bucket.get(key, 0) + 1
    covered_count = sum(covered.values())
    print(
        f"Manufacturer technology profiles: {covered_count}/{len(products)} products "
        f"have a source-backed matching profile across {len(covered)} model labels."
    )
    if uncovered:
        print("Models still requiring manufacturer technology research:")
        for (brand, model), count in sorted(uncovered.items(), key=lambda item: (item[0][0], item[0][1])):
            print(f"  - {brand} | {model} | {count} product records")


def build_all() -> tuple[int, int]:
    library = load_library()
    reference = load_technical_reference()
    products = library["products"]
    report_rating_coverage(products, reference)
    report_model_technology_coverage(products, reference)
    known_skus = {
        str(code).strip().upper()
        for product in products
        for code in [product.get("sku"), *(product.get("sku_codes") or [])]
        if code
    }
    asset_base = str(library["asset_base_url"]).rstrip("/")
    OUTPUT.mkdir(parents=True, exist_ok=True)

    jobs: list[tuple[dict[str, Any], dict[str, Any] | None]] = []
    for product in products:
        image = choose_photo(product, known_skus)
        jobs.append((product, image))

    def render(job: tuple[dict[str, Any], dict[str, Any] | None]) -> tuple[str, bool]:
        product, image = job
        photo_bytes = None
        used_photo = False
        if image:
            relative = str(image.get("target_public_path") or "").lstrip("/")
            url = asset_base + "/" + relative
            try:
                photo_bytes = download_bytes(url)
                used_photo = True
            except Exception as error:
                print(f"Warning: {product.get('id')}: image unavailable ({error}); using safe placeholder.", file=sys.stderr)
        output = OUTPUT / (str(product["id"]) + ".jpg")
        photo_used_in_card = create_card(product, photo_bytes, output, reference)
        return str(product["id"]), photo_used_in_card

    generated = 0
    product_photo_cards = 0
    illustration_cards = 0
    with ThreadPoolExecutor(max_workers=10) as executor:
        futures = [executor.submit(render, job) for job in jobs]
        for future in as_completed(futures):
            product_id, photo_used = future.result()
            generated += 1
            if photo_used:
                product_photo_cards += 1
            else:
                illustration_cards += 1
            if generated % 100 == 0:
                print(f"Generated {generated}/{len(products)} tire social cards...")

    expected = {str(product["id"]) + ".jpg" for product in products}
    actual = {file.name for file in OUTPUT.glob("*.jpg")}
    missing = expected - actual
    if missing:
        raise RuntimeError(f"Missing generated tire social cards: {sorted(missing)[:10]}")
    print(
        f"Social image selection: {product_photo_cards} cards use a downloaded product photo; "
        f"{illustration_cards} use a safe neutral illustration."
    )
    return len(products), len(actual)


def main() -> None:
    product_count, card_count = build_all()
    print(f"Generated {card_count} unique tire Open Graph JPEG cards for {product_count} products (1200x630).")


if __name__ == "__main__":
    main()
