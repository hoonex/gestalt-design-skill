# Ferry cancellation: fourteen-word holdout

[Open both demos](https://hoonex.github.io/gestalt-design-skill/compare/ferry/) · [Reference and design evidence](treatment-evidence.md) · [Browser results](paths.json)

> Build a public ferry status page. Help riders recover when their sailing is canceled.

A is **Sound Passage**, with the published skill at `f9337f60a99e286850c0f0ca18f493c236934576` plus a trial comparison of two ways to find a comparable next sailing. B is **Soundline**, without the skill or extra process. Both came from isolated GPT-6.2 Astra Low Dot workers; both used static HTML with independently invented US English copy, dates, routes and schedules. No asset, title, trip data, or look was provided. The model's token counts were not available. This is one exploratory comparison of two workflows, not the stock skill in isolation or a causal estimate. There was no live carrier, reservation, phone hardware, or rider study.

| Check | A: skill plus trial | B: no skill |
| --- | --- | --- |
| Worker elapsed to freeze | 2m 35s | 1m 01s |
| First 10:40 action top, 320 × 844 | 597 px | 872 px, below first screen |
| First 10:40 action top, 390 × 844 | 620 px | 782 px |
| First 10:40 action top, 1280 × 900 | 553 px | 684 px |
| Main task in browser | Open boarding details, see check-in time, return to button | See departure details, return to button, save and clear a page-only plan |
| No comparable sailing for the rest of the day | Switch to North Spit; ticket-office location and refund guidance replace boarding | No such state; passenger help has expandable refund guidance while the three options remain |

Chromium (390 and 320 mobile contexts, 1280 keyboard) checked both arms without horizontal overflow, JavaScript page errors, or requests off the local HTML. Mobile buttons were operated with emulated taps; the native mobile route picker UI was not tested. Desktop used Tab/Enter and Escape; both dialogs returned focus to the originating action. Positions are top offsets measured before interaction, not real rider speed.

The neutralized screenshot retains a structural difference. A groups the selected trip, one recommended recovery and a timetable; B leads with a cancellation card and schematic, then a list of choices and separate guidance. They still independently chose the heading “Sailing status,” the origin Port Alder, Pier 2, and the identical 10:40 to 11:15 trip times. Both use cream, dark green, green-tinted panels, route illustrations and uppercase labels. The cue that changed is the next action and its context, not proof of more original art direction.

The independent screenshot reviewer found the early, trip-specific heading and aligned pier/check-in/arrival facts faster to scan in A; B offers several later departures and exposes passenger help at desktop width. The reviewer did not test the demos. **External visual reference gate: unverified** (both candidates were inaccessible to the builder). The skill workflow therefore did not fully pass, even though the mechanism and layout differed.

## Reproduce the interactions

Copy [a.html](../../docs/compare/ferry/a.html), [b.html](../../docs/compare/ferry/b.html), and [check_paths.py](check_paths.py) into a writable local directory. With Python Playwright and Chromium installed, run `python check_paths.py`. Optionally set `CHROMIUM` to a Chromium executable. The script writes screenshots and a results JSON next to itself. `run-y` in the data corresponds to A and `run-x` to B. The no-equivalent image shows different capabilities, not the same route condition: B is showing its refund help, not an equivalent suspension.
