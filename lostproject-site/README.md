# LOSTPROJECT — website rebuild
This folder contains the Astro implementation for the LOSTPROJECT website. The root-level TIRE HUB site remains the rollback baseline while this branch is developed.

## Stack
- Astro 7.5.3
- Static output for GitHub Pages
- Data-driven reusable UI components
- Native CSS animations and IntersectionObserver
- Astro ClientRouter / View Transitions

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
Current build target: https://madmandd.github.io/tire-hub/  
Configured Astro base: `/tire-hub`

Keep this base until the repository name or custom domain changes deliberately.

## Motion system
- Hero: restrained entrance and slow image drift.
- Section content: IntersectionObserver reveal with small stagger.
- Cards: image zoom, border accent and subtle lift.
- Header: active underline and animated mobile navigation.
- Page navigation: Astro View Transitions.
- Reduced motion: animations disabled when the visitor requests reduced motion.

## Image handling
The current UI preview uses source image URLs recorded in the image register. Before production release, download approved photographs into local public assets, inspect trademarks and identifiable people, record source/license information, and replace all remote URLs with optimized local files.

## Scope notes
This is a UI and layout foundation. It does not claim that booking, live inventory, payment, CRM, service availability or workshop operations are active.
