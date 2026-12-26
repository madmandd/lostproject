#!/usr/bin/env python3
"""Respectful, listing-only scraper for OTOTA's public passenger/light-vehicle tyre archive.

The script checks robots.txt before any catalog request, uses a descriptive user agent,
waits between pages, and aborts on rate limits or incomplete pagination. It does not
access accounts, checkout endpoints, private APIs, CAPTCHA-protected content, or product
detail pages. Product images are recorded as source URLs, never downloaded.
"""
from __future__ import annotations

import csv
import json
import math
import re
import sys
import time
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from typing import Callable
from urllib.parse import urljoin, urlparse
from urllib.robotparser import RobotFileParser

import requests

BASE_URL = "https://otota.com"
CATEGORY_URL = f"{BASE_URL}/danh-muc-san-pham/san-pham/lop-o-to/"
ROBOTS_URL = f"{BASE_URL}/robots.txt"
USER_AGENT = "LOSTPROJECT-CatalogBot/1.0 (+https://madmandd.github.io/lostproject/)"
REQUEST_DELAY_SECONDS = 1.4
REQUEST_TIMEOUT_SECONDS = 30
MAX_RETRIES = 2
OUTPUT_JSON = Path("lostproject-site/public/assets/data/otota-tires.json")
OUTPUT_CSV = Path("catalog/otota-tires.csv")


class ScrapeError(RuntimeError):
    """Raised when public catalog data cannot be collected safely and completely."""


@dataclass
class Node:
    tag: str
    attrs: dict[str, str]
    children: list["Node"]
    chunks: list[str]

    @property
    def classes(self) -> set[str]:
        return set((self.attrs.get("class") or "").split())

    @property
    def text(self) -> str:
        own = " ".join(self.chunks)
        nested = " ".join(child.text for child in self.children)
        return re.sub(r"\s+", " ", f"{own} {nested}").strip()

    def descendants(self, predicate: Callable[["Node"], bool] | None = None) -> list["Node"]:
        found: list[Node] = []
        for child in self.children:
            if predicate is None or predicate(child):
                found.append(child)
            found.extend(child.descendants(predicate))
        return found

    def first(self, predicate: Callable[["Node"], bool]) -> "Node | None":
        return next(iter(self.descendants(predicate)), None)


class TreeParser(HTMLParser):
    VOID_TAGS = {
        "area", "base", "br", "col", "embed", "hr", "img", "input",
        "link", "meta", "param", "source", "track", "wbr",
    }

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.root = Node("document", {}, [], [])
        self.stack = [self.root]

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = Node(tag.lower(), {key: value or "" for key, value in attrs}, [], [])
        self.stack[-1].children.append(node)
        if tag.lower() not in self.VOID_TAGS:
            self.stack.append(node)

    def handle_startendtag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        node = Node(tag.lower(), {key: value or "" for key, value in attrs}, [], [])
        self.stack[-1].children.append(node)

    def handle_endtag(self, tag: str) -> None:
        tag = tag.lower()
        for index in range(len(self.stack) - 1, 0, -1):
            if self.stack[index].tag == tag:
                del self.stack[index:]
                return

    def handle_data(self, data: str) -> None:
        if data.strip():
            self.stack[-1].chunks.append(data.strip())


def parse_html(markup: str) -> Node:
    parser = TreeParser()
    parser.feed(markup)
    parser.close()
    return parser.root


def parse_vnd_amount(value: str) -> int | None:
    cleaned = value.replace("\xa0", " ")
    matches = re.findall(r"(?<!\d)(\d{1,3}(?:[.,\s]\d{3})+|\d+)\s*₫", cleaned)
    if not matches:
        matches = re.findall(r"(?<!\d)(\d{1,3}(?:[.,]\d{3})+|\d+)", cleaned)
    if not matches:
        return None
    digits = re.sub(r"\D", "", matches[-1])
    return int(digits) if digits else None


def parse_size_and_indices(title: str) -> dict[str, str | None]:
    """Parse metric, LT/P-metric, flotation and commercial-inch tyre sizes.

    Flotation dimensions (for example 30x9.5 R15) are deliberately not
    coerced into millimetres/aspect-ratio fields: 30 is overall diameter
    and 9.5 is section width, both in inches.
    """
    metric_pattern = re.compile(
        r"(?<![A-Z0-9])(?P<prefix>LT|P)?(?P<width>\d{3})"
        r"(?:\s*/\s*(?P<aspect>\d{2}))?\s*"
        r"(?P<construction>ZR|R)\s*(?P<rim>\d{2})"
        r"(?P<suffix>LT|C)?(?!\d)",
        re.IGNORECASE,
    )
    flotation_pattern = re.compile(
        r"(?<![A-Z0-9])(?P<diameter>\d{2}(?:\.\d)?)"
        r"\s*[x×]\s*(?P<section>\d{1,2}(?:\.\d)?)\s*"
        r"(?P<construction>R)\s*(?P<rim>\d{2})"
        r"(?P<suffix>LT|C)?(?!\d)",
        re.IGNORECASE,
    )
    inch_width_pattern = re.compile(
        r"(?<![A-Z0-9])(?P<width>\d\.\d{2})\s*"
        r"(?P<construction>R)\s*(?P<rim>\d{2})"
        r"(?P<suffix>LT|C)?(?!\d)",
        re.IGNORECASE,
    )

    match = metric_pattern.search(title)
    size_type = "metric"
    overall_diameter_in = None
    section_width_in = None

    if not match:
        match = flotation_pattern.search(title)
        size_type = "flotation"
    if not match:
        match = inch_width_pattern.search(title)
        size_type = "commercial-inch"

    if not match:
        return {
            "section_width_mm": None,
            "aspect_ratio": None,
            "construction": None,
            "rim_diameter_in": None,
            "service_suffix": None,
            "service_prefix": None,
            "load_index": None,
            "speed_symbol": None,
            "size_label": None,
            "size_type": None,
            "overall_diameter_in": None,
            "section_width_in": None,
        }

    if size_type == "metric":
        prefix = (match.group("prefix") or "").upper()
        suffix = (match.group("suffix") or "").upper()
        service_prefix = prefix or None
        service_suffix = suffix or None
        width = match.group("width")
        aspect = match.group("aspect")
        construction = match.group("construction").upper()
        rim = match.group("rim")
        size_label = (
            prefix + width
            + (f"/{aspect}" if aspect else "")
            + f" {construction}{rim}"
            + suffix
        )
        section_width_mm = width
        aspect_ratio = aspect
    elif size_type == "flotation":
        overall_diameter_in = match.group("diameter")
        section_width_in = match.group("section")
        construction = match.group("construction").upper()
        rim = match.group("rim")
        suffix = (match.group("suffix") or "").upper()
        size_label = f"{overall_diameter_in}×{section_width_in} {construction}{rim}{suffix}"
        service_prefix = None
        service_suffix = suffix or None
        section_width_mm = None
        aspect_ratio = None
    else:
        section_width_in = match.group("width")
        construction = match.group("construction").upper()
        rim = match.group("rim")
        suffix = (match.group("suffix") or "").upper()
        size_label = f"{section_width_in} {construction}{rim}{suffix}"
        service_prefix = None
        service_suffix = suffix or None
        section_width_mm = None
        aspect_ratio = None

    tail = title[match.end():]
    load_match = re.search(
        r"\b(?P<load>\d{2,3}(?:/\d{2,3})?)(?P<speed>[A-Z]{1,2})\b",
        tail,
        re.IGNORECASE,
    )
    return {
        "section_width_mm": section_width_mm,
        "aspect_ratio": aspect_ratio,
        "construction": construction,
        "rim_diameter_in": rim,
        "service_suffix": service_suffix,
        "service_prefix": service_prefix,
        "load_index": load_match.group("load") if load_match else None,
        "speed_symbol": load_match.group("speed").upper() if load_match else None,
        "size_label": size_label,
        "size_type": size_type,
        "overall_diameter_in": overall_diameter_in,
        "section_width_in": section_width_in,
    }

def text_for(node: Node | None) -> str:
    return node.text if node else ""


def extract_price(card: Node) -> tuple[int | None, int | None, int | None, str]:
    price_node = card.first(lambda n: "price" in n.classes)
    if not price_node:
        return None, None, None, ""

    raw = price_node.text
    regular_node = price_node.first(lambda n: n.tag == "del")
    sale_node = price_node.first(lambda n: n.tag == "ins")
    regular = parse_vnd_amount(text_for(regular_node)) if regular_node else None
    sale = parse_vnd_amount(text_for(sale_node)) if sale_node else None
    display = sale if sale is not None else (regular if regular is not None else parse_vnd_amount(raw))
    if regular is None and sale is not None:
        regular = parse_vnd_amount(raw)
        if regular == sale:
            regular = None
    if sale is None and regular is None and display is not None:
        regular = display
    if sale is None and regular is not None:
        display = regular
    return regular, sale, display, raw


def extract_card(card: Node, page_url: str) -> dict[str, object] | None:
    anchors = card.descendants(lambda n: n.tag == "a" and "/san-pham/" in n.attrs.get("href", ""))
    product_anchor = anchors[0] if anchors else None
    if not product_anchor:
        return None

    title_node = card.first(
        lambda n: "woocommerce-loop-product__title" in n.classes
        or "product-title" in n.classes
        or ("title" in n.classes and n.tag in {"h2", "h3"})
    )
    title = text_for(title_node) or product_anchor.text
    if not title:
        return None

    product_url = urljoin(page_url, product_anchor.attrs.get("href", ""))
    parsed_url = urlparse(product_url)
    if parsed_url.scheme != "https" or parsed_url.netloc.lower() != "otota.com":
        return None

    regular, sale, display, raw_price = extract_price(card)
    image_node = card.first(lambda n: n.tag == "img")
    image_url = None
    image_alt = None
    if image_node:
        image_url = (
            image_node.attrs.get("data-src")
            or image_node.attrs.get("data-lazy-src")
            or image_node.attrs.get("src")
        )
        if not image_url and image_node.attrs.get("srcset"):
            image_url = image_node.attrs["srcset"].split(",")[0].strip().split(" ")[0]
        if image_url:
            image_url = urljoin(page_url, image_url)
            if urlparse(image_url).netloc.lower() not in {"otota.com", "www.otota.com"}:
                image_url = None
        image_alt = image_node.attrs.get("alt") or None

    brand_match = re.match(r"^\s*Lốp\s+(Michelin|Kumho|Bridgestone)\b", title, re.IGNORECASE)
    brand = brand_match.group(1).title() if brand_match else None
    specs = parse_size_and_indices(title)
    sku = card.attrs.get("data-product_sku") or card.attrs.get("data-sku") or None
    class_text = " ".join(card.attrs.get("class", "").split())
    stock_status = (
        "out_of_stock" if "outofstock" in class_text
        else "in_stock" if "instock" in class_text
        else "not_listed"
    )

    return {
        "product_name": title,
        "brand": brand,
        **specs,
        "regular_price_vnd": regular,
        "sale_price_vnd": sale,
        "display_price_vnd": display,
        "price_text": raw_price or None,
        "sku": sku,
        "stock_status": stock_status,
        "product_url": product_url,
        "image_url": image_url,
        "image_alt": image_alt,
        "source_page": page_url,
    }


def parse_archive(markup: str, page_url: str) -> tuple[list[dict[str, object]], int | None]:
    root = parse_html(markup)
    page_text = root.text
    count_match = re.search(
        r"Showing\s+[\d,]+\s*(?:-|–|to)\s*[\d,]+\s+of\s+([\d,]+)\s+results",
        page_text,
        re.IGNORECASE,
    )
    expected_count = int(count_match.group(1).replace(",", "")) if count_match else None

    cards = root.descendants(
        lambda n: n.tag in {"li", "article"}
        and any(cls in n.classes for cls in {"product", "type-product"})
    )
    if not cards:
        # Fallback for themes that omit the standard WooCommerce list-item wrapper.
        anchors = root.descendants(
            lambda n: n.tag == "a" and "/san-pham/" in n.attrs.get("href", "")
        )
        fallback_cards: list[Node] = []
        seen_ids: set[int] = set()
        for anchor in anchors:
            parent = find_ancestor(root, anchor, lambda n: bool(n.classes & {"product", "product-card", "product-item"}))
            if parent and id(parent) not in seen_ids:
                fallback_cards.append(parent)
                seen_ids.add(id(parent))
        cards = fallback_cards

    products: list[dict[str, object]] = []
    seen_urls: set[str] = set()
    for card in cards:
        record = extract_card(card, page_url)
        if record and record["product_url"] not in seen_urls:
            products.append(record)
            seen_urls.add(str(record["product_url"]))
    return products, expected_count


def find_ancestor(root: Node, target: Node, predicate: Callable[[Node], bool]) -> Node | None:
    def walk(node: Node) -> Node | None:
        for child in node.children:
            if child is target:
                return node if predicate(node) else None
            result = walk(child)
            if result:
                return result
        return None
    return walk(root)


def make_session() -> requests.Session:
    session = requests.Session()
    session.headers.update({
        "User-Agent": USER_AGENT,
        "Accept": "text/html,application/xhtml+xml",
        "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.7",
    })
    return session


def check_robots(session: requests.Session) -> None:
    response = session.get(ROBOTS_URL, timeout=REQUEST_TIMEOUT_SECONDS)
    if response.status_code == 404:
        return
    if response.status_code != 200:
        raise ScrapeError(
            f"Không thể xác minh robots.txt (HTTP {response.status_code}); dừng để không thu thập khi chưa rõ quy tắc."
        )
    parser = RobotFileParser()
    parser.set_url(ROBOTS_URL)
    parser.parse(response.text.splitlines())
    targets = [CATEGORY_URL, urljoin(CATEGORY_URL, "page/2/")]
    blocked = [url for url in targets if not parser.can_fetch(USER_AGENT, url)]
    if blocked:
        raise ScrapeError("robots.txt không cho phép truy cập danh mục lốp: " + ", ".join(blocked))


def fetch_page(session: requests.Session, url: str) -> str:
    last_error = None
    for attempt in range(MAX_RETRIES + 1):
        try:
            response = session.get(url, timeout=REQUEST_TIMEOUT_SECONDS)
            if response.status_code in {403, 429}:
                raise ScrapeError(
                    f"Máy chủ trả HTTP {response.status_code} tại {url}; dừng, không thử vượt giới hạn truy cập."
                )
            if response.status_code >= 500:
                last_error = f"HTTP {response.status_code}"
                if attempt < MAX_RETRIES:
                    time.sleep(3 * (attempt + 1))
                    continue
                break
            response.raise_for_status()
            if "text/html" not in response.headers.get("Content-Type", ""):
                raise ScrapeError(f"Nội dung trả về không phải HTML tại {url}.")
            return response.text
        except ScrapeError:
            raise
        except requests.RequestException as exc:
            last_error = str(exc)
            if attempt < MAX_RETRIES:
                time.sleep(3 * (attempt + 1))
    raise ScrapeError(f"Không tải được {url}: {last_error}")


def collect_catalog() -> dict[str, object]:
    session = make_session()
    check_robots(session)

    first_markup = fetch_page(session, CATEGORY_URL)
    first_products, expected_count = parse_archive(first_markup, CATEGORY_URL)
    if expected_count is None:
        raise ScrapeError("Không đọc được tổng số sản phẩm trên trang đầu; không tạo danh mục thiếu dữ liệu.")
    if not first_products:
        raise ScrapeError("Không nhận diện được thẻ sản phẩm trên trang đầu; cần cập nhật bộ phân tích HTML.")

    per_page = len(first_products)
    total_pages = math.ceil(expected_count / per_page)
    products = list(first_products)
    page_audit = [{
        "page": 1, "url": CATEGORY_URL, "count": len(first_products), "expected_total": expected_count
    }]

    for page_number in range(2, total_pages + 1):
        time.sleep(REQUEST_DELAY_SECONDS)
        page_url = urljoin(CATEGORY_URL, f"page/{page_number}/")
        markup = fetch_page(session, page_url)
        page_products, page_expected = parse_archive(markup, page_url)
        if page_expected != expected_count:
            raise ScrapeError(
                f"Tổng số sản phẩm thay đổi hoặc không đọc được tại trang {page_number}: "
                f"nhận {page_expected}, ban đầu {expected_count}. Dừng để tránh snapshot không đồng nhất."
            )
        if not page_products:
            raise ScrapeError(f"Trang {page_number} không có sản phẩm được nhận diện; không xuất bản snapshot thiếu.")
        products.extend(page_products)
        page_audit.append({
            "page": page_number, "url": page_url, "count": len(page_products), "expected_total": expected_count
        })

    unique = {str(product["product_url"]): product for product in products}
    if len(unique) != expected_count:
        raise ScrapeError(
            f"Thu thập không đầy đủ: trang báo {expected_count} sản phẩm, "
            f"nhưng chỉ nhận diện {len(unique)} URL duy nhất. Không ghi đè dữ liệu đang dùng."
        )

    products = sorted(unique.values(), key=lambda item: (
        str(item.get("brand") or ""),
        str(item.get("section_width_mm") or ""),
        str(item.get("product_name") or ""),
    ))
    scraped_at = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    return {
        "schema_version": 1,
        "source": "OTOTA",
        "source_url": CATEGORY_URL,
        "scraped_at": scraped_at,
        "currency": "VND",
        "record_count": len(products),
        "expected_count": expected_count,
        "per_page_detected": per_page,
        "pages_fetched": len(page_audit),
        "complete": True,
        "price_notice": "Giá được ghi nhận từ danh sách công khai tại thời điểm thu thập; cần kiểm tra lại trên trang OTOTA trước khi giao dịch.",
        "image_notice": "Ảnh chỉ lưu dưới dạng liên kết nguồn OTOTA; không tải về hoặc tái phân phối tệp ảnh.",
        "page_audit": page_audit,
        "products": products,
    }


def write_outputs(catalog: dict[str, object]) -> None:
    OUTPUT_JSON.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_CSV.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_JSON.write_text(
        json.dumps(catalog, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )

    fields = [
        "product_name", "brand", "size_label", "size_type", "section_width_mm", "section_width_in",
        "overall_diameter_in", "aspect_ratio", "construction", "rim_diameter_in",
        "service_suffix", "service_prefix", "load_index", "speed_symbol",
        "regular_price_vnd", "sale_price_vnd", "display_price_vnd", "price_text",
        "sku", "stock_status", "product_url", "image_url", "source_page",
    ]
    with OUTPUT_CSV.open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.DictWriter(file, fieldnames=fields, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(catalog["products"])


def main() -> int:
    try:
        catalog = collect_catalog()
        write_outputs(catalog)
        print(
            f"OTOTA catalog snapshot complete: {catalog['record_count']} products "
            f"across {catalog['pages_fetched']} pages, scraped at {catalog['scraped_at']}."
        )
        return 0
    except ScrapeError as exc:
        print(f"SCRAPE STOPPED: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
