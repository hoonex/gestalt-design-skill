---
name: gestalt-design
description: Design, implement, revise or critique visual interfaces, from individual components to interactive sites and applications. Use for art direction, visual hierarchy, layout, responsive behavior and interaction design, including Korean requests. Skip nonvisual engineering tasks.
---

# Gestalt

Start with the moment the person came for. What do they need to recognize, compare, manipulate or feel? Identify what would spoil that moment. Use this to decide which details deserve the most care.

## Decide what survives

Read the latest request and inspect the material that matters to it. Separate **requirements** from **choices**. Content, an exact color, a gesture, a tone, performance on a particular device or an existing workflow can all be requirements. A convention you like is a choice.

- **Repair.** Reproduce the failure first. Preserve the surrounding visual language and learned behavior. Check one nearby working case after the change.
- **New work or full redesign.** Carry forward required content, data and behavior. For an explicit reset, set aside the old composition, visual assets, examples, palette and type unless the user retained them. Establish a new direction from the brief before looking at old styling.
- **Critique or exploration.** Return the findings or alternatives requested. Ground each observation in a visible detail and its effect. Edit only when requested.

For each consequential requirement decide how you would catch a violation. Record the conditions in project tests or a small working note when useful. Keep them stable while iterating. If a request changes, update only the affected conditions. Ask about a conflict only if it changes the outcome and the available material cannot resolve it.

## Choose a composition

Handle the hardest real fragment at the size it will be seen. It might be two nearly identical records, a line break in the target language, the moving subject, a difficult crop or a change of state. Let its dimensions and behavior shape the composition.

When the form is open, compare different ways of organizing the same material. Vary the dominant object, what is visible together, and what the person does first. Compare on the same requirements. If the alternatives differ only in colors or decoration, revisit the arrangement. If the user has chosen a direction, develop it directly. Show alternatives only when useful to the request.

Use the rendered work to make the following judgments where relevant.

- **Grouping.** Glance before reading. What seems to belong together? Distance, alignment, a shared edge, enclosure and shared movement can disagree. Change the cue causing a wrong association. Check it again when the layout wraps.
- **Figure and ground.** Trace the first glance and the next move. Give the background a job, whether that is quiet contrast, atmosphere or part of the content. Reduce a competing cue before amplifying everything else.
- **Character.** Find a detail specific to the subject and carry it into the shape, lettering, imagery, language or behavior. Imagine swapping the copy for an unrelated product. If the design still fits perfectly, decide whether familiarity helps the task or the work lacks a point of view.
- **Continuity.** Change state, interrupt it, go back and resize. Where multiple controls act on the same object, switch between them mid-task. Keep the relevant object, selection, focus and outcome legible. Read [motion notes](references/scroll.md) when scroll or movement conveys meaning.

No showcase, previous output, palette, typeface, layout, motion effect or style score is a default. Use the user's material with care. Distinguish fictional sample content from verified claims.

## Prove what can be proved

For runnable work, exercise the actual result. Prefer the project's tests. If a consequential requirement has no test, use an appropriate project check or the [portable browser checker](references/check.md). For a broken interaction, demonstrate the failure on the original state when possible. Verify the result of the action, including what must stay unchanged. Use isolated fixtures for actions with real consequences.

Look at the rendered output at the relevant sizes and in the intended script. Check the likely failure, including touch, keyboard, motion preferences or slow and empty states when they matter. A successful load cannot establish that an interaction works. Passing geometry tests cannot establish visual quality. For a subjective direction, point to the actual visual evidence and use judgment.

When something fails, correct the cause and rerun the same check. Keep user-supplied tests intact. Hand over the requested artifact, concise evidence and any specific unverified condition. Match the response to the size of the job.
