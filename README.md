# TIRE HUB — Static Website

Vietnamese tire brand library and editorial site. JDM / Industrial / Graffiti visual direction. Brand profiles are presented independently; no cross-brand ranking and no tire finder.

## Build and validate

Requires Python 3.9+; no third-party dependencies.

```bash
python scripts/validate.py
```

This validates source data and builds the static site to `_site/`.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy.yml` validates, builds and deploys the site from `main` to GitHub Pages.

Expected URL: https://madmandd.github.io/tire-hub/

## Configure social links

Edit `data/site.json` and replace the Facebook and TikTok URLs with the actual profile URLs before promoting the site.

## Add an article

Add an article object to `data/articles.json`, place a 16:9 raster thumbnail in `assets/images/`, then run `python scripts/validate.py`. Each article receives its own static URL, canonical URL, Open Graph metadata and Article JSON-LD.

## Content and evidence

The 120-topic bank is in `content/topics-120.md` and `.json`. The editorial master prompt is in `docs/MASTER-PROMPT-SEO-MARKETING.md`. Verify every brand/product statement and cited test against the exact model, size, test year and conditions before publishing.
