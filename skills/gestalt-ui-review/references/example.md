# Worked example: Luma Link

**Scope:** Compare design directions for an optical-transmission screen. This example is an audit and does not propose deploying code or changing the optical waveform. The visible sender and the receiver camera are different audiences.

| State | What a person should perceive | What stays unchanged |
| --- | --- | --- |
| Before send | Message and send action belong together; receive is a separate mode | Editing, settings, and receive controls |
| Sending | The light panel is the main region; Stop remains visible and operable | Emitter position/area, color, cadence, and ability to stop |
| First pass ends | “First pass sent” is different from “received” | Verification rules and access to receipt controls |
| Receive/verified | Verified output differs from a partial or stalled candidate | Meaning of each status; error/retry available |

Compare (A) an always-branded layout with less animated decoration versus (B) a quiet sender state with muted surroundings and one static first-pass label. Keep the same content and carrier across arms. For B, an optical signal is figure over quiet background, while the user still needs a visually distinct Stop action. Explore a third direction only if it differs structurally and does not need changes to lamp geometry. Do not claim that what is easier for a person to see will necessarily help a camera.

**Quick tradeoff check:** If enlarged English text wraps and a fixed Stop dock covers the status at maximum scroll, the design fails despite the quiet visual hierarchy. Compare shorter copy against preserving the long label with enough scroll room. Keep the pad/scrollbar from narrowing the lit area in ordinary sizes. If evidence is a browser mock, do not report this as a handset test. “First pass sent” never means delivered. Color, direction of movement, and check marks that could imply verified delivery are not substitutes for wording.

**Optional comparison protocol:** Render baseline and change on the same viewport and in identical states. Hide the variant name from a reviewer if practical; ask them to identify next action and status meaning before revealing the label. Record concrete mistakes and failures. This is a review, not a randomized user study; a clear task failure is enough to revisit a candidate without claiming a statistical improvement.

## Sources

- [Wagemans et al., Perceptual Grouping and Figure–Ground Organization](https://pmc.ncbi.nlm.nih.gov/articles/PMC3482144/): review of classical and later grouping factors and why perception is contextual.
- [Palmer, Common Region](https://doi.org/10.1016/0010-0285(92)90014-S): experiments showing that an enclosing region can compete with proximity and similarity.
- [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/): accessibility criteria are separate from design psychology; use the relevant guidance when claiming conformance.
- [Ben South’s Gestalt announcement](https://x.com/bnj/status/2128237377483350340): the maker describes exploration and direction of coding models. This is an inspiration for separating roles, not proof of a particular training procedure, rubric, verifier architecture, or use of Gestalt principles in the model.
- [Contra Labs × BenchFlow Frontier Design Benchmark](https://contralabs.com/frontierdesign): design preference on that benchmark is not a comprehensive accessibility, usability, or engineering test.
