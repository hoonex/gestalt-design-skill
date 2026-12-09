# Mise — one settlement console, built twice

The live comparison is [`/compare/`](https://hoonex.github.io/gestalt-design-skill/compare/): [`baseline.html`](baseline.html) and [`with-skill.html`](with-skill.html). This note records what was looked at, which directions were drawn, which one was kept, and what was checked. Both pages were written for this repository as a demonstration — not a timed model run, and not a user study.

## The brief

> A settlement console for a four-site restaurant group. It has to close Monday 7 December: four tills, four card batches, 3,741 payments, one deposit at 09:40, and one difference a person still has to decide. English, GBP, no external requests.

The page is a product page for that console, and the console itself is the page's first object. Nothing in either page mentions the skill, a variant, or an experiment.

## Sources opened

Opened in a browser on 9 December 2026 (KST) before any layout was drawn. Nothing below comes from a search snippet.

| Source | What was visible | Adopted | Left behind |
| --- | --- | --- | --- |
| [Stripe Treasury](https://stripe.com/treasury) | A hero that is the product: balances, incoming payments, a transfer review, all with real amounts; "What's included" as a plain list | Money set as the page's largest type, with the arithmetic next to it | The multi-product sprawl of cards inside cards |
| [Linear](https://linear.app) | A dense work surface in the first viewport, `Fig 0.1` annotations, no marketing wrapper above the product | The product surface as the hero; annotation labels that carry a number | `Fig` numbering: it dresses sections as figures, which is the numbered-section tell in another costume |
| [Raycast](https://www.raycast.com) | Keyboard-first language, a function-key strip, feature lists as short labelled lines | Small labelled lines under a heading, at reading size | The keyboard strip: this console is pointer-first |
| [MarginEdge](https://www.marginedge.com) | Domain vocabulary for restaurant back office, per-location pricing, POS integrations named one by one | The settlement vocabulary (Z-report, batch, payout) and £ per site per month | "Trusted by 12,000+ restaurants": a public claim this page cannot source |
| [Ariakit](https://ariakit.org) | Unstyled primitives, list and table density, hit areas that continue between items | The hit band between nav items, and list rows as the operable unit | Its component demos as a look |
| [Land-book](https://land-book.com/) | The gallery index and its filters; the section types a real product page is made of | The band order: statement, work surface, evidence, price, quiet close | The gallery's gradient-and-glass house style |

Discovery question: *how does a page show the money moving — gross, fee, hold, deposit — as the thing you operate, instead of describing it beside a screenshot?*

## Three directions

| Axis | A · Closing sheet | B · Ledger note | C · Till handoff |
| --- | --- | --- | --- |
| Columns in the first viewport | Two: claim and figures above, then a full-width sheet | One measured column, margin notes, the sheet below the fold | One centred object: a receipt roll you scroll |
| Primary action | Select a site inside the sheet | Read: anchors and notes | Drag the receipt |
| Density above the fold | 4 batches, 5 fee lines, 1 deposit time | 1 claim, 1 figure | 1 receipt, 4 lines |
| Interaction metaphor | Operate a closing sheet | Read a ledger | Pull a paper receipt |
| Container model | One sheet, hairline rows, one ink strip | Open text with rules | One narrow roll with zigzag edges |

**Kept: A.** B was calmer and better typeset, but a page about reconciliation has to be operable, and a single measured column pushed the sheet — the actual object — below the fold. C put a paper metaphor where the data was, which made the numbers decorative. One idea survived from B: the annotation line under each evidence table, stating which side is which. One from C: the advice's document id and barcode, kept because it is the document the deposit is made from.

## Band map

| Band | Job | Composition |
| --- | --- | --- |
| Masthead | Orientation | logo, five anchors, one action |
| Opening | State the claim | two columns, claim left, figures right |
| Sheet | The work surface | full-width workbench, edges used |
| Week | The money over seven days | seven bars, today isolated in the one accent |
| Exception desk | Two things set against each other | asymmetric 1:1.4, list against evidence |
| Close clock | A sequence | five stops on one rail, today's stop marked |
| Integrations | Peers | table, not cards |
| Pricing | Claim plus a small table | asymmetric split |
| Access | Air before the close | one column, wide margins |
| Footer | Close | ink ground, four columns |

Three consecutive bands never share heading position, column count and density: the sheet is full-width, the week is a chart, the exception desk is a split.

## Palette and type

The product's material is a printed settlement advice: cool copy paper, one ink, the stamp colour of a held line.

- Ground `#E3E7E2` and surface `#F6F8F4` (not `#fff`, not cream, not the repository's paper).
- Ink `#10191C`; secondary `#2E3B3E`; muted `#54615E`.
- One accent, `#A8431F`, used for today's bar, the selected row's inset rule, the held amount and the review state. `#1C6B4B` marks settled facts; it is never a fill.
- Radii: 0 on surfaces, 3 px on controls, 50 % on the status dot. No card radius anywhere.
- Type: Arial/Helvetica for text, the system mono for every figure, document id and time. One display size, no serif, no uppercase section labels.

## The arithmetic has to reconcile

The page is checked against itself: the four site nets sum to £52,752.84, the held £100.00 leaves £52,652.84, and each advice's fee lines equal its own net. The fee figures are 1.35 % card, 0.40 % platform and 20 % VAT on both, rounded to the penny per site.

## Checks run

`node scripts/audit.mjs`, static pass, both pages:

- baseline: 5 warnings (9 eyebrows, 1 italic word, 6 arrows, 2 contrast pairs), 3 notes (32 hex values, 9 radii, heading skip). Merged with the measured pass: **2 blockers, 9 warnings, 6 notes** — 13 eyebrows, 1 italic word, 6 section numbers, 6 arrows, 22 contrast failures, 12 targets under 24 px.
- with-skill: **0 blocker, 0 warning, 0 note** on the static pass. Merged: 0 blocker, 0 warning, 2 notes (two controls under 44 px — the skip link and the sheet's text link; 27 bordered or shadowed boxes, all of them table rows and section rules). Measured: 0 contrast failures, 0 targets under 24 px, 1 accent, 2 grounds, nested-radius mismatches 0, display ratio 3.5×.

Two of the baseline's contrast failures are the measurer reading white text over a gradient as black-on-white; they were checked by eye and do pass. The rest are real: the light-grey logo row, the small caption text and the disabled-looking link colour.

Playwright, Chromium:

- Widths 320, 360, 390, 430, 768, 900, 1024, 1280: horizontal overflow 0 at every width.
- States: choosing Bristol reveals the held line and updates the advice to £10,904.11; the three open items swap the evidence table; "Mark resolved" writes a status line under the table.
- Keyboard: rows and items are buttons; Enter on Hoxton selects it and moves `aria-pressed`; focus rings are the ink colour on light ground and the surface colour on the ink strip.
- Motion: transitions are transform, opacity, background and colour only; under `prefers-reduced-motion` every transition is off.
- Grayscale at 1280 and 390, with radii removed: reading order, group boundaries and the location of the action still differ from the baseline.
- No external requests: one HTML file per page, system fonts, inline SVG only.

Not verified: no screen-reader pass, no real-device test, and no independent reviewer — the comparison of the two pages is a self-review. The audit is a first pass, not a verdict; each finding above was confirmed by eye in local captures at the same viewports and widths.
