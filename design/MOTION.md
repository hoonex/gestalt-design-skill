# Motion — landing v3

**Personality: calibrating instrument.** Values settle fast and do not overshoot; a panel moves like a drawer in a bench, on a short spring, in the direction it lives; nothing loops, nothing breathes, nothing drifts. The page is not performing for the visitor — it is answering. "Smooth" is not the personality: the curve is `cubic-bezier(.2,.8,.25,1)` for panels and numbers, and the data lands without bounce because a reading that bounces reads as unreliable.

Owned here: every transition, scroll-linked effect and hover intent in `docs/index.html`. No transition on `height`, `width`, `top`, `left`, `margin`, `padding` or `gap`.

| Event | What moves | From / to | Duration | Easing | Must not move | Reduced motion |
| --- | --- | --- | --- | --- | --- | --- |
| page load, ledger first run | the seven ledger rows, in order; each value | `opacity .001 → 1`, `translateY(4px) → 0`; numbers count `0 → value` | rows staggered 40 ms, each 220 ms; score counts 420 ms | `--ease` | anything below the first viewport; the headline | every row and value present at its end state on first paint |
| *Re-measure* pressed | the score figure | old → new value, count | 360 ms | `--ease` | the rows' heights; scroll position | value replaced instantly, plus a 120 ms `--signal` under-rule flash |
| a pipeline node selected | the artifact panel; the node's rule | panel in from the side it lives in (+1 node → from right, −1 → from left), 16 px travel; old panel out 140 ms | in 220 ms / out 140 ms | `--ease` | the strip's scroll position, focus, the panel's height below 360 px | panel swapped with no travel; the node's rule and `aria-selected` still change |
| grouping cue toggled | the screen's rows | positions jump in one frame (grouping is the evidence, not a tween); changed rows flash a `--signal-deep` ground at 20 % for 120 ms | 120 ms | linear | the counters (they count up in 220 ms) | the flash is dropped; the counters show final numbers |
| slop signal toggled | the meter and the score | meter `transform:scaleX(n)`; score counts 220 ms | 220 ms | `--ease` | the specimen's layout | meter and score at final value immediately |
| a press, anywhere | the control | `scale(.985)` | 130 ms | `--ease` | anything else | no scale; `:active` keeps a background step |
| copy pressed | the copy button's rule | rule width `0 → 100 %`, label swaps | 180 ms | `--ease` | the command block's layout | label swaps, rule at 100 % at once |
| language switch | every `.l-en` / `.l-ko` | display swap, no fade | 0 ms | — | focus, scroll | same |
| scroll | the rail's band marker only | a 2 px progress rule `scaleX` and the current band's name in mono | rAF-linked, no easing | — | the bands' opacity or position | the marker still updates (it is state, not decoration) |

## Hover intent

- Nav: the 2 px between two items is covered by the next link's `::before` band, so the pointer never falls into dead space (`recipes/nav-hit-area.css`). The stage strip has no gap at all — a hairline divider and `gap:0` — so there is nothing to fall into.
- No hover panel exists on this page, so no 50 ms settle is needed. The one place hover reveals something (a switch or a signal row filling) is a 130 ms colour change with no content behind it, and no destructive or closing control appears on hover.

## Scroll

One thing is linked to scroll: the rail's band marker. An `IntersectionObserver` with `rootMargin:"-45% 0px -50% 0px"` reports which band holds the viewport's middle; the marker writes the band's name in mono, and a rAF-linked rule at the rail's edge writes how far the page has been read. Nothing is invisible until it is scrolled to: every band paints at full opacity on first paint. There is no entrance per band, because that gesture repeated seven times is one of the counted slop signals; the single entrance in the page is the ledger filling once on load, on the object the page is about. The specimen counts when a signal is pressed, not when it scrolls into view.

## `prefers-reduced-motion: reduce`

- All counts, meters and progress rules are rendered at their end value on first paint; the script checks the media query before animating and writes final values directly.
- Panel swaps are instant; the selected node still changes fill and rule.
- No flash, no stagger, no scale on press.
- The scroll marker still moves (it reports position; removing it would remove state, which the branch never does).

## Transitions not in this table

There are none. Every `transition` declaration in the stylesheet maps to a row above, and the two `@keyframes` (ledger row entry, meter settle) are referenced by rows 1 and 5.
