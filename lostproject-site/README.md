# LOSTPROJECT — website

This folder contains the Astro implementation for LOSTPROJECT. After the repository is renamed to `lostproject`, this site is published from `main` at `https://madmandd.github.io/lostproject/`. The former TIRE HUB site is retained as a secondary section at `https://madmandd.github.io/lostproject/tire-hub/`.

## Stack
- Astro 7.5.3
- Static output for GitHub Pages
- Astro Content Collections for Markdown articles
- Reusable components for navigation, cards and section layouts
- Native CSS animation, IntersectionObserver and Astro View Transitions

## Local development
```sh
cd lostproject-site
npm install
npm run dev
```

## Build and verify
```sh
npm run build
npm run verify
npm run preview
```

## GitHub Pages base path
Current target URL after repository rename: `https://madmandd.github.io/lostproject/`

The matching Astro configuration is:
- `site: 'https://madmandd.github.io'`
- `base: '/lostproject'`

Keep the `base` value aligned with the deployed subdirectory. Change it only when the repository path or custom domain changes deliberately, and then update the SEO generator and build verifier to match.

## Publishing layout

- Primary LOSTPROJECT website: `https://madmandd.github.io/lostproject/`
- Retained TIRE HUB archive: `https://madmandd.github.io/lostproject/tire-hub/`
- The GitHub Pages workflow builds LOSTPROJECT at the artifact root and stages the legacy static TIRE HUB site under `tire-hub/`.
- Keep both the Astro `base` setting and the SEO generator's `basePath` set to `/lostproject`.

## Knowledge taxonomy and search

Knowledge uses four primary categories: `tires`, `maintenance`, `autocare`, and `projects`. Each published article has one `topicGroup` within its primary category and a controlled set of reader-facing `tags`.

- Taxonomy and topic-group labels: `src/data/knowledge-taxonomy.ts`
- Article schema: `src/content.config.ts`
- Article metadata: `category`, `topicGroup`, `tags`
- Knowledge landing page: category counts, keyword search, topic filters and tag filters.
- Category pages: filters scoped to that category.
- Global search: query, category and tag filters, accent-insensitive multi-word matching and weighted title/tag relevance.
- Article detail: visible category, topic group and clickable tags that open filtered search results.

Use existing tag spellings where possible. Do not create near-duplicate labels such as `DOT5.1`, `DOT 5.1` and `DOT5-1` for the same concept. Add or rename a topic group centrally in `knowledge-taxonomy.ts`, then use its stable id in article frontmatter. The search index is generated from built article metadata; no backend or tracking service is required.


## Social sharing previews

Published article pages use a dedicated local 1200×630 JPEG social thumbnail at `public/assets/images/social/{slug}.jpg`. The generator builds each preview from the article's own three-photo editorial collage plus the article title, category label and LOSTPROJECT branding.

Before local builds, generate image assets from the repository root:

```sh
python3 -m pip install Pillow
python3 lostproject-site/scripts/build-knowledge-photo-collages.py
```

The GitHub Actions CI and Pages workflows run this automatically. Article templates emit Open Graph image URL/type/dimensions/alt metadata and Twitter/X `summary_large_image` metadata. See `../architecture/LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md` for the publishing procedure and Facebook Sharing Debugger step.

## SEO output
- Build script creates canonical URLs for all indexable pages.
- `dist/sitemap.xml` is generated automatically; 404 is excluded.
- `dist/robots.txt` points crawlers to the project-site sitemap.

## Editorial quality and knowledge roadmap

Before researching or publishing technical knowledge, read:
- `../architecture/LOSTPROJECT-EDITORIAL-STANDARDS-v1.md` — evidence hierarchy, fact-checking and safety rules.
- `../architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md` — audit record for the currently published Knowledge articles.
- `../architecture/LOSTPROJECT-100-TOPIC-ROADMAP-v1.md` — the prioritised 100-topic knowledge and marketing roadmap. This is a backlog, not an instruction to publish every topic automatically.

Publish only content that supports a real decision with verifiable evidence; do not write for volume or keyword coverage.

## Content operations
- Articles: `src/content/articles/*.md`
- Collection schema: `src/content.config.ts`
- Article routes: `/bai-viet/{slug}/`
- Knowledge category archives: `/knowledge/{category}/`
- Allowed category values: `tires`, `autocare`, `maintenance`, `projects`
- Only `status: published` entries appear on the public site.
- New articles automatically appear in the relevant archive and latest-article modules.
- Routine article publishing does not require editing page templates.

See `../architecture/LOSTPROJECT-CONTENT-UPDATE-PROTOCOL-v1.md` for the complete publishing procedure.

## Local image library
All production content images are stored under `public/assets/images/` as WebP. Source page, photographer, description and license information are recorded in `../architecture/LOSTPROJECT-IMAGE-SOURCES.json`.

The workflow `.github/workflows/lostproject-assets-sync.yml` downloads the selected Unsplash photographs, verifies their image format and size, and commits them to the branch selected for the workflow run. Production updates should be made from `main`.

## Motion system
- Hero: restrained entrance and slow image drift.
- Section content: IntersectionObserver reveal with small stagger.
- Cards: image zoom, border accent and subtle lift.
- Header: active underline and animated mobile navigation.
- Page navigation: Astro View Transitions.
- Reduced motion: animations disabled when the visitor requests reduced motion.

## Scope notes
This is a design, content and static-site foundation. It does not claim that booking, live inventory, payment, CRM, service availability or workshop operations are active.

## Project continuity

For a consolidated, dated snapshot of the repository, architecture, current article inventory, image pipeline, editorial rules and next-chat instructions, read [`../PROJECT-HANDOFF.md`](../PROJECT-HANDOFF.md) before making changes.
