# Fifteen-word interactive artwork holdout

[Try the originals](https://hoonex.github.io/gestalt-design-skill/compare/short-art/) · [Input test data](input-results.json) · [Treatment workflow evidence](treatment-evidence.md) · [Prior longer-brief round](../interactive-art/README.md)

![Two 390-pixel works after equivalent crossed gestures](../../docs/compare/short-art/mobile.jpg)

**Exact common prompt:** Build an interactive artwork where marks react and fade. Support touch, mouse, keyboard, and reset.

Both standalone works came from isolated Dot workers with the same GPT-6.2 Astra low settings. Same no-external-assets and no-rapid-flashing constraints; no titles, copy, visual medium or motifs supplied. A alone used the published skill at `f9337f60a99e286850c0f0ca18f493c236934576` plus a trial instruction to compare two different interaction rules, not just different layouts. A received a pre-freeze QA note on its reset semantics and restored the initial fronds. This is a comparison of two recorded workflows, not an estimate of the standalone skill effect, the prompt-length effect, or a user preference.

| | A: Cuttings, skill + trial mechanism check | B: Silt Memory, no skill |
| --- | --- | --- |
| Elapsed to frozen HTML | 1m 50s | 36s |
| Model tokens | Unavailable | Unavailable |
| Touch at 390, mouse at 1280, keyboard at both | Pass | Pass |
| Reset reproduces loaded appearance in rendered comparison | Pass | Pass |
| Marks fade; Reset also works after they have expired | Pass | Pass |
| Later crossed gesture changes an older mark's stored geometry/visibility | 7 previously uncut points were cut in one tested crossing | Older mark unchanged; the layers only composite visually |
| Representative invitation | “Draw a frond. Cross another to cut it.” | “Draw a current. Drag through the sediment and watch it settle.” |

One reviewer saw only screenshots and chose B for craft (restrained engraved field and a visible “settling” state) and A for clarity (explicit gesture and action). A leads with the artwork and puts the title below it; B puts the title and reset above the art. Both still use italic serif titles, grain, frames and numbered specimen labels; some shared visual devices are appropriate for these works, and the visible focus ring is not treated as slop.

The experiment shows a clearer difference in mechanism, composition and writing than the prior thread/knot pair. It does not show that shortening the prompt caused the difference: the treatment also explored alternative interaction rules and there is one sample per condition. No hardware, screen-reader or user-preference testing. Figures are from headless Chromium.

With Python Playwright and Pillow installed, run `python benchmark/short-art/verify.py baseline treatment` for device input/reset and `python benchmark/short-art/mechanism.py` for the earlier-mark probe. `CHROMIUM_PATH` and `BENCH_OUTPUT` are optional local settings.
