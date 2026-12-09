# Patterns from Diego Haz and Ariakit

Diego Haz builds [Ariakit](https://ariakit.com), an unstyled React component library, and publishes one UI detail at a time with the CSS and the arithmetic behind it: on [X](https://x.com/diegohaz), [Threads](https://www.threads.com/@diegohaz), [Instagram](https://www.instagram.com/ariakitjs), [CodePen](https://codepen.io/diegohaz) and through [newsletter.ariakit.com](https://newsletter.ariakit.com). He has said a collection of instructions and code recipes for these patterns is coming, with agent reuse and MCP access, so a prompt-only skill is the weaker half of this idea on its own. This file collects what is public, with the numbers, and points at a runnable recipe or a check for each one.

Read it as material, not as a component library. Nothing here is a dependency, and no pattern arrives with a palette: his demos are dark `oklch()` surfaces of his own, which belong to his demos.

## The catalogue

| # | Pattern | The fault it removes | The number to keep | Recipe or check |
| --- | --- | --- | --- | --- |
| 1 | Optical padding | equal `padding` leaves more room above the letters than beside them, because a line box is taller than its capitals | add `(1lh - 1cap) / 2` to the inline padding | `recipes/optical-padding.css` |
| 2 | Pill button ends | a round end takes `r(1 − π/4) ≈ 0.21r` of the room back from the label and pushes a lone icon off-centre | extra inline padding `+ curve`, icon margin `− curve` | `recipes/optical-padding.css` |
| 3 | Icon beside text | `align-items: center` centres boxes, not ink | icon is `1lh` square, margin-inline `py − px` | `recipes/optical-padding.css` |
| 4 | Nested corners, three steps | equal radii on a card and its button make the gap 4px at the edge and almost 6px at the corner | `inner = outer − border − padding`, floor at `outer/2`, ease back by `2×outer` | `recipes/nested-corners.css` |
| 5 | Safe polygon | a submenu closes while the pointer travels to it | four corners, redrawn each move, 50 ms settle | `recipes/safe-polygon.js` |
| 6 | Nav gap | the gap between two links belongs to the list: hover dies there and a click does nothing | `::before` on every item but the first, reached back by exactly the gap; half the gap above and below, so a wrapped row meets | `recipes/nav-hit-area.css` |
| 7 | Round-end hit area | outside a pill's curve the pointer hits the parent, not the link | ring with a corner cut of at most half each side, 0.5px overlap | `recipes/nav-hit-area.css` |
| 8 | Folder tabs | a selected tab and its panel read as two boxes instead of one folder | a radius-sized radial gradient per bottom corner, softened by 0.2px | `recipes/folder-tabs.css` |
| 9 | Destructive close | a close button revealed by hover sits under the pointer that was already there | always visible, `min-width` keeps the label from jumping | `recipes/destructive-close.css` |
| 10 | Frame balance | one correction per effect: a round-ended frame raises side padding *and* moves text in | end room = `(1 − π/4)·r²/R`; slot room `0.8 × end room − 0.15em` | this file, below |
| 11 | Hover intent | crossing the trigger toward its menu fires `mouseleave` and closes it | disable pointer events on approach, restore on intent | `recipes/safe-polygon.js` |
| 12 | Boundary points | nested menus fail on Safari when the pointer lands on the polygon's edge | a point on the edge counts as inside | `recipes/safe-polygon.js` |
| 13 | Keyboard key | a `<kbd>` drawn with images or heavy CSS does not follow text size | one `--face` variable, everything else derived from it | this file, below |
| 14 | Navigation inventory | a nav is chosen before its job is stated | nine shapes to compare before one is picked | this file, below |

## The arithmetic worth memorising

**Optical padding.** A line box is `1lh`; its capitals are `1cap`; the empty band is shared above and below, so `0.5em` of vertical padding is `0.5em + (1lh − 1cap)/2` of ink gap. `--px: calc(var(--py) + (1lh - 1cap) / 2); padding: var(--py) var(--px);` makes one `--py` control all four edges. An icon takes `margin-inline: calc(var(--py) - var(--px))`, because it is ink to its own edge. Engines: `lh` and `cap` from Chrome/Edge 118, Firefox 120, Safari 17.2. The fallback has to be a real declaration before the `calc()`, not a second value for `--px`, because substitution happens before parsing and an unsupported unit in a custom property drops the whole declaration. `cap` is taken from the first available font, so a web-font swap can move spacing by a pixel; `text-box-trim` is the alternative when the capitals must be exact, at the cost of inline-flex support.

**Pill ends.** For an end of radius `r`, a square end is `2r × r = 2r²` and a round one is `πr²/2`, so the curve removes `2r² − πr²/2` spread over the end's height `2r`: `r(1 − π/4) ≈ 0.21r`. CSS has `pi` in `calc()`, so the correction is `calc((1lh + 2*var(--py)) / 2 * (1 - pi/4))`. Give it to the text as padding and take it back from an icon as a negative margin, and an icon-only pill becomes a circle.

**Nested corners.** Step one: `inner = outer − padding` (12 − 4 = 8) — concentric, same centre, gap equal all the way round. Step two: include the border, because the outer radius starts at the outside edge (12 − 1 − 4 = 7). Step three: the subtraction fails at roomy paddings (4, 2, 0 as padding grows); never go below `outer/2` (6 here) and ease back to the child's own radius, fully back when padding + border reaches `2 × outer`. `recipes/nested-corners.css` writes that as one `max()` with a smoothstep; the three anchors are his, the interpolation between them is ours.

**Frame and slot room.** In [PR #8658](https://github.com/ariakit/ariakit/pull/8658) the frame keeps one correction per effect: a round end moves text in by the area the corners cut, `(1 − π/4) · r² / R`, and side padding stays at `md` at any radius. A slot pulled against text keeps at least `0.8 ×` the room the text has at the frame's end, less `0.15em`. Measured from ink, a pill badge's text end held a median 1.51× the room above the capitals (1.84× before), a default button 1.08×. The lesson generalises: measure from ink, not from boxes, and fix each effect once.

**The 50 ms.** Deber et al. (CHI 2015) measured when people start to notice input latency: about 55 ms for a drag and 96 ms for a tap. A 50 ms settle inside the safe area stays under both, so the item under a resting pointer can answer without the menu feeling slow. The point of the number is not magic: it is the largest wait that stays below notice, and it is spent once, on a stop, not on every move.

**Hit areas.** A gap band is one pseudo-element per item after the first. Outside a round end the band is not enough: the pointer hits the parent. The ring in [PR #8720](https://github.com/ariakit/ariakit/pull/8720) covers the box and an outset on each side, cuts the box out with `clip-path` (a pill's cut reaches the middle of each side), overlaps the box by half a pixel so no seam appears while pressed, keeps the polygon's outer edge a pixel outside the pseudo-element's box because engines hit-test a box more loosely than a clip path, swaps the inline outsets in right-to-left, and compensates the press scale so a press that drifts still lands on the control.

**Navigation inventory.** His "9 types of navigation UI" post is a reminder that the shape comes before the styling: tabs, segmented control, sidebar, command palette, breadcrumb, hub-and-spoke, disclosure, carousel and list are different answers to different questions. List the candidates, name what each one costs, then choose. This is the same divergence rule the skill applies to whole pages, at the scale of one control.

## What not to copy

- The demos' dark `oklch()` palette is his surface, not a house style.
- `1lh`/`1cap` and `pi` in `calc()` are recent; keep a real fallback and say which engines got the measured version.
- A safe polygon is pointer-only. Keyboard focus and touch need their own handling, and a hover menu is still the wrong control on a touch-first screen.
- A radius floor is not a formula to two decimals. If the corners still read as a pair at `outer/2 + 1`, that is fine.
