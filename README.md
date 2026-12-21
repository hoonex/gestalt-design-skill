# Gestalt

[Open the reference desk](https://hoonex.github.io/gestalt-design-skill/) · [한국어 안내](i18n/ko/README.md) · [Design skill](skills/gestalt-design/SKILL.md)

Gestalt is a reference desk for design work. Find UI screenshots for the screen you are building, compare them, mark the details you want to use and pass a short brief to a coding agent. The desk works on its own. The optional `$gestalt-design` skill reads the brief in your project.

## Try a comparison

- [Canva and Miro](https://hoonex.github.io/gestalt-design-skill/#compare=canva-templates,miro-templates) put different starting points below a template search box.
- [Strava and Headspace](https://hoonex.github.io/gestalt-design-skill/#compare=strava-alerts,headspace-alerts) ask about notifications on a phone.
- [Google and Momondo](https://hoonex.github.io/gestalt-design-skill/#compare=google-dates,momondo-date) show different amounts of context around a date.

The 30 archived screenshots come from [UI-Patterns](https://ui-patterns.com/patterns). Each has an original link, an observation and a related screen. The separate [directory of 60 sites](skills/gestalt-design/references/reference-directory.md) helps you find more material. Search is local. A site link is a bookmark until you add a screenshot.

## Use the desk

1. Search by product or task. Open a screenshot to see a related comparison, or use **Compare** under any number of screens. Add your own with **Add screen**, drag and drop, or paste.
2. Zoom the comparison together. Open a screen and click a detail to mark it. Long captures open at a readable width and scroll vertically. With the keyboard, focus the image, press Enter and move the mark with the arrow keys. Hold Shift to move one display pixel at a time.
3. Add a note for the marked spot. Use **Add spot** to describe a second detail on the same screen. Select a number below either screenshot to switch notes. Uncheck **Include in brief** to leave that screen and all its notes out of the brief.
4. Open **Working brief**. Describe the task, preview the checked references and copy the text or save Markdown. You can also start here and search with the task description.

### Find a specific example

Try **mobile notification permission** or **템플릿 검색**. **Show related sites** keeps your query and links directly to relevant listings when available. At a source with saved screenshots, **View saved screens** lets you compare the actual captures. Use **Add capture** to attach a screenshot to its source. The screen list and directory share your query, and returning to the same results keeps the selected platform.

### Keep projects separate

Use **Comparisons** to create or reopen a named project. Its selection, notes and brief are separate. With three or more screens, use **Swap** to put the pair you want in the same row. **Undo** restores the previous order after swapping, removing or clearing screens.

To share a pair, include exactly two archive screenshots and choose **Manage**, then **Copy link to these two screens**. The link carries only their IDs. Editing a comparison opened from a link creates a separate project. If two tabs edit the same project, the tab with older data saves a copy.

The library is shared across projects in the same browser. Removing a screen from a comparison keeps your notes. Deleting a personal file or bookmark from the library removes it and its notes from every comparison.

Screenshots and bookmarks you add live in IndexedDB. Notes, selections and the draft use local storage in this browser. Clearing site data removes them. Local images are named in the brief, so attach those files separately if the agent needs them. The desk never uploads them, sends the brief to a model or calls the paid Gestalt API.

Open [docs/index.html](docs/index.html) in a modern browser to use a local copy. The public site and local files have separate storage.

## Use the skill

Install from a project folder with Node.js 20 or newer.

    npx skills add hoonex/gestalt-design-skill --skill gestalt-design

Paste the exported brief, or start from a task in your own words.

    $gestalt-design
    Make it easier to tell the two connecting trains apart. Keep the existing route colors.

The skill uses your brief, current product and chosen details to guide the design. It can also look up reference sites from the command line.

    npm run refs -- "mobile booking time picker"
    npm run refs -- --live --images reference-cases "subtitle editor"

The live option fetches public listings and available previews into a fresh scratch folder. Inspect the original examples before drawing conclusions about behavior.

When you use `--live --images`, the folder also contains `gestalt-desk.json`. In the desk, choose that manifest together with the downloaded images under **Add screen**. Their names, specific case links and previews are added to **My library**, or to the current comparison when the dialog is open there.

## Develop and test

From this repository run the following with a Playwright-compatible browser available.

    npm ci
    npm test
    npm run render
    npm run lint

The tests cover the desk, directory generation, reference lookup and browser checker. Rebuild the directory after editing its inputs with `npm run catalog`. See [local tools](scripts/README.md) for testing another project.

## Credits

The code is [MIT](LICENSE). The [archived screen credits](docs/reference-cases/CREDITS.md) list the separate UI-Patterns license and source details. Inter Tight and Pretendard are distributed with their [font licenses](docs/fonts/).
