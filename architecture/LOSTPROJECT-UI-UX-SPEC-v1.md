# LOSTPROJECT — UI/UX Specification v1.0

Status: visual direction approved for implementation planning  
Visual identity: dark industrial / automotive editorial / restrained signal red  
Primary language: Vietnamese  
Responsive targets: mobile 360px+, tablet 768px+, desktop 1280px+

## 1. Design principles

- The site should feel like an automotive brand publication and working garage, not a generic one-page landing page.
- Use real, relevant automotive photography in production. Do not use empty image boxes, generic gradients as photo substitutes, or the full-page mockup screenshot as a production background.
- The visual hierarchy is editorial: one clear hero, section headlines, image-led cards, concise descriptions and direct navigation.
- Red is an accent for active states, rules, key actions and small graphic details. It is not a large background color.
- Avoid excessive glassmorphism, neon effects, rounded pill buttons and oversized empty hero areas.
- Content claims must match the actual capability and operational status of the business.

## 2. Global shell

### Header
Desktop:
- Wordmark at left.
- Primary navigation: Trang chủ, Lốp xe, Chăm sóc xe, Bảo dưỡng nhanh, Dự án, Kiến thức, Liên hệ.
- Search and verified social links on the right.
- Sticky behavior may be used only if it does not obscure page content.

Mobile:
- Compact logo.
- Menu toggle and search.
- Navigation opens as a clear vertical panel.
- Maintain touch targets of approximately 44px or larger.

### Footer
- Compact wordmark and brand descriptor.
- Main section links.
- About, contact, privacy and terms links.
- Only official social URLs after verification.
- Copyright and editorial/service disclaimer where appropriate.

## 3. Home page layout

1. Header.
2. Hero: editorial headline, brief brand statement, two CTAs, one strong automotive photograph.
3. Four image-led section cards: Tires, Autocare, Maintenance, Projects.
4. Tire brand strip, using official or properly licensed brand assets.
5. Featured services, rendered from service data.
6. Latest knowledge articles, rendered from published article data.
7. Featured project / journal feature, shown only when a real project exists.
8. Footer.

Desktop grid:
- Hero uses a split composition with copy and photography.
- Four section cards use a 4-column grid at wide desktop.
- Featured service and editorial blocks may use a 2-column composition.
- Avoid overly dense text in cards.

Mobile:
- Hero stacks copy and photograph.
- Section cards become a single-column list or horizontal carousel with visible affordance.
- Content cards use a readable image-to-copy ratio.
- Avoid desktop miniature layouts squeezed onto a phone.

## 4. Section landing template

Used by Tires, Autocare, Maintenance and Projects.

Required modules:
- Breadcrumb.
- Section hero with unique photography.
- Short section introduction.
- Category or service navigation.
- Featured content cards.
- Latest articles filtered to that section.
- Related section links.
- CTA appropriate to the section.

No section should be a clone with only the heading changed. The content, imagery and featured modules must be specific to the topic.

## 5. Directory and archive template

Used by brand, service, project and knowledge archives.

Required:
- Breadcrumb and page title.
- Short editorial introduction.
- Category filter or navigation where useful.
- Search/filter controls only when they work.
- Cards generated from structured content.
- Pagination or progressive navigation for long archives.
- Clear empty state when there are no published records.

Card rules:
- Consistent image aspect ratio per card type.
- Image alt text.
- Category label.
- Concise title and summary.
- Optional date or factual metadata.
- Entire card or a clear link is accessible by keyboard.

## 6. Detail templates

### Brand detail
- Brand identity and official website.
- Neutral company/profile overview.
- Product families or models only when verified.
- Relevant guides and articles.
- No invented prices, stock or endorsements.

### Service detail
- Scope and included work.
- Exclusions / limitations.
- Process.
- Vehicle class or duration only when confirmed.
- Status: information, enquiry or bookable.
- Contact CTA that matches the real operational channel.
- Genuine before/after imagery only.

### Article detail
- Breadcrumb and category.
- Title, excerpt, author/date and reading time.
- Cover image.
- Structured article body.
- Sources and references.
- Related articles.
- Optional social sharing.

### Project detail
- Vehicle / project metadata when verified.
- Authentic project photos.
- Work performed and observations.
- Limitations or unresolved issues where relevant.
- Related projects and knowledge articles.

## 7. Typography

- Display / headings: Barlow Condensed, with a system fallback.
- Body: Be Vietnam Pro or Inter, with a system fallback.
- Use a clear typographic scale; avoid long uppercase body copy.
- Vietnamese diacritics must render correctly in every weight.
- Do not use very small text for important service terms, caveats or CTAs.

## 8. Color tokens

- Background: #080B10
- Surface: #11161D
- Surface elevated: #191F27
- Text primary: #F1F3F5
- Text secondary: #A3ACB7
- Border: #343B45
- Signal red: #E12635

Color use:
- Red for active navigation, small separators, important actions and selected status.
- Maintain adequate text contrast on dark backgrounds.
- Do not communicate status through color alone.

## 9. Image direction and asset policy

Photography themes:
- Tires: tread, sidewall, mounting, balancing and real product photography.
- Autocare: wash process, interior materials, paint correction and wheel care.
- Maintenance: oil/filter work, battery checks, inspection and workshop details.
- Projects: authentic vehicles, project stages, finished work and road / lifestyle photographs.

Production rules:
- Prefer original project photos or images with an explicit reusable license.
- Record source URL, author, license and retrieval date in the asset register.
- Download approved assets into the repository; avoid fragile third-party hotlinks.
- Use descriptive filenames and alt text.
- Produce responsive sizes and WebP/AVIF where appropriate.
- Lazy-load below-the-fold images; do not lazy-load the main hero image.
- Never use a brand logo or product image in a way that suggests endorsement or partnership without permission.

## 10. Accessibility and responsive behavior

- Semantic landmarks and heading hierarchy.
- Visible keyboard focus.
- Keyboard-operable navigation and search.
- Sufficient color contrast.
- Descriptive link labels and image alt text.
- Reduced-motion preference respected.
- Responsive images and no horizontal overflow.
- Test at minimum 360px, 768px, 1024px and 1440px viewport widths.

## 11. Acceptance criteria

The UI/UX stage is accepted when:
- Home and all required page templates have a consistent design system.
- Each section has its own content hierarchy and image direction.
- Mobile navigation and card layouts are specified.
- Every image slot maps to a real asset requirement, not a blank placeholder.
- Design rules can be implemented as reusable components.
- No unverified business claims or dead contact actions are designed into the interface.

The production implementation must be visually checked after the real images and content are connected. Generated design mockups are references, not production website assets.
