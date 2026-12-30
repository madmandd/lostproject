> **Vietnamese-first Autocare localization + paint thickness guide — 30 December 2026:** This batch revises the four existing published Autocare guides so titles, summaries, tags, headings, tables, body prose, image alt text, captions and claim summaries use Vietnamese-first terminology. Official standard titles, product names, manufacturers, model names and bibliographic source titles remain exact; routine workshop jargon is replaced with Vietnamese. A new P0 Autocare article, `do-do-day-son-o-to-thep-nhom-nhua`, covers magnetic measurement on steel, eddy-current measurement on aluminum and the limits of ultrasonic measurement on plastic; it separates total coating thickness from individual paint layers and warns that a single reading is not proof of repaint or accident history. The article uses one distinct CC BY-SA 4.0 cover and a three-photo local collage whose authors, source pages and CC BY/CC BY-SA licenses are recorded per asset. CI, photo asset sync and Pages verification are required before release. This batch increases published Knowledge inventory from 51 to 52; it localizes the four existing Autocare articles only, not every Tires/Maintenance article. Editorial standard v2.2 establishes Vietnamese-first terminology as a publication gate.

> **Autocare Knowledge — organic contamination on paint, 30 December 2026:** PR [#54](https://github.com/madmandd/lostproject/pull/54) was squash-merged to `main` as `5ca5d03e51767e67ffa6b073d8dfee7b0fe22e5b`. The new published route is `/bai-viet/phan-chim-xac-con-trung-nhua-cay-xu-ly-son/`. The article separates bird droppings, insect residue and tree resin; distinguishes removable contamination from staining/clearcoat etching; and gives a cautious cleaning sequence with limits for matte paint, PPF, wraps and recently refinished surfaces. Its six claim-scoped sources include Mercedes-Benz Vito owner guidance, Kia matte-paint technical instructions, PPG, Nexa Autocolor and two peer-reviewed clearcoat studies. Do not generalize a solvent listed in one vehicle manual to other vehicles or coatings. The article uses a unique cover, three-photo local 1600×900 collage and dedicated 1200×630 social preview. Four Wikimedia Commons photographs are individually attributed under CC BY/CC BY-SA; source page, license and license URL are recorded. PR CI [run 52683273797](https://github.com/madmandd/lostproject/actions/runs/52683273797), main CI [run 52683645829](https://github.com/madmandd/lostproject/actions/runs/52683645829), asset-sync [run 52683645720](https://github.com/madmandd/lostproject/actions/runs/52683645720) and GitHub Pages deployment [run 52683646103](https://github.com/madmandd/lostproject/actions/runs/52683646103) all completed successfully. Asset-sync committed the optimized images, collage and social preview on main SHA `27e90f80ef28de068df8e9a2d097a6906b86f14f`.

> **Admin page-view analytics dashboard — 29 December 2026:** PR [#47](https://github.com/madmandd/lostproject/pull/47) was squash-merged to main as `f0dcb671a30efeb2b2625242e88045709ad12275`. Main CI [run 52561204654](https://github.com/madmandd/lostproject/actions/runs/52561204654) passed; GitHub Pages production deployment [run 52561204746](https://github.com/madmandd/lostproject/actions/runs/52561204746) succeeded. The published route is `/admin/analytics/`, marked `noindex,nofollow`; it provides 7/30/90/365-day filters, daily page-view trend, aggregate totals, top routes and referring hosts. The page-view dashboard route is excluded from its own page-view collection. Worker `lostproject-analytics` was updated through the Cloudflare API to add the read-only `GET /v1/admin/summary` endpoint. Its D1 binding `DB` remains attached to database `lostproject-analytics`; workers.dev remains enabled and previews disabled. **Operational blocker:** the Worker has no `ANALYTICS_ADMIN_TOKEN` secret yet. Add a secret with that exact name in Cloudflare Dashboard → Workers & Pages → `lostproject-analytics` → Settings → Variables and Secrets → Add → Type: Secret → Deploy. The same value must be entered on the dashboard login form. Do not put the value in Git, site HTML, a URL or browser storage. Until that secret is installed, the admin API returns `admin_auth_not_configured` and the dashboard cannot authenticate. D1 currently has zero aggregate rows and zero views; this is expected until site visitors explicitly opt in, and no synthetic traffic was added. Dashboard data remains page views, not unique people or sessions. The dashboard route's generated HTML and compiled CSS were inspected in Pages artifact `18161402166`: noindex metadata, password login, API endpoint and dashboard CSS were present; no credential was embedded.

> **Site-wide page-view analytics — 29 December 2026, PR #45:** Implemented a shared, opt-in page-view tracker in `SiteLayout.astro`; every generated HTML page (including the 924 tire product pages and published Knowledge pages) receives the collector endpoint and consent UI. Client-side Astro navigation is tracked via `astro:page-load`; hard reloads are tracked once; legacy noindex/meta-refresh aliases are skipped to avoid duplicate redirect views. Visitors can choose “Cho phép thống kê” or “Không tham gia”; the footer exposes “Tùy chọn thống kê” so the choice can be changed later. Events are sent only after opt-in. The Cloudflare Worker `lostproject-analytics` is deployed to `lostproject-analytics.madmandtt.workers.dev`, with D1 binding `DB`; workers.dev is enabled. D1 database `lostproject-analytics` was created in APAC (UUID `fd40c26e-1bd0-4155-ad8b-17e3c690955a`) and contains `page_view_daily` plus day/page/referrer indexes. It stores one aggregate row per Vietnam-calendar day + page path + referrer host; fields are page title, aggregate views and latest UTC timestamp. No visitor/session ID, IP or User-Agent is stored in D1; no full referrer URL, query string or fragment is sent. The database currently has zero page-view rows because site tracking has not yet been deployed and requires opt-in. This is page-view measurement, not unique visitor/session measurement. D1 has no automated retention cleanup yet. The client consent preference is device-local; it is not an identity-verified server-side consent receipt, so legal review is required before commercial profiling, advertising use or joining with identified customer data. Cloudflare API deployment and D1 binding were verified; public Worker health endpoint was not independently reachable from the current external fetch environment. PR [#45](https://github.com/madmandd/lostproject/pull/45) adds 53 site build checks; CI [run 52554271625](https://github.com/madmandd/lostproject/actions/runs/52554271625) passed. Dashboard is intentionally not built in this batch; README includes SQL examples for future aggregation by day, route and referrer.

> **JDM orange Facebook preview + hotline release — 29 December 2026, PR #44:** PR [#44](https://github.com/madmandd/lostproject/pull/44) was squash-merged as `dc032f266a28521573a3d97befaf233760abcb84`. The product OG/Twitter preview renderer now uses a graphite + technical orange palette, with the original product image framed at native aspect ratio, a compact model/size/LI-SI hierarchy, an orange-accented reference-price module, source/snapshot date, source stock status and a high-visibility contact CTA showing **0877 950 877**. Number is rendered on every tire product preview; product phone CTA does not alter product or R2 records. The price remains limited to a unique OTOTA full match (brand + model + size + LI/SI); otherwise the card says LIÊN HỆ. PR CI [run 52549149101](https://github.com/madmandd/lostproject/actions/runs/52549149101) passed 48 checks; post-merge CI [run 52549726703](https://github.com/madmandd/lostproject/actions/runs/52549726703) passed and GitHub Pages deployment [run 52549726331](https://github.com/madmandd/lostproject/actions/runs/52549726331) succeeded. The published Pages artifact was visually inspected for Michelin Latitude Tour HP 255/50R19 107H (8,525,000 VND snapshot) and Bridgestone Alenza AL01 255/50R20 109V (5,250,000 VND snapshot); both show source, date, stock and the supplied hotline. Renderer: `lostproject-site/scripts/build-product-social-previews.py`; all 924 JPEGs are generated at build time, not committed as binary assets.

> **Product social-card art direction release — 29 December 2026, PRs #42–#43:** After the first price-bearing artwork release, two design passes refined the 924 product cards. PR [#42](https://github.com/madmandd/lostproject/pull/42) (squash commit `c287de3f748dadb5591cb7ad76e10b35120ebe42`) separated the model title from size/LI/SI/SKU and introduced a lighter editorial information panel with a dedicated dark price module. PR [#43](https://github.com/madmandd/lostproject/pull/43) (squash commit `f4df6d181429dba07a8099d2dc8a9808c39f1362`) corrected the remaining crop issue: each exact supplier product image is now shown in a framed, native-aspect-ratio area; a blurred, low-contrast extension fills the surrounding photo zone. The original source image's watermarks and embedded catalogue lettering are preserved and no longer cut off at the price-panel edge. Model heading, SKU, size, LI/SI chips, price, price source/snapshot date and stock badge remain separately legible. PR #42 CI [run 52499512391](https://github.com/madmandd/lostproject/actions/runs/52499512391) passed; its main CI [run 52499877242](https://github.com/madmandd/lostproject/actions/runs/52499877242) and Pages deploy [run 52499877228](https://github.com/madmandd/lostproject/actions/runs/52499877228) passed. PR #43 CI [run 52500601383](https://github.com/madmandd/lostproject/actions/runs/52500601383) passed; main CI [run 52501000269](https://github.com/madmandd/lostproject/actions/runs/52501000269) and Pages deploy [run 52501000200](https://github.com/madmandd/lostproject/actions/runs/52501000200) passed. Final Pages artifact was inspected for both Michelin Latitude Tour HP 255/50R19 107H and Bridgestone Alenza AL01 255/50R20 109V. The price on each card remains a source-snapshot reference, not a guaranteed final retail quote. Renderer: `lostproject-site/scripts/build-product-social-previews.py`; the 924 JPEGs are generated at build time, not committed as binaries.

> **Product social-preview price artwork — 29 December 2026, PR #41:** PR [#41 — Show product price directly in Facebook preview images](https://github.com/madmandd/lostproject/pull/41) was squash-merged to `main` as `43d929321cb2aebae2fe992451c8bb376fa013ec`. Post-merge main CI [run 52462841621](https://github.com/madmandd/lostproject/actions/runs/52462841621) passed and GitHub Pages deployment [run 52462841572](https://github.com/madmandd/lostproject/actions/runs/52462841572) completed successfully. Every one of the 924 tire detail pages now points Open Graph and Twitter metadata to its own 1200×630 JPEG at `assets/images/social-products/{product-slug}.jpg` in the Pages build output. The generator uses the page's server-rendered, unique OTOTA brand + model + full size + LI/SI price match and the exact product's primary R2 photo; price, supplier name, snapshot date and source stock status are rendered directly in a LOSTPROJECT-branded right-side panel. The price label is “GIÁ BÁN THAM KHẢO / 1 LỐP”; unmatched products display “LIÊN HỆ” instead of an inferred amount. Supplier photo watermarks are preserved. The final PR CI logged **924 exact product photos and 0 generic fallbacks**; build verification passed 47 checks with zero broken internal links. Confirmed Alenza SKU `BST000188` preview shows `5.250.000 đ`, source OTOTA, snapshot 28/12/2026 and the snapshot's in-stock status. Preview rendering script: `lostproject-site/scripts/build-product-social-previews.py`; generated images are created at build time and are not stored as 924 binary files in Git.

> **Production release — 29 December 2026, tire specifications / manufacturing batch (supersedes earlier pending-merge notes below):** PR [#39](https://github.com/madmandd/lostproject/pull/39) was squash-merged to `main` as `736635e51cca1a97f503c0ed646c36ac7215e3eb`. Final PR-head CI [run 52460656172](https://github.com/madmandd/lostproject/actions/runs/52460656172) passed on `7e9588ecc949ffd5846258293d481b63ac6ab3d7`; post-merge main CI [run 52460860192](https://github.com/madmandd/lostproject/actions/runs/52460860192) passed. GitHub Pages production deployment [run 52460860267](https://github.com/madmandd/lostproject/actions/runs/52460860267) completed successfully. Image asset-sync [run 52460860210](https://github.com/madmandd/lostproject/actions/runs/52460860210) completed successfully and committed the optimized local image library as `ed7d0f685a064062ec9a04cdc33d845bd4a7bdb3`; the successful Pages run built the new manufacturing article's cover/body collage/social preview as part of the deployment. PR #39 is closed/merged; production is deployed. Its scope includes 95 source-backed model/family profiles, 41 deep engineering dossiers and 882/924 R2 products matched safely (42 retained as unverified with SKU-level reasons), LI/SI decoding and warnings, the tire manufacturing Knowledge article with reciprocal product links, Facebook share/copy controls across 924 detail pages, and Bridgestone Alenza AL01 exact-SKU evidence for `BST000188`. The product detail template uses only the unique exact-match OTOTA supplier-price result for its displayed price and social title/description; unmatched or ambiguous products remain unpriced, with no inferred price. R2 source records remain unchanged. Refresh the exact product URL once in [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) when a cached Facebook preview still shows the previous title/description.

> **Product sharing and Bridgestone Alenza SKU research — 29 December 2026, Batch 2:** Restored a direct Facebook sharer link and copy-canonical-link action to the shared tire product detail template; the same actions are intended on all 924 product routes. The page already retained Open Graph/Twitter preview metadata; the new controls do not post automatically. Expanded Alenza AL01 evidence for exact R2 SKU `BST000188` / `255/50R20 109V` using Bridgestone Japan product code `PSR14928`, Bridgestone Australia exact-size listing and Bridgestone Vietnam's Q1 2026 AL01 catalogue. Exact-SKU fields include XL, Tubeless, Rim Guard, asymmetric/non-directional tread, 764 mm OD, 260 mm section width, 8-inch standard rim and Japan-market labels; six manufacturer-described engineering mechanisms are scoped to this SKU only. Raw R2 records remain unchanged; no manufacturing country, compound recipe, test score or fitment approval is invented. Full audit: `docs/tire-library/tire-specification-audit.md`. Final batch CI [run 52459899637](https://github.com/madmandd/lostproject/actions/runs/52459899637) passed on code/docs commit `ffe438648d865e409e95c6f42eb7c0126384de4e`, including the 924-route Facebook-share assertion, exact-SKU Alenza assertions, static build, generated-site verification and combined Pages staging. PR #39 remains open; no merge or deployment. Continue tire work; do not start Autocare yet.

> **Tire specifications audit — 29 December 2026, Batch 1:** PR #39 branch `feat/tire-specs-manufacturing-knowledge` now validates Load Index and Speed Symbol values against the reference tables instead of treating non-empty fields as automatically valid. Product pages expose separate missing/unrecognized states for LI and SI; invalid values are not inferred from size or model identity. XL, Run-flat and Tubeless are labelled as flags recorded in the R2 source, while exact-SKU Tubeless evidence is separated and source conflicts are surfaced. Ply Rating is explicitly not equated with the physical number of carcass plies. Added `docs/tire-library/tire-specification-audit.md`, claim-scoped reference links on the product page and CI assertions for the new status contract. Code head `6e617cf413ac789c7ebfa99e424c1ab271d167e5`; PR CI run [52459006200](https://github.com/madmandd/lostproject/actions/runs/52459006200) passed build, generated-site verification and combined Pages staging. PR #39 remains open; no merge or production deployment was performed. Continue with the Tire Specs and Tire Technology work; do not start the Autocare route until the tyre exit criteria are met.

> **Tire route completion snapshot — 29 December 2026 (supersedes the earlier 87/37 note immediately below):** Branch feat/tire-specs-manufacturing-knowledge / PR #39 now contains **95 source-backed model/family profiles, 41 deep engineering dossiers and 882/924 exact R2 product matches (95.3%)**. The 882 matched product records comprise 265 with deep mechanism dossiers, 120 with scoped test evidence and 617 with basic model/family dossiers. Per-brand match totals: BFGoodrich 7/7, Bridgestone 113/127, Goodyear 2/2, Kumho 251/253, Michelin 339/345, Marshal 40/40, Yokohama 130/150. The remaining 42 product records are documented in docs/tire-library/technology-coverage-audit.md with SKU-level reasons and must remain unverified until exact source data is available. Live R2 separately has 54 records missing LI/SI, 80 review-required products, 10 missing SKUs, 16 SKU-collision records and 8 ambiguous-brand records; these categories overlap. LI/SI omissions are visibly flagged on detail pages and are not inferred from nominal size. The manufacturing Knowledge article, reciprocal product/article links, unique cover/body/social assets, image manifest and download workflows are included. Latest verification code asserts these counts and all 924 generated product pages. CI must be rerun after the latest profile/doc/verifier updates; do not call the PR release-ready until that run passes. PR #39 remains open, not merged and not deployed. Production main is unchanged. Do not start the Autocare route until PR #39 has a passing final CI and the tyre-route exit criteria are met. See docs/tire-library/README.md and docs/tire-library/technology-coverage-audit.md.

> **Tire specification decoding and manufacturing Knowledge — 29 December 2026:** Working branch \`feat/tire-specs-manufacturing-knowledge\` is based on the route-migration production main commit \`05de7cf192e339afd7c4ef68479993b6e7f4465f\`. It copies the existing source-backed tire engineering reference (87 model/family profiles; 37 deep engineering dossiers) into \`lostproject-site/src/data/tire-technical-reference.json\`, then integrates LI-to-kg and SI-to-km/h decoding, nominal size geometry, exact brand/model/variant/size matching and model dossier rendering into the 924 static product detail pages. JSON-LD Product additional properties omit unavailable values; no missing compound, ply, belt, origin or test data is invented. New Knowledge article: \`/bai-viet/quy-trinh-che-tao-lop-o-to-tu-cao-su-den-luu-hoa/\`, with seven claim-scoped technical sources, the new \`manufacturing\` topic group, its own cover and distinct in-body collage; the four image sources are mapped, registered and included in the asset-sync, CI and Pages download workflows. Product pages link to the manufacturing and size-decoding articles; the manufacturing article links back to the catalogue, an example product and existing tire engineering articles; the foam, SL/XL and size guide articles link back to the manufacturing guide. The article's industrial photos are illustrative only, not presented as a verified tire factory or branded production line. Build/CI and SEO validation are pending; this branch is **not merged or deployed**, and production main remains unchanged. See \`docs/tire-library/README.md\` → “Technical specification and model technology layer” for the scope and evidence controls.

> **Vietnamese public-route migration — 29 December 2026:** Implementation is isolated on branch `feature/vietnamese-public-routes`, based on production `main` SHA `6f4cfe0cd7521af40d4ef7bc2a9844fe9bbd80ed`. The migration localizes public section, tyre, brand, service, Knowledge category, search, about, contact and policy routes. Existing article slugs, tyre product slugs, brand identifiers and internal taxonomy keys remain stable. English URLs are preserved as static compatibility pages with `noindex,follow`, canonical links to their Vietnamese replacements and immediate meta-refresh. **These are not HTTP 301/308 responses:** GitHub Pages serves static files and cannot issue per-route server redirects in this setup. The SEO generator excludes noindex aliases from sitemap and search index. The migration branch is not production; do not describe new URLs as live until PR CI, merge and a successful Pages deployment are verified. PR #36 (tyre research) remains a separate, open change and must not be merged as part of this route task.

> **GitHub Pages recovery — 29 December 2026:** Repository metadata now reports `has_pages: true` after Pages was re-enabled in repository Settings. The latest successful production deployment before this recovery was `Deploy LOSTPROJECT with TIRE HUB archive` on `main` commit `ac386cad362c4b5c286e62d74520364694fc095a` (Actions run `52282482642`, completed 28 December 2026). Re-enabling Pages did not itself create a new deployment, so a documentation-only commit on `main` is being used to trigger the existing `.github/workflows/pages.yml` workflow and redeploy the unchanged production site. PR #36 and its tire-research changes remain separate and are not merged by this recovery action. Confirm the resulting Pages workflow and deployment run before declaring the site live.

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
