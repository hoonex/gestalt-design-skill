---
name: gestalt-ui-review
description: Design, audit, or refine a website or app UI when users may misread what belongs together, what matters first, or what to do next — and when the result must feel distinct and crafted rather than generically tidy. Compare structurally different directions and verify the chosen design in real UI states. Not for backend-only changes or a requested one-line copy fix.
---

# Gestalt UI Review

Design for what a person should perceive and do, not for how many design rules are applied. A layout can group everything correctly and still be forgettable; both are reviewed here. This is a review/implementation workflow, not the Variant Gestalt model or a reconstruction of its internals.

## 1. Set the visual brief

State the target user, screen and current state, most important next action, and the information needed to decide or act. Separate genuine constraints (behavior, copy semantics, safety, accessibility, device) from negotiable styling. For existing UI, capture a baseline at the relevant viewport; note what is observed versus assumed. If the page has state changes, pick a real sequence, not only the landing screen.

Set a lightweight design contract before exploring layouts. Follow the project's existing system and permitted components when present; otherwise record a small, product-specific set of type, spacing, and semantic color roles. Check the source and permitted use of assets and the evidence behind public claims. Use the playbook's function test and rendered revision loop; do not ban a motif just because a model often uses it, apart from the four default tells in section 4, which need a screen-specific reason to stay.

For a substantial visual design, discover references yourself before settling on a direction: define a visual question, search for an adjacent precedent and a contrasting one, and open the actual sources. Use the playbook's discovery record and make your own design thesis before implementation. If browsing is unavailable, say so and continue with an explicitly unverified direction; supplied or bundled links do not demonstrate independent discovery.

## 2. Decide what belongs together

Apply only the principles that address a concrete misunderstanding:

- **Proximity:** Put a label, value and its error/help near one another, with greater separation between unrelated groups. A useful check: in grayscale, can you draw the intended groups without changing what belongs where?
- **Similarity:** Use the same visual grammar for the same role. If two equally prominent controls have opposite stakes, separate them through visible wording and hierarchy. Never rely on hue alone.
- **Common region and connectedness:** A surface, frame, or link makes membership visible. Add a region only if spacing or alignment is ambiguous. A border containing the wrong items reinforces the wrong grouping.
- **Figure–ground:** Make the task-critical content readable against its surroundings. Suppress competing decoration before increasing everything else's contrast or size; do not hide critical actions.
- **Good continuation:** Use alignment, order, or a connector to make the next step legible. Match visual order with keyboard and reading order, including when the layout reflows.
- **Common fate:** Coordinated motion can imply a shared state. Use it only when that is true and useful; motion cannot be the only cue. For a live sensor or optical interface, independently verify whether animation affects the device, not just the person.
- **Closure:** Incomplete patterns can still be perceived as a whole. Use it sparingly for recognizable symbols or previews; do not omit functional labels, states, or instructions for the sake of a visual effect.

If cues conflict, choose the important task outcome: similar styling must not override a clearer group boundary, and visual elegance never overrides operability. Do not force one primary CTA on a workflow that genuinely has two equal choices.

## 3. Explore structure before coding

For a material design change, compare a baseline and at least two sensible directions with the **same** real content and states. Vary structure — not just accent color, radius, font or spacing. If the task is narrow, compare one targeted change against the baseline instead. State for each candidate what becomes easier to see, what could become harder to discover, and how to tell the difference. Pick a direction or keep the baseline; do not combine all ideas by default.

Give each direction a different **design thesis**: an editorial hierarchy, an instrument-like workspace, a tactile surface, or another metaphor grounded in this product. The thesis must change at least three of: type scale, composition axis, density, use of imagery, and the primary interaction. Section 4 lists the three theses and the concrete choices each one implies.

### Mandatory structural divergence check

Before rendering either direction, fill this table. If a row is identical on both sides, that axis has not been designed yet — change it or drop the direction.

| Axis | Direction A | Direction B |
| --- | --- | --- |
| Columns in the first viewport | | |
| Where the primary action lives (inside the content, docked beside it, fixed bar, inline in a sentence) | | |
| Density above the fold (items or rows visible) | | |
| Primary interaction metaphor (press, switch, drag, scroll, none) | | |
| Container model (cards, one shared surface, open text with rules) | | |

Then run the grayscale block test at 390 px and at desktop width: remove color, then radius. Reading order, group boundaries and the location of the next action must still differ between the pair. A pair that only recolors, retypes or re-rounds one skeleton fails and is not a second direction. Record the pass, the failure and the one idea kept from the rejected direction.

## 4. Visual craft and tactile direction

Grouping decides where things go; craft decides whether the result is worth looking at. Pick one thesis for each direction and carry it through all five parameters — mixing two produces the safe middle that reads as generic.

**Editorial.** A measured column, marginal notes, one large typographic jump, hairline rules instead of boxes, low density, color used as ink. Interaction is reading: anchors, footnotes, expandable evidence. Good for writing, documentation, archives, anything where the text is the product.

**Instrument.** A strict grid, small mono labels, same-material embossed controls, dense data, hard alignment, no decorative rounding. Interaction is operating: switches, segmented controls, keys, a dial that changes state. Good for tools, dashboards, comparison views, anything the user works *in*.

**Tactile-liquid.** One warm neutral ground, one saturated material color, soft extruded surfaces, concentric rounding, spring motion, controls that visibly depress. Interaction is touch: press, drag, pour. Good for consumer apps, onboarding, anything that should feel handled.

Whichever thesis you pick, hold these floors:

- **Surface hierarchy without border clutter.** Separate layers by tone and shadow, not by 1 px outlines. Two elevations are enough: raised (`0 1px 2px rgba(60,40,20,.06)` plus `0 24px 48px -32px rgba(60,40,20,.45)`) and recessed (`inset 0 1px 0 rgba(255,255,255,.6)`, `inset 0 14px 28px -24px rgba(60,40,20,.5)`). Tint shadows warm; black shadows on warm ground read as dirt. Keep at most two hairlines per screen, and only where a table or a section break needs one.
- **Concentric geometry.** Large surfaces 20–28 px, compact controls 12–16 px, selectable pills 999 px. A child's radius equals the parent's radius minus the padding between them. One step of rounding per nesting level; 8 px everywhere is the tell of an unstyled system.
- **Type contrast.** Display at least 2.5× the body size, tracking −0.02 to −0.05 em above 32 px, body line-height 1.5–1.65, measure 42–66 characters, mono reserved for labels, numbers and identifiers. Two sizes that differ by less than 20 % are usually a mistake.
- **Color as material.** One ground that is not `#fff` and not neutral gray, one ink that is not `#000`, one accent drawn from a material (clay, glaze, mineral, ink) rather than a default UI orange. A semantic pair for attention and success, no third accent. No gradient as the only idea.
- **Pressable means pressable.** Anything a finger can hit looks raised and depresses on press: `scale(.97)` with 1 px down and a tighter shadow, 120–160 ms. Hover lifts 1–2 px over 180 ms. Motion uses a spring or `cubic-bezier(.22,1,.36,1)` between 180 and 260 ms; respect `prefers-reduced-motion` and never animate something that moves focus.
- **Spacing rhythm.** One scale of five to seven steps (4, 8, 12, 20, 32, 52). Proximity only reads when the gaps between groups exceed the gaps inside them, so make that ratio at least 2:1.

### Anti-convergence rule

Before shipping, list the defaults this brief would produce without a decision — for a landing page usually: split hero with a demo panel on the right, three feature cards, a gradient pill call to action, cream ground with an italic serif accent, a row of numbers with no source. Mark which survive unchanged. If two or more survive, the screen is a template with new words, and the direction needs a real structural decision from section 3. A surviving default is allowed only with one sentence on the work it does here that a plainer alternative could not; a deliberate ornament that carries the product's tone is a valid reason, and so is a control that is genuinely a pill.

**AI default tells.** Four patterns appear far more often in model-made screens than in human ones. Do not ship one unless a sentence names the work it does here that a plainer alternative could not.

- **Eyebrow label.** A small, letter-spaced uppercase line above a heading that repeats what the heading already says. In the slop training set of Contra Labs' Frontier Design benchmark, 93% of AI pages use one on at least half their sections, against 11% of human pages. If the label carries real information — a date, a filterable category, a live status — fold it into the heading or set it at reading size.
- **Italic word in the headline.** One word or phrase of the main headline set in italic serif for emphasis. None of that benchmark's human golden designs do it. Get emphasis from wording, weight, size or a line break.
- **Decorative section numbers.** `01, 02, 03` prefixes that dress independent sections up as steps or pages. No human page in the benchmark numbers them. Keep a number only where it identifies a real object, order or state.
- **Arrows on buttons and links.** `→` or `↗` appended to an action. The arrow betrays the model family: one puts `→` on 96% of its pages against 46% elsewhere, another `↗` on 94% against 12%. Keep `↗` only on links that actually open a new tab, with an accessible cue, and `→` only where the direction is the action.

Source: [Contra Labs, Frontier Design](https://contralabs.com/research/frontier-design-benchmark) (November 2026).

Keep exactly one distinctive visual device per screen, derived from the product's own object, material or data. It must be operable or informative, not decoration applied on top. Then judge craft and usability separately: type rhythm, alignment, restraint and consistency across states for craft; hierarchy, action clarity, accessibility and task flow for usability. A visually exciting candidate that breaks a critical task does not win — keep its one strong idea for a revision rather than shipping the whole draft.

## 5. Verify the chosen direction

For substantial visual work, run the mandatory [visual review loop](references/visual-review.md): actually view source screens, render two structural directions with matched content, reject cosmetic-only changes, revise and rerender. If images or a browser cannot be inspected, mark visual review unverified; source text, DOM checks and screenshot creation alone do not count. Before calling a substantial design or de-slop pass complete, apply the finish gate in that reference. A functional pass, a clean detector, or a saved screenshot cannot by itself pass the visual gate.

- Try the core task, the return/undo path, and the relevant empty/loading/error/completed states. Inspect the page as rendered, not just its source. Check a narrow width and enlarged text; look for fixed controls hiding content, wrapping/scroll traps, and lost focus. Exercise keyboard operation, clear visible focus, non-color cues, and reduced motion where relevant. A focus ring in the ground color on a dark footer is a failed ring.
- Ask an observable question: “Which action looks next?”, “Which status belongs to this control?”, “Can I complete the task without missing the recovery action?” Compare matched content/state/viewport. Report what was observed separately from a reviewer judgment or proposed user test. If no independent users participated, do not label the comparison a usability study or claim a measured user benefit.
- Keep existing product identity, accessibility and behavior unless the request calls for changing them. For hardware-coupled UI, preserve functional signal geometry/timing as applicable and report visual and real-device checks separately. Do not publish or edit an existing site for a design audit alone.

If helpful, return: baseline issue → two directions and tradeoff → recommendation → checks and limits. See [worked example and references](references/example.md) for a state-dependent UI and sources.

For source-based visual reference selection, action visibility and focus handoffs, use the [review playbook](references/review-playbook.md). Keep external research optional for narrow fixes and existing-system work with no open visual question.

A tidy composition can still feel generic. In a taste-led brief, use the playbook's generic-output audit to check interchangeable copy or motifs, repetitive containers, and unfinished states. Keep intentional ornament when it beats the simpler alternative.
