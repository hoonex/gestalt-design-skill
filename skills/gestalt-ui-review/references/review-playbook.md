# Review playbook

Use this when comparing concepts, drawing from visual references, or testing a UI change. It is not a list of styles the model must imitate.

## Compare on equal ground

Freeze the task, required behavior, representative content, viewport and screen state before comparing. A reasonable brief for a substantial redesign names the next decision and the recovery step. Compare thumbnails together, then inspect the full UI; convert to grayscale only to test whether hue is carrying meaning by itself. Keep enough of the original language and content to expose wrapping and density problems.

## Visual references and trends

When a brief calls for a contemporary direction and you can browse, select two to four recent, directly observed references that solve adjacent problems. Record the source and when it was viewed. Name a transferable choice in composition, typography, rhythm or interaction, the intended user benefit, and what you would leave behind. Compare one current reference with a contrasting or durable pattern. Do not infer popularity from a couple of examples or copy a brand's assets or visual identity. If browsing is unavailable, use supplied references or label your choices as hypotheses; don't claim they're current trends.

## Verify at the points where designs break

- **Idle or empty:** Is the next action obvious? Does a blank or invalid field explain what to do?
- **Busy:** Can someone tell what is happening and cancel if the task supports it? Check that intent-changing navigation has an explicit behavior. Test whether the active primary control stays in view under scroll and enlarged text, or that there is a clear operable path to it.
- **Completion or failure:** Confirm what actually happened and who verified it. Test a retry and a cancellation so stale results do not appear afterward.
- **Focus:** Exercise the keyboard in visual order. If a focused control disappears or becomes disabled, explicitly move focus to the next logical action or status. Verify visible focus, not only that a click works.
- **Hardware:** Test physical behavior separately from rendered UI. A simulated camera and a browser screenshot provide no evidence about real optical throughput.

For each finding record: **state → visible evidence → consequence → suggested change**. Distinguish measured observations, reviewer judgments and untested hypotheses. A preference score is not a substitute for behavior or accessibility evidence.

## Audit generic AI output

A design can group information well and still feel generic. Audit four separate dimensions:

1. **Composition:** If every section becomes a card, ask which boundary establishes real membership. Compare the same content with spacing, rules or alignment instead.
2. **Specificity:** Remove or rewrite copy that could fit any product. Each heading should name the object, action or outcome the user needs. Prefer one visual motif tied to the domain over several interchangeable flourishes.
3. **Craft:** Inspect type rhythm, alignment, spacing and contrast across states. Gradients, glows, pills and decorative motion are not automatically wrong; keep one only if its role survives a comparison against a simpler alternative.
4. **Finish:** Audit empty, busy, failure and recovery states. An attractive default screenshot does not make a missing error or a dead control acceptable.

Record one concrete edit and one deliberate keep. Do not optimize for a supposedly universal “human-looking” style or use motif counts as a quality score.

### Related projects

[Impeccable](https://github.com/pbakaus/impeccable) offers a broader design vocabulary and critique/audit tooling. [Interface Craft](https://github.com/Barncore/interface-craft) explores alternative design directions. They are useful comparisons, not dependencies. This playbook uses an evidence loop: compare structure, find a task failure, change the smallest thing that addresses it, and rerun the same state. Keep a failed comparison if it explains the revision.
