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

## Model-level technology research

The model research catalog is maintained in lostproject-site/src/data/tire-technical-reference.json. It is separate from the R2 product identity/gallery dataset: research claims are added only when a manufacturer, OEM or standard source supports them.

The first fifteen research batches add thirty-six deep technical dossiers; batch sixteen adds one evidence-limited basic profile; batch seventeen adds one deep Techno TEC dossier; batch eighteen adds one identity-only EP15 profile:
- Bridgestone Techno TEC (deep dossier; exact 155/65R13 and 165/65R13 scope), Ecopia EP15 (identity-only; five listed sizes; never inherits EP150 claims), Potenza RE050A (exact 175/55R15 77V TL scope), B-Series B390 (basic source-backed profile only; exact 205/65R15 scope), Turanza T005A/T05A, Turanza 6/T06, Duravis R623, Duravis R630, Duravis R624, Ecopia EP150, Turanza ER37 and Dueler H/T 684A (684A code identity, H/T 684 family technical scope);
- Yokohama BluEarth-Van RY55, ADVAN Neova AD09, ADVAN V61 (V61A/V61F series codes), GEOLANDAR X-CV G057 (G057B/G057M model codes) and Delivery Star RY818;
- Kumho PorTran KC53, standard Solus TA51, Solus TA51a, Road Venture MT71, PorTran KC55, Ecsta HS51, Solus HS63, Solus TA31, Road Venture RT, Ecsta PA31, Ecsta PA51, Majesty 9 Solus TA91 EV and standard Majesty 9 Solus TA91 (separate non-EV profile);
- Marshal Road Venture AT51, Road Venture APT KL51 and MU12;
- Michelin Primacy 3 ZP (run-flat variant scope), legacy Primacy SUV, Primacy SUV+, e.Primacy ST and Primacy 5 (base pattern; evidence separated by test size and vehicle);
- BFGoodrich All-Terrain T/A KO2.

Test evidence is separate from manufacturer feature descriptions. Each test record must identify organization, year, exact size, vehicle/setup where available, findings, source and limitations. Manufacturer internal tests and manufacturer-commissioned third-party results are not labelled as independent LOSTPROJECT tests. Per-SKU size interpretation calculates nominal sidewall height and theoretical outside diameter only; it is not a loaded rolling radius or a fitment guarantee.

A deep dossier may contain:
- segment and designIntent: product category and manufacturer's design purpose;
- engineeringBreakdown[]: component/system, named technology, physical/engineering mechanism and practical interpretation;
- useProfile[], tradeoffsAndLimits[], fitmentChecks[];
- variantScope: explicit boundaries that prevent claims transferring to a similarly named model or OE variant;
- source-level supports: the claim each source is used to substantiate.

The detail page renders these as a technical dossier rather than a single marketing summary. All manufacturer feature claims remain clearly identified as manufacturer evidence, not independent comparative test results. EU label values, 3PMSF, acoustic foam, OE marks, run-flat limitations and load/speed data are scoped to exact sizes/variants when the source requires it.

**Coverage is not 924 fully researched models.** EP15 is intentionally not aliased to EP150: Bridgestone Vietnam's official retail lists distinguish pattern code EP15 from EP150/EP30/EP4A, while Bridgestone Japan's separate press releases explicitly identify EP150 and its NanoPro-Tech/rolling-resistance claims. The EP15 profile is identity-only for five manufacturer-listed sizes; it does not inherit EP150 technologies or test claims. R2 product folders with SKU collisions remain flagged for review. ER37 is kept distinct from ER370/ER30/ER33. Dueler H/T 684A is mapped only where Bridgestone Vietnam identifies that code; its technical mechanisms are explicitly scoped to the manufacturer's H/T 684 family page, with no claim that every market or variant has identical construction. Potenza 050A is mapped to standard Potenza RE050A only for the exact R2 SKU 175/55R15 77V TL; it is not mapped to RE050A RFT. B-Series B390 is an evidence-limited basic profile for R2 205/65R15 94S; Bridgestone confirms a solid centre rib, steering response, noise reduction and durability, but not enough construction detail for a deep breakdown. Techno TEC is a deep model dossier restricted to R2 sizes 155/65R13 73T and 165/65R13 77H. Its block-size combination, optimised sipe angle/lug pattern, chamfered edge and reinforced casing are supported by Bridgestone Vietnam; the manufacturer's 3 m wet-braking and up-to-62,000 km statements are not transferred to these exact SKUs because the cited news does not publish adequate size/vehicle/protocol details. Legacy Primacy SUV and Primacy SUV+ use separate exact tokens and technology profiles. e.Primacy ST has its own six-mechanism low-rolling-resistance dossier; its ST suffix is not defined by the manufacturer sources reviewed, and test evidence is scoped separately to Applus IDIADA (commissioned) and ADAC (independent, 205/55 R16 V). Primacy 5 has a five-mechanism dossier with ADAC 2026 (225/50 R17), UTAC/Aftonbladet 2025 (225/45 R17) and Michelin-commissioned DEKRA/TÜV tests kept separate. Standard Majesty 9 Solus TA91 has a separate non-EV dossier and two scoped Tire Rack comparisons; it does not inherit TA91 EV's K-Silent or EV-specific claims. Standard Kumho Solus TA51 is separately documented from TA51a; AutoView test evidence is kept to its stated setup and is not transferred to the R2 225/50R18 or 225/65R17 products. The current branch contains **87 source-backed model profiles**, of which **37 are deep technical dossiers**. Exact execution of the product page's matcher against current R2 v2 metadata finds **873/924 product records (94.5%)** with a profile: 261 match deep dossiers and 612 match basic model profiles. The remaining 51 are unmatched: Bridgestone 15, Yokohama 24, Michelin 10 and Kumho 2. Brand-level coverage is 7/7 BFGoodrich, 112/127 Bridgestone, 2/2 Goodyear, 251/253 Kumho, 335/345 Michelin, 40/40 Marshal and 126/150 Yokohama. A profile match is not equivalent to a fully researched dossier, and a product with no matching source-backed profile must remain explicitly unresearched rather than inheriting claims from its brand or broad product family. This coverage result is from the branch's exact matcher and current R2 metadata; CI for this latest head is still required.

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
