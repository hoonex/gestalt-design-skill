# Gestalt Design Skill

**English** · [한국어](i18n/ko/README.md) · [日本語](i18n/ja/README.md) · [简体中文](i18n/zh-CN/README.md) · [Español](i18n/es/README.md) · [Français](i18n/fr/README.md) · [Deutsch](i18n/de/README.md)

A design workflow for AI coding agents: **explore different structures, choose one deliberately, and verify it in the browser.** Changing colors on the same layout does not count as a second direction.

## See it in action

[New: the repository's own landing page, rebuilt with the skill](docs/compare/site-revamp/index.html) · [Open the site](https://hoonex.github.io/gestalt-design-skill/)

[Blind comparison and a separate file-led redesign](benchmark/recovery/README.md) · [Try A, B, and the edited example](https://hoonex.github.io/gestalt-design-skill/compare/recovery/)

[An actual visual review and revision](benchmark/visual-loop/README.md) · [Try the revised design](https://hoonex.github.io/gestalt-design-skill/compare/visual-loop/)

[Rounded UI and independent reference discovery](benchmark/rounded/README.md) · [Try the rounded comparison](https://hoonex.github.io/gestalt-design-skill/compare/rounded/)

![Two 390-pixel landing-page renders from the same brief, with and without the skill](benchmark/landing/comparison.jpg)

[Try both designs live](https://hoonex.github.io/gestalt-design-skill/compare/) · [Compare the two launch pages](benchmark/landing/README.md) · [Open the landing page source](site/index.html)

Same U.S.-English brief, model, and reasoning setting. **Without the skill: 61.4 s. With the skill: 65.2 s.** These are cloud turn times, not generation-only latency. One run per condition; the two designs converged more than they diverged.

That last line is why the skill now separates structure from craft. Grouping, hierarchy and state checks were already pulling their weight, and the two runs still landed on the same split hero and the same off-white paper. The revision adds two mechanisms:

- A **mandatory structural divergence check**. Five axes — column count, where the primary action lives, above-the-fold density, interaction metaphor, container model — are filled for both directions before either is rendered. Any shared axis is treated as an undesigned axis, and a grayscale block test at 390 px and desktop width decides whether the pair is really two skeletons.
- A **visual craft and tactile floor**. Surface hierarchy through tone and two shadow levels instead of border clutter, concentric radii, type contrast with real numbers, one material accent on a non-white ground, and controls that visibly depress. Three theses — editorial, instrument, tactile — each state what they change about type, composition, density, imagery and interaction. An anti-convergence rule lists the defaults a brief produces by itself and requires a one-line reason for each one that survives. It now also names four measured AI tells from Contra Labs' Frontier Design benchmark — a small label above a heading, an italic word in the headline, decorative `01, 02, 03` section numbers, and a trailing `→` or `↗` on buttons and links — each of which needs a screen-specific reason to stay.

![The rebuilt landing page at 1440 pixels: one warm plate holding two structures of the same import screen](screenshots/desktop.png)

The repository's own landing page was then rebuilt with the revised skill. One baseline and two directions on the same copy and the same import state: [landing page comparison](docs/compare/site-revamp/index.html) · [screenshots](screenshots/). It is a demonstration, not a measured finding — the same agent drew both directions and picked one.

- **Explore:** Compare concepts on the same task and content. State what each makes clearer and what it might hide.
- **Choose:** Use Gestalt grouping and figure–ground to decide which relationships and actions should stand out. Judge visual craft separately from usability.
- **Verify:** Check actual UI states, cancellation and recovery, small screens, text scaling, and keyboard use. Report observations, not just preferences.

For substantial visual work, the skill asks the agent to find and open references itself and record how they changed its own design. It also checks design-system fit, source and licensing of assets, and evidence for public claims. Its [review playbook](skills/gestalt-ui-review/references/review-playbook.md) tests whether familiar motifs serve this product rather than banning them. The [visual review loop](skills/gestalt-ui-review/references/visual-review.md) requires viewing source screens, comparing matched rendered concepts, rejecting structure that only looks different, and rerendering after corrections. The earlier landing and rounded comparisons predate this loop. The latest comparison used the loop, but it still converged on a similar visual style.

## Use it

**Agent Skills:** Copy the entire [`skills/gestalt-ui-review`](skills/gestalt-ui-review) directory into your agent's documented skill location. Keep `SKILL.md` and its `references/` together. For a localized copy, copy the localized `SKILL.md` and its `references/` from one language directory into a folder named `gestalt-ui-review`. Install just one language per agent.

**Any chat or coding model:** Provide [SKILL.md](skills/gestalt-ui-review/SKILL.md) as a file or paste its contents. Add screenshots, your real states, what the UI must not change, and this request:

> Apply the attached Gestalt UI Review skill. Compare two structurally distinct directions for the same task, explain your choice, and verify the chosen direction using matching rendered states. If you cannot render, mark visual verification as pending.

The skill was developed with GPT-based agents in mind. It is plain Markdown, not model weights. A model without file or browser tools can make a design proposal, not claim to have tested the UI. Compatibility and design quality are not guaranteed across models.

## Does it help?

See the [browser comparison](benchmark/README.md) for two working optical-link simulations built from the same brief, with and without the skill. The comparison reports tradeoffs and failures, not a universal quality score.

## Project scope

Independent open-source project. Inspired by perceptual grouping research and the idea of exploring designs before implementation. Not affiliated with Variant, not an implementation of its Gestalt model, and not a claim about its internals. [Worked example and references](skills/gestalt-ui-review/references/example.md).

[MIT License](LICENSE)
