# Review playbook

Use this when comparing concepts, drawing from visual references, or testing a UI change. It is not a list of styles the model must imitate.

## Compare on equal ground

Freeze the task, required behavior, representative content, viewport and screen state before comparing. A reasonable brief for a substantial redesign names the next decision and the recovery step. Compare thumbnails together, then inspect the full UI; convert to grayscale only to test whether hue is carrying meaning by itself. Keep enough of the original language and content to expose wrapping and density problems.

For each reference, record the query or discovery path, opened URL, what you actually saw, and the decision it changed or failed to change. A search snippet or a list of links is not evidence of inspection. Bring across a relationship, not a surface: for example, borrow how a control signals containment, not the source's card layout, colors and type together. Write two competing structural concepts and one original idea tied to the product; choose and document the tradeoff before asking a coding agent to implement. Recheck the implementation against that brief rather than against the reference's resemblance.

## Establish a design contract

Before coding, write down the product identity, task and key states, approved components, a small set of type/spacing/color roles, and evidence to check. Enforce behavior and accessibility as constraints; treat taste choices as hypotheses. If the project has a design system, inspect its installed version and documented component anatomy, tokens and states. Reuse what fits; record any deliberate deviation. Otherwise define modest local rules rather than importing an unrelated system. Keep structure free to vary under the same rules.

Use project assets, self-made assets or assets with verified permission; record the source and permitted use for each external image, icon or font. Don't fabricate URL paths, logos, testimonials, user counts, or pricing. Omit unsupported claims. Use clearly labeled fixture data in demos, and render missing or invalid values as a meaningful unavailable state, not `NaN`, a broken image, or a made-up value.

## Decide whether an element earns its place

Ask what this element communicates or contributes to this product's voice. Would removing or replacing it obscure a distinction, flatten the hierarchy, or erase a deliberate brand choice? If it stays, does it set a false expectation? Inspect the comparison in context rather than banning motifs by name.

- An up-right arrow may distinguish links that actually open a new tab if used consistently and paired with an accessible indication. The same arrow on every in-page link creates noise and may imply behavior the link does not have.
- A pill can identify the active filter in a dense toolbar. Repeated pills on unrelated headings suggest controls or categories that do not exist. A decorative pill or serif can still earn its place through a product-specific visual thesis; functionality is not the only valid reason to keep an element.

## Close the loop in the browser

Render before and after at a matched viewport, content and state. Click through the next action and error/recovery, rather than relying on the screenshot. Record **screen + state → visible problem → bounded edit → rerun**. For example: “At 390 px in checkout's error state, the fixed footer overlaps Retry; change only that state's footer spacing, then rerun error, retry and the adjacent loading state.” Check for body text hidden under overlays, broken assets, invalid numbers, duplicate controls and incorrect design-system states. If rendering isn't available, mark the visual check pending.

Workflow inspiration (one demonstration, not controlled evidence) and examples of project-specific licensing: [Maker Evan, 5:56](https://www.youtube.com/watch?v=tah83BblNJU&t=356s) · [6:34](https://www.youtube.com/watch?v=tah83BblNJU&t=394s) · [SEED](https://github.com/daangn/seed-design) · [Montage](https://github.com/wanteddev/montage-web) · [Apps-in-Toss Figma UI Kit license](https://developers-apps-in-toss.toss.im/design/prepare/figma-ui-license)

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
3. **Craft:** Inspect type rhythm, alignment, spacing and contrast across states. Gradients, glows, pills and decorative motion are not automatically wrong; keep one only if its role survives a comparison against a simpler alternative. Run the four default tells in SKILL.md §4 over the same screen — an eyebrow above a heading, an italic word in the headline, `01, 02, 03` prefixes, a trailing `→` or `↗` — and drop each one you cannot justify for this screen in a sentence.
4. **Finish:** Audit empty, busy, failure and recovery states. An attractive default screenshot does not make a missing error or a dead control acceptable.

Record one concrete edit and one deliberate keep. Do not optimize for a supposedly universal “human-looking” style or use motif counts as a quality score.

### Related projects

[Impeccable](https://github.com/pbakaus/impeccable) offers a broader design vocabulary and critique/audit tooling. [Interface Craft](https://github.com/Barncore/interface-craft) explores alternative design directions. They are useful comparisons, not dependencies. This playbook uses an evidence loop: compare structure, find a task failure, change the smallest thing that addresses it, and rerun the same state. Keep a failed comparison if it explains the revision.
