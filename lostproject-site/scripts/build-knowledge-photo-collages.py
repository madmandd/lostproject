#!/usr/bin/env python3
"""Build documentary article collages and branded social-share thumbnails.

The editorial collage remains photography-only. Social previews are a separate
1200x630 JPEG asset: they reuse each article's real photo collage and add a
restrained LOSTPROJECT title treatment for Open Graph / Facebook / LinkedIn.
"""
from __future__ import annotations

import hashlib
import json
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "lostproject-site" / "public"
ARTICLE_ROOT = ROOT / "lostproject-site" / "src" / "content" / "articles"
MAP_FILE = ROOT / "architecture" / "LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json"
OUTPUT = PUBLIC / "assets" / "images" / "knowledge" / "editorial"
SOCIAL_OUTPUT = PUBLIC / "assets" / "images" / "social"
CANVAS = (1600, 900)
SOCIAL_CANVAS = (1200, 630)
GUTTER = 12
BACKGROUND = (9, 11, 13)
RED = (215, 38, 53)
WHITE = (242, 238, 231)
MUTED = (169, 176, 179)
CATEGORY_LABELS = {
    "tires": "LỐP XE",
    "maintenance": "BẢO DƯỠNG",
    "autocare": "CHĂM SÓC XE",
    "projects": "DỰ ÁN",
    "about": "GIỚI THIỆU",
}
FONT_BOLD = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
)
FONT_REGULAR = (
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/lato/Lato-Regular.ttf",
)


def load_photo(relative: str) -> Image.Image:
    path = PUBLIC / "assets" / "images" / relative
    if not path.is_file():
        raise FileNotFoundError(f"Missing photo source: {path}")
    with Image.open(path) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        if image.width < 600 or image.height < 400:
            raise ValueError(f"Photo resolution too small for editorial collage: {path} ({image.size})")
        return image.copy()


def crop(photo: Image.Image, size: tuple[int, int], focus: tuple[float, float]) -> Image.Image:
    return ImageOps.fit(
        photo,
        size,
        method=Image.Resampling.LANCZOS,
        centering=focus,
    )


def paste_rounded(canvas: Image.Image, photo: Image.Image, xy: tuple[int, int], radius: int = 8) -> None:
    mask = Image.new("L", photo.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, photo.width - 1, photo.height - 1), radius=radius, fill=255)
    canvas.paste(photo, xy, mask)


def load_font(size: int, bold: bool = False) -> ImageFont.FreeTypeFont:
    candidates = FONT_BOLD if bold else FONT_REGULAR
    for candidate in candidates:
        if Path(candidate).is_file():
            return ImageFont.truetype(candidate, size=size)
    raise FileNotFoundError("A Vietnamese-capable system font is required for social image generation.")


def article_frontmatter(slug: str) -> dict[str, str]:
    matches = []
    for path in ARTICLE_ROOT.glob("*.md"):
        raw = path.read_text(encoding="utf-8")
        block = re.match(r"^---\s*\n([\s\S]*?)\n---(?:\r?\n|$)", raw)
        if not block:
            continue
        frontmatter = block.group(1)

        def scalar(key: str) -> str:
            match = re.search(rf"^{re.escape(key)}:\s*(.*?)\s*$", frontmatter, re.MULTILINE)
            if not match:
                return ""
            value = match.group(1).strip()
            if len(value) >= 2 and value[0] == value[-1] and value[0] in ('"', "'"):
                value = value[1:-1]
            return value

        if scalar("slug") != slug:
            continue
        matches.append({
            "slug": slug,
            "title": scalar("title"),
            "description": scalar("description"),
            "category": scalar("category"),
            "status": scalar("status"),
        })

    if len(matches) != 1:
        raise ValueError(f"{slug}: expected one matching Markdown article, found {len(matches)}")
    article = matches[0]
    if article["status"] != "published":
        raise ValueError(f"{slug}: photo map entry exists but article is not published")
    if not article["title"] or not article["description"] or article["category"] not in CATEGORY_LABELS:
        raise ValueError(f"{slug}: missing title, description or valid category in frontmatter")
    return article


def measure_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont) -> int:
    box = draw.textbbox((0, 0), text, font=font, stroke_width=0)
    return box[2] - box[0]


def wrap_text(draw: ImageDraw.ImageDraw, text: str, font: ImageFont.FreeTypeFont, max_width: int) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = word if not current else f"{current} {word}"
        if measure_text(draw, candidate, font) <= max_width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fitted_title(draw: ImageDraw.ImageDraw, title: str, max_width: int = 930, max_lines: int = 3):
    for size in range(76, 43, -2):
        font = load_font(size, bold=True)
        lines = wrap_text(draw, title, font, max_width)
        if len(lines) <= max_lines:
            return font, lines
    font = load_font(44, bold=True)
    lines = wrap_text(draw, title, font, max_width)
    if len(lines) > 4:
        lines = lines[:4]
        last = lines[-1]
        while last and measure_text(draw, last + "…", font) > max_width:
            last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
        lines[-1] = last.rstrip(" ,.;:-") + "…"
    return font, lines


def build_social_thumbnail(slug: str, article: dict[str, str], collage_path: Path) -> Path:
    if not collage_path.is_file():
        raise FileNotFoundError(f"{slug}: missing article collage {collage_path}")

    with Image.open(collage_path) as source:
        background = ImageOps.fit(
            source.convert("RGB"),
            SOCIAL_CANVAS,
            method=Image.Resampling.LANCZOS,
            centering=(0.56, 0.50),
        )

    # Keep the photography visible while creating a stable text-safe region.
    shade = Image.new("RGBA", SOCIAL_CANVAS, (5, 8, 12, 68))
    background = Image.alpha_composite(background.convert("RGBA"), shade)
    # A one-pixel horizontal alpha ramp is resized vertically for a fast,
    # deterministic text-safe gradient without a Python per-pixel loop.
    gradient_row = Image.new("RGBA", (SOCIAL_CANVAS[0], 1), (0, 0, 0, 0))
    gradient_pixels = gradient_row.load()
    for x in range(SOCIAL_CANVAS[0]):
        strength = 226 if x <= 420 else int(226 * max(0.16, 1 - ((x - 420) / 780) ** 1.28))
        gradient_pixels[x, 0] = (4, 7, 11, min(242, strength + 30))
    gradient = gradient_row.resize(SOCIAL_CANVAS)
    background = Image.alpha_composite(background, gradient)

    draw = ImageDraw.Draw(background)
    # Accent rule and wordmark.
    draw.rounded_rectangle((74, 55, 88, 83), radius=3, fill=RED)
    wordmark_font = load_font(24, bold=True)
    draw.text((104, 54), "LOSTPROJECT", font=wordmark_font, fill=WHITE, stroke_width=0)
    draw.text((106, 88), "GOOD CARS. GOOD PEOPLE. BETTER LIFE.", font=load_font(12, bold=True), fill=MUTED)
    note_font = load_font(11, bold=True)
    note = "ẢNH TƯ LIỆU MINH HỌA"
    draw.text((SOCIAL_CANVAS[0] - 74 - measure_text(draw, note, note_font), 74), note, font=note_font, fill=(219, 225, 231))

    category_font = load_font(15, bold=True)
    category = CATEGORY_LABELS[article["category"]]
    draw.rounded_rectangle((105, 137, 105 + measure_text(draw, category, category_font) + 28, 170), radius=4, outline=(225, 38, 53, 210), width=1)
    draw.text((119, 145), category, font=category_font, fill=(255, 224, 226))

    title_font, title_lines = fitted_title(draw, article["title"])
    title_x = 105
    title_y = 198
    line_gap = 9
    title_line_height = title_font.size + line_gap
    for line in title_lines:
        draw.text((title_x + 2, title_y + 3), line, font=title_font, fill=(0, 0, 0, 135), stroke_width=0)
        draw.text((title_x, title_y), line, font=title_font, fill=WHITE, stroke_width=0)
        title_y += title_line_height

    # A short explanatory deck; article body remains the source of full context.
    description_font = load_font(19, bold=False)
    description_lines = wrap_text(draw, article["description"], description_font, 875)
    if len(description_lines) > 2:
        description_lines = description_lines[:2]
        last = description_lines[-1]
        while last and measure_text(draw, last + "…", description_font) > 875:
            last = last.rsplit(" ", 1)[0] if " " in last else last[:-1]
        description_lines[-1] = last.rstrip(" ,.;:-") + "…"

    description_y = min(max(title_y + 5, 470), 520)
    for line in description_lines:
        draw.text((106, description_y), line, font=description_font, fill=MUTED)
        description_y += 28

    draw.rounded_rectangle((106, 578, 172, 583), radius=2, fill=RED)
    footer_font = load_font(12, bold=True)
    footer_label = article.get("footer", "KIẾN THỨC Ô TÔ")
    draw.text((187, 572), f"{footer_label}  /  LOSTPROJECT", font=footer_font, fill=(218, 224, 231))

    SOCIAL_OUTPUT.mkdir(parents=True, exist_ok=True)
    output = SOCIAL_OUTPUT / f"{slug}.jpg"
    background.convert("RGB").save(
        output,
        "JPEG",
        quality=89,
        optimize=True,
        progressive=True,
        subsampling=1,
    )
    with Image.open(output) as check:
        if check.size != SOCIAL_CANVAS or check.format != "JPEG":
            raise ValueError(f"{slug}: unexpected social thumbnail output {check.format} {check.size}")
    if output.stat().st_size > 650_000:
        raise ValueError(f"{slug}: social thumbnail exceeds 650 KB ({output.stat().st_size} bytes)")
    return output


def build_collage(slug: str, keys: list[str], photos: dict[str, dict]) -> Path:
    sources = [photos[key] for key in keys]
    originals = [load_photo(item["path"]) for item in sources]

    canvas = Image.new("RGB", CANVAS, BACKGROUND)
    digest = hashlib.sha256(slug.encode("utf-8")).digest()
    focus_points = [
        (0.47 + (digest[0] % 7 - 3) * 0.015, 0.50),
        (0.50, 0.46 + (digest[1] % 7 - 3) * 0.015),
        (0.53 + (digest[2] % 7 - 3) * 0.012, 0.52),
    ]

    # Three restrained documentary layouts. Every collage panel remains a real photograph.
    layout = digest[3] % 3
    if layout == 0:
        left_w = 1030
        right_w = CANVAS[0] - left_w - GUTTER
        right_h = (CANVAS[1] - GUTTER) // 2
        paste_rounded(canvas, crop(originals[0], (left_w, CANVAS[1]), focus_points[0]), (0, 0))
        paste_rounded(canvas, crop(originals[1], (right_w, right_h), focus_points[1]), (left_w + GUTTER, 0))
        paste_rounded(canvas, crop(originals[2], (right_w, CANVAS[1] - right_h - GUTTER), focus_points[2]), (left_w + GUTTER, right_h + GUTTER))
    elif layout == 1:
        top_h = 575
        bottom_h = CANVAS[1] - top_h - GUTTER
        half_w = (CANVAS[0] - GUTTER) // 2
        paste_rounded(canvas, crop(originals[0], (CANVAS[0], top_h), focus_points[0]), (0, 0))
        paste_rounded(canvas, crop(originals[1], (half_w, bottom_h), focus_points[1]), (0, top_h + GUTTER))
        paste_rounded(canvas, crop(originals[2], (CANVAS[0] - half_w - GUTTER, bottom_h), focus_points[2]), (half_w + GUTTER, top_h + GUTTER))
    else:
        col_w = (CANVAS[0] - GUTTER * 2) // 3
        for index in range(3):
            x = index * (col_w + GUTTER)
            width = col_w if index < 2 else CANVAS[0] - x
            paste_rounded(canvas, crop(originals[index], (width, CANVAS[1]), focus_points[index]), (x, 0))

    OUTPUT.mkdir(parents=True, exist_ok=True)
    output = OUTPUT / f"{slug}.webp"
    canvas.save(output, "WEBP", quality=84, method=6)
    return output


def main() -> int:
    mapping = json.loads(MAP_FILE.read_text(encoding="utf-8"))
    photos = mapping["photos"]
    articles = mapping["articles"]
    errors: list[str] = []
    created = 0
    social_created = 0

    for slug, item in sorted(articles.items()):
        keys = item.get("tiles", [])
        if len(keys) != 3 or len(set(keys)) != 3:
            errors.append(f"{slug}: exactly three different photos are required")
            continue
        unknown = [key for key in keys + [item.get("cover", "")] if key not in photos]
        if unknown:
            errors.append(f"{slug}: unknown photo keys {unknown}")
            continue
        try:
            article = article_frontmatter(slug)
            collage = build_collage(slug, keys, photos)
            build_social_thumbnail(slug, article, collage)
            created += 1
            social_created += 1
        except Exception as exc:  # fail closed so articles cannot silently lose social images
            errors.append(f"{slug}: {exc}")

    about_social_created = False
    try:
        about_card = {
            "title": "Văn hóa xe bắt đầu từ con người.",
            "description": "Kiến thức có nguồn. Quy trình có căn cứ. Trải nghiệm được ghi lại trung thực.",
            "category": "about",
            "footer": "VĂN HÓA Ô TÔ",
        }
        build_social_thumbnail(
            "about",
            about_card,
            PUBLIC / "assets" / "images" / "hero" / "hero-workshop.webp",
        )
        about_social_created = True
    except Exception as exc:
        errors.append(f"about: {exc}")

    if errors:
        print("Editorial collage / social thumbnail generation failed:")
        for error in errors:
            print(f" - {error}")
        return 1

    expected = len(articles)
    if expected == 0 or created != expected or social_created != expected or not about_social_created:
        print(f"Expected {expected} editorial collages, {expected} article thumbnails and one About preview; created {created}, {social_created} and {int(about_social_created)}")
        return 1

    about_preview = SOCIAL_OUTPUT / "about.jpg"
    if not about_preview.is_file() or about_preview.stat().st_size < 10_000 or about_preview.stat().st_size > 650_000:
        print("About social preview is missing or outside the 10–650 KB file-size contract.")
        return 1
    with Image.open(about_preview) as check:
        if check.size != SOCIAL_CANVAS or check.format != "JPEG":
            print(f"About social preview has unexpected format/dimensions: {check.format} {check.size}")
            return 1

    total_bytes = sum(path.stat().st_size for path in SOCIAL_OUTPUT.glob("*.jpg"))
    print(f"Generated {created} unique 3-photo editorial collages ({CANVAS[0]}x{CANVAS[1]}, WebP).")
    print(f"Generated {social_created} article social thumbnails and one brand About preview ({SOCIAL_CANVAS[0]}x{SOCIAL_CANVAS[1]}, JPEG; {total_bytes:,} bytes total).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
