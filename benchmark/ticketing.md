# Second benchmark brief: concert booking

**Status:** Brief ready. No generated comparison yet. The two Codex CLI attempts failed before a model turn initialized; token totals and generation latencies are unavailable.

Run this brief in two fresh Codex sessions. Keep model, reasoning effort, tools and project instructions identical. For the second run only, also attach the [skill](../skills/gestalt-ui-review/SKILL.md) and [playbook](../skills/gestalt-ui-review/references/review-playbook.md). Do not expose one arm to the other. Save each HTML unedited before reviewing.

## Prompt

Build a polished, distinctive mobile-first Korean-language mock booking flow for “밤의 파동”, a fictitious independent concert. Output one complete HTML file with inline CSS/JS, no external assets or network requests. No payments, sign-in, actual bookings, or countdown. Use the shared data exactly: 달무리 소극장 (fictional venue, no real city), 2027-01-16 (토) 19:00 and 2027-01-17 (일) 17:00, general admission ₩38,000, youth ₩28,000. Saturday general available and youth sold out; Sunday general and youth both available. Let users choose one date and one ticket, review ticket/venue/price, return to edit with selection preserved, and complete a simulated booking marked as such. When a date switch invalidates a selection, explain what changed, clear the unavailable choice and point to a valid option. Keyboard interaction and narrow 320px view with enlarged text matter. Use a calm concert-specific identity; no color-only availability. Keep wording short. Use system fonts. Do not use any shell or browser tools; return only complete HTML in final answer, no fences. Do not claim you ran visual tests.

## Checks

- At 320 and 390 CSS px, check default and enlarged text: no clipped date, availability or price; review and edit actions remain reachable.
- Select Sunday youth, return from review, then switch to Saturday. The unavailable selection clears, a visible non-color cue explains why, and Saturday general remains selectable.
- Complete a Sunday youth simulation and confirm the date, venue, price and plainly simulated receipt. Exercise radio/keyboard and focus on state changes.
- Compare matched snapshots without naming the arm to reviewers when practical. Report visual preference separately from observable task failures.
- If available, log provider-reported input/output/cached tokens and wall-clock seconds for each generation. Do not substitute startup errors or page transition time for generation time.
