# Mineral specimen explorer: sixteen-word holdout

[Open both demos](https://hoonex.github.io/gestalt-design-skill/compare/minerals/) · [Original-reference evidence](treatment-evidence.md) · [Browser paths](actions.json)

> Create a specimen explorer. Let visitors compare two minerals and recover when filters hide every result.

Same 16-word US English brief, two isolated GPT-6.2 Astra Low Dot runs, original rendered artwork, fictional accession records, no runtime dependencies. We did not provide product name, labels, imagery, colors or layout. A used no skill; B used the published skill at `f9337f60a99e286850c0f0ca18f493c236934576` plus the experimental matched-content, task-shaped-structure comparison used in the greenhouse holdout. This tests a combined process in one pair, not the effect of the stock skill alone. Frozen samples are not a geological reference. Worker-reported wall clock from their workspace or research start to freeze; initial skill discovery not counted in B's elapsed time. Model tokens unavailable.

| | A: no skill | B: skill plus experimental structure check |
| --- | --- | --- |
| Through freeze | 1m 20s | 3m 08s |
| First action | Filter or choose from six illustrated cards, then open Compare | Inspect an already populated A/B bench, replace a slot or search five specimen records |
| Same two selected records | Pyrite and Fluorite as named columns, with five detail fields including luster and hardness range | Pyrite and Fluorite remain illustrated side by side and share one A/B hardness axis; the demo simplifies Pyrite to one tick |
| Filter yields nothing | Separate clear-filters action; the open comparison stays intact | Pair stays on the bench; the named recovery panel clears filters without changing either slot |
| Prevent duplicate/third | Unselected options disable once two are chosen; clear or remove to choose again | Exactly two slots; choosing the other slot's specimen swaps the pair rather than duplicating it |

Independent Chromium checks passed at 320 and 390 px (emulated touch), and 1280 px (keyboard); no horizontal overflow on the initial pages, no page errors or outgoing requests. They selected the same two named minerals (not identical sample data), verified the comparison and filtered to zero with the pair kept, then restored the index and focus to search. B's builder found a missed touch in the narrow recovery design and made the whole visually indicated region a native button; the frozen version also passed taps near the edge of its visible recovery and slot-pick controls. No physical-device or screen-reader test.

## What differed, and what did not

Even with color and type muted in the matched Pyrite–Fluorite view, A puts comparisons in a field-note table associated with a browse-first gallery. B puts two live objects and a shared scratch-hardness scale before the registry. The invited screenshot reviewer found A's data breadth useful; B made relative scale positions and the specimen illustrations immediately visible, but its A/B letters need to be mapped back to the specimen names. Neither is preferable for every task. Initial screenshots are intentionally not equal states: A starts with no selection, B has two preloaded slots.

Both independently chose the **same “Lithic Register” name**, a diamond mark, cream paper, editorial serif and accession-style text; their headings are different. B's task-shaped structure is an informative result, not proof of original branding or aesthetic quality. B actually viewed the [museum spotlight](https://calvin.edu/sites/default/files/2024-09/Rhodochrosite.pdf) and [National Park Service scale illustration](https://www.nps.gov/articles/mohs-hardness-scale.htm); the builder recorded changes to specimen separation and to where the measuring scale lives. Only original assets and [own roughs](rough.png) are shipped.

The new [conditional hit-target review](../interactive-target-review.md) came from observed narrow-width issues, not from liking one style. It was added to all seven maintained languages separately from the benchmark; it is not claimed as the cause of these designs.

## Reproduce

Copy the two comparison HTML files and [check_paths.py](check_paths.py) together in a writable directory with Python Playwright and Chromium. Run `python check_paths.py` (set `CHROMIUM` if needed). It writes state screenshots and JSON. `run-m` denotes A and `run-n` B. No live accounts, third-party photos, specimen upload or device actions.
