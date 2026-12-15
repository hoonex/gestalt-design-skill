# Ghostty — Design Brief (Gestalt v2.1)

## Phase 1 — Brief & Product Story
- **Audience & visceral goal:** Systems engineers, macOS/Linux developers, and tooling connoisseurs who live in their terminal. Within 2 seconds they must feel *precision, speed, and native craft* — and understand Ghostty breaks the terminal trilemma (fast, feature-rich, genuinely native) via a multi-threaded Zig core (`libghostty`) + Metal/OpenGL + Swift/AppKit & GTK 4, zero Electron. Single action: copy the install command or inspect the architecture.
- **Product story first:** (1) Why Ghostty exists — ending the "pick two" trade-off; (2) Architectural cutaway (`libghostty` C-ABI, native UI, GPU pipeline); (3) 120Hz non-blocking PTY I/O + Kitty Graphics/Keyboard + built-in Terminal Inspector; (4) Native macOS Quick Terminal/splits & Linux GTK 4 + plain-text `~/.config/ghostty/config`; (5) MIT open-source install (Homebrew, Arch, Fedora Copr, Nix).
- **Cut list:** Zero 3-card feature grids, zero fake metrics (`10x faster`, `50k stars`), zero testimonials, zero logo walls, zero theme-switcher widget gimmicks, zero eyebrows/badges/arrows.
- **Voice:** Direct, technical, Mitchell-Hashimoto-grade clarity. Real names, protocols, file paths, and OS primitives.

## Phase 2 — The Big Visual Idea
- **Sensory & material world:** Broadcast CRT phosphor blue; Sony PVM calibration scanlines; precision steel architectural scale rules; macOS bead-blasted aluminum titlebars; high-density VT100 escape manuals; sub-pixel LCD glyph matrices; oscilloscope frame-budget traces; risograph ultramarine exhibition posters; milled vernier caliper sliders; plain-text dotfiles on crisp bond paper.
- **The Big Idea:** *A monolithic Klein-cobalt Swiss/Dutch exhibition poster whose monumental cropped `GHOSTTY` typography frames a live 120Hz native macOS terminal window bisected by a physical, draggable Vermilion X-Ray Curtain that peels back Metal-rendered pixels to expose the Terminal Inspector's live VT escape sequences.*
- **3 non-web precedents:**
  1. **Wim Crouwel / Stedelijk Museum Exhibition Posters (1968):** Saturated full-bleed cobalt field + monumental edge-to-edge cropped display typography (`~10×` body scale) anchoring asymmetric blocks.
  2. **Tektronix 465B Oscilloscope & Broadcast Monitor Graticules:** Ultra-fine sub-pixel registration crosshairs, dual-trace live frame-budget telemetry, and crisp phosphor luminance without neon blur.
  3. **Architectural Monograph Section Cutaways (El Croquis):** Dramatic polarity flips between saturated poster plates, stark architectural chalk drafting spreads, and deep carbon technical bays — zero card clutter, pure hairline ledgers.

## Phase 3 — Three Aesthetic Worlds

### World A — Broadcast Phosphor Dark Plate
- **Concept:** Deep Prussian cobalt-slate dark room where every band is a calibrated broadcast monitor displaying terminal framebuffers.
- **Wireframe:** Desktop `1440×900`: left 5-col display stack + right 7-col dark monitor canvas; Mobile `390×844`: stacked title above canvas.
- **Type:** `Archivo Black` + `IBM Plex Sans` (`6×` ratio).
- **Palette:** `#0A1428` ground, `#12203E` surface, `#EEF3FA` ink, `#8FA3C8` muted, `#3B82F6` accent, `#FF5A36` signal.
- **Atmosphere & Centerpiece:** Radial phosphor vignette + scanline grain; static multi-pane terminal showcase.

### World B — Machined Aluminum Rangefinder (Daylight Industrial)
- **Concept:** Bead-blasted macOS unibody aluminum instrument faceplate with recessed graphite optical wells holding terminal views.
- **Wireframe:** Desktop `1440×900`: full-width top aluminum ruler + 4:8 split with recessed obsidian viewfinder; Mobile `390×844`: compact title + recessed viewport.
- **Type:** `Bricolage Grotesque` + `DM Sans` (`7×` ratio).
- **Palette:** `#E5E6E2` ground, `#14171D` well, `#111318` ink, `#505662` muted, `#E8451E` vermilion, `#1B49D4` cobalt.
- **Atmosphere & Centerpiece:** Brushed aluminum directional sheen + micro-noise; scroll-triggered Quick Terminal drop-down shutter.

### World C — Monolithic Cobalt Poster + Draggable X-Ray Terminal (SELECTED)
- **Concept:** Saturated Klein-cobalt exhibition poster (`#0D228A`) flooded with architectural depth and monumental cropped `GHOSTTY` typography, framing a live 120Hz native Ghostty terminal window split by a physical draggable Vermilion X-Ray Curtain revealing live VT escape sequences; alternating dramatically across stark architectural chalk (`#F4F5F1`), deep carbon (`#080C18`), and brushed silver (`#E3E6EC`) bands.
- **Wireframe (`1440×900`):**
  ```
  +----------------------------------------------------------+
  | Ghostty         Architecture  120Hz Lab  Config  Install |
  | G H O S T T Y  (monumental cropped display ~10x body)    |
  |                                                          |
  | [3-line value prop]   +--------------------------------+ |
  | [brew install CTA]    | [o][o][o]  zsh | nvim | rg     | |
  |                       |  GPU Pixels  || VT Escape Raw  | |
  |                       |  Kitty Img   || Cell Grid Hex  | |
  |                       +--------------[]----------------+ |
  +----------------------------------------------------------+
  ```
- **Wireframe (`390×844`):** Top compact bar -> full-width `GHOSTTY` lockup -> concise lead + install action -> full-bleed interactive Ghostty X-Ray window right in the fold.
- **Type:** `Syne` (700/800) monumental display anchors (`clamp(3.35rem, 13.4vw, 11.75rem)`, `~10×` body on desktop) + `IBM Plex Sans` (400/500/600) body & hairline ledgers + `JetBrains Mono` strictly inside real terminal output, config, and CLI commands.
- **Palette:** `#0D228A` cobalt ground, `#080C18` carbon bay, `#F4F5F1` chalk drafting plate, `#E3E6EC` brushed silver, `#F6F7FB` / `#0B1020` inks, `#FF4F2B` signal vermilion.
- **Atmosphere & Physical Interaction:** Multi-layered cobalt poster field (studio top-falloff gradient + procedural fine-grain noise + crisp orthographic registration lines — zero blur blobs); (1) **Draggable Vermilion X-Ray Curtain** across the live hero Ghostty Canvas; (2) **Draggable PTY Throughput Throttle** driving a live 120Hz dual-thread oscilloscope in Band 3; (3) Interactive `libghostty` 4-layer section cutaway in Band 2.

## Phase 4 — Hostile Critique & Commitment
- **World A killed:** Fails the Bookmark Test — another dark-navy developer page; too polite, risks blending into generic dark SaaS.
- **World B critiqued:** High tactile craft, fails Swap Test slightly (reads as audio hardware until copy is read). **Graft its machined aluminum band + tactile milled drag handle onto World C.**
- **World C passes Bookmark & Swap Tests:** The saturated Klein-cobalt poster flood with monumental `GHOSTTY` lockup and a live GPU-vs-Terminal-Inspector draggable X-Ray Curtain is unmistakably Ghostty and immediately screenshot-worthy.
- **Commitment:** Build **World C** with World B's brushed silver platform band and machined vermilion drag handle. Zero unjustified AI tells (no eyebrows, no italic accent words, no card grids, no arrows, no blur blobs).

## Phase 6 — Pass 1 → Pass 2 Critique & Chanel Pass Log
- **Pass 1 Pixel Critique (`pass1-desktop-fold`, `pass1-desktop-full`, `pass1-mobile-fold`):**
  1. Wide `Syne` 800 `GHOSTTY` pushed `.poster-register-note` off the right edge on desktop and clipped `Y` on `390px` mobile.
  2. Right half of the hero X-Ray Terminal Canvas (`Terminal Inspector VT`) rendered nearly empty on desktop because raw VT lines were drawn at `padX` (clipped left of the `54%` curtain).
  3. Mobile header wrapped `120Hz Lab` onto 2 lines at `390px`.
  4. Band 3 oscilloscope label `THREAD 02 — METAL / OPENGL RENDERER` collided with `8.33 ms CEILING (120Hz)`.
  5. Pass 1 `slop-lint`: `tellScore: 3` (`decorative_section_numbers: 3`, `mono_micro_labels: 12`).
- **Chanel Pass Cuts:**
  - Removed redundant `.poster-register-note` beside `GHOSTTY` so the monumental poster display owns full width cleanly.
  - Removed redundant `.win-mode-readout` ("Metal 120Hz / Inspector") from the macOS titlebar (already shown inside the viewport).
- **Pass 2 Elevation & Fixes:**
  - Calibrated `.hero-display` to `clamp(2.5rem, 10.2vw, 9.45rem)` (`9.18×` desktop ratio) + subtle Swiss `+` crop marks; zero clipping on desktop and mobile.
  - Rebuilt the Hero X-Ray Canvas so the Kitty Graphics Ghostty mascot straddles the `2px` vermilion X-ray beam (solid Metal raster left, vermilion UV wireframe right) cleanly above the lower-mounted milled grip, backed by a full-width live `VT ESCAPE STREAM` + `ACTIVE CELL & GPU BUDGET` histogram drawer.
  - Unified Band 2's 4 layer buttons into a single blueprint section cutaway connected by a continuous vertical signal conduit.
  - Right-aligned `8.33 ms CEILING (120Hz)` on Band 3's oscilloscope + added glowing phosphor leading-edge dots and non-overlapping labels.
  - Fixed `120Hz&nbsp;Lab` desktop spacing and single-line mobile nav; switched UI metadata from mono to tabular `IBM Plex Sans` and kept `=` inside `.cfg-val` spans.
- **Pass 2 Final Verification:** `tellScore: 0`, `tellCount: 0`, `findings: {}`, `desktopOverflow: false`, `mobileOverflow: false`, `lowContrastSamples: 0`, `targetsUnder24px: 0`, `layoutTransitions: 0`, `displayRatio: 9.18`, `0` console errors.
