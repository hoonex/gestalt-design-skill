---
name: gestalt-design
description: Make or revise a visual interface, website or interactive experience from a concrete brief. Use when the visual direction, UI/UX, interaction, references or overall feel matter, including “this looks AI-generated”, 게슈탈트, 레퍼런스 and 화면 디자인. For a small local bug, keep the existing design and stay local.
---

# Gestalt design

Make a particular piece of work feel intentional. Treat this as art direction plus implementation, not as a template, a design system or a showcase generator.

The user's brief, supplied screens, existing product and rejected attempts are the strongest evidence. Preserve requested content, data, behavior and visual decisions. Separate those requirements from choices you can make. Ask only when the missing information would change the result and cannot be inferred from the material.

## Find the point of the piece

Before styling, decide what a person should notice, understand or do first. Put the real content, difficult state, image, lettering or movement on screen early. Let that material determine the composition. Choose a visual direction that belongs to this subject and carry it through. There is no default scene, card grid, dashboard, device mockup, palette, typeface or scroll trick.

When the brief already gives a direction, develop it directly. When a consequential choice is genuinely open, try two arrangements with the same content while change is cheap. Compare what the person can recognize and do, not which one has more decoration.

## Use references as evidence

Use supplied references first. In a [comparison desk](https://hoonex.github.io/gestalt-design-skill/) brief, “내 메모” or “My note” expresses the user's intent. “화면 설명” or “On screen” describes the example. Each mark is measured from the left and top of the entire screenshot. Match numbered notes to the same numbered spot on that screen. Read each detail in context. A filename alone means the image still needs to be supplied if the decision depends on seeing it.

Open the saved [reference directory](references/reference-directory.md) or run `node scripts/refs.mjs --live --images SCRATCH_FOLDER "task words"` when a real example can answer an unresolved UI or visual question and web access is allowed. In a repair, the working neighbor may be the best reference. In an offline task, use local material and continue.

Look at an actual screen or state, not only a title, snippet or URL. Notice a relationship that matters, such as what stays in place during an edit, how a comparison is grouped, where a value appears, or how a transition returns. Borrow that relationship only when it serves this brief. Do not copy a reference's branding, copy, artwork, palette, type treatment or whole layout. Do not let a saved reference, a previous demo or a gallery's most common pattern decide the design by itself.

Keep the exact case URL and your observation in a private working note when references materially affect a decision. The note is evidence for your own judgment. It does not need to become a process report.

## Make it specific

Use details that belong to the subject, language and people using it. Give every visual element a job. A symbol should explain an action or state. Do not add decorative arrows, badges, pills, gradients, blobs, faux editorial labels or repeated cards just because they are familiar. Remove anything that survives unchanged when the subject is swapped for an unrelated product unless that familiarity is deliberate.

Preserve continuity through edits, resizing, keyboard and touch. Keep selection, focus, the object being changed and the result legible. Use a real difficult record or sentence when checking wrapping. With movement, retain a readable still and a reversible path when motion is reduced or interrupted. Read [scroll notes](references/scroll.md) when scroll itself carries meaning.

## Look again and prove what matters

Use the result at its intended sizes. Check the first impression, the most important interaction and the state most likely to fail. Change the cause of a weakness, then look again. A browser check can establish loading, geometry, keyboard and state transitions. It cannot certify taste or originality. Inspect the rendered work yourself and distinguish what you saw from what you inferred.

If the user rejects the result, find the assumption shared by the rejected attempts and reopen it. Keep the correction scoped to this work unless the user asks for a lasting preference. Deliver the requested artifact without a forced aesthetic, fixed process report or unnecessary alternatives.

Optional local helpers are in [tools](references/tools.md). The official paid Gestalt API is a separate workflow and should be used only when the user explicitly asks for it.
