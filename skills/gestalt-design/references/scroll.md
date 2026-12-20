# Scroll narratives

First decide which change the reader should understand and what must stay recognizable. A long article can use ordinary flow throughout. A transformation may need a shared visual anchor. A sequence of discrete chapters may benefit from a deliberate cut.

## Build

- Sketch the important states of the subject and what reading or action each enables. Pick transitions that explain the change. Use the user's medium and assets. Reserve expensive rendering for detail that benefits from it.
- Preserve native scroll, touch, keyboard navigation, deep links and the ability to reverse direction. Keep essential copy in readable flow. Avoid crossfading two legible paragraphs or drawing two interfaces on top of one another. If the effect depends on a pinned panel, inspect its nearest scrolling ancestor and available height, especially in landscape.
- For a scrubbed scene, map progress to the relevant section. Recompute bounds after resizing and font or asset loads. Where smoothing helps, stop scheduling frames once the picture settles. Keep the end state reachable on a short screen.
- With reduced motion or unavailable graphics, retain the explanation and primary action in a readable still or sequence. A frozen opening frame can omit the point of the story.

## Inspect

Run the bundled checker with `--scroll` for a document scroller. It samples start, end and intermediate positions at both widths. Define additional `scroll` steps near important handoffs or to test going back. For nested scrolling or a custom timeline, use the real control in a project test.

Stop just before, during and just after a transition. Check whether both captions compete, the subject obscures the action, a sticky stage detaches or a background changes text contrast. Repeat with reduced motion. Compare a real scroll to any deterministic seek hook. A scripted keyframe alone cannot prove interaction quality, canvas legibility or smoothness.
