# SGTVX24 Technical Roadmap

Version: 3.1.1.1  
Hosting target: GitHub Pages (static website)

## 1. Strategic direction\n\nSGTVX24 is developing toward an independent global newsroom supported by a research centre and public-knowledge platform. Seven pillars: global newsroom, research institute, Raad-Reeb digital library, public knowledge, fact-checking, transparency and four-language publishing (Somali, English, Amharic and Arabic). These are roadmap goals; do not describe planned services as operational until verified.\n\n## 2. Approved core stack

- HTML5: semantic page structure.
- CSS3: responsive design, design tokens, themes and accessible states.
- JavaScript (vanilla): navigation, language selection, search, PWA and progressive enhancement.
- JSON: structured newsroom data and configuration.
- XML: sitemap and RSS feed.
- SVG: scalable icons and brand assets.
- WebP / AVIF: optimized editorial images, with meaningful alternative text.
- Git / GitHub: version history, review and publishing.
- GitHub Actions: automated validation and quality checks.
- Schema.org JSON-LD: structured metadata for eligible articles and organization pages.

## 3. Quality requirements

- Mobile-first responsive layout.
- Keyboard navigation and visible focus.
- Semantic headings, landmarks and descriptive link text.
- Reduced-motion support.
- Image dimensions, alt text and optimized formats.
- No broken internal links or missing local assets.
- No secrets, passwords, private keys or API tokens in public files.
- Every factual article must identify its sources and publication/update date.
- Pending claims must be labelled **UNVERIFIED — HOLD FOR REVIEW**.
- Illustrative images must never be presented as authentic event photographs.
- Corrections must be visible and traceable.

## 4. GitHub Pages compatibility

The production website is static. HTML, CSS, JavaScript, JSON, XML and static assets run directly on GitHub Pages.

The following are not executed by GitHub Pages itself:
- PHP or other server-side runtimes.
- SQL database servers.
- Private server APIs or authenticated backend operations.

If SGTVX24 later needs secure accounts, a newsroom CMS, moderated comments, private submissions or a database, choose a separately hosted backend. Keep credentials out of the public repository and use least-privilege access.

## 5. Suggested repository structure

```text
SGTVX24/
├── index.html
├── news.html
├── research.html
├── analysis.html
├── stories/
├── coverage/
├── assets/
│   ├── style.css
│   ├── site.js
│   ├── home-search.js
│   ├── pwa.js
│   ├── images/
│   └── logo.svg
├── schemas/
│   └── article.schema.json
├── .github/
│   └── workflows/
├── .well-known/
│   └── security.txt
├── manifest.webmanifest
├── sw.js
├── robots.txt
├── sitemap.xml
├── feed.xml
├── SECURITY.md
└── README.md
```

This is the target organization; do not move existing files without checking every page reference and service-worker cache entry.

## 6. Implementation order

1. Preserve the current working website and official brand assets.
2. Validate HTML, CSS, JavaScript, JSON and XML.
3. Check internal links, images, sitemap and RSS feed.
4. Improve SEO metadata and structured data.
5. Measure mobile performance and accessibility.
6. Add automated checks in GitHub Actions.
7. Consider a hosted backend only when a real feature requires it.

## 7. Release checklist

- [ ] Main pages load on mobile and desktop.
- [ ] No broken internal links or images.
- [ ] Search and language controls work.
- [ ] PWA install and offline fallback work.
- [ ] Sitemap and RSS URLs are valid.
- [ ] Article sources and dates are visible.
- [ ] No unsupported or unverified claim is presented as fact.
- [ ] No private credentials are committed.
- [ ] GitHub Pages deployment succeeds.
