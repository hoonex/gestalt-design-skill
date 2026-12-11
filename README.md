<p align="center">
  <img src="assets/readme-banner.svg#gh-light-mode-only" alt="Gestalt Design Skill: structure before color. Two skeletons of the same screen, one column and a split ledger.">
  <img src="assets/readme-banner-dark.svg#gh-dark-mode-only" alt="Gestalt Design Skill: structure before color. Two skeletons of the same screen, one column and a split ledger.">
</p>

<p align="center">
  <a href="LICENSE"><img src="assets/badges/license.svg" alt="MIT licensed" height="22"></a>&nbsp;
  <img src="assets/badges/language-packs.svg" alt="Seven language packs" height="22">&nbsp;
  <img src="assets/badges/weights.svg" alt="No model weights" height="22">&nbsp;
  <img src="assets/badges/ships-as.svg" alt="Ships as Markdown" height="22">
</p>

<p align="center">
  <b>English</b> ·
  <a href="i18n/ko/README.md">한국어</a> ·
  <a href="i18n/ja/README.md">日本語</a> ·
  <a href="i18n/zh-CN/README.md">简体中文</a> ·
  <a href="i18n/es/README.md">Español</a> ·
  <a href="i18n/fr/README.md">Français</a> ·
  <a href="i18n/de/README.md">Deutsch</a>
</p>

<p align="center">
  <a href="https://hoonex.github.io/gestalt-design-skill/">Live demo</a> ·
  <a href="skills/gestalt-ui-review/SKILL.md">Read SKILL.md</a> ·
  <a href="https://hoonex.github.io/gestalt-design-skill/compare/">A settlement console, two builds</a> ·
  <a href="benchmark/README.md">Benchmarks</a>
</p>

<p align="center">
  Most model-made screens are tidy and interchangeable at the same time.<br>
  This skill makes an agent pick a structure on purpose, then prove it in a browser.
</p>

## What it does

A design workflow for AI coding agents. Not a style guide and not a component library: a short sequence an agent has to finish before it can call a screen done.

- **Explore.** Build two directions on the same content and the same real states. They have to differ in skeleton, not in accent color, radius or type.
- **Choose.** Use Gestalt grouping and figure–ground to say which relationships and actions should stand out, and which ones a direction hides. Judge craft and usability separately.
- **Verify.** Open the actual render. Check the real states, cancellation and recovery, a narrow width, enlarged text and keyboard use. Report what was observed, separately from a preference.

For substantial visual work the agent also has to find reference screens itself and record how they changed its own design, check design-system fit, and label anything it could not render as unverified.

## Before and after

Two landing pages, one brief, one model. The information, the states and even the Korean copy are the same on both. Only the second one had the skill.

![The same brief built twice: left, a default AI landing page with gradient hero, uppercase eyebrow labels, numbered cards and arrows on buttons; right, the same information as an editorial page with one measured column, a contact sheet and one material accent.](assets/before-after.png)

| What the audit counts | Without the skill | With the skill |
| --- | ---: | ---: |
| Small letter-spaced label above a heading | 7 | **0** |
| Italic word inside the headline | 1 | **0** |
| Decorative section numbers (`01`, `02`, `03`) | 3 | **0** |
| `→` or `↗` appended to a button or link | 5 | **0** |

The taller page is the default one: it needs 4,856 px and eight centered sections to say what the other page says in 3,540 px. The counts come from [`audit.py`](benchmark/photo-print/audit.py), which matches selectors and characters in the saved HTML — not from a model's opinion. Both pages are in [`benchmark/photo-print`](benchmark/photo-print), and a fictional service (Hanroll, a photo-print subscription) stands in for a real product.

## Install

Thirty seconds, if your agent reads a skills folder. Claude Code does:

```sh
git clone --depth 1 https://github.com/hoonex/gestalt-design-skill /tmp/gds
mkdir -p .claude/skills
cp -r /tmp/gds/skills/gestalt-ui-review .claude/skills/
```

Another agent: copy the same folder to whatever path its documentation names for skills. Keep `SKILL.md` and `references/` together, and install one language per agent — localized copies of both live in [`i18n/ko`](i18n/ko), [`i18n/ja`](i18n/ja), [`i18n/zh-CN`](i18n/zh-CN), [`i18n/es`](i18n/es), [`i18n/fr`](i18n/fr) and [`i18n/de`](i18n/de), each with the folder renamed to `gestalt-ui-review`.

Then ask for a screen, not for the skill:

> Redesign the import screen in `./app`. Two structurally different directions on the same content and states, five-axis table first, and a grayscale check at 390 px before you render either one. Tell me what each direction makes easier and what it hides, pick one with a reason, then verify it in the browser — the failure state, the retry path, and keyboard focus. Report what you saw separately from what you think.

### If your model cannot read files

Paste [`SKILL.md`](skills/gestalt-ui-review/SKILL.md) into the conversation with screenshots, your real states, and what the UI must not change:

> Apply the attached Gestalt UI Review skill. Compare two structurally distinct directions for the same task, fill the five-axis table, explain your choice, and verify the chosen direction using matching rendered states. If you cannot render, mark visual verification as pending.

A model without file or browser access can make a design proposal. It cannot claim to have tested a UI. Compatibility and design quality are not guaranteed across models — the skill was developed with GPT-based agents in mind, and it is plain Markdown, not model weights.

## Audit and recipes

A prompt tells an agent what to look for. These tell it what the file already does, and what the screen actually does:

```sh
node scripts/audit.mjs page.html            # static pass, no dependencies
node scripts/audit.mjs page.html --render   # measured pass (Playwright + Chromium)
```

It counts the four tells above, then palettes that did not converge, a single radius used everywhere, type scales two sizes short of a new level, transitions on layout properties, removed focus rings, close controls hidden until hover, contrast below 4.5:1, and targets under 24 px and 44 px. On this repository's own benchmark it reproduces the published counts — 7 eyebrows, 1 italic word, 3 section numbers, 5 arrows on the default page; 0, 0, 0, 0 on the one built with the skill — and adds what the benchmark never counted: 34 distinct hex values, a 3.19:1 badge, an `h2 → h4` skip. [`scripts/README.md`](scripts/README.md) lists every check and its limits; [`scripts/measure.js`](scripts/measure.js) is the measured half on its own, for any browser.

The edge details the audit can point at now have runnable code: [optical padding and pill ends with `lh`/`cap` and π](recipes/optical-padding.css), [nested corners in three steps](recipes/nested-corners.css), [hit areas over dead gaps and round ends](recipes/nav-hit-area.css), [folder tabs in plain CSS with `:has()`](recipes/folder-tabs.css), [destructive controls that never hide](recipes/destructive-close.css), and [a safe polygon with the 50 ms settle](recipes/safe-polygon.js). They are collected from Diego Haz's published UI notes, with the arithmetic and the sources: [`references/ariakit-patterns.md`](skills/gestalt-ui-review/references/ariakit-patterns.md).

Neither pass replaces looking at the render. A clean run is evidence about the checks it ran, and nothing else.

## Multi-agent orchestrator mode

One model deciding the design, specifying its edges, animating it and judging it in one pass regresses to the average of its training. For a whole page, split the work into four stages and three gates that hand over files, not impressions.

| Stage | Role | Writes | The rule that makes it work |
| --- | --- | --- | --- |
| 1 | Reference Scout | `REFERENCE_SCOUT.md` | Three to five references actually opened, two of them new to the log, from two directories, in numbers not adjectives; no layout, no direction |
| 2 | Art Director | `DESIGN_PLAN.md` | Three directions, five-axis table, one risky move each, the three extractions from §1, band map, tokens, states, one signature detail and its mechanism, a copy lexicon, a layout repetition budget; no implementation code, no timings |
| 3 | Spec owner · Motion owner | `CONTRACT.md` · `MOTION.md` | In parallel: every value that must be identical everywhere plus the edge arithmetic; every transition, scroll effect, spring and hover intent mapped to an event with its reduced-motion end state |
| 4 | Builders, two to four | the section files | Pilot section audited first, then one section group each; no new token, keyframe or copy line |
| A | Gate · numbers and slop | `QA_REPORT.md` § A | `audit.mjs` at 360 and 1280, and a Slop Score under 5% with every signal listed |
| C | Gate · real use | `QA_REPORT.md` § C | Keyboard, touch at 360, 200% zoom, states by keyboard, reduced motion |
| B | Gate · perception | `QA_REPORT.md` § B | First glance, tension, signature, the risky move, a real UI surface, copy, motion purpose, convergence, distinctiveness |

**The floor is not a uniform.** Gate A holds a short list of hard guardrails that is never lowered: the four tells, a Slop Score under 5%, 4.5:1 contrast, a visible focus ring, no horizontal scroll, 24 px targets, no layout transitions, a reduced-motion end state. Everything else — structure, type jumps, ground and material, texture, motion choreography, density, the signature device — is creative territory that gate B judges and never caps. A guardrail keeps the page usable; it never decides what the page looks like.

**Slop Score = Σ signal weights ÷ (3 × sections) × 100, passing under 5%.** The signals are counted, not felt: an eyebrow, an italic headline word, a decorative number or an arrow at 1; a headline from the generic lexicon ("empower", "seamless", "next-generation", "revolutionize", "everything you need", "built for modern teams") at 2; an identical three-column card grid repeated at 3; one padding and one radius on every surface at 2; a gradient blob or violet-blue hero as the main device at 3; filler copy, stock icon families, three identical consecutive bands and decorative motion at 1–2. Copy in this skill is forced into the domain's own vocabulary: the plan lists eight to twelve words the work actually uses, and every headline traces back to that list.

**References do not repeat, and layouts do not either.** `design/REFERENCE_LOG.md` records one row per shipped page: ground, ink and accent, type family, first-viewport skeleton, references opened. At least two references in a new project must be new to the log, the palette and skeleton must differ from the previous row on two of three, and the near-black-violet, Linear/Vercel chrome and cream-clay trio cannot be the first direction. At most one uniform card grid per page, no two consecutive bands with the same composition, and at least one real UI surface — a table, chart, form or board with real data — instead of an illustration of one. Galleries are biased and cards are thumbnails: open the source site, and take two references from two different directories.

```text
Run a page build under the Gestalt orchestrator (SKILL.md section 9).
Target: <page>. Brief: <what it must do, for whom, the one misread>. Widths: 360 and 1280. Slop Score under 5%.
1. Reference Scout: read design/REFERENCE_LOG.md, then REFERENCE_SCOUT.md from three to five references you opened, two of them new; no layout, no code.
2. Art Director: DESIGN_PLAN.md with three directions, the five-axis table, one risky move each, the three extractions (type ratio, skeleton, living technique), band map, tokens, states, one signature detail and its mechanism, copy lexicon and layout repetition budget; no implementation code.
3. Spec owner and motion owner in parallel: CONTRACT.md and the shell; MOTION.md with every event and its reduced-motion end state.
4. Builders: pilot section audited, then two to four builders by section group; no new tokens, no new motion, copy from the lexicon.
5. Gates: A numbers and slop at 360 and 1280, C real use by keyboard and touch, B perception on both renders. All three pass or the page goes back.
Report the references, the choice and its tradeoff, the three gate results, the Slop Score, what is open, what you could not verify.
```

With one model, run the stages and gates as separate passes with a context reset between them: the separation is the mechanism, not the number of agents. The anti-convergence rules, the Slop table, the artifact templates and each gate's exit criteria are in [`references/orchestrator.md`](skills/gestalt-ui-review/references/orchestrator.md); the sixty sites themselves, with free scope and per-situation recipes, are in [`references/reference-directory.md`](skills/gestalt-ui-review/references/reference-directory.md).

## The four tells it will not ship by default

Four patterns show up far more often in model-made screens than in human ones. Each one needs a sentence naming the work it does on *this* screen, or it goes.

| Tell | Benchmark: AI pages | Benchmark: human pages | Why it reads as generated |
| --- | ---: | ---: | --- |
| Small letter-spaced label above a heading | 93% | 11% | Repeats the heading in a smaller, more nervous voice |
| One italic word inside the headline | common | none | Borrows editorial emphasis the screen has not earned |
| Decorative section numbers (`01`, `02`, `03`) | common | none | Dresses independent sections up as a sequence |
| `→` or `↗` on a button or link | `→` 96% · `↗` 94% | `→` 46% · `↗` 12% | A brand signature for a model family, not an action cue |

Figures from the slop training set of [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (November 2026): the share of pages using the pattern, against human golden designs. Keep a number where it identifies a real object, an order or a state — a film frame, a step the user takes, a version. Keep `↗` on links that genuinely open a new tab, and `→` where the direction *is* the action.

## Structure before color

The check that keeps two directions from collapsing into one. Each row is filled for both candidates **before** either is rendered. A row that is identical on both sides is an axis that was never designed.

| Axis | What a real second direction changes |
| --- | --- |
| Columns in the first viewport | One measured column against a split ledger with a running total |
| Where the primary action lives | Inside the content, docked beside it, in a fixed bar, or inline in a sentence |
| Density above the fold | One paragraph of type against twelve rows and a preview |
| Primary interaction metaphor | Press, switch, drag, scroll, or no interaction at all |
| Container model | Uniform cards against one shared surface against open text with hairline rules |

Then the grayscale block test at 390 px and at desktop width: drop color, then drop radius. Reading order, group boundaries and the position of the next action still have to differ. If the pair only recolors, retypes or re-rounds one skeleton, it is not a second direction — the agent has to change it or drop it, and record which idea it kept from the rejected one.

## How the eye reads a screen

A screen is a picture first and a document second. Grouping, figure–ground and salience settle within a few hundred milliseconds, before anyone reads a label, so a wrong boundary costs search time that no amount of polish gives back. These two tables are the operating core of the skill; [SKILL.md §2–3](skills/gestalt-ui-review/SKILL.md) carries the check that goes with each row.

### Cues, in order of strength

| Cue | What it does | What it costs when wrong |
| --- | --- | --- |
| Uniform connectedness | a continuous contour, shared ground or connector makes one unit | binds unrelated items, and no gap can undo it |
| Common region | an enclosing boundary defines membership | one false border misleads more than a missing one |
| Proximity | a larger gap separates groups | ambiguous when internal gaps vary by less than 2:1 |
| Similarity | same shape, weight or colour implies one role | invents a family across unrelated controls |
| Continuation and alignment | a shared axis implies sequence | imposes a grid that carries no meaning |

Reach for the weakest tool that fixes the misread — spacing first, then alignment, then a connector, then a region — and treat colour as the last resort that never works alone. The measured cost is easy to state. Semantically ordered menus were searched in 3.34 s against 4.23 s for the same items in random order, and grouping into fewer, larger semantic groups cut that to 3.04 s against 3.62 s (Brumby & Zhuang, CHI 2015, n = 36). On randomly ordered menus the same boxes made search **slower**: 4.51 s against 3.95 s. Ma (2025, n = 57) found overlap the strongest hierarchy cue and a size change the only thing that restored hierarchy between separated items. Zheng et al. (2025, n = 60, eye tracking) measured 28% less search time when similarity, proximity and closure worked together. A card is not neutral tidiness; it asserts that its contents belong together.

### The laws that set time, attention and memory

| Law | Design rule |
| --- | --- |
| Feature vs. conjunction search | make the target unique on one dimension, not by a combination |
| Hick–Hyman | 5 ± 2 real choices on the first screen; stage the rest into a second decision |
| Fitts | primary targets ≥ 44 × 44 px; keep the pair people compare close |
| Miller / Cowan | 3–5 meaningful groups per view, each nameable in two words |
| Von Restorff | 1–2 emphases per view; if three things shout, nothing is isolated |
| Serial position | put the safe default and the escape at the ends |
| Peak–end | design the completion and recovery frames like the landing frame |
| Zeigarnik | show what is left ("3 of 5"), not only a progress bar |
| Doherty | acknowledge every press inside 400 ms; past 1 s show progress and a way to cancel |
| Aesthetic–usability | verify task success separately; never infer it from polish |
| Cognitive load | keep label, unit and error on the control; delete the second copy of anything |

**What is measured and what is inferred.** The evidence is not one grade. Measured on real interfaces: Brumby & Zhuang's grouping cost, Burch's mouse paths, Zheng's combined gain, Cockburn's peak–end, Ma's overlap hierarchy. Measured in psychology labs on material that is not a UI: Hick, Fitts, Miller and Cowan, von Restorff, Treisman, serial position, Zeigarnik. Convention rather than finding: 44 px targets, the 400 ms threshold, 4.5:1 contrast. Say which one a decision stands on; an inference is not a measurement. Citations and DOIs are in [SKILL.md §3](skills/gestalt-ui-review/SKILL.md).

## Evidence

Five saved comparisons, each small on purpose: no human preference study anywhere, and each one records what it could not verify.

<details>
<summary><b>A settlement console, built with and without the skill</b></summary>

One brief for the closing console of a four-site restaurant group: four tills, 3,741 card payments, one deposit at 09:40, and one difference a person still has to decide. The page without the skill is the default first pass — centred hero, badge above the headline, an italic word in it, numbered steps, three pricing cards, an arrow on every button. The page with the skill opens on the working sheet and stays operable: pick a site to read its settlement advice, pick an open item to see both sides of the evidence.

`node scripts/audit.mjs`, static pass: 5 warnings without the skill and 0 with it. With the measured pass, the first page also carries 2 blockers — 22 contrast failures and 12 targets under 24 px — against 0, 0 and 0. These are not two model runs: the same agent wrote both pages for this repository as a demonstration, so read the pair as a design comparison rather than a measured effect.

[Try both](https://hoonex.github.io/gestalt-design-skill/compare/) · [Notes, references and checks](docs/compare/notes.md)

</details>

<details>
<summary><b>A landing page written twice, with and without the skill</b></summary>

Same U.S.-English brief, same model, same reasoning setting. **Without the skill: 61.4 s. With the skill: 65.2 s.** These are cloud turn times, not generation-only latency. One run per condition — and the two designs converged more than they diverged, landing on the same split hero and the same off-white paper.

That convergence is why the skill now separates structure from craft: the five-axis divergence check, the three theses (editorial, instrument, tactile), the anti-convergence rule that lists the defaults a brief produces by itself, and the four tells above.

[Notes and generation cost](benchmark/landing/README.md) · [Source of both pages](benchmark/landing)

</details>

<details>
<summary><b>An optical-link simulation, and the failure the loop caught</b></summary>

Two working send/receive simulations from one brief, one with the skill. The treatment leads with the preview, labels it with the device role, keeps keyboard focus on the action that is now possible, and locks the receive role instead of silently stopping a send — a tradeoff, not an automatic win.

The post-review revision is a separate manual iteration, not an untouched skill output. The enlarged-text test found that the treatment pushed Stop 319–1,143 px below the first viewport at 320 px and 390 px; the revision made only the active Stop persistent. Both originals completed the same send → stop → receive task by keyboard.

[Comparison and measurements](benchmark/README.md) · [Design notes](benchmark/design-notes.md)

</details>

<details>
<summary><b>Rounded UI, and finding references without being handed them</b></summary>

A brief that asks for rounded, tactile surfaces is exactly where a model reaches for the same soft cards. This comparison records the references the agent chose itself, what it rejected, and how the chosen direction differs in skeleton from the baseline.

[Notes](benchmark/rounded/README.md) · [Try it](https://hoonex.github.io/gestalt-design-skill/compare/rounded/)

</details>

<details>
<summary><b>The review loop, and this repository's own site</b></summary>

The [visual review loop](skills/gestalt-ui-review/references/visual-review.md) requires viewing the source screens, rendering both directions with matched content, rejecting changes that are cosmetic only, and rerendering after corrections. The [worked comparison](benchmark/visual-loop/README.md) shows the loop applied to one page, and a [blind comparison with a file-led redesign](benchmark/recovery/README.md) shows it under harder conditions.

This repository's landing page was then rebuilt with the revised skill: one baseline and two directions on the same copy and the same import state, differing on four of the five axes, with the grayscale check at 1440 and 390. [Comparison](https://hoonex.github.io/gestalt-design-skill/compare/site-revamp/) · [Screenshots](screenshots/) — a demonstration, not a measured finding: the same agent drew both directions and picked one. The current page replaces that import demo with a live grouping board, so the captures show the later state while the comparison keeps the first pass.

</details>

## Languages

The skill and this README in seven languages. Each pack is a full copy of `SKILL.md` plus its `references/`, not a stub.

| Language | Skill | README |
| --- | --- | --- |
| English | [SKILL.md](skills/gestalt-ui-review/SKILL.md) | this file |
| 한국어 | [SKILL.md](i18n/ko/SKILL.md) | [README](i18n/ko/README.md) |
| 日本語 | [SKILL.md](i18n/ja/SKILL.md) | [README](i18n/ja/README.md) |
| 简体中文 | [SKILL.md](i18n/zh-CN/SKILL.md) | [README](i18n/zh-CN/README.md) |
| Español | [SKILL.md](i18n/es/SKILL.md) | [README](i18n/es/README.md) |
| Français | [SKILL.md](i18n/fr/SKILL.md) | [README](i18n/fr/README.md) |
| Deutsch | [SKILL.md](i18n/de/SKILL.md) | [README](i18n/de/README.md) |

<details>
<summary><b>Repository map</b></summary>

```
skills/gestalt-ui-review/    SKILL.md and its references (example, playbook, review loop, orchestrator, reference directory)
i18n/                        the same pack in six more languages
benchmark/                   saved comparisons: landing A/B, optical link, rounded, visual loop, photo print
docs/                        the GitHub Pages site and every live comparison it hosts
screenshots/                 captures of the rebuilt site, desktop and mobile
assets/                      cover banner, badges and the before/after figure used above
```

</details>

## Scope, and what this does not claim

- **Independent project.** Inspired by perceptual grouping research and by the idea of exploring two designs before implementing one. [Reference directions and sources](skills/gestalt-ui-review/references/example.md).
- **Markdown, not weights.** The skill is a document. It changes what an agent checks, not what it can draw.
- **The evidence is deliberately small.** One run per condition, no independent reviewers, no screen-reader certification and no real-device testing in these comparisons, no user-preference study. Where the agent could not render or open a source, the skill asks it to say so instead of guessing.
- **Not every motif is banned.** The playbook tests whether a familiar pattern serves *this* product. The four defaults above are the exception, because they have a measured prevalence gap and no evidence of carrying information.
- **The demo service is fictional.** Prices, dates and addresses in the comparison pages are invented.

[MIT License](LICENSE) · [SKILL.md](skills/gestalt-ui-review/SKILL.md) · [Live demo](https://hoonex.github.io/gestalt-design-skill/)
