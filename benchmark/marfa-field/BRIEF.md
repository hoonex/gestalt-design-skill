# MARFA FIELD — Design Brief (Gestalt Pipeline)

## Phase 1 — Distill & Cut
- **Audience & visceral goal:** Sound artists, architects, experimental musicians, and cultural travelers deciding whether to fly to West Texas for a 400-person listening gathering. Within 2 seconds they must feel the high-altitude hush of Chihuahuan twilight—monumental concrete, desert horizon, and physical acoustic space—and be pulled to audition the pavilions and reserve a pass.
- **Ruthless cut list:** Cut marketing feature cards, fake metrics, testimonials, generic "about" copy, decorative badges/eyebrows, and bloated FAQ. Keep 5 focused bands: (1) Full-bleed Dusk Horizon & Soundfield Hero, (2) Four Architectural Pavilions acoustic drafting plate, (3) Filterable 3-Day Program Concert Ledger with live Web Audio synthesis, (4) Three-Tier Pass Archive & interactive reservation modal, (5) Desert Field Notes & Logistics footer.
- **Voice & real copy:** Dry, architectural, factual. Real dates (October 16–18, 2026), coordinates (30.3095° N, 104.0206° W, 4,685 ft), 4 pavilions, 10 artists/sessions, 3 pass tiers ($380 / $195 / $720), ELP 3-hour drive, 42°F nights, strict no-phone/no-flash policy, `desk@marfafield.org`.

## Phase 2 — The Big Visual Idea
- **Sensory world:** Board-formed Chinati concrete; astronomical twilight cobalt over the Davis Mountains; cracked alkali caliche earth; 9.4s subterranean cistern decay; 16 open-air perimeter speakers at dusk; blind-debossed 180g double-LP sleeves; oxidized iron desert strata; quadraphonic magnetic tape hiss; architectural acoustic section drawings; 42°F raw wool stillness.
- **Big Idea:** A West Texas dusk light-and-sound installation framed as a monumental exhibition poster—where edge-to-edge condensed letterforms anchor directly onto a live, pointer- and audio-reactive acoustic horizon canvas, then cut sharply to a sun-bleached caliche architectural drafting plate and a hairline nocturnal concert ledger.
- **3 non-web precedents:**
  1. *Donald Judd / Chinati Foundation Marfa posters* — monumental scale jump, flush-edge architectural proportion, zero ornament.
  2. *James Turrell Twilight Skyspace* — deep zenith indigo transitioning into luminous cadmium-amber horizon light as physical space.
  3. *ECM Records & Swiss concert ledgers / acoustic section plates* — borderless hairline tabular schedules paired with drafted architectural sound-reflection diagrams.

## Phase 3 — Three Radically Different Aesthetic Worlds

### Direction A — Twilight Aperture (Selected Base)
- **Concept:** Basalt dusk cinema meeting a luminous Davis Mountains acoustic horizon Canvas, broken mid-page by a stark sun-bleached caliche architectural plate.
- **Wireframes:**
```
DESKTOP 1440x900                       MOBILE 390x844
+----------------------------------+   +------------------+
| Marfa Field  Pavilions Program Pass| | Marfa Field Pass |
|                                  |   |                  |
| [LIVING DUSK HORIZON + ACOUSTIC  |   | [DUSK HORIZON    |
|  INTERFERENCE CANVAS — DAVIS MTS]|   |  SOUNDFIELD      |
|                                  |   |  CANVAS]         |
|  MARFA FIELD                     |   | MARFA            |
|  (monumental 15vw condensed)     |   | FIELD            |
|  Oct 16–18, 2026  [Listen][Pass] |   | Oct 16–18, 2026  |
+----------------------------------+   | [Listen] [Pass]  |
                                       +------------------+
```
- **Type:** `Big Shoulders Display` (800/900, 9×–10× hero scale, tight 0.84 leading) + `DM Sans` (400/500 body) + `IBM Plex Mono` (only for true acoustic specs/coordinates/times).
- **Palette:** Ground `#0B0C10`, Surface `#14161D`, Caliche Plate `#EAE4D7`, Ink `#F3EFE6` / `#131312`, Muted `#9A968E`, Accent `#E55A2B` (cadmium dusk), Horizon Cobalt `#1F356E`.
- **Signature craft:** Real-time Canvas 2D perspective sound-horizon & standing-wave field driven by pointer + live Web Audio API pavilion acoustics synthesizer (4 distinct harmonic/reverb room models).

### Direction B — Caliche Monograph
- **Concept:** Blinding daylight West Texas alkali poster (`#EFECE4` ground, `#111110` ink, `#153CEB` cobalt blocks) using `Instrument Serif` + `Hanken Grotesk`, exposed 12-column blueprint rules, and an interactive cobalt topographic SVG map.

### Direction C — Railhouse Rack
- **Concept:** Brushed dark anodized-aluminum modular console (`#1B1E1B` ground, `#F0A52B` phosphor amber, `#D93829` patch red) using `Syne` + `Space Mono`, rotary channel dials per pavilion, and a live Lissajous phase oscilloscope.

## Phase 4 — Hostile Critique & Decision
- **Critique B:** Risks slipping into the reflexive "cream paper + serif" anti-slop uniform; static daylight misses the nocturnal magic of dusk/late-night desert listening.
- **Critique C:** Fails the Swap Test slightly toward a Eurorack plugin site; loses the monumental architectural calm of Marfa concrete and open desert.
- **Critique A:** Wins the Bookmark Test decisively *if* pushed past "clean dark hero" into raw poster-scale drama: massive `MARFA FIELD` typography integrated directly with a rich, grainy, luminous Turrell twilight Canvas + grafting Direction B's sun-bleached caliche architectural drafting plate as Band 2 so the scroll rhythm shocks between dusk night and stark mineral paper.
- **Commit:** Build **Direction A (Twilight Aperture)** + grafted **Caliche Architectural Plate** from B. Spend audacity on (1) the monumental dusk-horizon poster hero + live Web Audio soundfield Canvas and (2) the full-bleed mineral-light acoustic cross-section pavilion explorer; keep the 3-day ledger, pass archive, and field notes razor-clean and restrained.

## Phase 6 — Pass 1 → Pass 2 Visual Critique & Chanel Pass Log
- **Pass 1 findings (Playwright + `slop-lint`):**
  1. *JS initialization bug:* `heroAudioBtn` TDZ error prevented `renderProgram()` from executing, leaving the 10-session concert ledger unrendered.
  2. *Hero fold framing (`1440×900`):* `min-height: 680px` overrode `100svh`, letting Band 2 bleed 220px into the first viewport instead of framing the twilight poster full-bleed.
  3. *Mobile header wrapping (`390×844`):* `MARFA FIELD` and `Reserve Pass` wrapped onto two lines in the top bar; coordinates wrapped an orphan `W`.
  4. *Lint tell (`mono_micro_labels: 27`):* Small monospace labels triggered 1 AI-tell finding.
- **Pass 2 creative push & fixes:**
  - Locked hero to `min-height: clamp(720px, 100svh, 960px)` and scaled `MARFA FIELD` display type to `18.8vw` (`16.92×` body ratio) so the full `1440×900` viewport reads as a single edge-to-edge West Texas twilight installation poster.
  - Boosted Canvas 2D luminance on the Turrell dusk horizon, Davis Mountains ridge silhouettes, concentric sky phase rings, 16-speaker perimeter posts, and foreground perspective acoustic wave lattice.
  - Fixed DOM declaration order so all 10 commissioned sessions render and expand cleanly with live Web Audio API pavilion-mode synthesis; refined mobile navbar to single-line flush layout; converted UI micro-labels to clean tabular `DM Sans` (`tellScore: 0`).
- **Chanel Pass cut:** Removed the 4 redundant descriptive sub-lines beneath the upper-hero datum strip (`October 16–18, 2026`, `Marfa, Texas (4,685 ft)`, `30.3095° N, 104.0206° W`, `400 Passes Only`), opening clean astronomical twilight sky above the Davis Mountains and eliminating repetition with the hero statement.
- **Final verification (`pass2`):** `tellScore: 0`, `tellCount: 0`, `findings: {}`, `0` JS errors, `0` contrast failures, `0` overflow (`1440px` & `390px`), `0` targets `< 24px`, `0` layout transitions.
