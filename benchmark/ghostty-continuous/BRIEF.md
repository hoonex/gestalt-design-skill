# Ghostty — Gestalt v3.0 Continuous Scroll Design Brief

## Phase 1 — Story First & Filler Cut
- **Audience & visceral arc:** Systems engineers, macOS/Linux developers, and tooling obsessives who refuse the terminal trilemma (pick two: fast, feature-rich, platform-native). They arrive in calm daylight looking at a genuinely native macOS Ghostty window, scroll *into* its optical architecture as the studio dims to inspect the exploded Swift/AppKit + `libghostty` Zig + Metal/OpenGL strata, stress-test its live 120Hz dual-thread PTY/GPU frame pacing + Terminal Inspector under real load, verify plain-text zero-config ergonomics, and copy an install command (`brew`, `pacman`, Copr, Nix).
- **Substance first:** Concrete architecture (`libghostty` C ABI, Zig multi-threaded PTY I/O, Metal/OpenGL rasterization, Swift/AppKit on macOS 13+, GTK 4/libadwaita on Linux, Kitty Graphics & Keyboard protocols, built-in Terminal Inspector, `~/.config/ghostty/config`, MIT license by Mitchell Hashimoto at `ghostty.org`).
- **Ruthless cut list:** Zero 3-card feature grids, zero logo walls, zero fake benchmarks/stars, zero theme/font/padding toolbar gimmicks, zero "How it works 1-2-3" steps, zero testimonials, zero AI buzzwords.

## Phase 2 — One Continuous Visual World
- **Big Visual Concept:** One persistent, machined Ghostty terminal instrument floats in a continuous studio light field — sealed in bright anodized daylight at arrival, pivoting into a 3D exploded architectural cutaway (`Swift/AppKit` · `libghostty` Zig · `Metal/OpenGL`) as the studio dims, closing into a live 120Hz dual-thread GPU/PTY oscilloscope & Terminal Inspector under load, and returning to crisp daylight beside plain-text config and package installs.
- **Spatial & Chromatic Continuity Plan:**
  - *Continuous substrate:* A fixed full-viewport `<canvas>` renders fine optical studio lighting, subtle architectural perspective reticle, and smooth OKLCH luminance/hue evolution coupled directly to scroll progress `p ∈ [0, 1]` (zero hard striped seams).
  - *Persistent object:* Inside one `position: sticky; top: 0; height: 100svh` theatrical stage (wrapped in a `460vh` scroll runway on desktop; responsive continuous flow on mobile), a single Canvas 2D + crisp DOM-anchored Ghostty terminal instrument continuously morphs via piecewise `smoothstep` curves across 5 scroll beats.
- **3 Non-Web Precedents:**
  1. *Leica M-series optical cross-section manual* — floating exploded strata aligned along precision datum pins with quiet technical callouts.
  2. *Tektronix phosphor/digital bench oscilloscope* — dual-channel live trace cadence (`8.33 ms` GPU vs bursty PTY I/O) with direct hardware throttle manipulation.
  3. *Dieter Rams / Braun studio product monograph* — high-key anodized platinum daylight framing a dark machined instrument with surgical typographic hierarchy.

## Phase 3 — Three Radically Different Spatial Worlds
### Direction A — Anodized Optical Cutaway (Daylight → Obsidian Chamber → Daylight)
- **Arc:** Starts in high-key platinum studio daylight with an intact native macOS Ghostty frame; scrolls *into* the terminal aperture as ambient OKLCH lighting dims cleanly to deep optical obsidian for the exploded 3-layer cutaway and live 120Hz oscilloscope; lifts back to crisp daylight for `~/.config/ghostty/config` and install commands.
- **Scroll Storyboard:** `p=0.0` Sealed native macOS Ghostty window + Quick Terminal split in bright platinum studio (`oklch(0.955 0.005 250)`); `p=0.25–0.33` Obsidian bench (`oklch(0.13 0.014 255)`) with 3D isometric exploded strata (AppKit/GTK4 · `libghostty` Zig · Metal/OpenGL); `p=0.50–0.66` Live dual-thread 120Hz GPU/PTY waveform field + Terminal Inspector packet stream with tactile PTY Load Throttle; `p=0.75` `libghostty` C-ABI & Kitty protocol + plain-text config plate; `p=1.0` Daylight return (`oklch(0.955 0.005 250)`) with resting terminal + copyable install deck.
- **Wireframe (1440×900 / 390×844):** Desktop: sticky 12-col split — left 5 cols monumental display + concise narrative beat, right 7 cols persistent morphing Ghostty instrument. Mobile: clean continuous vertical chapters over the live OKLCH canvas with crisp full-width canvas stages.
- **Typography:** `Bricolage Grotesque` (700/800 display, `clamp(3rem, 5.6vw, 5.2rem)`, `0.90` leading) + `DM Sans` (body `16–18px`) + `JetBrains Mono` (`14px+` strictly for genuine code/commands/escape sequences).
- **Chromatic Progression (OKLCH):** Platinum studio `oklch(0.955 0.005 250)` → Optical obsidian `oklch(0.13 0.014 255)` → Instrument slate `oklch(0.145 0.018 242)` → Graphite bench `oklch(0.165 0.012 248)` → Daylight finish `oklch(0.955 0.005 250)`; accents: Zig Signal Amber `#F5A623`, Metal Optical Ice `#7CC4FA`.

### Direction B — Monolithic Blueprint Lithograph (Darkroom Drafting Paper Only)
- **Arc:** Entire experience stays in dark Prussian blueprint indigo (`#0C1829`) with an orthographic architectural line-drawing of Ghostty zooming in flat 2D CAD elevation from full window to glyph subpixel grid.
- **Scroll Storyboard:** `p=0.0` Full window elevation; `p=0.33` Horizontal rail panning across AppKit/Zig/Metal schematics; `p=0.66` Vector raster grid zoom; `p=1.0` Spec table + install strip.
- **Typography:** `Syne` (800 display) + `IBM Plex Sans` + `IBM Plex Mono`.

### Direction C — Swiss Typographic Aperture (Editorial Ink-on-Paper)
- **Arc:** Giant kinetic Swiss typography (`Big Shoulders Display`) masks a real-time Metal glyph shader via `clip-path` aperture expansion that opens into a full-bleed dark terminal demo and collapses back into a typographic poster colophon.
- **Scroll Storyboard:** `p=0.0` Oversized wordmark aperture; `p=0.33` Full-bleed terminal canvas; `p=0.66` Inspector overlay; `p=1.0` Poster install colophon.
- **Typography:** `Big Shoulders Display` (900) + `Hanken Grotesk`.

## Phase 4 — Hostile Critique & Decision
- **Stacked-Box Trap:** Direction B risks reading like horizontal CAD slides; Direction C's typography-mask novelty risks hiding Ghostty's genuine native macOS/Linux window fidelity at `p=0.0` (failing the "what it is" clarity test). Direction A puts the unmistakable native Ghostty instrument center-stage immediately and morphs that *single* object continuously through one atmospheric light arc with zero hard seams.
- **Merely Clean & Swap Tests:** Direction A's 3D exploded Zig/`libghostty`/Metal strata + interactive live 120Hz PTY/GPU oscilloscope + Terminal Inspector could ONLY belong to Ghostty; no generic SaaS copy can survive on it.
- **Contrast Discipline:** Light↔dark OKLCH transitions complete strictly inside narrow dead-zones (`p=0.11–0.17` and `p=0.83–0.89`) so every readable beat (`p=0.00, 0.25, 0.50, 0.75, 1.00`) sits on stable high-contrast ground (`≥ 11:1`).
- **Commitment:** Build **Direction A (Anodized Optical Cutaway)** — signature audacity spent exclusively on (1) the persistent scroll-morphing Canvas 2D Ghostty instrument across 5 beats + interactive PTY load throttle, and (2) monumental `Bricolage Grotesque` typography over an OKLCH-interpolated optical studio.

## Phase 6 — Pass 1 → Pass 2 Scroll-Keyframe Critique Log
- **Pass 1 audit (`p00`, `p25`, `p50`, `p75`, `p100` + mobile + `slop-lint`):**
  1. `p25` (Desktop): Right-side 3D stratum leader labels overlapped the exploded plates and clipped at the right canvas edge; `libghostty.a` in the middle amber plate was partially occluded by the top shell plate.
  2. `p00` & `p75` (Desktop): Long terminal lines (`zig build -Doptimize=ReleaseFast`, `keybind`, `ghostty_surface_new`) kissed or clipped against the internal vertical split divider.
  3. Mobile `p00`/`p100`: Hiding `.hero-meta` left excess blank space above the `p00` terminal; long mobile install lines touched the right bezel.
  4. `slop-lint`: `tellScore: 0`, `tellCount: 0`, but `lowContrastSamples: 1` (inactive Beat 2 `.throttle-readout` remained `visibility: visible` inside `opacity: 0` container on light `p00` ground).
- **Pass 2 fixes & Chanel cut:**
  - **Chanel cut:** Removed duplicated 5-item bottom chapter navigation buttons (redundant with the top header nav), leaving a minimal optical progress hairline + active chapter title + quiet scroll cue.
  - **Spatial/visual fixes:** Shifted 3D exploded assembly left (`cx=0.37w`, `pw≤356px`, `sep=114px`) with a dedicated right callout column (`zero collision/clipping`) and repositioned `libghostty.a` into open amber space; added pane clipping + clean line wrapping in `p00`/`p75` and mobile strings; added phosphor trace fills + live leading dots on the 120Hz oscilloscope and a subtle diagonal glass sheen on the native bezel; set `visibility: hidden` on inactive beats and polarity-aware `--amber-bright`/`--ice-bright` tokens.
- **Pass 2 verification:** All 8 keyframes clean (`zero overlap/clipping`); `slop-lint`: **`tellScore: 0`**, **`tellCount: 0`**, **`lowContrastSamples: 0`**, **`targetsUnder24px: 0`**, **`layoutTransitions: 0`**, **`desktopOverflow: false`**, **`mobileOverflow: false`**, **`stickyBrokenByOverflowHidden: false`**, `displayRatio: 4.86`.
