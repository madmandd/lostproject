# LOSTPROJECT — website rebuild

This folder contains the Astro implementation for the LOSTPROJECT website. The root-level TIRE HUB site on `main` remains the rollback baseline while this branch is developed.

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
Current build target: https://madmandd.github.io/tire-hub/lostproject/  
Configured Astro base: `/tire-hub`

Keep this base until the repository name or custom domain changes deliberately.

## SEO output
- Build script creates canonical URLs for all indexable pages.
- `dist/sitemap.xml` is generated automatically; 404 is excluded.
- `dist/robots.txt` points crawlers to the project-site sitemap.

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

The workflow `.github/workflows/lostproject-assets-sync.yml` downloads the selected Unsplash photographs, verifies their image format and size, and commits them to the rebuild branch.

## Motion system
- Hero: restrained entrance and slow image drift.
- Section content: IntersectionObserver reveal with small stagger.
- Cards: image zoom, border accent and subtle lift.
- Header: active underline and animated mobile navigation.
- Page navigation: Astro View Transitions.
- Reduced motion: animations disabled when the visitor requests reduced motion.

## Scope notes
This is a design, content and static-site foundation. It does not claim that booking, live inventory, payment, CRM, service availability or workshop operations are active.
