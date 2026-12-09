# Design plan — landing v3, built under the orchestrator

Target: `docs/index.html` (published at https://hoonex.github.io/gestalt-design-skill/), `site/index.html` kept in sync.
Brief: the page has to stop reading as a notepad of rules on a phone. It must carry the skill's own method — four stages, three gates, a slop score — and show it working, at 360 and 1280, in Korean and English, with the existing `/compare/`, `/recipes.html` and GitHub links intact.
Author: art director stage, 2026-12-09. No implementation code in this file.

## 1. The misread and the one action

**Misread:** "this is a nice-looking style guide" — a page of paragraphs about taste that a visitor files away and never installs.
**One action:** the visitor presses *Re-measure* on this page and watches the gate it describes return a number about the page they are reading, then reads the four stages that produced it.

Everything below answers those two sentences or is cut.

## 2. Reference synthesis

What the five references share (REFERENCE_SCOUT.md §"What they share"): a light ground, a headline followed by panels, one rounded panel with a hairline border as the only container, the product shown as a picture of itself, body 14–16 px against display 46–50 px. Their line is **the page as a catalogue of finished things**.

This direction keeps two things from that line — the container discipline (one frame family, concentric radii) and the display/body jump (4× rather than 3×) — and refuses the rest: the ground is an ink bench, the first viewport's largest object is a live measurement instead of a headline or a screenshot, and the page never shows a picture of the skill. It *is* the skill running.

## 3. Three directions

| Axis | A · Bench (chosen) | B · Margin commentary | C · Control room |
| --- | --- | --- | --- |
| Columns in the first viewport | 2, asymmetric 7/5: headline left, live gate ledger right | 3: a narrow annotation column, a measured text column, a data column | 1: a full-bleed pipeline strip with the headline inside its first node |
| Where the primary action lives | docked in the ledger's header (*Re-measure*), page CTA under the headline | inline in the sentence that makes the claim ("open the gate") | at the end node of the pipeline (*Deploy*), which is also the install |
| Density above the fold | high: 7 ledger rows and a score, plus 4 lines of headline | low: one paragraph, one annotation, one number | medium: 7 stage chips and one artifact panel |
| Primary interaction metaphor | press / switch — run it again, toggle a cue | scroll / expand — open the note beside the claim | step — move a cursor along the process |
| Container model | open bench with rules; exactly one raised proof sheet per band | open text with hairlines, no boxes at all | nested panels: one frame around a working area |

Any two differ on all five axes.

**Risky move each, and why this product carries it**

- **A:** the biggest object in the first viewport is a number the page computes about itself, and it can fail in public. Carried because the product's whole claim is that a review produces numbers; a page that only describes the scoring is the misread.
- **B:** margin apparatus in the redline tradition — notes in the outer column, one strikethrough of a phrase the page refuses to use. Carried because a review skill is a document that annotates; risk is that at 360 px a margin column becomes unreadable, so it would have to collapse into footnotes and lose its point.
- **C:** the page's own structure is the diagram — one continuous line with seven nodes, and the visitor can only scroll along it. Carried because the orchestrator is a process; risk is that the reference material (skill files, recipes) disappears behind the metaphor.

**Tradeoffs**

- A makes the method visible at a glance and gives the page a working instrument; it makes the *prose* harder to skim, because numbers take the place of sentences. A viewer will tell by whether they press the button.
- B makes the argument legible as reading; it hides the method in annotations and dies on a phone.
- C makes the sequence unforgettable; it hides everything that is not on the line.

**Choice: A.** Its tradeoff is the one this brief can pay — the page already lost the "notepad" reading, and the numbers are the content, not an ornament. From B I keep the annotation idea in its disciplined form: every band carries one measured fact in a mono column, not a margin essay. From C I keep the stepper, demoted to one band's real UI surface.

## 4. Band map

| # | Section (anchor) | Job | Heading position | Columns at 1280 | Columns at 360 | Density | Composition | Motion intent | Signature |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | bench (`#bench`) | prove a review ran, run it again | left, inside the 7-col cell | 7 / 5 split | 1, ledger under the headline | high | ink workbench, one raised ledger | ledger rows fill once on load; count-up on demand | yes — the gate-A ledger |
| 2 | evidence (`#evidence`) | name the misread with the benchmark's own numbers | left, over the narrow cell | 5 / 7 (text / specimens) | 1, two specimens stacked | low | proof sheet, two small specimens | none | no |
| 3 | stages (`#stages`) | let the visitor walk the four stages and three gates | left, above the strip | 3 / 9 (node list / artifact) | 1, chip strip above the panel | medium-high | full-bleed ink bench, artifact panel | panel slides in from the side it lives in | no (repeats the ledger's table grammar) |
| 4 | grouping (`#grouping`) | operate a real screen and watch grouping change | right, over the control rail | 8 / 4 (screen / controls) | 1, screen first | high | proof sheet, screen flush to the left edge | cue change settles in one frame, 120 ms value flash | no |
| 5 | slop (`#slop`) | score a specimen by pressing its signals | left, small, beside the score | 8 / 4 (specimen / signals) | 1, score, specimen, then signals | high | ink bench, one framed console | meter fills with transform, number counts | no (same instrument, second instance) |
| 6 | gates (`#gates`) | list what each gate counts and what fails it | left, as a table caption | 1 table, 3 columns | 1, definition rows | high | open table, no panel, edges used | none | no |
| 7 | install (`#install`) | hand over the two lines and the prompt | centred | 1, 620 px measure | 1 | low | ink field, centred, wide margins | copy state answers in 180 ms | no |

Rhythm check: heading positions read left → left-narrow → left-above → **right** → left-small → left-caption → centred; densities high → low → medium-high → high → high → high → low. No three consecutive rows share heading position, column count and density. Band 7 is deliberately symmetric: it is the arrival frame.

## 5. Tokens

| Token | Value | Floor |
| --- | --- | --- |
| `--bench` (ground, ink field) | `#12150F` | — |
| `--bench-2` (raised on bench) | `#1B1F17` | surface separation by tone, not border |
| `--bench-3` (hairline on bench) | `#262B21` | ≥ 1.2:1 against bench-2 so it is seen as a line |
| `--proof` (second ground) | `#E9EDE4` | not white, not neutral grey |
| `--sheet` (raised on proof) | `#F4F6EE` | child of a proof panel is 1 step lighter |
| `--ink` (on bench) | `#E8EBDF` | 13.5:1 on bench |
| `--ink-2` (on bench) | `#ADB5A6` | 8.8:1 on bench |
| `--ink-p` (on proof) | `#171B15` | 14.9:1 on proof |
| `--ink-p2` (on proof) | `#4C5448` | 6.4:1 on proof |
| `--signal` (accent, ink field only) | `#D6EE58` | 14.3:1 on bench; never set as text on proof (1.3:1) |
| `--signal-deep` (accent as ink on proof) | `#47580C` | 6.63:1 on proof, 7.22:1 on sheet |
| `--alert` (fail, ink field) | `#FF8A66` | 8.6:1 on bench |
| `--alert-p` (fail, proof) | `#A8351C` | 5.6:1 on proof |
| type scale | 11.5 / 14 / 16.5 / 18.4 / 26.4–40 / 41.6–67.2 px | display ≥ 2.5 × body at every width (360: 41.6/16.5 = 2.52; 1280: 67.2/16.5 = 4.07) |
| line-height · measure | 1.6 · 58ch (text), 66ch max | 1.5–1.65, 42–66ch |
| spacing | 4 · 8 · 12 · 20 · 32 · 52 · 84 px | group gap ≥ 2 × inner gap |
| radii | 22 (bench panel) · 14 (panel) · 9 (control) · 6 (chip) · 999 (language switch only) | inner = outer − padding (22 − 8 = 14; 14 − 5 = 9) |
| elevation | raised: `0 1px 2px rgba(10,16,8,.18), 0 26px 60px -44px rgba(0,0,0,.9)`; recessed: `inset 0 1px 0 rgba(255,255,255,.04)` | two levels, warm-black shadows, no third |
| motion personality | *calibrating instrument* — data settles fast and does not bounce; panels move on a short spring | named, not "smooth" |

Accent budget: `--signal` appears on at most two surfaces per viewport (the score figure, the selected node). Contrast checked per pair in CONTRACT.md after the render.

## 6. States

| State | What changes |
| --- | --- |
| ledger idle → running | rows read `—`, then fill left to right 40 ms apart; the score counts to its value |
| ledger pass | score figure in `--signal`, word "pass" in ink-2 |
| ledger fail | score figure and word in `--alert`, the failing row keeps its measurement |
| stage node selected | node gets the bench-2 fill, `aria-selected="true"`, a 2 px signal rule on its leading edge; artifact panel swaps |
| stage node hover | fill 1 step up, no movement of layout |
| language switch | all `.l-en` / `.l-ko` swap; `html[lang]` and `aria-pressed` follow; dynamic readouts re-render |
| grouping cue on/off | `aria-checked` flips; rows re-flow in one frame; group/border/emphasis counters update; a status line announces the result |
| slop signal on/off | `aria-pressed` flips; score, meter and verdict update; the meter crosses its 5 % threshold mark |
| copy idle → copied → failed | button label and a 2 px under-rule; on clipboard refusal the command block is selected and the label says what to press |
| focus-visible | 2 px `--signal` ring (bench) / 2 px `--ink-p` ring (proof), offset 3 px, never clipped by `overflow` |
| pressed | `scale(.985)`, 1 px down, 130 ms |
| reduced motion | every value is present in its end state on first paint; panel swaps are instant; no count-up |
| empty | not applicable: every surface has real content (this page's measurements, the benchmark's numbers, the shipped files) |

## 7. Signature detail

**The gate-A ledger.** A seven-row table in the first viewport whose every value is measured by the page itself at load: default tells, slop score with its signals, contrast floor with the worst pair, targets under 24 px, overflow at the current width, distinct token colours, band count. Press *Re-measure* and it runs again. It is informative (the numbers move only if the page changes) and operable; it is the one device a visitor remembers, and it is the argument of the skill demonstrated rather than described.

## 8. Copy

**Lexicon (12):** band · gate · tell · slop score · common region · hit area · measure · token · contrast floor · reduced motion · convergence · pilot section.
**Headline words** are drawn from it: "four stages", "three gates", "passes", "fails", "bands", "score". Every heading below traces to this list, the brief, or a measured number.

**Five generic phrases banned on this page:** "everything you need" · "built for modern teams" · "take it to the next level" · "seamless" · "the future of design". Also banned: an adjective-only headline, and any count without a source.

**Voice:** a bench readout speaking to the person who builds screens — short declaratives, a number where the sentence would otherwise boast, no exclamation, no second-person hype, no "we". Korean: `-습니다` 담백체, 숫자를 문장 앞에, 번역투 금지.

Headlines as they will ship:

- h1 EN "Four stages decide. / Three gates count." · KO "네 단계가 정하고, 세 게이트가 셉니다."
- h2 EN "Two runs, same brief, same paper." · KO "같은 브리프로 두 번, 결과는 같은 종이."
- h2 EN "Seven nodes, and the file each one leaves." · KO "일곱 노드, 각자가 남기는 파일."
- h2 EN "Grouping lands before the first word." · KO "묶음은 첫 단어보다 먼저 도착합니다."
- h2 EN "Score a page by pressing its signals." · KO "신호를 눌러 페이지의 점수를 매겨 보세요."
- h2 EN "What fails a page, and who counts it." · KO "무엇이 페이지를 떨어뜨리는지, 누가 세는지."
- h2 EN "Two lines, and the prompt." · KO "두 줄, 그리고 프롬프트 하나."

## 9. Layout repetition budget

- Uniform card grids: **zero**. The specimens in band 2 are two 1:1 comparisons, the screens in 4 and 5 are single workbenches, band 6 is a table.
- No two consecutive bands share composition (see band map).
- At least one real UI surface: four — the ledger, the artifact panel, the grouping screen, the specimen console; all carry real data and are operable.
- One deliberately asymmetric band: band 2 (5/7), because the claim must be read before the specimens that prove it; the eye crosses left to right and lands on the two thumbnails already carrying the argument.
- Padding and radii come from the scale and nest; no single value on every surface.

## 10. Non-goals and forbidden moves for builders

- No eyebrow label above any heading, no italic word in a heading, no decorative `01/02/03`, no arrow character on a control.
- No colour outside the token table; no new radius, spacing value, keyframe or dependency. No webfont, no external request of any kind (the page's footer promises one HTML file and no tracking).
- No invented copy: every number is a measurement or a file in this repository; if it cannot be sourced, it does not ship.
- No screenshot of the skill, no stock icon family. At most three drawn marks: the gestalt glyph in the rail, the arrow-free copy mark, the tick rule.
- No scroll entrance on each band, no looping animation.
- `/compare/` and `/recipes.html` are untouched; their entry points must keep working.

## 11. Convergence and slop audit

Defaults this brief would produce by itself: a light cream page, a split hero with the file tree on the right, three feature cards, one clay accent, a fade on every band. **None survive.** The cream, the split hero, the file tree panel and the clay are all replaced; the three cards are removed and replaced by a table and two workbenches; no band fades in.

Predicted Slop Score: **0.0 %** — no eyebrows, no italic headline words, no decorative numbers, no arrows, no lexicon-banned words, no repeated three-column grid, no gradient blob, no stock icon family, no filler copy, no three identical consecutive bands, no decorative motion. Signals kept: none. At seven bands the capacity is 21 points; the budget spends zero on decoration and all of it on the four real surfaces.

Gate B risk to watch: a page with no slop signal can still be merely clean. The answer is the risky move (a measurement as the first viewport's main object) and the fact that the page's ground and skeleton match no previous row in the log.
