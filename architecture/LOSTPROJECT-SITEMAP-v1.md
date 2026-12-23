# LOSTPROJECT — Sitemap & Information Architecture v1.0

Status: proposed baseline for implementation  
Brand: LOSTPROJECT  
Site type: Vietnamese automotive brand, service and editorial platform  
Deployment target: GitHub Pages (static output)

## 1. Information architecture principles

1. LOSTPROJECT is the only primary brand in the site chrome.
2. Tires, Autocare, Maintenance and Projects are four equal top-level domains.
3. Knowledge is the editorial layer connecting all four domains.
4. Navigation stays short; deeper links live in section navigation, cards and breadcrumbs.
5. Existing published article URLs under `/bai-viet/{slug}/` remain valid during the transition.
6. The current `/articles.html` page remains available as a compatibility route until a later deprecation decision.
7. A service page must distinguish information, enquiry and confirmed bookable availability. Never imply a booking is confirmed unless a real submission path reports success.
8. Price, stock, location, service capacity and warranty information must only appear when confirmed.

## 2. Global navigation

Primary navigation:

- Home — `/`
- Tires — `/tires/`
- Autocare — `/autocare/`
- Maintenance — `/maintenance/`
- Projects — `/projects/`
- Knowledge — `/knowledge/`
- Contact — `/contact/`

Header utility actions:
- Search
- Social profiles (only verified official account URLs)
- Primary enquiry / booking CTA (only after a working contact channel exists)

Footer links:
- About
- Contact
- Privacy
- Terms / service information
- Main sections
- Social profiles

## 3. Canonical route map

### Home
- `/` — brand overview, hero, four core areas, selected tire brands, featured services, latest articles, selected projects, contact CTA.

### Tires
- `/tires/` — Tires landing page.
- `/tires/brands/` — brand directory.
- `/tires/brands/{brand-slug}/` — generated brand profile.
- `/tires/guides/` — tire learning hub.
- `/tires/consultation/` — tire enquiry guide / enquiry entry point; no live inventory claims.

Initial brand slugs may include:
- `michelin`
- `bridgestone`
- `continental`
- `goodyear`
- `pirelli`
- `hankook`
- `kumho`
- `yokohama`

### Autocare
- `/autocare/` — Autocare landing page.
- `/autocare/services/` — service directory.
- `/autocare/services/{service-slug}/` — generated service detail page.
- `/autocare/gallery/` — real completed-work gallery, published only when genuine project photos exist.

Suggested service slugs:
- `detail-wash`
- `interior-care`
- `paint-correction`
- `paint-protection`
- `engine-bay-cleaning`
- `wheel-and-tire-care`

### Maintenance
- `/maintenance/` — Maintenance landing page.
- `/maintenance/services/` — maintenance service directory.
- `/maintenance/services/{service-slug}/` — generated maintenance detail page.
- `/maintenance/guides/` — maintenance learning hub.

Suggested service slugs:
- `engine-oil`
- `oil-filter`
- `air-filter`
- `battery-check`
- `coolant-check`
- `general-inspection`
- `tire-pressure-and-condition`

### Projects
- `/projects/` — project directory.
- `/projects/{project-slug}/` — project detail / journal.
- Project entries require genuine vehicle, work and photo evidence. Do not fabricate completed work or testimonials.

### Knowledge
- `/knowledge/` — editorial home with search, category navigation and latest content.
- `/knowledge/tires/` — tire articles.
- `/knowledge/autocare/` — car-care articles.
- `/knowledge/maintenance/` — maintenance articles.
- `/knowledge/projects/` — project and experience articles.
- Existing articles remain at `/bai-viet/{slug}/` to preserve their current URLs.
- New article URLs should use `/bai-viet/{slug}/` too, maintaining one canonical article pattern across the site.

### Company and utility pages
- `/about/` — about LOSTPROJECT.
- `/contact/` — contact channels and enquiry options.
- `/privacy/` — privacy notice.
- `/terms/` — terms and information disclaimer.
- `/404.html` — not-found page.

## 4. Page templates

| Template | Used by | Data source |
|---|---|---|
| Home | `/` | site config + featured content |
| Section landing | Tires, Autocare, Maintenance, Projects | section config + selected records |
| Directory | Brand, service, project directories | filtered collections |
| Brand detail | `/tires/brands/{slug}/` | brand records |
| Service detail | service route patterns | service records |
| Article detail | `/bai-viet/{slug}/` | Markdown + frontmatter |
| Category archive | Knowledge category routes | filtered published articles |
| Project detail | `/projects/{slug}/` | project Markdown + frontmatter |
| Static information | About, Contact, Privacy, Terms | maintained page content |
| Search | knowledge search interface | generated search index |

## 5. Global page components

- SiteHeader
- PrimaryNavigation
- MobileNavigation
- SearchDialog / SearchPage
- Breadcrumbs
- Hero
- SectionIntro
- BrandCard
- ServiceCard
- ArticleCard
- ProjectCard
- RelatedContent
- EnquiryCTA
- SiteFooter
- Cookie / privacy notice only if required by the selected analytics or form integrations

Components must be reusable and must not hardcode the same content independently across multiple pages.

## 6. Content and URL rules

- Slugs are lowercase ASCII, hyphen-separated, stable after publication.
- Every indexable page has a unique title, description and canonical URL.
- Every article has one primary category and optional tags.
- Draft content is excluded from production output and sitemap.
- Published pages must have a real cover image or a deliberately designed branded visual; never leave empty image boxes.
- All local images are stored in the repository with source and license records.
- Category pages are generated from content metadata; do not maintain separate manual card lists.
- Sitemap XML is generated during build from published routes.
- Old URLs must not silently disappear. Preserve or explicitly redirect them.

## 7. GitHub Pages constraints

- The production build emits static HTML, CSS, JavaScript and local assets.
- No server-side runtime or private API keys are required by the public site.
- Search runs against a generated static index.
- Contact / booking forms require a third-party form endpoint or a direct contact handoff (e.g. phone / Zalo / social) until a backend is deliberately introduced.
- The site must use a correct base path for the GitHub Pages project URL and must be tested at the deployed subpath.

## 8. Migration and release sequence

1. Keep the current `main` deployment available as the rollback baseline.
2. Create a dedicated development branch for the LOSTPROJECT rebuild.
3. Introduce the new build system without changing the public homepage yet.
4. Port the existing four tire articles and brand profiles into structured content.
5. Build and test section templates and image library.
6. Confirm brand assets, contact links and service facts.
7. Generate the final static site and validate all routes, metadata and assets.
8. Switch the public Pages deployment only after acceptance.

## 9. Out of scope for the first static release

- Live tire inventory and real-time supplier pricing.
- Online payment or order management.
- Customer accounts and booking dashboard.
- Workshop management, CRM or service-history database.
- Claims of certifications, warranties or completed work not supported by evidence.

These can be added later with a backend or connected service if the business need is confirmed.
