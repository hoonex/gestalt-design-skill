# Launch page: with and without the skill

![Mobile screenshots of the two unmodified landing pages](comparison.jpg)

[Baseline HTML](baseline.html) · [With-skill HTML](with-skill.html) · [Shared U.S. English brief](brief.md) · [Shipped landing page source](../../site/index.html)

## Results

| | Baseline | With skill |
|---|---:|---:|
| Cloud turn elapsed | 61.374 s | 65.189 s |
| Input/output tokens | Not reported | Not reported |
| Both 320px and 390px: no horizontal overflow | Pass | Pass |
| Keyboard layout switching and simulated retry | Pass | Pass |

Two isolated Codex Cloud tasks used GPT-6.2 Astra at low reasoning effort. The common brief and product ingredients were identical. Only the treatment received the reviewed skill and playbook. The screenshot shows both outputs at a 390px viewport with their default “After” state. Cloud elapsed includes orchestration, not pure generation time. One run per arm is not a stable cost or quality estimate.

The baseline uses a large serif headline and a green-accented import proof. The treatment places the proof higher on the initial mobile screen and uses segmented progress, a warm accent on the recovery group, and illustrated workflow steps. Both put the main retry action inside the affected group in the “After” view. At 390px, the lead failure heading-to-retry vertical distance dropped from 163 to 103 CSS px in the baseline demo and from 161 to 149 CSS px in the treatment demo. This is a position measurement, not evidence of task speed or preference. The baseline remains a solid design; neither design establishes a universal winner.

The bundled landing page starts from the with-skill output, with ornamental link arrows removed for consistent rendering. These examples are static, have no accounts, analytics, server calls or real retries, and contain only fictional sample data.
