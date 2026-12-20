# Local tools

The reference lookup lives inside the skill and works without packages in Node.js 20 or newer.

| Command | Result |
| --- | --- |
| npm run refs -- "task words" | Rank saved references without making a network request |
| npm run refs -- --live --images scratch "task words" | Fetch public listings and available previews into a new scratch folder |
| npm run check -- page.html --spec checks.json --out report | Exercise a real browser flow |
| npm run render | Capture the reference desk at desktop and phone sizes |
| npm test | Run the checker, reference search and comparison tests |

The reference command keeps the brief local. It sends no project files or credentials. Public pages may block requests or contain unrelated results. Inspect what was actually retrieved and choose only what belongs to the task.

The checker writes index.html, results.json and numbered screenshots to an empty report folder. It measures the conditions in the spec. It cannot judge taste, originality or whether an external reference is licensed for reuse.
