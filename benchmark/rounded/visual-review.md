# Re-review of the rounded comparison

This is a retrospective check of the preserved [390 px browser image](comparison.jpg), not a new generation run, a blind review, or a design approval.

| Gate | Result | Why |
| --- | --- | --- |
| Reference inspection | Not verified visually | The treatment directly opened two source pages but used their text and figure descriptions. Its log does not show that it looked at the source screens. |
| Structural difference | Fail at first-viewport level | Both mobile screens read as brand row → label and large editorial heading → paragraph → installation link → rounded demo. The panel fill and internal grouping differ, but the major blocks, order, and action path do not. |
| Interaction | Pass for the tested keyboard flow | Both supported keyboard layout switching, details and simulated retry at the tested widths. |
| First-view recovery | Fail for treatment if immediate visibility is required | The entire Retry button ended at y=958.5 px in a 900 px viewport; the untreated version ended at y=757.8 px. The previous brief did not explicitly make first-view recovery a pass condition. Decide that requirement before the next run. |

The next correction is structural: try opening with the error specimen and its live recovery control, with the skill's definition and repository links in a secondary rail or below. Compare that against an editorial introduction that puts the compact recovery block next to its explanation and prioritizes the whole control on mobile. Keep the facts fixed. Render and view both at the same 390 px and a matching desktop width, then check the retry, cancellation, and reset paths again. This next iteration is a proposal, not a test result.
