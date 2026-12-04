# Optical-link UI comparison

One pilot, two independent GPT-based implementations. Both received the same [brief](brief.txt); the treatment also received the Gestalt skill. [Baseline HTML](baseline.html) · [With skill HTML](with-skill.html) · [Post-review revision HTML](with-skill-revised.html) · [Treatment design notes](design-notes.md). Download HTML and open it in a browser. The apps are simulations, not deployed optical transmitters. No flash, camera, sign-in or real transfer.

## What changed

- **Baseline:** Familiar form-first layout. It preserved keyboard focus on the same action during send and receive. It stopped a send automatically if the user changed roles. The empty message disabled Start, but no explicit error appeared.
- **With skill:** The preview leads the composition, is labelled with the device role and loses decoration during active sending. It keeps the emitter in place, moves focus directly to Stop and back to Start, and puts focus on the message when it reports an empty-input error. It locks the receive role while sending rather than silently stopping the current action. That lock is a tradeoff, not necessarily better in every product.
- **Post-review revision:** The enlarged-text test exposed a bad tradeoff. The extra vertical space pushed Stop farther down the page than on the baseline. The revision made only the active Stop persistent at the bottom, with space reserved below the content; it did not move or resize the emitter. This is a separate manual iteration, **not** an untouched skill output.

## Browser evidence

Chromium. Both originals completed the same send → stop → receive → exact `테스트 123` task with keyboard activation. The treatment also passed explicit empty-error, receive cancellation and focus-handoff checks. No horizontal overflow and unchanged emitter geometry from idle to active in all eight narrow original fixtures. The CSS stress test doubled the root/base text size; it is not an OS font-size or a complete accessibility test.

How far below the **initial** 660px viewport the original Stop button ends (0 = entirely visible; original buttons are in normal document flow, so scrolling can reveal them):

| Width / text | Baseline | With skill | Revised |
| --- | ---: | ---: | ---: |
| 320 / normal | 10 px | 0 px | 0 px |
| 390 / normal | 0 px | 0 px | 0 px |
| 320 / enlarged | 461 px | 1,143 px | 0 px |
| 390 / enlarged | 319 px | 894 px | 0 px |

In the four revised fixtures Stop was fully in view and focused after activation, focus returned to Start on dismissal, and the emitter's document coordinates and size did not change. The preview itself can still require scrolling under enlarged text. The base layout and treatment differ in copy and control placement; this is one practical comparison, not a controlled user study, preference measurement, optical performance test or claim of general model superiority.

## Generation cost and reproducibility

| Arm | Pilot generation time | Pilot generation tokens | Separate Codex CLI attempt |
| --- | --- | --- | --- |
| Baseline | Not exposed | Not exposed | 6.372 s to startup failure; no completed turn |
| With skill | Not exposed | Not exposed | 6.367 s to startup failure; no completed turn |

The separate Codex CLI attempt could not initialize in a read-only environment. Startup duration is **not** generation latency, and unavailable token counts are **not** zero. For a measured rerun from a signed-in, working Codex CLI:

```sh
python3 benchmark/run-codex.py --model YOUR_MODEL --out ./benchmark-run
# For another pair with order reversed, use a new output folder and add --reverse.
```

This opt-in script makes two requests, captures wall time and the CLI's own per-turn usage, and saves outputs locally. Don't publish raw command logs without reviewing them. Inspect HTML before opening it. Hold model/effort, brief and settings constant; repeat both orders and report raw runs, model version, failures, input/output/cache tokens when provided, and median latency. Compare anonymized renders if other reviewers are available. The runner uses the current skill and playbook; the original pilot above predates the new playbook. No actual human preference study has been run.
