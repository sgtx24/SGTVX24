# SGTVX24 — Official Website

## Version 2.1.0 — PWA reliability update
- Versioned the service-worker cache so updated site assets replace older cached files.
- Added the homepage search script and PWA install script to the cached application shell.
- Kept newsroom pages network-first, with a dedicated offline fallback page.
- Static same-origin assets can be served from cache while a fresh copy is requested.


Independent, responsive newsroom website for SGTVX24. Built as a lightweight static site for GitHub Pages.

## Website sections
- `index.html` — homepage and coverage overview
- `news.html` — newsroom and dated reports
- `research.html` — dedicated research desk and research methodology
- `analysis.html` — dedicated analysis desk and editorial separation
- `editorial-policy.html` — editorial standards and verification rules
- `corrections.html` — corrections and accountability policy
- `privacy.html` — privacy notice
- `404.html` — not-found page
- `assets/style.css` — responsive visual system
- `assets/site.js` — homepage language selector: Somali, English, Amharic and Arabic
- `assets/logo.svg` — SGTVX24 brand mark
- `sw.js` — versioned service worker and offline fallback
- `robots.txt`, `sitemap.xml`, `.nojekyll`

## GitHub Pages
Repository: https://github.com/sgtx24/SGTVX24

To publish: open **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/(root)**, then save. Confirm the deployment in the Actions/Pages status before announcing the site as live.

Expected Pages URL (confirm the live URL in repository Settings → Pages):
https://sgtx24.github.io/SGTVX24/

## Editorial safeguards
- Never present unverified claims as established facts.
- Mark pending claims **UNVERIFIED — HOLD FOR REVIEW**.
- Attribute factual reporting to named sources and dates.
- Distinguish reporting, analysis, opinion and sponsored content.
- Correct material errors transparently.
- Do not invent contact details, sources, quotations or publication credentials.

## Publishing workflow
This is a static website. It currently has no CMS, database, secure newsroom login, comments system or live submission form. Add and review stories in the relevant HTML file before publishing. Never place passwords, private keys or personal contact details in public source files.

## Language support
The homepage includes Somali, English, Amharic and Arabic interface translations. Individual newsroom articles are currently published in Somali unless a translated edition is explicitly prepared and reviewed.
