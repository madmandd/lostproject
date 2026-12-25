#!/usr/bin/env python3
"""Build article-specific editorial collages from locally stored Unsplash photographs.

No generated diagrams, UI mockups, product renders or text overlays are used.
Each output is a responsive WebP made from three licensed documentary photographs.
"""
from __future__ import annotations

import hashlib
import json
import sys
from pathlib import Path

from PIL import Image, ImageOps, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "lostproject-site" / "public"
MAP_FILE = ROOT / "architecture" / "LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json"
OUTPUT = PUBLIC / "assets" / "images" / "knowledge" / "editorial"
CANVAS = (1600, 900)
GUTTER = 12
BACKGROUND = (10, 13, 18)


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

    # Three restrained editorial layouts. Every panel remains a real photograph.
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
            build_collage(slug, keys, photos)
            created += 1
        except Exception as exc:  # fail closed so an article cannot silently lose its images
            errors.append(f"{slug}: {exc}")

    if errors:
        print("Editorial photo collage generation failed:")
        for error in errors:
            print(f" - {error}")
        return 1

    if created != 41:
        print(f"Expected 41 article collages, created {created}")
        return 1

    print(f"Generated {created} unique 3-photo editorial collages ({CANVAS[0]}x{CANVAS[1]}, WebP).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
