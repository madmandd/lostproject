> **Bridgestone Ecopia EP15 identity profile and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added an identity-only basic profile for Bridgestone Ecopia EP15, distinct from EP150. Bridgestone Vietnam's current 2026 retail price list and 2024 promotion catalogue identify five EP15 sizes: 185/60R15 84H, 195/60R16 89H, 205/55R16 91V, 205/55R17 91V and 205/65R16 95H (with Vietnam/Indonesia origin variants). Bridgestone Japan's separate EP150 press releases explicitly identify EP150 and NanoPro-Tech/low-rolling-resistance features, which are not transferred to EP15. No EP15-specific technical mechanism or test evidence was found in the reviewed official sources, so this profile intentionally contains no deep engineering section or test scores. The exact matcher now matches **7/7 EP15 R2 product records** across those five sizes. Existing multiple-SKU/collision review flags for 205/55R16 and 205/65R16 remain intact; the profile does not resolve source-folder identity conflicts. Technical library now contains **87 profiles / 37 deep dossiers**. Exact R2 matcher coverage is **873/924 (94.5%)**: 261 deep matches, 612 basic matches, 51 unmatched. Bridgestone is now **112/127 matched** (15 unmatched); Yokohama 126/150, Michelin 335/345, Kumho 251/253, BFGoodrich 7/7, Goodyear 2/2 and Marshal 40/40. Research commit `1d503b1596821090d445d1384c98c0a6fea0587b`; validator `6041c732c56a10e0da352a3228849c1e04593356`; metadata `cc0bc61250a33e8d5c15c1db5e0572f31496b53a`. CI for the latest head remains pending; PR #36 open, no production merge or deployment.\n\n> **Bridgestone Techno TEC research and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added a deep technical dossier for the exact two Bridgestone Vietnam R2 SKUs: `BST000002` 155/65R13 73T TL and `BST000003` 165/65R13 77H TL, both listed by Bridgestone Vietnam as Techno / pattern TEC, Thailand origin. Manufacturer sources support four mechanisms: block-size combination to reduce vibration/irregular wear; optimized sipe angle and lug pattern to limit deformation and channel water; chamfered block edges to improve contact uniformity; and reinforced casing for Vietnamese road conditions. Bridgestone's own news states internal Japan tests found a wet braking distance 3 m shorter and tyre life up to 62,000 km, but the article does not provide sufficient exact test size, vehicle and protocol to attribute either number to these R2 SKUs; those figures were deliberately excluded from SKU-specific test evidence and performance claims. Exact matcher confirms **2/2 Techno TEC SKUs**. Technical library now contains **86 profiles / 37 deep dossiers**. R2 coverage is **866/924 (93.7%)**: 261 deep-profile matches, 605 basic-profile matches, 58 unmatched. Bridgestone coverage is **105/127** (22 unmatched); Yokohama 126/150 (24), Michelin 335/345 (10), Kumho 251/253 (2), BFGoodrich 7/7, Goodyear 2/2, Marshal 40/40. Research commit `fb36a2a8e30876010d025f7c606a0d73484a27cb`; validator commit `99107346d970fca74b1f297fd95c7511127ff789`; metadata commit `b4115dae736b2729305eb2c4554248131fa62c27`. CI for latest head is pending; PR #36 remains open and no production merge/deployment has occurred.\n\n> **Bridgestone B-Series B390 profile and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added an evidence-limited source-backed profile for R2 product `BST000036` (205/65R15 94S, Indonesia). Bridgestone Vietnam and Australia describe the B390 solid centre rib for directional stability/steering response, quiet tread and ride comfort; Bridgestone Australia also identifies dynamic tread design for durability and long wear. Bridgestone's official price list and India B/S-Series pattern catalogue confirm B390 identity and size family. The available public detail does not disclose material/ply/belt architecture or a specific test dataset, so B390 is deliberately counted as a basic profile, not a deep technical dossier. The technical library now contains **85 profiles / 36 deep dossiers**. Exact execution of the page matcher against R2 v2 is **864/924 (93.5%)**: 259 deep-profile matches and 605 basic-profile matches, 60 unmatched. Brand coverage: Bridgestone **103/127** (24 unmatched), Yokohama 126/150 (24 unmatched), Michelin 335/345 (10 unmatched), Kumho 251/253 (2 unmatched), BFGoodrich 7/7, Goodyear 2/2 and Marshal 40/40. The previous 61-unmatched baseline has improved by one product; this is a profile match, not a claim that all 864 products now have deep research. Commits: B390 profile `f40811de22b00a7f5c297b3cb897b5a94aec506b`, validator `ca7322f949949a337abdb8b505e0fd54ae21ce2c`, metadata `45a8f1c3216f9726e5f7da7ecaf4b21b861074b8`. CI for latest head is pending; PR #36 remains open, no production merge/deployment.\n\n> **Bridgestone Potenza RE050A research and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added a scoped dossier for standard Potenza RE050A matching only R2 product `BST000020` (175/55R15 77V TL). Bridgestone Thailand's official RE050A page lists the exact 175/55R15 77V service description; the same page and official US, Singapore and Brazil RE050A pages describe stabilized centre blocks with tie-bar rib, slanted mid-grooves, wide circumferential grooves, solid centre rib and alternating block dimensions. The R2 SKU is standard tubeless, not run-flat; RE050A RFT is explicitly excluded. LI 77 corresponds to 412 kg per tyre under standardized conditions and V is the 240 km/h speed category; neither overrides vehicle load/pressure instructions or legal speed limits. No independent 175/55R15 comparison test was identified and no performance score has been fabricated. The profile's exact size gate means it will not capture other 050A sizes or RFT variants. Technical library now contains **84 model profiles / 36 deep dossiers**. Exact matcher against R2 v2 yields **863/924 (93.4%)**: 259 deep-profile matches, 604 basic-profile matches, 61 unmatched. Bridgestone improves to **102/127 matched**, with 25 still unmatched; remaining unmatched are Yokohama 24, Michelin 10 and Kumho 2. Research commit `bcc0b822573b1f495bfa38e2a8aabb0e6a362092`; validation commit `9fe25f4f4fd70552a007011bcf8fdff5c1b8419f`; coverage metadata commit `d1c12f02ada4b13d4c4f203bbff5eda1a74acdbd`. CI for the latest head is pending. PR #36 remains open; no production merge or deployment has occurred.\n\n> **Bridgestone Dueler H/T 684A and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added an exact pattern-code dossier for Bridgestone Dueler H/T 684A. Bridgestone Vietnam identifies the 684A code as Dueler and explicitly labels 265/65R17 as Dueler H/T 684A; the official price table lists additional 684A SKUs/sizes. Bridgestone Australia documents H/T 684 family features: reinforced polyester body plies, jointless cap ply and non-directional tread. The dossier keeps this distinction explicit: product identity is 684A, while construction/feature claims are H/T 684 family-level and not asserted to be SKU/market-specific where the manufacturer does not publish that detail. No independent comparative 684A test result was identified, so none is invented. The dossier matches **7/7** unmatched R2 684A SKUs. Technical library now contains **83 profiles / 35 deep dossiers**. Exact R2 page-matcher coverage is **862/924 (93.3%)**: 258 deep-profile matches, 604 basic-profile matches, 62 unmatched (Bridgestone 26, Yokohama 24, Michelin 10, Kumho 2). Bridgestone coverage rises from 94/127 to **101/127**. Research commit `3c59635f598f238eb5ce777f29ae169164739c6e`; validator commit `1bd971913483c8a1c83c2d5da991c4ba10ebe7e0`; metadata record `e8e32af24e7ce7c281b10d7b070a28958ed13cc7`. CI for the latest branch head is pending; PR #36 remains open, no merge or production deployment.\n\n> **Kumho TA51 standard research and R2 coverage — 29 December 2026, PR #36 follow-on batch:** Added a distinct standard Kumho Solus TA51 dossier (not TA51a) to the technical reference. It covers dimple/protrusion groove resonance reduction, contact patch/load distribution, 3D sipes, low-temperature all-season compound, wear-monitoring indicators and tread-pattern analysis. Evidence includes Kumho official product documentation, the 2021 launch statement via Yonhap, and two AutoView comparative tests (2021 and 2023); the 2021 test's size/vehicle are not disclosed in its accessible text, while the 2023 test is 245/45R18 on Hyundai Grandeur IG. Those outcomes are not transferred to the two R2 SKUs, 225/50R18 95V and 225/65R17 102H. The new profile matches both standard TA51 SKUs; an existing TA51a product continues matching its own dossier. Technical reference now has **82 profiles / 34 deep dossiers**. Exact page-matcher execution against current R2 v2 finds **855/924 (92.5%)**: 251 deep-profile matches, 604 basic-profile matches, 69 unmatched. Brand totals unchanged except Kumho now 251/253 matched (2 unmatched); Bridgestone 94/127, Yokohama 126/150, Michelin 335/345, BFGoodrich 7/7, Goodyear 2/2 and Marshal 40/40. Research commit `fe0dae3658bbb38d652df81bea73d8d0f099e2c4`; validator commit `9f2ee20b1a74eb079276fba19e75beb467d42f9a`; metadata coverage note commit `099d010802ed2f219b60b32d296530659927be7f`. CI for the latest branch head is pending; PR #36 remains open, no merge or production deployment.\n\n> **R2 model coverage and TA91 research — 29 December 2026, PR #36 follow-on batch:** Read the current R2 v2 metadata directly and applied the exact matching logic from `lostproject-site/src/pages/tires/[slug].astro` to all 924 products. The branch now contains **81 source-backed profiles / 33 deep dossiers**. Current matching is **853/924 (92.3%)**: 249 products match deep dossiers and 604 match basic model profiles; 71 products remain unmatched (Bridgestone 33, Yokohama 24, Michelin 10, Kumho 4). The new standard Kumho Majesty 9 Solus TA91 dossier matches all **5/5** previously unmatched TA91 SKUs; the existing TA91 EV profile is kept ahead of the standard profile to protect exact EV matching. The standard TA91 dossier covers asymmetric tread zoning, drainage channels, silica-reinforced compound, Sound Harmony/noise design, casing/belt construction and scoped Tire Rack 2020/2024 comparative tests. New research commit `175b5048d54b35944b6596f2553d0235e57c905c`; dedicated validation commit `acdb6c0f1f7e107d22922dfc522fe05d27db73c4`; R2 coverage computed from metadata object last modified 28 December 2026. The previous CI #213 passed on the preceding 80-profile/32-dossier head; CI for this latest head is pending. PR #36 remains open and is one commit behind `main` (main includes the 28 December OTOTA refresh); no production merge/deployment has been made.\n\n> **Tire research expansion — 29 December 2026, PR #36 follow-on batch:** Added a source-backed Michelin Primacy 5 dossier to the in-progress branch, bringing its technical research library to **80 model profiles / 32 deep dossiers**. The dossier covers EverTread, EverGrip, Silent Rib Gen-3, MaxTouch and rolling-resistance design, plus separate evidence records for independent ADAC 2026 (225/50 R17) and UTAC/Aftonbladet 2025 (225/45 R17), and Michelin-commissioned DEKRA/TÜV tests (205/55 R16, 225/50 R17 and 265/60 R18 with their exact vehicles). Different test sizes and methods are not combined into one universal performance claim. The dossier and dedicated verification assertions are committed in `5e7a3cb3e0a425a6e5d2cea7369e1858858b97ea` and `c7b12386918dea9b2f698ec6acdf3c6ad5a6f685`. CI for this new head is pending; the last 843/924 coverage result belongs to the preceding 79-profile / 30-dossier head only. PR #36 remains open; no production `main` change or GitHub Pages deployment has been made.\n\n> **Tire research expansion — 28 December 2026, PR #36 in progress:** The branch now contains **80 source-backed model profiles**, including **31 deep technical dossiers**. The latest added dossier is Michelin e.Primacy ST: six mechanisms (Energy Passive Compound, Slim Belt, Energy AirShield, CoolRunning Sidewalls, U-Shape Groove/EverGrip and MaxTouch Construction), exact-scope fitment notes and source links. Test evidence is separated: Applus IDIADA rolling-resistance machine tests requested by Michelin (205/55 R16 91V, new and 2 mm worn) versus independent ADAC 2023 summer tyre testing (205/55 R16 V). ADAC sample is family-level evidence only; it is not confirmed as the exact e.Primacy ST/OE/Acoustic SKU. Public sources reviewed do not define the ST suffix. Acoustic foam is not inferred unless exact Acoustic marking/source supports the SKU. Prior successful CI #207 on the preceding 79-profile / 30-dossier head measured **843/924** matching product records (91.2%); the current e.Primacy addition needs its own CI run. No production main/deployment change is made until PR review/merge/deploy.

> **Production correction — 28 December 2026, tire catalogue supplier-price integration:** PR [#33 — Merge supplier prices into R2 tire product cards](https://github.com/madmandd/lostproject/pull/33) was squash-merged to `main` as `7e683e343eeab16b9aaa145b18ec2986db625f92`. Main CI [run 52229373706](https://github.com/madmandd/lostproject/actions/runs/52229373706) and GitHub Pages deployment [run 52229373760](https://github.com/madmandd/lostproject/actions/runs/52229373760) both completed successfully; static build generated 1,007 pages and `verify-build` passed. On `/tires/`, the R2 dataset (924 product records / 6,235 images) is now the sole visible product catalogue. The old standalone OTOTA price/catalogue grid and its `#san-pham` section were removed from the page. `lostproject-site/public/assets/data/otota-tires.json` remains only as a build-time supplier-data input. New `lostproject-site/src/data/otota-price-lookup.ts` performs a unique normalized match using brand + model/name + full size/construction/rim + load index + speed symbol. A match is attached to an R2 product card and detail page only if exactly one OTOTA listing resolves; no match or ambiguous matches remain unpriced. OTOTA source URL, supplier stock label and snapshot date are retained with the displayed price. R2 source records are not overwritten. The example Michelin 235/70 R15 106S LTX Trail resolves to one OTOTA listing at 3,170,000 VND, marked out of stock in the 26 December 2026 snapshot. `/tires/catalog/` remains the raw R2 image/provenance archive, not a second commercial price grid. See `docs/tire-library/README.md` for match policy and route responsibilities.\n\n> **Production correction — 26 December 2026, after Autocare batch 9:** PR #22, [Autocare batch 9: diagnose mineral water spots and clearcoat etching](https://github.com/madmandd/lostproject/pull/22), merged as `88d17692332977317ed90102002fa690471f5039`. Asset-sync added four original photographs, the article-specific local 1600×900 collage and 1200×630 social preview in commit `67f9f49a4681823500811bc94f71ef618923945c`; latest verified production main SHA is `67f9f49a4681823500811bc94f71ef618923945c`. Production Knowledge has **49 published articles: 38 Tires, 8 Maintenance, 3 Autocare, 0 Projects**. Legacy technical-depth rewrite progress remains 39/46 with seven tyre comparisons outstanding; the three Autocare articles are additive. PR CI [51843472586](https://github.com/madmandd/lostproject/actions/runs/51843472586), main CI [51843619489](https://github.com/madmandd/lostproject/actions/runs/51843619489), image-sync [51843619458](https://github.com/madmandd/lostproject/actions/runs/51843619458), combined LOSTPROJECT/TIRE HUB deployment [51843619472](https://github.com/madmandd/lostproject/actions/runs/51843619472), and final GitHub Pages deployment [51843708146](https://github.com/madmandd/lostproject/actions/runs/51843708146) completed successfully. New route: `/bai-viet/water-spot-can-khoang-vs-clearcoat-etching/`. The two washing articles remain separate: foundational wash process and advanced snow-foam chemistry. The water-spot article adds a diagnostic paint-care topic. Continue Autocare alongside, not instead of, the seven legacy tyre comparisons.



> **Operational correction — 26 December 2026, batch 7 in progress:** Production main baseline is 3f4f30d890d82d2094124d336bcd74dc486d4dc1 after PR #17. PRs #15–#17 are merged; batch 6 is verified deployed. Production Knowledge has 46 published articles (38 Tires, 8 Maintenance, 0 Autocare, 0 Projects); 39/46 articles have passed substantive depth rewrites, with 7 tyre comparison articles remaining in the legacy backlog. Batch 7 adds the first Autocare article, rua-xe-dung-quy-trinh-tranh-xuoc-son, on the in-progress branch; it is not live until PR, CI, merge, image sync and Pages deployment succeed. Autocare expansion runs alongside the remaining tyre backlog, not instead of it. Every article requires a unique cover image, one unique three-photo in-body collage and its own social preview. No image may be reused between articles; cover and body photographs must also be distinct. See the Autocare research protocol and photo-source/map manifests.

# LOSTPROJECT — Project Handoff / Source of Truth

**Snapshot:** 26 December 2026  
**Repository:** `madmandd/lostproject`  
**Production branch:** `main`  
**Primary site:** https://madmandd.github.io/lostproject/  
**Knowledge hub:** https://madmandd.github.io/lostproject/knowledge/  
**Latest verified production code + social assets baseline:** `67f9f49a4681823500811bc94f71ef618923945c`

> Read this file at the start of a new ChatGPT conversation before discussing or changing the project. This is the compact project memory. The implementation and source files remain authoritative where details differ.


> **Operational correction — 26 December 2026 (supersedes older status statements below):** PR #12 (Knowledge depth batch 2) and PR #13 (Knowledge depth batch 3) were both merged to `main` on 25 December 2026. The latest verified application-code and image-asset baseline before documentation-only PR #14 is `1e95d539a21050572cac6a89aae77c518a0749c0`. PR #14 merged as documentation-only commit `af713f7ec68e03bc3f32d776f20cf8da7ede5c8a`; it did not change site code, routes, content articles or image assets. Knowledge remains 46 published articles (38 Tires, 8 Maintenance, 0 Autocare, 0 Projects); 30/46 have been substantively rewritten in the three depth batches, leaving 16 for staged audit. Autocare has five existing taxonomy groups but no published Knowledge articles. Main CI, combined deployment and GitHub Pages deployment succeeded on the application-code baseline: [CI 51814918593](https://github.com/madmandd/lostproject/actions/runs/51814918593), [combined deployment 51814918586](https://github.com/madmandd/lostproject/actions/runs/51814918586), [Pages deployment 51814915932](https://github.com/madmandd/lostproject/actions/runs/51814915932). After documentation-only PR #14, the Pages build/deployment also succeeded at [run 51821851872](https://github.com/madmandd/lostproject/actions/runs/51821851872). Combined deployment run [51821852921](https://github.com/madmandd/lostproject/actions/runs/51821852921) was triggered for the PR #14 merge; check its actual final status before relying on it. For all future sessions, this 26 December snapshot and the live `main` sources override older pending-merge statements in the historical sections below. No Autocare Knowledge article has been drafted or published by this handoff update.

---

## 1. Project identity — do not confuse the target

LOSTPROJECT is the active project and the only primary brand to work on in this context.

LOSTPROJECT is a Vietnamese automotive culture, knowledge and project platform covering four connected domains:

1. **Tires** — tyre selection, specifications, fitment, safety, maintenance and product comparisons.
2. **Autocare** — exterior washing, interior care, paint correction, surface protection and detailing.
3. **Maintenance** — engine oil, filters, fluids, brakes, electrical systems and maintenance/diagnostic topics.
4. **Projects** — real vehicle projects, experiments and ownership experiences, published only when genuine evidence exists.

Knowledge is the editorial layer connecting these domains. The editorial purpose is to help readers understand a vehicle, verify information and make better purchase, maintenance, safety or service decisions.

Brand positioning:
- Name: LOSTPROJECT.
- Descriptor: TIRES / AUTOCARE / MAINTENANCE / PROJECTS.
- Slogan: “Những điều chưa từng làm. Làm tới nơi tới chốn.”
- Voice: technically grounded, curious, careful and direct. Do not sound like a generic tyre shop advertisement or a hard-selling agency.
- Visual identity: dark industrial / automotive editorial, restrained signal red, real automotive photography, clear type hierarchy.

**Do not switch the work to CHĂM CHÚT AUTOCARE.** Do not assume the current task belongs to any other business or repository.

The old TIRE HUB website is retained as a secondary legacy archive under `/tire-hub/`. It is not the main LOSTPROJECT brand or the source of truth for the new Astro site. Do not edit the old root static site when a change is intended for primary LOSTPROJECT pages.

## 2. Repository and deployment

The repository is public: https://github.com/madmandd/lostproject

- Production source branch: `main`.
- Primary Astro implementation: `lostproject-site/`.
- Astro version: 7.5.3.
- Output: static HTML for GitHub Pages.
- Site origin: `https://madmandd.github.io`.
- Astro base path: `/lostproject`.
- Trailing slash: enabled.
- Deployment workflow: `.github/workflows/pages.yml`.
- CI workflow: `.github/workflows/lostproject-ci.yml`.
- Asset-sync workflow: `.github/workflows/lostproject-assets-sync.yml`.

The Pages workflow builds LOSTPROJECT into the publication root and stages the previous TIRE HUB files in `/tire-hub/`. Keep the Astro base path and SEO generator base path aligned at `/lostproject`.

Historical deployment baseline before Knowledge depth batches #11–#13 (retained for audit trail):
- Social thumbnail implementation PR: https://github.com/madmandd/lostproject/pull/9 — merged.
- Engine-performance and exhaust knowledge PR: https://github.com/madmandd/lostproject/pull/10 — merged.
- PR #11 merge commit (historical baseline, superseded by PRs #12 and #13): `9ec0104ab86d66eca43488092345b9d1338b71e5`.
- Knowledge discovery and editorial-depth revision PR #11: https://github.com/madmandd/lostproject/pull/11 — squash-merged on 25 December 2026.
- PR CI (build, verify and combined Pages staging): https://github.com/madmandd/lostproject/actions/runs/51809719270 — success.
- Main CI after PR #11 merge: https://github.com/madmandd/lostproject/actions/runs/51809993085 — success.
- Main LOSTPROJECT + TIRE HUB deployment workflow: https://github.com/madmandd/lostproject/actions/runs/51809992996 — success.
- GitHub Pages build/deployment after PR #11 merge: https://github.com/madmandd/lostproject/actions/runs/51809991174 — success.
- Knowledge depth batch 2: [PR #12](https://github.com/madmandd/lostproject/pull/12) — merged; merge commit `d658a2564235110add4ccd0b5a17c8d73a99aeb4`.
- Knowledge depth batch 3: [PR #13](https://github.com/madmandd/lostproject/pull/13) — merged; current main commit `1e95d539a21050572cac6a89aae77c518a0749c0`.
- PR CI (build, verify and combined Pages staging): https://github.com/madmandd/lostproject/actions/runs/51754272159 — success.
- Main CI after merge: https://github.com/madmandd/lostproject/actions/runs/51754451095 — success.
- Main Pages workflow after merge: https://github.com/madmandd/lostproject/actions/runs/51754451174 — success.
- Asset-sync (download three new exhaust photos, build all 46 collages/social thumbnails, commit local assets and run build/verify): https://github.com/madmandd/lostproject/actions/runs/51754451115 — success.
- Latest image asset commit / production baseline: `ed9eb6924cf680eff784027d43a205ddd4b47e99`.
- Latest GitHub Pages deployment after local image assets were committed: https://github.com/madmandd/lostproject/actions/runs/51754530030 — success.
- Prior social-preview implementation commit and its 41-article baseline are retained in the Git history; the current release extends that pipeline to 46 published articles.

Every current published article now has a dedicated 1200×630 JPEG social preview under `lostproject-site/public/assets/images/social/{slug}.jpg`. The images are generated from each article's unique documentary photo collage, with the LOSTPROJECT wordmark, category label, article title, short description, restrained signal-red accents and an illustrative-photo disclaimer. All 46 JPEGs are stored in the repository; example: `assets/images/social/bao-gia-lop-gia-tron-goi-va-chi-phi-lap.jpg`.

Article detail pages use the dedicated JPEG as `og:image` / `twitter:image`, with an absolute HTTPS URL, `image/jpeg`, 1200×630 dimensions and alt text. The visible page cover and in-body collage are unchanged. CI verifies the asset and metadata for every published article. If a previously shared URL has an old cached preview, refresh it once in [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).

The Knowledge browser also persists `q`, `category`, `topic`, `tag` and `page` in the URL. Explicit category/topic/tag/page actions create browser-history entries; keyword typing replaces the current entry; `popstate` restores the selected state. Category archives remain route-scoped. An AbortController removes the old popstate listener before Astro View Transitions swap page content.

At this snapshot, `main` is the deployed branch. Create a task-specific branch from current `main` for substantial code/content changes, then use a PR and require CI success before merging.

## 3. Current website architecture

### Main public routes

- `/` — brand homepage.
- `/tires/` — tyre domain landing page.
- `/tires/brands/` — tyre brand directory.
- `/tires/brands/{slug}/` — brand detail.
- `/autocare/` — car-care domain landing page.
- `/autocare/services/{slug}/` — autocare service detail.
- `/maintenance/` — maintenance domain landing page.
- `/maintenance/services/{slug}/` — maintenance service detail.
- `/projects/` — project/journal page; it deliberately shows an empty state until genuine project material exists.
- `/knowledge/` — searchable Knowledge library.
- `/knowledge/{category}/` — category archive.
- `/bai-viet/{slug}/` — canonical article detail routes; keep existing slugs stable.
- `/search/` — site-wide full-text search.
- `/about/`, `/contact/`, `/privacy/`, `/terms/`, `/404.html`.

### Main implementation files

- `lostproject-site/src/pages/index.astro` — homepage.
- `lostproject-site/src/pages/[section].astro` — section landings, including Knowledge.
- `lostproject-site/src/pages/knowledge/[category].astro` — category archives.
- `lostproject-site/src/pages/bai-viet/[...slug].astro` — article detail template.
- `lostproject-site/src/pages/search/index.astro` — site-wide search.
- `lostproject-site/src/content/articles/*.md` — article source files.
- `lostproject-site/src/content.config.ts` — Astro collection schema.
- `lostproject-site/src/data/knowledge-taxonomy.ts` — controlled categories and topic groups.
- `lostproject-site/src/data/site.ts` — brand, navigation, section and service copy.
- `lostproject-site/src/data/brands.json` — brand directory data.
- `lostproject-site/src/data/services.json` — service data.
- `lostproject-site/src/components/ArticleCard.astro` — reusable article card and browser search metadata.
- `lostproject-site/src/layouts/SiteLayout.astro` — global shell, View Transitions, motion, Knowledge browser and search interactions.
- `lostproject-site/src/styles/global.css` — design system and all responsive styles.
- `lostproject-site/scripts/generate-seo.mjs` — canonical URLs, sitemap, robots and search index.
- `lostproject-site/scripts/verify-build.mjs` — route, image, taxonomy, article, sitemap and link validation.
- `lostproject-site/scripts/build-knowledge-photo-collages.py` — deterministic image collage builder.

## 4. Knowledge: actual current state

This snapshot must be used instead of older article-count references:

- **46 Markdown articles** in the production content collection.
- **46 published**; no published count should be inferred from the old TIRE HUB pages.
- **38 tyre articles**.
- **8 maintenance articles**: engine oil, brake fluid, coolant, dyno measurement, ECU remapping, exhaust architecture, muffler design and emissions inspection.
- **0 published autocare articles** at this snapshot.
- **0 published projects articles** at this snapshot.
- Four controlled primary categories: `tires`, `autocare`, `maintenance`, `projects`.
- 24 topic groups: tires 7, maintenance 9, autocare 5, projects 3.
- Article statuses are controlled by frontmatter. Only `status: published` appears in public routes, category counts and the generated search index.

### Knowledge landing page

The current implementation already includes:
- Category directory with counts and dedicated category routes.
- Search by multiple keywords.
- Accent/diacritic-insensitive Vietnamese matching.
- Combined filters for category, topic group and tags.
- Clickable tag chips on article cards.
- Client-side pagination: **9 articles per page**.
- Previous/next controls, numeric pages, ellipses and page count.
- Result-range status and empty state.
- Search text includes article title, summary, body text and tags.

### Category archives

Each category archive filters to that category and offers its own topic-group and tag filters plus the same 9-per-page pagination.

### Article detail pages

Each article detail page renders:
- Breadcrumb and primary category.
- Title, description/deck, author, publication date and reading time.
- Category and topic-group taxonomy; clickable tags.
- Local cover image.
- Article body.
- Visible source list where each source explains which claim it supports.
- Optional social/Facebook copy block.
- Two related articles from the same category.
- Article structured data (JSON-LD).

### Full-site search

- Built from `search-index.json`; no database or server runtime.
- Searches article title, description, tags and extracted body text.
- Accent-insensitive, multi-token matching.
- Supports category and tag filters.
- Uses weighted relevance for title/tag/description.
- Current result rendering is capped at 30 matches; it is not the same paginated interface as the Knowledge browser.

### Existing article inventory

Tires:
- `ap-suat-lop-khong-lay-theo-hong-lop`
- `bao-gia-lop-gia-tron-goi-va-chi-phi-lap`
- `bridgestone-turanza-6-vs-potenza-sport`
- `bridgestone-turanza-6-vs-t005a`
- `can-bang-dong-va-can-chinh-goc-dat-banh`
- `chon-lop-theo-di-pho-hay-cao-toc`
- `cong-nghe-foam-giam-on-lop-xe`
- `continental-sportcontact-7-vs-michelin-pilot-sport-5`
- `continental-uc7-vs-hankook-ventus-prime4`
- `dao-lop-dinh-ky-khi-nao-va-the-nao`
- `do-bam-duong-uot-vs-luc-can-lan`
- `doc-bai-test-lop-doc-lap-va-quang-cao-hang`
- `doc-thong-so-lop-205-55-r16`
- `dung-chon-lop-chi-vi-thuong-hieu`
- `goodyear-efficientgrip-performance-2-vs-primacy-5`
- `hankook-ventus-prime4-vs-s1-evo3`
- `hydroplaning-vi-sao-xe-truot-nuoc`
- `kiem-tra-lop-moi-truoc-khi-lap`
- `ky-hieu-oe-homologation-lop-xe`
- `lo-self-sealing-vs-bo-va-khan-cap`
- `lop-cao-cap-vs-tam-trung-chi-phi-moi-km`
- `lop-dat-tien-co-phai-luon-tot-hon`
- `lop-directional-va-asymmetric-lap-dung-chieu`
- `lop-mon-khi-nao-nen-thay`
- `lop-suv-ht-vs-at`
- `michelin-primacy-5-vs-bridgestone-turanza-6`
- `michelin-primacy-5-vs-continental-ultracontact-uc7`
- `michelin-primacy-5-vs-pilot-sport-5`
- `michelin-primacy-5-vs-primacy-4-plus`
- `nhan-do-on-lop-eu-vs-do-on-trong-cabin`
- `runflat-vs-lop-thuong`
- `sau-khi-sap-o-ga-can-kiem-tra-gi`
- `so-sanh-bon-dong-lop-touring-primacy5-turanza6-uc7-prime4`
- `standard-load-vs-xl-extra-load`
- `thay-hai-lop-moi-lap-o-truc-sau`
- `tpms-sau-khi-thay-lop`
- `utqg-vs-nhan-lop-eu`
- `va-lop-o-to-dung-quy-trinh`

Maintenance:
- `chon-dau-dong-co-khong-chi-nhin-5w30`
- `dau-phanh-hut-am-va-thoi-diem-thay`
- `nuoc-lam-mat-khong-chon-theo-mau`
- `do-cong-suat-o-to-whp-bhp-dyno`
- `remap-ecu-stage-1-quy-trinh-do-kiem`
- `cau-truc-he-thong-xa-o-to-catalytic-resonator-muffler`
- `thiet-ke-che-tao-bau-giam-thanh-o-to`
- `kiem-dinh-khi-thai-o-to-2027-he-thong-xa`

The 100-topic roadmap is a backlog and prioritisation plan, **not** a set of 100 published posts. Do not automatically create 59 more articles just to reach 100. Check the current collection and topic intent before proposing new work; merge duplicate intent instead of creating near-duplicates.

## 5. Images and editorial collage pipeline

The Knowledge image work has already moved away from generic mockups and synthetic UI-style illustrations.

- The article map is `architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json`.
- It defines **46 article entries**, each with a cover photo key and exactly three distinct photographic tiles.
- The map currently contains 27 source-photo records; the collage builder creates 46 unique, topic-specific 1600×900 WebP collages.
- Local originals and generated collages live under `lostproject-site/public/assets/images/knowledge/`.
- General image source metadata lives in `architecture/LOSTPROJECT-IMAGE-SOURCES.json`.
- The broader image asset register is `architecture/LOSTPROJECT-IMAGE-ASSET-REGISTER-v1.md`.
- Each article Markdown body contains one unique `<figure class="article-photo-collage">` and the collage is distinct from its cover.
- Captions link to photographer/source pages and must make clear that stock photos are illustrative only, not LOSTPROJECT customer work, a specific test, or a real job performed by the project.
- The asset workflow fetches reviewed Unsplash photos locally, checks WebP MIME type and file size, builds collages with Pillow, commits generated assets and runs build/verification.
- Do not hotlink Unsplash images at runtime. Do not replace real photography with hand-drawn placeholder mockups or synthetic product renders. Use original diagrams only when a diagram genuinely explains something a photograph cannot.

### New technical content cluster · 25 December 2026
Production publication was verified on 25 December 2026: PR #10 merged as `ee531a6b09ebc4fbb015a4f85867c0dd01538014`; main CI and Pages workflows passed; asset-sync committed the three exhaust WebP files as `ed9eb6924cf680eff784027d43a205ddd4b47e99`; final Pages deployment run `51754530030` completed successfully. All five article routes are included in the built sitemap/search index and are covered by the normal verifier.


Five articles have been added under Maintenance, with two new topic groups, `performance` and `exhaust`:
- Dyno measurement, wheel vs engine power and reading torque/power curves.
- ECU remapping / Stage 1, pre-checks, logging and before/after validation.
- Exhaust-system functions, distinguishing catalyst/after-treatment from sound silencing.
- Muffler design and fabrication quality: acoustic loss, backpressure, drawings, material traceability, fitment, leak/rattle checks and validation.
- Vietnam's 2027 in-use emissions-inspection schedule and exhaust-system checks.

The content avoids universal power-gain figures and generic ECU calibration values. It does not guide removal or defeat of catalysts, DPF, SCR, lambda sensors or OBD. Vietnam's emissions schedule is sourced to the Ministry of Construction and QCVN 85:2025/BNNMT; international SAE/UNECE and manufacturer references support the engineering explanations and are not represented as automatically binding Vietnamese law.

## 5A. Social sharing thumbnails / Open Graph

- A unique, locally stored social preview JPEG exists for every published article: `lostproject-site/public/assets/images/social/{slug}.jpg`.
- Each file is exactly 1200×630 px and generated from its own three-photo editorial collage with a dark LOSTPROJECT title treatment, category, short deck, red accent and an `ẢNH TƯ LIỆU MINH HỌA` note.
- Do not hand-create URLs in the article template. The template derives the social asset path from the stable article slug.
- `SiteLayout.astro` publishes `og:image`, `og:image:secure_url`, MIME type, width, height, alt text, locale and Twitter/X `summary_large_image` metadata. The normal on-page cover and in-body collage remain separate and unchanged.
- `build-knowledge-photo-collages.py` creates the documentary collages and social JPEGs from local licensed photos and published Markdown frontmatter. It requires Pillow and `fonts-dejavu-core`; CI, Pages and asset-sync workflows install these dependencies automatically.
- Local manual generation from repository root: `python3 -m pip install Pillow`, then `python3 lostproject-site/scripts/build-knowledge-photo-collages.py`.
- `verify-build.mjs` validates every published article's social JPEG, 10–650 KB size, absolute HTTPS OG URL, JPEG MIME, 1200×630 metadata, alt text and matching Twitter image.
- Facebook caches URL previews. Refresh a previously scraped article using [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) after deployment.

## 6. Editorial and safety policy

Before writing or publishing any technical article, read:
- `architecture/LOSTPROJECT-EDITORIAL-STANDARDS-v1.md`
- `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md` — mandatory deep research, claim-scoped evidence and local photo workflow for Autocare articles.
- `architecture/LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md`
- `architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md`
- `architecture/LOSTPROJECT-100-TOPIC-ROADMAP-v1.md`

Rules:
- Start with a real reader decision/problem; do not write filler just to grow the article count.
- Prefer exact vehicle-maker manuals/service data, applicable laws/standards, independent testing bodies and accountable component/fluid manufacturers.
- Use at least three credible claim-scoped sources for safety/maintenance articles when available; each source must explain which claim it supports.
- Separate manufacturer claims, independent tests and first-hand experiences.
- A test applies only to the model, size, year, vehicle and conditions tested.
- Do not invent specs, torque, maintenance intervals, fitment, prices, stock, warranties, rankings, reviews or workshop results.
- State uncertainty and scope clearly.
- Never prescribe one tyre pressure, fluid, lubricant, torque or maintenance interval for every vehicle.
- Do not tell readers to open hot pressurised cooling systems.
- For brakes, steering, tyres, suspension, fuel and high-voltage systems, distinguish safe observations from repair work; advise stopping safely and getting qualified inspection when symptoms indicate immediate risk.
- No fake customer projects, reviews, service results or claims of affiliation/partnership.

Required article frontmatter follows the actual schema in `lostproject-site/src/content.config.ts`:
`title`, `slug`, `description`, `category`, `topicGroup`, `status`, `pubDate`, `coverImage`, `coverAlt`; optional fields include `updatedAt`, `author`, `readingTime`, `tags`, `featured`, `facebookCopy`, `sources`.

Set `status: draft` until source checks, scope, body figure, alt/caption, local assets and CI have passed. Never change a published slug casually.

## 7. Visual system

- Background: `#080B10`.
- Surface: `#11161D`; elevated surface: `#191F27`.
- Main text: `#F1F3F5`; secondary text: `#A3ACB7`.
- Border: `#343B45`.
- Signal red accent: `#E12635`.
- Display typography: Barlow Condensed.
- Body typography: Be Vietnam Pro with system fallback.
- Automotive editorial, dark industrial aesthetic. Red is an accent, not a giant background.
- Use local real car/tyre/workshop photos, consistent crops, meaningful alt text, responsive layouts and reduced-motion support.
- Avoid generic one-page landing layouts, excessive glass effects, empty hero blocks, irrelevant stock imagery and invented mockup interfaces.
- Test mobile at 360px+, tablet at 768px+, and desktop widths 1024/1440px.

## 8. Commercial / operational truth

Current data contains:
- 8 tyre brands in `src/data/brands.json`.
- 8 service records in `src/data/services.json`: five autocare and three maintenance.
- All eight services currently have `availabilityStatus: information`.
- Contact copy states official contact channels are still being completed.
- Projects page intentionally has an empty state pending authentic projects and photographs.

Therefore the site is an editorial and service-information platform, not a live booking, payment, inventory, CRM or workshop-management system. Do not claim appointments, availability, prices, stock, guarantees or service outcomes unless the source data and real operational process have been verified and updated.

## 9. Run, build and verify

From repository root:

```bash
cd lostproject-site
npm install
npm run dev
npm run build
npm run verify
npm run preview
```

There is no `npm run check` script in the current package.json. The release gate is `npm run build` followed by `npm run verify`. The verifier checks:
- required generated routes and local files;
- image source, alt text, local paths and no runtime Unsplash hotlinks;
- all published articles' category/topic-group validity;
- minimum source references and source-to-claim metadata;
- one local, unique, article-specific collage with alt/caption per article;
- search index metadata, internal links, canonical URLs, robots and sitemap;
- Knowledge archive and category pagination controls.

The main GitHub Actions workflow uses Node.js 22 and runs build + verify before Pages deployment. Use Actions result for the commit being assessed; never infer a build passed merely because a branch exists.

## 10. Known documentation mismatches to keep in mind

- `architecture/LOSTPROJECT-CONTENT-MODEL-v1.md` is an older conceptual model and mentions `publishedAt`; the current Astro schema uses `pubDate`. Trust `src/content.config.ts` and actual article frontmatter for implementation.
- `architecture/LOSTPROJECT-SITEMAP-v1.md` is labelled a proposed baseline. Use the actual current routes and `lostproject-site/src/pages/` as the implementation truth.
- The earlier snapshot in `architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md` recorded 37 SVG diagrams + 4 photos. That was superseded by the 25 December final-photo pass, where all 41 in-body visuals became unique three-photo documentary collages. See the photo map and asset register for the latest mapping.
- `docs/MASTER-PROMPT-SEO-MARKETING.md` still has the legacy TIRE HUB label; adapt its useful SEO/marketing methodology to LOSTPROJECT, not the old brand voice.
- The root repository includes legacy TIRE HUB static files. The primary Astro site is under `lostproject-site/`.

If any document conflicts with the live code, content collection, latest main commit or latest successful build, record the discrepancy and correct the documentation rather than silently following stale instructions.

## 11. Practical priority list for the next work session

Do not assume the Knowledge page needs to be rebuilt from scratch; the category navigation, combined filters, tags, pagination, article collages and shareable URL state are already implemented.

1. Inspect the live Knowledge page and mobile layout against this repository snapshot; make only evidence-based UI fixes.
2. Decide whether the global search page needs result pagination; it currently limits display to 30 matches.
3. Continue the 100-topic roadmap only where it adds a distinct reader decision and verifiable sources; current published coverage is heavily weighted to tyres.
4. Start Autocare with source-backed research under `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md`. No generic filler: every article must pass Editorial Standard v2.0, have at least three claim-scoped sources where available, a topic-specific local cover and unique three-photo body collage, and all automatic Knowledge/SEO/social features must be verified. Projects remain empty until genuine project material exists.
5. Confirm official contact/service operations before promoting any enquiry or booking conversion.

## 12. New-chat starting instruction

Paste the following at the start of a new chat, then give the specific task:

> Continue the LOSTPROJECT project in repository `madmandd/lostproject`, branch `main`, primary implementation under `lostproject-site/`. Read `PROJECT-HANDOFF.md` first and use it as the project context; note the 26 December 2026 operational correction at the top. Read `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md` before researching or drafting any Autocare article. Do not work on CHĂM CHÚT or the legacy TIRE HUB archive unless explicitly asked. Before editing, inspect the relevant current source files, published article inventory, image map/manifest/workflow and latest GitHub Actions status. Preserve the existing Astro/GitHub Pages base path `/lostproject`, article slugs, Editorial Standard v2.0, at least three claim-scoped sources where available, the one-figure/unique three-photo local collage rule, image attribution pipeline, Knowledge search/taxonomy/freshness/related-content/OG-social integrations and build verifier. Do not publish generic or shallow articles. Make the smallest complete change, validate with `npm run build` and `npm run verify`, and report exactly what changed and what was not verified.

## 13. Knowledge editorial and discovery revision · 25 December 2026

**Pull request:** https://github.com/madmandd/lostproject/pull/11 — merged.  
**Merge commit / verified production code baseline:** `9ec0104ab86d66eca43488092345b9d1338b71e5`.  
**Deployment status:** complete. PR CI, main CI, the combined LOSTPROJECT + TIRE HUB deployment workflow and GitHub Pages deployment all completed successfully.

### What this revision changes

- Knowledge article cards distinguish three states: `MỚI`, `ĐÃ CẬP NHẬT` and `BÀI NỀN`. First publication and substantive revision dates are displayed separately; date windows and formatting use the Vietnam editorial timezone.
- A separate **Nội dung nổi bật** shelf surfaces a maximum of three curated articles. The selected references are tyre pressure, tyre condition/replacement and muffler engineering. Featured is editorial curation, not an age label or SEO flag.
- Tags no longer render as repeated chips on each card. Archive, category, detail and site-search tag groups are collapsed by default. Visible tag-filter suggestions are capped at 12 in the Knowledge library, eight in category archives and 12 in site-wide search. All original tags remain in frontmatter and the full-text index.
- Published articles were normalized to no more than five focused tags. The build verifier rejects more than five tags, accent-only duplicates and more than three featured articles.
- The reusable article card shows topic, freshness state, dates and concise summary; related article cards use the same metadata rather than defaulting to a misleading status.

### Ten articles substantively rewritten

The following articles were rebuilt around mechanism, variables, verification, interpretation, decision boundaries and claim-scoped references. Stable slugs were preserved:

- `do-cong-suat-o-to-whp-bhp-dyno` — engine/chassis dyno, inertia/load-control, WHP/BHP, correction-factor limits, graph interpretation and repeatability.
- `remap-ecu-stage-1-quy-trinh-do-kiem` — baseline eligibility, target/actual datalogging, fuel/lambda/knock/temperature/transmission context and before/after validation.
- `cau-truc-he-thong-xa-o-to-catalytic-resonator-muffler` — component roles, after-treatment architecture, sensor functions, resonator/muffler and diagnostic matrix.
- `thiet-ke-che-tao-bau-giam-thanh-o-to` — reactive/absorptive acoustics, TL vs IL vs pressure drop vs pass-by noise, design inputs, materials, fabrication QA and bench/vehicle validation.
- `ap-suat-lop-khong-lay-theo-hong-lop` — placard, axle/load conditions, cold measurement, temperature, TPMS limits and stop conditions.
- `lop-mon-khi-nao-nen-thay` — multi-point tread measurement, TWI, DOT/TIN, uneven-wear differential checks and structural damage.
- `va-lop-o-to-dung-quy-trinh` — puncture zone/size/angle, demount inspection, internal damage, repair method and acceptance record.
- `can-bang-dong-va-can-chinh-goc-dat-banh` — imbalance vs Road Force/RFV vs alignment; toe/camber/caster and symptom-to-test flow.
- `doc-bai-test-lop-doc-lap-va-quang-cao-hang` — sample acquisition, independence disclosures, reference tyres, repeat runs, methods, instruments and scoring weights.
- `utqg-vs-nhan-lop-eu` — UTQG scope/test limits vs EU label, with no invalid conversion to kilometres or cross-system letter grades.

The other 36 published articles have not been certified as fully depth-audited by this batch. Continue the audit in priority order; do not imply all 46 are already rewritten.

### Editorial standard and audit records

- `architecture/LOSTPROJECT-EDITORIAL-STANDARDS-v1.md` now includes Editorial Standard v2.0: article classes, seven-part technical-depth test, evidence mapping, tag discipline, update/featured semantics and reviewer checklist.
- `architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md` records the confirmed UI/content issues, ten substantive rewrites, the three-featured selection, the 3–5 tag target and the remaining 36-article audit scope.
- `lostproject-site/src/data/knowledge-status.ts` is the shared helper for freshness labels and Vietnam-local dates.
- `lostproject-site/scripts/verify-build.mjs` checks the freshness/featured UI, five-tag cap and three-featured cap alongside the existing route, content, image, social metadata and search-index checks.

### Verified CI and deployment runs

- PR CI: https://github.com/madmandd/lostproject/actions/runs/51809719270 — success.
- Main CI: https://github.com/madmandd/lostproject/actions/runs/51809993085 — success.
- Combined LOSTPROJECT + TIRE HUB deployment: https://github.com/madmandd/lostproject/actions/runs/51809992996 — success.
- GitHub Pages deployment: https://github.com/madmandd/lostproject/actions/runs/51809991174 — success.

### Next editorial priority

The next batch should prioritise the remaining high-impact safety/maintenance and diagnostic topics, then product comparisons. Avoid mechanical expansion by word count; write only where the decision, mechanism, evidence or interpretation is currently missing.

## 14. Knowledge editorial depth batch 2 · 25 December 2026

**Working branch:** `improve/knowledge-depth-batch-2`  
**Status:** merged into production in PR #12 on 25 December 2026; main CI and Pages deployments succeeded. Do not describe this second batch as live until merge and Pages deployment are confirmed.

### What this batch adds

Ten additional published articles have been substantively rewritten. Existing slugs, cover paths and unique in-body collage paths are preserved. Each article retains the first publication date and sets `updatedAt` for the substantive revision.

- `chon-dau-dong-co-khong-chi-nhin-5w30` — separates SAE J300 viscosity from API/ACEA performance categories and OEM approvals; explains how to verify the correct oil and why viscosity cannot be used to mask faults.
- `dau-phanh-hut-am-va-thoi-diem-thay` — distinguishes DOT 5 silicone from DOT 5.1 non-silicone, explains dry/wet ERBP and viscosity, and identifies ABS/ESC and brake-fluid tester limitations.
- `nuoc-lam-mat-khong-chon-theo-mau` — explains inhibitor families, ASTM D3306-21 vs OEM approval, concentrate vs premix, dilution/water quality and leak diagnosis.
- `tpms-sau-khi-thay-lop` — separates direct/indirect systems and the different actions reset/initialization, sensor-ID relearn and wheel-location relearn.
- `hydroplaning-vi-sao-xe-truot-nuoc` — explains water-wedge formation and the combined speed, water, tread, pressure and pavement factors; rejects a universal safe-speed formula.
- `thay-hai-lop-moi-lap-o-truc-sau` — explains rear-axle installation rationale, oversteer and exceptions for AWD, staggered fitments and OEM restrictions.
- `standard-load-vs-xl-extra-load` — clarifies load index, SL/XL, load-pressure dependency and why XL does not increase vehicle payload.
- `ky-hieu-oe-homologation-lop-xe` — explains BMW ★, Mercedes MO, Audi AO, Porsche N and other OE marks; separates OE development from statutory type approval.
- `lop-directional-va-asymmetric-lap-dung-chieu` — separates ROTATION from INSIDE/OUTSIDE and gives the correct logic for directional, asymmetric and combined tyres.
- `sau-khi-sap-o-ga-can-kiem-tra-gi` — provides a safe post-impact diagnostic sequence covering tyre structure, rim, runout, balance/Road Force, suspension and alignment.

### Evidence corrections in this branch

- FMVSS 116 is identified as a US standard. DOT 3/4/5 dry and wet ERBP minima are distinguished from DOT 5.1 labeling; none is represented as Vietnamese law.
- The coolant source is updated to ASTM D3306-21 (ASTM lists it as Active), with OEM approval treated separately. BASF product technical sheets distinguish example OAT, hybrid and Si-OAT formulations; a 2022 Toyota Camry manual is clearly identified as an example for that vehicle only.
- No universal oil, coolant mixture, brake-fluid interval, tyre pressure, wheel-alignment value, tyre load conversion or hydroplaning safe speed is prescribed.

### Cumulative Knowledge audit status

- First production batch: 10 articles, live via PR #11.
- Second batch: 10 articles, pending review/deployment on this branch.
- Cumulative after this batch merges: **20 of 46** published articles substantially rewritten.
- Remaining depth audit: **26 articles**. Do not claim the full 46 have been rewritten. Keep prioritising safety and maintenance decisions over shallow volume growth.

The first-pass Knowledge UI changes (freshness badges, three-item featured shelf, compact/collapsible tag filters and CI tag/featured caps) are already live from PR #11. This branch is a content-depth extension, not a second redesign.

## 15. Knowledge editorial depth batch 3 · 25 December 2026

**Working branch:** `improve/knowledge-depth-batch-3`  
**Status:** merged into production in PR #13 on 25 December 2026; current main CI, combined deployment and GitHub Pages deployment succeeded.

### Ten articles updated

- `doc-thong-so-lop-205-55-r16` — size code, aspect ratio, radial structure, LI/SI, fitment verification.
- `kiem-tra-lop-moi-truoc-khi-lap` — pre-install receiving checklist, TIN, bead, storage, post-fit acceptance.
- `runflat-vs-lop-thuong` — support mechanism, TPMS/OEM requirements, model-specific run-flat limits and repair eligibility.
- `lo-self-sealing-vs-bo-va-khan-cap` — integrated sealant vs run-flat vs emergency repair kit, product-specific limits and inspection.
- `do-bam-duong-uot-vs-luc-can-lan` — wet grip vs rolling resistance, EU label scope and engineering trade-offs.
- `kiem-dinh-khi-thai-o-to-2027-he-thong-xa` — exact cohort/location/date for the 2027 schedule, in-use QCVN vs Euro type approval, diagnostic preparation.
- `lop-suv-ht-vs-at` — H/T vs A/T use positioning, tread-design trade-offs, 3PMSF and actual product-fitment checks.
- `lop-cao-cap-vs-tam-trung-chi-phi-moi-km` — cost/km formula based on the installed set and actual service distance, with no invented Vietnamese market prices or life guarantees.
- `lop-dat-tien-co-phai-luon-tot-hon` — price vs evidence and value decision, independent test interpretation, use profile and warranty.
- `nhan-do-on-lop-eu-vs-do-on-trong-cabin` — external label noise vs cabin noise/cavity resonance and controlled comparison.

The existing public slugs are unchanged. The original cover image, descriptive alt text and unique in-body documentary collage from the main baseline have been restored after editorial revision. Every rewrite retains its first `pubDate`, has a substantive `updatedAt`, and remains within the five-tag/three-featured publication limits.

### Evidence boundaries

- The 2027 schedule is attributed to the Ministry of Construction and Decision 43/2025/QĐ-TTg; 01/01/2027 Level 4 applies to vehicles manufactured 2017–2021 in Hanoi and HCMC under the published schedule.
- QCVN 85:2025/BNNMT is an in-use vehicle emissions rule, not an Euro type-approval label for new vehicles.
- Run-flat/self-sealing distances and puncture sizes are examples from named products only, not universal thresholds.
- H/T and A/T are common product positioning, not one statutory tyre grading scale.
- ADAC wear projections are not a guaranteed real-world mileage.
- EU external rolling noise is not cabin noise and is not translated into a cabin dB claim.

### Audit totals after this batch merges

- 46 published articles in the library.
- 20 substantive rewrites live from PRs #11 and #12.
- 10 additional rewrites pending in batch 3.
- 16 articles remain for later review. Do not state that all 46 are fully rewritten.

Next: inspect PR diff, require all CI checks, merge only after success, confirm main CI, combined LOSTPROJECT/TIRE HUB deployment and GitHub Pages deployment, then update this handoff with exact merge SHA and run IDs.


## 16. Current snapshot and Autocare research gate · 26 December 2026

### Production state correction
- Latest verified production website-code/assets baseline before docs-only PR #14: `1e95d539a21050572cac6a89aae77c518a0749c0`. PR #14 documentation-only merge: `af713f7ec68e03bc3f32d776f20cf8da7ede5c8a` (no application code or image assets changed).
- PR #12: [Deepen maintenance and tyre-safety Knowledge articles](https://github.com/madmandd/lostproject/pull/12) — merged 25 December 2026 at 16:08:20Z; merge commit `d658a2564235110add4ccd0b5a17c8d73a99aeb4`.
- PR #13: [Deepen tyre selection, cost, noise and emissions Knowledge articles](https://github.com/madmandd/lostproject/pull/13) — merged 25 December 2026 at 16:30:58Z; current main head `1e95d539a21050572cac6a89aae77c518a0749c0`.
- Application-code baseline checks: [LOSTPROJECT CI](https://github.com/madmandd/lostproject/actions/runs/51814918593), [LOSTPROJECT + TIRE HUB deployment](https://github.com/madmandd/lostproject/actions/runs/51814918586), [GitHub Pages deployment](https://github.com/madmandd/lostproject/actions/runs/51814915932) — all completed successfully. The Pages build/deployment after docs-only PR #14 also passed: [run 51821851872](https://github.com/madmandd/lostproject/actions/runs/51821851872). Combined deployment after PR #14: [run 51821852921](https://github.com/madmandd/lostproject/actions/runs/51821852921); inspect its final conclusion.
- Cumulative depth-audit position: 30 of 46 published Knowledge articles substantially rewritten across PRs #11–#13; 16 remain for staged review. Do not claim all 46 have been fully rewritten.
- Current category inventory: 46 published = 38 Tires + 8 Maintenance + 0 Autocare + 0 Projects. The Autocare landing/service information exists, but there are no published Autocare Knowledge articles yet.

### Mandatory Autocare research and image protocol
- Read `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md` before proposing, researching, drafting or updating an Autocare article.
- Require the Editorial Standard v2.0 seven-part depth test: decision, mechanism, variables, verification, interpretation, decision boundary and uncertainty.
- Use at least three credible, claim-scoped sources where available; distinguish OEM instructions, laws/standards, independent testing, manufacturer documentation and personal experience.
- Research and select relevant licensed images before writing. Keep photographer, source page, license and local path in the source register and map. Do not hotlink images, use unlicensed Google Images results or present stock imagery as LOSTPROJECT work.
- Current photo map has 49 article entries and 39 source-photo keys; source manifest has 47 asset records. Each published article has one unique local 1600×900 three-photo WebP collage in its body and one dedicated 1200×630 social JPEG.
- Current image download workflow uses explicit download commands. When adding Autocare images, update the image source manifest, photo map and the approved download step in `.github/workflows/lostproject-assets-sync.yml`, then run the collage/social generator and verify the built assets. Do not assume the workflow dynamically consumes every JSON source record.
- The build verifier requires exactly one body image with alt and caption, the unique local collage path `/lostproject/assets/images/knowledge/editorial/{slug}.webp`, at least three valid claim-scoped sources, local cover, unique 1200×630 social preview, complete OG/Twitter metadata, valid taxonomy, no more than five tags and no more than three featured articles.

### New-chat recovery instruction
Paste this when starting a replacement ChatGPT conversation:

> Continue LOSTPROJECT in `madmandd/lostproject`. Read `PROJECT-HANDOFF.md`, then inspect live `main` and current PR/workflow status. Latest verified production main SHA: `67f9f49a4681823500811bc94f71ef618923945c`. Production Knowledge: 49 published articles (38 Tires, 8 Maintenance, 3 Autocare, 0 Projects). PRs #15–#22 are merged and deployed; Autocare articles are `rua-xe-dung-quy-trinh-tranh-xuoc-son` (foundation wash process), `bot-tuyet-surfactant-ty-le-pha-dwell-time` (advanced snow-foam chemistry/calibration), and `water-spot-can-khoang-vs-clearcoat-etching` (mineral deposit vs clearcoat etching). Legacy tyre-comparison depth backlog remains seven articles; cumulative legacy depth rewrites remain 39/46. Continue both streams, not one instead of the other. For Autocare, read `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md` first. Maintain Editorial Standard v2.1: dual-audience technical depth, claim-scoped credible sources, explicit uncertainty, local attributed images, exactly one unique three-photo body collage, and dedicated cover/social assets. Keep observation → hypothesis → discriminating check → finding → action → verification distinct. Inspect source files and inventory before selecting work. Do not edit CHĂM CHÚT or legacy TIRE HUB unless explicitly requested. Preserve existing slugs, `/lostproject` base path, taxonomy, search/filter/pagination, archive, related articles, SEO/social metadata and all other live site features. Require build/verify, asset-sync and Pages success before calling any article production-live.

 
## Operational update · 26 December 2026 — technical depth batch 4

A new working branch `content/technical-depth-batch-4` contains the next dual-audience editorial pass. Four articles have been substantively updated: `bao-gia-lop-gia-tron-goi-va-chi-phi-lap`, `bridgestone-turanza-6-vs-t005a`, `michelin-primacy-5-vs-primacy-4-plus`, and a standards correction to the already-rewritten `chon-dau-dong-co-khong-chi-nhin-5w30`. The Editorial Standard now includes v2.1 for owner-readable explanations and technician-usable evidence/workflows.

The three tyre articles come from the 16-item backlog, reducing the formal outstanding list to 13/46 after PR acceptance. The oil article was previously included in depth batch 2 and should not be double-counted. Existing article slugs, route/schema, covers and body collage assets remain unchanged. No image-sync is needed for this content-only batch. The branch must pass PR CI/build/verification before it is treated as a production update; do not infer merged/deployed status from branch commits alone.

Key safety rule for workshop content: exact torque, pressure, fill quantity, service interval and fitment come from the applicable VIN/model/market-specific OEM source, never a universal web checklist. USTMA mounting guidance is a US industry reference only, not Vietnamese law. Manufacturer product data and commissioned tests must be labelled as such.


## Operational update · 26 December 2026 — batch 5 merged and deployed

- PR #15 (batch 4) merged as `1e28bda82eb0649869a4f34fa7d0ad16915d3037`; its PR CI, main CI, combined LOSTPROJECT/TIRE HUB deployment and Pages deployment passed.
- PR #16 (batch 5) merged successfully as `2a9ce5dc6f0bbf4927250ae281c30277bd228a96`.
- PR #16 head `8b3c88854cfbf8ddf3838cef1771458b40af584e` passed CI/build/verify in [run 51830324261](https://github.com/madmandd/lostproject/actions/runs/51830324261), attempt 2.
- Post-merge verification on the exact main SHA `2a9ce5dc6f0bbf4927250ae281c30277bd228a96` passed: [LOSTPROJECT CI 51831332788](https://github.com/madmandd/lostproject/actions/runs/51831332788), [combined LOSTPROJECT/TIRE HUB deployment 51831332819](https://github.com/madmandd/lostproject/actions/runs/51831332819), and [GitHub Pages deployment 51831330945](https://github.com/madmandd/lostproject/actions/runs/51831330945).
- Batch 5 substantively rewrote `dao-lop-dinh-ky-khi-nao-va-the-nao`, `chon-lop-theo-di-pho-hay-cao-toc` and `cong-nghe-foam-giam-on-lop-xe`. Existing slugs, taxonomy, covers and unique body collage paths were preserved; no image assets or templates changed.
- Production editorial depth count is now **36/46**; the formal backlog contains **10** articles. The oil standards correction in batch 4 is not double-counted.
- Batch 6 PR #17 merged and deployed on `3f4f30d890d82d2094124d336bcd74dc486d4dc1`; PR CI [51832148241](https://github.com/madmandd/lostproject/actions/runs/51832148241), post-merge LOSTPROJECT CI [51832298808](https://github.com/madmandd/lostproject/actions/runs/51832298808), combined deployment [51832298869](https://github.com/madmandd/lostproject/actions/runs/51832298869) and GitHub Pages [51832297235](https://github.com/madmandd/lostproject/actions/runs/51832297235) all passed. Next working branch: `content/technical-depth-batch-7`.

Use source-specific limits: Michelin, Continental and NHTSA rotation-mileage examples are not a universal Vietnam interval; AWD mismatch limits are vehicle-specific; EU external noise label is not cabin noise; acoustic-foam puncture repair is manufacturer/model-specific.


## Operational update · 28 December 2026 — Google ownership verification and tire social previews

A separate feature branch `feature/google-verification-product-social-preview` prepares LOSTPROJECT for Google Search Console URL-prefix verification and improves product-link sharing previews. Production `main` is not changed until PR review, CI and Pages deployment pass.

### Google Search Console
- `lostproject-site/src/layouts/SiteLayout.astro` includes the supplied HTML verification tag in the shared `<head>`: `zPqkdtQAnCudNmKTeI7jyfAGJVuhfWmzO4_Mu-qHxdc`.
- The uploaded HTML verification file is copied unchanged to `lostproject-site/public/googlea6080f35eff25b09.html`; after deployment it must be reachable at `https://madmandd.github.io/lostproject/googlea6080f35eff25b09.html`.
- The separate `google-site-verification=QY3CToziC7zsJepq-9yzF29T6v-9qPq9GyVnmK3_Ixw` string is DNS TXT format. It cannot be published from a GitHub repository; add it at the DNS provider only if Search Console is verifying a Domain property. Setup is documented in `docs/seo/google-search-console-verification.md`.

### Product social preview
- `lostproject-site/scripts/build-tire-social-previews.py` fetches the v2 R2 product metadata and creates 924 product-specific 1200×630 JPEG files under `public/assets/images/tires/social/{product-id}.jpg`.
- Cards decode the service description: LI is converted to maximum reference load in kg per tyre, SI to its km/h rating, and the card shows radial/bias construction plus Tubeless/XL/Run-flat/PR flags where the source record supports them. The 1200×630 graphic also includes a model-technology badge only when a manufacturer-backed profile matches that product; otherwise it explicitly says the model-specific technology is not yet verified.
- The shared reference file `lostproject-site/src/data/tire-technical-reference.json` is the single source of truth for the load-index (LI) and speed-symbol (SI) tables, used by both the Python social-card generator and Astro product pages. The page and Product JSON-LD expose decoded load/speed ratings, construction, service features and qualified technology notes. Technology profiles may also be gated by exact tire size; the H/L001/EHL1 cross-source profile is restricted to `235/55R19`, the size for which both the service marking and brochure evidence align. It must not be inferred for every product sharing the EHL1 token. LI reference values are populated for indices `0–126`; standard speed symbols and the special `(W)`, `(Y)`, `Z` and `ZR` cases have explicit handling. CI also reports any unresolved LI/SI values and the per-model coverage of manufacturer technology profiles so remaining catalogue gaps are visible rather than silently inferred.
- For the target Bridgestone Ecopia record, the Vietnamese official price list confirms `235/55R19-EHL1-TL-T`, service rating `101V` and Ecopia family. LI 101 maps to 825 kg per tyre at the prescribed inflation pressure; V maps to a 240 km/h speed category under manufacturer service conditions. This is not a recommendation to drive at 240 km/h, nor a promise that the full LI load is available at every rated speed: load derating can apply at higher speeds. The official SKU entry also confirms the TL/tubeless marking for BST000169 if the source library omitted that flag.
- Bridgestone's official Ecopia H/L001 brochure lists 235/55R19 101V and documents Nano Pro-Tech (silica-polymer bond; reduced heat generation), chamfered tread blocks, randomized tread blocks, and a shock-absorbing sidewall design. The Vietnamese price list separately maps the same size/service code to tread code EHL1; public documents do not explicitly state that EHL1 is an alias for the H/L001 trade name, so the page labels these as H/L001 manufacturer-documented technologies aligned by size/service specification rather than an exact EHL1-specific production bill of materials. The brochure's 12% wet-braking result was measured at 225/65R17 102V, not 235/55R19, and is explicitly not transferred to the target size. No source publishes the exact EHL1 compound recipe, silica percentage, belt/ply architecture or full tread design.
- Initial CI run [52239292045](https://github.com/madmandd/lostproject/actions/runs/52239292045) generated all 924 social images and completed the Astro build, but verify-build failed because the SEO generator indexed the root Google verification HTML file as a content route. The SEO generator now excludes that file from canonical/search output, and the sitemap verifier accounts for both the 404 and verification file. Subsequent verifier issues (source variable initialization, canonical treatment of the verification file, stale social-card heading assertion, and exact-SKU Tubeless variable scope) were diagnosed and corrected with dedicated checks. CI run [52244668324](https://github.com/madmandd/lostproject/actions/runs/52244668324) passed all build, verify and Pages staging checks on commit `5f7800a48090150a0a38bf84be69ffb531ea314c`; CI run [52245138711](https://github.com/madmandd/lostproject/actions/runs/52245138711) passed all steps on commit `eeab3ae162873488b5f9e981d2d0ea94edb8176c`; CI run [52246128704](https://github.com/madmandd/lostproject/actions/runs/52246128704) passed after the 41-profile verifier update; CI run [52246544302](https://github.com/madmandd/lostproject/actions/runs/52246544302) passed after the 48-profile verifier update; and latest CI run [52247105296](https://github.com/madmandd/lostproject/actions/runs/52247105296) passed all build, verify and Pages staging checks on commit `3504b29c073780572b4cffc63d89487a38ac56d5`. The latest run generated 924 unique 1200×630 cards, with 841 decoded product photos and 83 safe neutral illustrations; LI/SI coverage was 924/924; manufacturer technology profiles matched 698/924 products across 207 model labels, leaving 226 records across 149 model labels for further research.
- The shared technical reference currently contains 53 model/family profiles, each with at least one direct manufacturer or official label/source URL, a source-scoped evidence note and concise social-card highlights. Newer additions include Kumho Crugen Premium KL33 and Solus KL21; Yokohama Geolandar X-CV G058; and Bridgestone Dueler H/T D470 and Dueler H/L D400 Run-Flat. The D400 profile is gated by the `RUNFLAT` marker and is not assigned to ordinary D400 records. The reference also accepts the catalog spelling `Energy XM 2+` as an alias for Michelin Energy XM2+, and Primacy SUV+ is variant-gated by the literal `SUV+` marker so it cannot be assigned to the older Primacy SUV name. Successful CI run [#164](https://github.com/madmandd/lostproject/actions/runs/52247105296) measured coverage at 698/924 product records (75.5%) across 207 model labels; 226 records across 149 model labels still require manufacturer technology research. LI/SI tables cover all 924 product records that contain ratings. The same run generated 924 unique 1200×630 JPEG social cards: 841 used a decoded product photo and 83 used safe neutral illustrations.
- The generator prefers filenames carrying the product's own SKU. Records already marked for review, the confirmed Kumho KUH2267913 and Michelin MCL384716 gallery conflicts, both suspected swapped Kumho KUH2285693 TA51a/Solus galleries, and the two Firestone records ambiguously classified under Bridgestone (`BST000010`, `BST000040`) receive a neutral tire illustration with an explicit image-review label instead of a potentially wrong product photo. The full image audit remains in PR #35; visual inspection of all 6,235 source photos is still an open task. The renderer now counts actual downloaded-and-decoded product photos versus neutral illustration fallbacks in its CI output; a successful download alone does not count as a photo if Pillow cannot decode it.
- Product detail routes point `og:image` and `twitter:image` to the dedicated JPEG, with `image/jpeg`, 1200×630 and descriptive alt text. The public gallery and Product JSON-LD image list remain unchanged.
- Both `.github/workflows/lostproject-ci.yml` and `.github/workflows/pages.yml` run the generator before Astro build. `verify-build.mjs` checks the supplied Google tag/file and the BST000169 product preview route/image metadata.

The requested product record is `bridgestone-bst000169-e07af406`: Bridgestone Ecopia EHL1, 235/55 R19, 101V, SKU BST000169, seven reference images. Use its dedicated card for Facebook/LinkedIn sharing once this branch is deployed. After deployment, run the URL through Meta Sharing Debugger and use “Scrape Again” to refresh cached metadata. Existing Facebook posts may retain their old attachment preview.

### Validation gate
Do not claim Google ownership verified until the user clicks Verify in Search Console for the exact property. Do not claim the Facebook preview is live until PR CI, Pages deployment and a fresh Meta Sharing Debugger scrape are successful.
