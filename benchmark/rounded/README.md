# Rounded launch pages: independent reference discovery

[Try both full designs](https://hoonex.github.io/gestalt-design-skill/compare/rounded/) · [Shared English brief](brief.md) · [Discovery log](reference-log.md) · [Browser measurements](results.json) · [Visual re-review](visual-review.md)

![Both designs at 390 CSS pixels: the untreated pink panel and the treated aubergine specimen](comparison.jpg)

## Method

One isolated Dot worker per condition, both GPT‑6.2 Astra (low), same English brief and access to search. No visual references supplied in either prompt; only the treatment got the [updated skill](https://github.com/hoonex/gestalt-design-skill/commit/2a54c8bd86bf1cbf3781cffed09251c01d00fc45). The individual outputs are preserved as generated. This is a new separate run, not the earlier Codex Cloud run. Self-reported elapsed work through render checks: baseline about **3m 07s**, treatment **about 4 min** (minute-resolution log). Token usage was not exposed. No independent participant ratings; one run per arm is not a finding about design quality overall.

## Observed

| Check | Without skill | With skill |
| --- | --- | --- |
| Independently opened references | None reported | Two directly opened and traced to choices |
| Main demo frame / Retry corner at 390 px | 15 / 7 px | 23 / 8 px |
| Bottom of initial Retry at 390 × 900 | 758 px, above the fold | 959 px, below the fold |
| Keyboard layout/details/retry controls | Passed | Passed |
| Horizontal overflow at 320, 390, 1280 px | None | None |
| Simulated retry result | Confirms the action but leaves original counts | Updates the completion count; supports reset |

Chromium with reduced-motion preference, no runtime network requests or page errors during the tested flow. Both preserve the 18/24 and six-file states, but neither uses the literal “Import failed” label; neither is a screen-reader or device certification. Both picked off-white paper and italic editorial headers again. The untreated design puts Retry on-screen sooner. The treated design has a more coherent specimen, replaces repetitive workflow cards with unboxed text, and works through completion and reset; visual originality and phone action visibility did not improve across the board. Don't fix that by banning serif, arrow or off-white motifs. In the next comparison, make first action visibility a gate and test truly different structures before visual polish.
