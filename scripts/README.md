# Local tools

Run `npm ci` in the checkout. Use Node.js 20+ and Chrome, Edge or Playwright Chromium. Set the `CHROME` environment variable to select a browser executable. The commands use local Playwright and work against files or a running app.

| Command | Result |
| --- | --- |
| `npm run demo` | Run all three [gallery scenarios](../docs/work) and write separate local reports. |
| `npm run check -- page.html --spec checks.json --out gestalt-results/flow` | Enforce the [conditions you specify](../skills/gestalt-design/references/check.md). Use the exit code in CI. |
| `npm run check -- page.html --scroll --reduced-motion` | Sample native document scrolling at nine positions per viewport. |
| `npm run lint -- page.html` | Suggest desktop and phone observations for visual inspection. |
| `npm run render -- page.html shots/first` | Save viewport and full page captures. Add `--scroll` for five desktop and three phone frames. |
| `npm test` | Run the checker’s failure cases, gallery interactions, canvas and audio checks. |

The portable checker is inside the [skill](../skills/gestalt-design). All other commands are repository tools. The review command samples ordinary RGB text over flat backgrounds, small pointer targets, clipping and overlapping text. An image background, stacking context, intentional crop or adjacent hit area can change the interpretation. It cannot certify accessibility or assign a design score. The old `slop-lint.mjs` path now delegates to this review.

The render command can call a page’s existing `window.__seek` hook to capture deterministic frames. The portable checker uses native scrolling to test the experience a visitor gets. Use isolated test data and trusted pages. Capture files may include private information.
