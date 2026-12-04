# Gestalt A/B treatment implementation notes

**Visual brief:** Someone opening an optical demo for the first time must identify whether the device is transmitting or receiving, what to do next, and whether the status represents a demo rather than a real connection. Compare idle, sending and stopped, and waiting/searching/decoded. Korean, one page, no hardware APIs, no motion or flashes; non-green accent.

## Concept-stage comparison (not rendered A/B measurements)

| Direction | Makes easier | Can obscure | Discriminating check |
|---|---|---|---|
| Conceptual reference: conventional tabbed form, then preview card and global status | Start with familiar edit-and-submit pattern | Status and emitter read like unrelated cards; visually competing chrome around active emitter | In matched idle/active snapshots, identify which optical area belongs to this role and where to stop |
| Direction 1: numbered optics worksheet with a shared measurement bay and role label next to the preview, one aligned action column | Attach the visible source/receiver to the role; preserve the physical feel without simulating transmission | Seeing both roles side by side in nav can imply concurrent control if selection is unclear | Check explicit label/pressed semantics and the role/Stop sequence without color; ensure source centering and Stop at 320px |
| Direction 2: editorial two-device sequence, sender and receiver as two facing device silhouettes in a guided procedure | Express two real participants and which way the signal travels | Two large screen shapes vie for attention, suggest both can be used at once, and push the first control below fold | Check whether a first-time viewer interprets which device is being controlled, and if Stop remains accessible during transmission |

**Selected:** Direction 1. Primary product-specific image is a static emitter/camera bay with faint instrument reticle, discrete role numbers, and a static capture label. Remove repeated generic cards and all animated status indicators. One light neutral sheet, one dark optical surface, and a cobalt action accent. In active sending the reticle disappears and the interface loses its blue without moving the emitter or hiding Stop. Receiver guide uses dashes vs. solid plus words, not hue alone.

**Craft judgment:** The experiment/figure labels and left-aligned hierarchy create a field-instrument editorial voice. The large plain optical surface supports that identity instead of relying on a hero gradient or decorative tags. This is design intent, not a measured preference.

**Limits:** The listener has only synthetic states; no real sender, camera, optical signal or transmission claim. No independent user trial or recreation of a proprietary model.

**Verification performed here:** A Node DOM-stub simulation passed empty-message error, starting/stopping send, role lock while sending, restoring focus targets, switching to receive, searching/canceling/decoding, and preserving sample text. A local Chromium wrapper was missing its executable, so this test did not render UI, verify geometry, or exercise physical keyboard input.
