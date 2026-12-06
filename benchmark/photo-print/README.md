# Photo-print landing pages: the same brief with and without the skill

[Before and after figure](../../assets/before-after.png) · [Korean notes](notes.md) · [Audit script](audit.py) · [Audit result](audit.json)

The pair used in the top-level README. Both pages carry the same information about Hanroll, a fictional subscription that prints 36 photographs a month onto matte paper: hero, three steps, price and inclusions, four questions, footer. One page was written straight from the brief. The other was written with the skill's four AI-default tells forbidden and its structure check applied.

The copy is Korean on both pages. The comparison is about structure, not language, and the service, prices and dates are invented.

## Files

| File | What it is |
| --- | --- |
| `plain-ai.html` | The default page, self-contained, 20 KB |
| `gestalt.html` | The same content with the skill applied, self-contained, 818 KB (12 photographs inlined as data URIs, no external requests) |
| `audit.py` | Counts the four tells in the rendered markup of each file and writes `audit.json` |
| `notes.md` | Korean build notes: the concept, the structural axes, what was verified and what was not |

## Audit

Counted by selector and character in the saved HTML, with comments stripped, not judged by a model:

| Tell | `plain-ai.html` | `gestalt.html` |
| --- | ---: | ---: |
| Eyebrow label | 7 | 0 |
| Italic word inside a heading | 1 | 0 |
| Decorative `01 / 02 / 03` section numbers | 3 | 0 |
| `→` or `↗` on an action | 5 | 0 |

Run it with `python3 audit.py`. It reports each pattern separately and totals nothing, so a page can be checked again after an edit.

## What this is not

A visual comparison of two saved pages, not a user study or a preference measurement. Nobody outside this project rated either page, the four counts say nothing about whether a page is good, and the skill version is slower to read on purpose — it needs 3,540 px against 4,856 px, and puts a working contact sheet where the default page puts three feature cards. Both were captured in headless Chromium at 1280 × 800 and 390 × 844, with no horizontal overflow and no console errors.
