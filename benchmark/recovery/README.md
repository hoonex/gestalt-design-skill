# Import recovery: visual craft and task completion

[Try the two original runs and the edited example](https://hoonex.github.io/gestalt-design-skill/compare/recovery/) · [English brief](prompt.md) · [Browser measurements](measurements.json)

![390×844 screenshots labeled A and B](../../docs/compare/recovery/comparison.jpg)

## A/B, before manual edits

| | A: no supplied skill | B: supplied skill |
|---|---:|---:|
| Wall time to final HTML | 24 s | 3 min 12 s |
| Model tokens | Unavailable | Unavailable |
| Retry bottom at 390×844 | 669 px | 657 px |
| Full result, failure heading and Retry visible at 390×844 | Pass | Pass |
| Native keyboard retry/reset and expected count at 320/390/1280 | Pass | Pass |
| Independently viewed source screens | None | 2 original GOV.UK example renders |

One independent Dot worker per condition, both GPT-6.2 Astra low, no shared chat history. These were not Codex Cloud tasks. The worker-recorded wall times include their different workflows; they cannot estimate typical token cost or prove a stable effect. Headless Chromium, no overflow/errors or initial runtime HTTP requests in either arm. No human preference study or physical device checks.

An independent reviewer received the 390×844 color and neutral images without knowing the mapping. They preferred B's left-edge alignment and grayscale failure hatch for craft, but tied A and B on retry scope: both already put six filenames and Retry within the same surface. A's single column was easier to scan continuously. The treatment's public [reference and revision evidence](treatment-evidence.md) records two variants, references actually rendered from official source, and which revision followed the browser check. Browser screenshots of external sources were viewed but are not republished.

**The workflow passed, but the product-identity check failed.** Both agents chose a warm paper background, a two-line serif/italic hero, numbered labels and a segmented import graphic. A's license badge looks actionable even though it isn't. B's hatch communicates the failure set without relying on color, but the overall opening still resembles A. A successful state test and one reviewer preference do not establish that the skill removed template-like design.

## Edited example, not an experimental arm

![Previous gray-green example next to a new file-led example](../../docs/compare/recovery/old-and-redesign.jpg)

The [edited example](https://hoonex.github.io/gestalt-design-skill/compare/recovery/editor.html) is a separate design response, not a rerun or evidence of skill lift. The opener is the actual file import result. One bracket contains the six named files and their single action; the untouched 18 sit outside it. Retry becomes Reset without losing focus, and the rows switch to Imported when the total reaches 24. At 390×844 the button bottom is 443 px. The earlier example's button was higher (324 px) because it used abstract marks instead of six names. The tradeoff buys explicit identities at the cost of some vertical space.

The product-identity review added after this run is a proposed workflow improvement, not yet a measured improvement. Recheck it on unrelated briefs rather than judging only another upload page.
