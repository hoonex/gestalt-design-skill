# Scripts

Two ways to get a number out of a screen, and one list of checks. Neither replaces looking at the render; they replace sentences that could have been measured.

## `audit.mjs`

```bash
node scripts/audit.mjs page.html                 # static pass, no dependencies
node scripts/audit.mjs page.html --json          # same, machine-readable
node scripts/audit.mjs page.html --render        # + measured pass (needs Playwright)
node scripts/audit.mjs https://example.com --render --viewport 390x844
node scripts/audit.mjs page.html --report measured.json
```

Exit codes: `0` nothing at or above the floor, `2` findings (default floor: `warn`), `1` the audit could not run.

The static pass reads the file, every inline `<style>`, and every same-directory `<link rel=stylesheet>`. It counts the four default tells in SKILL.md §6 where the markup names them (`class="eyebrow"`, `step-no`, a trailing `→`) and where it does not (a small label before a heading, `01` beside a heading), then reports:

| Check | What it says |
| --- | --- |
| eyebrow, italic word, section number, arrow | count and samples, from `SKILL.md` §6 |
| palette | distinct hex values; above ~14 is a palette that did not converge |
| radius monotony / count | one radius used everywhere, or more than eight |
| type contrast and steps | display below 2.5× body, two sizes under 20% apart (`clamp()` sizes are reported as unmeasured) |
| motion | transitions on layout properties, no `prefers-reduced-motion` branch |
| focus | `:focus { outline: none }` with no replacement — blocker |
| hover-hidden | a close/remove/delete control revealed by `:hover` — blocker |
| gap band | a flex row with `gap` and no `::before` hit band |
| contrast | literal `color` on `background` pairs below 4.5:1 |
| colour share | share of the document each colour paints as a surface, from `measure.js`; an accent above ~12% becomes a second ground |
| housekeeping | `!important` count, images without `alt`, heading order, `h1` count |

On this repository's own benchmark it reproduces the published counts — `benchmark/photo-print/plain-ai.html` gives 7 eyebrows, 1 italic word, 3 section numbers, 5 arrows; `gestalt.html` gives 0, 0, 0, 0 — and adds findings the benchmark never counted (34 hex values, a 3.19:1 badge, an `h2 → h4` skip).

Limits, stated so a clean run is not overread: a value set by JavaScript, a preprocessor, or a CSS framework at runtime is invisible; the cascade is not resolved, so specificity can make a finding inapplicable; and a static pass never verifies the render.

## `measure.js`

The measured half, as one expression to evaluate in a page:

```js
// Playwright
const report = await page.evaluate(fs.readFileSync("scripts/measure.js", "utf8"));
// DevTools console: paste the file, read the returned object
```

It returns computed-style and layout measurements: the four tells, text contrast against the real background (walking ancestors and blending alpha), targets under 44 px and 24 px with inline links in sentences exempt (WCAG 2.5.8), nested radii that do not share a centre (`outer − padding − border`), distinct grounds, inks, accents, radii, font sizes, region count, transitions on layout properties, `:focus` rules that remove the ring, controls hidden until hover, and the colour share — how much of the document each colour paints as a surface, which is the number the 60–30–10 band in `SKILL.md` §5 is read against. Text ink, hairlines and pseudo-elements are not surfaces, so a page whose accent is only type reads near zero there; the share is a measure of fills, not of ink. Write it to a file and pass it to `audit.mjs --report` to merge it with the static findings.

It has been run against a real rendered page (the repository's own `/compare/baseline.html`, the settlement console), where it reported exactly what the page carries: 13 eyebrows, 1 italic word, 6 section numbers, 6 arrows, 22 contrast failures and 12 targets under 24 px. The same run on `/compare/with-skill.html` returns none of those, and two controls under the 44 px convention (the skip link and one text link in the sheet). Heuristic thresholds are conventions, not measurements; each finding is a question to confirm by eye.

## Why two passes

The prompt tells an agent what to look for. The static pass tells it what the file already does, before anything is rendered. The measured pass tells it what the screen actually does, after. A skill that ships only the first cannot tell a font-size token from a rendered 11 px label, and that is the gap this directory exists to close.
