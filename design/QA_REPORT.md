# Gate report

Page: `docs/index.html` (mirrored to `site/index.html`) · build of 2026-12-09 · four stages, then three gates, run under `skills/gestalt-ui-review/references/orchestrator.md`.
Widths rendered: 360×800 and 1280×900 in Chromium (Playwright 1.65, headless), both languages (`?lang=en`, `?lang=ko`).

## A · numbers

```sh
node scripts/audit.mjs docs/index.html
python3 scripts/measure-playwright.py docs/index.html qa 360 1280
node scripts/audit.mjs docs/index.html --report qa/report-360.json
node scripts/audit.mjs docs/index.html --report qa/report-1280.json
```

`--render` launches Chromium through Node's Playwright, which is not installed in this environment, so the render pass evaluated the same expression (`scripts/measure.js`) through Python Playwright and merged it with `--report`. `scripts/measure-playwright.py` is that driver, committed so the pass can be repeated.

| Round | Command | Viewport | Slop | Blockers | Tells | Contrast fails | Targets < 24 | H-scroll |
| --- | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | static | — | — | 0 | 0 | — | — | — |
| 2 | render | 360×800 | 0.0 % | 0 | 0 | 0 | 0 | 0 (scrollWidth 360 = innerWidth) |
| 3 | render | 1280×900 | 0.0 % | 0 | 0 | 0 | 0 | 0 (scrollWidth 1280 = innerWidth) |

Slop signals: **none fired.** The page computes the score on itself on every load — six measurable families (tells, lexicon, three-column grids, gradient blobs, filler copy, infinite loops) divided by `3 × bands` — and prints `0.0 %` in the hero ledger. Checked by hand as well:

| Signal | On this page |
| --- | --- |
| eyebrow label above a heading | 0 (no small tracked label precedes any heading) |
| italic word in a headline | 0 (`em` in the specimen only, which is excluded) |
| decorative section numbers | 0 (the `1 2 3 4 A C B` in the stage strip is the orchestrator's real order) |
| arrow on a button or link | 0 (the one `→` is inside the specimen's mock button) |
| lexicon headline | 0 |
| identical three-column card grid | 0 (the two diagrams use flex rows on purpose) |
| gradient blob as the page's device | 0 (the only radial gradient is the specimen's) |
| filler copy | 0 |
| three identical consecutive bands | 0 (band map alternates: ledger, 5/7 split, workbench, right-headed bench, console, open table, centred finish) |
| decorative motion | 0 (no entrance per band, no loop) |

Also measured: 13 distinct hex values (the token table), 7 distinct radii, 4 ground colours, 1 accent colour, display/body 2.59× at 360 and 3.41× at 1280, 207–208 text elements contrast-checked with 0 failures, worst pair 5.55:1, 0 targets under 44 px, 0 nested-radius mismatches.

Two render notes are open by choice:

- **Four ground colours** (advisory, threshold 3): ink field, ink-raised well, proof sheet, and the specimen's own paper inside a labelled frame.
- **19–20 regions** (advisory, threshold 14): most are controls (stage chips, switches, signal rows) that are expected to look operable; the content regions are the ledger, the artifact panel, the screen and the specimen console.

## B · perception

Looked at: `documents/gestalt-site-v3-qa/gestalt-v3-en-1280.png`, `-360.png`, the Korean pair, and grayscale and 4 px blur derivatives of the 1280 first viewport.

- **First glance** — the ledger plate and its `0.0 %` figure. The headline is larger in area but the accent puts the measurement first, and the measurement is the object of the task.
- **Squint** — two clusters survive: the headline block, and the raised ledger. Nothing else competes above the fold.
- **Grayscale** — the band boundary (ink → proof), the ledger's frame and the primary button all remain without colour; the accent carries no meaning alone.
- **Count** — 7 bands, 2 emphases above the fold (the figure, the primary button), 1 accent, 1 first-viewport decision: the measurement sits beside the headline instead of a screenshot.
- **Signature** — the gate-A ledger: operable (press *Re-measure* and it measures the page in front of you), informative (every row is a real measurement), and the same instrument the slop console uses on a specimen.
- **Risky move** — present, not softened: the largest object in the first viewport is a number the page computes about itself, and the page never shows a picture of the skill.
- **Real surface** — four: the live ledger, the artifact panel carrying this build's actual `design/*.md` excerpts, the twelve-row settings screen, the specimen console.
- **Copy** — domain language (band, gate, tell, slop score, common region, measure, pilot section). The two claims that could have been generic are sourced: the convergence quote and the 758/959 px tradeoff both come from `benchmark/rounded/README.md`.
- **Motion purpose** — every transition maps to a row in `MOTION.md`: the ledger filling once on load, a panel sliding from the side it lives in, a meter interpolating, a press acknowledging. No entrance per band, nothing loops.
- **Convergence** — against the previous row of `design/REFERENCE_LOG.md`: ground (cream → olive-black), accent (clay → phosphor), first-viewport skeleton (split hero with a file tree → console beside the headline) differ on 3 of 3.
- **Distinctiveness** — asked what this is, a first-time viewer answers "a design skill that scores pages", not "another design guide".

Verdict: **pass**.

## C · real use

- **Tab order** — DOM order, 26 stops walked at 1280: skip link → brand → 8 nav links → language switch → hero copy → SKILL.md → Re-measure → stage tab → artifact panel → grouping switches → signal switches. No trap, no unreachable control.
- **Focus** — a 2 px ring at every stop (lime on ink, ink on proof); no stop focused a clipped element. The skip link is the only off-screen stop, by design.
- **Stage strip by keyboard** — Arrow keys, Home and End move selection and focus; `aria-selected` and the panel's file name follow (`design/DESIGN_PLAN.md` → `design/QA_REPORT.md § B`).
- **Touch at 360** — every control is ≥ 44 px in both dimensions; the primary action is in the first viewport; switches and chips are 44 px tall with 2 px gaps covered by `::before` bands.
- **Zoom** — 200 % text and a 640 px viewport (200 % page zoom): scrollWidth equals innerWidth, no control crosses the viewport edge, layout reflows to one column.
- **States by keyboard** — language switch, five grouping switches, eight slop signals, both presets, both install tabs and their panels: operable and announced (`aria-pressed`, `aria-selected`), with a `role="status"` line for the grouping result.
- **Reduced motion** — with the preference on, the ledger paints final values (rows at opacity 1), the meter is at its end value, panel swaps and press scale are off. States are shown, not removed.
- **Input parity** — nothing needs hover or a precise pointer; the squint check is a button.

## Fixed

| Finding (gate) | Element | Change | Re-checked |
| --- | --- | --- | --- |
| A · nested radius 999 inside a 22 px panel | `.meter` | 2 px bar, not a pill | render clean at both widths |
| A · 3 targets at 36–40 px | `#remeasure`, presets | 44 px | 0 under 44 |
| A · headline wrapped to 4 lines | `.hero__text` | removed the `ch` cap; the column sets the measure | 2 lines at 1280 |
| A · stage strip spilled 48 px past its measure | `.pipe__tab` | `min-width:0`, wrapping, scroll strip below 1024 | nothing past the right edge |
| A · both install panels visible | `.panel[hidden]` | `display:none` | the prompt tab hides the terminal block |
| A · specimen headline read as one word | `.frame__head` | clean and alternate spans instead of one hidden span | reads as a page at both widths |
| C · grouping rows centred by their pseudo-element | `.row` | value pushed with `margin-left:auto`; dot replaced by the value's own similar style | rows align left at 360/900/1280 |
| C · file-list labels collided at 360 | `.file` | stacked below 600 px | readable |
| B · two wireframes labelled at four corners; the convergence was asserted in prose only | `.specimen__cap`, comparison | one left label per specimen, and the traits moved into a four-row table whose first three rows are identical and whose last row is the one number that differs | the diagram now shows the convergence instead of claiming it |
| B · the specimen was three empty bars | `#frame` | thumbnail plus two text bars per card, a footer rule, page-like proportions | looks like a page, still a specimen |

## Open

- **Four ground colours** (A, advisory). Kept: the fourth is the specimen's paper inside its frame, not a section ground. A fifth would be a palette fault.
- **19–20 regions** (A, advisory). Kept: most are controls.
- **Korean headline breaks to three lines at 360** ("세 게이트가 / 셉니다."). Accepted: a 44 px display is the floor that keeps display/body at 2.5× against a 17 px body, and "세 게이트가 셉니다." does not fit 320 px. Shrinking the display would fail gate A's type-contrast check.
- **Safari was not rendered.** Two horizontal scrollers use `mask-image` for the edge fade; without it the strip still scrolls, only the fade is missing.

## Not verified

- No screen reader was run. Keyboard order and ARIA state were verified by script, not by an assistive technology.
- The GitHub Pages deployment was verified by the workflow run and by fetching the published page, not on physical hardware. The phone render here is Chromium at 360 CSS px, DPR 2.
- No independent viewer was asked "what is this": the distinctiveness row is my reading, marked as such.
