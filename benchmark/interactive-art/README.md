# Interactive art A/B: title and copy unconstrained

[Try both live](https://hoonex.github.io/gestalt-design-skill/compare/interactive-art/) · [Recorded measurements](measurements.json) · [Treatment reference log](treatment-evidence.md)

![Two different responses to matching crossed gestures on mobile](../../docs/compare/interactive-art/mobile.jpg)

## Exact common brief (U.S. English)

Create an interactive browser artwork in which moving a finger or pointer leaves temporary marks that interact with earlier marks, with a keyboard alternative and a clear way to restore the initial state. Make it feel like a finished artwork rather than a portfolio or dashboard; give it an original title and write any on-screen words yourself.

Both isolated Dot workers used GPT-6.2 Astra low, not Codex Cloud, with the same constraints: standalone HTML; mobile and desktop; no sign-in, external runtime assets or data transmission; respect reduced motion and avoid rapid flashing. Neither got a title, visual motif, literal copy, or the other output. B alone read the skill at `f9337f60a99e286850c0f0ca18f493c236934576`. One run per arm. Wall time includes the worker's different workflow (not just generation); tokens were unavailable.

| | A: Selvedge Weather, no skill | B: Borrowed Tension, with skill |
| --- | --- | --- |
| Time to frozen HTML | 34 seconds | 2 minutes 34 seconds |
| Interaction | A new thread crosses old ones and forms a small knot over a woven field. | Pressure marks push the underlying printed lines apart; crossings leave a larger knot. |
| Touch at 390 px, pointer at 1280 px, keyboard at both | Pass | Pass |
| Reset returns rendered screenshot to idle above a 20-level RGB pixel threshold | Pass | Pass |
| Crossed gestures form a knot and marks expire in reduced-motion Chromium | Pass | Pass |
| No external requests, page errors or horizontal overflow at both tested viewports | Pass | Pass |

The screenshot-only reviewer preferred A for craft (subtler knot, marks don't hide the work) and B for clarity (more explicit directions and clearly visible reaction beneath the stroke). More changed pixels are not evidence of better art. At expiry, B's canvas buffer retained a difference in the alpha of one bottom row at a fractional height, not stale marks; the displayed artwork returned visually. No hardware, screen reader, or user preference study.

**What changed and what did not:** The titles are genuinely different and the treatment deforms the original drawing rather than only overlaying strokes. Nonetheless, the freely chosen concepts both use textile/thread/knot language, and both open on warm paper with one word italicized in a serif title and a small specimen label. Different references and correctly functioning visuals did not prevent convergence. Next comparison should require exploration of two genuinely different interaction mechanisms/materials before polishing, not ban serif titles or a particular word.

Reproduce browser checks with Python Playwright and Pillow: `python benchmark/interactive-art/verify.py baseline treatment` from the checkout. Optional environment variables: `CHROMIUM_PATH`, `BENCH_OUTPUT`. The automated check uses emulated touch and a headless browser, never hardware.
