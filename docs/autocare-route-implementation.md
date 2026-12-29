# LOSTPROJECT — Autocare route implementation

**Working branch:** \`feat/autocare-route-service-depth\`  
**Production base:** \`main\` at \`05de7cf192e339afd7c4ef68479993b6e7f4465f\`  
**Route:** \`/cham-soc-xe/\`  
**Scope:** Autocare service hub and five information-only service detail pages. This is not the separate CHĂM CHÚT AUTOCARE business identity.

## 1. Route map

| Service | Route |
|---|---|
| Chăm sóc xe landing | \`/cham-soc-xe/\` |
| Rửa xe chi tiết | \`/cham-soc-xe/dich-vu/rua-xe-chi-tiet/\` |
| Vệ sinh nội thất | \`/cham-soc-xe/dich-vu/ve-sinh-noi-that/\` |
| Hiệu chỉnh sơn | \`/cham-soc-xe/dich-vu/hieu-chinh-son/\` |
| Phủ bảo vệ sơn | \`/cham-soc-xe/dich-vu/bao-ve-son/\` |
| Chăm sóc mâm và lốp | \`/cham-soc-xe/dich-vu/cham-soc-mam-va-lop/\` |

Legacy English routes remain compatibility aliases. Do not remove or rename them in this work.

## 2. Landing page information architecture

The hub is no longer only five generic cards. It now includes:
- a concise positioning statement that distinguishes cleaning, correction and surface protection;
- direct navigation to the five service detail pages;
- a five-stage workflow: identify surface, define target, test, intervene only as needed, and verify;
- the three published Autocare Knowledge articles;
- FAQ that states the actual information-only status;
- links to the Autocare Knowledge archive and contact information.

The page emits \`CollectionPage\`, \`BreadcrumbList\` and \`ItemList\` JSON-LD. The item list describes the published service-information routes and Knowledge articles only; it does not create offers or assert that appointments, prices or capacity exist.

## 3. Service detail model

The five Autocare entries in \`lostproject-site/src/data/services.json\` now include:
- \`processStages\`: five ordered reference steps;
- \`prechecks\`: inputs and observations to confirm before work;
- \`qualityChecks\`: observable acceptance/verification points;
- \`stopConditions\`: conditions under which work must pause or be referred;
- \`limitations\`: claim boundaries and non-equivalences;
- \`relatedArticleSlugs\`: only Knowledge articles that match the service intent;
- \`relatedServices\`: neighboring, localized service routes;
- \`references\`: claim-scoped manufacturer/technical documents;
- \`faq\`: brief decision-oriented answers.

Each detail page renders a \`WebPage\` and \`BreadcrumbList\` JSON-LD block, canonical, reference links, related Knowledge articles, related routes and an explicit information-only notice. No provider, price, rating, hours, booking action or stock claim is added.

## 4. Technical guardrails by area

### Rửa xe chi tiết
Differentiate loose particulate, bonded road film, mineral deposits and organic contamination. Keep chemical dilution and dwell time tied to the exact product TDS/label; never turn one foam/shampoo ratio into a universal rule. Do not allow product to dry. Pressure and agitation must respect paint, film edges and sensitive areas.

### Vệ sinh nội thất
Identify the substrate and finish first. Coated leather, aniline leather, vinyl/PU, textile, suede/alcantara, plastics, glass and displays are not interchangeable. XPEL's own cleaner, for example, explicitly excludes fabric and requires a hidden-area test; the service page does not generalize that product to all materials. Do not prescribe universal steam, solvents or wet extraction.

### Hiệu chỉnh sơn
Separate removable contamination, clearcoat defects, clearcoat failure and scratches that reach the color/base layers. Paint gauge choice depends on substrate: magnetic/eddy current on compatible metals and ultrasonic approaches on some non-metal substrates. Many common metal gauges read total coating to the substrate and do not automatically isolate clearcoat. No universal target thickness or safe removal amount is stated. Use test spot and stop when the damage/remaining film cannot be established.

### Phủ bảo vệ sơn
Distinguish wax/sealant, ceramic coating and PPF by material and role. Installation, surface preparation, post-install wash timing and maintenance are product-specific. The 3M PPF guide is not a universal instruction for every film, and XPEL/Ceramic Pro aftercare timing must not be transferred to other products. No hardness claim is converted to scratchproof or stone-chip-proof.

### Chăm sóc mâm và lốp
Identify the wheel finish before selecting chemistry. Ford's wheel-care sheet warns against applying cleaners to hot aluminum wheels and cautions against strong acid/caustic cleaners and abrasives on its described clear-coated wheel finish. The exact vehicle/wheel manual takes precedence. Cleaning does not replace tyre safety inspection; tyre dressing must never be placed on tread or brake friction surfaces.

## 5. Internal-link coverage

| Service page | Related Knowledge |
|---|---|
| Rửa xe chi tiết | Rửa xe đúng quy trình; surfactant/foam; water spot vs clearcoat etching |
| Vệ sinh nội thất | No dedicated published interior-material article yet; route points readers to the Autocare archive and visibly states the topic gap |
| Hiệu chỉnh sơn | Water spot vs clearcoat etching |
| Phủ bảo vệ sơn | Water spot vs clearcoat etching; safe wash process |
| Chăm sóc mâm và lốp | Safe wash process (related cleaning workflow); other wheel-specific Knowledge remains a gap |

Do not link an unrelated article just to increase the number of internal links. The service hub also links all three published Autocare articles.

## 6. Sources used in service-data reference notes

- Koch-Chemie Active Foam — its own dilution/dwell and compatibility warning; not a universal snow-foam formula.
- XPEL Product Care and XPEL Interior Cleaner — film-edge precautions, surface compatibility and fabric exclusion for that named product.
- DeFelsko — automotive paint measurement principles and total-coating versus layer measurement limits.
- PPG — causes and prevention of polishing marks.
- 3M PPF installation guides (including the January 2026 Protection Wrap Film guide) — product-specific substrate preparation and installation constraints.
- XPEL and Ceramic Pro aftercare — examples of different product-specific post-installation wash/cure guidance.
- Ford Performance wheel-cleaning guidance — limits for the specified clear-coated aluminum wheel finish; exact vehicle/wheel manual takes precedence.

## 7. Known content gaps / next research candidates

1. Interior material identification and safe cleaning — highest priority, because Vệ sinh nội thất currently has no dedicated Knowledge article.
2. Bird droppings, insects and tree sap — separate chemical/defect diagnosis from polish.
3. Paint thickness measurement on steel, aluminum and plastic; limits of total-film gauges.
4. Swirl, haze, hologram and deep-scratch diagnosis.
5. Pad/compound selection and test-spot process.
6. Ceramic coating, wax, sealant and PPF comparison/aftercare.
7. Wheel finish and brake-dust decontamination by substrate.

These are backlog candidates. Do not publish automatically; each article must follow the Autocare research protocol, at least three claim-scoped credible sources where available and the local unique-image pipeline.

## 8. Validation

The PR build must confirm:
- all five localized service routes exist and have unique canonical URLs;
- each route has WebPage/Breadcrumb JSON-LD, process, precheck, verification, stop conditions, limitations, references and information-only status;
- all linked service routes and Knowledge articles resolve within the \`/lostproject/\` base path;
- all service images exist locally;
- the Autocare landing has CollectionPage/ItemList and links the three published articles;
- sitemap, canonical, search index and general article/photo integrity checks remain green.

A passing build validates implementation, not the existence of a live business or operational service.


## Knowledge batch 4 — interior material identification · 29 December 2026

New published article:
\`/bai-viet/nhan-dien-vat-lieu-noi-that-o-to-va-ve-sinh-an-toan/\`

The article adds the missing material-identification coverage for the Interior Care service. It distinguishes coated/pigmented leather, semi-aniline/aniline, PU/PVC/vinyl and leatherette, Alcantara/microfibre, suede/nubuck, textiles/headliner, plastics and displays. It explicitly discourages water-drop testing on unknown/porous finishes; material confirmation should start with vehicle/upholstery documentation, manufacturer specification, and a hidden-area compatibility test only where the product instructions allow it.

The article has seven claim-scoped references:
- Alcantara's official cleaning/maintenance instructions;
- a 2024 Buick Envision OEM manual as an example of one vehicle-specific boundary (not a universal OEM rule);
- Koch-Chemie Pol Star technical data sheet (dilution and material scope apply only to that product);
- COLOURLOCK material-identification guide and automotive leather-care guide;
- XPEL Interior Cleaner product page (fabric exclusion and hidden-area test apply only to that product);
- Swissvax material-care FAQ as a supporting classification reference.

A separate cover and three separate body photographs were added to the image source manifest/photo map, with explicit download commands in CI, Pages and asset-sync. The suede-like image is captioned only as visual context; the article does not claim it is verified Alcantara. The interior service page now links to the article, and the Autocare landing lists it automatically in the published-article set.

Autocare Knowledge coverage is now **4 published articles**:
1. Safe exterior wash process
2. Snow-foam surfactant / dilution / dwell-time
3. Water spots vs clearcoat etching
4. Interior material identification and safe cleaning

The next gaps are paint-correction defect diagnosis, PPF/coating versus wax/sealant and wheel-finish/chemical compatibility. Do not link generic or unrelated articles just to make every service card have a Knowledge link.


## Final verification — PR #40, 29 December 2026

Latest verified branch head: \`d3b1185b918a60277ba75bca6e3e80777092959b\`.

GitHub Actions PR CI [run 52459693091](https://github.com/madmandd/lostproject/actions/runs/52459693091) completed successfully:
- 1,964 HTML pages built;
- 1,007 canonical sitemap URLs;
- 1,004 search documents;
- 50 published articles with unique photographic collages and dedicated social previews;
- 206 required file/output checks;
- 39 verification checks;
- zero broken internal links;
- photo collage/social generation, Astro build, verify and combined Pages staging all passed.

The fifth service page, all five localized service canonicals, the Autocare CollectionPage/WebPage structured data, the four Autocare Knowledge article routes and reciprocal Interior Care → material guide link are part of this passing head. PR #40 remains open, unmerged and undeployed. This build verifies a staging artifact only; it does not change the live Pages site.
