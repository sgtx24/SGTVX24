# SGTVX24 AI backend setup

The eight AI pages now share `assets/ai-runtime.js`. The secure model call must run in a Cloudflare Worker; never put a Gemini key in browser JavaScript or this public repository.

## One-time setup required
1. Create a Cloudflare Worker using `cloudflare/sgtvx24-ai-worker.js`.
2. In the Worker settings, add a secret named `GEMINI_API_KEY` (do not commit or share it).
3. Deploy the Worker.
4. Edit `assets/ai-config.js` and replace the placeholder with the Worker HTTPS URL.
5. Commit and wait for GitHub Pages deployment.
6. Test all eight pages with a harmless question.

Until steps 1–4 are completed, the site intentionally reports that the AI backend is not connected. GitHub Pages is static hosting and cannot securely keep an API key.

The Worker only accepts requests from https://sgtx24.github.io and has basic request-size/module validation. For a public production launch, add Cloudflare rate limiting and abuse monitoring. The AI does not browse the live web; it must not be described as a live news search or fact verification service.
