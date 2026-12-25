# LOSTPROJECT — Knowledge audit and rewrite log

Version 1.0 · 23 December 2026

## Re-audit snapshot · 25 December 2026

This current snapshot supersedes the historical seven-article baseline below.

- **Published articles:** 46 total — 38 tyre articles and 8 maintenance articles.
- **New articles in this revision:** 11 across the two latest content batches — six tyre-service/inspection guides and five technical guides covering dyno measurement, ECU remapping, exhaust architecture, muffler design, and the 2027 emissions-inspection timeline.
- **In-body visuals (latest state after the 25 December exhaust/performance pass):** 46/46 published articles include exactly one unique, local, article-specific three-photo documentary collage in the article body, separate from the cover. The collages are generated as 1600 × 900 WebP files from three different source photographs per article. The photo map contains 46 valid article entries and 27 source-photo records; the broader image-source manifest contains 35 local asset records.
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
- `LOSTPROJECT-100-TOPIC-ROADMAP-v1.md` — the 100-topic knowledge and marketing roadmap.
- `LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md` — publication workflow and article frontmatter.
