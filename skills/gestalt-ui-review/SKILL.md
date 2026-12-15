---
name: gestalt-ui-review
description: Design, audit, or refine a website or app UI when users may misread what belongs together, what matters first, or what to do next — and when the result must feel distinct and crafted rather than generically tidy. Reasons from perceptual grouping and cognitive-load evidence, compares structurally different directions, and verifies the chosen design in real UI states. Not for backend-only changes or a requested one-line copy fix.
---

# Gestalt UI Review (Legacy v1)

> **Superseded by v2:** Use [`skills/gestalt-design/SKILL.md`](../gestalt-design/SKILL.md) (or [`SKILL.ko.md`](../gestalt-design/SKILL.ko.md)) for new projects. v2 compresses this 55 KB workflow to ~8.9 KB, adds creative-audacity direction ("Bookmark Test"), and pairs with `scripts/render.mjs` + `scripts/slop-lint.mjs`. This v1 file is kept for backward compatibility.

Design for what a person perceives and does, not for how many rules are applied. Grouping, figure–ground and salience resolve within a few hundred milliseconds, before anyone reads a word: a screen is seen as a picture first and read as a document second. A wrong boundary is therefore not a matter of taste — it costs search time that no amount of polish gives back. A layout can also group everything correctly and still be forgettable, so both are reviewed here.

Each claim below carries the mechanism, what it predicts, and an observation or number you can check on the actual screen. Numbers from controlled studies are cited; practical thresholds are marked as conventions rather than measurements. A published effect is evidence about a population, never a measurement of your screen. This is a review and implementation workflow, not the Variant Gestalt model or a reconstruction of its internals.

## 1. Set the visual brief

State the target user, screen and current state, most important next action, and the information needed to decide or act. Then write the one misread you are preventing in the user's words — "does this discount apply to both items?", "which of these two buttons saves?". Every later decision answers that sentence or is cut. Separate genuine constraints (behavior, copy semantics, safety, accessibility, device) from negotiable styling. For existing UI, capture a baseline at the relevant viewport and note what is observed versus assumed. If the page has state changes, pick a real sequence, not only the landing screen.

Set a lightweight design contract before exploring layouts. Follow the project's existing system and permitted components when present; otherwise record a small, product-specific set of type, spacing, and semantic color roles. Check the source and permitted use of assets and the evidence behind public claims. Use the playbook's function test and rendered revision loop; do not ban a motif just because a model often uses it, apart from the defaults in section 6, which need a screen-specific reason to stay.

For a substantial visual design, discover references yourself before settling on a direction: define a visual question, search for an adjacent precedent and a contrasting one, and open the actual sources. Use the playbook's discovery record and make your own design thesis before implementation. If browsing is unavailable, say so and continue with an explicitly unverified direction; supplied or bundled links do not demonstrate independent discovery.

### Extract three things, not a name

A direction that cites a reference and then ships the same screen as every other direction has not used the reference; it has dressed its own default. Take exactly three things out of the source you opened, because three is what survives the trip into code:

| Extraction | What to write down | What it reads like as a number |
| --- | --- | --- |
| Type ratio | the display size against the body size, and where the jump happens | "84 px over 17 px, 4.9×, the jump set between the claim and its one line of proof" |
| Skeleton | how the first screen is split, which side carries weight, how far the work reaches | "7:5 split at 1120 px of 1280, left column stopping at 62 % height, work surface running to the right edge" |
| One living technique | the motion, light or material that makes the screen feel made of something, and the property that produces it | "the plate trails its own shadow by 40 ms on scroll, so it reads as lifted off the ground" |

Write the three rows into `DESIGN.md` beside the page, with the URL, the date you opened it and the viewport, then carry each row into a line of code: the ratio as a `clamp()` pair, the split as `grid-template-columns`, the technique as the property that actually moves or lights it. A row that never reaches the stylesheet is a note about someone else's site; the extraction happened when the code owes its shape to it. Under the orchestrator in section 9 the same three rows belong in `DESIGN_PLAN.md`. If the rows cannot be filled from sources you opened, you have a mood board and the direction is not specified yet.

For where to look, the [reference directory](references/reference-directory.md) lists sixty sites checked site by site, by situation, with what each is free for.

### Assets are sourced, not bundled

A fixed icon set, a stock illustration pack or a component library every build reaches for is how different products end up looking like one template. Treat every icon, image, font and motion reference as material for this one screen:

- **An existing service or brand.** Extract what it actually uses before drawing anything: open the live site, pull the SVG marks and product images, and read the color tokens and type from the stylesheet or the design-system package. Use those files rather than a redraw. Keep the license and the source for each. A redrawn logo, a recolored generic icon or an approximated brand color is a defect a reviewer sees before any layout problem.
- **A new product.** Search open-licensed icon, illustration, photo and motion sources that fit the domain — a geological survey does not use the same glyphs as a chat app — and record the query, the source, the license and why this one. That search happens per project; the set that was used last time is not a starting point because it is still in the folder.
- **Neither.** Draw the few marks the screen actually needs, or carry the meaning in type and geometry instead of icons, and say which. A small set made for this screen beats a large set borrowed from elsewhere.

Check: if you cannot name where an asset came from, it came from a habit. If two products you have worked on wear the same icon family, one of them was not looked at.

## 2. Grouping comes before decoration

### 2.1 The precedence ladder

People do not read a layout and then group it; the grouping arrives with the first glance. The cues are not equal, and when two disagree the stronger one wins whatever the author intended.

| Cue | Strength | What it does | What it costs when wrong |
| --- | --- | --- | --- |
| Uniform connectedness | strongest | a continuous contour, shared ground or connector makes one unit | binds unrelated items, and no gap can undo it |
| Common region | very strong | an enclosing boundary defines membership | one false border misleads more than a missing one |
| Proximity | strong | a larger gap separates groups | ambiguous when internal gaps vary by less than 2:1 |
| Similarity | moderate | same shape, weight, color or size implies same role | invents a family across unrelated controls |
| Continuation and alignment | moderate | a shared axis or edge implies sequence | imposes a grid that carries no meaning |
| Common fate | situational | coordinated motion implies a shared state | implies a state that is not shared |
| Closure | weak | the eye completes an implied whole | hides a label or a state |

Connectedness and common region act early and can override proximity and similarity (Palmer & Rock, 1994; Palmer, 1992): an enclosing box groups its contents even when spacing or color argue otherwise. So reach for the weakest tool that fixes the misread — spacing first, then alignment, then a connector, then a region — and treat color as the last resort that never works alone. A border is not a neutral separator; it is the loudest grouping claim on the screen.

### 2.2 A region is a claim of meaning, and a false one is measured

Brumby and Zhuang (CHI 2015, N=36) had people find items in 36-item menus while varying semantic order and visual grouping:

- Semantically ordered menus were searched in 3.34 s against 4.23 s for the same items in random order — 21 % faster before any styling.
- With visual grouping, large semantic groups took 3.04 s against 3.62 s for small groups — another 16 %.
- On randomly ordered menus, visual grouping made search **slower**: 4.51 s against 3.95 s without boxes (p = .03).

So a card or panel earns its boundary only when the items inside share a meaning the user already holds, and fewer, larger, meaningful groups beat many small ones. "Every section is a card" is not neutral tidiness; it asserts memberships that are false, at a measured cost of roughly a seventh of search time. Count the regions on a screen. Where two adjacent ones could merge without creating a misread, merge them, and prefer spacing wherever the meaning is already obvious.

### 2.3 Each principle: mechanism, rule, check

- **Proximity.** Nearby things are read as one thing; it is the cheapest and least intrusive grouping tool. Keep the gap between groups at least twice the gap inside them, and keep label, value, help and error inside one gap. Check: in grayscale, delete every border in your head — can you still draw the intended groups? If not, spacing is not doing the work.
- **Similarity.** Shared visual grammar (shape, weight, size, position) says "same role"; it does not say "same importance". Never carry meaning on hue alone — about 1 in 12 men has a red–green deficiency. Check: the same component in two different roles, or two roles wearing the same component, is a defect even when it looks calm.
- **Common region.** Use it when spacing and alignment genuinely cannot carry the boundary, or when the region is itself operable (a selectable row, a draggable panel). One boundary is one claim; nested boundaries multiply claims, so keep two levels at most.
- **Uniform connectedness.** A rule, a shared ground or a line joins elements more strongly than a gap separates them. Use it to bind a control to its own label or status, and never to tie a value to the wrong row.
- **Figure–ground.** One figure per view, and it should be the object of the task. Raise contrast on that object and lower everything competing with it before enlarging anything. Body text needs at least 4.5:1 against its ground (WCAG 2.2 AA); a disabled control that fails it is a usability defect dressed as a state.
- **Continuation and alignment.** A shared axis is read as a sequence, so visual order must be DOM order and tab order, including after reflow. A field's error belongs on the field's axis, not in a global banner.
- **Common fate.** Motion is a strong, cheap cue for "these change together". Use it only when that is true, and pair it with a non-motion cue. For a live sensor or optical interface, verify separately whether animation affects the device, not just the person.
- **Closure.** An incomplete shape can still be perceived as a whole — useful for recognizable icons and previews, dangerous for labels, states and instructions, which the eye will happily complete wrongly.
- **Prägnanz.** The eye prefers the simplest reading, so a deliberate break in the grid or symmetry reads as meaningful. That makes it a tool: use it once, where the meaning is real.

### 2.4 Hierarchy has a measurable geometry

Ma (2025, Applied Sciences, N=57) varied size and distance for overlapping, touching and separated shapes. Overlap produced the strongest perceived hierarchy; touching and separated shapes showed no significant difference at equal size; a size difference was what restored hierarchy for separated elements. So to say "B belongs under A", overlap or nest them; to say "B is a different level, not a child", separate them and change the size. Two elements sitting side by side at the same size read as peers, however much the copy insists otherwise.

The principles also compound. Zheng et al. (2025, IEEE ICCE-Asia, N=60, eye tracking) applied similarity, proximity and closure together and measured 28 % less information-search time and 35 % higher accuracy than the weaker interfaces. Burch et al. (2025, VINCI, N=17) found interfaces following proximity, similarity, common region and figure–ground produced shorter mouse paths and shorter completion times; with 17 participants, read that as direction rather than an effect size. One principle applied well is a start, but a screen that violates one while obeying the rest still reads as noise.

### 2.5 When cues conflict

The stronger cue wins by default, but the task decides. Similarity must never override a clearer group boundary, visual elegance never overrides operability, and decorative order never overrides reading order. Do not force a single primary action onto a workflow that genuinely has two equal choices: that is a false hierarchy, and it makes both choices slower.

## 3. The laws that set time, attention and memory

Grouping decides what belongs together. These decide how long the next step takes and what is remembered afterwards.

| Law | What it predicts | Design rule | Check on the screen |
| --- | --- | --- | --- |
| Feature vs. conjunction search (Treisman & Gelade, 1980) | a target unique in one feature is found in parallel; one defined only by a combination is found serially, item by item | make the thing the user must find unique on one dimension — a filled shape among outlines, not a colored circle among colored squares | blur the labels: is the target still findable in one glance? |
| Hick–Hyman (Hick 1952; Hyman 1953) | decision time grows with log2 of equally likely, discriminable choices; each doubling adds a roughly constant increment | 5±2 real choices on the first screen; stage the rest into a second decision instead of shrinking everything | count the controls in the first viewport that answer "what now?" |
| Fitts (1954) | movement time grows with the distance/target-size ratio, log2(2D/W) | primary targets ≥44×44 CSS px (24×24 is the WCAG 2.2 minimum, 44–48 the platform convention); keep what is used together close; keep destructive actions off the primary path | on a 390 px screen, thumb-reach the primary action; measure the gap in the pair people compare |
| Miller / Cowan | span is roughly 7±2, but the capacity-limited focus holds about 4 chunks (3–5) | chunk into 3–5 meaningful groups per view; chunk only by a meaning the user already has | count groups, not items; can you name each group in two words? |
| Von Restorff (1933) | in a homogeneous set, the one item that differs is recalled best | at most 1–2 emphases per view; if three things shout, nothing is isolated | squint for one second: what single thing do you see? If two, choose |
| Serial position | first and last items of a sequence are recalled best; the middle is lost | put the default, safe action and the escape at the ends of a list or nav | pick a middle item: findable in under two seconds? |
| Peak–end (Cockburn, Quinn & Gutwin, CHI 2015) | remembered experience follows the peak and the end together; manipulating only one did not change preference in their study, and all series demanded the same total effort | design the completion frame and the error-recovery frame as carefully as the landing frame | screenshot the last screen of the flow and its worst state; would you ship either alone? |
| Zeigarnik (1927) | interrupted, unfinished tasks stay in mind | show what is left, not only what is done; keep progress honest | does the multi-step flow say "3 of 5", or only draw a bar? |
| Doherty threshold (Doherty & Kelis, 1982) | response under about 400 ms keeps attention and flow; 0.1 s reads as instant, 1 s keeps the thread, 10 s loses it (Nielsen, 1993) | acknowledge every press immediately with a pressed state; past 1 s show progress and a way to cancel | press the slowest control and time how long it takes to look pressed |
| Aesthetic–usability (Kurosu & Kashimura, 1995; Tractinsky, 1997) | attractive interfaces are rated more usable than they measurably are | treat beauty as a mask over defects: verify task success separately and never infer it from polish | ask a first-time viewer to finish the task, not to rate the look |
| Cognitive load (Sweller; split-attention effect) | extraneous load comes from separating what must be integrated, or from redundant duplication | keep label, unit and error on the control they describe; remove restated legends; measure load with validated instruments (Darejeh, Marcus, Mohammadi & Sweller, 2026, Human Factors) rather than guessing | is anything on screen a second copy of something else on screen? |

**What is measured and what is inferred.** Four groups are being mixed here, and they are not equally strong evidence. Measured on real interfaces: Brumby & Zhuang's grouping cost, Burch's paths, Zheng's combined gain, Cockburn's peak–end, Ma's overlap hierarchy. Measured in psychology labs on material that is not a UI: Hick, Fitts, Miller and Cowan, von Restorff, Treisman, serial position, Zeigarnik. Practical convention, not a finding: 44 px targets, the 400 ms threshold, 4.5:1 contrast. Design inference from a lab finding: using a progress count because unfinished tasks stay in mind. Say which one you are standing on when you justify a decision, and do not upgrade an inference into a measurement.

## 4. Explore structure before coding

For a material design change, compare a baseline and at least two sensible directions with the **same** real content and states. Vary structure — not just accent color, radius, font or spacing. If the task is narrow, compare one targeted change against the baseline instead. State for each candidate what becomes easier to see, what could become harder to discover, and how to tell the difference. Pick a direction or keep the baseline; do not combine all ideas by default.

Give each direction a different **design thesis**: an editorial hierarchy, an instrument-like workspace, a tactile surface, or another metaphor grounded in this product. The thesis must change at least three of: type scale, composition axis, density, use of imagery, and the primary interaction. Section 5 lists the three theses and the concrete choices each implies.

### Mandatory structural divergence check

Before rendering either direction, fill this table. If a row is identical on both sides, that axis has not been designed yet — change it or drop the direction. Each axis is also a law from section 3 in disguise, so a change here is a change in decision time, reach, or remembered shape.

| Axis | Direction A | Direction B | Law it moves |
| --- | --- | --- | --- |
| Columns in the first viewport | | | Hick, chunking |
| Where the primary action lives (inside the content, docked beside it, fixed bar, inline in a sentence) | | | Fitts |
| Density above the fold (items or rows visible) | | | Cowan, feature search |
| Primary interaction metaphor (press, switch, drag, scroll, none) | | | flow, peak–end |
| Container model (cards, one shared surface, open text with rules) | | | common region |

Then run the grayscale block test at 390 px and at desktop width: remove color, then radius. Reading order, group boundaries and the location of the next action must still differ between the pair. A pair that only recolors, retypes or re-rounds one skeleton fails and is not a second direction. Record the pass, the failure and the one idea kept from the rejected direction.

### Band rhythm

A pair can pass that table and still ship one fault shared by both: every section starts at the same left edge, at the same density, in one column, so the page reads as a list of blocks rather than a sequence of ideas. Fix the rhythm before rendering by sketching the page as bands — one row per section with its heading position, column count and density — and giving each band the composition its job asks for:

| What the section does | Composition | Why this one |
| --- | --- | --- |
| states one thing and stops (a launch, a single result, the finish frame) | centered, narrow measure | symmetry reads as arrival; the eye gets one object |
| is where the user works (a table, a map, a live board, a comparison tool) | full-width workbench, edges used | the workspace earns the width, and margins would crowd it |
| lists peers (features, specs, a catalogue, a line-up) | three- or four-column grid | similarity and count, read in parallel |
| sets two things against each other, or one above its evidence (before/after, copy beside proof, a detail beside its context) | asymmetric split, 1:2 or 2:1 | unequal weight made visible; the pair fixes in one glance |
| gives the reader air between loud bands (a note, an instruction, a disclaimer) | single column, wide margins, low density | rest is a composition too |

Then read the sketch for monotony: if three consecutive bands share heading position, column count and density, at least one of them is doing a job its composition denies. Alternation for its own sake is the other failure — center, left, center, left with no reason is a pattern, not a rhythm; every switch has to answer what the section does. A direction may hold one column on purpose, an editorial read does, but then the variation has to move into measure, density and the rule between bands, and it still has to be visible. Check the band map again at 900 and 430 px, where a split collapses and a grid drops a column: the rhythm has to survive the reflow, not only the desktop.

Air is a proportion, not what is left over. A band that fills its height edge to edge reads as crowded however well it is grouped, and a page that pads every band by the same amount reads as uniformly upholstered. Set the split before the pixels: a band that states one thing sits near 8:2 or 7:3 of content to air, a work surface earns 9:1, and a band that is a resting note is nearly all air. The split that fails is the even one — 6:4 in every band is the density of a page nobody decided. Read the share off the render band by band, and check that the air is where the composition needs it: under a heading, not above it.

### Reading gravity: Z, F and the fallow corners

The eye enters where reading begins and leaves where it stops — top-left in, bottom-right out — and the diagonal between them carries the first pass. The Gutenberg diagram names those two corners the primary optical area and the terminal area, and the two the diagonal skips, top-right and bottom-left, the fallow corners. It comes from newspaper layout and is a typographic convention, not a measurement: eye tracking on real pages shows people jumping, backtracking and going straight to what they came for. Read it as the path a screen's structure sets when nothing else pulls, and as the reason anything placed off it has to earn its position. What it does predict is checkable on the render.

Two patterns, chosen by how much there is to read:

- **Z** for a screen with one message and one action: the brand or first claim top-left, the second thing worth knowing top-right, the diagonal passing through the middle, and the action the reading ends on at the bottom-right. Each corner holds one element; the middle of the diagonal is the one place not to put a competing block. A sign-up, a launch, a single result, an empty state and a confirmation are Z screens.
- **F** for a screen that is mostly text, a list or a feed: two horizontal passes at the top — the headline, then the first line of substance — and then a vertical scan down the left edge that follows only the beginnings of lines. The left column therefore carries the headings, the labels and whatever tells one row from the next, and a row has to be legible from its first 40 characters. A table whose row labels sit on the right, a card list with centred titles, or a price column that pulls the eye away from the name it belongs to spends the strongest scanning path on nothing.

Both are about the first screen; past the fold the band rhythm above is the stronger structure. Mirror either one for right-to-left scripts, and re-check it where a breakpoint collapses two columns into one: a Z screen at 1280 becomes a single column at 390, where order is the only distinction left, so the element that was bottom-right stays last in the DOM and in the tab order.

Check: squint at the first screen and follow the diagonal — does it cross the element that must be found first, and end on the action? Then hide the body copy of an F screen and read only its left edge: do the headings alone say what the page is? An element in a fallow corner is not a mistake when it is meant not to compete — a language switch, a legal note, a status badge, a second way out. It is a mistake when it carries the only call to action, or the price.

## 5. Visual craft and tactile direction

Grouping decides where things go; craft decides whether the result is worth looking at. Pick one thesis for each direction and carry it through all five parameters — mixing two produces the safe middle that reads as generic.

**Editorial.** A measured column, marginal notes, one large typographic jump, hairline rules instead of boxes, low density, color used as ink. Interaction is reading: anchors, footnotes, expandable evidence. Good for writing, documentation, archives, anything where the text is the product.

**Instrument.** A strict grid, small mono labels, same-material embossed controls, dense data, hard alignment, no decorative rounding. Interaction is operating: switches, segmented controls, keys, a dial that changes state. Good for tools, dashboards, comparison views, anything the user works *in*.

**Tactile-liquid.** One warm neutral ground, one saturated material color, soft extruded surfaces, concentric rounding, spring motion, controls that visibly depress. Interaction is touch: press, drag, pour. Good for consumer apps, onboarding, anything that should feel handled.

Whichever thesis you pick, hold these floors. Each one is a perceptual mechanism, not a style preference:

- **Surface hierarchy without border clutter.** Separate layers by tone and shadow, not by 1 px outlines: a border is a common-region claim, while tone is depth without membership. Two elevations are enough: raised (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) and recessed (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Tint shadows warm; black shadows on warm ground read as dirt. Keep at most two hairlines per screen, and only where a table or a section break needs one.
- **Concentric geometry.** Large surfaces 20–28 px, compact controls 12–16 px, selectable pills 999 px. A child's radius equals the parent's radius minus the padding between them, so the curves read as one continuous edge (good continuation) instead of two competing arcs. One step of rounding per nesting level; 8 px everywhere is the tell of an unstyled system.
- **Type contrast.** Display at least 2.5× the body size, tracking −0.02 to −0.05 em above 32 px, body line-height 1.5–1.65, measure 42–66 characters, mono reserved for labels, numbers and identifiers. Two sizes less than 20 % apart read as neither a new level nor the same line — usually a mistake worth fixing.
- **Color as material.** One ground that is not `#fff` and not neutral gray, one ink that is not `#000`, one accent drawn from a material (clay, glaze, mineral, ink) rather than a default UI orange. A semantic pair for attention and success, no third accent. One accent is also the isolation effect at the color level: accent everything and nothing stands out.
- **Pressable means pressable.** Anything a finger can hit looks raised and depresses on press: `scale(.97)` with 1 px down and a tighter shadow, 120–160 ms — fast enough to acknowledge the press inside the 400 ms threshold. Hover lifts 1–2 px over 180 ms. Motion uses a spring or `cubic-bezier(.22,1,.36,1)` between 180 and 260 ms; respect `prefers-reduced-motion` and never animate something that moves focus.
- **Spacing rhythm.** One scale of five to seven steps (4, 8, 12, 20, 32, 52). Proximity only reads when the gap between groups exceeds the gap inside them, so hold that ratio at 2:1 or more; a spacing scale is the instrument that makes the ratio visible.

### Restraint is not blandness

Removing the slop does not make the screen; it only stops the screen from being a template. A page that drops the decoration without putting tension in its place reads as a first draft — a near-black ground, three hairlines, one left-aligned column, no object — and it fails for the same reason a three-card grid does: nobody decided anything. Restraint is the absence of noise, not the absence of contrast. Keep the noise out and put the tension where the eye lands first.

Three tensions, each measured on the first screen, none of them a style option:

| Tension | What to build | Read it off the render |
| --- | --- | --- |
| Extreme type scale | where the first screen carries one message, a display at 4× body or more, with the jump doing the composing instead of a heading resting above a paragraph | largest size ÷ body size (`audit.mjs --render` reports it as displayRatio); below 2.5× is one size wearing two weights |
| Asymmetry and density | one band near 8:2 content to air, one work surface near 9:1, a split of 1:2 or 2:1 that is still unequal at 390 px, a dense region beside a quiet one | the two column widths as a ratio, items per band, whether the ratio survives the breakpoint |
| A living medium | one surface that answers: light from a real direction, grain that shifts with scroll, a shadow that lengthens as the object lifts, a spring that overshoots by two or three pixels | name the property that changes and its driver — pointer, scroll, time or data |

A form, a receipt or a document earns the third one too — paper grain, ink pooling at a pressed edge, a field that settles rather than snaps. "Nothing moves because the subject is serious" is allowed only as a written sentence in `DESIGN.md` naming what the stillness does for this subject, and then the other two tensions carry the first screen alone. None of the three buys an exception from contrast, focus or target size: the tension is composition, and a guardrail does not bend for composition.

### Colour proportion: 60–30–10, and the accent under a tenth

Colour is read as area before it is read as hue, so how much of each is on the screen matters more than which ones pair. The rule, taken from print and interior design, is 60–30–10: about 60 % one dominant neutral or ground, 30 % a supporting tone, 10 % the accent. A quieter 70–25–5 is the same rule for a screen meant to feel restrained rather than vivid. Both are conventions. What is not a convention is the mechanism behind them — the accent's strength is its scarcity, the isolation effect from section 3 — and a page loses it without anything looking broken.

In UI the bands are read against painted area, not against the number of elements:

| Band | Share | What sits there | What goes wrong when it drifts |
| --- | --- | --- | --- |
| Ground | 60–70 % | the page ground, the largest surfaces, body copy | below about 55 % there is no rest left and every block competes |
| Support | 25–30 % | cards, rails, headers, secondary text, tinted fills | four or five support tones is a palette nobody chose |
| Accent | 2–10 % of the page's colour, under 1 % of it as a surface | the one thing to act on, plus the few places the hue legitimately repeats: the active state, a chart series, an illustration, the rule that marks a section | past about 12 % the accent is a second ground and stops pointing at anything |

Surface share and colour share are different numbers, and the gap is where the rule gets misapplied. A 120×40 primary button on a 1440×900 viewport is 0.4 % of the screen; the accent in a UI is mostly type, a rule, an icon and one control, and together they are a few percent of what the eye reads as colour. So the ceiling is the useful half — an accent covering a tenth of the page is not an accent — and the floor applies only where colour is the composition: a data screen, a chart, a brand surface, an illustration. A page whose only accent is one primary button is following the rule, not breaking it. `scripts/measure.js` reports the surface share of the whole document; do not estimate it from the stylesheet, where a button is 100 % accent.

Pick the scheme by the job, not by taste:

| Scheme | What it does | Use for | What to watch |
| --- | --- | --- | --- |
| Complementary | opposite hues, maximum separation at equal lightness | one loud accent on a quiet ground, an alert that must not be missed | only at accent scale: two large complements vibrate and tire the eye, and small text in either hue fails contrast first |
| Monochromatic | one hue varied in lightness and chroma | data-dense screens, charts, long reading, a system that must scale to many components | hierarchy then rests on lightness alone — check it in grayscale, and keep 4.5:1 for body text |
| Analogous | neighbouring hues | calm, warm, cohesive product surfaces | figure and ground drift together; separate them by lightness, not by hue |
| Triadic | three hues spaced evenly around the wheel | playful, childlike, editorial-loud | one of the three is the accent and the other two live inside the 30 %; three at accent strength is a carnival |

Hue never carries meaning alone (section 2.3), and no ratio in this section outranks contrast: a 5 % accent that holds text still needs 4.5:1 against what is behind it. In a dark theme the bands hold, but the accent needs more chroma and slightly more area to read at the same weight, and a ground tinted a few degrees toward the accent's hue is what keeps a dark pair coherent.

### One mechanism the page is remembered by

An information list with a plain `<input>` under each row is a schema wearing a stylesheet: nothing on it teaches the reader anything the copy did not already say. Before the layout, name the one thing this page does that no template could, built out of the subject's own material:

| The page is about | A mechanism from its material |
| --- | --- |
| sound | the input is heard before it is committed: the value plays back as a tone and the field shows its own waveform |
| depth, geology, archive | scroll is the dig: each band moves at its own rate and the seam of the layer above stays visible at the top edge |
| light, optics, screens | the pointer is the light source: surfaces are lit from where it rests, and a pressed control keeps its shadow in that direction |
| weight, freight, money | the total is the object: dragging it allocates it into rows, and the rows deform under what they carry |
| text, records, law | the margin is the mechanism: a clause opened in place narrows the measure instead of covering the page |

Three constraints hold it down. It is **operable or informative** — the unique item in a feature search, not an ornament painted over one; it **survives without a pointer**, with keyboard and touch reaching the same state and reduced motion showing that state rather than removing it; and it **runs on the real content**, not on a demo array that collapses at the first empty state. One per page: a second mechanism competes with the first and the reader keeps neither. It is written into `DESIGN.md` before the code, with one sentence on what it changes for the user — "the operator watches the total move as they allocate it, so a mistyped row shows before submit". If the brief genuinely has nothing to make a mechanism from, that sentence has to say so; a page about maps, money, time, sound, light, text or bodies almost always has one.

### Motion is state, not decoration

A state that appears with no transition reads as a page refresh, and an entrance on every band reads as a stock template. Transitions belong where something the user did or the app discovered becomes visible, and their timing follows the event:

- **A swap** (tab, filter, step, segment, accordion) moves the new panel in from the side it lives on, 180–260 ms, while the old one leaves in the same motion. Keep the user's scroll and focus where they were. A cross-fade where a slide was meant hides which direction the content came from.
- **A measurement** (progress, upload, a running total) interpolates the value it actually has. A bar that jumps to 60 % and stops is a decoration of progress, and a spinner past 1 s needs a status word.
- **A consequence with parts** (a gate opening, a lock releasing, a drawer unfolding) sequences them in causal order, each part inside the 180–260 ms band above, 300–500 ms in total. This is the screen's peak, so it is the one place worth the extra hundred milliseconds.
- **A refusal** (wrong code, blocked submit) answers once, under 400 ms, with a mark that stays. A field that keeps shaking is an animation, not an error state.
- **An entrance** is one per page at most, on the object the page is about, and never one that holds content invisible until it scrolls into view. A fade-in on each section is the same gesture repeated, and it delays exactly what was meant to be read first.

Animate `transform` and `opacity`; keep `height`, `width`, `top` and `margin` off interaction paths. Under `prefers-reduced-motion: reduce` every transition becomes an instant state change that still shows the end state — never a missing state, and never the same decoration on a faster loop. Then check: name each transition the user did not trigger and give it a sentence or remove it, and press the primary action and the two state changes beside it to see whether anything moves at all.

## 6. Finish gate: convergence and the default tells

Everything a model adds because it is a model lives here, checked once, against the rendered screen.

### Anti-convergence rule

Before shipping, list the defaults this brief would produce without a decision — for a landing page usually: split hero with a demo panel on the right, three feature cards, a gradient pill call to action, cream ground with an italic serif accent, a row of numbers with no source. Mark which survive unchanged. If two or more survive, the screen is a template with new words, and the direction needs a real structural decision from section 4. A surviving default is allowed only with one sentence on the work it does here that a plainer alternative could not; a deliberate ornament that carries the product's tone is a valid reason, and so is a control that is genuinely a pill.

### Palette comes from the product, not from the examples

The ten directions in [references/example.md](references/example.md) and this repository's own site are ten answers, not the skill's palette. Cream paper, black ink and a clay accent belong to that one product. Do not reuse them — or any single reference's palette — unless this product's material, light or brand gives the same reason. Set the ground, ink, accent and contrast anew for each screen: a night-shift trading terminal, a clinic form at noon and a print shop's swatch book do not share a surface. If the result could be mistaken for one of the examples, change the ground, the density or the composition axis.

### The four default tells

These four appear far more often in model-made screens than in human ones. Do not ship one unless a sentence names the work it does here that a plainer alternative could not.

- **Eyebrow label.** A small, letter-spaced uppercase line above a heading that repeats what the heading already says. In the slop training set of Contra Labs' Frontier Design benchmark, 93 % of AI pages use one on at least half their sections, against 11 % of human pages. If the label carries real information — a date, a filterable category, a live status — fold it into the heading or set it at reading size.
- **Italic word in the headline.** One word or phrase of the main headline set in italic serif for emphasis. None of that benchmark's human golden designs do it. Get emphasis from wording, weight, size or a line break.
- **Decorative section numbers.** `01, 02, 03` prefixes that dress independent sections up as steps or pages. No human page in the benchmark numbers them. Keep a number only where it identifies a real object, order or state.
- **Arrows on buttons and links.** `→` or `↗` appended to an action. The arrow betrays the model family: one puts `→` on 96 % of its pages against 46 % elsewhere, another `↗` on 94 % against 12 %. Keep `↗` only on links that actually open a new tab, with an accessible cue, and `→` only where the direction is the action.

Source: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (November 2026).

### Generic output audit

A tidy composition can still feel interchangeable. In a taste-led brief, check four dimensions separately: **composition** (if every section becomes a card, ask which boundary is a real membership), **specificity** (rewrite any copy that could fit another product; one motif from this domain beats several flourishes), **craft** (type rhythm, alignment, spacing and contrast across states; run the four tells above against the same screen), and **finish** (empty, busy, failure and recovery states). Record one concrete edit and one deliberate keep — including the ornament that beats the simpler alternative.

Keep exactly one distinctive visual device per screen, derived from the product's own object, material or data: the mechanism from section 5 where the page earns one, and a surface sign — a rule, a texture, a colour band — only where it does not. Either way it must be operable or informative — the unique feature in a feature search, not decoration on top. Then judge craft and usability separately: type rhythm, alignment, restraint and consistency across states for craft; hierarchy, action clarity, accessibility and task flow for usability. A visually exciting candidate that breaks a critical task does not win — keep its one strong idea for a revision rather than shipping the whole draft.

## 7. Verify the chosen direction

For substantial visual work, run the mandatory [visual review loop](references/visual-review.md): actually view source screens, render two structural directions with matched content, reject cosmetic-only changes, revise and rerender. If images or a browser cannot be inspected, mark visual review unverified; source text, DOM checks and screenshot creation alone do not count. Before calling a substantial design or de-slop pass complete, apply the finish gate in that reference. A functional pass, a clean detector, or a saved screenshot cannot by itself pass the visual gate.

Measure, do not assert. Run these cheap checks on the rendered screen and record the result: **first glance** (what single object does the eye land on?), **squint** (which groups survive?), **grayscale** (do the intended boundaries remain without color?), **count** (regions, emphases, competing accents, first-viewport choices), **time** (how long until the slowest control looks pressed?).

- Try the core task, the return/undo path, and the relevant empty/loading/error/completed states. Inspect the page as rendered, not just its source. Check a narrow width and enlarged text; look for fixed controls hiding content, wrapping/scroll traps, and lost focus. Exercise keyboard operation, clear visible focus, non-color cues, and reduced motion where relevant. A focus ring in the ground color on a dark footer is a failed ring.
- Ask an observable question: "Which action looks next?", "Which status belongs to this control?", "Can I complete the task without missing the recovery action?" Compare matched content, state and viewport. Report what was observed separately from a reviewer judgment or a proposed user test. If no independent users participated, do not label the comparison a usability study or claim a measured user benefit — a cited study is evidence about its population, not about this screen.
- Keep existing product identity, accessibility and behavior unless the request calls for changing them. For hardware-coupled UI, preserve functional signal geometry and timing, and report visual and real-device checks separately. Do not publish or edit an existing site for a design audit alone.
- **Run the self-audit pass before reporting.** 1440 and 390 px are two points, not the range: render 900, 768 and 430 px as well, where splits collapse, sticky bars bite and a grid drops a column. Crop the small controls at 2× (icon, tab label, chip, focus ring, pressed state), and compare the ground and ink values of every candidate — three screens that settle on the same cream took their palette from the examples, not from the product. Fix what the pass finds, re-render the same states, and report after that; the first render is a draft.

If helpful, return: baseline issue → two directions and tradeoff → recommendation → checks and limits. See [reference directions and sources](references/example.md) for ten directions and the studies cited above.

For source-based visual reference selection, action visibility and focus handoffs, use the [review playbook](references/review-playbook.md). Keep external research optional for narrow fixes and existing-system work with no open visual question.

## 8. Edge control: measure the details

A screen can group correctly and still feel wrong at its edges, where a 1–2 px error is read as sloppiness that nobody can name. The fixes below are arithmetic, not taste; [references/ariakit-patterns.md](references/ariakit-patterns.md) carries the sources, the derivations, and what not to copy from them.

- **Even ink, not even padding.** A line box is `1lh`, its capitals are `1cap`, so equal padding leaves more room above the letters than beside them. Set `--px: calc(var(--py) + (1lh - 1cap) / 2)` and pad `var(--py) var(--px)`; an icon takes `margin-inline: calc(var(--py) - var(--px))` because it is ink to its own edge. Keep a plain padding declaration outside the `@supports` block.
- **Round ends steal room.** Each end of a pill takes `r(1 − π/4) ≈ 0.21r`. Give the label that much more inline padding and take it back from the icon, or the label crowds the curve and the icon drifts off-centre; an icon-only pill then becomes a circle.
- **Nest radii to a shared centre.** `inner = outer − border − padding` (12 − 1 − 4 = 7). Below `outer/2` stop subtracting and ease back to the child's own radius, fully back at `2 × outer`. One radius on every box is the mark of an unstyled system; a different radius per level is the mark of one that was measured.
- **Hit areas over dead space.** With `gap`, the space between two controls belongs to the list: hover dies there and a click does nothing. Give every item but the first a `::before` band exactly the width of the gap, and cover the outside of a pill's round ends. A destructive control is never revealed only on hover — it appears under the pointer that was already there.
- **Hover intent.** A submenu closes while the pointer travels to it. Draw the shape from the pointer to all four corners of the popup, redraw it on every move, and let the item under a resting pointer answer after 50 ms (noticed input delay starts around 55 ms; Deber et al., CHI 2015). A triangle fails where a wide trigger opens a popup below it.
- **Shapes CSS can carry.** A folder tab's outward curve is one radius-sized radial gradient per bottom corner, with `:has()` squaring the panel where the first tab sits: no SVG, no extra element, no JavaScript.

Run the audit before reporting. `node scripts/audit.mjs <page>` reads the file and its local stylesheets; `--render` measures the laid-out page; `--report` merges a report from `scripts/measure.js` produced in any browser (both files sit in this repository, two levels above this skill folder). A clean run is evidence about the checks it ran and nothing else: it does not replace the visual gate in section 7, and a rendering the auditor never saw stays unverified.

## 9. Multi-agent orchestrator

When the work is a whole page or app shell, when several sections have to hold one rhythm, and when more than one builder or model is available, split it into four stages and three gates that hand over files rather than impressions. Asking one model to decide the design, specify its edges, animate it and judge it in one pass is what produces the average the earlier sections fight: a split hero, three cards, one accent, every band at the same left edge, a fade on everything, and a headline that could belong to any product.

**The floor is not a uniform.** Keep the two strengths apart, because mixing them is what makes a disciplined build look like every other one. Hard guardrails are counted in gate A and have no exception beyond one written sentence: the four default tells, a Slop Score under 5%, 4.5:1 body contrast, a visible focus ring, no horizontal scroll at 360, targets of 24 px at least, no transition on layout properties, a reduced-motion end state, DOM order equal to visual order. Everything else is creative territory judged in gate B and never capped: structure, type ratio and jumps, ground and material, texture, motion choreography, density, the signature device, the voice of the copy. A guardrail keeps the page usable; it never decides what the page looks like, and "it passes the lint" is not a design reason. A creative move never buys an exception from a guardrail. If two pages share ground, type family and first-viewport skeleton, that is convergence, not consistency.

**Slop Score.** A number for how much of the page is generic, on the scale slop detectors publish: the page passes under 5%. Score = Σ signal weights ÷ (3 × sections) × 100, with each eyebrow, italic word, decorative number and arrow at 1, a generic-lexicon headline at 2, template copy such as "Everything you need" or "Built for modern teams" at 2, an identical three-column card grid repeated at 3, one padding and one radius on every surface at 2, a gradient blob or violet-blue hero as the main device at 3, filler copy, stock icon families, three identical consecutive bands and decorative motion at 1–2 each. Banned unless the domain uses the word literally: empower, seamless, next-generation, revolutionize, unlock, elevate, supercharge, cutting-edge, game-changing, effortless, "the future of X", "X, reimagined". A sentence that could sit on a competitor's page unchanged is a signal on its own.

1. **Reference Scout** reads `design/REFERENCE_LOG.md` and writes `REFERENCE_SCOUT.md`: three to five references actually opened, at least two new to the log and from at least two directories (landing galleries, motion and interaction notes, real product flows, component specs), each with grid, density, type, material, interaction, motion, three domain words, one mechanic to adopt and one to reject, then what all of them share. No layout, no direction, no code. Never cite a site you did not open.
2. **Art Director** writes `DESIGN_PLAN.md` and no implementation code: three directions with the §4 five-axis table and one risky move each, the three extractions from §1, the tradeoff and the choice, the band map, tokens with floors, every state, one signature detail and its mechanism, a copy lexicon of eight to twelve domain words with five banned generics, the layout repetition budget — one uniform grid at most, no repeated band composition, at least one real UI surface — the forbidden moves, and the convergence and slop audit with a predicted score. It sets intent, not timings.
3. **Spec owner and motion owner run in parallel** and hand over together: `CONTRACT.md` with the token block, shell, primitives, breakpoints and edge arithmetic, and `MOTION.md` with every event, its choreography, its named personality and its reduced-motion end state, owning all motion code. Neither changes composition or copy. The contract freezes when both have delivered.
4. **Builders**, two to four, build one pilot section first, audit it, then fan out one section group each against the three documents. No builder adds a colour, radius, size, dependency, keyframe or copy line, and copy comes only from the lexicon.
5. **Three gates**, in this order: **A** numbers and slop (`scripts/audit.mjs` at 360 and 1280, Slop Score under 5% with its signals listed), **C** real use (keyboard, touch, 200% zoom, states, reduced motion), **B** perception (first glance, squint, grayscale, tension, signature, risky move, real surface, copy, motion purpose, convergence, distinctiveness). A build passes only when all three pass, and gate B sends back a page that is merely clean.

Every role applies this document with less freedom, so the artifacts speak the same language: §4 for directions, §5 for craft, §6 for the tells and convergence, §7 for the render, §8 for the edge arithmetic. Put the artifacts in the project next to the page, not in the skill folder.

Prompt to start it, for a multi-agent harness or for one agent running separate passes with a context reset:

```text
Run a page build under the Gestalt orchestrator (SKILL.md section 9, references/orchestrator.md).
Target: <page>. Brief: <what it must do, for whom, the one misread>. Widths: 360 and 1280. Slop Score under 5%.
1. Reference Scout: read design/REFERENCE_LOG.md, then REFERENCE_SCOUT.md from three to five references you opened, two of them new; no layout, no code.
2. Art Director: DESIGN_PLAN.md with three directions, the five-axis table, one risky move each, the three extractions, band map, tokens, states, one signature detail and its mechanism, copy lexicon and layout repetition budget; no implementation code.
3. Spec owner and motion owner in parallel: CONTRACT.md and the shell; MOTION.md with every event and its reduced-motion end state.
4. Builders: pilot section audited, then two to four builders by section group; no new tokens, no new motion, copy from the lexicon.
5. Gates: A numbers and slop at 360 and 1280, C real use by keyboard and touch, B perception on both renders. All three pass or the page goes back.
Report the references, the choice and its tradeoff, the three gate results, the Slop Score, what is open, what you could not verify.
```

Read [references/orchestrator.md](references/orchestrator.md) for the anti-convergence rules, the Slop signal table, the artifact templates, the builder brief, the exit criteria of each gate and the failure modes. A stage that starts before the previous artifact exists is the single-pass problem with more steps and does not help; with one model, the separation still works when each stage starts from the artifact alone. The sixty sites themselves, with free scope and per-situation recipes, are in [references/reference-directory.md](references/reference-directory.md).
