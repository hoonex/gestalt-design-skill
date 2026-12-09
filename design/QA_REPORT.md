# QA report — landing v4 (proof sheet)

Local build, 2026-12-09. Target `docs/index.html` (mirrored to `site/index.html`). Nothing pushed; this file records what was measured, and by what.

## Gate A — numbers

| Count | 1280×900 | 768×900 | 360×800 | 640×450 (200 % zoom of 1280) |
| --- | --- | --- | --- | --- |
| Horizontal overflow | 0 px | 0 px | 0 px | 0 px |
| Targets under 24 px | 0 | 0 | 0 | 0 |
| Duplicate ids | 0 | 0 | 0 | 0 |
| Console / page errors | 0 | 0 | 0 | 0 |
| Fonts loaded (GS Serif, GS Sans) | yes / yes | yes / yes | yes / yes | yes / yes |
| Page height | 6,377 px | 7,638 px | 8,749 px | 8,053 px |

Measured on `http://127.0.0.1/…/index.html` (a real origin, not `file://`, so the self-hosted fonts load under CORS as they will on Pages).

**The four tells:** eyebrow label above a heading 0 · italic word in a heading 0 · decorative 01/02/03 0 · arrow on a button or link 0. Checked by grep for `→ ↗ › »` (0 hits) and by reading every heading. The stage numerals 1–4 in the procedure table are sequence markers inside a table, not section numbers over headings; the running head on each band is a full-width rule carrying the book title and the section, not a coloured kicker.

**Slop score:** 0.0 % at load — 7 bands, capacity 21 points, 0 signals present. Pressing the scorecard's "reproduce the default pass" sets every signal and returns 61.9 % (fail); one +1 signal returns 4.8 % (pass), two return 9.5 % (fail), which is the arithmetic the band describes.

**Contrast, measured in the browser:** body/paper 7.6 : 1 · secondary/paper 7.6 : 1 · paper/ink band 15.5 : 1. The palette's smallest text (`--ink-3` `#5F5A4E` on `#F2EEE4`) measures 5.9 : 1, above the 4.5 floor.

**Weight:** 97 KB single file, 136 KB of self-hosted woff2 (subset to the 485 characters the page uses), no dependency, no external request, no analytics.

## Gate C — real use

- Keyboard: 40 tab stops walked; every stop showed a 2 px outline (0 stops without). The first stop is the skip link, which moves focus to `#main`.
- The stage list is a real tablist: arrow keys move selection and focus, Home/End jump to the ends.
- The bench and install tab strips answer to click and Left/Right arrows after focus.
- Copy buttons fall back to `document.execCommand` when the Clipboard API is refused, and the label returns after 1.6 s.
- Reduced motion: every transition computes to 1e-06 s; all values are present in their end state on first paint (the meter, the score, the corners).
- Touch: the grouping switches are 52 px tall, the slop rows 44 px, the stage tabs 44 px; the range handles are 11 × 20 px with a 26 px hit band.
- Zoom: 640 × 450 (the layout a 1280 screen sees at 200 %) has no overflow and keeps the four-item nav on one row.

## Gate B — perception

| Check | Observation |
| --- | --- |
| First glance | the headline is the largest object, then the procedure table; nothing floats over the paper |
| Squint | the four stage cells and the gate cell survive; the hero reads as three blocks |
| Grayscale | groups and boundaries are hairlines and tints, not colour; only the vermilion note loses meaning without hue, and it is a note |
| Count | one accent (vermilion `#A9401F`) on: the hero note, the selected stage rule, the pressed switches, the two chosen seats, the 5 % threshold, the gate letters and the admission in band 2 |
| Signature | the procedure table in the fold, the dimension bar that measures the screen's own gap, the running head + folio, crop marks |
| Risky move | the page argues against convergence while being warm paper with a serif — and says so, in the correction colour, in band 2 |
| Real surface | the booking screen is real markup with real rows; the instruments read their values from the DOM (`getComputedStyle`), not from constants |
| Copy | no sentence could move to another product's page; the lexicon is band, gate, stage, artefact, cue, measure |
| Template variants | no dark ground with neon, no translucent figure card, no grey skeleton box (the v3 build's three failures) |

Verdict: pass, with one judgement call worth recording — the page is deliberately quiet above the fold, and its instruments start in band 4. A viewer who only sees the first screen sees type, a table and five measured numbers; that is the direction, not an omission.

## What was not done

- Not pushed, not deployed. Nothing on `hoonex.github.io` changed.
- `compare/` and `recipes.html` were not touched; both are linked from the nav, the index and the footer.
- `screenshots/` (README captures) still shows the v3 landing; it becomes stale when this merges.
- Gate B is a judgement from rendered screenshots by one agent, not a second reader; it is reported as such.
