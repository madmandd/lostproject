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

    def test_flotation_tire_size_uses_inch_dimensions(self):
        result = parse_size_and_indices("Lốp Kumho 30×9.5 R15 104S 06PR VN AT52")
        self.assertEqual(result["size_label"], "30×9.5 R15")
        self.assertEqual(result["size_type"], "flotation")
        self.assertEqual(result["overall_diameter_in"], "30")
        self.assertEqual(result["section_width_in"], "9.5")
        self.assertEqual(result["rim_diameter_in"], "15")
        self.assertIsNone(result["section_width_mm"])
        self.assertEqual(result["load_index"], "104")
        self.assertEqual(result["speed_symbol"], "S")

    def test_commercial_inch_width_without_aspect_ratio(self):
        result = parse_size_and_indices("Lốp Kumho 5.00 R12LT 88/86P VN KC55")
        self.assertEqual(result["size_label"], "5.00 R12LT")
        self.assertEqual(result["size_type"], "commercial-inch")
        self.assertEqual(result["section_width_in"], "5.00")
        self.assertEqual(result["rim_diameter_in"], "12")
        self.assertEqual(result["service_suffix"], "LT")
        self.assertEqual(result["load_index"], "88/86")
        self.assertEqual(result["speed_symbol"], "P")

    def test_lt_and_p_metric_prefixes_and_brand_extraction(self):
        markup = """
        <p class="woocommerce-result-count">Showing 1–2 of 2 results</p>
        <ul class="products">
          <li class="product type-product instock">
            <a href="/san-pham/lop-kumho-lt205-r16-112-110r-vn-at51/">
              <h2 class="woocommerce-loop-product__title">Lốp Kumho LT205 R16 112/110R VN AT51</h2>
            </a>
            <span class="price">2.000.000 ₫</span>
          </li>
          <li class="product type-product instock">
            <a href="/san-pham/lop-bridgestone-p235-75r15-108s-dueler-d689/">
              <h2 class="woocommerce-loop-product__title">Lốp Bridgestone P235/75R15 108S IN Dueler D689</h2>
            </a>
            <span class="price">2.100.000 ₫</span>
          </li>
        </ul>
        """
        products, expected = parse_archive(
            markup, "https://otota.com/danh-muc-san-pham/san-pham/lop-o-to/"
        )
        self.assertEqual(expected, 2)
        self.assertEqual(products[0]["brand"], "Kumho")
        self.assertEqual(products[0]["size_label"], "LT205 R16")
        self.assertEqual(products[0]["service_prefix"], "LT")
        self.assertEqual(products[1]["brand"], "Bridgestone")
        self.assertEqual(products[1]["size_label"], "P235/75 R15")
        self.assertEqual(products[1]["service_prefix"], "P")

    def test_vnd_amount_parser(self):
        self.assertEqual(parse_vnd_amount("Giá 1.698.000 ₫"), 1_698_000)
        self.assertEqual(parse_vnd_amount("1.700.000 ₫ 1.698.000 ₫"), 1_698_000)


if __name__ == "__main__":
    unittest.main()
