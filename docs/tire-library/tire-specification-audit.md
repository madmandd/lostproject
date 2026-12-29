# LOSTPROJECT — Tire specification audit

**Audit date:** 29 December 2026  
**Working branch:** `feat/tire-specs-manufacturing-knowledge`  
**Scope:** R2 product specification presentation and standardized LI/SI interpretation. This audit does not certify the fitment of any tyre to a vehicle.

## Findings and corrections in this batch

1. **LI/SI presence was not the same as LI/SI validity.** The detail page previously marked a product complete whenever both fields were non-empty. It now validates each Load Index against the reference table and each Speed Symbol against the supported standard categories/special forms. Missing and unrecognized values have separate machine-readable statuses and separate warnings. No value is inferred from size, model name or a related SKU.
2. **Special speed markings need to remain qualified.** W and Y are 270 and 300 km/h categories; parenthesized (W)/(Y) express ratings above those thresholds. Z/ZR by themselves indicate a high-speed construction/category convention but do not provide the same fully specified service description as an accompanying SI. The UI preserves that distinction and does not output a single exact speed for Z/ZR alone.
3. **Load Index is a per-tyre reference, not a vehicle or axle rating.** Where two indices are present, the first is the single-fitment value and the second is the dual-fitment value. This must not be summed or represented as axle capacity. Load capacity also depends on the applicable inflation and service conditions; speed-dependent reductions may apply.
4. **XL, Run-flat and Tubeless flags are source observations, not automatically physical verification.** R2 booleans were previously rendered in a way that could be read as a confirmed absence/presence. The detail UI and Product structured data now label these as flags recorded in the R2 source. A Tubeless statement supported by an exact-SKU profile remains separately identified as SKU-verified. Conflicting source data is shown as a conflict rather than silently overwritten.
5. **Ply Rating is not a physical ply count.** The detail page now explains that PR is a conventional strength/load designation and should be read with Load Range and the applicable load–inflation table, especially for commercial tyres.

## Data handling rules

- Keep raw R2 records unchanged. Corrections must be versioned, scoped to the product/SKU and supported by exact sidewall or manufacturer documentation.
- A blank or unrecognized LI/SI value remains unverified. Do not infer a rating from width, aspect ratio, rim diameter, model family or a sibling product.
- Do not treat an unrecorded XL/Run-flat/Tubeless flag as proof that the physical tyre lacks that feature.
- Do not interpret a Ply Rating as the number of carcass plies, nor substitute a generic PR-to-ply-count rule for manufacturer data.
- The nominal sidewall-height and outside-diameter calculations remain geometric references, not measured dimensions, loaded rolling radius or fitment approval.
- This specification layer is a reference aid. Vehicle placard, owner documentation, manufacturer fitment data and the exact tyre marking remain controlling.

## Dataset limitations retained

The R2 v2 snapshot contains 924 product records. The existing source audit identifies 54 records with missing LI or SI, 80 records flagged for review, 10 records without SKU, 16 SKU-collision records and 8 ambiguous-brand records. These groups overlap; their counts must not be summed. A record can also have a model technology profile while its raw LI/SI or variant flags still require separate verification.

## Claim-scoped references

- [UNECE Regulation No. 30](https://unece.org/transport/vehicle-regulations/un-regulation-no-30) — tyre load-capacity index, speed category and load-capacity variation at higher speed.
- [European Commission — How to read tyre parameters](https://energy-efficient-products.ec.europa.eu/product-list/tyres/how-read-tyre-parameters_en) — nominal size, radial/bias construction, rim diameter, Load Index and Speed Symbol.
- [Michelin — Tire Load Rating and Speed Rating](https://www.michelinman.com/auto/auto-tips-and-advice/tires-101/tire-load-rating-speed-rating) — per-tyre load-index meaning, speed rating and XL overview.
- [Bridgestone — Tire Terminology](https://tires.bridgestone.com/en-us/learn/automotive/tire-terminology) — Load Range and the historical relationship to Ply Rating; load and speed relationship.
- [USTMA — Care and Service of Commercial Truck and Bus Tires](https://www.ustires.org/sites/default/files/2024-08/Care%20and%20Service%20of%20Commercial%20Truck%20and%20Bus%20Tires%202017%20.pdf) — service-description examples and the warning that Ply Rating does not necessarily equal the actual number of plies.
- [NHTSA — Tire Safety](https://www.nhtsa.gov/vehicle-safety/tires) — use the vehicle placard/owner's manual for inflation guidance rather than treating the tyre sidewall maximum as the vehicle's normal operating pressure.

## Exit criteria for this batch

- All 924 product detail pages expose LI/SI status as valid, missing or unrecognized.
- CI reports missing and unrecognized code counts separately.
- Source flags are not represented as manufacturer-confirmed facts.
- PR is explicitly defined as distinct from physical ply count.
- No raw R2 values are overwritten.


## Follow-up batch — Facebook sharing and Bridgestone Alenza AL01 SKU evidence

**Target product:** Bridgestone 255/50R20 109V JP Alenza AL01, R2 SKU `BST000188`, route `/lop-xe/bridgestone-255-50-r20-109v-jp-alenza-al01-bst000188-9f381040/`.

### Restored product sharing

- Product detail templates now expose a Facebook sharer URL built from the page's canonical URL, plus a copy-canonical-link action.
- The same share actions are present on all 924 generated tire detail routes.
- Existing Open Graph and Twitter Card metadata remains the preview source; the share anchor does not substitute for metadata.
- The share action opens Facebook's sharer endpoint in a separate tab. It does not auto-post or access the visitor's Facebook account.

### Exact-SKU facts verified from Bridgestone sources

| Field | Manufacturer-published value |
|---|---|
| Product / pattern | ALENZA 001 / AL01 |
| Size / service description | 255/50R20 109V XL |
| Manufacturer Japan product code | PSR14928 |
| Bridgestone Vietnam catalogue code | 255/50R20-AL01-JP-T |
| Tubeless | Yes |
| Rim Guard | Yes |
| Tread | Asymmetric, non-directional; follow INSIDE / OUTSIDE |
| Overall diameter | 764 mm |
| Section width | 260 mm |
| Standard measuring rim | 8 inch |
| Japan-market labels | Rolling resistance A; wet grip a; low external noise / low-fuel-consumption product labels |

The service description LI 109 corresponds to 1,030 kg per tyre in the standard LI table and SI V is 240 km/h. These are rating references, not vehicle payload, axle capacity or a recommended driving speed. XL requires the applicable load–inflation table and OEM pressure/fitment instructions.

### Model engineering, bounded to the evidence

The exact-SKU panel records six manufacturer-described design areas: Multi-Round Block (MRB), chamfered tread-block edges, M-shaped 3D grooves, Nano Pro-Tech compound, four circumferential grooves, and asymmetric/non-directional tread architecture. It deliberately does not invent compound percentages, silica content, carcass/belt ply counts, measured braking distances, wet-grip test scores, or a manufacturing country.

The Japanese-market labels are not converted into EU tyre-label grades. The `JP` suffix is retained as the source catalogue code; it is not a guarantee that an individual tyre was manufactured in Japan. Bridgestone Japan's product page notes that production country/region cannot be specified for an individual item.

### Source records

- [Bridgestone Japan — exact ALENZA 001 255/50R20 109V XL specification, product code PSR14928](https://tire-onlinestore.bridgestone.co.jp/product/PSR14928.html)
- [Bridgestone Australia — Alenza 001 255/50R20 109V, XL, TL, OD and product features](https://www.bridgestone.com.au/tyres/au/bridgestone/alenza/001/11004054)
- [Bridgestone Vietnam — ALENZA 001 MRB, chamfered edges and M-shaped 3D grooves](https://www.bridgestone.com.vn/vi/tire/alenza-001)
- [Bridgestone Vietnam — Q1 2026 applied-product catalogue, AL01 255/50R20 JP](https://www.bridgestone.com.vn/content/dam/bridgestone/consumer/bst/PDF/danh-sach-san-pham-khoi-loc-khai-xuan-q1-2026.pdf)

The exact-SKU facts are stored in `tire-technical-reference.json` under the Alenza profile's `verifiedSkus.BST000188`. The raw R2 product record is not overwritten.
