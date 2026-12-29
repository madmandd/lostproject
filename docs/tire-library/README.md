# LOSTPROJECT Tire Reference Library

**Status:** reference-only catalogue, not commercial inventory  
**Dataset snapshot:** 27 December 2026 · schema v2  
**Image storage:** Cloudflare R2 bucket `lostproject-assets`, APAC, Standard

## Dataset

The library contains 924 product-reference records, seven brands and 6,235 WebP image objects. Schema v2 retains 43 product-level fields and 12 fields for each image, including source-folder provenance, original filenames, original/optimized paths, image IDs and exact R2 target paths.

| Brand | Products | Images |
|---|---:|---:|
| BFGoodrich | 7 | 35 |
| Bridgestone | 127 | 889 |
| Goodyear | 2 | 10 |
| Kumho | 253 | 1,906 |
| Marshal | 40 | 232 |
| Michelin | 345 | 2,272 |
| Yokohama | 150 | 891 |
| **Total** | **924** | **6,235** |

The optimized image collection is 999.04 MiB. Binary images stay in R2; they are not committed to GitHub.

## R2 object layout

```text
lostproject-assets/
├── assets/
│   ├── data/
│   │   └── lostproject-tire-library-v2.json.gz
│   └── images/tires/catalog/
│       ├── bfgoodrich/{product-id}/image-XX.webp
│       ├── bridgestone/{product-id}/image-XX.webp
│       ├── goodyear/{product-id}/image-XX.webp
│       ├── kumho/{product-id}/image-XX.webp
│       ├── marshal/{product-id}/image-XX.webp
│       ├── michelin/{product-id}/image-XX.webp
│       └── yokohama/{product-id}/image-XX.webp
```

The page expects the provenance-complete metadata at:

`assets/data/lostproject-tire-library-v2.json.gz`

Each image record explicitly stores `target_public_path`. The page reads this value; it does not reconstruct object paths from product IDs. The browser also checks that every product's image count matches its nested image records and that target paths are unique and inside `asset_prefix`.

Source folder paths are relative to `OneDrive_1_12-27-2026_SORTED`. For each product the dataset retains `source_parent_brand_folder`, `source_folder_name` and `source_folder_path`. For each image it retains `source_filename`, `source_original_relative_path`, `source_optimized_relative_path`, `target_public_path`, byte sizes and display order. These values provide traceability; they are not links to files on the user's local Mac.

## Uploading the v2 metadata

Download `lostproject-tire-library-v2.json.gz` from the project handoff artifact. From the repository root, run:

```bash
bash scripts/upload-tire-library-r2.sh "$HOME/Downloads/lostproject-tire-library-v2.json.gz"
```

The helper asks for the R2 Access Key ID and Secret Access Key, uploads only the metadata object to `assets/data/lostproject-tire-library-v2.json.gz`, then verifies its remote size and gzip integrity. Use an R2 API token with Object Read & Write scoped to `lostproject-assets`. The 6,235 image objects are not uploaded again.

Do not put R2 API keys or secrets into this repository. The website only fetches public read-only objects; browser code must never contain S3 credentials.

The bucket CORS rule permits GET/HEAD from `https://madmandd.github.io`. The current `r2.dev` public URL is suitable for development; use a custom domain before production hardening.

## Supplier price enrichment

The R2 library remains the authoritative source for product identity, source-folder provenance and the multi-image gallery. The OTOTA snapshot is a separate supplier-data source used to enrich those R2 product records at build time; the source records are not overwritten and no supplier values are fabricated.

- The 924 imported R2 records still have **0 source-provided prices** in their raw dataset; their original `price` fields remain `null` and raw stock fields remain `not_provided`.
- The OTOTA snapshot contains 767 listings, 760 with a published price, covering Bridgestone, Kumho and Michelin. The snapshot has no SKU field.
- Price matching is performed by `lostproject-site/src/data/otota-price-lookup.ts` using exact normalized brand, model/name, tyre size (including construction and rim diameter), load index and speed symbol.
- A supplier record is attached only when the complete key resolves to **exactly one** OTOTA listing. Missing model/LI/SI data, no candidate, or multiple candidates result in no price assignment. Matching by size alone is explicitly prohibited.
- Product cards on `/tires/` and their R2-backed detail pages show the matched supplier price, source link, source stock label and snapshot date. Unmatched products remain visible with their image set but without a supplier price.
- The OTOTA snapshot currently contains no listings for BFGoodrich, Goodyear, Marshal or Yokohama. Those brands must remain unpriced unless a new supplier source is added.
- The visible standalone OTOTA price catalogue was removed from `/tires/`; its JSON snapshot remains in `lostproject-site/public/assets/data/otota-tires.json` as an input to the matching layer.

The displayed price and stock state are a dated supplier snapshot, not live inventory. Readers must confirm current price, availability and product variant with the supplier before purchase.

## Data quality and limitations

- 80 product records are flagged for manual review.
- 10 products have no SKU; 16 product records participate in SKU collisions.
- 54 products are missing load-index/speed-symbol parsing.
- Product attributes parsed from folder names must be checked against tyre sidewall markings and vehicle-manufacturer guidance before fitment decisions.
- The first image in each product folder is a deterministic display candidate, not a visually approved cover.
- Do not present this reference dataset as an offer for sale, live inventory, fitment guarantee or ranking of tyre brands.

## Dataset separation and route responsibilities

- `/tires/` is the primary product discovery page: R2 product identities and galleries are the visible product cards; a unique exact match may enrich each card/detail page with OTOTA supplier data.
- `/tires/catalog/` remains a technical/reference view of the R2 image library and its provenance.
- OTOTA is not rendered as a separate competing product grid on `/tires/`. Its snapshot is retained as a price/stock lookup input only.
- Supplier fields are kept distinct from R2 source fields. Do not write OTOTA prices into the imported R2 JSON unless a separately versioned enrichment artifact and provenance contract are introduced.


## Technical specification and model technology layer · 29 December 2026

Specification audit and field-interpretation rules: [tire-specification-audit.md](tire-specification-audit.md).

The current feature branch \`feat/tire-specs-manufacturing-knowledge\` adds a normalized technical reference and connects it to the 924 R2 product detail routes. This work is not production until its PR is merged and GitHub Pages deployment succeeds.

### 1. Standardized service-rating decoding

Source of truth: \`lostproject-site/src/data/tire-technical-reference.json\`.

- Load Index is decoded through the reference table to the nominal load capacity **per tyre**, including separate single/dual load values when the source service description contains two indices.
- Speed Symbol is decoded as a standardized category, not a recommended road speed. Special markings such as \`(W)\`, \`(Y)\`, \`Z\` and \`ZR\` remain explicitly qualified and must not be flattened to one exact value when the marking alone does not provide it.
- The table covers LI entries 0–126 and the standard speed categories represented in the source reference. Missing or unparsable values are not fabricated.
- A decoded LI is not permission to load a vehicle to that amount. Pressure, speed-related derating, axle rating, vehicle payload and OEM instructions still govern. With dual service descriptions, the first LI is single fitment and the second is dual fitment; this is not an axle-total value.
- SI is not a legal or recommended road speed. High-speed load restrictions and manufacturer load tables still apply.
- Nominal sidewall height and theoretical outside diameter are calculated only when width, aspect ratio and rim diameter are present. These calculations are geometric references, not measured dimensions, loaded rolling radius or fitment approval.

Reference sources for LI/SI include UNECE Regulation No. 30, the relevant manufacturer service-rating guides and the European Commission tyre-parameter guidance. These sources are linked from the product detail specification block.

### 2. Model-level technology evidence

The JSON reference now contains **95 source-backed model/family profiles**, including **41 deep engineering dossiers**. Exact matching against live R2 v2 data covers **882/924 product records (95.3%)**: 265 matched product records use deep dossiers, 120 matched records have test-evidence profiles, and 42 records remain unverified. The current per-brand counts and 42 unresolved SKU-level cases are recorded in [technology-coverage-audit.md](technology-coverage-audit.md). The records distinguish:
- design intent published by the manufacturer;
- engineering mechanisms described in manufacturer technical material;
- practical interpretation, tradeoffs and fitment considerations;
- independent or manufacturer-reported test records when available, with test size, vehicle/setup and limitations;
- exact identity gates, required tokens, exact tyre sizes and SKU facts where the evidence requires them.

The matcher requires the correct brand and a bounded model token. Optional required identity strings and exact tyre-size gates are applied before a profile is shown. A profile must not be transferred to a similar model, OE variant, run-flat variant, market-specific version or different tread code without source support. When there is no safe match, the page shows that model-specific technology is not verified.

Do not interpret profile count as 924 independently researched product reports. A model profile may apply to more than one R2 SKU only where the matching rules explicitly permit it. A blank technical record is not a negative technical finding; it means the evidence threshold has not been met.

### 3. Product page and structured data

On each \`/lop-xe/{product}/\` detail page, the technical layer displays the available product-derived fields and computed references:
- tyre size, width, aspect ratio, radial/bias construction and rim;
- LI and dual LI with reference kg/tyre;
- SI category with the corresponding km/h class or qualified special-symbol text;
- source-backed XL, Run-flat, Tubeless and Ply Rating flags;
- nominal sidewall/diameter geometry when the required fields exist;
- model technology dossier, mechanisms, test evidence and claim-scoped external sources where an exact profile matches.

The Product JSON-LD \`additionalProperty\` list reflects the supported fields and omits unavailable values. Do not add unsupported compound percentages, ply counts, belt architecture, origin, warranty or test scores to a product record.



### 3A. Exact-SKU evidence and share actions

Product pages now include a Facebook sharer link and a copy-canonical-link action. The Facebook URL is generated from the product's canonical URL; Open Graph/Twitter metadata remains responsible for the share preview. The feature is part of the shared product detail template and is verified across all 924 generated tire routes.

A SKU-specific manufacturer-evidence layer is available for `BST000188` — Bridgestone Alenza 001 / AL01, 255/50R20 109V XL. It records the exact Bridgestone Japan product code PSR14928, Bridgestone Vietnam catalogue code 255/50R20-AL01-JP-T, Tubeless, Rim Guard, asymmetric/non-directional tread, 764 mm overall diameter, 260 mm section width, 8-inch standard measuring rim, and Japan-market label fields. Six engineering mechanisms are attached only to this exact SKU rather than being widened to every Alenza size.

The source suffix `JP` is not treated as proof of the individual tyre's manufacturing country. Japanese-market efficiency/wet-grip labels are not converted to EU label grades. Bridgestone's exact product page is the primary source for dimensions and product code; the Australian product page and Vietnam catalogue provide cross-market identity checks. See [tire-specification-audit.md](tire-specification-audit.md) for the full claim scope and sources.

### 4. Manufacturing engineering Knowledge article and internal links

New article:
\`/bai-viet/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa/\`

The article covers design requirements, compounds and materials, Banbury mixing, extrusion, calendering, bead/inner liner, green tyre assembly, vulcanization, quality checks, radial versus bias construction and the limits of what a retail product marking reveals. It uses seven claim-scoped references, including Continental, USTMA, Michelin, Yokohama, EPA and Continental's specialist NDT analysis.

The article is mapped under the new tire Knowledge topic group \`manufacturing\`. It has its own cover and a separate three-photo body collage; all four original image sources are registered in \`architecture/LOSTPROJECT-IMAGE-SOURCES.json\` and \`architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json\`. The industrial photographs are illustrative context only and are not described as a verified tire production line or a specific manufacturer's factory.

The product detail page links to the manufacturing article and the existing size-decoding article. The new manufacturing article links to the tire catalogue, a sample product record, the size guide, Standard Load versus XL, and the acoustic-foam technology article. The existing articles on acoustic foam, load/XL and tyre-size decoding link back to the manufacturing guide. These are descriptive editorial links, not keyword-stuffed repeated anchors.

### 5. Validation and release controls

The branch must pass:
- the published-article validator (source count, taxonomy, unique cover/collage/social assets);
- the tire product build (all 924 static product routes);
- LI/SI table assertions and decoded sample-product output;
- manufacturing article route and both directions of internal links;
- sitemap, canonical, search-index and zero-broken-internal-link checks.

No production deployment is claimed until the PR and the following GitHub Pages workflow have completed successfully. The branch is still a proposal; main and the live site remain unchanged until merge/deployment.


## Final evidence snapshot — 29 December 2026

The latest exact matcher snapshot is 882/924 (95.3%) against the live R2 v2 library. The remaining 42 records are itemized by SKU/model in [technology-coverage-audit.md](technology-coverage-audit.md). Do not widen model tokens or remove exact-size/variant gates solely to improve the percentage.

The source R2 metadata still has 54 records missing LI or SI, 80 products marked for review, 10 missing SKUs, 16 SKU-collision products and 8 ambiguous brand records. These categories overlap. Missing LI/SI values stay visibly unverified on detail pages and are not estimated from tyre size.

The unmatched cases include:
- Firestone records stored in mixed Bridgestone/Firestone folders;
- distinct Turanza T05/T05B/T01A/T005A pattern identifiers;
- standard Dueler D400 versus D400 Run-Flat;
- Michelin Primacy 3/Primacy 3 ST and Primacy 4 MO/acoustic variant collisions;
- Alliance AL30 under Yokohama parent folders;
- Yokohama OE records where the source catalogue says XL but R2 records XL=false;
- pattern suffix and product-family conflicts such as G94B/G94AV/G94BV and AVID S35A/ADVAN S35A.

No product data is rewritten in the raw R2 source object. Any future corrections must be versioned, SKU/size-scoped and backed by exact product/manufacturer evidence. A source-confirmed family-level feature is not a bill of materials or an independent test result for each product.
