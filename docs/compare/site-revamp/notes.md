# Landing page rebuild — references, directions, checks

This page records the first rebuild, in which the second band compared two structures of an import-failure screen. The live site has since replaced that band with a live grouping board, so the captures in [`/screenshots`](../../../screenshots/) show the later page while this comparison keeps the first pass.

The repository's own landing page, rebuilt with the revised skill. Same copy, same import state, same viewports for every direction. Screenshots: [`/screenshots`](../../../screenshots/).

## 1. References actually opened

All four were opened in a browser on 2026-12-05 (19:46 KST) and looked at directly; nothing here comes from a search snippet.

| Source | What was visible | Adopted | Left behind |
| --- | --- | --- | --- |
| [family.co](https://family.co/) | Cream ground, black pill buttons with a soft outer shadow, sticker-like objects with slight rotations, one friendly grotesque at three sizes, no bordered cards anywhere | The control language: a pill is a physical object that lifts and depresses, and warmth comes from hue-on-hue shadow rather than from a paper texture | The decorative orbit of stickers — costume for a tool, not information |
| [teenage.engineering](https://teenage.engineering/) | Strict equal-cell grid on a gray field, relief objects in the same material as the ground, tiny uppercase mono labels pinned to the top rail | Depth from one material lit from above (`inset` highlight plus a low warm shadow), and mono labels as annotation rather than decoration | The complete absence of warmth; the page is entirely achromatic |
| [rauno.me](https://rauno.me/) | Display type at enormous size with one saturated yellow circle cutting across it, panels with hairline edges, mono corner labels | One large typographic jump as the page's only loud event, and a single high-chroma element | The horizontal slide track: it would imply navigation this page does not have |
| [are.na](https://www.are.na/) | A narrow centred column, small type, very large whitespace, asterisk rules, almost no chrome | Restraint in the supporting copy, and the margin-note idea that became the annotation line under each plate | The borderless flat gray field: correct grouping, no tactile body |

Discovery question: *how does a page show two structures of the same screen as the page's main object, instead of describing that idea next to a picture of it?*

## 2. Two directions

| Axis | Baseline (previous page) | A · One instrument | B · Field notes |
| --- | --- | --- | --- |
| Columns in the first viewport | 2: copy left, dark demo panel right | One full-width plate, masthead split 2 up, then a 2-pane bench | One measured column with a 132 px margin gutter |
| Where the primary action lives | Right of the headline, beside a boxed demo | In the right masthead column, baseline-aligned to the headline | Inline under the lede, as a text action |
| Density above the fold | 1 demo card, ~5 elements | 2 complete structures, 24 cells, 6 named files, 3 counts | 1 structure; the second plate waits below the fold |
| Primary interaction metaphor | Segmented Before/After toggle that recolors one card | Compare in place: two panes on one bench, each operable | Read in sequence: plates as illustrations in a note |
| Container model | Card inside a dark panel | One shared plate, recessed bench, two sample surfaces | Open text with rules, two inset-framed plates |

The press-to-retry control appears in both directions because it is the *content* being compared, not the page's interaction model. At the page level the pair differs on four of the five axes; the grayscale block test at 1440 and 390 confirmed different reading order, group boundaries and action location.

**Chosen: A.** It puts the claim where a reader can operate it. B was calmer and better typeset, but its skeleton and quiet paper look are exactly what the benchmark notes record as the model's default, and the black retry block sat badly against the paper. One idea from B survived: the annotation line under each plate, which states what that structure hides.

## 3. Checks run on the chosen direction

Playwright, Chromium, `reduced_motion=reduce` for the state pass.

- **States:** retry shows `Retrying…` with `aria-busy`, the button disabled, then returns with `Demo only: no files were uploaded or retried.` `<details>` opens 6 file names in A and 24 cells in B. See `screenshots/state-retry.png`, `state-details.png`.
- **Keyboard:** tab order is brand → nav → primary → secondary → A retry → A details → B retry → B details → footer. Focus rings are the ink colour on light ground and were changed to bone on the dark footer after the first pass showed an invisible ring there.
- **Widths:** 320 / 360 / 390 / 768 / 1024 / 1280 px, horizontal overflow 0 at every width. Plate insets: 8 px at mobile, 12 px above 768, capped at 1320 px.
- **Typography and colour:** measured contrast — lead 6.98, note 5.42, caption 4.49 → darkened to 4.8, pane label 5.82, bench label 5.47, mono 4.76, step body 5.42, rail nav 7.08. Disabled retry darkened from 3.4 to 4.9.
- **Motion:** under `prefers-reduced-motion` every transition computes to `0s`.
- **Console:** no errors, no failed requests (single file, no external assets or fonts).
- **Not verified:** no screen-reader pass, no real-device test, no independent reviewer for the first-read question. The comparison above is a self-review.
