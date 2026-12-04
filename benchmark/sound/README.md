# Sound archive paired holdout

[Open both prototypes](https://hoonex.github.io/gestalt-design-skill/compare/sound/) · [Recorded browser checks](actions.json)

> Build a small sound archive. Let visitors compare two recordings and recover when previews fail.

15 words, identical brief; two isolated GPT-6.2 Astra low Dot workers. A used the same stable skill plus a separate experimental screen-specific inspection of decorative marks. B had the brief only. Both used only locally generated audio. A spent 191 s from beginning visual research through final render; B 65 s from authoring through smoke QA. These are wall times with different review workloads, not model latency. Tokens unmeasured. The later seven-language rule clarification was not part of this run.

| View | A: Strike & decay | B: Roomtone |
| --- | --- | --- |
| First phone screen | Two aligned waveforms, a common 0–4 s axis and transport for both sounds. | Five-item archive and direct individual playback, then a listening bench; second card extends below the initial fold. |
| Failure and recovery | Visible names, traces and saved play position remain; retry advances from that position. | Both selections stay; retry starts the affected preview again. |
| Tradeoff | Less obvious full-catalogue browsing; controls prioritize like-for-like audition. | Simpler to browse and hear a sound without committing to the bench; different recordings have independent clocks. |

At 320 and 390 CSS px with Chromium touch, and 1280 with keyboard transport and recovery, both demos retained the selected pair and actual audio time advanced after retry. Fixture selection uses native select options in A; the main playback, seek and recovery controls were operated. No page errors, horizontal overflow or external requests in this run. The simulated failures are one-shot and do not prove recovery on broken devices. Real audio quality and screen-reader behavior were not tested.

The render comparison still differs with background colors, font family, shadows and decoration muted. A's A/B indicators and 0–4 ticks identify actual recording slots and time. B's playback triangles trigger audio; deleting the glyphs because they look familiar would not address comparison placement. A revised generic transport labels to show the chosen sounds and tightened the failure state. This is an exact output observation, not proof of taste, nor of causality across models. Different synthesized clips and different review workloads are confounds. No independent blind reviewer in this round.

A inspected an [annotated Audacity track](https://manual.audacityteam.org/man/audio_tracks.html) for shared time alignment and [Nathan Pieplow's bird sound visualization](https://earbirding.com/blog/specs/visualizing-sound) for distinguishing sound shapes; no referenced art or sound is included. Original amplitude envelopes derive from the played synthetic samples. Rough alternatives were diagrams, not equally built prototypes.

Run from a checkout with Python Playwright and its Chromium (or set `CHROMIUM`): `python benchmark/sound/check_paths.py`. Output and recreated screenshots go to a temporary directory.
