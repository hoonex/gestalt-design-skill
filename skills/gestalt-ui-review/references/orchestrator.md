# Multi-agent orchestrator

Four stages, three gates. The single-agent workflow in SKILL.md asks one model to decide a design, specify its edges, animate it and judge it in one pass; under that load it regresses to the middle of its training — split hero, three cards, one accent, every band at the same left edge, a fade on everything, and a headline that could belong to any product. Separating perception, specification, motion and judgement keeps each one sharp, and keeps the decision made before any markup exists.

Use this mode when the target is a whole page or app shell, when several sections have to hold one rhythm, and when two or more builders or models are available. For one component, a narrow copy fix, or a screen nobody can render, the single-agent path is cheaper — and gate A cannot pass without a render, so do not start here.

## The floor is not a uniform

The disciplines in SKILL.md are one list at two different strengths, and mixing them is what makes a disciplined build look like every other disciplined build. Split them before anything else.

| Hard guardrail (gate A, no exception) | Creative territory (gate B, judged, never capped) |
| --- | --- |
| The four default tells, unless DESIGN_PLAN.md carries the sentence that earns one | Structure: column counts, asymmetry, band order, centred or full-bleed, how many bands |
| Slop Score under 5% (§ below), with the copy lexicon and the layout repetition rules | Type: the scale ratio, the size of a jump, tracking, a second family if the product earns it |
| Body text ≥ 4.5:1, large text ≥ 3:1 | Ground, material and accent: dark or light, saturated or quiet, grain, glaze, paper |
| A visible focus ring on every interactive element | Texture: borders or none, shadow depth, gradients, illustration, photography |
| No horizontal scroll at 360, no element past the right edge | Motion: choreography, timing personality, spring or ease, scroll behaviour |
| Targets ≥ 24 px, 44 px where a thumb is the input | Density: one sentence or a twelve-row workbench |
| No transition on layout properties | The signature device, the voice of the copy, the one thing a visitor remembers |
| `prefers-reduced-motion` shows the end state | A real UI surface: a table, chart, form or board with real data |

Read the table as a floor and a field, not as a longer and a shorter leash:

- A guardrail keeps the page usable. It never decides what the page looks like, and it is never a reason for a plain or familiar choice. "It passes the lint" is not a design reason.
- A creative move never buys an exception from a guardrail. Two different gates check them, and a build passes only when both pass.
- A hard guardrail has exactly one escape: a sentence in DESIGN_PLAN.md naming the work the pattern does on this screen, for the four tells and the 44 px convention only. Contrast, focus, horizontal scroll, the 24 px floor and the Slop Score have none.
- If two pages from the same agent share ground, type family and first-viewport skeleton, that is convergence, not consistency. Consistency inside one product is required; a house style across unrelated products is a defect the reference log exists to catch.
- A direction with no risky move is a safe direction, and safe directions converge. Gate B sends back a page that is merely clean; gate A never does.

### Slop Score

A number for how much of the page is generic, on the same scale slop detectors publish: a page passes at **under 5%**, and the number is part of gate A, not a matter of taste.

**Slop Score = Σ signal weights ÷ (3 × sections) × 100.** Sections are the bands of the band map. Three slop points per section is the capacity; a page with eight sections can carry 24 points and pass below 1.2 of them.

| Signal | Counted as | Weight |
| --- | --- | --- |
| Eyebrow label, italic headline word, decorative `01/02/03`, arrow on a button or link | each occurrence | 1 |
| A headline or label from the generic lexicon (below) | each occurrence | 2 |
| Template feature copy: "Everything you need", "Built for modern teams", "Take it to the next level" | each occurrence | 2 |
| Identical three-column card grids, one after another | each repetition after the first | 3 |
| One padding and one radius on every surface, outside the token scale | each surface family | 2 |
| A gradient blob, a glass panel or a violet-blue hero as the page's main device | each | 3 |
| A stock icon family standing in for every concept | each section relying on it | 1 |
| Filler copy: "Learn more" with no object, "Get started" with nothing to start, lorem | each occurrence | 1 |
| Three consecutive bands with the same heading position, column count and density | each repetition | 2 |
| Decorative motion: an entrance on every band, a looping animation | each | 1 |

Worked example: eight sections, capacity 24. One stray arrow on a secondary link scores 4.2% and passes; an arrow plus a clichéd hero scores 8.3% and fails. The benchmark this target comes from reports 3% for a page built this way against 30% for a default model pass, and a detector that sees the page can only count what is on it — so the score is reported with its signals, never as a bare number.

**The generic lexicon.** Banned in any headline, lead, label or button, unless the product's own domain uses the word literally: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, best-in-class, "everything you need", "built for modern teams", "the future of X", "X, reimagined", "take it to the next level". The list is a floor, not the whole field: any sentence that could be pasted onto a competitor's page unchanged carries weight 2 on its own.

## The roles

| Stage | Role | Writes | Owns | Must not |
| --- | --- | --- | --- | --- |
| 1 | Reference Scout | `REFERENCE_SCOUT.md` | what is on screen elsewhere, in numbers | propose a layout, name a direction, write code |
| 2 | Art Director | `DESIGN_PLAN.md` | grouping, hierarchy, thesis, palette, type, copy lexicon, band rhythm, states, signature, creative risk | write implementation code, set motion timings, do CSS arithmetic |
| 3 | Spec owner | `CONTRACT.md`, tokens, shell | tokens as code, edge arithmetic, breakpoints, class names, semantics, fixture | change composition, invent motion, write copy |
| 3 | Motion owner (parallel) | `MOTION.md`, all motion code | transitions, scroll, springs, hover intent, micro-interactions, reduced motion | change layout, tokens, sizes or copy |
| 4 | Builders, two to four | section files and their CSS | implementing the plan inside the contract and the motion spec | add a token, a colour, a size, a radius, a dependency, a keyframe or a copy line |
| A | Geometry gate | `QA_REPORT.md` § A | counts: tells, Slop Score, contrast, targets, overflow, drift | judge taste, redesign, accept a blocker |
| B | Perception gate | `QA_REPORT.md` § B | first glance, distinctiveness, signature, risk, convergence | lower a guardrail or a Slop signal, ask for a colour tweak instead of a decision |
| C | Real-use gate | `QA_REPORT.md` § C | keyboard, touch, zoom, states, recovery, reduced motion | judge visual craft |

Stage 3 has two owners who run in parallel and hand over two documents; the contract freezes when both have delivered, and only then do the builders start. Each stage ends with its artifact on disk. Put the artifacts in the project, next to the page (`design/`), not in the skill folder.

## Stage 1 — Reference Scout

Read-only, with browsing. Its job is extraction, not taste.

1. **Write the visual question first**, from the brief's one misread: "how does a person see at a glance that this sheet is a settlement and not a monthly report?". A scout without the question collects a mood board.
2. **Read the reference log** at `design/REFERENCE_LOG.md` before opening anything (see the anti-convergence rules below).
3. **Collect three to five references.** At least one adjacent — the same job in a different product — at least one distant, from another domain whose composition you suspect, and at least two that are new to the log.
4. **Extract numbers, not adjectives.**

   | Capture | What it answers |
   | --- | --- |
   | columns and max-width at 1280 | grid |
   | items or rows visible at 900 px height, row height | density |
   | display / body ratio, line-height, measure in characters | type |
   | ground, ink and accent values, body contrast ratio | material |
   | the verbs the screen offers (press, switch, drag, scroll, nothing) | interaction |
   | one transition actually seen, with its duration and what triggered it | motion |
   | three words the screen's own copy uses that a generic page would not | vocabulary |
   | one mechanic worth adopting, one thing to reject | decision |

   "Dense" is not a measurement. "Twelve 44 px rows visible at 900" is.
5. **Name what all of them share.** That shared part is the convergence the director has to break, and naming it in stage 2 is cheaper than discovering it after the build.
6. **No direction, no layout sketch, no code.** A scout that recommends a hero has already done the director's job badly.

### Where to look

Open the source site, not the gallery card. A card is a thumbnail with no hover, no states and no mobile layout, and it is chosen by a curator for a different purpose than this brief's.

| Purpose | Open | What to pull |
| --- | --- | --- |
| Landing, product and marketing pages | godly.website · land-book.com · lapa.ninja · minimal.gallery · siteinspire.com | band order, hero composition, how much copy a band carries |
| Editorial, typography, data stories | fontsinuse.com · typewolf.com · pudding.cool | type pairing, measure, how a long read holds attention |
| Motion and interaction craft | motionsites.ai · tympanus.net/codrops · rauno.me/craft · emilkowal.ski | what moves, when, for how long; hover intent; press feedback |
| Real product UI and flows | mobbin.com · component.gallery · ui.land | real states, empty and error screens, navigation shapes |
| Systems and component specs | ariakit.com · vercel.com/design · polaris.shopify.com · atlassian.design | edge arithmetic, keyboard behaviour, token structure |
| Tools, dashboards, data-heavy screens | observablehq.com · two or three live competitors of this product | density, table and chart grammar, where filters sit |

The full directory — sixty places opened and checked on 9 and 10 December 2026, with free scope, per-situation recipes and eight rules against shipping a copy that reads as AI — is [reference-directory.md](reference-directory.md). Start at its thirty-second selection table.

Three cautions, because a directory is biased by design:

- **Two directories, one source.** A reference counts once, and at least two of them must come from different directories. Galleries over-index on their own taste: godly and land-book on the same minimal portfolio, mobbin on the same SaaS shell.
- **Never cite a site you did not open in this session.** A remembered site is the model's average with a URL attached.
- **Galleries show the finished state.** The one thing worth taking is usually the layout or the mechanic, not the palette; a palette taken from a gallery is how three projects end up cream.

### Anti-convergence rules

The log is small on purpose — one row per shipped page, append-only:

```markdown
# Reference log
| Date | Project | Ground / ink / accent | Type family | First-viewport skeleton | References opened |
| 2026-12-09 | Hanroll settlement | #fffdf8 / #1a1813 / #a63d25 | Instrument Sans + Mono | one column, workbench below | rauno.me/craft, mobbin.com, ... |
```

- **NC-1, new references.** Read the last three rows before collecting. At least two of the references you open must not appear in any of them.
- **NC-2, a different page.** The ground-and-accent family, the type family and the first-viewport skeleton must differ from the previous row on at least two of the three. If they do not, DESIGN_PLAN.md carries the sentence that earns the repetition — same brand system, same product family — or the direction changes.
- **NC-3, the default trio.** A near-black ground with a violet-blue gradient, a Linear/Stripe/Vercel clone chrome, and cream with black type and one clay accent are banned as a starting point. A developer tool may legitimately look like the second; a bakery may not. Banned means not the first direction, and at most one of three with a sentence.
- **NC-4, one family per project.** At most one reference per company or design system, so a project cannot become a tour of one vendor's components.

### The file

```markdown
# Reference scout
Visual question: <one sentence, from the misread>
Log check: last rows read on <date>; new references: <names>

## Opened
| # | Source (URL) | Opened | Viewport / state | Directory | Grid | Density | Type | Material | Interaction | Motion | Vocabulary | Adopt | Reject |
| 1 | | | | | | | | | | | | | |
| 2 | | | | | | | | | | | | | |
| 3 | | | | | | | | | | | | | |

## What they share
<the composition, ground or device all of them landed on; this is the convergence to break>

## Vocabulary heard on the sources
<five to ten words this domain uses that a generic page never would>

## Unverified
<any reference that could not be opened, and what was used instead>
```

Exit: three or more opened, each with a number and a named mechanic; the question; the shared line; the log check; the vocabulary list. With no browsing, say so and stop — a plan from remembered sites is the model's average, which is the failure this mode exists to prevent.

## Stage 2 — Art Director

The director writes no implementation code: no component, no token file, no "quick sketch in HTML". The moment it can write the markup it starts designing for the markup it can write, and the direction collapses back to the mean it already knows. It also does not set motion timings or CSS arithmetic — it states intent, and stage 3 turns intent into numbers.

Read `REFERENCE_SCOUT.md`, the brief, and the project's existing design system. Nothing else.

### What the plan must contain

1. **The misread and the one action.** One sentence each. Later decisions answer them or are cut.
2. **Reference synthesis.** What the references share, and the one thing this direction will not share with any of them — plus the three extractions from SKILL.md §1, type ratio, skeleton and living technique, each with the reference it came from and the artifact it lands in (the token table, the band map, `MOTION.md`).
3. **Three directions, one thesis each** — editorial, instrument, tactile-liquid, or a metaphor from this product — and the five-axis table from SKILL.md §4 filled for all three:

   | Axis | A | B | C |
   | --- | --- | --- | --- |
   | Columns in the first viewport | | | |
   | Where the primary action lives | | | |
   | Density above the fold | | | |
   | Primary interaction metaphor | | | |
   | Container model | | | |

   Any two directions differ on at least three axes. A pair that only recolours, retypes or re-rounds one skeleton is one direction written twice.
4. **One risky move per direction**, with the reason this product can carry it: a broken grid, an unusual type jump, a material nobody in this category uses, a band that refuses the expected order. A direction with no risky move is a safe direction, and safe directions converge.
5. **The tradeoff per direction** — what becomes easier to see, what becomes harder to discover, and how a viewer would tell the difference.
6. **The choice**, with the reason, and the one idea kept from each rejected direction.
7. **The band map**: one row per section, in order.

   | # | Section | Job | Heading position | Columns at 1280 | Columns at 360 | Density | Composition | Motion intent | Signature or none |
   | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

   Three consecutive rows with the same heading position, column count and density mean one of them is doing a job its composition denies, and each repetition scores a Slop point.
8. **Tokens**, each with a value and a floor. Gate A verifies the floors; the values are the director's creative decision.

   | Token | Value | Floor |
   | --- | --- | --- |
   | ground, ink, ink-2, ink-3 | | body ≥ 4.5:1 on ground |
   | accent, attention, success | | accent on ≤ 2 saturated surfaces per view |
   | type scale (five to seven steps, display / body ratio) | | display ≥ 2.5 × body |
   | line-height, measure | | 1.5–1.65, 42–66ch |
   | spacing scale (five to seven steps) | | group gap ≥ 2 × inner gap |
   | radii per level | | inner = outer − padding − border |
   | elevation (at most two) | | raised, recessed |
   | motion personality (words, not milliseconds) | | named, not "smooth" |
9. **States**: every state the screen has — empty, loading, error, blocked submit, success, pressed, focus-visible, disabled, reduced motion. What changes visually, in what order. Timings belong to the motion owner.
10. **The signature detail, and its mechanism**: exactly one, drawn from this product's object, material or data, with the sentence on what makes it operable or informative. Where the page earns the mechanism in SKILL.md §5, that mechanism is the signature and the sentence says what it changes for the user; a surface sign is the fallback, not the default.
11. **The copy.** Three parts, and no section ships without them:
    - A **lexicon of eight to twelve words** this domain actually uses, taken from the scout's vocabulary list, the product's own documents, competitor pages, regulation or the people who do the job. "Invoice run", "breach log", "sweep-out", "cover rotation".
    - **Five generic phrases banned on this page**, beyond the lexicon above: the ones this brief would reach for by itself.
    - **The voice in one sentence** — who is speaking to whom, in what register — and where every headline's words come from. A headline not traceable to the lexicon, the brief or the product's data is rewritten before the plan is frozen.
12. **The layout repetition budget.** At most one uniform card grid per page; no two consecutive bands with the same composition; a grid whose cards do not differ in state, count or action becomes a table, a list or a board; padding and radii come from the scale and nest, never one value on every surface; and **at least one real UI surface** — a table, chart, form, editor, map, receipt or calendar with real data — instead of an illustration of one. At least one band is deliberately asymmetric, with its reason.
13. **Non-goals and forbidden moves for builders**: the four default tells unless the sentence is here, no colour outside the token table, no new radius, no new dependency, no invented copy, no headline from the generic lexicon.
14. **The convergence and slop audit.** List the defaults this brief would produce by itself (SKILL.md §6), mark which survive with the sentence that earns them, and predict the Slop Score of the plan with the signals it deliberately avoids and the one it keeps.

### Rules

- Tokens are specification, not implementation. `--ground: #f4efe6` in a table is a value; `:root { --ground: … }` in a code block is the spec owner's job.
- One direction may be the current baseline. Two may not.
- The plan is frozen when building starts. A change is an amendment at the end of the file, written by the director with a reason and a date — never a silent edit inside a builder's branch.
- If the chosen direction needs a component that does not exist, describe its behaviour and states; do not write it.

Exit: a builder who has never seen the references can implement any section from the plan alone, and every headline in the plan traces to the lexicon. Test it: paste the plan into a fresh agent and ask it to restate the first screen in five sentences. If it describes a different screen, the plan is underspecified, not the builder.

## Stage 3 — Spec owner and motion owner

Two owners, one stage, run in parallel after the plan is frozen. They hand over together; the contract is not frozen until both have delivered.

### Spec owner: systems and edge arithmetic

Owns everything that must be the same in every section, and every value that is arithmetic rather than taste.

- **`CONTRACT.md`**: the token table as variables, the spacing and radius scale, breakpoints (360, 430, 768, 900, 1280), class naming, the content fixture, and one paragraph on what a builder receives.
- **The token block and shell**: `:root` variables, base type, grid, containers, the skip link, landmarks, heading levels, the focus-ring definition, and the shared primitives (button, input, surface, rule).
- **The edge arithmetic**, applied at the shell and documented per file: optical padding from `1lh`/`1cap`, concentric radii, hit areas over gaps, elevation, dividers. Recipes: `recipes/optical-padding.css`, `recipes/nested-corners.css`, `recipes/nav-hit-area.css`, `recipes/folder-tabs.css`, `recipes/destructive-close.css`, `recipes/safe-polygon.js`.
- **The motion token slot**: the variable names the motion owner fills (`--dur-1`, `--ease-spring`, `--hover-settle`), not their values.

Owns: token values as code, the measured contrast of every token pair, radius nesting, target sizes in the shell, breakpoint behaviour of shared layout, semantic structure and the focus ring.

Must not: change the band map or composition, choose motion timings, write section content, or add a colour the director did not set. A value the plan did not give is an amendment request to the director, not a quiet decision.

### Motion owner: motion and interaction

Motion split across four builders produces four fade-ins; one owner produces choreography. This role owns every transition, keyframe, scroll-linked effect, spring and hover intent in the page, and nothing else.

**`MOTION.md`**:

| Event | What moves | From / to | Duration | Easing | Must not move | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- |
| a tab or filter swap | the panel | in from the side it lives on | 180–260 ms | | scroll position, focus | instant swap, same end state |
| a press | the control | scale .97, 1 px down | 120–160 ms | | anything else | no scale, still a state |
| a gate opening | its parts, in causal order | | 300–500 ms total | | the page behind it | all parts present at once |
| a refusal | the field and its message | | under 400 ms | | the surrounding layout | message appears, no shake |
| page entrance | the one object the page is about | | 180–260 ms | | content below the fold | no entrance |

Plus:

- **A named personality** — damped and mechanical, weighty, fluid, abrupt editorial — and the sentence on why this product moves that way. "Smooth" is not a personality.
- **Hover intent**: the safe polygon from `recipes/safe-polygon.js`, a 50 ms settle before a hover panel answers, and no destructive control revealed only on hover.
- **Scroll**: what is linked to scroll, and the guarantee that nothing is invisible until it is scrolled to.
- **The `prefers-reduced-motion` branch**, per event, showing the end state rather than removing the state.

Must not: change layout, tokens, sizes, copy, or add motion the band map did not ask for. No transition on `height`, `width`, `top`, `margin` or `left`. Never animate focus.

### Stage exit

`node scripts/audit.mjs` on the shell is clean at the static level; every token pair meets its floor with the measured ratio written in `CONTRACT.md`; the shell renders at 360 and 1280 without overflow; every transition in the shell maps to a row in `MOTION.md`; the reduced-motion branch renders every state.

## Stage 4 — Parallel builders

The contract and the motion spec are frozen before anyone builds, because parallel work multiplies whatever the contract leaves open.

1. **Pilot section.** Build the riskiest section alone — the one whose band the plan is least sure about — and run the static audit plus a 360 and 1280 render. A plan that fails in the pilot fails cheaply here and expensively after four builders have followed it.
2. **Fan out to two to four builders**, one section group each, with the same filled brief:

   ```text
   You build <section group> of <page>. Read DESIGN_PLAN.md, CONTRACT.md and MOTION.md; all three are closed.
   Use the token block and primitives as they are.
   Implement these states, all of them: <list>.
   Apply the motion rows that name your sections by class or data attribute; do not author a keyframe.
   Write only these files: <paths>.
   Do not add a colour, a radius, a font size, a shadow, a dependency, a transition or a copy line.
   Copy comes from the lexicon in DESIGN_PLAN.md; no headline from the generic lexicon.
   Keep DOM order equal to visual order, and keep the focus ring visible.
   Run `node scripts/audit.mjs <your file>` and fix your own blockers before you hand it over.
   Report: files touched, states implemented, audit count, anything the three documents did not answer.
   ```

3. **Same content everywhere.** One fixture with the real copy, numbers and states, for every builder. A section that only looks right with lorem ipsum is not built.
4. **Merge in one order**, by the spec owner: no hex value outside the token block, no duplicate or conflicting class, no transition outside `MOTION.md`, no uniform grid twice in a row, and the bands still alternate as the band map says. Four sections that each look right can still read as four pages stapled together.

Exit: all sections integrated, `grep` for hex values outside the token block is empty, and each builder's static audit is clean.

## The three gates

The gates are separate because they can disagree, and a build passes only when all three pass. Run them in this order: numbers first, real use second, perception last on the settled page.

```sh
node scripts/audit.mjs dist/index.html                      # static pass, no dependencies
node scripts/audit.mjs dist/index.html --render --viewport 360x800
node scripts/audit.mjs dist/index.html --render --viewport 1280x900
```

No Playwright, or no Node in the environment: run `scripts/measure.js` as an expression in that browser at both widths, save each result, and merge it with `--report qa/measured-360.json`.

### Gate A — geometry, numbers and slop

| Check | Pass |
| --- | --- |
| Blockers from `audit.mjs` | 0 |
| Slop Score | under 5%, computed from the signal table and reported with its signals |
| Generic lexicon in the render | 0 occurrences, unless the domain uses the word literally and the plan says so |
| Uniform card grids and repeated band compositions | counted, and within the plan's budget |
| The four default tells | 0, unless DESIGN_PLAN.md carries the sentence that earns one |
| Text contrast | 0 elements under 4.5:1; large text under 3:1 also fails |
| Targets under 24 px | 0 |
| Horizontal scroll at 360 | `document.scrollingElement.scrollWidth ≤ innerWidth + 1`, no element crossing the right edge |
| Palette drift | distinct hex values ≤ the plan's token count |
| Radius | not one radius on every box; nested pairs share a centre |
| Motion | no transition on layout properties; a `prefers-reduced-motion` branch that shows the end state |
| Focus | visible on every interactive element |
| Hover-only control | 0 destructive or closing controls that appear on hover only |
| States | empty, error, loading and pressed exercised in the render, not only in the markup |

### Gate B — perception and creativity

| Check | Pass |
| --- | --- |
| First glance | one object, and it is the object of the task |
| Squint | the intended groups survive blur |
| Grayscale | the intended boundaries remain without colour |
| Count | regions, emphases, competing accents, first-viewport choices named and within the plan |
| Signature | one device, present, operable or informative, not decoration |
| Tension | the three in SKILL.md §5 are measurable on the render: a display at 4× body where the screen carries one message, one 8:2 band against one 9:1 surface still unequal after reflow, one living medium with its driver named |
| Risky move | the move chosen in stage 2 is visible in the built page, not softened away |
| Real surface | the UI surface in the plan carries real data and is operable, not an illustration |
| Copy | reads as this domain: a sentence that could sit on a competitor's page unchanged is a signal |
| Motion purpose | every transition names a user-triggered event or a discovery; nothing decorative repeats per band |
| Convergence | the page does not read as the previous project's page: ground, type and skeleton differ, or the sentence is in the plan |
| Distinctiveness | a first-time viewer asked "what is this product" answers with this product, not with its category |
| Template variants | a dark ground with a neon accent, a translucent figure card on the right, or a grey skeleton box standing in for content fails on sight, whatever the slop score says |

Gate B may not lower a guardrail to make a page more interesting, and may not ask for a colour tweak where the composition is the problem. Its verdict is pass, fail or unverified, with one concrete observation per row; "feels fine" is not a verdict.

**A variant is not an exception.** The dark ground with a neon accent, the translucent figure card on the right and the grey skeleton box (run 1 / run 2, equal grey bars where content should be) are the same template in other clothes. A page carrying any of them fails gate B even when gate A reports a 0% slop score, and the verdict names which variant it is. No score buys it back.

### Gate C — real use, mobile and keyboard

| Check | Pass |
| --- | --- |
| Tab order | follows DOM order, reaches every control, no trap |
| Focus | visible at every stop, not clipped by `overflow: hidden`, not lost after a state change |
| Touch at 360 | primary action inside thumb reach, targets ≥ 44 px where a thumb is the input, no accidental neighbours |
| Zoom | 200% text and 200% page zoom lose no content and no control |
| States | empty, error, loading and success operable by keyboard alone; recovery reachable |
| Reduced motion | the preference is honoured and every state still shows |
| Input parity | nothing requires hover or a precise pointer that has no keyboard or touch equivalent |

### The loop

1. Collect the findings of all three gates into one list, sorted by severity, each with the element and the gate that found it.
2. Fix: gate A and C findings go to the builder who owns the file; a finding that needs a different token, band or motion personality goes to the director as an amendment; a gate B failure that is structural goes back to stage 2, not to a colour tweak.
3. Re-run the same commands at the same widths, re-render, look at both images, then re-run the perceptual checks and the Slop Score. A pass expires on the next edit.
4. Three rounds on the same finding and it goes in the report as open, with what was tried. A blocker is never closed by lowering a threshold, adding an exemption or deleting the failing element, and the Slop Score is never closed by removing a signal from the table. If a target is 20 px because the plan said 20 px, the plan is wrong.

### `QA_REPORT.md`

```markdown
# Gate report
Page: <path>   Commit: <sha>
## A · numbers
| Round | Command | Viewport | Slop | Blockers | Tells | Contrast | Targets < 24 | H-scroll |
| 1 | audit static | | | | | | | |
| 2 | audit --render | 360x800 | | | | | | |
| 3 | audit --render | 1280x900 | | | | | | |

Slop signals: <signal, element, weight> · Score: <%> · Lexicon hits: <n>

## B · perception
First glance: <object> · Squint: <groups> · Grayscale: <boundaries>
Count: <regions, emphases, accents, first-viewport choices> · Signature: <device, operable?>
Risky move: <present or softened> · Real surface: <what and where> · Copy: <domain or generic>
Convergence: <differs, or the sentence> · Distinctiveness: <the answer a first-time viewer gave>
Verdict: pass / fail / unverified

## C · real use
Tab order: <result> · Focus: <result> · Touch at 360: <result> · Zoom: <result>
States by keyboard: <result> · Reduced motion: <result> · Input parity: <result>

## Fixed
<finding, gate, element, change, state re-checked>

## Open
<finding, what was tried, why it is still open>

## Not verified
<widths and states no gate rendered, and what would be needed>
```

The gates count and compare; none of them replaces looking. A clean gate A with an unopened render, or a gate B signed from a screenshot nobody viewed, is unverified, and saying otherwise is the one failure this mode cannot fix later.

## The prompt

Paste this with the target and the brief. It runs in a multi-agent harness as four delegated stages and three review passes, and in one agent as separate passes with the artifacts kept between them.

```text
Run a page build under the Gestalt orchestrator.
Read skills/gestalt-ui-review/SKILL.md and skills/gestalt-ui-review/references/orchestrator.md first. Follow the four stages in order, then the three gates. Do not merge stages or gates, and do not start a stage before the previous artifact exists on disk.

Target: <page, route or file>
Brief: <what the screen must do, for whom, the one misread>
Widths: 360 and 1280. Slop Score target: under 5%.

Stage 1 — Reference Scout. Read design/REFERENCE_LOG.md, then write REFERENCE_SCOUT.md: the visual question, three to five references you actually opened (at least two new to the log, at least two directories), each with grid, density, type, material, interaction, motion, three domain words and one mechanic to adopt and one to reject, then what all of them share. Propose no layout and write no code.

Stage 2 — Art Director. Read REFERENCE_SCOUT.md, the brief and the existing system, nothing else. Write DESIGN_PLAN.md with three directions, the five-axis table, one risky move per direction, the tradeoff and the choice, the band map, the token table with floors, every state, one signature detail, the copy lexicon with its five banned generics, the layout repetition budget, the forbidden moves and the convergence-and-slop audit. Write no implementation code, set no motion timings, do no CSS arithmetic.

Stage 3 — Spec owner and Motion owner in parallel. CONTRACT.md, the token block, the shell and the shared primitives with the edge arithmetic from recipes/ and the measured contrast of every token pair; MOTION.md for every event, owning every transition, scroll effect and hover intent, with its reduced-motion end state. Freeze both together.

Stage 4 — Builders. Build the pilot section and audit it, then fan out to at most four builders, one section group each, all reading the three documents. Copy only from the lexicon. Integrate in page order and check for hex values outside the token block.

Gate A — numbers and slop: the static audit, then --render at 360x800 and 1280x900, until zero blockers, Slop Score under 5%, zero generic-lexicon hits, zero sentenceless tells, zero contrast failures, zero targets under 24 px, no horizontal scroll, no layout-property transition.
Gate C — real use: keyboard tab order and focus, touch at 360, 200% zoom, states by keyboard, reduced motion, input parity.
Gate B — perception: first glance, squint, grayscale, count, tension, signature, risky move, real surface, copy, motion purpose, convergence against the log, distinctiveness. Look at both renders.

Write QA_REPORT.md with the three sections and the Slop Score signals, append the shipped row to design/REFERENCE_LOG.md, and report: the references and what they changed, the three directions and why one won, the gate results, the Slop Score, what is open, what you could not verify. Never write "verified" for anything you did not render.
```

Two additions that matter more than they look:

- **Fresh context between stages.** In one agent, delete the stage transcript before the next stage and keep only the artifact. A builder that remembers the director's reasoning starts re-deciding it.
- **One owner per file.** Two builders editing one stylesheet merge into a third design that neither planned, and gate A then reports faults nobody authored.

## When a role cannot run

| Situation | What to do |
| --- | --- |
| No browsing for stage 1 | Stop and say so. A scout from memory is the model's average with citations, and NC-1 is unverifiable. |
| No render for gate A | Mark the gate unverified, ship nothing as "passed", and report what is missing. |
| Only one model | Run the four stages and three gates as separate passes with a context reset, and keep the artifacts. The separation, not the number of models, is the mechanism. |
| An existing design system | The plan cites its tokens and the spec owner maps them; the gates check the page, not the system. |
| No motion budget | Write `MOTION.md` anyway, with every event mapped to "instant state change", and say so in the report. An unmapped motion is worse than none. |
| A narrow fix | Skip the mode. SKILL.md §1 and §7 are enough; four artifacts for one button is a cost with no return. |

## What this does not claim

The split is a working structure, not a measured effect: no study here compares multi-stage output with single-pass output on the same brief. What can be stated is what the artifacts make checkable — the references were opened and logged, the directions differ on named axes, the tokens have one source, every transition maps to an event, the copy traces to a lexicon, and the last render was counted at two widths and looked at. Everything past that is a judgement someone has to make by looking, and the report has to say so.
