#!/usr/bin/env node
/* Gestalt audit — a number for the things a screenshot review only calls "off".
 *
 *   node scripts/audit.mjs <file.html | dir | url> [options]
 *
 * Static mode reads the file and its local stylesheets and needs nothing
 * installed. Render mode adds what only a laid-out page can answer (contrast
 * against the real background, target sizes, nested radii, fonts), and needs
 * Playwright or a JSON report from scripts/measure.js:
 *
 *   node scripts/audit.mjs page.html --render
 *   node scripts/audit.mjs page.html --render --viewport 390x844
 *   node scripts/audit.mjs page.html --report measured.json
 *
 * Options
 *   --json               machine-readable report on stdout
 *   --render             launch Chromium through Playwright and measure
 *   --viewport WxH       render viewport (default 1440x900)
 *   --report FILE        merge a report produced by scripts/measure.js
 *   --fail-on LEVEL      exit 2 at this level: warn (default) or info
 *   --quiet              findings only, no summary
 *
 * Exit: 0 clean, 2 findings at or above --fail-on, 1 the audit could not run.
 *
 * The static pass is a linter, not a browser: it reads what the source claims,
 * so a value set in a preprocessor or at runtime is invisible to it. Every
 * finding says which pass produced it, and a clean static pass is not a
 * verification of the render.
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, resolve, join, extname } from "node:path";

const SEVERITY = { info: 0, warn: 1, blocker: 2 };
const ARROWS = ["\u2192", "\u2197", "\u21aa", "\u27a1", "\u279c", "\u203a", "\u00bb"];

function parseArgs(argv) {
  const args = { target: null, json: false, render: false, report: null, viewport: [1440, 900], failOn: "warn", quiet: false };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--json") args.json = true;
    else if (a === "--render") args.render = true;
    else if (a === "--quiet") args.quiet = true;
    else if (a === "--report") args.report = argv[++i];
    else if (a === "--fail-on") args.failOn = argv[++i];
    else if (a === "--viewport") {
      const [w, h] = String(argv[++i] || "").split("x").map(Number);
      if (w && h) args.viewport = [w, h];
    } else if (!a.startsWith("-")) args.target = a;
    else throw new Error(`unknown option ${a}`);
  }
  return args;
}

const stripTags = (s) => s.replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();
const textOf = (html) => stripTags(html);

function resolveTarget(target) {
  if (/^https?:\/\//.test(target)) return { kind: "url", path: target };
  const p = resolve(process.cwd(), target);
  if (!existsSync(p)) throw new Error(`no such file or directory: ${target}`);
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const name of ["index.html", "page.html"]) {
      const f = join(p, name);
      if (existsSync(f)) return { kind: "file", path: f };
    }
    const html = readdirSync(p).find((f) => extname(f) === ".html");
    if (!html) throw new Error(`no .html file in${p}`);
    return { kind: "file", path: join(p, html) };
  }
  return { kind: "file", path: p };
}

function readInput(entry) {
  if (entry.kind === "url") return { html: "", css: "", base: entry.path, remote: true };
  const html = readFileSync(entry.path, "utf8");
  const base = dirname(entry.path);
  const cssChunks = [];
  const styleRe = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let m;
  while ((m = styleRe.exec(html))) cssChunks.push(m[1]);
  const linkRe = /<link[^>]+rel=["']?stylesheet["']?[^>]*>/gi;
  while ((m = linkRe.exec(html))) {
    const href = (m[0].match(/href=["']([^"']+)["']/i) || [])[1];
    if (!href || /^https?:|^\/\//.test(href)) continue;
    const file = resolve(base, href.split("?")[0]);
    if (existsSync(file)) cssChunks.push(readFileSync(file, "utf8"));
  }
  return { html, css: cssChunks.join("\n"), base, remote: false };
}

/* ---------- static pass ---------- */

function staticPass(input) {
  const { html, css } = input;
  const findings = [];
  const stats = {};
  const add = (id, severity, title, detail, evidence = []) =>
    findings.push({ id, pass: "static", severity, title, detail, evidence });

  // Structure
  const headings = [...html.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((m) => ({
    level: Number(m[1]),
    text: textOf(m[2]),
    raw: m[2],
    index: m.index,
  }));
  const interactive = [...html.matchAll(/<(a|button)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map((m) => ({
    tag: m[1].toLowerCase(),
    text: textOf(m[2]),
    raw: m[0],
    index: m.index,
  }));
  stats.headings = headings.length;
  stats.h1 = (html.match(/<h1\b/gi) || []).length;
  stats.interactive = interactive.length;
  stats.sections = (html.match(/<section\b/gi) || []).length;

  // Tells. Two signals per tell: the markup that names the pattern (a class the
  // page gave it) and the structure around a heading. A class count finds the
  // pattern the page itself admits to; the structural check finds the same
  // pattern where the author did not name it.
  const eyebrowClass = [...html.matchAll(/class=["'][^"']*\b(eyebrow|kicker|overline|pretitle|section-label)\b[^"']*["']/gi)];
  const eyebrows = [];
  for (const h of headings) {
    const before = html.slice(Math.max(0, h.index - 260), h.index);
    const near = /class=["'][^"']*\b(eyebrow|kicker|overline|pretitle|section-label)\b/i.exec(before);
    if (near) eyebrows.push({ heading: h.text.slice(0, 40), label: near[1] });
    const tag = [...before.matchAll(/<([a-z0-9]+)\b([^>]*)>([^<]{1,60})</gi)].pop();
    if (tag && tag[2] && !near) {
      const attrs = tag[2];
      const label = tag[3].trim();
      const byStyle = /text-transform\s*:\s*uppercase/i.test(attrs) || /letter-spacing/i.test(attrs);
      const byText = /^[A-Z0-9][A-Z0-9\s·&/\-–—]{2,40}$/.test(label);
      if (label && (byStyle || byText)) eyebrows.push({ heading: h.text.slice(0, 40), label: label.slice(0, 40) });
    }
  }
  const eyebrowCount = Math.max(eyebrowClass.length, eyebrows.length);
  stats.eyebrow = eyebrowCount;
  if (eyebrowCount) add("eyebrow", "warn", "Eyebrow label above a heading", `${eyebrowCount} small label(s) above headings (${eyebrowClass.length} named in markup)`, eyebrows.slice(0, 4).map((e) => `${e.label} → "${e.heading}"`));

  const italics = headings.filter((h) => /<(em|i)\b|<span[^>]+font-style\s*:\s*italic/i.test(h.raw)).map((h) => h.text.slice(0, 40));
  stats.italic = italics.length;
  if (italics.length) add("italic-word", "warn", "Italic word inside a headline", `${italics.length} heading(s) set a word in italic`, italics.slice(0, 4));

  const numberClass = [...html.matchAll(/class=["'][^"']*\b(step-no|sec-no|section-no|step-number|section-number|step-index)\b[^"']*["']/gi)];
  const numbered = headings.filter((h) => /^(0?\d|1\d|2\d)[.)·:\-–—]\s/.test(h.text)).map((h) => h.text.slice(0, 40));
  const numberCount = Math.max(numberClass.length, numbered.length);
  stats.sectionNumbers = numberCount;
  if (numberCount) add("section-number", "warn", "Decorative section numbers", `${numberCount} numbered section label(s) (${numberClass.length} named in markup)`, numbered.slice(0, 4));

  const arrows = interactive.filter((i) => ARROWS.some((a) => i.text.trim().endsWith(a) || i.text.trim().endsWith(a + " ")));
  stats.arrows = arrows.length;
  if (arrows.length) add("arrow", "warn", "Arrow appended to a button or link", `${arrows.length} control(s) end with an arrow character`, arrows.slice(0, 5).map((a) => `${a.tag}: ${a.text.slice(0, 40)}`));

  // Colour and radius convergence
  const hexes = [...css.matchAll(/#[0-9a-f]{3,8}\b/gi)].map((m) => m[0].toLowerCase());
  const uniqueHex = [...new Set(hexes)];
  stats.colors = uniqueHex.length;
  if (uniqueHex.length > 14) add("palette", "info", "Palette is wide", `${uniqueHex.length} distinct hex values in the stylesheet; a palette usually converges on ~8`, uniqueHex.slice(0, 12));

  const radiusRe = /border-radius\s*:\s*([^;}]+)/gi;
  const radii = [];
  let r;
  while ((r = radiusRe.exec(css))) radii.push(...r[1].split(/[\s/]+/).filter((v) => /\d/.test(v)));
  const uniqueRadii = [...new Set(radii.map((v) => v.trim()))];
  stats.radii = uniqueRadii.length;
  if (uniqueRadii.length === 1 && radii.length >= 5) add("radius-monotony", "warn", "One radius on everything", `"${uniqueRadii[0]}" is the only radius, used ${radii.length} times: the tell of an un-nested system`, uniqueRadii);
  if (uniqueRadii.length > 8) add("radius-count", "info", "Many radii", `${uniqueRadii.length} distinct radii; keep one step per nesting level`, uniqueRadii.slice(0, 10));

  // Type scale
  const sizes = [...css.matchAll(/font-size\s*:\s*([\d.]+)(px|rem|em)/gi)].map((m) => ({
    v: Number(m[1]),
    unit: m[2].toLowerCase(),
  })).map((s) => (s.unit === "px" ? s.v : s.v * 16));
  const uniqueSizes = [...new Set(sizes.map((s) => Math.round(s)))].sort((a, b) => a - b);
  stats.fontSizes = uniqueSizes.length;
  // clamp()/vw sizes are not in this list, so the ratio below would compare the
  // wrong ends. Say it is unmeasured instead of guessing.
  const fluid = /font-size\s*:[^;]*(?:clamp\(|vw|vi\b)/i.test(css);
  if (fluid) stats.typeScale = "fluid, unmeasured";
  else if (uniqueSizes.length) {
    const ratio = uniqueSizes.at(-1) / uniqueSizes[0];
    stats.displayRatio = Math.round(ratio * 100) / 100;
    if (ratio < 2.5) add("type-contrast", "warn", "Display type is not a new level", `largest ${uniqueSizes.at(-1)}px vs smallest ${uniqueSizes[0]}px = ${stats.displayRatio}×; below 2.5× usually needs a correction`, uniqueSizes);
    for (let i = 1; i < uniqueSizes.length; i++) {
      const step = uniqueSizes[i] / uniqueSizes[i - 1];
      if (step > 1 && step < 1.2) {
        add("type-step", "info", "Two sizes less than 20% apart", `${uniqueSizes[i - 1]}px and ${uniqueSizes[i]}px read as neither one level nor two`, uniqueSizes);
        break;
      }
    }
  }

  // Motion
  const badMotion = [...css.matchAll(/transition(?:-property)?\s*:\s*([^;}]+)/gi)]
    .map((m) => m[1].trim())
    .filter((v) => !/transform|opacity/.test(v) && /(all|\bwidth|\bheight|\btop|\bleft|\bright|\bbottom|\bmargin|\bpadding)/.test(v));
  if (badMotion.length) add("motion-property", "warn", "Layout properties in a transition", `${badMotion.length} transition(s) animate something other than transform/opacity`, [...new Set(badMotion)].slice(0, 4));
  stats.reducedMotion = /prefers-reduced-motion/.test(css);
  if (badMotion.length || /animation\s*:/i.test(css)) {
    if (!stats.reducedMotion) add("reduced-motion", "warn", "Motion without prefers-reduced-motion", "Transitions or animations are declared, and no reduced-motion branch exists", []);
  }

  // Focus
  const focusNone = [...css.matchAll(/([^{}]*:focus(?!-visible)[^{}]*)\{([^}]*)\}/gi)]
    .filter((m) => /outline\s*:\s*(none|0)/i.test(m[2]) && !/box-shadow|border-color|background/i.test(m[2]));
  if (focusNone.length) add("focus-ring", "blocker", "Focus ring removed", `${focusNone.length} :focus rule(s) remove the outline without another visible state`, focusNone.slice(0, 3).map((m) => m[1].trim().slice(0, 60)));

  // Destructive control hidden until hover
  const hoverHidden = [...css.matchAll(/([^{}]*:hover[^{}]*)\{([^}]*)\}/gi)].filter(
    (m) => /opacity\s*:\s*0(\.0*)?\b|visibility\s*:\s*hidden|display\s*:\s*none/i.test(m[2]) && /(close|dismiss|remove|delete|clear|닫기|삭제)/i.test(m[1])
  );
  if (hoverHidden.length) add("hover-hidden", "blocker", "A close control is hidden until hover", "A destructive control appears only on hover: it lands under the pointer that was already there", hoverHidden.slice(0, 3).map((m) => m[1].trim().slice(0, 70)));

  // Gap hit areas
  const hasGap = /gap\s*:\s*[\d.]/.test(css);
  const hasBand = /::before/.test(css) && /position\s*:\s*absolute/.test(css);
  if (hasGap && !hasBand && /display\s*:\s*flex/.test(css)) {
    add("gap-band", "info", "Gap between controls, no hit band", "A flex row with gap has no ::before band: the gap belongs to the list, so hover and clicks die there", []);
  }

  // Contrast pairs written literally
  const blocks = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)];
  let literalPairs = 0;
  for (const [, , decl] of blocks) {
    const color = (decl.match(/(?:^|;)\s*color\s*:\s*(#[0-9a-f]{3,8})/i) || [])[1];
    const bg = (decl.match(/background(?:-color)?\s*:\s*(#[0-9a-f]{3,8})/i) || [])[1];
    if (color && bg) {
      const [fgL, bgL] = [color, bg].map(hexLum);
      const ratio = (Math.max(fgL, bgL) + 0.05) / (Math.min(fgL, bgL) + 0.05);
      literalPairs++;
      if (ratio < 4.5) add("contrast", "warn", "Text contrast below 4.5:1", `${color} on ${bg} = ${ratio.toFixed(2)}:1`, [decl.replace(/\s+/g, " ").slice(0, 90)]);
    }
  }
  stats.literalPairs = literalPairs;

  // Housekeeping signals
  stats.important = (css.match(/!important/g) || []).length;
  if (stats.important > 8) add("important", "info", "!important is doing the cascade", `${stats.important} uses; each one is a specificity fight recorded in the file`, []);
  stats.gradients = (css.match(/linear-gradient|radial-gradient|conic-gradient/g) || []).length;
  stats.shadows = (css.match(/box-shadow/g) || []).length;
  stats.borders = (css.match(/(?:^|[;{])\s*border\s*:/g) || []).length;
  const imgsNoAlt = (html.match(/<img\b(?![^>]*\balt=)[^>]*>/gi) || []).length;
  if (imgsNoAlt) add("alt", "warn", "Image without alt", `${imgsNoAlt} <img> element(s) have no alt attribute`, []);
  for (let i = 1; i < headings.length; i++) {
    if (headings[i].level - headings[i - 1].level > 1) {
      add("heading-order", "info", "Heading level skips", `h${headings[i - 1].level} → h${headings[i].level} at "${headings[i].text.slice(0, 30)}"`, []);
      break;
    }
  }
  if (stats.h1 !== 1) add("h1-count", stats.h1 === 0 ? "warn" : "info", `${stats.h1} h1 elements`, "One h1 names the page; more than one makes the outline ambiguous", []);

  return { findings, stats };
}

function hexLum(hexish) {
  let h = hexish.replace("#", "");
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  const r = parseInt(h.slice(0, 2), 16) / 255;
  const g = parseInt(h.slice(2, 4), 16) / 255;
  const b = parseInt(h.slice(4, 6), 16) / 255;
  const f = (c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

/* ---------- render pass ---------- */

async function renderPass(target, viewport) {
  const source = readFileSync(new URL("./measure.js", import.meta.url), "utf8");
  let playwright;
  try {
    playwright = await import("playwright");
  } catch {
    return { error: "playwright is not installed (npm i -D playwright && npx playwright install chromium)" };
  }
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: viewport[0], height: viewport[1] } });
    const url = /^https?:/.test(target) ? target : "file://" + target;
    await page.goto(url, { waitUntil: "load" });
    await page.waitForTimeout(400);
    const report = await page.evaluate(source);
    report.url = url;
    return { report };
  } finally {
    await browser.close();
  }
}

function renderFindings(report) {
  const findings = [];
  const add = (id, severity, title, detail, evidence = []) => findings.push({ id, pass: "render", severity, title, detail, evidence });
  const s = report.summary || {};
  for (const tell of report.tells || []) {
    const names = { eyebrow: "Eyebrow label above a heading", "italic-word": "Italic word inside a headline", "section-number": "Decorative section numbers", arrow: "Arrow appended to a button or link" };
    add(`render-${tell.id}`, "warn", names[tell.id] || tell.id, `${tell.count} on the rendered page`, (tell.samples || []).map((x) => `${x.where}: ${x.text}`));
  }
  if (report.contrastFails?.length) {
    add("render-contrast", "blocker", "Text below its contrast floor", `${report.contrastFails.length} element(s); worst ${report.contrastFails[0].ratio}:1 (needs ${report.contrastFails[0].need}:1)`, report.contrastFails.slice(0, 5).map((c) => `${c.where} "${c.text}" ${c.ratio}:1 @${c.size}px`));
  }
  if (s.targetsUnder24) add("render-target", "blocker", "Targets under 24px", `${s.targetsUnder24} control(s) below the WCAG 2.2 floor of 24px`, (report.tinyTargets || []).map((t) => `${t.where} ${t.w}×${t.h} "${t.text}"`));
  else if (s.targetsUnder44) add("render-target", "info", "Targets under 44px", `${s.targetsUnder44} control(s) below the 44px convention (inline text links are exempt)`, (report.targets || []).slice(0, 5).map((t) => `${t.where} ${t.w}×${t.h}`));
  if (report.nestedRadius?.length) add("render-radius", "warn", "Nested radii do not share a centre", `${report.nestedRadius.length} child/parent pair(s) with the same radius instead of outer − padding`, report.nestedRadius.slice(0, 4).map((r) => `${r.where}: child ${r.child} vs expected ${r.expected} (parent ${r.parent}, padding ${r.padding})`));
  if (s.distinctGrounds > 3) add("render-grounds", "info", "More than three ground colours", `${s.distinctGrounds} large surfaces carry a colour: ${(report.colors?.grounds || []).join(", ")}`, []);
  if (s.distinctAccents > 2) add("render-accents", "warn", "More than two accents", `${s.distinctAccents} saturated surfaces compete: ${(report.colors?.accents || []).join(", ")}`, []);
  const cs = report.colourShare;
  if (cs && cs.top && cs.top.length) {
    const top = cs.top.map((c) => `${c.color} ${c.share}%`).join(" · ");
    if (cs.accent > 12) {
      add("render-accent-share", "warn", "The accent paints more than a tenth of the page", `${cs.accentColor} covers ${cs.accent}% of the document as a surface; past ~12% an accent becomes a second ground and stops pointing at anything. Evidence: ${top}`, []);
    } else {
      add("render-colour-share", "info", "Colour share", `ground ${cs.ground}% (${cs.groundColor}) · accent surface ${cs.accent}%${cs.accentColor ? ` (${cs.accentColor})` : ""} · ${top}`, []);
    }
  }
  if (s.displayRatio && s.displayRatio < 2.5) add("render-type", "warn", "Display type is not a new level", `largest ${s.maxSize}px vs body ${s.bodySize}px = ${s.displayRatio}×`, []);
  if (report.motionBad?.length) add("render-motion", "warn", "Layout property in a transition", `${report.motionBad.length} rule(s)`, report.motionBad.map((m) => `${m.selector} → ${m.property}`));
  if (report.focusRemoved?.length) add("render-focus", "blocker", "Focus ring removed", `${report.focusRemoved.length} :focus rule(s) with no replacement`, report.focusRemoved.map((f) => f.selector));
  if (report.hoverHidden?.length) add("render-hover-hidden", "blocker", "A control hidden until hover", `${report.hoverHidden.length} rule(s)`, report.hoverHidden.map((h) => h.selector));
  if (s.regions > 14) add("render-regions", "info", "Many regions claim membership", `${s.regions} bordered or shadowed boxes: check which boundaries are real groups`, []);
  if (!s.reducedMotion) add("render-reduced-motion", "info", "No prefers-reduced-motion branch", "Motion was found in the stylesheet and no reduced-motion rule exists", []);
  return findings;
}

/* ---------- output ---------- */

function printText(result, quiet) {
  const { target, viewport, findings, stats, render } = result;
  if (!quiet) {
    console.log(`\nGestalt audit · ${target}`);
    if (render) console.log(`rendered at ${viewport[0]}×${viewport[1]}`);
    console.log("");
  }
  if (!findings.length) {
    console.log("No findings in this pass. A clean pass is not a verification of the render.");
  } else {
    const icon = { blocker: "BLOCK", warn: "WARN ", info: "NOTE " };
    for (const f of findings) {
      console.log(`${icon[f.severity]}  ${f.title}  [${f.pass}]`);
      console.log(`       ${f.detail}`);
      for (const e of f.evidence.slice(0, 5)) console.log(`       · ${e}`);
    }
  }
  if (!quiet) {
    const count = (lvl) => findings.filter((f) => f.severity === lvl).length;
    console.log(`\n${count("blocker")} blocker · ${count("warn")} warn · ${count("info")} note`);
    if (stats) {
      const bits = Object.entries(stats).map(([k, v]) => `${k}=${v}`).join("  ");
      console.log(`static: ${bits}`);
    }
    if (render?.summary) console.log(`render: ${JSON.stringify(render.summary)}`);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (!args.target) throw new Error("usage: node scripts/audit.mjs <file.html|dir|url> [--render] [--json]");
  const entry = resolveTarget(args.target);
  const input = readInput(entry);

  const result = { target: entry.path, viewport: args.viewport, findings: [], stats: null, render: null };

  if (entry.kind === "file") {
    const stat = staticPass(input);
    result.findings.push(...stat.findings);
    result.stats = stat.stats;
  }

  let report = null;
  if (args.report) {
    report = JSON.parse(readFileSync(resolve(process.cwd(), args.report), "utf8"));
  } else if (args.render) {
    const out = await renderPass(entry.path, args.viewport);
    if (out.error) {
      console.error(`render pass skipped: ${out.error}`);
    } else {
      report = out.report;
    }
  }
  if (report) {
    result.render = report;
    result.findings.push(...renderFindings(report));
  }

  const floor = SEVERITY[args.failOn] ?? 1;
  const failed = result.findings.some((f) => SEVERITY[f.severity] >= floor);

  if (args.json) {
    console.log(JSON.stringify({ ...result, failed }, null, 2));
  } else {
    printText(result, args.quiet);
  }
  process.exit(failed ? 2 : 0);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
