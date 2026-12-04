# Pickup holdout: does the finish gate transfer?

[Try both fictional demos](https://hoonex.github.io/gestalt-design-skill/compare/pickup/) · [Function tests](browser-results.txt) · [CSS zoom stress](css-zoom-stress.txt) · [Treatment reference and revision log](treatment-evidence.md)

![Mobile renders A and B](../../docs/compare/pickup/mobile.jpg)

## Common U.S. English brief

Design an interactive self-service pickup page for a fictional public library so a visitor immediately knows their reserved book is still held when moving a missed pickup to one of three available times. Keep the book, missed-pickup status, and full next action visible together at 390 × 844 px; support keyboard use and clearly show the selected new time after confirmation.

Both independent Dot workers used GPT-6.2 Astra low, the same fictional facts and no live APIs. Only B read the published skill (commit `f9337f60a99e286850c0f0ca18f493c236934576`). These are unedited arm snapshots, not hand-picked reworks or Codex Cloud runs. One run per arm; token counts were unavailable.

| | A, no supplied skill | B, with skill |
| --- | ---: | ---: |
| Wall clock to frozen HTML | 20 s | 2 min 19 s |
| Full confirm action ends at 390×844 | y=586 px | y=639 px |
| Keyboard shows exact selected Wednesday or Thursday time at 320, 390 and 1280 | Pass | Pass |
| No initial horizontal overflow, script error or external runtime request at those sizes | Pass | Pass |
| Extra 780px viewport, CSS zoom 200% and forced Verdana simultaneously | Pass | Overflow, 1034px scroll width |
| Independent first read | Understood that the hold stays and the appointment changes | Understood replacement timing and noticed the simulation notice |

The independent screenshot-only reviewer narrowly preferred B for clarity and preferred its craft: it attaches the missed appointment to the book record and groups new options and confirmation in a distinct slip. A has clearer plain-language instructions and a shorter path to the action. On 1280px B puts the book record and appointment slip side by side; A remains a single column. On mobile, both still use warm paper colors, a serif title and tracked labels. The skill improved some grouping in this pair; it did not eliminate default styling, and a reviewer is not a user study.

The extra CSS-zoom failure is not a claim about native browser zoom: in this synthetic override the desktop media query stays enabled at 780 even though the contents double in size. Repeating with a 390px layout viewport and the same font override produces no overflow and correctly selects the one-column layout. Native zoom and screen readers were not independently tested. Keep the failed stress case in the record; this is not an unconditional design win.

Reproduce with Node and Playwright installed: `node benchmark/pickup-holdout/verify.cjs baseline treatment` renders both demo files and checks native keyboard transitions. `node benchmark/pickup-holdout/stress.cjs baseline treatment` intentionally fails the additional treatment reflow case described above. Set `CHROMIUM_PATH` only if using a specific local browser executable and `BENCH_OUTPUT` to an existing directory for screenshots.
