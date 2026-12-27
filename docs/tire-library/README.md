# LOSTPROJECT Tire Reference Library

**Status:** reference-only catalogue, not commercial inventory  
**Dataset snapshot:** 27 December 2026  
**Image storage:** Cloudflare R2 bucket `lostproject-assets`, APAC, Standard

## Dataset

The library contains 924 product-reference records, seven brands and 6,235 WebP image objects. Brand coverage:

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

The optimized image collection is 999.04 MiB. The Git repository holds the Astro page and verification code; the binary image files remain in R2.

## R2 object layout

```text
lostproject-assets/
├── assets/
│   ├── data/
│   │   └── lostproject-tire-library.json.gz
│   └── images/tires/catalog/
│       ├── bfgoodrich/{product-id}/image-XX.webp
│       ├── bridgestone/{product-id}/image-XX.webp
│       ├── goodyear/{product-id}/image-XX.webp
│       ├── kumho/{product-id}/image-XX.webp
│       ├── marshal/{product-id}/image-XX.webp
│       ├── michelin/{product-id}/image-XX.webp
│       └── yokohama/{product-id}/image-XX.webp
```

The page expects the compressed JSON object at:

`assets/data/lostproject-tire-library.json.gz`

Its gzip payload uses a compact schema: `product_fields` describes the property order and each product is represented by a positional array. The browser expands records before filtering/searching. Each product's images use deterministic names `image-01.webp` through `image-NN.webp`, matching the verified R2 object keys.

## Uploading the compact data file

Download `lostproject-tire-library-compact.json.gz` from the project handoff artifact. From the repository root, run:

```bash
bash scripts/upload-tire-library-r2.sh "$HOME/Downloads/lostproject-tire-library-compact.json.gz"
```

The helper asks for the R2 Access Key ID and Secret Access Key, uploads only the 32 KB metadata object to `assets/data/lostproject-tire-library.json.gz`, then verifies its remote size and gzip integrity. Use an R2 API token with Object Read & Write scoped to `lostproject-assets`. The image objects are not uploaded again.

Do not put R2 API keys or secrets into this repository. The website only fetches public read-only objects; browser code must never contain S3 credentials.

The R2 bucket's CORS rule currently permits GET/HEAD from `https://madmandd.github.io`. The current `r2.dev` public URL is a development origin; replace the dataset's asset base with the bucket's custom domain before production hardening.

## Data quality and limitations

- 80 product records are flagged for manual review.
- 10 products have no SKU; 16 product records participate in SKU collisions.
- 54 products are missing load-index/speed-symbol parsing.
- Product attributes are parsed from the supplied product-folder names and have not all been checked against tyre sidewall markings or manufacturer fitment data.
- The first image in each product folder is only a deterministic display candidate, not a visually approved cover.
- No product-specific selling prices or stock quantities were supplied. Price is `null`; stock is `not_provided`.
- Do not present this reference dataset as an offer for sale, live inventory, fitment guarantee or ranking of tyre brands.

## Separation from OTOTA

The existing OTOTA dataset and catalogue on `/tires/` remain unchanged. This library is an independent image/reference dataset at `/tires/catalog/`; do not merge their commercial fields or infer that records from one source are present in the other.
