# Checking a real screen

Use existing tests when they already cover the requirement. For a browser target, the bundled checker runs on a local HTML file or a running app. No build step, service account or model key is needed. It needs Node 20+, Playwright or Playwright Core and Chrome, Edge or a Playwright Chromium. It searches the skill and the working project. Set `CHROME` to an executable if needed.

Run from the skill folder, or use the absolute path to `scripts/check.mjs` from the project. File arguments resolve from the working directory. The repository shortcut is `npm run check --`. If the skill is installed by itself, the project can provide Playwright. Use a scratch directory for temporary specs and reports.

```sh
node scripts/check.mjs /path/to/page.html --out /path/to/screens
node scripts/check.mjs http://localhost:5173 --spec checks.json --out results
node scripts/check.mjs /path/to/story.html --scroll --reduced-motion
```

The basic run checks document overflow, uncaught page errors and failed requests for documents, scripts, styles, images and fonts in desktop and narrow viewports. It cannot tell whether the requested work was done. For a specific promise, write a small JSON spec before the change. Choose selectors from the project, verify a visible outcome, and keep the same checks through revision. Use trusted targets and test data. A click or key can perform a real write, even on a local app. Use a fixture or an isolated test backend for such actions.

```json
{
  "viewports": [[360, 740], [1280, 800]],
  "steps": [
    { "name": "Before", "usable": ["#open"], "hidden": ["#detail"] },
    { "name": "Inspect", "click": "#open", "inView": ["#detail"],
      "text": [["#detail", "A17"]], "usable": ["#close"] },
    { "name": "Return", "key": "Escape", "hidden": ["#detail"], "focused": "#open" }
  ]
}
```

Each viewport starts clean. Steps run in order. A failed step stops the scenario for that viewport. The report counts any skipped steps. Other viewports and the independent scroll samples still run.

Every step has a name, at most one action and any relevant checks. The last step needs a check. Include at least one positive check in the scenario. Unknown fields and empty assertion lists are invalid. Selectors are CSS, scoped to the main document. Use a unique rendered element for each positive check. Use separate specs when interactions differ across widths.

| Field | Value and behavior |
| --- | --- |
| `click`, `fill`, `key`, `scroll` | A selector, a pair `["#query", "needle"]`, a key such as `"Tab"`, or document scroll fraction from 0 to 1. Actions run before assertions. |
| `inView` | List of selectors. Each border box must fit inside the viewport and its clipping ancestors. |
| `usable` | List of controls. Adds an enabled check and centre hit test. Assert before clicking to catch an unreachable button before Playwright scrolls it into view. |
| `hidden` | List of selectors. No match may have a rendered box. Pair with a positive state so a typo cannot satisfy the entire scenario. |
| `focused` | A selector that must own keyboard focus. Inspect the visible focus indicator separately. |
| `text` | List of `[selector, substring]` pairs for rendered text. |
| `value` | List of `[selector, string]` pairs for the exact current value of an input, select or textarea. Use an empty string to check clearing. |
| `css` | List of `[selector, property, computedValue]` triples. Use only for an explicit constraint such as a brand token. Use the browser's serialized value. |
| `separate` | List of selector pairs whose bounding boxes must not overlap. |
| `closer` | List of `[label, ownValue, otherValue]` selector triples. The shortest gap from the label to its own value must be smaller. Use when distance actually communicates ownership. |

`--scroll` samples nine stops from 0 to 100% in a fresh page per viewport, separate from any spec. It uses native document scrolling. No scroll range fails the check. Overlapping heading and paragraph boxes are review candidates. Use `separate` at a specific `scroll` step to enforce a known relationship. `--reduced-motion` sets the media preference. Inspect the result to confirm an equivalent experience.

`--out` writes numbered PNGs, `index.html` and `results.json` locally. Choose a different directory for each run you want to keep. Output can contain private page content. JSON also goes to stdout. Exit 0 means the requested checks passed, 1 means an observed failure, 2 means the run was invalid or could not finish.

These are samples of DOM layout in Chromium. Bounding boxes can mislead for rotations and intentional overlays. A hit test cannot prove an action works. Verify the resulting state. Use project tests for long async flows, frames, custom scrollers and canvas internals. Look at the actual screenshots for visual hierarchy, character, contrast and text clipping.
