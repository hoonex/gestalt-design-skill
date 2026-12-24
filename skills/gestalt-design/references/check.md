# Verifying a Real Screen

Use `scripts/check.mjs` to verify rendered layout geometry, horizontal overflow, breakpoint adaptation, hit-testable controls, and Gestalt proximity (`closer`) in a real Chromium browser. Requires Node 20+ and Playwright (installed in the skill or current project) plus Chrome, Edge, or Playwright Chromium. Set `CHROME` to an executable path if needed.

```sh
node scripts/check.mjs path/to/page.html --out scratch/report
node scripts/check.mjs http://localhost:5173 --spec scratch/checks.json --out scratch/report
node scripts/check.mjs path/to/page.html --scroll --reduced-motion
```

## Basic vs. Scenario Checks

- **Basic run (no `--spec`)**: Tests `1440×900` (desktop) and `390×844` (mobile) for horizontal overflow, uncaught page errors, and failed document/script/style/image/font requests.
- **Scenario run (`--spec`)**: Runs ordered interactions and geometric assertions across custom viewports:

```json
{
  "viewports": [[390, 844], [1440, 900]],
  "steps": [
    {
      "name": "Initial",
      "usable": ["#primary-cta"],
      "separate": [["#hero-title", "#hero-actions"]],
      "closer": [["#metric-label", "#metric-value", "#next-metric"]]
    },
    {
      "name": "Switch system",
      "click": "[data-system='carbon']",
      "text": [["#system-title", "IBM Carbon"]]
    }
  ]
}
```

## Supported Spec Fields

| Field | Behavior |
| --- | --- |
| `click`, `fill`, `key`, `scroll` | At most one action per step (`click` selector, `fill` `[selector, text]`, `key` name, or `scroll` fraction `0..1`). |
| `inView` | Selectors whose full border box must fit inside the viewport and all clipping ancestors. |
| `usable` | Controls that must be `inView`, enabled, and hit-testable at their center point. |
| `hidden` | Selectors that must not have any rendered box. |
| `focused` | Selector that must own `document.activeElement`. |
| `text` | `[selector, substring]` rendered text checks. |
| `value` | `[selector, exactString]` form control value checks (redacted in reports). |
| `css` | `[selector, property, computedValue]` computed CSS checks. |
| `separate` | `[selectorA, selectorB]` pairs whose bounding boxes must not overlap. |
| `closer` | `[label, ownValue, otherValue]` triples proving Gestalt proximity (gap `label→ownValue < label→otherValue`). |

`--out` writes numbered screenshots, `index.html`, and `results.json` to an empty directory. Exit `0` = passed, `1` = layout/assertion failure, `2` = invalid spec or runner error. Always open the screenshots and inspect hierarchy, whitespace, contrast, and wrapping with your own eyes.
