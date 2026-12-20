# Gestalt Design

[Try the three interfaces](https://hoonex.github.io/gestalt-design-skill/) · [한국어](i18n/ko/README.md) · [Read the skill](skills/gestalt-design/SKILL.md) · [Write a browser check](skills/gestalt-design/references/check.md)

For a new interface, Gestalt asks the coding agent to inspect real UI examples before choosing a layout. The [directory of 60 sources](skills/gestalt-design/references/reference-directory.md) and a small lookup tool travel with the skill. Each decision should be traceable to what the agent actually saw and how it adapted that detail to your task.

[![Night street with three working shop signs](previews/street.png)](https://hoonex.github.io/gestalt-design-skill/)

Choose a shop to try its tool. Open **UI references** to see how the street navigation works. Each shop’s **Design notes** link to the exact cases, the implementation and the checks. These businesses are fictional. The demos also work from local files.

<p>
  <a href="https://hoonex.github.io/gestalt-design-skill/#key"><img width="32%" alt="Key tag design and engraving form" src="previews/key.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#match"><img width="32%" alt="Table tennis score and service" src="previews/match.png"></a>
  <a href="https://hoonex.github.io/gestalt-design-skill/#hem"><img width="32%" alt="Dragging a denim hem against a tape measure" src="previews/hem.png"></a>
</p>

## Use it on your project

> Use $gestalt-design to rebuild the event calendar from scratch. Keep the booking API and every date. It should feel like an independent cinema’s printed listings. People need to compare start times for the same film on a phone.

> Use $gestalt-design to fix the last time slot being hidden at 360px. Keep the existing colors and controls. Verify keyboard selection and show that the selected date survives the fix.

The first request leaves the visual approach open. The second limits the edit to a defect and its neighboring states. There is no required palette, page structure, scroll sequence or presentation format. For feedback alone, ask for a critique.

## How references are used

For open visual decisions, the skill starts with a specific uncertainty, looks at individual interfaces, and compares the result at the intended screen size. A focused repair can use a nearby working screen. If online research is unavailable or excluded, the agent should identify what it could verify locally.

You can run the lookup separately from a checkout. Node.js 20+ is sufficient.

```sh
npm run refs -- "inventory table filters"
npm run refs -- --live "mobile booking times" --images booking-refs
```

The first command is offline. The second reads public listings and saves available previews in a new directory. Nine sources support automatic extraction. The rest provide task-specific leads for manual inspection. Use `--list` for topics, `--topic` to correct a guess and `--offset 3` for more examples. Requests use public listing and image URLs. Brief keywords stay local. Inspect the screen before citing it and keep reference files out of the product.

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

Open the reports in `gestalt-results/{key,match,hem}/index.html`. Each has phone and desktop captures, step details and a JSON result. Inspect the images for composition and type. The program measures the conditions you give it. It cannot judge originality.

| Example | What to try | Reusable scenario |
| --- | --- | --- |
| [Daegwang Keys](https://hoonex.github.io/gestalt-design-skill/#key) | Edit a name and room number, change the motif and save a PNG | [Preserve the draft while switching options](docs/work/key.json) |
| [Cheongun Table Tennis](https://hoonex.github.io/gestalt-design-skill/#match) | Tap a player’s side and undo a point | [Serve order and recovery](docs/work/match.json) |
| [Mijin Alterations](https://hoonex.github.io/gestalt-design-skill/#hem) | Lift the hem and copy the finished length | [Measurements and input errors](docs/work/hem.json) |

On a different project, choose a real action and a visible result. Keep the same spec through each revision. Put the command in your test workflow to enforce it even when the prompt changes.

```sh
npm run check -- ./page.html --out gestalt-results/layout
npm run check -- http://localhost:5173 --spec ./checks.json --out gestalt-results/task
```

A plain run checks loading, runtime errors, failed resources and horizontal overflow. A [spec](skills/gestalt-design/references/check.md) can exercise keys, input, clicks, scrolling, clipping, occlusion, relative distance, selection, focus and explicit styles. Exit codes are **0** for passed checks, **1** for observed failures and **2** for invalid input or an incomplete run.

Use trusted pages with isolated test data. Interactions are real. Reports and screenshots can contain private content. More commands and limits are in [the tools guide](scripts/README.md).

## Version and credits

Version 4.1 includes reference lookup and three interactive shops. The [4.0 gallery](https://github.com/hoonex/gestalt-design-skill/tree/daceb86c29b9bef6ed0d9ac2c6387f9dee1a1d86) remains available. [Earlier skills, translations, benchmarks and tools](https://github.com/hoonex/gestalt-design-skill/tree/fb6bef67193f104bc1911239e4f6df019e9f4fe3) remain available at the last v3 revision.

[MIT](LICENSE) · Local typefaces under the SIL Open Font License, [Inter Tight](docs/fonts/inter-tight-LICENSE.txt), [Pretendard](docs/fonts/pretendard-LICENSE.txt), [Oleo Script](docs/fonts/oleoscript-OFL.txt), [Black Han Sans](docs/fonts/blackhansans-OFL.txt), [Anton](docs/fonts/anton-OFL.txt) and [Gowun Batang](docs/fonts/gowunbatang-OFL.txt). Storefront and product illustrations were generated for this demo. Third-party UI screenshots are linked at their original sites.
