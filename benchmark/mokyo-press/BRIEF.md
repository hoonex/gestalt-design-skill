# Design Brief — 을지로 목요인쇄소 (Mokyo Press)

## Phase 1 — Read the Brief Like a Designer
- **Visitor & one job:** Independent publishers, curators, indie bands, and designers printing 50–500 copies of posters, zines, or postcards. Single verb: **preview a 1–3 spot-ink overprint on real paper, verify price & pickup date, and submit print specs.**
- **Content inventory (in priority order):**
  1. Slim studio header (`목요인쇄소`, section jumps, `접수 요청`).
  2. Hero + Live Overprint Proof & Quote Workbench (format, 1–3 drums, 6 inks, 3 papers, 50–500 copies, live KRW total, pickup schedule, overprint preview).
  3. 6 Ink Drums + Clickable Overprint Pairings + 3 Paper Stocks comparison.
  4. Weekly Print Schedule (화·수 교정 / 목·금 본쇄 / 토 픽업) + File Prep Specs (PDF, 300dpi, 흑백 분판, 사방 여백 5mm).
  5. Euljiro 4F Studio Info (`서울 중구 을지로 157-2, 4층`, `print@mokyopress.kr`, `02-2274-0918`) + Pre-filled Quote & File Request Form.
- **Cut list:** No fake metrics strip, no client logos, no 1-2-3 "How it works" icon row, no testimonials, no FAQ accordion, no redundant closing CTA banner.
- **Non-negotiables:** Single self-contained `index.html`, authentic Korean copy (no needless English), zero horizontal overflow at `390px`–`1440px+`, WCAG AA contrast (`≥4.5:1`), `≥44px` touch targets, visible `:focus-visible`.

## Phase 2 — Subject's Physical World
- **Material inventory:** 2드럼 공판 인쇄기(Riso MZ/RZ), 콩기름 잉크 드럼, 마스터 제판지, 사방 5mm 물림 여백(gripper margin), 망점 스크린(halftone dot), 0.5mm 핀 어긋남(registration shift), 문켄 115g / 몽블랑 240g / 크라프트 120g 용지, 건조대, 재단기, 별색 겹침 테스트 시트, 작업지시서 전표, 을지로 4층 형광등 작업대.
- **Hero artifact:** A live physical **Risograph Overprint Proof Sheet** sitting on an Euljiro proofing table — switches aspect ratio and specimen artwork across A3 Poster / B4 Zine / A6 Postcard, shifts real paper surface tone, layers 1–3 translucent soy-ink halftone plates via `mix-blend-mode: multiply`, shows true 5mm crop marks, and includes a `0.5mm 핀 어긋남` toggle.
- **Non-web precedents:**
  1. *Riso Ink Overprint Color Chart (리소 별색 견본첩)* — flat saturated soy-ink overlaps on neutral paper where multiply intersections do the visual work.
  2. *Korean Pressroom Job Ticket (인쇄 작업지시서)* — crisp horizontal rules, tabular numerals, clear hierarchy between total price/pickup date and quiet spec labels without card borders.
  3. *Euljiro Independent Print Poster* — tight heavy Hangul grotesque display (`Pretendard` 900) with stark ink contrast on cool daylight stock (not warm cream + serif).

## Phase 3 — 3 Structurally Different Directions

### Direction A — 작업대 프루프 스튜디오 (Live Proofing Workbench)
- **Thesis:** The first screen *is* the 4th-floor proofing table — an asymmetric 7:5 workbench where the live overprint sheet dominates the left and drum/quote controls sit right beside it.
- **First-screen hero:** Cool pressroom ground (`#EFF2F6`), oversized tight Korean display headline top-left, immediately anchored by a 7:5 split: live paper proof canvas (left) + bounded ink/paper/quantity quote controller (right).
- **Wireframe:**
  - Desktop: `[ Nav ] / [ Big H1 (7) | Lead copy (5) ] / [ Live Paper Proof + Registration Toggle (7) | Controls + Live KRW + Pickup + CTA (5) ] / [ 4:8 Ink & Paper Library ] / [ 5:7 Schedule & File Specs ] / [ 5:7 Studio Info & Prefilled Form ]`
  - Mobile (390px): `[ Brand + CTA ] -> [ H1 ] -> [ Live Proof Sheet ] -> [ Controls + Quote ] -> [ Inks & Papers ] -> [ Schedule ] -> [ File Specs ] -> [ Contact & Form ]`
- **Typography:** `Pretendard` (900 display `68px` / 400–600 body `16px`, `4.25×` scale jump, `-0.04em` display tracking, `1.68` body line-height, `tabular-nums` for prices).
- **Palette:** ground `#EFF2F6`, surface `#FFFFFF`, surface-alt `#E2E8F0`, ink `#141923`, muted `#4B5565`, accent `#1F4E9E` (Federal Blue), plus the 6 real soy inks strictly in swatch/proof areas.
- **Signature move:** Live multiply-blended 1–3 ink halftone proof sheet with paper texture switching and a real `0.5mm 핀 어긋남` drum registration toggle.

### Direction B — 페더럴블루 리소 포스터 벽면 (Full-Bleed Ink Poster + Below-Fold Ticket)
- **Thesis:** Open with a full-bleed Federal Blue exhibition poster (`88vh`) celebrating ink physicality, then scroll into a centered 10-col job-ticket calculator.
- **First-screen hero:** Saturated `#1E4998` full-bleed field, giant white cropped Hangul headline + pink/sunflower halftone sunburst bleeding right, bottom-left jump CTA.
- **Wireframe:**
  - Desktop: `[ Full-bleed Blue Poster 88vh ] / [ Centered 10-col Estimator ] / [ 3-col Ink Grid ] / [ Full-width Schedule ] / [ Contact ]`
  - Mobile: `[ Tall Blue Poster ] -> [ Estimator ] -> [ Stacked Inks ] -> [ Schedule & Form ]`
- **Typography:** `Gothic A1` (900 display `84px`) + `Pretendard` (`16px`, `5.25×` ratio).
- **Palette:** ground `#1E4998` (hero) / `#F8F9FB` (body), surface `#FFFFFF`, ink `#121824`, muted `#505A6B`, accent `#E63E26`.
- **Signature move:** Full-viewport saturated blue poster bleed with cropped halftone art.

### Direction C — 을지로 견본첩 사이드 레일 (Sticky Studio Rail + 6×6 Overprint Matrix)
- **Thesis:** Structure the site like a spiral-bound Risograph sample book with a persistent 3-col left studio ledger and a 9-col right-hand interactive swatch canvas.
- **First-screen hero:** Fixed 280px left ledger (hours, address, sticky live quote) + right-hand clickable 6×6 two-ink overprint matrix loading directly into the quote.
- **Wireframe:**
  - Desktop: `[ Fixed Left Rail (3): Brand, Nav, Live Quote ] | [ Right Canvas (9): 6×6 Matrix -> Format/Paper Controls -> Schedule & Form ]`
  - Mobile: `[ Top Sticky Bar ] -> [ Condensed Matrix ] -> [ Controls ] -> [ Info & Form ]`
- **Typography:** `IBM Plex Sans KR` (700 display `54px` / 400 body `16px`, `3.38×` ratio).
- **Palette:** ground `#F4F5F3`, surface `#FFFFFF`, surface-alt `#E7EAE6`, ink `#191C1A`, muted `#525B55`, accent `#2A6B4A` (Hunter Green).
- **Signature move:** Clicking any cell of a 6×6 two-ink overlap matrix immediately configures the quote.

*(Divergence check: A, B, and C differ across grid geometry, hero visual strategy, density/whitespace, primary action placement, and interaction metaphor.)*

## Phase 4 — Hostile Critique & Commit
- **Swap test:** Direction B fails — a big blue poster + "scroll to tool" could be swapped onto any agency and forces print buyers to scroll before doing their one job. Direction C is domain-authentic but splits desktop attention across a narrow sidebar and collapses clumsily on 390px mobile, while a 6×6 grid lacks one dominant focal object. **Direction A passes the swap test** — the first viewport literally *is* a working Risograph proof sheet & press workbench.
- **Tell scan:** Avoid warm cream + serif uniform (using cool daylight pressroom `#EFF2F6` + crisp `Pretendard` grotesque), ban eyebrow labels, ban `01/02` section numbers, ban button arrows, ban monospace micro-chrome, ban nested cards. Keep ink swatch plate badges (`1`/`2`/`3`) at WCAG AA contrast (`#141923` on Sunflower & Fluorescent Pink; `#FFFFFF` on dark drums).
- **Single-boldness budget:** Spend boldness exclusively on the **live interactive Risograph Overprint Proof Workbench** in the first viewport. Keep all bands below quiet, disciplined, and scannable.
- **Commit:** **Direction A**, grafting Direction C's **clickable 2-ink/3-ink Overprint Pairing Presets** into the Ink & Paper section so users can jump straight to proven Euljiro ink combos.

## Phase 6 — Pass 1 → Pass 2 Visual Review & Chanel Log
- **Pass 1 findings (from rendered PNGs + `slop-lint`):**
  1. *Desktop fold cut-off & column imbalance:* At `1440×900`, the live KRW quote (`72,000원`), pickup date, and CTA sat below the fold and the right panel hung ~180px lower than the left proof stage.
  2. *Lint floor (`targetsUnder24px: 2`):* Inline `mailto:` and `tel:` links in the contact `<dl>` lacked a `44px` minimum target height.
  3. *Copy & micro-diagram polish:* Replaced Hanja typo (`실寸` → `실제 인쇄 크기`) and unnecessary English parenthetical (`배치(Batch)` → `묶음 인쇄`), expanded the 5mm margin SVG viewBox (`156` → `164`) for bottom label clearance, and replaced footer middot separators with clean flex-spaced spans.
  4. *Mobile fold & paper rows:* Compacted mobile hero spacing so the proof sheet, overlap legend, registration toggle, and top of the format selector all fit inside `390×844`; fixed `.paper-btn` mobile row flex alignment so paper descriptions stay single-line.
- **Chanel pass (removed weakest decoration):**
  - Stripped the fake 28px CSS graph-paper grid lines from `.proof-mat` (leaving a calm flat slate proofing surface `#DCE3EE` so the physical paper sheet and multiply-blended soy inks command the viewport) and removed the redundant `실제 바탕색 반영` micro-hint above the paper swatches.
- **Pass 2 verification:** `tellScore: 0`, `tellCount: 0`, `desktopOverflow: false`, `mobileOverflow: false`, `lowContrastSamples: 0`, `targetsUnder24px: 0`, `displayRatio: 3.87`, `errors: []`. Desktop fold shows the full proof sheet, controls, `72,000원` quote, and pickup date cleanly aligned; mobile fold frames the full proof sheet and controls cleanly with zero overflow.
