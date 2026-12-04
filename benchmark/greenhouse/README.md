# Greenhouse watering planner: sixteen-word holdout

[Open both demos](https://hoonex.github.io/gestalt-design-skill/compare/greenhouse/) · [References and visual iteration](treatment-evidence.md) · [Browser action results](actions.json) · [Layout data](inspect.json)

> Create a greenhouse watering planner. Let gardeners schedule a zone and recover when its sensor disconnects.

Two isolated GPT-6.2 Astra Low Dot workers, same creative brief and fictional standalone front-end constraints. Neither received a heading, palette, surface, visual motif or scenario data beyond the prompt. Neither operates hardware, collects contacts, or uses external assets. The treatment used the published skill at `f9337f60a99e286850c0f0ca18f493c236934576` plus a trial instruction to compare two task-shaped expressive systems at equivalent states, after inspecting original sources. Such extra workflow guidance is part of this tested condition, not the canonical skill. One pair cannot isolate the contribution of original sources, layouts or the model's own choices. Model token counts unavailable.

| | A: skill plus experimental structure check | B: no skill |
| --- | --- | --- |
| Through freeze | 4m 06s | 56s |
| Selecting a zone | Operable illustrated planting bed; individual sensor status on map; editable field sheet | Explicit list of named bed controls and their readings; separate monitor, form and queue |
| Schedule behavior | One editable recurring daily run per bed | Multiple dated windows; overlapping same-bed windows rejected |
| Sensor disconnect | Edited time remains saved/on hold; reconnect activates it in the simulation | Queue remains on hold for the selected bed; reconnect marks its future windows scheduled |
| Browser check | 390 px touch and desktop keyboard pass; at 320 px first touch at the SVG accessible group's bounding-box center did not select Basil, but tapping inside the painted bed did | Schedule, hold, reconnect, persist, remove and overlap checks passed at 320, 390 and 1280 px |

Both checked by independent Chromium tests with no page errors or outgoing network requests. A continues to have a small-target issue in the scripted 320px path; the exact cause was not isolated. The fixtures do not compare task times or use real sensors. Initial screenshots do not match current zone, data or connection state. The separate offline view shows the same *type* of event, for different fictional plants.

**Design changed in kind as well as appearance.** The neutralized view still shows a map that works as the selector and groups the status with the editable run in A, versus large labeled tiles and panels in B. The blind screenshot reviewer found A's map practical but its labels/status marks small on mobile; B gives clearer labels and readings at a glance but the form's primary action is below the first 390px viewport. A's schedule model is more compact, so viewport visibility alone cannot be attributed to presentation. Both independently chose exactly “Glasshouse” and “Watering planner,” numbered labels, serif titles and cream/green. This is a useful task-shaped difference, not evidence of aesthetic originality or preference.

The A builder actually viewed the [OpenSprinkler Program Preview](https://opensprinkler.github.io/OpenSprinkler-Firmware/2.2.1/images/program_preview.jpg) and [TfL network schematic](https://content.tfl.gov.uk/standard-tube-map.pdf). Its [own equal-state roughs](concepts.png) compare a time-led strip and a location-led map. The chosen direction borrows only the idea of locating information near each object; no assets or markup from the cited references are included.

## Reproduce the browser checks

Copy the two demo files and `check_paths.py` into a writable local directory with Chromium and Python Playwright. Run `python check_paths.py` (optional `CHROMIUM` overrides the browser executable). The script writes screenshots and a result file; it only uses fictional data. Tests clear browser-local data before each fixture case and do not touch connected services. No real users, water, plant health, sensors, latency or task completion times were measured.
