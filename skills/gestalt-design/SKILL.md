---
name: gestalt-design
description: Architect layout, visual hierarchy, grids, breakpoints, and spacing for any web or app UI using the 6 official big-tech layout systems (Apple HIG, Google Material Design 3, Microsoft Fluent 2, IBM Carbon, Atlassian, Ant Design). Use whenever building, redesigning, or reviewing an interface, website, dashboard, or screen layout — including "좀 더 고급스럽게", "레이아웃 정리", "AI 티 안 나게", 게슈탈트, 디자인 가이드, UI/UX, or spacing/grid work. Skip for small isolated logic bugs where layout does not change.
---

# Gestalt Design — 6 Official Layout Systems

Never answer vague requests like "make it look more premium" with decorative cards, random borders, or arbitrary pixel values. Good UI comes from **spatial order**: visual hierarchy, grid geometry, disciplined spacing scales, and structural adaptation across screen sizes.

Everything below is distilled directly from the **6 official big-tech layout specifications** so you already have their exact spatial grammar in context on every request. Open the official links or [references/systems.md](references/systems.md) whenever you need the full token tables or platform edge cases.

## Official Primary Sources (6 Layout Bibles)

1. **Apple Human Interface Guidelines — Layout**
   https://developer.apple.com/design/human-interface-guidelines/layout (Markdown: https://developer.apple.com/design/human-interface-guidelines/layout.md)
2. **Google Material Design 3 — Layout**
   https://m3.material.io/foundations/layout (Subpages: `/breakpoints`, `/grids-spacing`, `/canonical-examples`)
3. **Microsoft Fluent 2 — Layout**
   https://fluent2.microsoft.design/layout
4. **IBM Carbon Design System — Spacing & 2x Grid**
   https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview
   https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview
5. **Atlassian Design System — Spacing & Grid**
   https://atlassian.design/foundations/spacing
   https://atlassian.design/foundations/grid
6. **Ant Design — Layout & 24-Grid**
   https://ant.design/docs/spec/layout (Markdown: https://ant.design/docs/spec/layout.md · Grid: https://ant.design/components/grid.md)

---

## Step 1: Lock the Layout Contract Before Writing UI Code

Before writing HTML/CSS/JSX, choose **one primary system** matching the product (optionally pairing one complementary spacing or hierarchy rule) and lock these 4 decisions:

1. **System**: Pick from the selector table below.
2. **Spacing Scale**: Lock a strict base unit (`4px` or `8px`, with `2px` micro-steps only for dense controls/icons) and assign exact tokens to 3 bands — **Micro (`0–8px`)**, **Component (`12–24px`)**, **Layout (`32–80px+`)**.
3. **Grid & Breakpoints**: Define columns, fixed gutter, outer margins, and **what structurally changes** (panes revealed/collapsed, sidebar → bottom bar, row wrap) across narrow (`360–390px`), medium (`672–840px`), and desktop (`1200–1600px+`).
4. **Hierarchy & Grouping**: Decide what the eye reads first (top-leading focal point) and separate groups with **whitespace first**, reserving borders/surfaces for interactive or genuinely isolated regions.

### System Selector

| Product / Screen Type | Primary System | Core Architecture |
| --- | --- | --- |
| Consumer app, editorial, brand site, macOS/iOS-grade craft | **Apple HIG** | Reading-order hierarchy, indentation, progressive disclosure, compact/regular size classes, safe areas |
| Cross-platform responsive app (mobile + tablet + desktop) | **Google Material 3** | 5 breakpoints (`<600` to `1600+`), 1–3 adaptive panes, 3 canonical layouts (Feed / List-detail / Supporting pane) |
| Desktop web app, productivity workspace, chat/docs/office | **Microsoft Fluent 2** | Strict `4px` global ramp (`0..56px`), whitespace-driven hierarchy, 12-col grid, `44/48px` touch targets |
| Dense enterprise SaaS, analytics, cloud console, dev tool | **IBM Carbon** | `2px`–`160px` scale (`$spacing-01..13`), `8px` mini-unit 2x Grid (`4→8→16` cols), type flush to `16px` padding |
| Large multi-page product, collaborative tool, design tokens | **Atlassian** | `8px` percentage tokens (`space.0..1000`), 3-tier usage bands, parent-owned `Stack`/`Inline`/`Grid`/`Bleed` |
| Back-office admin, ERP, complex forms, data-heavy dashboard | **Ant Design** | 24-col raster (`1–4` boxes/row), fixed gutter (`16+8n`) + fluid cols, Left-Right (`200+8n` sider) vs Top-Bottom (`64px` header) |

---

## Step 2: Operational Rules of All 6 Systems (Always Active)

### 1. Apple HIG — Visual Hierarchy, Progressive Disclosure & Adaptability
- **Reading order**: Place the highest-priority content and primary action near the **top and leading edge** (left in LTR, right in RTL).
- **Alignment & indentation**: Aligned edges signal peer relationship; **indentation signals subordination** (child of the preceding item).
- **Progressive disclosure**: Never dump every control or option upfront. Move secondary actions/details into disclosure rows, menus, drawers, nested views, or scrollable bands.
- **Controls vs. content**: Visually separate chrome/controls from content (distinct surface, scroll-edge separation, or full-bleed background extending beneath bars/sidebars).
- **Size classes & Dynamic Type**: Adapt to available space (`compact` vs `regular` width/height), not device names. Keep functionality constant while revealing more inline as space grows (tab bar → sidebar). Allow horizontal rows to stack vertically and row heights to grow when text scales; respect safe areas and never pin critical actions to bottom edges of resizable desktop windows.

### 2. Google Material Design 3 — Adaptive Breakpoints, Panes & Canonical Layouts
- **5 breakpoints**: `Compact` (`<600dp`, 1 pane, bottom bar/bottom sheet), `Medium` (`600–839dp`, 1 rec or 2 low-density panes, nav rail), `Expanded` (`840–1199dp`, 1–2 panes), `Large` (`1200–1599dp`, 1–2 panes), `Extra-large` (`1600dp+`, 1–3 panes).
- **5 adaptation levers**: When moving up a breakpoint, explicitly choose what to **Reveal, Divide, Resize, Reposition, or Swap**. Extra width should reveal useful panes/context — never merely stretch one mobile column wider.
- **3 canonical layouts**:
  - **Feed**: Configurable card/media grid whose column count scales with breakpoint.
  - **List-detail**: 1 pane on Compact → 2 side-by-side panes on Expanded+.
  - **Supporting pane**: ~2/3 primary work area + ~1/3 contextual secondary panel (bottom sheet on Compact → trailing side pane on Expanded+).
- **Implicit vs. explicit grouping**: Prefer **implicit grouping** (proximity + open space) over **explicit grouping** (borders, outlines, dividers, shadows). Use identical sizes/alignment for sibling avatars/thumbnails/icons (Similarity).
- **Targets & density**: Default interactive targets ≥ `48×48` CSS px. Component density (`0, -1, -2, -3`) reduces vertical padding in `4dp` steps **without shrinking text size** and must not be forced on focused selection menus.

### 3. Microsoft Fluent 2 — 4px Global Ramp & Space-as-Hierarchy
- **4px spacing ramp** (measured from element bounding boxes): `0, 2, 4, 6, 8, 10, 12, 16, 20, 24, 28, 32, 36, 40, 48, 52, 56` (`sizeNone`..`size560`). Use `2, 6, 10` strictly for optical icon padding to align icons onto the `4px` grid.
- **4 spacing tiers**: Apply tight tokens inside components, repeatable rhythm across patterns, wider whitespace for layout focal points, and scaled values responsively.
- **Whitespace creates hierarchy**: Elements with **more empty space around them** carry higher visual priority; tightly packed siblings are read as a group, not individual focal points.
- **Optical judgment**: Adjust spacers to align text edges and center icons rather than blindly forcing identical pixel gaps that break visual rhythm.
- **12-column grid & resilience**: Structure pages with 12 columns, base-unit gutters, fixed or `%` margins, and largest regions reserved for primary content. Keep layouts clean down to `320px` width and `400%` zoom without horizontal overflow. Touch targets ≥ `44×44px` (Web/iOS) and `48×48px` (Android).

### 4. IBM Carbon — 2px Enterprise Scale & 2x Grid
- **2px–160px spacing scale**: `$spacing-01` `2px` · `02` `4px` · `03` `8px` · `04` `12px` · `05` `16px` · `06` `24px` · `07` `32px` · `08` `40px` · `09` `48px` · `10` `64px` · `11` `80px` · `12` `96px` · `13` `160px`.
- **8px mini-unit & 2x Grid**: Divide by 2 for fluid columns, multiply by 2 for fixed tiles. Standard breakpoints: `sm 320px` (4 cols, 0 margin), `md 672px` (8 cols, 16px margin), `lg 1056px` (16 cols, 16px margin), `xlg 1312px` (16 cols, 16px margin), `max 1584px` (16 cols, 24px margin). Standard box padding = `16px`.
- **Type flush to padding**: Always align text strictly against the inner edge of the `16px` padding box — never place text inside the padding gutter.
- **Fluid vs. fixed decision**: If the user needs **more detail inside each item**, use fluid columns (fixed column count, boxes grow). If the user needs **more items visible at once**, tile fixed-width boxes that wrap.
- **Gutter & density balance**: Use `32px` gutters (`16+16`) between distinct blocks and gutterless/condensed seams only for closely related data cells. Individual enterprise panels may be dense, but the whole page must retain breathing space.

### 5. Atlassian — Unified 8px Space Tokens & Parent-Owned Primitives
- **8px percentage token scale** (`space.100 = 8px`): `space.0` (`0`), `025` (`2`), `050` (`4`), `075` (`6`), `100` (`8`), `150` (`12`), `200` (`16`), `250` (`20`), `300` (`24`), `400` (`32`), `500` (`40`), `600` (`48`), `800` (`64`), `1000` (`80`). Negative breakout tokens (`-2` to `-32px`) exist only for intentional padding bleed.
- **3 strict usage bands**:
  - **Small (`0–8px`, `space.0`–`100`)**: icon-to-text gap, compact padding (badges, icon buttons, table cells, inputs), button groups, card title-to-description, trigger-to-menu gap.
  - **Medium (`12–24px`, `space.150`–`300`)**: larger component padding, avatar-to-content gap, vertical gaps inside cards, comfortable lists.
  - **Large (`32–80px`, `space.400`–`1000`)**: major page sections, top-of-page to header, top-level structural separation.
- **Parent owns spacing**: Delegate inter-child spacing to parent `Stack`, `Inline`, `Grid`, or `Flex` (`gap`) — never scatter ad-hoc external `margin` on child components.
- **4 Gestalt layout rules**: Group by **similarity** (equal spacing around peer items), group by **proximity** (tighter = same action/flow, wider = separate), create **order & hierarchy** (scale + whitespace rank elements; never give all elements equal weight), establish **visual rhythm** (consistent cadence across lists/tables).

### 6. Ant Design — 24-Column Raster & Admin Adaptation
- **24-column responsive grid (`Row`/`Col`)**: Subdivides dense business workspaces into `span 1–24`. Keep **1 to 4 horizontal boxes per row** max; overflowing spans wrap cleanly.
- **Fixed gutter + fluid columns**: Columns scale fluidly with the viewport while **gutters stay fixed** at `(16 + 8n)px` (`16, 24, 32px`, or responsive `{ xs: 8, sm: 16, md: 24, lg: 32 }`). Always prefer even numbers.
- **2 canonical admin layouts**:
  - **Left-Right**: Fix collapsible left navigation sidebar at `(200 + 8n)px` (e.g. `200`, `240`, `256px`) and scale the right workspace fluidly.
  - **Top-Bottom**: Fix top header (`64px`) and minimum side margins (`1168px` content in a `1440px` reference canvas); once side margins hit their floor, scale the center fluidly.
- **7 breakpoints**: `xs <576px` · `sm ≥576px` · `md ≥768px` · `lg ≥992px` · `xl ≥1200px` · `xxl ≥1600px` · `xxxl ≥1920px`.
- **8px common scales**: Derive headers, sidebars, gutters, and spacing from multiples of `8px` (`8, 16, 24, 32, 48, 64...`) and define every region clearly as fixed vs. fluid.

---

## Step 3: 7 Non-Negotiable Gestalt Spatial Laws (Anti-Slop Checklist)

Before finishing any UI, verify every single item below:

1. **Proximity before borders**: Could you delete half the borders, dividers, and card wrappers and let a `2:1` or `3:1` spacing ratio (inner gap vs. outer gap) show the grouping? If yes, delete the extra boxes.
2. **Unequal whitespace = clear hierarchy**: Does the primary title/hero/action have visibly more breathing room than secondary metadata? Never put identical `16px` or `24px` padding everywhere.
3. **Zero magic pixel numbers**: Every `padding`, `gap`, `margin`, `gutter`, and `height` belongs to your declared scale (`2/4/8px` steps). No `13px`, `15px`, `19px`, `22px`, `27px` drift.
4. **Parent owns `gap`**: Sibling spacing is controlled by parent flex/grid containers, not fragile child `margin-top`/`margin-bottom` overrides.
5. **Real breakpoint adaptation**: Desktop (`1280–1440px+`) uses columns, sidebars, or panes purposefully instead of stretching a single column; mobile (`360–390px`) collapses cleanly to 1 pane with **0px horizontal overflow**.
6. **Clean alignment & scannable rhythm**: Leading text, thumbnails, labels, and numbers share crisp vertical alignment lines; indented items are truly subordinate; labels stay closer to their own value than to neighboring values.
7. **Usable controls & readable wrapping**: Interactive targets are ≥ `44px` on touch/web (`48px` in M3); real long Korean/English strings wrap cleanly without clipping or overlapping; no decorative badges, fake pills, glowing blobs, or generic 3-card feature grids unless content genuinely demands them.

---

## Step 4: Verify the Rendered Screen

Do not guess whether spacing, breakpoints, or overflow hold up. For any HTML page or running web app, read [references/check.md](references/check.md) and run the bundled Playwright verifier:

```sh
node scripts/check.mjs path/to/page.html --out scratch/report
node scripts/check.mjs http://localhost:5173 --spec scratch/checks.json --out scratch/report
```

Use `closer` assertions in `checks.json` to prove Gestalt proximity (`[label, ownValue, neighborValue]`), `separate` to prove zero overlap, `inView` / `usable` to verify unclipped reachable controls, and inspect both `1440×900` and `390×844` screenshots with your own eyes.
