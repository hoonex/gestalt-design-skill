---
name: gestalt-ui-review
description: Design, audit, or refine a website or app UI when users may misread what belongs together, what matters first, or what to do next. Compare meaningfully different layouts and verify the chosen design in real UI states. Not for backend-only changes or a requested one-line copy fix.
---

# Gestalt UI Review

Design for what a person should perceive and do, not for how many design rules are applied. This is a review/implementation workflow, not the Variant Gestalt model or a reconstruction of its internals.

## 1. Set the visual brief

State the target user, screen and current state, most important next action, and the information needed to decide or act. Separate genuine constraints (behavior, copy semantics, safety, accessibility, device) from negotiable styling. For existing UI, capture a baseline at the relevant viewport; note what is observed versus assumed. If the page has state changes, pick a real sequence, not only the landing screen.

Set a lightweight design contract before exploring layouts. Follow the project's existing system and permitted components when present; otherwise record a small, product-specific set of type, spacing, and semantic color roles. Check the source and permitted use of assets and the evidence behind public claims. Use the playbook's function test and rendered revision loop; do not ban a motif just because a model often uses it.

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

For a material design change, compare a baseline and at least two sensible directions with the **same** real content and states. Vary structure (e.g. whitespace grouping vs one shared surface), not just accent color. If the task is narrow, compare one targeted change against the baseline instead. State for each candidate what becomes easier to see, what could become harder to discover, and how to tell the difference. Pick a direction or keep the baseline; do not combine all ideas by default.

## What to explore when taste is the goal

- Give each direction a different **design thesis**: an editorial hierarchy, an instrument-like workspace, or another metaphor grounded in this product. Swap out examples if they do not fit. Describe what that thesis changes about type, composition, density, use of imagery, and at least one meaningful interaction.
- Require one deliberate, product-specific visual idea and a clear reason to remove at least one generic convention (e.g. a hero gradient, repeated cards, or gratuitous pills). These devices are not forbidden. Use them when they carry meaning; ornament is also a valid product choice when it supports the intended tone.
- Judge craft and usability separately. For craft, inspect type scale, rhythm, intentional asymmetry or alignment, restraint, and consistency across states; don't reward busyness or novelty by itself. For usability, judge hierarchy, action clarity, accessibility, and the task flow. A visually exciting candidate that breaks a critical task does not win. Retain its one strong idea for a revision rather than shipping the whole draft.

If delegation is authorized and useful, give the implementer the selected layout and non-change constraints, and let a reviewer judge equal-state renders without being told which version is preferred. Otherwise do the same role separation sequentially. Review artifacts before claiming improved design.

## 4. Verify the chosen direction

For substantial visual work, run the mandatory [visual review loop](references/visual-review.md): actually view source screens, render two structural directions with matched content, reject cosmetic-only changes, revise and rerender. If images or a browser cannot be inspected, mark visual review unverified; source text, DOM checks and screenshot creation alone do not count. Before calling a substantial design or de-slop pass complete, apply the finish gate in that reference. A functional pass, a clean detector, or a saved screenshot cannot by itself pass the visual gate.

- Try the core task, the return/undo path, and the relevant empty/loading/error/completed states. Inspect the page as rendered, not just its source. Check a narrow width and enlarged text; look for fixed controls hiding content, wrapping/scroll traps, and lost focus. Exercise keyboard operation, clear visible focus, non-color cues, and reduced motion where relevant.
- Ask an observable question: “Which action looks next?”, “Which status belongs to this control?”, “Can I complete the task without missing the recovery action?” Compare matched content/state/viewport. Report what was observed separately from a reviewer judgment or proposed user test. If no independent users participated, do not label the comparison a usability study or claim a measured user benefit.
- Keep existing product identity, accessibility and behavior unless the request calls for changing them. For hardware-coupled UI, preserve functional signal geometry/timing as applicable and report visual and real-device checks separately. Do not publish or edit an existing site for a design audit alone.

If helpful, return: baseline issue → two directions and tradeoff → recommendation → checks and limits. See [worked example and references](references/example.md) for a state-dependent UI and sources.

For source-based visual reference selection, action visibility and focus handoffs, use the [review playbook](references/review-playbook.md). Keep external research optional for narrow fixes and existing-system work with no open visual question.

A tidy composition can still feel generic. In a taste-led brief, use the playbook's generic-output audit to check interchangeable copy or motifs, repetitive containers, and unfinished states. Keep intentional ornament when it beats the simpler alternative.
