# Contract — landing v3

Frozen 2026-12-09 with MOTION.md. One file, no dependency, no external request.

## What a builder receives

A token block and eight primitives, then the band map from DESIGN_PLAN.md. A builder writes its band's markup with the class names below, uses only tokens, and adds no colour, radius, size, shadow, transition or copy line. Anything the plan does not answer comes back as an amendment request.

## Token block (the only place a hex value may appear)

```css
:root{
  --bench:#12150F; --bench-2:#1B1F17; --bench-3:#262B21;
  --proof:#E9EDE4; --sheet:#F4F6EE;
  --ink:#E8EBDF; --ink-2:#ADB5A6;
  --ink-p:#171B15; --ink-p2:#4C5448;
  --signal:#D6EE58; --signal-deep:#47580C;
  --alert:#FF8A66; --alert-p:#A8351C;
  --rule-b:rgba(232,235,223,.13); --rule-b2:rgba(232,235,223,.07);
  --rule-p:rgba(23,27,21,.16); --rule-p2:rgba(23,27,21,.08);
  --s1:4px; --s2:8px; --s3:12px; --s4:20px; --s5:32px; --s6:52px; --s7:84px;
  --r-xl:22px; --r-l:14px; --r-m:9px; --r-s:6px; --r-pill:999px;
  --f-display:clamp(2.6rem,5.4vw,4.2rem);
  --f-h2:clamp(1.65rem,2.9vw,2.5rem);
  --f-h3:1.15rem; --f-body:1.0313rem; --f-small:.875rem; --f-micro:.72rem;
  --raise:0 1px 2px rgba(10,16,8,.2),0 26px 60px -44px rgba(0,0,0,.9);
  --recess:inset 0 1px 0 rgba(255,255,255,.045);
  --dur-1:130ms; --dur-2:220ms; --dur-3:360ms;
  --ease:cubic-bezier(.2,.8,.25,1);
  --sans:ui-sans-serif,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif;
  --mono:ui-monospace,"SF Mono","JetBrains Mono",Menlo,Consolas,"Roboto Mono","D2Coding","Liberation Mono",monospace;
}
```

## Measured contrast of every pair used

| Pair | Ratio | Floor | Verdict |
| --- | ---: | --- | --- |
| `--ink` on `--bench` | 15.25 | 4.5 | pass |
| `--ink-2` on `--bench` | 8.72 | 4.5 | pass |
| `--ink-2` on `--bench-2` | 7.92 | 4.5 | pass |
| `--ink` on `--bench-2` | 13.85 | 4.5 | pass |
| `--ink-2` on `--bench-3` | 6.85 | 4.5 | pass |
| `--signal` on `--bench` | 14.24 | 4.5 (large / non-text 3) | pass |
| `--alert` on `--bench` | 7.97 | 4.5 | pass |
| `--ink-p` on `--proof` | 14.70 | 4.5 | pass |
| `--ink-p2` on `--proof` | 6.63 | 4.5 | pass |
| `--signal-deep` on `--proof` | 6.63 | 4.5 | pass |
| `--alert-p` on `--proof` | 5.55 | 4.5 | pass |
| `--ink-p` on `--sheet` | 16.00 | 4.5 | pass |
| `--ink-p2` on `--sheet` | 7.22 | 4.5 | pass |
| `--signal-deep` on `--sheet` | 7.22 | 4.5 | pass |
| worst pair measured on the built page (isolation row, `--alert-p` on `--proof`) | 5.55 | 4.5 | pass — this is the figure the ledger prints |
| `--signal` on `--proof` | 1.09 | — | **banned**: accent may never be set as text or a thin rule on a proof surface |

## Breakpoints

| Width | What changes |
| --- | --- |
| ≥1280 | the band map's 1280 columns; rail height 64; content max 1240; bench bands are full-bleed with 40 px side padding |
| 900–1279 | split bands keep their ratio, gap drops from 52 to 32; the ledger loses its third column |
| 768–899 | splits become 1 column except band 4 (screen above controls); pipeline strip scrolls with snap |
| 430–767 | single column everywhere; display at its clamp floor; tables become definition rows |
| ≤429 | 360 target: 20 px page padding, 44 px minimum hit height on every control, ledger rows two-column, chips wrap into 2 rows of 3 at 44 px, no horizontal scroll |

`overflow-wrap:anywhere` on every command, hash and filename; no element may cross the right edge at 360.

## Class naming

`b-` band · `b.<name>` e.g. `b-bench`. Inside a band: `<name>__<part>` for layout (`ledger__row`), `is-<state>` for state (`is-running`, `is-fail`, `is-copied`), and `data-*` for values the script reads (`data-cue="proximity"`, `data-signal="eyebrow"`). No utility soup, no inline `style` except the two JS-driven custom properties (`--fill`, `--i`) which are declared here as the only exceptions.

## Edge arithmetic

- **Optical padding.** Panels use `--py:var(--s4); --px:calc(var(--py) + (1lh - 1cap)/2)` inside `@supports (height:1cap)`, with a plain `padding:var(--py) var(--px)` fallback. The ledger's first column carries `margin-inline:calc(var(--py) - var(--px))`.
- **Nested radii.** bench panel 22 with 8 px padding and a 1 px hairline → inner 13, rounded to the scale's 14 (within the 1 px the derivation leaves at this size; the arithmetic is written beside the rule). Panel 14 with 5 px padding → control 9. Chip 6 sits inside a 9 control. Nothing uses one radius everywhere.
- **Hit band.** The pipeline node list has `gap:2px`; each item but the first carries a `::before` band 2 px wide at the gap, so pointer and focus never fall into dead space. Every control is ≥44 px tall (≥24 px the floor; 44 px where a thumb presses).
- **Focus ring.** `:focus-visible{outline:2px solid var(--signal);outline-offset:3px}` on bench, `outline:2px solid var(--ink-p)` on proof; never clipped by an `overflow:hidden` ancestor, so no scroll container clips its own controls — padded by 4 px where a container must scroll.
- **Elevation.** Two levels only: `--raise` on proof panels, `--recess` on bench wells. No border plus shadow on the same box except the bench hairline that separates two tones.

## Content fixture (the real data every band uses)

- This page's own measurements at load: tells 0, slop score, contrast floor, targets under 24, overflow, token colours, bands 7.
- Benchmark, `benchmark/rounded/README.md`: "Both picked off-white paper and italic editorial headers again"; Retry at 390×900 was 758 px (without the skill) and 959 px (with it).
- Files: `SKILL.md`, five references, `scripts/audit.mjs`, six recipes, `/compare/`, `/recipes.html`.
- Install: `git clone https://github.com/hoonex/gestalt-design-skill` and the folder copy.
- Orchestrator: four stages, three gates, Slop Score formula, seven artifacts (`REFERENCE_SCOUT.md`, `DESIGN_PLAN.md`, `CONTRACT.md`, `MOTION.md`, section files, `QA_REPORT.md`, `REFERENCE_LOG.md`).

## The motion slot

The spec owner leaves `--dur-1`, `--dur-2`, `--dur-3`, `--ease` declared and unused; the motion owner fills them in MOTION.md's table and in the script. No builder writes a transition.
