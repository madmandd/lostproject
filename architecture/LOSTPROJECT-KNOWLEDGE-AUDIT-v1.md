> **Vietnamese-first Autocare localization + paint thickness guide — 30 December 2026:** This batch revises the four existing published Autocare guides so titles, summaries, tags, headings, tables, body prose, image alt text, captions and claim summaries use Vietnamese-first terminology. Official standard titles, product names, manufacturers, model names and bibliographic source titles remain exact; routine workshop jargon is replaced with Vietnamese. A new P0 Autocare article, `do-do-day-son-o-to-thep-nhom-nhua`, covers magnetic measurement on steel, eddy-current measurement on aluminum and the limits of ultrasonic measurement on plastic; it separates total coating thickness from individual paint layers and warns that a single reading is not proof of repaint or accident history. The article uses one distinct CC BY-SA 4.0 cover and a three-photo local collage whose authors, source pages and CC BY/CC BY-SA licenses are recorded per asset. CI, photo asset sync and Pages verification are required before release. This batch increases published Knowledge inventory from 51 to 52; it localizes the four existing Autocare articles only, not every Tires/Maintenance article. Editorial standard v2.2 establishes Vietnamese-first terminology as a publication gate.

> **Production correction — 30 December 2026, Autocare batch 10:** PR [#54 — organic contamination on paint](https://github.com/madmandd/lostproject/pull/54) merged as `5ca5d03e51767e67ffa6b073d8dfee7b0fe22e5b`. Knowledge now contains 52 published article records, including four Autocare articles. New route: `/bai-viet/phan-chim-xac-con-trung-nhua-cay-xu-ly-son/`. The article explains bird-dropping contamination, insect residue and tree resin separately; gives a safe, product-/surface-specific cleaning procedure; and distinguishes residue removal from clearcoat staining/etching. Six claim-scoped references are included (OEM, refinish technical guidance and two peer-reviewed studies). Its cover, 1600×900 body collage and 1200×630 social thumbnail are distinct from previous article assets. Four Commons photographs have per-file CC BY/CC BY-SA attribution and license records. PR CI [52683273797](https://github.com/madmandd/lostproject/actions/runs/52683273797), main CI [52683645829](https://github.com/madmandd/lostproject/actions/runs/52683645829), image-sync [52683645720](https://github.com/madmandd/lostproject/actions/runs/52683645720) and Pages deploy [52683646103](https://github.com/madmandd/lostproject/actions/runs/52683646103) succeeded. The final generated assets are committed on main SHA `27e90f80ef28de068df8e9a2d097a6906b86f14f`. The 39/46 legacy rewrite tally remains separate from additive Autocare articles; seven existing tyre comparison rewrites remain in the audit backlog.

> **Production correction — 26 December 2026, after Autocare batch 9:** PR #22, [Autocare batch 9: diagnose mineral water spots and clearcoat etching](https://github.com/madmandd/lostproject/pull/22), merged as `88d17692332977317ed90102002fa690471f5039`. Asset-sync committed four unique source photographs, the article's 1600×900 local body collage and dedicated 1200×630 social preview as `67f9f49a4681823500811bc94f71ef618923945c`; this is the latest verified production main SHA. Production Knowledge now has **49 published articles: 38 Tires, 8 Maintenance, 3 Autocare; 0 Projects**. The 39/46 legacy substantive depth rewrites remain complete, with seven tyre comparisons still in that backlog; all three Autocare articles are additive and are not counted as rewrites of the 46-article legacy set. PR CI [51843472586](https://github.com/madmandd/lostproject/actions/runs/51843472586), main CI [51843619489](https://github.com/madmandd/lostproject/actions/runs/51843619489), image-sync build/verify [51843619458](https://github.com/madmandd/lostproject/actions/runs/51843619458), combined LOSTPROJECT/TIRE HUB deployment [51843619472](https://github.com/madmandd/lostproject/actions/runs/51843619472), and final GitHub Pages deployment on the image-backed main SHA [51843708146](https://github.com/madmandd/lostproject/actions/runs/51843708146) all completed successfully. The new route is `/bai-viet/water-spot-can-khoang-vs-clearcoat-etching/`; all six image outputs are present in the main Git tree. The article is a separate Autocare/paint guide and does not replace either washing article. Continue the remaining tyre comparisons alongside Autocare.



> **Operational correction — 26 December 2026, batch 7 in progress:** Production main is 3f4f30d890d82d2094124d336bcd74dc486d4dc1 after PR #17. Production has 46 published articles: 38 Tires, 8 Maintenance, 0 Autocare, 0 Projects. Substantive depth rewrites stand at 39/46; seven tyre comparisons remain. Batch 7 adds the first Autocare article, rua-xe-dung-quy-trinh-tranh-xuoc-son, with a dedicated local cover, unique three-photo body collage and generated social preview. This work remains pending PR/CI/merge/deployment until verified. Future articles must use image assets unique to that article, including a cover distinct from its body collage and a dedicated social thumbnail.

# LOSTPROJECT — Knowledge audit and rewrite log

> **Current status correction — 26 December 2026:** PR #12 (batch 2) and PR #13 (batch 3) were merged into `main` on 25 December 2026. Current production contains 46 published articles: 38 Tires and 8 Maintenance; Autocare and Projects remain at zero. Batches 1–3 account for 30/46 substantive rewrites; 16 articles remain for staged depth audit. Latest verified application-code baseline before documentation-only PR #14: `1e95d539a21050572cac6a89aae77c518a0749c0`. PR #14 merged as docs-only commit `af713f7ec68e03bc3f32d776f20cf8da7ede5c8a`; it did not change site code or assets. CI, combined deployment and Pages succeeded on the application-code baseline; the Pages build/deployment after PR #14 also succeeded (run 51821851872). This correction supersedes any historic sentence in this audit that describes batch 2 or batch 3 as pending.


Version 1.0 · 23 December 2026

## Re-audit snapshot · 25 December 2026

This current snapshot supersedes the historical seven-article baseline below.

- **Published articles at the original 25 December audit snapshot:** 46 total — 38 tyre articles and 8 maintenance articles. See the production correction at the top for current 48-article inventory.
- **New articles in this revision:** 11 across the two latest content batches — six tyre-service/inspection guides and five technical guides covering dyno measurement, ECU remapping, exhaust architecture, muffler design, and the 2027 emissions-inspection timeline.
- **In-body visuals at the original 25 December audit snapshot:** 46/46 published articles included one unique, local, article-specific three-photo documentary collage in the article body, separate from the cover. The production correction at the top records the current 48-article mapping and image register.
- **Image source handling:** photographs are downloaded to the repository by the image-sync workflow and are not hotlinked at runtime. Captions identify stock photographs as illustrative, not evidence of LOSTPROJECT customer work.
- **Publication gate:** the build validator requires at least three claim-scoped references per published article, one local in-body image with non-empty alt text and caption, distinct cover and body paths, no repeated body-image path, and existing built assets.
- **Audit result:** the initial 35 published articles had no inline body figure. This has been remediated. Existing article slugs were preserved; the two subsequent batches added eleven stable slugs. The existing taxonomy, search index, archive and related-article generation remain data-driven.

### Newly published articles

| Topic | Slug |
|---|---|
| Dyno, WHP/BHP and reading the power curve | `do-cong-suat-o-to-whp-bhp-dyno` |
| ECU remapping and Stage 1 validation | `remap-ecu-stage-1-quy-trinh-do-kiem` |
| Exhaust-system components and functions | `cau-truc-he-thong-xa-o-to-catalytic-resonator-muffler` |
| Muffler acoustic design and fabrication QA | `thiet-ke-che-tao-bau-giam-thanh-o-to` |
| 2027 in-use emissions inspection and exhaust checks | `kiem-dinh-khi-thai-o-to-2027-he-thong-xa` |
| Proper tyre puncture repair | `va-lop-o-to-dung-quy-trinh` |
| Wheel balancing vs wheel alignment | `can-bang-dong-va-can-chinh-goc-dat-banh` |
| TPMS after tyre replacement | `tpms-sau-khi-thay-lop` |
| Directional vs asymmetric mounting | `lop-directional-va-asymmetric-lap-dung-chieu` |
| New tyre handover checklist | `kiem-tra-lop-moi-truoc-khi-lap` |
| Checks after hitting a pothole | `sau-khi-sap-o-ga-can-kiem-tra-gi` |

## Scope

Audited every Markdown article with `status: published` in `lostproject-site/src/content/articles/`. At the start of this revision there were seven articles: four about tyres and three about maintenance. All seven have been rewritten in place, preserving their slugs and URLs.

The aim was not to increase article length. It was to separate overlapping search intent, add concrete verification steps, distinguish general principles from vehicle-specific specifications, and map technical claims to primary or accountable technical sources.

## Article-by-article audit

| Article | Audit finding | Rewrite action |
|---|---|---|
| Lốp đắt tiền có đáng tiền? | Earlier version repeated general advice that price is not proof. It did not give readers a method to compare evidence. | Added a practical comparison order: fitment first, wet safety, test method, durability, efficiency/noise, and total installed cost. Used ADAC's 2026 test only as an example with explicit size/transferability limits. |
| Chọn lốp theo thương hiệu hay theo đúng mã sản phẩm? | Overlapped with the expensive-tyre article and treated the brand as the main selection axis. | Repositioned around exact product code, size, load/speed index, OE homologation, test applicability, and seller verification questions. |
| Lốp mòn, lão hóa hay hư hỏng | Earlier version covered TWI and sidewall damage but omitted the date code and meaningful repair boundaries. | Added DOT/TIN date reading, uneven-wear triage, USTMA puncture-repair criteria and explicit US-guideline/local-rule caveats. |
| Bơm lốp bao nhiêu PSI? | Earlier version did not explain the practical limitation of TPMS or hot-pressure readings. | Added the vehicle placard as the authority, cold-check method, three-hour definition, monthly routine, load-specific values and TPMS warning limitations. |
| Chọn dầu động cơ | Earlier version introduced SAE/API/ACEA but did not make the selection sequence actionable enough. | Added the three-layer matching method (SAE, performance category, OEM approval), API gasoline/diesel caveat, top-up guidance and causes that must not be masked by thicker oil. |
| DOT 3/4/5/5.1 | Earlier version was too generic; it omitted the crucial DOT 5 silicone vs DOT 5.1 non-silicone distinction, DOT 4 LV and measurement limits. | Rebuilt from scratch. Added FMVSS 116 minimum values only for grades it specifies, ATE product-specific low-viscosity data, DOT 5/5.1 distinction, OEM-specificity and test-method caveats. |
| Chọn nước làm mát | Earlier version said colour is not enough but lacked a practical coolant selection process and leaned on generic intervals. | Added manufacturer approval/specification lookup, premix vs concentrate, compatibility checks, leak diagnosis and hot-system safety. Removed universal change interval claims. |

## Engine performance and exhaust content scope

The five new articles create two topic groups: `performance` and `exhaust`, both under the `maintenance` category. They distinguish measurement of engine output, ECU calibration, exhaust after-treatment and noise silencing. The editorial boundary is to explain diagnosis, design, quality control and road-use compliance; not to provide universal tune values, delete emissions controls, defeat OBD monitoring or claim unsupported power gains. Muffler fabrication is framed around drawing control, material traceability, fitment, leak/rattle checks, acoustic performance and pressure verification, with vehicle-specific dimensions left to validated engineering work.

## Publication integrity

- Existing article slugs were preserved. No published URL was intentionally renamed.
- The articles are still marked `published`; the source list is rendered on the article page under “Nguồn tham khảo”.
- Each source entry explains which claim it supports.
- US technical guidance (NHTSA, USTMA, FMVSS 116) is labelled as US guidance/standard where applicable, not presented as Vietnamese law.
- Product datasheet figures are identified as product-specific, not universal DOT/coolant/oil values.
- No universal oil, coolant, brake-fluid or tyre-pressure specification is prescribed.
- The articles advise stopping or seeking inspection where symptoms indicate immediate safety risk.

## Known limits

This is editorial guidance, not vehicle-specific service information. Before publishing any article with a particular torque, fluid capacity, pressure, interval, fitment, legal threshold or repair instruction, the editor must identify the exact vehicle/engine/market and check the original manufacturer service information. Where this cannot be done, the article must remain general and state its limits.

## Related project documents

- `LOSTPROJECT-EDITORIAL-STANDARDS-v1.md` — source hierarchy, claim discipline, value test and safety rules.
- `LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md` — mandatory Autocare research-depth, evidence, image and publishing workflow.
- `LOSTPROJECT-100-TOPIC-ROADMAP-v1.md` — the 100-topic knowledge and marketing roadmap.
- `LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md` — publication workflow and article frontmatter.
---

## Knowledge discovery and editorial-depth revision · 25 December 2026

This is a focused quality and information-architecture pass requested after review of the published Knowledge experience. It does **not** claim that all 46 articles have been rewritten. The current batch revises ten articles with high reader impact or a clear technical-depth problem; the remaining inventory still requires staged review under Editorial Standard v2.0.

### Issues confirmed in the existing experience

- Article cards exposed multiple tag chips, while the archive and search pages displayed long tag-filter lists inline. Tags competed visually with the article title and summary.
- The article schema already had a featured boolean, but the library did not surface a distinct featured section.
- The card date did not distinguish first publication from a substantive revision.
- A sample audit found many articles with only 450–700 words and few analytical sections. Several technically important articles defined the concept but did not explain the measurement method, competing causes, data interpretation or acceptance criteria.
- A list of generic checks was sometimes presented in place of a diagnostic method. This did not reliably help readers decide what to measure, what a result means or when a conclusion is not justified.

### Information architecture and UI changes

- Added explicit article freshness states: **Mới**, **Đã cập nhật**, and **Bài nền**. First publication and substantive update dates are shown separately where timestamp evidence exists.
- Added a separate editorial **Nội dung nổi bật** shelf, limited to three curated articles rather than applying the featured state broadly.
- Featured selection for this revision:
  - Bơm lốp bao nhiêu PSI? — basic pressure safety reference.
  - Lốp mòn, lão hóa hay hư hỏng — basic tyre condition and replacement reference.
  - Thiết kế bầu giảm thanh ô tô — deeper engineering reference.
- Rebuilt article cards around title, topic group, summary, freshness and publication dates; tags are no longer repeated across each card.
- Archive, article-detail and site-search tag groups are progressive disclosures and remain collapsed until a reader chooses to inspect/filter tags.
- Search indexing continues to use all article tags; hiding tag chips does not remove tag-search functionality.
- Added a dedicated knowledge-status helper so freshness labels use stable date logic and Vietnam-local display.

### Ten article rewrites in this revision

| Article slug | Main depth improvements |
|---|---|
| `do-cong-suat-o-to-whp-bhp-dyno` | Engine dyno vs chassis dyno; inertia vs load-control; WHP/BHP terminology; correction-factor boundaries; graph reading; repeatability and test metadata. |
| `remap-ecu-stage-1-quy-trinh-do-kiem` | Vehicle/ECU baseline; mechanical eligibility; target vs actual logging; fuel, lambda, knock, temperature and transmission context; before/after validation. |
| `cau-truc-he-thong-xa-o-to-catalytic-resonator-muffler` | Functional component map; catalyst/DOC/DPF/SCR and sensor roles; resonator vs muffler; symptom-to-test diagnostic matrix. |
| `thiet-ke-che-tao-bau-giam-thanh-o-to` | Reactive/absorptive principles; TL vs IL vs pressure drop vs pass-by noise; design inputs; simulation; traceable materials; fabrication QA; bench and vehicle validation. |
| `ap-suat-lop-khong-lay-theo-hong-lop` | Correct placard interpretation; front/rear/load conditions; cold pressure; measurement sequence; weather effects; TPMS limitations; stop conditions. |
| `lop-mon-khi-nao-nen-thay` | Multi-point tread measurement; TWI; DOT/TIN; uneven-wear interpretation matrix; structural damage and repair boundaries. |
| `va-lop-o-to-dung-quy-trinh` | Repair zone and size scope; penetration angle; demount inspection; liner/internal damage; stem-plus-patch principle; rejection criteria and repair record. |
| `can-bang-dong-va-can-chinh-goc-dat-banh` | Separates imbalance, Road Force/RFV and alignment; toe/camber/caster; diagnostic matrix; pre-check and measurement sequence. |
| `doc-bai-test-lop-doc-lap-va-quang-cao-hang` | Sample acquisition; anonymisation; reference tyres; repeat runs; test instrumentation; scoring weights; applicability by size and specification. |
| `utqg-vs-nhan-lop-eu` | Accurate scope and meaning of UTQG; treadwear/traction/temperature test limits; EU rolling resistance/wet grip/external noise; no invalid letter or mileage conversion. |

Existing public slugs and article routes were preserved. No new article count was added solely to satisfy a roadmap number. Source lists were expanded and tied to the claims in each article. Technical sources from NHTSA, the European Commission, SAE, ADAC, TCS, Michelin, Continental, Hunter, Bosch, Garrett and other accountable technical organisations are used within their stated jurisdiction or product scope.

### New publication and tagging controls

Editorial Standard v2.0 is now the governing review checklist. It requires the article class, reader decision, mechanism, important variables, verification method, interpretation, decision boundary and explicit uncertainty to be present where relevant.

Taxonomy rules now set a normal target of **3–5 focused tags per article**. Tags must not duplicate category/topic labels, add translation pairs or act as keyword stuffing. The tag system remains available to search, but the UI keeps it secondary to the content itself.

Substantive revisions use updatedAt without changing pubDate. Cosmetic corrections do not qualify as a content update. featured is reserved for a short, explicitly curated selection.

### Remaining scope

This batch revises ten of the 46 currently published articles. The other 36 articles are not being certified as fully depth-audited by this revision. The next pass should prioritise high-impact maintenance/safety/diagnostic topics, then product comparisons and general reference articles. Duplicate search intent, tag synonyms and shallow sections should be consolidated rather than expanded mechanically.

---

## Knowledge editorial depth batch 2 · 25 December 2026

**Working branch:** `improve/knowledge-depth-batch-2`  
**Status:** merged into production in PR #12; main CI and both Pages deployment workflows completed successfully.

The first Knowledge revision (PR #11) addressed the interface and rewrote ten high-impact articles. This second batch extended technical depth across another ten posts. At the time this batch was prepared, the cumulative count after its merge was 20 of 46 published articles, with 26 still requiring staged review. PR #12 and PR #13 subsequently raised the current cumulative total to 30/46. Do not treat a word-count increase as proof of editorial quality.

### Ten articles in batch 2

| Article slug | Main depth improvements |
|---|---|
| `chon-dau-dong-co-khong-chi-nhin-5w30` | SAE J300 vs API/ACEA vs OEM approvals; what each system does and does not define; product verification; top-up and severe-service limits. |
| `dau-phanh-hut-am-va-thoi-diem-thay` | DOT 5 silicone vs DOT 5.1 non-silicone; dry/wet equilibrium reflux boiling points; low-temperature viscosity; ABS/ESC relevance; tester limitations and correct OEM scope. |
| `nuoc-lam-mat-khong-chon-theo-mau` | Coolant inhibitor families; ASTM D3306-21 vs OEM approval; concentrate vs premix; dilution/water quality; falling-level differential diagnosis and hot-system safety. |
| `tpms-sau-khi-thay-lop` | Direct vs indirect architectures; reset/initialization vs sensor-ID relearn vs wheel-location relearn; fault clues; post-fitment acceptance sequence. |
| `hydroplaning-vi-sao-xe-truot-nuoc` | Water-wedge mechanism; speed, water depth, tread, pressure, pavement and vehicle variables; no universal safe-speed formula; recovery and prevention. |
| `thay-hai-lop-moi-lap-o-truc-sau` | Why new tyres are generally rear-fitted on same-size applications; wet-stability/oversteer mechanism; AWD, staggered and OEM exceptions. |
| `standard-load-vs-xl-extra-load` | Load Index versus load capacity; SL/XL; load-pressure relationship; vehicle payload limits; no generic pressure/load conversion. |
| `ky-hieu-oe-homologation-lop-xe` | BMW ★, Mercedes MO, Audi AO, Porsche N and other OE marks; difference between OE development and statutory type approval; exact product-code verification. |
| `lop-directional-va-asymmetric-lap-dung-chieu` | ROTATION versus INSIDE/OUTSIDE; directional, asymmetric and combined patterns; rotation/remount restrictions. |
| `sau-khi-sap-o-ga-can-kiem-tra-gi` | Sidewall bulge and structural rejection; wheel/rim damage, runout, balancing/Road Force, suspension/steering and alignment in a safe diagnostic order. |

### Source and scope corrections

- Brake-fluid minima are attributed specifically to FMVSS 116 in the United States. The tabulated DOT 3/4/5 dry and wet boiling minima are not presented as DOT 5.1 values or Vietnamese law.
- Coolant standard citation updated to ASTM D3306-21, the version listed by ASTM as Active. The text explicitly separates an ASTM performance specification from vehicle-maker approval.
- Coolant examples now include BASF GLYSANTIN technical sheets that identify distinct OAT, hybrid and Si-OAT inhibitor packages, plus an exact Toyota 2022 Camry manual as an illustration only. None is presented as a universal coolant specification.
- USTMA/TIA/Michelin tyre-replacement guidance and US/NHTSA material are labelled as source-jurisdiction guidance, not Vietnamese law.
- Existing slugs, covers and unique in-body figures are retained. No new articles or generic numeric fitment values were introduced.

### Batch 2 editorial QA

All ten revised posts currently have:
- 3–5 tags each;
- at least three claim-scoped source entries;
- an existing unique in-body documentary figure;
- an explicit scope/limitation statement;
- a substantive `updatedAt` value without changing the original `pubDate`;
- no featured flag changes.

The content scan records approximately 765–1,192 words per article, but word count is descriptive only. The acceptance basis is the mechanism, variables, measurement/verification, interpretation, decision boundary and scope in Editorial Standard v2.0.

### Cumulative audit scope

- Published inventory: 46 articles.
- First production rewrite batch: 10 articles, merged in PR #11.
- Second rewrite batch: 10 articles, merged in PR #12.
- Cumulative after batch 2: 20/46 substantially rewritten.
- At the end of batch 2, 26 published articles remained for article-specific depth review; batch 3 then addressed ten of those. Prioritise safety, maintenance, diagnosis and vehicle compatibility before low-impact product overview pieces.

---

## Knowledge editorial depth batch 3 · 25 December 2026

**Working branch:** `improve/knowledge-depth-batch-3`  
**Status:** merged into production in PR #13 on 25 December 2026; main CI and GitHub Pages deployment succeeded.

### Ten additional articles in batch 3

| Article slug | Main depth improvements |
|---|---|
| `doc-thong-so-lop-205-55-r16` | Width, aspect ratio, radial construction, rim diameter, LI/SI; nominal size vs actual envelope; fitment verification and why a tyre-size calculator is not OEM approval. |
| `kiem-tra-lop-moi-truoc-khi-lap` | Eight-point receiving checklist; exact product code, size/load/speed, TIN, sidewall, bead, storage and post-fit acceptance record. |
| `runflat-vs-lop-thuong` | Self-supporting vs support-ring designs, TPMS and OEM fitment, product-specific distance/speed limits, run-flat inspection and repair restrictions. |
| `lo-self-sealing-vs-bo-va-khan-cap` | Integrated sealant vs run-flat vs emergency bottle kit; ContiSeal/Michelin product-specific puncture limits; inspection and structural rejection boundary. |
| `do-bam-duong-uot-vs-luc-can-lan` | Wet grip vs rolling resistance; hysteresis and water evacuation; EU-label scope; why a label grade is not a whole-tyre performance ranking. |
| `kiem-dinh-khi-thai-o-to-2027-he-thong-xa` | Exact 01/01/2027 cohort and geography; QCVN in-use vs Euro new-vehicle type approval; petrol/diesel test groups and a diagnostic preparation sequence. |
| `lop-suv-ht-vs-at` | H/T vs A/T as use-positioning, tread/shoulder/void design trends, noise/road trade-offs, 3PMSF distinction and model-specific fitment. |
| `lop-cao-cap-vs-tam-trung-chi-phi-moi-km` | Cost/km formula based on total installed set cost and actual service distance; test mileage vs field life; safety/comfort/efficiency dimensions. |
| `lop-dat-tien-co-phai-luon-tot-hon` | Value decision independent of price; fitment-first; test methods, scores/weights, use profile, warranty exclusions and when premium pricing is justified. |
| `nhan-do-on-lop-eu-vs-do-on-trong-cabin` | EU external noise measurement vs cabin noise/cavity resonance; air-borne and structure-borne paths; controlled vehicle comparison method. |

### Source and scope discipline

- The 2027 emissions schedule is attributed to the Ministry of Construction announcement and Decision 43/2025/QĐ-TTg. The 01/01/2027 Level 4 change is limited to 2017–2021 manufacture vehicles circulating in Hanoi and HCMC under the published route. QCVN 85:2025/BNNMT is distinguished from new-vehicle Euro type approval.
- Manufacturer run-flat/self-sealing thresholds (including examples of 80 km/80 km/h, 50 miles/50 mph, 5 mm and 6 mm) are explicitly marked as product- and model-specific, not universal specifications.
- The H/T and A/T labels are described as common product/use positioning, not a single legally standardized quality scale.
- ADAC mileage projection is described as a test-method estimate, not a guaranteed real-world life or Vietnamese market average.
- EU external rolling noise is distinguished from cabin noise; the article does not convert label dB into a cabin dB guarantee.
- Existing article slugs and original cover/collage assets were preserved. No fabricated local prices, tyre mileage guarantees or universal vehicle fitment values were added.

### Batch 3 editorial QA target

Each post is expected to pass:
- 3–5 focused tags;
- at least three claim-scoped references;
- one original, unique in-body collage from the established image map;
- a scope/limitation statement;
- substantive `updatedAt` while preserving first `pubDate`;
- no unreviewed featured status.

### Cumulative scope after batch 3 merged

- Production rewrite batches 1–3: 30/46 articles substantially rewritten.
- Batch 3: 10 articles, merged in PR #13.
- Remaining depth audit: 16 articles.

Do not claim that all 46 articles have been fully rewritten. Continue with claim-by-claim review rather than adding words solely to increase article length.


## Autocare workstream start condition · 26 December 2026

Autocare has five controlled topic groups in `lostproject-site/src/data/knowledge-taxonomy.ts` (`washing`, `interior`, `paint`, `protection`, `wheels`) but zero published Knowledge articles at this snapshot. Do not infer that service records or Autocare landing-page copy count as Knowledge articles. Before selecting a new topic, inspect the live article collection and use `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md`. Every Autocare draft must meet Editorial Standard v2.0, pass the duplicate-intent check, include at least three credible claim-scoped source records where available, and follow the current local three-photo collage/social-preview pipeline. The research backlog in that protocol is a set of candidates, not a committed publication schedule.


---

## Technical depth batch 4 · 26 December 2026

**Working branch:** `content/technical-depth-batch-4`  
**Status:** merged into production in [PR #15](https://github.com/madmandd/lostproject/pull/15); CI/build/verify passed in [run 51829580398](https://github.com/madmandd/lostproject/actions/runs/51829580398), and main CI, combined deployment and GitHub Pages passed on merge commit `1e28bda82eb0649869a4f34fa7d0ad16915d3037`.

### Four substantive article updates

| Article slug | Main changes |
|---|---|
| `bao-gia-lop-gia-tron-goi-va-chi-phi-lap` | Expanded quote checklist into a workshop service sequence: vehicle/specification identification, valve and TPMS, safe demount/mount and bead seating, dynamic balancing, wheel fastening to exact OEM torque, pressure setting, TPMS relearn and handover acceptance. Owner-facing sections explain what each billed item means and what evidence to request. |
| `bridgestone-turanza-6-vs-t005a` | Corrected the evidence table to the three accessible Bridgestone internal benchmarks: 8% comfort, up to 8% noise reduction and 14% wet handling at reference size 215/55 R17. Removed the 15% rolling-resistance and 14% tyre-life figures because the accessible official source set in this review did not substantiate those exact percentages. Added test-scope and technician comparison limitations. |
| `michelin-primacy-5-vs-primacy-4-plus` | Added a separate evidence matrix for wet braking, mileage and rolling resistance, naming the commissioning party, test organisation, date, tyre size, vehicle/method and the limits of each result. Clearly labels TÜV SÜD/DEKRA testing as commissioned by Michelin, not as a fully uncommissioned independent comparison. Added a practical workshop inspection sequence and owner decision guide. |
| `chon-dau-dong-co-khong-chi-nhin-5w30` | Current standards correction: API SQ and ILSAC GF-7A/GF-7B, the 0W-16-only scope of GF-7B and the 1 October 2026 obsolescence note for GF-6A/GF-6B in the API guide. Expanded the exact-vehicle/OEM lookup and service-record workflow. The article had already been rewritten in batch 2; this is a standards update, not a fifth article counted against the original 16-item backlog. |

The first three articles above were on the original 16-article outstanding list. After PR #15 merged, the formal backlog moved from 16 to **13 articles**, and the cumulative count of substantially rewritten articles moved from 30/46 to **33/46**. This is an editorial accounting update, not a claim that the remaining 33 have all been re-certified against every current source.

### Editorial Standard v2.1

Added a dual-audience publishing gate:
- Owner-facing explanation: practical answer, plain-language terms, safe owner checks, transparent quote interpretation and escalation boundary.
- Technician-facing workflow: exact vehicle/product identification, OEM reference, equipment and measurement conditions, evidence, interpretation, action and post-work verification.
- Diagnostic separation between observation, hypothesis, discriminating check, finding, action and verification.
- No generic torque, pressure, fluid or service values where the exact vehicle or component changes the specification.
- Final review must confirm that both the non-specialist owner and qualified technician can use the same article for their distinct tasks.

### Evidence and safety notes

- API claims use API's current Motor Oil Guide and API 1509 source set; API SQ/GF-7 is not presented as a universal oil recommendation or as a replacement for OEM approvals.
- Bridgestone percentages remain manufacturer-reported internal benchmark data, not independent test outcomes or universal performance guarantees.
- Michelin test data are shown with the exact available test notes and their scope; actual mileage, braking distance and energy savings must not be promised for a different vehicle.
- USTMA mounting/balancing/torque guidance is identified as a US industry reference, not Vietnamese law and not a replacement for the applicable OEM, tyre, wheel, sensor or equipment instructions.

### Production integrity

- Existing slugs, routes, taxonomy, cover images and unique article collage paths are preserved.
- No article image or social preview asset was changed; the existing image-sync workflow is therefore not required for this content-only batch.
- Build, verifier and PR checks remain the release gate. Do not describe these edits as live until the PR is merged and the required production workflows have passed.


### Remaining article-by-article depth backlog after batch 5

Three of the 13 articles from the previous backlog have now been substantively revised on the working branch `content/technical-depth-batch-5`. Subject to PR acceptance, **10 articles remain**:
1. `bridgestone-turanza-6-vs-potenza-sport`
2. `continental-sportcontact-7-vs-michelin-pilot-sport-5`
3. `continental-uc7-vs-hankook-ventus-prime4`
4. `dung-chon-lop-chi-vi-thuong-hieu`
5. `goodyear-efficientgrip-performance-2-vs-primacy-5`
6. `hankook-ventus-prime4-vs-s1-evo3`
7. `michelin-primacy-5-vs-bridgestone-turanza-6`
8. `michelin-primacy-5-vs-continental-ultracontact-uc7`
9. `michelin-primacy-5-vs-pilot-sport-5`
10. `so-sanh-bon-dong-lop-touring-primacy5-turanza6-uc7-prime4`

## Knowledge technical depth batch 5 · 26 December 2026

**Working branch:** `content/technical-depth-batch-5`  
**Status:** merged and deployed in [PR #16](https://github.com/madmandd/lostproject/pull/16), merge commit `2a9ce5dc6f0bbf4927250ae281c30277bd228a96`. PR CI passed on the latest head in [run 51830324261](https://github.com/madmandd/lostproject/actions/runs/51830324261); post-merge main CI [51831332788](https://github.com/madmandd/lostproject/actions/runs/51831332788), combined deployment [51831332819](https://github.com/madmandd/lostproject/actions/runs/51831332819) and Pages deployment [51831330945](https://github.com/madmandd/lostproject/actions/runs/51831330945) all passed.

| Article slug | Editorial and technical additions |
|---|---|
| `dao-lop-dinh-ky-khi-nao-va-the-nao` | Rotation schedule hierarchy; FWD/RWD/AWD patterns; directional vs asymmetric; staggered/AWD limits; tread-depth measurement; wear interpretation matrix; safe workshop workflow and handover record. Distinguishes manufacturer reference mileages from a universal Vietnam service interval. |
| `chon-lop-theo-di-pho-hay-cao-toc` | Fitment-first filtering; city/highway use profiles; wet/dry grip, handling, external noise, rolling resistance and load/speed requirements; EU label limitations; ADAC 2025 test-weighting example in 225/40 R18; decision matrix for owner and retailer. |
| `cong-nghe-foam-giam-on-lop-xe` | Cavity resonance mechanism; foam vs tread-pattern noise treatment; distinction between cabin noise and EU external-noise label; manufacturer dB claim scope; controlled NVH comparison method; product identification and brand-specific puncture-repair limits. Includes a bounded 2026 SAE E-SUV study example, not generalized to all vehicles. |

### Evidence and interpretation controls

- Rotation guidance uses the current Michelin guide (updated 12 November 2026), Continental guidance (updated 20 August 2026), NHTSA and USTMA. Intervals are clearly marked as source-market references; vehicle-specific OEM instructions take precedence.
- ADAC's 2025 225/40 R18 weighting is an example of how one independent test structures evaluation, not a universal consumer weighting or a result transferable to other sizes.
- EU rolling-noise labels are identified as external pass-by noise, not cabin cavity noise.
- Continental's ContiSilent repair instructions and Michelin's acoustic-tyre repair guidance differ; each is scoped to its own product. No cross-brand repair rule is inferred.
- Existing public slugs, taxonomy, cover images and unique article collage paths are preserved. No image source/map changes are included in this content-only branch.

If this batch is accepted, cumulative substantive rewrites move from **33/46 to 36/46**; the remaining formal backlog moves from **13 to 10**. Do not count the oil-standard correction in batch 4 as an additional article; it was already rewritten in batch 2.


## Batch 5 production verification · 26 December 2026

PR #16 is merged and deployed on main commit `2a9ce5dc6f0bbf4927250ae281c30277bd228a96`. The three article rewrites passed latest-head PR CI (run 51830324261, attempt 2), post-merge LOSTPROJECT CI (51831332788), combined LOSTPROJECT/TIRE HUB deployment (51831332819) and GitHub Pages deployment (51831330945). Cumulative substantive depth rewrites: **36/46**. Formal remaining backlog: **10**. Preserve the source-specific limitations and image rules recorded in the batch 5 section above.


## Knowledge technical depth batch 6 · 26 December 2026

**Working branch:** `content/technical-depth-batch-6`  
**Base production SHA:** `2a9ce5dc6f0bbf4927250ae281c30277bd228a96`  
**Status:** merged and deployed in [PR #17](https://github.com/madmandd/lostproject/pull/17), merge commit `3f4f30d890d82d2094124d336bcd74dc486d4dc1`. PR CI [51832148241], post-merge LOSTPROJECT CI [51832298808], combined deployment [51832298869] and GitHub Pages [51832297235] all passed. Production depth rewrites: **39/46**; formal remaining backlog: **7**.

| Article slug | Editorial and technical additions |
|---|---|
| `goodyear-efficientgrip-performance-2-vs-primacy-5` | Direct ADAC 2026 comparison in 225/50 R17 on Audi A4; tabulated braking, aquaplaning, projected life, abrasion, fuel consumption and external noise; separates ADAC primary results from Tyre Reviews aggregation and manufacturer claims. |
| `michelin-primacy-5-vs-bridgestone-turanza-6` | Direct ADAC 2026 data for the two tested variants; identifies the different speed symbols (98W vs 98Y); compares nine shared test programmes through Tyre Reviews while disclosing commissioned DEKRA wear-test scope and the non-uniform methods. |
| `dung-chon-lop-chi-vi-thuong-hieu` | Fitment-first purchase workflow; load index and pressure nuance across P-metric/metric; speed symbol limitations; SL/XL/HL, Run Flat and OE markings; ADAC test-transfer limits separated from legal/OEM fitment approval. |

### Evidence and interpretation controls

- ADAC 2026 direct values are restricted to the tested 225/50 R17 variants and Audi A4 test vehicle; the 98W vs 98Y difference is disclosed in the Primacy 5/Turanza 6 article.
- Tyre Reviews is used as a secondary cross-test aggregator, not as the original test authority. Its 2024 comparison separates TÜV SÜD measurements (Michelin supplied the Primacy 5; rivals were bought on the market) from a DEKRA wear test commissioned by Michelin. The 2025 DEKRA wear test was also commissioned by Michelin and is not treated as a full safety test.
- ADAC's test-transfer rules are explicitly not presented as vehicle fitment approval. Vehicle manufacturer placard/manual/CoC remains primary.
- USTMA and NHTSA sources are US-market guidance; their general technical principles are not presented as Vietnamese legal requirements.
- Existing public slugs, frontmatter structure, cover assets and unique body-collage paths are preserved. Exactly one existing unique three-photo collage remains per article; no image assets, templates or site code are changed.
- Branch has 3 article rewrites; if accepted and deployed, cumulative substantive depth rewrites would move from 36/46 to 39/46 and the formal backlog from 10 to 7. Do not count these as production until PR CI, merge and post-merge deployment all pass.


## Batch 6 production verification · 26 December 2026

PR #17 is merged and deployed on main commit `3f4f30d890d82d2094124d336bcd74dc486d4dc1`. Latest-head PR CI (run 51832148241), post-merge LOSTPROJECT CI (51832298808), combined LOSTPROJECT/TIRE HUB deployment (51832298869) and GitHub Pages deployment (51832297235) all passed. Cumulative substantive depth rewrites: **39/46**. Formal remaining backlog: **7**.


## Autocare batch 8 — production verification · 26 December 2026

PR #20 is merged and deployed. The article `bot-tuyet-surfactant-ty-le-pha-dwell-time` is an advanced companion to the foundational `rua-xe-dung-quy-trinh-tranh-xuoc-son`; it does not replace or expand the introductory article in place.

The article covers surfactant mechanisms, the difference between foam appearance and soil removal, bottle dilution versus manufacturer-defined panel impact ratio, foam-lance calibration, product-specific pH and dwell-time examples, dry-out risk, material compatibility, chemical safety and owner/technician decision workflows. It separates peer-reviewed cleaning mechanisms from product-specific manufacturer data, and explicitly states that laboratory substrate studies do not constitute head-to-head snow-foam tests on automotive paint.

- [PR #20](https://github.com/madmandd/lostproject/pull/20) merged as `a9f37f9af59cefd4a5f9a3b80b14186360b64d36`.
- PR CI [51842428132](https://github.com/madmandd/lostproject/actions/runs/51842428132), main CI [51842588179](https://github.com/madmandd/lostproject/actions/runs/51842588179), asset-sync [51842588078](https://github.com/madmandd/lostproject/actions/runs/51842588078), combined deployment [51842588066](https://github.com/madmandd/lostproject/actions/runs/51842588066), and final Pages deployment [51842685528](https://github.com/madmandd/lostproject/actions/runs/51842685528) succeeded.
- Latest image-backed main SHA: `27c93f7bbc3cb67b700972cef962d860d0fbed13`.
- Photo map: 48 article mappings; source manifest: 43 registered image assets. The new article has one distinct cover, three unique body-photo sources, one generated local 1600×900 collage and one dedicated 1200×630 social image.
- The seven remaining legacy tyre comparison topics stay open; Autocare is a parallel stream.


## Autocare batch 9 — production verification · 26 December 2026

PR #22 is merged and deployed. The article `water-spot-can-khoang-vs-clearcoat-etching` separates removable mineral deposits, bonded mineral contamination and clearcoat etching. Its owner/technician workflows emphasize inspection and compatibility checks before chemistry, and chemistry before any paint correction. It does not treat every hard-water spot as acid etch and does not present wet sanding as a DIY solution.

- [PR #22](https://github.com/madmandd/lostproject/pull/22) merged as `88d17692332977317ed90102002fa690471f5039`.
- PR CI [51843472586](https://github.com/madmandd/lostproject/actions/runs/51843472586), main CI [51843619489](https://github.com/madmandd/lostproject/actions/runs/51843619489), asset-sync [51843619458](https://github.com/madmandd/lostproject/actions/runs/51843619458), combined deployment [51843619472](https://github.com/madmandd/lostproject/actions/runs/51843619472), and final Pages deployment [51843708146](https://github.com/madmandd/lostproject/actions/runs/51843708146) succeeded.
- Latest image-backed main SHA: `67f9f49a4681823500811bc94f71ef618923945c`.
- Photo map: 49 article mappings and 39 photo keys; source manifest: 47 registered image assets. The new article has a distinct cover, three different body-photo sources, a generated 1600×900 collage and a dedicated 1200×630 social image.
- The seven remaining legacy tyre comparison topics remain open; Autocare continues in parallel.
