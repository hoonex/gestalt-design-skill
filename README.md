# Gestalt

[Interactive 6-System Guide & Prompt Builder](https://hoonex.github.io/gestalt-design-skill/) · [한국어 안내](i18n/ko/README.md) · [SKILL.md](skills/gestalt-design/SKILL.md) · [Full Spec Tables](skills/gestalt-design/references/systems.md)

Stop telling AI to *"make it look more premium."*

**Gestalt** distills the **6 official big-tech layout & spacing specifications** directly into a portable AI agent skill — with exact token scales, grids, breakpoints, spatial laws, and verified official links built right into `SKILL.md` so your AI understands and applies real layout engineering on every request.

## The 6 Official Layout Systems Embedded

| # | System | Base Unit / Grid | Best Fit | Official Primary Docs |
| --- | --- | --- | --- | --- |
| 01 | **Apple HIG** | `8pt` · Size Classes (Compact / Regular) | Consumer apps, editorial, native-grade hierarchy | [developer.apple.com](https://developer.apple.com/design/human-interface-guidelines/layout) |
| 02 | **Google Material Design 3** | `4/8dp` · 5 Breakpoints · 1–3 Panes | Cross-platform apps, Feed / List-detail / Supporting pane | [m3.material.io](https://m3.material.io/foundations/layout) |
| 03 | **Microsoft Fluent 2** | `4px` Global Ramp (`0–56px`) · 12-Col | Productivity web apps, chat/docs workspaces | [fluent2.microsoft.design](https://fluent2.microsoft.design/layout) |
| 04 | **IBM Carbon** | `2px`–`160px` Scale · `8px` Mini Unit · 16-Col 2x Grid | Enterprise SaaS, cloud consoles, dense data tools | [carbondesignsystem.com](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) |
| 05 | **Atlassian Design System** | `8px` (`space.100`) Tokens · 3 Bands · Primitives | Large multi-page suites, strict token governance | [atlassian.design](https://atlassian.design/foundations/spacing) |
| 06 | **Ant Design** | `8px` Scale · 24-Col Raster · Fixed Gutter (`16+8n`) | Admin consoles, ERP/CRM, dashboards & complex forms | [ant.design](https://ant.design/docs/spec/layout) |

## Install the Skill

Requires Node.js 20+.

```sh
npx skills add hoonex/gestalt-design-skill --skill gestalt-design
```

Then invoke `$gestalt-design` with a real screen or feature task:

```text
$gestalt-design
Build an orders admin page with 4 top KPI metrics, a filterable table, and a right detail drawer.
```

Before writing UI code, the skill locks:
1. **Primary layout system** matching the product type
2. **Spacing scale & 3 bands** (`Micro 0–8px`, `Component 12–24px`, `Layout 32–80px+`)
3. **Grid, gutters & structural breakpoints** (`360px` mobile to `1440px+` desktop)
4. **Gestalt spatial hierarchy** (proximity before borders, whitespace-driven hierarchy, parent-owned `gap`, zero magic pixel numbers)

## Interactive Website

Open [hoonex.github.io/gestalt-design-skill](https://hoonex.github.io/gestalt-design-skill/) (or `docs/index.html` locally) to:
- Inspect live **breakpoint & grid wireframes** across all 6 official systems
- Browse and click-to-copy **exact spacing tokens** (`$spacing-01..13`, `size40..560`, `space.0..1000`, etc.)
- Toggle **AI Slop vs. Gestalt Applied** live CSS spatial proofs
- Generate a **copy-ready Markdown Layout Spec Prompt** for any AI chat — even without installing the skill

## Verify Rendered Layouts & Run Tests

```sh
npm ci
npm test
npm run render
npm run check -- docs/index.html --out gestalt-results/check
```

The bundled Playwright verifier (`skills/gestalt-design/scripts/check.mjs`) checks desktop (`1440×900`) and mobile (`390×844`) viewports for horizontal overflow, failed assets, clipping, overlap (`separate`), hit-testable controls (`usable`), and Gestalt proximity (`closer`).

## License & Attribution

Repository code is [MIT](LICENSE). Self-hosted typography uses Inter Tight and Pretendard (see [docs/fonts](docs/fonts/)). All 6 design systems and linked specifications belong to their respective owners (Apple, Google, Microsoft, IBM, Atlassian, Ant Group).
