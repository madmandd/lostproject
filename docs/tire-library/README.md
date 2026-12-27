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

## Price lookup: what is and is not known

- The 924 imported records have **0 verified selling prices** and no supplied stock quantities. Their product-level `price` remains `null`; stock remains `not_provided`.
- The separate OTOTA snapshot currently in LOSTPROJECT contains 767 listings, 760 with a published price, covering Bridgestone, Kumho and Michelin. That feed has no SKU field and has not been automatically joined to these 924 imported records.
- The new page provides a prefilled OTOTA search by brand and full tyre size for those three brands. The user must compare exact model, load index and speed symbol, then open the OTOTA product page to verify the price. This is a candidate lookup, not an automatic match.
- The present OTOTA snapshot contains no price listings for BFGoodrich, Goodyear, Marshal or Yokohama. Do not imply price coverage for those brands.

## Data quality and limitations

- 80 product records are flagged for manual review.
- 10 products have no SKU; 16 product records participate in SKU collisions.
- 54 products are missing load-index/speed-symbol parsing.
- Product attributes parsed from folder names must be checked against tyre sidewall markings and vehicle-manufacturer guidance before fitment decisions.
- The first image in each product folder is a deterministic display candidate, not a visually approved cover.
- Do not present this reference dataset as an offer for sale, live inventory, fitment guarantee or ranking of tyre brands.

## Separation from OTOTA

The existing OTOTA dataset and catalogue on `/tires/` remain unchanged. This library is an independent reference dataset at `/tires/catalog/`. OTOTA prices are not merged into import records unless an exact product match is verified.
