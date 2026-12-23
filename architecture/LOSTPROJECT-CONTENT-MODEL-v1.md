# LOSTPROJECT — Content Model v1.0

This document defines the data fields used by the Astro content collections and JSON configuration.

## 1. Articles (Markdown collection)

Required fields:
- title
- slug (or filename-derived slug)
- description
- category: tires | autocare | maintenance | projects
- publishedAt
- status: draft | published
- coverImage
- coverAlt

Optional fields:
- updatedAt
- tags
- author
- readingTime
- sources (array of title + URL + what the source supports)
- relatedSlugs
- featured

Editorial rules:
- Separate manufacturer claims, independent testing and first-hand experience.
- Cite technical claims and avoid generalizing a specific tire size or SKU to an entire model range.
- Do not invent prices, stock, test results, warranties, customer feedback or completed services.
- Drafts must never be included in the public build or sitemap.

## 2. Tire brands (JSON collection)

Fields:
- name
- slug
- countryOrOrigin (only when verified)
- officialWebsite
- summary
- positioning (carefully qualified)
- highlights (supported points)
- considerations (supported caveats)
- featuredModels
- logoAsset (only if lawful and correctly sourced)
- coverImage
- coverAlt
- updatedAt
- status

## 3. Services (JSON collection)

Fields:
- name
- slug
- group: autocare | maintenance
- summary
- description
- scope (included work)
- exclusions (what is not included)
- process (ordered steps)
- estimatedDuration (only when confirmed)
- vehicleClasses (optional)
- price (optional; only when confirmed and current)
- availabilityStatus: information | enquiry | bookable
- bookingChannel (optional)
- coverImage
- coverAlt
- status

A service with availabilityStatus=information is informational only. Enquiry means the customer can contact the operator but has not booked a time. Bookable is allowed only after a real booking flow is working.

## 4. Projects (Markdown collection)

Fields:
- title
- slug
- date
- vehicle
- category
- summary
- coverImage
- coverAlt
- gallery (array)
- workPerformed
- notes
- status

Every published project must be based on an actual project and authentic assets. Do not create invented case studies.

## 5. Site configuration

Central settings:
- siteName
- siteDescription
- siteUrl
- defaultSocialImage
- logo paths
- social URLs
- primaryNavigation
- footerNavigation
- contact channels

All public contact and social URLs must be verified before production.
