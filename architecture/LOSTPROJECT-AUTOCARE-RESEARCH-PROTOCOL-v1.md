# LOSTPROJECT — Autocare Research & Publishing Protocol v1.0

**Created:** 26 December 2026  
**Applies to:** all new and substantially revised Knowledge articles in category `autocare`.  
**Source of truth:** current `main`, `PROJECT-HANDOFF.md`, Editorial Standard v2.0, Content Update Protocol, Astro schema, taxonomy, photo map, asset register and build verifier.

This file is a mandatory companion to the general editorial standard. It does not replace the repository's implementation or safety rules.

## 1. Mandatory preflight before drafting

For every new article or revision:

1. Read `PROJECT-HANDOFF.md` first. Confirm the current `main` commit and latest successful CI/Pages runs; do not trust the last conversation's snapshot.
2. Read `architecture/LOSTPROJECT-EDITORIAL-STANDARDS-v1.md`, `architecture/LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md`, this protocol, `architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md` and `architecture/LOSTPROJECT-100-TOPIC-ROADMAP-v1.md`.
3. Inspect the current article collection, especially every published `autocare` article, before selecting a topic. Search by reader intent, not just matching words. Merge overlapping intent; do not create near-duplicate URLs.
4. Inspect `lostproject-site/src/content.config.ts`, `lostproject-site/src/data/knowledge-taxonomy.ts`, `lostproject-site/src/pages/bai-viet/[...slug].astro`, `lostproject-site/src/components/ArticleCard.astro`, `lostproject-site/src/layouts/SiteLayout.astro`, the photo map, image source manifest, image-sync workflow, collage generator and `verify-build.mjs` before changing article structure or image handling.
5. Record the reader's decision, article class, scope, likely competing explanations, sources needed and intended image subject before writing prose.

Do not write a draft merely because a topic appears in the roadmap. The roadmap is a backlog, not publication permission.

## 2. Depth standard — required for every article

Use Editorial Standard v2.0's seven-part technical-depth test. The article itself must answer, where relevant:

1. **Decision:** what exact decision or practical problem is being solved?
2. **Mechanism:** what physical, chemical, optical, acoustic or material mechanism explains it?
3. **Variables:** which variables change the outcome (substrate, coating, chemistry, concentration, dilution, pH, temperature, dwell time, humidity, application method, tool, pad, pressure, machine speed, vehicle material and prior repair)?
4. **Verification:** what can be observed or measured, with which tool and under what conditions?
5. **Interpretation:** what does a result support, what does it not prove, and what next check separates competing explanations?
6. **Decision boundary:** when is an owner-safe action reasonable, when should work stop, and when is a trained detailer, paint specialist or vehicle repairer required?
7. **Uncertainty:** what cannot be inferred from the available sources or measurements?

If two or more elements are missing, keep the article in draft, narrow the scope or research further. Do not pad word count or repeat the same advice in several sections.

### Autocare-specific technical controls

- **Washing and chemicals:** distinguish soil types and substrates; explain pre-rinse, pre-wash, contact wash and touchless/rinseless limits. Discuss chemical formulation, dilution, dwell time, temperature and drying before making safety claims. Foam volume, neutral pH or a product label alone does not prove cleaning performance or universal material safety.
- **Paint and correction:** distinguish paint-system total film build from clearcoat thickness. State the measurement technology and substrate limits. A paint-thickness gauge does not automatically measure clearcoat alone or establish remaining correction allowance. Do not prescribe universal micrometre thresholds, machine speeds, pad/compound combinations or a guaranteed number of correction passes.
- **Defects and contamination:** distinguish removable deposits from etching, clearcoat damage, scratches and underlying paint failure. Explain when washing, chemical decontamination, mechanical decontamination, polishing or repainting are different interventions. Do not imply that every defect can safely be polished away.
- **Interior materials:** identify the actual finish/material where possible (coated leather, aniline/semi-aniline leather, coated fabric, textile, vinyl/PVC, PU/synthetic leather, soft-touch plastics, piano-black trim, headliner adhesives, display coatings). Do not infer material from appearance alone; defer to the vehicle manual and component-maker guidance when uncertain. Avoid blanket solvent, steam, extraction or saturation advice.
- **Protection:** distinguish wax, sealant, ceramic coating and PPF by material, mechanism and function. Do not equate marketing hardness labels with glass hardness, scratch-proof performance or impact protection. Durability, cure times, chemical compatibility and aftercare are product-specific.
- **Wheels, tyres and glass:** distinguish painted, clear-coated, polished, anodised and uncoated surfaces; identify brake-dust chemistry, mineral deposits, road film and glass coatings separately. Do not apply one chemical or tool to every finish.
- **Engine bay and electrical zones:** do not give universal water-pressure or steam-cleaning permission. Require exact vehicle-maker precautions, electrical/electronic component scope and a stop boundary; never tell readers to expose connectors, alternators, intake openings or damaged insulation to water.
- **Health, safety and environment:** consult product SDS/TDS, label directions, PPE, ventilation, storage and disposal requirements. Separate Vietnamese legal requirements from foreign guidance and voluntary standards. Do not present US/EU requirements as Vietnamese law.

## 3. Evidence and research method

Use the source hierarchy in Editorial Standard v2.0:

1. Vehicle manufacturer's owner's manual, paint-care guidance, service information and model-specific warnings.
2. Applicable Vietnamese laws, regulations and standards; recognised international standards only within their real scope.
3. Independent testing bodies, peer-reviewed papers and reproducible technical research.
4. Paint, film, abrasive, tool and chemical manufacturers for their own product specifications, compatibility, TDS/SDS and installation instructions.
5. Professional associations and training bodies when their procedures and scope are clear.
6. Forums, social media and individual detailing demonstrations only as leads or clearly labelled experiences, never as sole proof of a general claim.

For maintenance, safety, material compatibility or technical-process claims, include at least **three credible claim-scoped sources where available**. Include the relevant OEM or regulator when a vehicle-specific or legal requirement is involved. Each `sources` entry must name the exact claim it supports. Do not pad the list with unrelated brand homepages.

For comparisons:
- compare the same substrate, surface condition, product class, dilution and application method;
- identify the vehicle/material, test method, equipment, control, environmental conditions and repeated trials where available;
- separate independent measurements from manufacturer claims and subjective finish assessments;
- state when no independent head-to-head evidence exists.

When sources disagree, explain their scope and date. Do not average unlike measurements or select the most convenient claim. Verify that the linked source is the original document and still accessible before publication.

## 4. Image research and insertion — mandatory

Every Autocare article must have a topic-relevant local photographic cover and the repository's required unique, three-photo editorial body collage. The cover photograph, all three in-body photographs, and the article-specific social preview must be unique to that article and must not reuse image assets assigned to another article. The cover must be different from all three body photographs. Research and select images as part of article preparation; do not leave generic placeholders or ask a later editor to find imagery.

### Image selection

- Search for the exact subject of the article and the adjacent explanation: e.g. paint-thickness gauge on the correct substrate, water spot on clearcoat, a real wash mitt in contact wash, PPF installation edge, coated leather grain or brake dust on a wheel.
- Prefer photographs that clearly show the real physical subject. Check composition, image quality, crop safety, visible trademarks, identifiable people, and whether the image could be mistaken for a specific LOSTPROJECT job, customer car or test.
- Use images under a verified license or with explicit reuse permission. The existing Knowledge library uses locally stored Unsplash photographs under the Unsplash License and keeps photographer/source-page records. Do not assume that an image found in Google Images is reusable.
- Do not use generated product renders, synthetic workshop scenes or fabricated before/after evidence. Use a sourced technical diagram only when a photograph cannot explain a real mechanism; label it as a schematic, not a measurement or test.
- Stock photography is illustrative only. Captions must not imply that LOSTPROJECT performed the work, tested the product, owns the photographed car or is affiliated with a visible brand.

### Current repository image pipeline

- Article-to-photo assignments: `architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json`. Current map: 46 article entries, each with a cover photo key and three tile keys.
- Image metadata: `architecture/LOSTPROJECT-IMAGE-SOURCES.json`. Keep photographer, original source page, source URL, description and local path consistent with the actual asset.
- Asset register: `architecture/LOSTPROJECT-IMAGE-ASSET-REGISTER-v1.md`.
- Image download workflow: `.github/workflows/lostproject-assets-sync.yml`.
- Collage/social generator: `lostproject-site/scripts/build-knowledge-photo-collages.py`.
- The current download workflow contains explicit download commands. For each new source, update the source manifest, photo map and the workflow's approved download step; do not assume it dynamically downloads every JSON record.
- Keep original photographs locally as optimized WebP files. Do not hotlink Unsplash or other remote image CDNs at runtime.
- Add one new photo-map entry keyed by the final stable article slug. Choose one cover key and exactly three distinct tile photo keys. Make sure the selected photographs exist in the source manifest and are downloaded by the workflow.
- The generator builds the unique 1600×900 WebP body collage at `assets/images/knowledge/editorial/{slug}.webp` and a unique 1200×630 JPEG social preview at `assets/images/social/{slug}.jpg`.
- The Markdown body must contain exactly one inline `<img>` within the required figure, with a descriptive Vietnamese `alt`, a visible `<figcaption>`, source/photographer links and an explicit illustrative-photo disclaimer.
- The current verifier requires exactly one inline image, unique collage path, local `/lostproject/assets/images/knowledge/editorial/{slug}.webp` path, local cover, caption/alt, and the unique social JPEG/OG metadata. Do not add a second body `<img>` or change the figure class/path without changing and reviewing the verifier and templates as a separate code task.
- Do not reuse an in-body collage between published articles. A cover may reuse a relevant approved library photograph where editorially appropriate, but it must not be the article's body collage.

## 5. Preserve site features and content contract

Use the actual Astro schema in `lostproject-site/src/content.config.ts`; the required article fields are:
`title`, `slug`, `description`, `category`, `topicGroup`, `status`, `pubDate`, `coverImage`, `coverAlt`.
Optional fields include `updatedAt`, `author`, `readingTime`, `tags`, `featured`, `facebookCopy`, `sources`.

For a new Autocare article:
- `category: autocare`;
- choose exactly one existing valid Autocare topic group from `knowledge-taxonomy.ts`: `washing`, `interior`, `paint`, `protection` or `wheels`;
- `status: draft` until source, text, image and build checks pass;
- preserve the first `pubDate`; only set `updatedAt` for a substantive revision;
- use three to five focused Vietnamese tags (never more than five; no accent-only duplicates);
- use `featured: false` unless there is a documented editorial reason and the global three-featured limit remains valid;
- add at least three relevant `sources` records where available, each with title, working HTTPS URL and claim-specific `supports`;
- include optional `facebookCopy` only when it is useful and does not overstate the evidence.

Do not hand-build article pages or duplicate Knowledge UI. With valid frontmatter and the required body figure/assets, the existing system should automatically provide:
- canonical `/bai-viet/{slug}/` route;
- category/topic archive inclusion;
- full-text search indexing and filters;
- article freshness/update presentation;
- related-article cards;
- source list and optional social-copy block;
- JSON-LD and sitemap/robots updates;
- generated social-sharing thumbnail and OG/Twitter large-image metadata.

Preserve published slugs, route format, base path `/lostproject`, existing card layout, pagination, URL-persisted Knowledge filters, tag behavior, freshness logic and responsive design. Do not edit shared UI templates to publish an ordinary article.

## 6. Publication gate and handoff

Before changing `status: draft` to `published`, confirm:
- reader decision and distinct search intent;
- seven-part depth test passed;
- source URLs open and support the exact claims;
- vehicle/material, jurisdiction and product scope are explicit;
- no unsupported measurements, chemical concentrations, dwell times, machine settings, durability promises or universal intervals remain;
- image sources, license, photographer, local paths and visible crops are reviewed;
- three distinct tile photos generate the correct unique collage;
- Markdown has one required image, correct alt/caption and illustrative disclaimer;
- taxonomy and tags match source code;
- no slug collision, duplicate intent or accidental featured overuse;
- generated social preview and metadata pass the normal verifier.

Create a short-lived branch from the latest `main`, open a PR, and require CI/build/verify plus the image asset workflow where assets changed. Confirm PR merge, main CI, combined Pages deployment and GitHub Pages deployment before calling an article live. Update `PROJECT-HANDOFF.md`, the Knowledge audit, photo map and image register as appropriate. Report exact changed files, PR/commit, workflow status and anything not verified.

## 7. Autocare research backlog (not published)

Initial research candidates only; each must pass the duplicate-intent and source gate before drafting:

- Washing chemistry and safe wash sequence: pre-rinse, pre-wash, contact wash and touchless limits.
- Foam performance: foam appearance vs soil removal and the roles of surfactants, dilution and dwell time.
- Mineral water spots: deposit vs etched clearcoat and safe escalation boundaries.
- Bird droppings, tree sap and insect residue: chemistry, dwell and surface damage.
- Iron contamination and mechanical decontamination: iron remover vs clay and marring risk.
- Interior material identification: coated leather vs aniline, vinyl/PU, textiles, piano-black trim and headliner adhesives.
- Paint film measurement: gauge technology, substrate, total film build vs clearcoat and measurement repeatability.
- Paint defects: swirl, haze, hologram, etching and scratches; inspection under controlled lighting.
- Compound/polish process: cut, finish, pad/abrasive interactions and correction limits.
- Wax/sealant/ceramic/PPF comparison: mechanism, impact limits, product claims and maintenance.
- Wheel, brake-dust and glass contamination: finish compatibility and chemical selection.
- Hot/humid Vietnamese use conditions: validate environmental claims with local evidence rather than importing foreign assumptions.

These candidates are not articles, published promises or a fixed 12-article batch. Prioritise distinct high-impact reader decisions and evidence availability.
