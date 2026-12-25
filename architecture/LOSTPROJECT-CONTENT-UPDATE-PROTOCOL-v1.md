# LOSTPROJECT — Content update protocol v1.0

This is the operating procedure for adding and updating site content through ChatGPT and GitHub.

Before drafting, apply `architecture/LOSTPROJECT-EDITORIAL-STANDARDS-v1.md`. Its evidence, relevance and safety rules are publication requirements, not optional style advice. Use `architecture/LOSTPROJECT-100-TOPIC-ROADMAP-v1.md` to select a non-duplicate topic and `architecture/LOSTPROJECT-KNOWLEDGE-AUDIT-v1.md` to understand the current article set. For every Autocare article, also read `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md`. The roadmap is a backlog; do not create/publish articles in bulk without research.

## 1. Article publishing workflow

1. Write one Markdown file under `lostproject-site/src/content/articles/`.
2. Use a stable lowercase ASCII slug separated by hyphens.
3. Complete all required frontmatter fields.
4. Set `status: draft` while editing; set `status: published` only after source and content checks.
5. Choose exactly one primary category: `tires`, `maintenance`, `autocare`, or `projects`. Choose exactly one valid `topicGroup` id from `lostproject-site/src/data/knowledge-taxonomy.ts` within that category.
6. Use a distinct cover image and at least one distinct in-body illustration/photo stored under `lostproject-site/public/assets/images/`; do not use runtime Unsplash URLs. Every body figure needs descriptive alt text and a caption, and its asset must not be reused by another published article.
7. Add at least three credible source URLs where available, and explain exactly which claim each source supports. Avoid padding the source list with references that do not support a material claim. For vehicle-specific requirements, include the vehicle maker's own documentation.
8. Create a short-lived content branch from `main` (for example, `content/{slug}`).
9. Commit the Markdown file to that branch and open a Pull Request targeting `main`.
10. GitHub Actions builds and validates the site; merge only after the checks pass.
11. A successful deployment generates the article page and updates the relevant Knowledge archive and latest-article modules automatically.
12. Update the knowledge audit/roadmap only when the editorial state or topic priority changes; do not mark a topic complete until the page is published and verified.

Routine article publishing must not require editing `index.astro`, `[section].astro`, category archive templates or the article detail template.

## 2. Required article frontmatter

```yaml
---
title: "A clear article title"
slug: "stable-lowercase-slug"
description: "A concise summary of the article."
category: tires
status: draft
pubDate: 2026-12-23
coverImage: "assets/images/tires/tires-tread.webp"
coverAlt: "A concise description of the visible tire tread"
author: "LostProject Editorial"
readingTime: "4–5 phút đọc"
tags: ["tag-one", "tag-two"]
featured: false
facebookCopy: |
  A separate social copy draft.
sources:
  - title: "Source title"
    url: "https://example.com/source"
    supports: "What this source supports in the article."
---
```

The example is a template only. Replace the sample URL with a real source; never publish invented references.


## 7. Social sharing thumbnail / Open Graph workflow

- Every published article receives a dedicated social preview at `lostproject-site/public/assets/images/social/{slug}.jpg`.
- The preview is generated automatically from the article's own three-photo documentary collage and its Markdown frontmatter (`title`, `description`, `category`, `slug`). The social image adds a restrained LOSTPROJECT wordmark, category label, title and short deck; it is not the in-body illustration.
- Output format is JPEG, exactly 1200×630 px, suitable for Facebook, LinkedIn and large-image Twitter/X cards. Keep output below 650 KB.
- The generator is `lostproject-site/scripts/build-knowledge-photo-collages.py`. Run it from repository root after the photo map and local source photos are ready:
  `python3 -m pip install Pillow`
  `python3 lostproject-site/scripts/build-knowledge-photo-collages.py`
- The script requires a Vietnamese-capable DejaVu Sans font (`fonts-dejavu-core` on Ubuntu). CI and GitHub Pages install this automatically before the Astro build.
- Article pages use the generated social image for `og:image` and `twitter:image`, with absolute HTTPS URLs, image type, width, height and alt metadata. The visible article cover and in-body collage remain unchanged.
- The social file path is convention-based from the stable article slug. Do not hotlink social images or add per-article hand-coded image URLs to templates.
- When adding a new published article, add its three-photo mapping and verify its local photo sources first. The generator uses the published Markdown frontmatter; the build verifier checks that every published article has its own local social JPEG and complete Open Graph/Twitter metadata.
- After publishing or replacing a social thumbnail, refresh Facebook's cache with [Sharing Debugger](https://developers.facebook.com/tools/debug/). Facebook caches images by URL; changing the file while keeping the same URL may require a scrape refresh. See [Meta's sharing documentation](https://developers.facebook.com/docs/sharing/webmasters/) and [Open Graph image properties](https://ogp.me/).

## 3. Category behavior

- The category set is intentionally controlled and finite.
- A published article automatically appears in its category archive.
- A published article may appear in the latest-article modules, sorted by publication date.
- Draft articles are excluded from generated public routes and category listings.
- An empty category archive shows an explicit empty state; it does not invent content.

## 4. Legacy URL preservation

Existing article slugs remain unchanged at:

`/bai-viet/{slug}/`

Do not rename a slug after publication without a deliberate redirect plan and sitemap review.

## 5. Editorial rules

- Separate manufacturer statements, independent testing and first-hand experience.
- Technical claims require source URLs.
- A test result applies only to the tire model, size, year, vehicle and conditions represented by the source.
- Do not invent prices, stock, availability, warranties, customers, reviews or completed services.
- Stock photography illustrates a subject; it is not evidence that LOSTPROJECT completed that work.
- Publish images only after reviewing source license, photographer, trademarks and identifiable people.

## 6. What ChatGPT should change

For an ordinary article request, ChatGPT should normally:
- Add or revise the Markdown article.
- Add a local cover image if a new image is required and approved.
- Update source / image registers as needed.
- Avoid editing shared UI components unless the user requests a design change.
- Check that the build succeeds and that the new route exists before reporting completion.

## 3. In-body figure and image rules

- A cover does not count as an in-body illustration. Every published article must contain at least one `<figure class="article-photo-collage">` within its Markdown body.
- The body image must add explanatory value to the nearby section: a real subject photograph for inspection/workshop context, or an original diagram for structure, comparison, fitment, measurement or process.
- Do not reuse a body-image asset across articles. Do not use the cover image again inside the article.
- Every figure must include a concise descriptive `alt` and a visible `<figcaption>`. Captions must distinguish an explanatory schematic from a real photograph.
- Stock photographs are illustrative only. Do not imply that they depict LOSTPROJECT work, a customer vehicle, a test result or a specific repair.
- Keep an image-source record containing its photographer/creator, source page, license and local asset path. Store downloaded image files locally; do not hotlink from an external CDN.
- Build verification rejects a published article with no body figure, an external image URL, a missing local asset, repeated body images, absent alt/caption or fewer than three scoped sources.



## 8. Mandatory Autocare research and image protocol

Before proposing, researching or drafting an Autocare article, read `architecture/LOSTPROJECT-AUTOCARE-RESEARCH-PROTOCOL-v1.md`. It governs research depth, material and chemical compatibility, source hierarchy, photo selection/licensing, the current hardcoded asset-download workflow, and preservation of generated Knowledge features.

**Implementation contract verified against the current source code (26 December 2026):**
- The live Markdown body uses one `<figure class="article-photo-collage">` with exactly one `<img>`, descriptive alt text and a figcaption. The verifier requires exactly one inline image and the unique local collage URL.
- The body collage URL must be `/lostproject/assets/images/knowledge/editorial/{slug}.webp`; the cover is a local WebP under `assets/images/`, not the same body collage.
- The generator expects a photo-map entry for the stable article slug with a cover key and three distinct tile photo keys. New photo sources must exist in the source manifest, be downloaded by the explicit asset-sync workflow commands, and be locally available before generation.
- A published article requires at least three HTTPS source records, each with a title and claim-specific `supports` value. The verifier checks their presence and URL shape; the editor must separately verify that links are live and evidence actually supports the claims.
- The generator creates the unique local social JPEG. The article template consumes existing metadata; ordinary article publication should not require editing shared templates.
- Keep tags at five maximum, use a valid category/topic group, preserve first `pubDate`, set `updatedAt` only for substantive revision and keep the global featured count at three or fewer.

Do not change the image figure structure, article detail template, Knowledge browser, search metadata, base path or SEO helpers just to accommodate an ordinary new article. Any requested architecture change must be scoped and tested separately.
