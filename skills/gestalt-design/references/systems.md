# Complete Specification Tables — 6 Official Layout Systems

Primary-source reference tables for `$gestalt-design`. Use these exact token values, breakpoints, and official documentation links when implementing or auditing a layout.

---

## 1. Apple Human Interface Guidelines — Layout

- **Official Docs**: https://developer.apple.com/design/human-interface-guidelines/layout
- **Official Markdown (AI-ready)**: https://developer.apple.com/design/human-interface-guidelines/layout.md

### Core Principles
- **Reading order**: Top-to-bottom, leading-to-trailing; primary content and primary actions go near top-leading.
- **Alignment & indentation**: Aligned items read as peers; indented items read as children/subordinate to the preceding item.
- **Grouping**: Express relationships with negative space, container shapes, or separators.
- **Progressive disclosure**: Reduce initial density with disclosure triangles, menus, nested views, or scrollable sections.
- **Control-vs-content separation**: Elevate interactive controls visually above content; extend full-bleed backgrounds underneath sidebars, toolbars, and tab bars.
- **Adaptability via Size Classes**: Design for **Compact** vs. **Regular** horizontal and vertical size classes rather than device models or portrait/landscape locks. Keep capabilities consistent; expose more inline as space grows (e.g., tab bar → sidebar).
- **Safe areas & layout guides**: Respect system safe areas (status bar, Dynamic Island, gesture bar, macOS camera housing). On macOS/desktop windows, avoid placing critical controls at the bottom edge (users often push windows partially below the screen).
- **Dynamic Type & text scaling**: Horizontally adjacent views should stack vertically when text scales up; single-line rows must expand vertically rather than clipping or overlapping.

---

## 2. Google Material Design 3 — Layout

- **Official Overview**: https://m3.material.io/foundations/layout
- **Breakpoints**: https://m3.material.io/foundations/layout/breakpoints
- **Grids & Spacing**: https://m3.material.io/foundations/layout/grids-spacing
- **Canonical Layouts**: https://m3.material.io/foundations/layout/canonical-examples
- **Scaffold**: https://m3.material.io/foundations/layout/scaffold

### Breakpoints & Adaptation Matrix

| Breakpoint | Width (dp / CSS px) | Panes | Navigation | Communication | Action |
| --- | --- | --- | --- | --- | --- |
| **Compact** | `< 600` | 1 | Navigation bar / modal expanded rail | Simple or full-screen dialog | Bottom sheet |
| **Medium** | `600 – 839` | 1 (rec) or 2 low-density | Navigation bar / modal expanded rail | Simple dialog | Menu |
| **Expanded** | `840 – 1199` | 1 or 2 (rec) | Modal or standard expanded rail | Simple dialog | Menu |
| **Large** | `1200 – 1599` | 1 or 2 (rec) | Modal or standard expanded rail | Simple dialog | Menu |
| **Extra-large** | `1600+` | 1 to 3 (rec) | Modal or standard expanded rail | Simple dialog | Menu |

### 3 Canonical Layouts
1. **Feed**: Configurable grid of uniform cards/media; column count grows with breakpoint.
2. **List-detail**: 1 pane on Compact (click pushes detail) → 2 side-by-side panes on Expanded+.
3. **Supporting pane**: ~2/3 primary content + ~1/3 supporting contextual panel (bottom sheet on Compact → trailing sidebar on Expanded+).

### 5 Adaptation Questions & Grouping Rules
- Ask across breakpoints: **Reveal · Divide · Resize · Reposition · Swap**.
- **Implicit grouping** (proximity + whitespace) before **Explicit grouping** (outlines, dividers, cards, shadows).
- **Gestalt mechanisms**: Rhythm (consistent horizontal/vertical cadence), Similarity (identical thumbnail/avatar/icon sizes and alignment), Proximity (actions sit beside the content they affect), Continuity (chips/controls in one unified row/container).
- **Targets & Density**: Default target ≥ `48×48` CSS px. Density steps (`0, -1, -2, -3`) reduce top/bottom padding or height in `4dp` increments without shrinking text size. Never force high density on menus or focused selection UIs.

---

## 3. Microsoft Fluent 2 — Layout

- **Official Docs**: https://fluent2.microsoft.design/layout

### Global 4px Spacing Ramp

Measured from element bounding boxes. Values `2`, `6`, and `10` exist strictly to align Fluent icon padding onto the `4px` grid.

| Token | Value (px / pt / dp) | Role |
| --- | --- | --- |
| `sizeNone` | `0` | Flush / no gap |
| `size20` | `2` | Optical icon alignment only |
| `size40` | `4` | Base unit — tight micro gap |
| `size60` | `6` | Optical icon alignment only |
| `size80` | `8` | Compact control/item gap |
| `size100` | `10` | Optical icon alignment only |
| `size120` | `12` | Tight component padding / gap |
| `size160` | `16` | Standard component padding / gap |
| `size200` | `20` | Medium group spacing |
| `size240` | `24` | Pattern & card separation |
| `size280` | `28` | Medium-large separation |
| `size320` | `32` | Section separation |
| `size360` | `36` | Wide layout separation |
| `size400` | `40` | Major section break |
| `size480` | `48` | High-prominence focal framing |
| `size520` | `52` | Large layout gutter/offset |
| `size560` | `56` | Maximum ramp step |

### Grid & Ergonomics
- **12-column grid anatomy**: Columns (12-col composite), Gutters (multiples of `4px`, adaptive by breakpoint), Margins (fixed or `%`), Regions (largest grid regions belong to highest-priority content).
- **4 spacing layers**: Component → Pattern → Layout → Responsive.
- **Touch targets & accessibility**: `44×44px` (iOS & Web), `48×48px` (Android); clean reflow down to `320px` width and `400%` zoom without horizontal overflow.

---

## 4. IBM Carbon Design System — Spacing & 2x Grid

- **Official Spacing Docs**: https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview
- **Official 2x Grid Docs**: https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview

### Spacing Scale (`$spacing-01` – `$spacing-13`)

| Token | REM | Pixels | Mini Units (`8px`) |
| --- | --- | --- | --- |
| `$spacing-01` | `0.125rem` | `2px` | `0.25×` |
| `$spacing-02` | `0.25rem` | `4px` | `0.5×` |
| `$spacing-03` | `0.5rem` | `8px` | `1×` |
| `$spacing-04` | `0.75rem` | `12px` | `1.5×` |
| `$spacing-05` | `1rem` | `16px` | `2×` |
| `$spacing-06` | `1.5rem` | `24px` | `3×` |
| `$spacing-07` | `2rem` | `32px` | `4×` |
| `$spacing-08` | `2.5rem` | `40px` | `5×` |
| `$spacing-09` | `3rem` | `48px` | `6×` |
| `$spacing-10` | `4rem` | `64px` | `8×` |
| `$spacing-11` | `5rem` | `80px` | `10×` |
| `$spacing-12` | `6rem` | `96px` | `12×` |
| `$spacing-13` | `10rem` | `160px` | `20×` |

### 2x Grid Standard Breakpoints

| Breakpoint | Min Width (px / rem) | Columns | Col Width (%) | Ref Col Size | Padding | Margin |
| --- | --- | --- | --- | --- | --- | --- |
| **Small (`sm`)** | `320px` / `20rem` | `4` | `25%` | `80px` | `16px` | `0px` |
| **Medium (`md`)** | `672px` / `42rem` | `8` | `12.5%` | `80px` | `16px` | `16px` |
| **Large (`lg`)** | `1056px` / `66rem` | `16` | `6.25%` | `64px` | `16px` | `16px` |
| **X-Large (`xlg`)** | `1312px` / `82rem` | `16` | `6.25%` | `80px` | `16px` | `16px` |
| **Max (`max`)** | `1584px` / `99rem` | `16` | `6.25%` | `96px` | `16px` | `24px` |

### Key Rules
- **Type against padding**: Always place text flush against the inner edge of the `16px` box padding; never place text inside padding.
- **Gutters**: `32px` (`16px + 16px`) for separated blocks; gutterless/condensed for tightly related data regions.
- **Fluid vs. Fixed**: Fluid columns scale content inside each box; tiled fixed boxes increase item count as screen widens.
- **Parent `Stack`**: Delegate spacing to parent `Stack` / `gap` rather than child margins.

---

## 5. Atlassian Design System — Spacing & Grid

- **Official Spacing Docs**: https://atlassian.design/foundations/spacing
- **Official Grid Docs**: https://atlassian.design/foundations/grid

### Space Token Scale (`space.100 = 8px`)

| Token | Multiplier | REM | Pixels | Usage Band |
| --- | --- | --- | --- | --- |
| `space.0` | `0×` | `0rem` | `0px` | Small (`0–8px`): icon-text gap, badges, table cells, inputs, button groups, card title-to-desc, trigger-to-menu |
| `space.025` | `0.25×` | `0.125rem` | `2px` | Small |
| `space.050` | `0.5×` | `0.25rem` | `4px` | Small |
| `space.075` | `0.75×` | `0.375rem` | `6px` | Small |
| `space.100` | `1×` | `0.5rem` | `8px` | Small (Base unit) |
| `space.150` | `1.5×` | `0.75rem` | `12px` | Medium (`12–24px`): larger component padding, avatar-to-content, vertical card blocks, roomy lists |
| `space.200` | `2×` | `1rem` | `16px` | Medium |
| `space.250` | `2.5×` | `1.25rem` | `20px` | Medium |
| `space.300` | `3×` | `1.5rem` | `24px` | Medium |
| `space.400` | `4×` | `2rem` | `32px` | Large (`32–80px`): page sections, top-of-page to header, major layout separation |
| `space.500` | `5×` | `2.5rem` | `40px` | Large |
| `space.600` | `6×` | `3rem` | `48px` | Large |
| `space.800` | `8×` | `4rem` | `64px` | Large |
| `space.1000` | `10×` | `5rem` | `80px` | Large |

- **Negative tokens**: `space.negative.025` (`-2px`) through `space.negative.400` (`-32px`) — prefer a `Bleed` primitive before raw negative margins.
- **Primitives**: `Box`, `Stack`, `Inline`, `Grid`, `Flex`, `Bleed` — parents control spacing via `gap`; children stay margin-free.

---

## 6. Ant Design — Layout & 24-Grid

- **Official Layout Spec**: https://ant.design/docs/spec/layout (Markdown: https://ant.design/docs/spec/layout.md)
- **Official Grid Component**: https://ant.design/components/grid (Markdown: https://ant.design/components/grid.md)

### 24-Column Responsive Breakpoints

| Symbol | Media Query | Typical Target | Example Responsive Col |
| --- | --- | --- | --- |
| `xs` | `< 576px` | Mobile | `xs={24}` (1 per row) |
| `sm` | `≥ 576px` | Small tablet | `sm={12}` (2 per row) |
| `md` | `≥ 768px` | Tablet / small laptop | `md={8}` (3 per row) |
| `lg` | `≥ 992px` | Standard desktop | `lg={6}` (4 per row) |
| `xl` | `≥ 1200px` | Wide desktop | `xl={6}` |
| `xxl` | `≥ 1600px` | Large monitor | `xxl={4}` or `6` |
| `xxxl` | `≥ 1920px` | Ultra-wide / 1080p+ | `xxxl={4}` or `6` |

### Core Formulas & Rules
- **Base grid unit**: `8px` (`8, 16, 24, 32, 48, 64...`); always prefer even numbers.
- **Gutter formula**: Fixed `(16 + 8n)px` (`16, 24, 32px`), or responsive `{ xs: 8, sm: 16, md: 24, lg: 32 }` and 2D `[horizontal, vertical]`. Columns scale fluidly while gutters stay fixed.
- **Horizontal box cap**: Arrange **1 to 4 boxes** horizontally per row at most inside the 24-column raster.
- **Left-Right Admin Layout**: Fixed collapsible sidebar `(200 + 8n)px` (e.g., `200`, `240`, `256px`) + dynamically scaled right workspace.
- **Top-Bottom Layout**: Fixed `64px` header + defined minimum outer margins (`1168px` content inside a `1440px` reference board) + fluid center area once margins reach their minimum.
