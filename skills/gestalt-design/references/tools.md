# Tools when useful

Use paths relative to the installed skill folder. Node 20+ runs the scripts. Browser captures use Playwright from the skill or current project with Chrome, Edge or Playwright Chromium.

- [Compare references](https://hoonex.github.io/gestalt-design-skill/) when the user wants to choose screens themselves. They can paste a local capture, mark one detail and export the checked references. A saved site link still needs a specific screen for visual inspection.
- node scripts/refs.mjs --live --images NEW_FOLDER "keywords" looks in the saved directory. It saves available previews, a sources.json file and a `gestalt-desk.json` import manifest. Choose that manifest together with its images in the comparison desk to keep each preview paired with its case URL. Open the relevant originals. A thumbnail can tell you about composition. Behavior needs a working example.
- node scripts/compare.mjs NEW_FOLDER sketch.html alternative.html renders local pages or image files for a visual decision. Use --size 390x844 to change the viewport. Open the board and individual files. Rendering HTML executes its scripts, so use trusted local pages.
- node scripts/check.mjs page.html --spec flow.json exercises specific behavior from references/check.md. Add scroll samples from references/scroll.md when a transition needs them. These checks have no aesthetic score.

The ordinary skill works in the current coding agent without an API key. Use an official paid Gestalt service only when the user explicitly requests it and the required API documentation and credentials are available in the user's environment.
