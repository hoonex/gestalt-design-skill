# Visual review loop: import recovery

[Final interactive page](https://hoonex.github.io/gestalt-design-skill/compare/visual-loop/) · [Draft A](https://hoonex.github.io/gestalt-design-skill/compare/visual-loop/draft-a.html) · [Draft B](https://hoonex.github.io/gestalt-design-skill/compare/visual-loop/draft-b.html) · [Two-sentence prompt](prompt.md) · [Browser measurements](measurements.json)

![Mobile comparison of Draft A, Draft B, and revised A](review.jpg)

This is a single worked example using the visual review loop, not a new with/without A/B. Design objective: the reader should be able to infer which files Retry affects from the visual grouping. Functional acceptance was judged separately: the initial result, problem and full button must fit within the first 390 × 844 viewport, and the keyboard must complete and reset the simulated task.

## Visual references actually inspected

- Query: “file upload error progress retry dashboard design screenshot Carbon file uploader.” I opened the [Carbon File Uploader usage page](https://carbondesignsystem.com/components/file-uploader/usage/) and viewed the [published invalid-state image](https://cdn.carbondesignsystem.com/cxp-prod-payload-cms/file-uploader-usage-8.png). The image shows the filename and remedy inside the same bounded invalid item. Adopt the shared boundary; reject the red border as the only cue and the file-level error layout as a whole.
- Contrast query: “GitHub Actions rerun failed jobs documentation screenshot.” I opened [GitHub's rerun guide](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs) and viewed its [workflow-sidebar image](https://docs.github.com/assets/cb-40551/images/help/actions/superlinter-workflow-sidebar.png). It separates workflow navigation and repository management into distinct sections. Apply separation to the product explanation vs. the task. Do not transplant the navigation or assume this screenshot shows the actual Retry interaction. No external assets are used in any generated page.

## Review and revision

The 390 px and desktop screenshots use the same facts. In mobile grayscale with rounded corners removed, **A** still begins with the demo and branches into two columns; **B** begins with the explanation then runs through a single-column ledger. A makes recovery the foreground; B gives new visitors product context sooner. These structures differ independently of color.

Chose **A** for this prompt. Its first render still put six outlined marks inside the “Imported files” block. The revised version puts 18 filled marks under “already imported” and six outlined marks in the same group as Retry, then moves all 24 marks to the completed group after retry. The first completion render exposed a mismatch (24 in text, 18 marks), so the final revision explicitly checks that the graphic returns 24 after Retry and 18 after Reset. After rerendering, I viewed the corrected completion frame.

| Render | Retry bottom at 390 × 844 | Keyboard retry/reset |
|---|---:|---|
| Draft A | 332 px | Pass |
| Draft B | 529 px | Pass |
| Revised A | 324 px | Pass |

Both drafts met the functional floor. The recommendation is a design judgment about hierarchy and grouping, not a measured user-understanding improvement. All three versions were checked in headless Chromium at 320, 390 and 1280 CSS pixels with reduced motion, no runtime HTTP requests or horizontal overflow. No physical devices, screen reader or user study.
