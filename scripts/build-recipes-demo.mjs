#!/usr/bin/env node
/* Build docs/recipes.html — one page that renders every recipe in recipes/,
 * with the CSS inlined so GitHub Pages (which publishes docs/ only) can serve
 * it without a build step.
 *
 *   node scripts/build-recipes-demo.mjs
 *
 * The page is generated, not hand-edited: change a recipe, rerun, commit both.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const read = (p) => readFileSync(join(root, p), "utf8");

const optical = read("recipes/optical-padding.css");
const nested = read("recipes/nested-corners.css");
const nav = read("recipes/nav-hit-area.css");
const tabs = read("recipes/folder-tabs.css");
const close = read("recipes/destructive-close.css");

const demo = `
*{box-sizing:border-box}
:root{--paper:#f4efe6;--ink:#1b1916;--rule:#d8cfbe;--clay:#a8492c;--white:#fffdf8}
html{background:var(--paper);color:var(--ink)}
body{margin:0;font:17px/1.6 ui-serif,Georgia,"Times New Roman",serif;-webkit-text-size-adjust:100%}
main{max-width:1080px;margin:0 auto;padding:64px 24px 96px}
header.top{border-bottom:1px solid var(--rule);padding-bottom:24px;margin-bottom:48px;display:flex;flex-wrap:wrap;gap:24px;align-items:end;justify-content:space-between}
h1{font-size:clamp(32px,5vw,56px);line-height:1.05;margin:0;letter-spacing:-.02em;max-width:14ch}
.lede{margin:8px 0 0;max-width:52ch;color:#4a443b;font-size:17px}
.back{font:500 13px/1 ui-sans-serif,system-ui,sans-serif;letter-spacing:.02em;text-decoration:none;color:var(--ink);border-bottom:1px solid var(--clay);padding:6px 0 4px;margin-top:-6px}
section{border-top:1px solid var(--rule);padding:36px 0 48px;display:grid;grid-template-columns:minmax(180px,240px) 1fr;gap:24px 40px;align-items:start}
section h2{font-size:15px;font-family:ui-sans-serif,system-ui,sans-serif;letter-spacing:.04em;text-transform:uppercase;margin:4px 0 6px;font-weight:600}
section .note{font-size:14px;color:#5b5449;margin:0;max-width:32ch}
section .note code{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;background:#eae2d3;padding:1px 4px;border-radius:4px}
.stage{display:flex;flex-wrap:wrap;gap:20px;align-items:center;padding:28px;background:var(--white);border:1px solid var(--rule);border-radius:18px}
.stage.col{flex-direction:column;align-items:stretch;gap:26px}
.stage.dark{background:#232019;border-color:#3a352b;color:#f3ece0}
.g-button{font-family:ui-sans-serif,system-ui,sans-serif;font-size:16px;color:var(--ink);background:var(--white);border:1px solid var(--rule);cursor:pointer}
.g-button:hover{background:#fff}
.g-nav-link{color:#f3ece0;text-decoration:none;font:500 15px/1 ui-sans-serif,system-ui,sans-serif}
.g-nav-link:hover{background:rgba(255,255,255,.08)}
.g-nav-link:focus-visible{outline:2px solid #e8c9a8;outline-offset:2px}
.g-card{background:var(--white);max-width:340px;font-family:ui-sans-serif,system-ui,sans-serif}
.g-card h3{margin:0 0 4px;font-size:18px}
.g-card p{margin:0 0 12px;color:#5b5449;font-size:14px}
.g-card-action{background:var(--clay);color:#fff;border:0;padding:8px 14px;font:inherit;font-size:14px;border-radius:8px;cursor:pointer}
.rowline{display:flex;gap:20px;align-items:flex-start;flex-wrap:wrap}
.rowline .g-card{flex:1 1 260px;max-width:none}
@media (max-width:860px){section{grid-template-columns:1fr}}
/* At 360 the stage's 28px padding leaves too little room: the nav wraps and the
   order rows lose their word ends. 16px, and the 15px nav labels fit on one line
   even where glyph widths round up to whole pixels. */
@media (max-width:400px){.stage{padding:16px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
`;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Recipes — Gestalt Design Skill</title>
<meta name="description" content="Runnable CSS for the UI details a prompt cannot enforce: optical padding, pill ends, nested corners, hit areas, folder tabs, destructive close controls.">
<style>
${demo}
</style>
<style>
/* optical-padding */
${optical}
/* nested-corners */
${nested}
/* nav-hit-area */
${nav}
/* folder-tabs */
${tabs}
/* destructive-close */
${close}
</style>
</head>
<body>
<main>
<header class="top">
  <div>
    <h1>The edges are arithmetic</h1>
    <p class="lede">Five details a review calls "off" and a prompt cannot fix. Each one is measured, dated, and attributed in <code>references/ariakit-patterns.md</code>. This page is generated from the files in <code>recipes/</code>.</p>
  </div>
  <a class="back" href="./">Back to the skill</a>
</header>

<section>
  <div><h2>Optical padding</h2><p class="note">Equal padding is not equal margins. The label sits 1lh/1cap taller than its capitals; the fix measures from the ink. <code>optical-padding.css</code></p></div>
  <div class="stage">
    <button class="g-button">Save changes</button>
    <button class="g-button g-pill">Continue</button>
    <button class="g-button g-pill" aria-label="Next">
      <svg class="g-button-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h13M13 6l6 6-6 6"/></svg>
    </button>
    <button class="g-button"><svg class="g-button-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>Add</button>
  </div>
</section>

<section>
  <div><h2>Nested corners</h2><p class="note">Same radius on card and button leaves 4px at the edge and 6px at the corner. Inner = outer − border − padding, floored at half and eased back. <code>nested-corners.css</code></p></div>
  <div class="rowline">
    <article class="g-card" style="--pad:4px">
      <h3>Tight</h3><p>4px padding, 12px card, 1px border.</p>
      <button class="g-card-action">Track parcel</button>
    </article>
    <article class="g-card" style="--pad:10px">
      <h3>Roomy</h3><p>10px padding: subtraction would go under the floor.</p>
      <button class="g-card-action">Track parcel</button>
    </article>
    <article class="g-card" style="--pad:22px;--radius:16px">
      <h3>Wide</h3><p>22px padding, 16px radius: fully back at 2× radius.</p>
      <button class="g-card-action">Track parcel</button>
    </article>
  </div>
</section>

<section>
  <div><h2>Nav hit areas</h2><p class="note">The gap belongs to the list, so hover dies in it. A ::before band of exactly the gap keeps the pointer on a link. <code>nav-hit-area.css</code></p></div>
  <div class="stage dark">
    <nav class="g-nav" aria-label="Feed">
      <a class="g-nav-link" href="#for-you">For you</a>
      <a class="g-nav-link" href="#following">Following</a>
      <a class="g-nav-link" href="#lists">Lists</a>
    </nav>
  </div>
</section>

<section>
  <div><h2>Folder tabs</h2><p class="note">One radial gradient per bottom corner, softened by 0.2px. <code>:has()</code> squares the panel where the first tab sits — no SVG, no extra element. <code>folder-tabs.css</code></p></div>
  <div class="stage dark">
    <div class="g-tabs" id="tabs">
      <div role="tablist" aria-label="Post">
        <button role="tab" aria-selected="false" aria-controls="p1" id="t1" tabindex="-1">Post</button>
        <button role="tab" aria-selected="true" aria-controls="p2" id="t2">Comments</button>
        <button role="tab" aria-selected="false" aria-controls="p3" id="t3" tabindex="-1">Share</button>
      </div>
      <div role="tabpanel" id="p1" aria-labelledby="t1" hidden><p style="margin:0;padding:16px">The first tab squares the panel corner and drops its left curve.</p></div>
      <div role="tabpanel" id="p2" aria-labelledby="t2"><p style="margin:0;padding:16px">The selected tab flows into the panel with a curve on each side.</p></div>
      <div role="tabpanel" id="p3" aria-labelledby="t3" hidden><p style="margin:0;padding:16px">Each curve is one radial gradient on a box the size of the radius.</p></div>
    </div>
  </div>
</section>

<section>
  <div><h2>Destructive close</h2><p class="note">A close button revealed by hover appears under the pointer that was already there. Keep it visible; pad the hit area instead of growing the icon. <code>destructive-close.css</code></p></div>
  <div class="stage col" style="gap:8px;font-family:ui-sans-serif,system-ui,sans-serif">
    <ul style="list-style:none;margin:0;padding:0;display:grid;gap:8px">
      <li class="g-tab" style="border:1px solid var(--rule);border-radius:10px;padding:6px 6px 6px 12px">
        <a href="#347" style="color:inherit;font-size:14px">Order 347 — photo roll, 36 prints</a>
        <button class="g-tab-close" aria-label="Close Order 347">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </li>
      <li class="g-tab" style="border:1px solid var(--rule);border-radius:10px;padding:6px 6px 6px 12px">
        <a href="#348" style="color:inherit;font-size:14px">Order 348 — matte paper, 20 prints</a>
        <button class="g-tab-close" aria-label="Close Order 348">
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </li>
    </ul>
  </div>
</section>

<footer style="border-top:1px solid var(--rule);padding-top:24px;font-size:14px;color:#5b5449">
  Sources: Diego Haz (Ariakit) — optical padding and pill ends (2026-11-22, 2026-11-27), nested corners (2026-11-29), safe polygon (2026-12-03), nav gap (2026-12-07), folder tabs (2026-12-06), close buttons (2026-11-26). Worked formulae: funkie.dev/lab/optical-padding; PRs #8658 and #8720.
</footer>
</main>
<script>
// Tab switching only: the curves are CSS. Arrow keys move, as a tablist should.
const list = document.querySelector('[role="tablist"]');
const tabs = [...list.querySelectorAll('[role="tab"]')];
function select(tab) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
}
list.addEventListener("click", (e) => {
  const tab = e.target.closest('[role="tab"]');
  if (tab) select(tab);
});
list.addEventListener("keydown", (e) => {
  const i = tabs.indexOf(document.activeElement);
  if (i < 0) return;
  let next = i;
  if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
  else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = tabs.length - 1;
  else return;
  e.preventDefault();
  tabs[next].focus();
  select(tabs[next]);
});
</script>
</body>
</html>
`;

writeFileSync(join(root, "docs/recipes.html"), page);
console.log(`docs/recipes.html written (${(page.length / 1024).toFixed(1)} KB)`);
