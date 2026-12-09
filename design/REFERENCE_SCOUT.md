# Reference scout — v4, a proof sheet

Visual question: **how does a person see at a glance that this is a printed method with instruments on it, and not a notepad of rules or a developer console?**
The misread it answers: v3 read as AI slop at a glance (dark olive, lime, a translucent figure card on the right, grey skeleton boxes). The correction is not "more colour" — it is a printed object: paper, ink, one correction colour, tables, and two instruments set into the sheet.

Opened 2026-12-09 at 1280×900 in Chromium, read from the DOM and the pixels.

| Source | Grid | Type | Material | Adopted | Rejected |
| --- | --- | --- | --- | --- | --- |
| `rauno.me/craft` | full-bleed masonry, 3 columns, 8 px gutters, no max-width | 16 px system sans; display lives in the artefacts, not the page | #fcfcfc ground, #f2f2f2 card, black ink, no accent at all | the page as a catalogue of *working* things, tiny captions, one accent per object | a wall of same-size tiles: 60+ cards is a catalogue, not a page |
| `emilkowal.ski` | one centred column ≈ 640 px inside a 1280 viewport; blocks separated by 64 px of nothing | 16/26 px; section labels 15 px, no heading weights | #fff ground, #111 ink, #8a8a8a secondary; no border, no card, no chrome | negative space as the main material; no box around anything | a page with no instruments: this page has to prove, not only state |
| `muuuuu.org` | 1075 px content, 4 columns of 269 px, a 56 px left spine carrying a vertical index | body 14 px, metadata smaller than body | #ededeb ground, #262626 ink, white display type used as a field | the edge spine with a real index in vertical type; metadata rows split by single hairlines | dense gallery rhythm; a white display word behind the content |
| `fontsinuse.com` | left facet rail with topics/formats/typefaces and counts, then a two-up specimen grid | record metadata at 11–13 px, specimen titles set in the typeface being catalogued | white ground, blue links, photographs doing the colour | the catalogue index with counts, and a caption row that names the file/typeface | photo-led records: this page has no artefacts to photograph |

Consulted through `documents/gestalt-reference-directory.md` but not opened this round: `sankoudesign.com` (layout filters for one-column and horizontal-scroll mobile), `story.pxd.co.kr` (Korean UX writing).

**What they share:** a light ground, one measure, headings that are not bigger than they need to be, metadata in small type on hairlines, and no floating card over the page.

**What this page keeps:** the measure discipline (1152 px), metadata on rules, the vertical spine as a running folio, and one accent.
**What it refuses:** the masonry of tiles, the boxed card, and the empty page with nothing to operate.

---

# Reference scout — v3 (kept for the log)

Visual question: **how does a person see at a glance that this page is a design review that already ran, and not another design guide that only talks about reviewing?**
The misread it answers: the visitor lands, reads a clean cream page of paragraphs, and files it as a notepad of rules — the same mistake a coding agent makes when it treats the skill as a style guide.

Log check: read on 2026-12-09. The log holds one earlier row (v2 of this page: cream, clay, split hero, system sans + mono). All five references below are new to the log. Two of them were also named as candidates in the brief (`rauno.me/craft`, `transitions.dev`); the other three are my choice from the directory, one of them distant. **NC-2**: ground family (ink bench, not light), accent (phosphor lime, not clay) and first-viewport skeleton (console beside the headline, not a split hero with a file tree) differ from the previous row on all three axes, so no sentence is needed to earn a repetition. **NC-3**: no near-black + violet gradient, no Linear/Stripe clone chrome, no cream + black + clay. **NC-4**: one reference per company.

Opened in this session at 1280×900 in Chromium, measured on the rendered page, screenshots kept in `qa/refs/`.

| # | Source (URL) | Opened | Viewport / state | Directory | Grid | Density | Type | Material | Interaction | Motion | Vocabulary | Adopt | Reject |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | rauno.me/craft | 2026-12-09 | 1280×900, default | motion & interaction craft (②) | masonry, 3 columns × 406 px, no max-width, 8 px gutters | 3 cards per row; one 344 px card fully visible at 900 px | 16 px system sans body; display is inside the captures, not on the page | #fcfcfc ground, #f2f2f2 card, #000 ink; no accent colour at all | press a card to open its prototype; the card's action is a full-width strip inside the frame | one observed: hover lifts the card 1–2 px and the frame's border darkens, ~150 ms, transform + border-color only | "View Production", "Read Essay", "Posters", "Novelty" | the card's action as a full-width strip under its own artifact, and a meta row with the title left and the date right, both flush to the frame | a wall of same-size tiles: 60+ cards at one rhythm is a catalogue, not a page |
| 2 | transitions.dev | 2026-12-09 | 1280×900, default | motion & interaction craft (②) | one centred column, 394 px text measure inside a 1040 px band; 3-up cards 398×344 below | hero ≈ 620 px, 1 object (the composer) above the fold; 3 cards begin at y=899 | h1 46/52 px Saans (−0.23 px tracking), body 16 px Inter, captions 13/18 px | #fdfdfd ground, #0d0d0d ink, #4d4d4d secondary; 1 px border, white card | type into the composer, switch the agent in a 34 px pill | chip filter row swaps the card set with a 180 ms cross-fade | "crafted transitions", "remix", "library of 48+", "builder" | the composer as the hero object: the page's own tool is the first thing you can touch | centred hero + three cards + pill chips: the category's default skeleton, and 30 controls under 24 px |
| 3 | refero.design | 2026-12-09 | 1280×900, signed out | working product screens (④) | persistent left rail 266 px + centred 914 px content | rail holds 5 nav items + 1 black primary pill; 3 query rows visible under the hero | h1 50/60 px serif (−1 px), body 16/24 Base-Variable | #fff ground, #000 ink, one black filled primary | press "New research"; the query list rows are links | none observed on load | "real product screens, flows, and patterns", "research mode", "workflows", "onboarding" | the left rail with exactly one filled primary action, the rest quiet text | serif display + grey subtitle + "for the AI era" + centred composer: the generic AI-landing trio, and 36 targets under 24 px |
| 4 | muuuuu.org | 2026-12-09 | 1280×900, default | Korean/Japanese practice (⑦) | 1075 px content with 135 px margins; 4 columns of 269 px items; a 56 px left spine | 2 rows of 4 items at 900 px, image 201 px each | body 14/14 px(!) YakuHanJP, metadata set smaller than body | #ededeb ground, #262626 ink, white display type used as a field | the left spine is a category index; featured item opens the site | not observed (a promo layer covers the lower right) | "サイト オブ ザ デイ", "カテゴリー検索", "掲載制作会社一覧" | the edge spine that carries a real index in vertical type, and metadata rows separated by single hairlines with no boxes | a 300 px white display word set behind the content as low-contrast decoration |

| 5 | tremor.so | 2026-12-09 | 1280×900, default | working SaaS & data density (④) | 12-column 1216 px grid; chart panels 570×240 and 362×144 side by side | one big numeral per panel, 2 panels above the fold at y=623 | label 14 px over numeral ≈ 30 px; tabs 14 px with a 2 px underline | #fff ground, near-black ink, blue as the only accent | tab between two series; charts redraw | tab underline slides to the new label, ~200 ms | "Portfolio Value", "Online payments", "Refunded", "blocks & templates" | a numeral in the panel header with a tabular, monospaced-looking value, and pairing **two different** charts instead of repeating one | blue-on-white dashboard chrome with a violet gradient behind the hero |

## What they share

1. **All five are light.** #fcfcfc, #fdfdfd, #fff, #ededeb, #fff. Not one uses an ink field as the page's ground. A dark bench is therefore a break from the shared line, not a mood.
2. **Headline first, panels after.** Every one opens with a centred or left set of one to three sentences, then presents objects below it.
3. **The rounded panel with a hairline border** is the only container any of them uses, and the radius is uniform on every surface.
4. **The product is always shown *as a picture of itself*** (craft's captures, tremor's charts, refero's screens) or as an input (transitions, refero). **No page among them runs its own claim on itself.** That is the gap this page can occupy: a review surface that is also the reviewed object.
5. Body 14–16 px, display 46–50 px: a display/body ratio of 2.9–3.6×. Nothing larger, nothing smaller.

## Vocabulary heard on the sources

"craft", "View Production", "remix", "a library of 48+ crafted transitions", "real product screens, flows, and patterns", "Portfolio Value", "site of the day", "category index", "blocks & templates". From them, three verbs worth keeping: **view the production** (not "learn more"), **remix** (not "get started"), **the index** (not "explore").
The product's own documents supply the rest of the lexicon: band, gate, tell, slop score, common region, hit area, measure, token, contrast floor, reduced motion, convergence, pilot section.

## Unverified

- Refero's 3 % free scope was not exercised: the signed-out page was enough for the rail and the hero. No paid content was used.
- muuuuu.org's lower-right promo layer covered part of the 1280 render; the layout above it was read from the DOM rects as well as the pixels.
- Motion on refero and muuuuu was not triggered (no hover-inspectable panels in the visible area); their rows say "not observed" rather than a made-up duration.
