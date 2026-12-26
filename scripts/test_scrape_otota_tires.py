import unittest

from scripts.scrape_otota_tires import parse_archive, parse_size_and_indices, parse_vnd_amount


FIXTURE = """
<p class="woocommerce-result-count">Showing 1–2 of 2 results</p>
<ul class="products columns-3">
  <li class="product type-product instock" data-product_sku="BR-15565R13">
    <a class="woocommerce-LoopProduct-link" href="/san-pham/lop-bridgestone-155-65-r13-73t-techno-tec/">
      <img src="https://otota.com/wp-content/uploads/example.webp" alt="Lốp Bridgestone">
      <h2 class="woocommerce-loop-product__title">Lốp Bridgestone 155/65 R13 073T TL Techno TEC</h2>
    </a>
    <span class="price"><span class="woocommerce-Price-amount">1.020.000 ₫</span></span>
  </li>
  <li class="product type-product onbackorder">
    <a class="woocommerce-LoopProduct-link" href="/san-pham/lop-michelin-205-55-r16-91h-primacy-5/">
      <img data-src="https://otota.com/wp-content/uploads/example2.webp" alt="Lốp Michelin">
      <h2 class="woocommerce-loop-product__title">Lốp Michelin 205/55 R16 91H Primacy 5</h2>
    </a>
    <span class="price"><del><span class="woocommerce-Price-amount">2.900.000 ₫</span></del><ins><span class="woocommerce-Price-amount">2.650.000 ₫</span></ins></span>
  </li>
</ul>
"""


class ScraperParserTests(unittest.TestCase):
    def test_archive_cards_and_count(self):
        products, expected = parse_archive(FIXTURE, "https://otota.com/danh-muc-san-pham/san-pham/lop-o-to/")
        self.assertEqual(expected, 2)
        self.assertEqual(len(products), 2)
        self.assertEqual(products[0]["product_name"], "Lốp Bridgestone 155/65 R13 073T TL Techno TEC")
        self.assertEqual(products[0]["display_price_vnd"], 1_020_000)
        self.assertEqual(products[0]["brand"], "Bridgestone")
        self.assertEqual(products[0]["size_label"], "155/65 R13")
        self.assertEqual(products[0]["load_index"], "073")
        self.assertEqual(products[0]["speed_symbol"], "T")

    def test_sale_price_is_separated_from_regular_price(self):
        products, _ = parse_archive(FIXTURE, "https://otota.com/danh-muc-san-pham/san-pham/lop-o-to/")
        second = products[1]
        self.assertEqual(second["regular_price_vnd"], 2_900_000)
        self.assertEqual(second["sale_price_vnd"], 2_650_000)
        self.assertEqual(second["display_price_vnd"], 2_650_000)

    def test_cargo_tire_size_without_aspect_ratio(self):
        result = parse_size_and_indices("Lốp Bridgestone 155 R12C 088R IN Duravis R623")
        self.assertEqual(result["size_label"], "155 R12C")
        self.assertEqual(result["load_index"], "088")
        self.assertEqual(result["speed_symbol"], "R")

    def test_vnd_amount_parser(self):
        self.assertEqual(parse_vnd_amount("Giá 1.698.000 ₫"), 1_698_000)
        self.assertEqual(parse_vnd_amount("1.700.000 ₫ 1.698.000 ₫"), 1_698_000)


if __name__ == "__main__":
    unittest.main()
