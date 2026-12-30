# LOSTPROJECT — Image Asset Register v1.1

Status: 52 unique article collages and 52 social previews expected after this batch; source records include Unsplash and individually licensed Creative Commons photographs  
Review date: 2026-12-30  
License: Mixed — [Unsplash License](https://unsplash.com/license) and per-image Creative Commons licenses recorded in the source manifest

## Licensing and editorial rules

Unsplash photographs in the existing library are used under the Unsplash License; newly added Wikimedia Commons photographs retain their individual CC BY or CC BY-SA terms. Each source record stores its photographer, original file page, exact license and license URL. Credits are shown in the article figure caption, and any crop/format transformation is disclosed. LOSTPROJECT does not imply endorsement by the photographer or license holder.

The photo license does not grant rights to trademarks, recognizable people, artwork or other third-party elements visible in an image. Each crop must be checked before publication. Do not suggest that photographed people, cars or locations are affiliated with LOSTPROJECT, or that a stock photograph documents a real customer project.

## Local asset mapping

| Local asset | Purpose | Photographer |
|---|---|---|
| `hero/hero-workshop.webp` | Homepage hero | Xalo Mustafa |
| `tires/tires-tread.webp` | Tires cards and guides | Marvin Sagisi |
| `autocare/autocare-exterior-wash.webp` | Exterior wash | Avenir Visuals |
| `autocare/autocare-interior-seat.webp` | Interior care | Fine Automotive Detailing |
| `autocare/autocare-paint-correction.webp` | Paint correction | RN Studiox Official |
| `maintenance/maintenance-oil-change.webp` | Oil service | Dextar Studio |
| `maintenance/maintenance-workshop.webp` | Maintenance / inspection | Xalo Mustafa |
| `projects/projects-night-drive.webp` | Projects / automotive culture | Linh Le |

## Acquisition

The GitHub Actions workflow `.github/workflows/lostproject-assets-sync.yml` downloads reviewed sources from Unsplash's image CDN, requests WebP format and responsive widths, verifies MIME type and file size, and commits the optimized assets into the rebuild branch.

The image sync workflow is limited to changes in this manifest and its own workflow file so generated image commits do not recursively start another download.


## Knowledge article photography · 25 December 2026

- 46 published articles each use one unique, three-frame documentary photo collage in the article body.
- Each article cover uses a real, topic-relevant photograph from the locally stored photo library. A cover photograph may be shared by related articles; the in-body collage remains unique per article.
- The collage generator creates 1600 × 900 WebP files from three separate licensed photographs. It uses editorial crops only; it does not generate synthetic diagrams, UI mockups, labels or product renders.
- Sources are stored locally under `lostproject-site/public/assets/images/knowledge/photography/` and existing shared photo folders. Every article caption links to the selected photographers' original Unsplash source pages.
- Source author, description, original photo page and local path are registered in `architecture/LOSTPROJECT-IMAGE-SOURCES.json`. The article-to-photo map is `architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json`.
- Collages are rebuilt by `lostproject-site/scripts/build-knowledge-photo-collages.py` in the asset-sync workflow. Build verification rejects missing source photos, missing cover assets, repeated body collages or absent captions.
- Stock images are illustrative only; captions do not present them as LOSTPROJECT customer work, exact product samples or independent test evidence.

## Exhaust and performance article photography · 25 December 2026

| Local asset | Purpose | Photographer | Source page |
|---|---|---|---|
| `knowledge/photography/exhaust-underside.webp` | Exhaust routing and underbody context | Wesley Tingey | [Unsplash](https://unsplash.com/photos/underside-view-of-a-car-engine-and-exhaust-system-2fTXCO4Cz1A) |
| `knowledge/photography/catalytic-components.webp` | Exhaust after-treatment components | engin akyurt | [Unsplash](https://unsplash.com/photos/assortment-of-catalytic-converters-and-exhaust-system-parts-REXWw_IW0wo) |
| `knowledge/photography/exhaust-welding.webp` | Metal fabrication context | Nazarii Yurkov | [Unsplash](https://unsplash.com/photos/person-welding-brown-metal-pipe-m-VhHYQ4yFg) |

The photo-source manifest and article-photo map retain photographer, original source page, source URL, local path, description and width. The three new files are downloaded as local WebP assets during CI, Pages and asset-sync builds. Stock photography remains illustrative: it does not document a LOSTPROJECT fabrication job, an actual emissions test or a specific vehicle's exhaust layout.

## Paint thickness measurement article photography · 30 December 2026

| Local asset | Purpose | Photographer | Source page | License |
|---|---|---|---|---|
| `autocare/autocare-paint-thickness-cover.webp` | Cover: handheld coating gauge on vehicle paint | Kamil Orzeł | https://commons.wikimedia.org/wiki/File:Miernik_lakieru_DX-13-S-AL.jpg | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `knowledge/photography/paint-meter-ultrasound.webp` | Ultrasonic measurement of multilayer paint | Grey and red fairy | https://commons.wikimedia.org/wiki/File:Ultraschallschichtdickenmessung.jpg | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `knowledge/photography/paint-meter-steel-sheet.webp` | Magnetic-induction reading on a thin steel sample with cataphoretic coating | Cjp24 | https://commons.wikimedia.org/wiki/File:Instr_coat_thick.jpg | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `knowledge/photography/paint-meter-body-repair.webp` | Automotive bodywork context, illustrative only | Amuzujoe | https://commons.wikimedia.org/wiki/File:Car_body_works.jpg | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

The body collage identifies the steel-sheet photograph as a specific sample, not a factory paint thickness benchmark. It does not present the photographs as a single test sequence or a LOSTPROJECT inspection. The cover is separate from all three body tiles. Source page, photographer and individual license are kept in the image manifest.

## Source records

See `architecture/LOSTPROJECT-IMAGE-SOURCES.json` for exact source URLs, photographer names, source-page URLs, image descriptions and local paths.

## Production checklist

- [x] Verify the source pages, photographer credits and license notices.
- [x] Avoid using the interior image featuring a recognizable vehicle marque.
- [x] Download selected published-article files and verify WebP MIME type through the asset-sync workflow.
- [ ] Review any newly selected Autocare crops for trademarks and identifiable people before publication.
- [x] Published article imagery uses local assets; no runtime external image hotlinks.


## Editorial photo-collage library · 25 December 2026

The Knowledge section now uses documentary photography licensed under the Unsplash License. Each article has a topic-specific photographic cover and a three-frame editorial collage in its body. Collages are created from three real photographs (one large frame with two supporting frames), not synthetic diagrams, interface mockups or generated product renders. Each article caption links to the photographers' original Unsplash source pages.

Photographic originals are stored in `lostproject-site/public/assets/images/knowledge/photography/`. The reproducible collage map is `architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json`; generation is performed by `lostproject-site/scripts/build-knowledge-photo-collages.py` during the image sync workflow. Source-page, photographer and description metadata remain recorded in `architecture/LOSTPROJECT-IMAGE-SOURCES.json`.


## Social sharing preview library · 25 December 2026

- Each published article receives a dedicated 1200 × 630 JPEG at `lostproject-site/public/assets/images/social/{slug}.jpg`.
- Social previews are generated from that article's own three-photo documentary collage. They add the LOSTPROJECT wordmark, category label, article title and a short description in the dark industrial visual system with a restrained signal-red accent.
- A small "ẢNH TƯ LIỆU MINH HỌA" label makes clear that the photography is illustrative, not a customer job, product test or workshop result.
- These files are separate from the article cover and the body collage. The visible article cover remains unchanged; only Open Graph and Twitter/X preview metadata use the social thumbnail.
- The generator is `lostproject-site/scripts/build-knowledge-photo-collages.py`. The CI, Pages and image-sync workflows install Pillow and a Vietnamese-capable DejaVu font before generation.
- Verification checks each published article's local JPEG, 1200 × 630 dimensions via Open Graph metadata, absolute HTTPS URL, image alt text, MIME type and Twitter/X large-image metadata.
- Facebook may cache previews by URL. After changing a previously shared thumbnail, refresh the article URL with [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/).



## Autocare article image additions — operating note · 26 December 2026

Do not assume adding a JSON source record alone downloads a new image. The current `.github/workflows/lostproject-assets-sync.yml` lists approved source URLs and local output paths as explicit shell commands. When preparing a new Autocare article, update all three linked records: `LOSTPROJECT-IMAGE-SOURCES.json` (photographer, source page, license/description and local path), `LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json` (one cover key and three distinct tile keys for the stable article slug), and the workflow's approved download commands. Then run the image workflow, verify WebP MIME/size and review crops. The collage generator and verifier must pass before the article can be published.

The live Knowledge verifier expects one local unique collage per article, not multiple inline `<img>` elements. Place the three relevant photographs in the generated 1600×900 collage; do not paste remote image URLs into article Markdown.


## First Autocare Knowledge article — 26 December 2026

| Local asset | Purpose | Photographer | Source page |
|---|---|---|---|
| autocare/autocare-wash-safe-cover.webp | Unique article cover for safe exterior washing | Emilijus Stelnionis | https://unsplash.com/photos/person-washing-car-at-car-wash-gkke-ldQPtg |
| knowledge/photography/wash-pre-rinse.webp | In-body collage tile: pre-rinse | Lorenzo Hamers | https://unsplash.com/photos/a-car-being-washed-with-a-high-pressure-washer-OjToDRA8StA |
| knowledge/photography/wash-contact.webp | In-body collage tile: contact wash | Nik | https://unsplash.com/photos/a-man-washing-a-car-with-a-sponge-phP5Qa0CauQ |
| knowledge/photography/wash-rinse.webp | In-body collage tile: hand wash | Sem Ramon | https://unsplash.com/photos/hand-washing-a-dark-bmw-car-with-soap-suds-tGM8nCQdnq0 |

These are four distinct Unsplash source photographs. The cover is not one of the collage tiles. The article-specific collage and social thumbnail are generated by the existing pipeline; the social JPEG is separate from the visible cover and in-body WebP.


## Production status after Autocare batch 7 — 26 December 2026

- Published Knowledge inventory: 47 articles — 38 Tires, 8 Maintenance, 1 Autocare.
- PR #18 merged as 99bb0930807b59244153e47975b8f200ee76608e.
- The unique Autocare cover, three source tiles, generated 1600×900 collage and dedicated 1200×630 social thumbnail were committed by image-sync as 609166f5285b9d2572d6c6ef25452aed2cab4faa.
- PR CI, main CI, image-sync build/verify, combined deployment and final Pages deployment all succeeded.
- The Autocare article image assignments are registered in the source manifest and photo map. No new photo is reused between the cover and its body collage.


## Second Autocare Knowledge article — 26 December 2026

| Local asset | Purpose | Photographer | Source page |
|---|---|---|---|
| `autocare/autocare-snow-foam-cover.webp` | Unique cover for the advanced snow-foam chemistry and calibration guide | Clarence Tioh | https://unsplash.com/photos/a-dark-car-being-washed-with-foam-and-water-kQdY2pR-ic8 |
| `knowledge/photography/snow-foam-cannon.webp` | In-body collage tile: foam-cannon equipment | Anastase Maragos | https://unsplash.com/photos/wall-mounted-hose-reel-and-foam-cannon-stRWZxXGDnE |
| `knowledge/photography/snow-foam-application.webp` | In-body collage tile: foam application | Willian Cittadin | https://unsplash.com/photos/two-cars-being-washed-with-foam-DtrI63-Z46I |
| `knowledge/photography/snow-foam-rinse.webp` | In-body collage tile: rinsing foam | RN Studiox Official | https://unsplash.com/photos/black-car-being-washed-with-water-c9QxkSh-L0g |

The four sources are distinct from each other and from all previously registered article imagery. The cover is not reused in the body collage. The photo map, source manifest and explicit download commands in the asset-sync, CI and Pages workflows all reference these exact files.

## Production status after Autocare batch 8 — 26 December 2026

- Published Knowledge inventory: 48 articles — 38 Tires, 8 Maintenance, 2 Autocare.
- New route: `/bai-viet/bot-tuyet-surfactant-ty-le-pha-dwell-time/`.
- PR #20 merged as `a9f37f9af59cefd4a5f9a3b80b14186360b64d36`; optimized image assets and generated collage/social files were committed by asset-sync as `27c93f7bbc3cb67b700972cef962d860d0fbed13`.
- PR CI [51842428132](https://github.com/madmandd/lostproject/actions/runs/51842428132), main CI [51842588179](https://github.com/madmandd/lostproject/actions/runs/51842588179), image-sync build/verify [51842588078](https://github.com/madmandd/lostproject/actions/runs/51842588078), combined LOSTPROJECT/TIRE HUB deployment [51842588066](https://github.com/madmandd/lostproject/actions/runs/51842588066), and final GitHub Pages deployment on the image-backed main SHA [51842685528](https://github.com/madmandd/lostproject/actions/runs/51842685528) all completed successfully.
- The article has a unique local cover, three-source 1600×900 WebP body collage and dedicated 1200×630 social JPEG. No photo is reused between this article's cover/body set or from the previous article.


## Third Autocare Knowledge article — 26 December 2026

| Local asset | Purpose | Photographer | Source page |
|---|---|---|---|
| `autocare/autocare-water-spot-cover.webp` | Unique cover: rain droplets on black automotive paint | noir. | https://unsplash.com/photos/a-close-up-of-a-black-car-with-rain-drops-on-it-G0m1CCHb0_c |
| `knowledge/photography/water-spot-surface-drops.webp` | In-body collage tile: water droplets on a polished surface | Pix Tresa | https://unsplash.com/photos/a-close-up-of-water-droplets-on-a-surface-VpzqM8V5ids |
| `knowledge/photography/water-spot-car-rain.webp` | In-body collage tile: vehicle in rainy conditions | Obi | https://unsplash.com/photos/a-hyundai-car-front-close-up-on-a-rainy-day-_PlvaZqYn6Q |
| `knowledge/photography/water-spot-drying-microfiber.webp` | In-body collage tile: microfiber care/drying context | GoGoNano | https://unsplash.com/photos/a-microfiber-cloth-rests-on-a-shiny-blue-car-qy20XW0tSlw |

The four source images are distinct from one another and from earlier Knowledge articles. The cover is separate from the three in-body tiles. The collage/social derivatives are generated locally by the existing image pipeline. Stock images are captioned as illustrative context, not as defect diagnosis or LOSTPROJECT work evidence.

## Production status after Autocare batch 9 — 26 December 2026

- Published Knowledge inventory: 49 articles — 38 Tires, 8 Maintenance, 3 Autocare.
- New route: `/bai-viet/water-spot-can-khoang-vs-clearcoat-etching/`.
- PR #22 merged as `88d17692332977317ed90102002fa690471f5039`; optimized image assets and generated collage/social files were committed by asset-sync as `67f9f49a4681823500811bc94f71ef618923945c`.
- PR CI [51843472586](https://github.com/madmandd/lostproject/actions/runs/51843472586), main CI [51843619489](https://github.com/madmandd/lostproject/actions/runs/51843619489), image-sync build/verify [51843619458](https://github.com/madmandd/lostproject/actions/runs/51843619458), combined LOSTPROJECT/TIRE HUB deployment [51843619472](https://github.com/madmandd/lostproject/actions/runs/51843619472), and final GitHub Pages deployment on the image-backed main SHA [51843708146](https://github.com/madmandd/lostproject/actions/runs/51843708146) all completed successfully.
- The new article has one unique local cover, three different source photographs in its 1600×900 WebP body collage and a dedicated 1200×630 social JPEG. All six outputs are present in the main Git tree.


## Tire manufacturing Knowledge article — 29 December 2026

| Local asset | Purpose | Photographer | Source page |
|---|---|---|---|
| \`tires/tire-manufacturing-cover.webp\` | Unique cover: tires on a storage shelf in an industrial setting | AFINIS Group | https://unsplash.com/photos/a-bunch-of-tires-are-stacked-on-a-shelf-IN0uI_T0vMs |
| \`knowledge/photography/tire-manufacturing-factory.webp\` | In-body tile: generic industrial machinery | xing bowen | https://unsplash.com/photos/industrial-machinery-in-a-large-factory-setting-mMgC9U15XR0 |
| \`knowledge/photography/tire-manufacturing-operator.webp\` | In-body tile: worker operating industrial machinery | AFINIS Group | https://unsplash.com/photos/a-man-operating-a-machine-in-a-factory-IiTDwzVT5Sc |
| \`knowledge/photography/tire-manufacturing-inspection.webp\` | In-body tile: generic industrial machine operation | Donald Wu | https://unsplash.com/photos/person-working-on-large-industrial-machine-CvXTmQC4NB4 |

The four photographs are separate from each other and from all previously mapped Knowledge assets. The article cover is not reused in the in-body collage. The three tiles are documentary industrial context only: they are not represented as a verified tyre factory, a specific brand's production line, an X-ray inspection unit or evidence of a named model's process. The source manifest records author, source page and original Unsplash CDN URL; all image files are downloaded as local WebP by the asset-sync, CI and Pages workflows. The existing collage/social generator creates the article-specific 1600 × 900 body collage and 1200 × 630 JPEG social preview.


## Fourth Autocare Knowledge article — organic contamination on paint · 30 December 2026

| Local asset | Purpose | Photographer / author | Source page | License |
|---|---|---|---|---|
| `autocare/autocare-organic-contamination-cover.webp` | Article cover showing bird-dropping contamination on a vehicle | Sergey Ashmarin | https://commons.wikimedia.org/wiki/File:Car_with_bird_droppings_-_Rome,_Italy_-_panoramio.jpg | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `knowledge/photography/contamination-windshield-bugs.webp` | In-body tile showing insect residue on a windshield | H Dragon | https://commons.wikimedia.org/wiki/File:Windshield_bugs.jpg | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) |
| `knowledge/photography/contamination-tree-sap.webp` | In-body tile showing tree sap/resin | Jessica.Oreilly | https://commons.wikimedia.org/wiki/File:Tree_Sap.jpg | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `knowledge/photography/contamination-soft-wash.webp` | In-body tile showing hand washing | Microrao | https://commons.wikimedia.org/wiki/File:Washing_the_car.jpg | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

All four photographs are distinct and new to the LOSTPROJECT library. The cover is separate from all three body tiles. The GitHub Actions asset-sync, CI and Pages workflows download the exact Commons originals, convert them locally to optimized WebP with Pillow and validate the resulting MIME type and size. CC BY/CC BY-SA attribution and license links are included in the article figure caption; the photo crops and WebP conversion are disclosed. The car-wash image is an illustrative process context, not evidence of a specific cleaning job or a validated removal result. The tree-resin image is a botanical close-up, not a resin deposit on an automobile.
