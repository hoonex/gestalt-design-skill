# Gestalt Design Skill (v2)

**Art-direct AI coding agents so their UI looks made by a senior human studio — not an AI template, and not a sterile "clean unslop" wireframe.**

100% open-source · Plain Markdown (`~8.9 KB`, down from 55 KB in v1) · Bundled Playwright render + 2026 AI-tell linter · MIT licensed.

[English](README.md) · [한국어](i18n/ko/README.md) · [Read SKILL.md (EN)](skills/gestalt-design/SKILL.md) · [SKILL.ko.md (KR)](skills/gestalt-design/SKILL.ko.md) · [Benchmarks](#benchmarks)

---

![MARFA FIELD controlled A/B comparison: without skill (blind score 4.4/10, 12 AI-tell score) vs with gestalt-design v2 (blind score 8.1/10, 0 AI-tell score), pure open-source HTML/CSS/Canvas/Web Audio.](assets/v2-marfa-comparison.png)

## Why v2 exists

On Contra Labs' **Frontier Design Benchmark** (November 2026), Variant's **Gestalt** model scored almost identically to Claude on the 35-item usability & craft rubric (`83` vs `84`), yet won **89% of blind designer votes** (`1,928 Elo`). Cleanliness and checklists were never the gap — **creative direction, visual focal points, editorial pacing, and zero AI tells** were.

v1 of this repo (`skills/gestalt-ui-review/`, 55 KB + 90 KB references) suffered from three common traps:
1. **Context bloat (~35,000 tokens):** Models burned context following academic psychology citations and 6 bureaucratic docs instead of designing.
2. **The "Merely Clean" / Anti-Slop Uniform Trap:** Banning purple gradients accidentally steered outputs toward a new AI uniform (cream paper + hairline rules + timid editorial layouts).
3. **No creative audacity engine:** Removing slop alone leaves a tidy, forgettable page.

**v2 (`skills/gestalt-design/SKILL.md`)** cuts the core skill down to **~8.9 KB** and shifts the center of gravity to a 6-phase Gestalt-inspired creative pipeline + mandatory Playwright visual self-critique loop:

1. **Distill & cut filler** — Strip habitual templates (fake stats, 3-card grids, logo walls, bloated FAQs); write real domain copy first.
2. **Find the Big Visual Idea** — Pull visual grammar from outside the web (exhibition posters, architectural monographs, hardware faceplates, vinyl sleeves, timetables).
3. **Explore 3 radically different aesthetic worlds** — Diverge across chromatic polarity, hero visual medium, grid/scale drama, pacing, and signature interaction.
4. **Hostile critique & the Bookmark Test** — Explicitly fail "merely clean" drafts; spend extreme boldness in 1–2 signature moves.
5. **Build with visual tension & open-source craft** — Monumental typography (`5×–10×` scale where earned), high-craft procedural Canvas 2D / SVG / Web Audio centerpieces (or art-directed imagery), borderless editorial indexes, and hard accessibility floors.
6. **Render → Lint → Eyes-on-Pixels → Chanel Pass** — Capture `1440×900` and `390×844` via `scripts/render.mjs`, run deterministic `scripts/slop-lint.mjs`, inspect the PNGs directly, push visual drama further if timid, remove the weakest decorative element, and re-render (minimum 2 passes).

---

## Install (15 seconds)

### Claude Code / Antigravity / Codex / Cursor
Copy `skills/gestalt-design/` (and `scripts/` for the render + lint loop) into your project or global skills directory:

```bash
git clone --depth 1 https://github.com/hoonex/gestalt-design-skill /tmp/gds
mkdir -p .claude/skills
cp -r /tmp/gds/skills/gestalt-design .claude/skills/
```

For Korean-first workflows, you can use [`skills/gestalt-design/SKILL.ko.md`](skills/gestalt-design/SKILL.ko.md).

### Optional (strongly recommended): Visual Render & AI-Tell Linter
Requires Node.js 18+ and Chrome/Edge (or Chromium via Playwright):

```bash
npm install
node scripts/render.mjs path/to/index.html shots/pass1
node scripts/slop-lint.mjs path/to/index.html
```

What `scripts/slop-lint.mjs` checks on the **rendered DOM** (desktop `1440×900` + mobile `390×844`):
- **2026 Frontier AI tells:** tracked ALL-CAPS eyebrows above headings, single italic/serif accent words in headlines, `→`/`↗` arrows on buttons/links, decorative `01/02/03` section numbers, repeated 3+ card grids, blurred hero glow blobs, gratuitous monospace micro-labels, purple/indigo gradients, emoji UI icons, invented social proof (`10,000+`, `4.9/5`), and EN/KO buzzword copy.
- **Anti-slop uniform guard:** flags reflexive cream+serif defaults when misapplied.
- **Hard craft floors:** WCAG contrast (`4.5:1` body / `3:1` large), interactive targets `< 24px`, horizontal overflow at `1440px` and `390px`, and transitions on layout properties (`width`, `height`, `all`, etc.).

---

## Benchmarks

Both benchmarks ran on the **same model**, **same brief**, with **isolated fresh subagents** per arm, zero paid image APIs (100% open-source self-contained HTML/CSS/JS/Canvas/SVG), and **anonymized blind scoring** by a separate Senior Creative Director judge.

### 1. High-Concept Creative Brief — *MARFA FIELD* (English, Spatial Sound & Architecture Festival)
Files: [`benchmark/marfa-field/`](benchmark/marfa-field/) (`brief.md`, `baseline.html`, `with-v2-skill.html`, `BRIEF.md`)

| Metric | Without skill (Baseline) | **With `gestalt-design` v2** |
| :--- | ---: | ---: |
| **Blind Creative Director score (10-pt avg)** | 4.4 / 10 | **8.1 / 10 (+84%)** |
| Creative audacity / Bookmark factor | 3.5 / 10 | **8.0 / 10** |
| Anti-template originality | 3.0 / 10 | **8.5 / 10** |
| `slop-lint` AI-Tell score (count) | 12 (8 tells · 204 mono labels) | **0 (0 tells)** |
| WCAG contrast fails / targets < 24px | 20 / 6 | **0 / 0** |
| Layout-property transitions | 11 | **0** |
| Display-to-body ratio | 8.20× (`Inter`) | **16.92× (`Big Shoulders Display`)** |

### 2. Utility & Interactive Product Brief — *Mokyo Press* (Korean, Risograph Print Studio + Live Quote/Overprint Workbench)
Files: [`benchmark/mokyo-press/`](benchmark/mokyo-press/) (`brief.md`, `baseline.html`, `v1-old-skill.html`, `v2-new-skill.html`, `BRIEF.md`)

| Metric | Baseline | v1 (`gestalt-ui-review`, 55 KB) | **v2 (`gestalt-design`, 8.9 KB)** |
| :--- | ---: | ---: | ---: |
| **Blind Principal Designer score (60-pt)** | 30 / 60 | 48 / 60 | **52 / 60 (1st)** |
| First-viewport fold quality (PC + MO) | 5 / 10 | 6 / 10 (clipped) | **9 / 10 (complete)** |
| `slop-lint` AI-Tell score | 9 (6 tells) | 1 (31 mono labels) | **0 (0 tells)** |
| WCAG contrast fails / targets < 24px | 22 / 2 | 0 / 0 | **0 / 0** |
| Artifact overhead / build time | 1 file (~2m 40s) | 7 files (~7m 30s) | **2 files (~4m 40s)** |

---

## Honest Limits (How to Close the Last 20% Open-Source)

Blind jury evaluation places pure-code `gestalt-design` v2 at roughly **75–80% of top boutique human studios / Gestalt AI**. The remaining ~20% gap is physical **materiality** (authentic 35mm photography, real surface textures, art-directed product stills) that procedural Canvas/SVG alone cannot replace. Pairing this skill with an open-source image generator (e.g., FLUX / SDXL prompted directly from `design/BRIEF.md` palette & framing tokens) or real brand photography closes most of that remaining gap.

---

## Repository Structure

```text
skills/
  gestalt-design/
    SKILL.md             # Primary v2 skill (~8.9 KB, English)
    SKILL.ko.md          # Primary v2 skill (Korean)
  gestalt-ui-review/     # Legacy v1 skill (kept for backward compatibility)
scripts/
  render.mjs             # Playwright desktop (1440) + mobile (390) screenshot capture
  slop-lint.mjs          # Deterministic 2026 AI-tell + a11y/layout-transition linter
  audit.mjs              # Legacy v1 static HTML auditor
benchmark/
  marfa-field/           # v2 English high-concept A/B benchmark + blind eval
  mokyo-press/           # v2 Korean 3-arm (Baseline vs v1 vs v2) benchmark
recipes/                 # Optional micro-interaction & optical CSS recipes
```

## License

MIT — see [LICENSE](LICENSE).
