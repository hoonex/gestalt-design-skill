# Assets

Drawings used by the README. Everything here is static, self-contained and readable offline, so the front page does not depend on a badge service or a webfont.

| File | What it is |
| --- | --- |
| `readme-banner.svg` | Cover banner, 1200 × 470, for light themes |
| `readme-banner-dark.svg` | Same composition for dark themes, linked with `#gh-dark-mode-only` |
| `badges/license.svg`, `language-packs.svg`, `weights.svg`, `ships-as.svg` | Four 22 px badges in the repository palette |
| `before-after.png` | The comparison figure under "Before and after" |

## How they were made

The two banners are hand-built SVG. The type is converted to outlines from Pretendard (SIL Open Font License) so the banner renders identically on any OS — GitHub serves it as an `<img>`, where webfonts do not load and fallback metrics would move the layout. Palette: paper `#f4eee2` to `#e7dfcd`, ink `#171610`, oxide `#9c3b23`; the dark pair inverts the ground and lifts the oxide to `#c9603f`.

The badges are the same construction at 22 px, drawn instead of fetched from shields.io, so nothing on the front page breaks when an external service does.

`before-after.png` is composed from the captures in [`benchmark/photo-print`](../benchmark/photo-print): the first 1,300 px of each page at 548 px wide, then the whole page at 268 px wide, on the same paper ground as the banner. The counts printed under the thumbnails come from `audit.json`.

Both banner variants carry the same layout, so the dark file is a palette swap of the light one rather than a separate drawing.
