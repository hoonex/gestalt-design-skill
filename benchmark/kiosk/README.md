# Return-label kiosk: sixteen-word holdout

[Open both demos](https://hoonex.github.io/gestalt-design-skill/compare/kiosk/) · [Source inspection and rendered revision](treatment-evidence.md) · [Browser action results](actions.json) · [Initial layout data](inspect.json)

> Build a return-label kiosk. Help shoppers print a label and recover when the printer is offline.

Two isolated GPT-6.2 Astra Low Dot workers produced standalone fictional kiosk demos. No titles, words, colors, images, or fictional return details were given. The common delivery constraints were US English, no external assets, no real printing/contact/orders. A, **Return Counter**, used the published skill at `f9337f60a99e286850c0f0ca18f493c236934576` with operational emphasis on its existing requirement to see original references. B, **Parcel Desk**, used no design skill. A used the publisher's image and a browser render of an official example as private inspection material, not embedded assets. Model tokens were unavailable. One comparison cannot estimate the effect of the stock skill or of viewing references in isolation.

| Check | A: skill | B: no skill |
| --- | --- | --- |
| Wall-clock elapsed to freeze, including the respective review work | 4m 12s | 58s |
| First print button top at 320 / 390 / 1280 px | 399 / 400 / 567 px | 501 / 473 / 567 px |
| Offline and recoverable connection | Shows idle error, reconnects, asks for explicit print again; return ID retained | Shows failure, simulated reconnect, asks for explicit retry; return ID retained |
| Connection remains down | Simulator mode stays down; service-counter option displays same return ID without claiming print | No persistent-offline pathway; reconnect simulation always succeeds |
| Cancel while printing | Pending mock job cancels; no delayed success | Print transition is immediate; no pending job to cancel |

Independent browser checks verified core paths at 320, 390 and 1280 px in Chromium, using touch on narrow and keyboard at 1280, plus mocked outcomes (no requests off page, browser print blocked, no page errors). A moves focus to each new heading; B retains focus on the button that changes name. No real printer, human task-time trial, screen-reader audit, or actual store handoff. The bounds are geometry, not a user speed measurement.

## Separate process from design

**Source gate passed** in this arm: the builder inspected an [official USPS package graphic](https://www.usps.com/assets/images/ship/packages/send-packages-drawer-graphics_step-4B.jpg) and the [GOV.UK rendered example](https://design-system.service.gov.uk/patterns/confirmation-pages/default/index.html) before implementation, including via publisher HTML/CSS when live access was unreliable. The evidence links specific choices to a label outlet and a separate transaction status. Only the team's original UI renders are included.

**Action logic differs; the overall visual template is still similar.** In both neutralized and colored first views, both use an almost identical header/title/details/button/illustration sequence; both independently chose “Print your return label.”, a station number 04, cream, dark green, light-green visual surfaces and uppercase utility type. A shows a three-dimensional printer and a lasting-outage option. B shows a larger mock label plus a prominent online/offline badge and rollback to review. The observed functional difference and credible source practice are not a general visual win.

The anonymous screenshot reviewer distinguished where to collect a label or go during a lasting outage (A) from what the output looks like and the prominent status badge (B), while identifying the shared layout, language and palette. This is a single reviewer judging still images; the behavior was exercised separately.

## Re-run the checks

Copy [a.html](../../docs/compare/kiosk/a.html), [b.html](../../docs/compare/kiosk/b.html), and [check_paths.py](check_paths.py) together into a writable local directory. Install Python Playwright and Chromium, then run `python check_paths.py` (optional `CHROMIUM` executable override). The script writes state screenshots and an action JSON to that directory. `run-q` in the results corresponds to A; `run-p` corresponds to B. The two simulations intentionally expose different controls; one screenshot is not a proxy for the other.
