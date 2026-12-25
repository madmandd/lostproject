# LOSTPROJECT — Image Asset Register v1.1

Status: source pages and license terms reviewed; acquisition of four new article photographs automated by GitHub Actions  
Review date: 2026-12-23  
License: [Unsplash License](https://unsplash.com/license)

## Licensing and editorial rules

Unsplash states that its images may be used for commercial and non-commercial purposes under its license without mandatory attribution. LOSTPROJECT retains author and source-page information as a credit and audit trail.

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


## Knowledge article body images

The Knowledge articles use one context-specific inline illustration or photograph in the body, in addition to a distinct cover image. Original diagrams are stored under `lostproject-site/public/assets/images/knowledge/body/`; article photographs are downloaded as local WebP files by the image-sync workflow.

| Local asset | Visual subject | Photographer / creator |
|---|---|---|
| `knowledge/body/kiem-tra-sua-lop-thung.webp` | Technician inspecting and repairing a punctured tyre | Frankie Cordoba |
| `knowledge/body/kiem-tra-lop-moi-tai-xuong.webp` | Mounting a tyre on a wheel rim | Xalo Mustafa |
| `knowledge/body/kiem-tra-dau-dong-co-que-tham.webp` | Engine oil dipstick check | Erik Mclean |
| `knowledge/body/binh-nuoc-lam-mat.webp` | Coolant reservoir in engine bay | Erik Mclean |
| `knowledge/body/*.svg` | Article-specific technical diagrams drawn for LOSTPROJECT | LOSTPROJECT Editorial |

The photographic assets are illustrative stock images, not records of LOSTPROJECT customer work or evidence of a particular repair. Each article caption states the image's illustrative scope. SVG diagrams are original explanatory artwork and are not presented as product photographs or measured test results.

## Source records

See `architecture/LOSTPROJECT-IMAGE-SOURCES.json` for exact source URLs, photographer names, source-page URLs, image descriptions and local paths.

## Production checklist

- [x] Verify the source pages, photographer credits and license notices.
- [x] Avoid using the interior image featuring a recognizable vehicle marque.
- [ ] Download all selected files and verify WebP MIME type.
- [ ] Review actual local crops for trademarks and identifiable people.
- [ ] Replace all runtime external image URLs with local assets.


## Editorial photo-collage library · 25 December 2026

The Knowledge section now uses documentary photography licensed under the Unsplash License. Each article has a topic-specific photographic cover and a three-frame editorial collage in its body. Collages are created from three real photographs (one large frame with two supporting frames), not synthetic diagrams, interface mockups or generated product renders. Each article caption links to the photographers' original Unsplash source pages.

Photographic originals are stored in `lostproject-site/public/assets/images/knowledge/photography/`. The reproducible collage map is `architecture/LOSTPROJECT-KNOWLEDGE-PHOTO-MAP-v1.json`; generation is performed by `lostproject-site/scripts/build-knowledge-photo-collages.py` during the image sync workflow. Source-page, photographer and description metadata remain recorded in `architecture/LOSTPROJECT-IMAGE-SOURCES.json`.
