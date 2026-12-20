# Gestalt Design

[Try the three interfaces](https://hoonex.github.io/gestalt-design-skill/) · [한국어](i18n/ko/README.md) · [Read the skill](skills/gestalt-design/SKILL.md) · [Write a browser check](skills/gestalt-design/references/check.md)

Gestalt helps a coding agent decide what a person should see together, what deserves attention and what should stay recognizable after an action. You choose what matters. The agent can explore the composition. A small browser program can enforce specific requirements across revisions.

<p>
  <a href="https://hoonex.github.io/gestalt-design-skill/#orbit"><img width="32%" alt="Orbit exhibition poster" src="previews/orbit.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#pulse"><img width="32%" alt="Pulse 8 drum machine" src="previews/pulse.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#pickup"><img width="32%" alt="Moran Florist pickup list" src="previews/pickup.png"></a>
</p>

Try turning the sculpture, composing a bar or handing over the right bouquet. **Brief & tests** shows the request behind each piece, a design decision and the checks you can run. The demos contain fictional content and work from local files.

## Use it on your project

> Use $gestalt-design to rebuild the event calendar from scratch. Keep the booking API and every date. It should feel like an independent cinema’s printed listings. People need to compare start times for the same film on a phone.

> Use $gestalt-design to fix the last time slot being hidden at 360px. Keep the existing colors and controls. Verify keyboard selection and show that the selected date survives the fix.

The first request leaves the visual approach open. The second limits the edit to a defect and its neighboring states. There is no required palette, page structure, scroll sequence or presentation format. For feedback alone, ask for a critique.

## Install

Copy the entire [gestalt-design folder](skills/gestalt-design) into your agent’s skills directory. The skill can be used without installing browser tools. The [gallery](https://hoonex.github.io/gestalt-design-skill/) has copyable commands for PowerShell, macOS and Linux under **Install**.

For a first Codex installation on macOS or Linux, run this from a fresh directory.

```sh
(
  set -e
  dir="${CODEX_HOME:-$HOME/.codex}/skills"
  if test -e "$dir/gestalt-design" || test -L "$dir/gestalt-design"; then echo "Already installed" >&2; exit 1; fi
  git clone --depth 1 https://github.com/hoonex/gestalt-design-skill.git
  mkdir -p "$dir"
  cp -R gestalt-design-skill/skills/gestalt-design "$dir/"
)
```

Start a new session and invoke `$gestalt-design`. To upgrade, check your installed copy for local changes, keep a backup outside the skills directory and replace the whole folder. If you installed an older review or translated skill, check whether its instructions still apply to your project.

## Run the checker independently

From a repository checkout, use Node.js 20+ with Chrome, Edge or Playwright Chromium. If no supported browser is installed, run `npx playwright install chromium` after `npm ci`.

```sh
npm ci
npm run demo
```

Open the reports in `gestalt-results/{orbit,pulse,pickup}/index.html`. Each has phone and desktop captures, step details and a JSON result. Inspect the images for composition and type. The program measures the conditions you give it. It cannot judge originality.

| Example | What to try | Reusable scenario |
| --- | --- | --- |
| [Orbit](https://hoonex.github.io/gestalt-design-skill/#orbit) | Turn the sculpture, open visitor details, close with Escape | [Motion preference and focus](docs/work/orbit.json) with `--reduced-motion` |
| [Pulse 8](https://hoonex.github.io/gestalt-design-skill/#pulse) | Tap a new beat, change tempo, clear and undo | [Pattern and playback state](docs/work/pulse.json) |
| [Moran Florist](https://hoonex.github.io/gestalt-design-skill/#pickup) | Find Sumin Lee, collect order 427 and undo | [Selection and query retention](docs/work/pickup.json) |

On a different project, choose a real action and a visible result. Keep the same spec through each revision. Put the command in your test workflow to enforce it even when the prompt changes.

```sh
npm run check -- ./page.html --out gestalt-results/layout
npm run check -- http://localhost:5173 --spec ./checks.json --out gestalt-results/task
```

A plain run checks loading, runtime errors, failed resources and horizontal overflow. A [spec](skills/gestalt-design/references/check.md) can exercise keys, input, clicks, scrolling, clipping, occlusion, relative distance, selection, focus and explicit styles. Exit codes are **0** for passed checks, **1** for observed failures and **2** for invalid input or an incomplete run.

Use trusted pages with isolated test data. Interactions are real. Reports and screenshots can contain private content. More commands and limits are in [the tools guide](scripts/README.md).

## Version and credits

Version 4 starts a new set of examples. [Earlier skills, translations, benchmarks and tools](https://github.com/hoonex/gestalt-design-skill/tree/fb6bef67193f104bc1911239e4f6df019e9f4fe3) remain available at the last v3 revision.

[MIT](LICENSE) · Local typefaces under the SIL Open Font License, [Inter Tight](docs/fonts/inter-tight-LICENSE.txt) and [Pretendard](docs/fonts/pretendard-LICENSE.txt).
