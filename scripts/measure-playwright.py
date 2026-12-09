#!/usr/bin/env python3
"""Render pass without the Node Playwright package.

`scripts/audit.mjs --render` launches Chromium through Node's Playwright. Where only
Python Playwright is installed, this script does the same thing: it opens the page at
the requested widths, evaluates `scripts/measure.js` in it (the expression `--render`
uses), writes one report per width, and saves a screenshot of each.

    python3 scripts/measure-playwright.py docs/index.html qa 360 1280
    node scripts/audit.mjs docs/index.html --report qa/report-1280.json

Chromium's shared libraries may need a path: on a bare Debian image,
`LD_LIBRARY_PATH=/path/to/libnspr`, or `npx playwright install-deps`.
"""
import json
import os
import sys

from playwright.sync_api import sync_playwright

target = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else "docs/index.html")
outdir = sys.argv[2] if len(sys.argv) > 2 else "qa"
widths = [int(w) for w in sys.argv[3:]] or [360, 1280]
os.makedirs(outdir, exist_ok=True)

here = os.path.dirname(os.path.abspath(__file__))
measure = open(os.path.join(here, "measure.js"), encoding="utf-8").read()

for width in widths:
    height = 800 if width <= 430 else 900
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        page = browser.new_page(viewport={"width": width, "height": height})
        page.goto("file://" + target, wait_until="load")
        page.wait_for_timeout(900)
        report = page.evaluate(measure)
        page.screenshot(path=os.path.join(outdir, f"shot-{width}.png"))
        browser.close()
    path = os.path.join(outdir, f"report-{width}.json")
    json.dump(report, open(path, "w"), indent=1)
    s = report["summary"]
    print(
        f"{width}px  contrast fails {s['contrastFails']}  targets<24 {s['targetsUnder24']}  "
        f"radius {s['nestedRadiusMismatch']}  display/body {s['displayRatio']}  -> {path}"
    )
