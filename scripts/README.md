# Local Scripts

Requires Node.js 20+ and a Playwright-compatible browser (Chrome, Edge, or Playwright Chromium).

| Command | Result |
| --- | --- |
| `npm run check -- page.html --out gestalt-results/report` | Check desktop (`1440×900`) and mobile (`390×844`) for overflow, broken assets, and optional `--spec` geometric/proximity rules |
| `npm run render` | Capture desktop and mobile fold + full-page screenshots of `docs/index.html` into `gestalt-results/site-*.png` |
| `npm test` | Run browser checker and interactive website Playwright tests |
