# Greenhouse: decorative numbering, isolated

In both frozen [greenhouse demos](https://hoonex.github.io/gestalt-design-skill/compare/greenhouse/), extra editorial labels made optional sections or an untitled, single-page diagram look like numbered process steps or pages. The original A/B remains unchanged.

![390 CSS px: A map/editor top, B zone list bottom; original left, label removals right](comparison-390.jpg)

[Desktop, 1280 CSS px](comparison-1280.jpg) · [Recorded assertions](result.json) · [Reproduction script](check_eyebrows.py)

- A: removed “House 01 / Irrigation,” the single-page field-sheet counter, and the diagram figure number. Kept bed identifiers, bed names, sensor state and the simulator notice.
- B: removed the decorative masthead label and the prefixed Monitor / Plan / Queue numbers. These panels were not enforced steps. Kept bed identifiers and the section headings.
- At 390 CSS px, measured from the document's top before the user scrolls, A's Save schedule moved from y=755 to 731 and B's Add to schedule from 922 to 850 (still below the 844 px viewport). The underlying map/editor vs. list/form composition stayed the same.
- Existing Chromium schedule/hold/reconnect and persistence checks passed in A and B, before and after, at 390 and 1280. A had a touch regression in the narrower view: a direct tap on the painted Basil bed still selected it, but the SVG group's automated center tap missed after reflow. This scratch variant is not a production fix.
- This is a controlled subtraction, not a blinded preference study. It illustrates why each mark needs a purpose and why a visual edit needs an interaction retest. Removing the visible tells alone did not create a new visual direction.

Run from a repository checkout: `python benchmark/greenhouse/check_eyebrows.py` with Playwright and Pillow installed and bundled Chromium installed (or set `CHROMIUM` to a compatible binary). The variants and screenshots go to a temporary directory. The browser clock is seeded and running; freezing every wall-clock millisecond would introduce artificial duplicate IDs in the unmodified B fixture.

Related examples: [unslop-ui's decorative numbers and false status labels](https://github.com/felipebasurto/unslop-ui#what-it-removes), [a four-arm coffee site with repeated feature cards](https://tabishapps.com/blog/ai-slop-design-skills-test/), and [UI Craft's live uniform card demo](https://ui-craft.smoothui.dev/anti-slop).
