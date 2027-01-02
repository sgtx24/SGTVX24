# SGTVX24 — Official Website

## Version 3.2.0 — 2027 edition

**2027 maintenance update:** Homepage markup cleanup, current copyright year, and clearer project documentation. The dated news feed remains source-dated and is not automatically relabelled.

SGTVX24 is an independent, responsive newsroom website built for GitHub Pages.

### Core technologies
- HTML5 — semantic structure and accessible page content.
- CSS3 — responsive design, themes and visual identity.
- JavaScript — search, language selector, navigation and PWA behaviour.
- JSON — structured editorial metadata and configuration.
- XML — sitemap and RSS feed.
- SVG — scalable brand and interface graphics.
- WebP / AVIF — optimized images where supported.
- Git and GitHub — version control and publishing.
- GitHub Actions — planned automated validation.
- Schema.org JSON-LD — planned structured search metadata.

### Important repository documents
- `TECHNICAL-ROADMAP.md` — architecture, priorities and release checklist.
- `SECURITY.md` — responsible security reporting and safe development rules.
- `schemas/article.schema.json` — validation contract for article metadata.

## Strategic mission

SGTVX24 aims to grow beyond a news website into an independent global newsroom with a research centre and public-knowledge platform. Its seven pillars are global reporting, research, Raad-Reeb digital archive, public knowledge, fact-checking, transparency and four-language publishing (Somali, English, Amharic and Arabic). This is a roadmap, not a claim that every planned service is already operational.

## Website sections
- `index.html` — homepage and coverage overview
- `vision.html` — strategic mission and seven development pillars
- `news.html` — newsroom and dated reports
- `research.html` — research desk
- `analysis.html` — analysis desk
- `editorial-policy.html` — editorial standards and verification rules
- `corrections.html` — corrections and accountability
- `privacy.html` — privacy notice
- `404.html` — not-found page
- `assets/style.css` — responsive visual system
- `assets/site.js` — language selector: Somali, English, Amharic and Arabic
- `assets/logo.svg` — SGTVX24 brand asset
- `sw.js` — service worker and offline fallback
- `manifest.webmanifest` — installable web-app metadata
- `robots.txt`, `sitemap.xml`, `feed.xml` — search and feed discovery

## GitHub Pages compatibility

The current production site is static. HTML, CSS, JavaScript, JSON, XML and static assets work directly on GitHub Pages.

PHP, SQL database servers and private server-side operations do not run on GitHub Pages. If secure accounts, a CMS, moderated comments or private submissions are needed later, connect a separately hosted backend. Never put credentials or secrets in public source files.

## Editorial safeguards
- Never present unverified claims as established facts.
- Mark pending claims **UNVERIFIED — HOLD FOR REVIEW**.
- Attribute factual reporting to named sources and dates.
- Distinguish reporting, analysis, opinion and sponsored content.
- Identify illustrative images accurately; do not misrepresent them as event photographs.
- Correct material errors transparently.
- Do not invent contact details, sources, quotations or publication credentials.

## Publishing workflow

This is a static website. It currently has no secure newsroom login or built-in database. Review story files before publishing. Check links, images, sources, dates and sitemap entries. Never commit passwords, private keys, tokens or private contact information.

## GitHub Pages

Repository: https://github.com/sgtx24/SGTVX24

To publish, open **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Confirm the deployment status before announcing changes as live.

Website: https://sgtx24.github.io/SGTVX24/


### Language support status
- Site-wide language selector supports Somali, English, Amharic and Arabic.
- Shared navigation labels and language notices follow the selected language.
- Article bodies remain in their verified original publication language unless a reviewed translated edition is published; the selector does not silently machine-translate reporting.
