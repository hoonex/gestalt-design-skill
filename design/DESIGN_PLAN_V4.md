# Design plan — landing v4, a proof sheet

Target: `docs/index.html` (synced to `site/index.html`). Local only; no push until the main agent has looked at the render.
Brief: v3 read as AI slop at a glance — dark olive, lime button, translucent status card on the right, grey skeleton boxes. v4 returns to the warm-paper editorial tone the user liked, keeps the substance (four stages, three gates, slop score, live instruments), fixes the 360px nav that clipped at 비교, and does not read as a notepad.

## 1. The misread

**v3's misread:** "a design skill needs a developer console" — the numbers became a dashboard, and a dashboard is the average answer to "show me your product".
**v4's thesis:** a design skill is a *printed method* — a proof sheet a typesetter would mark up. The page is paper, ink, one correction colour, and instruments printed on the sheet.

**One action:** the visitor turns the cues off and on in the grouping instrument and watches the same screen claim a different grouping.

## 2. Reference synthesis (opened 2026-12-09)

| Reference | What was taken | What was refused |
| --- | --- | --- |
| `fontsinuse.com` — physical print archive | specimen-sheet composition: running heads on rules, small folios, one typeface doing display and caption at a 4× jump | the specimen-photo grid (we have no artefacts to photograph) |
| `muuuuu.org` | a gallery's confidence with small type and wide margins; metadata set as caption, not chrome | density tuned for Japanese content markets |
| `sankoudesign.com` | one-column mobile discipline, real content at every width | layout-filter eclecticism |
| `rauno.me/craft` | page as a catalogue of *working* things, tiny captions, one accent per object | masonry of cards |
| `emilkowal.ski` | negative space as the main material; no card, no border, no chrome | the empty single column (too little for this page) |

Shared line: **the page is a printed object with instruments set into it**, not a UI floating over a background.

## 3. Directions

| Axis | A · Proof sheet (chosen) | B · Type specimen book | C · Workshop bench |
| --- | --- | --- | --- |
| Ground | warm paper, ink band once | paper, no dark at all | ink bench |
| First viewport | headline + stage table + measured strip | headline + giant glyph | headline + tool |
| Container | none; rules and hairline tables | none; folios and margins | panels and frames |
| Instruments | two printed instruments (grouping, corners) | none | the whole page |
| Risk | a page arguing against convergence that is itself warm paper and a serif — answered on the page | a specimen page with no product | returns to the v3 reading |

**Chosen: A.** C is what was rejected. B has no proof. A keeps the proof and puts the contradiction on the page in band 2, in the correction colour.

## 4. Band map

| # | Anchor | Job | Heading | Columns 1280 | Columns 360 | Density |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `#start` | thesis, the four stages as a table, live measurement strip | left, 8 cols | 8 / 4 + full-width stage table | 1 | high |
| 2 | `#why` | the benchmark: same skeleton twice, and the contradiction admitted | left, 5 cols | 5 / 7 (text / table) | 1 | medium |
| 3 | `#stages` | walk four stages, each ends in a file | left, 6 cols | 4 / 8 (index / artefact) | 1, chips then panel | medium |
| 4 | `#bench` | operate grouping and nested corners on a real screen | right over the instrument | 7 / 5 (screen / controls) | 1, screen first | high |
| 5 | `#score` | score a page by pressing its signals; name the three gates | left, narrow | 7 / 5 (instrument / gates) | 1 | high |
| 6 | `#index` | the rest of the site as a book index | indented, 3 cols in | 3 / 9 | 1 | low |
| 7 | `#install` | two lines, on the ink band | centred | 1 | 1 | low |

Rhythm: heading left-wide → left-narrow → left + artefact → right → left-narrow → indented → centred. No three consecutive bands share heading position and density.

## 5. Tokens

| Token | Value | Why |
| --- | --- | --- |
| `--paper` | `#F2EEE4` | warm off-white paper, not beige-cream |
| `--paper-2` | `#E9E3D3` | tint block for gate column, table heads |
| `--ink` | `#191712` | deep ink, warm, not black |
| `--ink-2` | `#4E4A41` | body secondary, 7.4:1 |
| `--ink-3` | `#6C6659` | running heads and captions, ≥4.5:1 |
| `--rule` | `#D6CFBE` | hairline |
| `--mark` | `#A9401F` | correction vermilion, the only accent |
| `--deep` | `#191712` | the ink band (install) |
| type | serif display / sans body / mono metadata | Noto Serif KR (Regular only, size carries the weight) + Pretendard |
| scale | 11 / 12.5 / 15 / 17 / clamp 25–39 / clamp 40–72 | display = 4.2× body at 1280 |
| measure | 60ch body, 18ch display | print measure |
| spacing | 4 · 8 · 14 · 22 · 36 · 64 · 92 | group gap ≥ 2× inner gap |
| radii | 2px on controls only | paper has corners; instruments have 2px |
| motion | 160–260 ms, one ease; data settles, nothing bounces | named: *calibrating, not performing* |

## 6. Signature

1. **The stage table** in the first viewport: a hairline print table of the four stages and the gate column, not four cards.
2. **The dimension line**: the grouping instrument reads its own gap from the DOM and draws a measured bar with end ticks — a spec drawing on paper.
3. **The running head + folio**: each band opens on a rule carrying the book title left and the section right; a fixed vertical folio in the outer margin follows the scroll on wide screens.
4. **The correction colour**: vermilion is used only for a measured value that changed, the pressed signal, the threshold mark, and one admission in band 2.

## 7. Copy rules

- Korean: `-습니다` 담백체, a number where a sentence would boast, no exclamation, no second person hype.
- Banned: the four default tells (eyebrow above a heading, italic word in a heading, decorative 01/02/03, arrow on a button or link), the generic lexicon, "지금 시작하세요", "완벽한", "손쉽게".
- The running head on each band is print furniture (book title / section, on a rule), not an eyebrow over a title; no band gets a coloured kicker.
- Every number on the page is either measured in the browser or cited to a file in the repo.
