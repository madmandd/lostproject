# LOSTPROJECT site analytics

This service receives optional, consent-based page-view events from the static Astro site and stores daily aggregates in Cloudflare D1.

## Deployment

- Worker: `lostproject-analytics`
- Public endpoint: `https://lostproject-analytics.madmandtt.workers.dev/v1/page-view`
- D1 database: `lostproject-analytics`
- D1 binding: `DB`
- D1 primary location: `APAC`
- Allowed browser origin: `https://madmandd.github.io`

The production site remains hosted on GitHub Pages. The Worker is only the collection API; it does not proxy or replace the website.

## Stored data

`page_view_daily` stores one row per Vietnam-calendar day, route and referring host. Repeated views increment the aggregate counter.

Stored fields:
- `day_vn`: calendar day in Asia/Ho_Chi_Minh.
- `page_path`: route-relative path, with query strings and fragments removed.
- `page_title`: visible document title.
- `referrer_host`: `direct`, `internal`, or an external referring hostname.
- `views`: aggregate page-view count.
- `last_seen_at`: latest accepted event timestamp in UTC.

No visitor/session identifier, IP address, User-Agent, full referrer URL or query string is written to D1. Cloudflare must still receive network metadata to deliver the HTTP request.

## Dashboard query examples

Total views by day:
```sql
SELECT day_vn, SUM(views) AS page_views
FROM page_view_daily
GROUP BY day_vn
ORDER BY day_vn DESC;
```

Most-viewed routes:
```sql
SELECT page_path, MAX(page_title) AS page_title, SUM(views) AS page_views
FROM page_view_daily
GROUP BY page_path
ORDER BY page_views DESC
LIMIT 50;
```

Referrers:
```sql
SELECT referrer_host, SUM(views) AS page_views
FROM page_view_daily
GROUP BY referrer_host
ORDER BY page_views DESC;
```

Daily route trend:
```sql
SELECT day_vn, page_path, SUM(views) AS page_views
FROM page_view_daily
GROUP BY day_vn, page_path
ORDER BY day_vn DESC, page_views DESC;
```

## Interpretation and limitations

- Counts are page views, not unique visitors or sessions.
- Views are counted only after explicit opt-in.
- Browser privacy tools, blocked scripts, offline visits and users declining consent will not be counted.
- The public endpoint validates the browser Origin and payload shape, but Origin is not authentication. Counts are useful for aggregate traffic analysis, not billing, security auditing or fraud-resistant measurement.
- Daily aggregate rows currently have no automatic retention cleanup. Define a retention policy before the data volume becomes material.
- The privacy notice on the site describes the optional collection and how to change the choice through the footer settings control.

The schema is duplicated in `schema.sql` for review and future migrations.

## Consent preference

The browser preference is stored locally under `lp.analytics.consent.v1` with version, choice and timestamp. It is used to remember the visitor's decision and is not a server-side, identity-verified consent receipt. The site uses explicit opt-in and offers a persistent footer control to change the choice. Obtain legal review before using these measurements for advertising, profiling, combining with identifiable data, or other regulated purposes; add a separately reviewed verifiable consent-record process if the intended use requires formal evidence of each subject's consent.


## Admin analytics dashboard

The static report is published at \`https://madmandd.github.io/lostproject/admin/analytics/\` and is marked \`noindex,nofollow\`. It reads only aggregate D1 data through \`GET /v1/admin/summary\`; it does not query the D1 API from the browser.

Access control is enforced by the Worker, not by the hidden route name or GitHub Pages. Configure the Worker secret binding named \`ANALYTICS_ADMIN_TOKEN\` with a randomly generated value of at least 32 characters. Never place the key in Git, page source, a URL, or a public environment variable. The dashboard asks for the key at runtime and keeps it only in tab memory; it is not written to localStorage or sessionStorage. Rotate the Worker secret if the key is exposed.

The read endpoint accepts \`days=7|30|90|365\`, requires the exact LOSTPROJECT browser Origin and an \`Authorization: Bearer\` token, returns no-store responses and only aggregate counts. The endpoint is read-only. The dashboard excludes its own route from page-view collection.
