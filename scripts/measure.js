/* In-page measurement for the Gestalt audit.
 *
 * Paste the whole file into the page's console (or pass it to Playwright's
 * page.evaluate / a CDP Runtime.evaluate) and it returns one JSON report of what
 * a viewer actually gets: how many tells the page carries, which text fails
 * contrast, which targets are too small, where nested radii do not share a
 * centre, how the palette and type scale spread, and how much of the document
 * each colour paints as a surface.
 *
 * It is an expression, so the result of the evaluation is the report.
 * Everything here is measured from the rendered page: computed styles and
 * bounding boxes, never the source text. Heuristic thresholds are marked
 * "convention" and can be read as a first pass, not a verdict.
 */
(function gestaltMeasure() {
  const NOTE = "Heuristic on a rendered page; confirm each line by eye.";
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const px = (v) => parseFloat(v) || 0;

  const style = (el) => getComputedStyle(el);
  const text = (el) => (el.textContent || "").replace(/\s+/g, " ").trim();
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    const s = style(el);
    return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none" && px(s.opacity) > 0.05;
  };
  const label = (el) => {
    if (!el) return "";
    const id = el.id ? "#" + el.id : "";
    const cls = el.classList && el.classList.length ? "." + [...el.classList].slice(0, 2).join(".") : "";
    return el.tagName.toLowerCase() + id + cls;
  };
  const parseColor = (value) => {
    const m = value && value.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number);
    return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 };
  };
  const lum = ({ r, g, b }) => {
    const f = (c) => {
      c /= 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const blend = (top, bottom) => {
    const a = top.a;
    return {
      r: Math.round(top.r * a + bottom.r * (1 - a)),
      g: Math.round(top.g * a + bottom.g * (1 - a)),
      b: Math.round(top.b * a + bottom.b * (1 - a)),
      a: 1,
    };
  };
  const backgroundOf = (el) => {
    let node = el;
    let acc = null;
    while (node && node !== document.documentElement) {
      const c = parseColor(style(node).backgroundColor);
      if (c && c.a > 0) {
        acc = acc ? blend(acc, c) : c;
        if (acc.a >= 0.99) return acc;
      }
      node = node.parentElement;
    }
    const bodyBg = parseColor(style(document.body).backgroundColor);
    const base = bodyBg && bodyBg.a > 0 ? bodyBg : { r: 255, g: 255, b: 255, a: 1 };
    return acc ? blend(acc, base) : base;
  };
  const ratio = (fg, bg) => {
    const f = lum(fg);
    const b = lum(bg);
    return (Math.max(f, b) + 0.05) / (Math.min(f, b) + 0.05);
  };
  const hex = (c) =>
    "#" + [c.r, c.g, c.b].map((v) => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0")).join("");

  const all = [...document.querySelectorAll("body *")];
  const visible = all.filter(isVisible);
  const headings = [...document.querySelectorAll("h1,h2,h3,h4")].filter(isVisible);
  const clickable = [...document.querySelectorAll('a[href],button,[role="button"],[role="tab"],[role="link"],summary,input[type="submit"],input[type="button"]')].filter(isVisible);

  // ---- the four default tells -------------------------------------------------
  const tells = [];
  const eyebrow = [];
  for (const h of headings) {
    let prev = h.previousElementSibling;
    let hops = 0;
    while (prev && hops < 2 && (prev.matches("script,style") || !text(prev))) {
      prev = prev.previousElementSibling;
      hops++;
    }
    if (!prev) continue;
    const t = text(prev);
    const s = style(prev);
    const hs = style(h);
    if (!t || t.length > 40) continue;
    // Letter-spacing is read against the label's own size, not the heading's:
    // a 12px label with 0.54px tracking is tracked, whatever the heading is.
    const spaced = px(s.letterSpacing) >= px(s.fontSize) * 0.04 || px(s.letterSpacing) >= 0.8;
    const upper = s.textTransform === "uppercase" || (/[A-Z]/.test(t) && t === t.toUpperCase());
    const small = px(s.fontSize) <= px(hs.fontSize) * 0.85;
    if (spaced && (upper || small) && small) eyebrow.push({ where: label(h), text: t.slice(0, 40) });
  }
  if (eyebrow.length) tells.push({ id: "eyebrow", count: eyebrow.length, severity: "warn", samples: eyebrow.slice(0, 4) });

  const italic = [];
  for (const h of headings) {
    const ems = [...h.querySelectorAll("em,i,span")].filter(
      (e) => isVisible(e) && (style(e).fontStyle === "italic" || style(e).fontStyle === "oblique")
    );
    for (const e of ems) {
      const t = text(e);
      if (t && t.split(" ").length <= 6) italic.push({ where: label(h), text: t });
    }
  }
  if (italic.length) tells.push({ id: "italic-word", count: italic.length, severity: "warn", samples: italic.slice(0, 4) });

  const numbers = [];
  for (const h of headings) {
    const t = text(h);
    if (/^(0?\d|1\d|2\d)[.)·:\-–—]\s/.test(t) || /^\d{2}$/.test(t)) numbers.push({ where: label(h), text: t.slice(0, 30) });
    // A number set beside the heading as its own small element ("01 /" before
    // "Explore") is the same tell without the heading carrying it.
    for (const sib of [h.previousElementSibling, h.nextElementSibling]) {
      if (!sib || sib.children.length) continue;
      const st2 = text(sib);
      if (/^\d{1,2}\s*[/·.]?$/.test(st2) && px(style(sib).fontSize) <= 16) numbers.push({ where: label(sib), text: st2 });
    }
  }
  const numberLabels = visible.filter((el) => {
    const t = text(el);
    if (!el.children.length && /^\d{2}$/.test(t) && px(style(el).fontSize) <= 14) {
      const h = el.parentElement && el.parentElement.querySelector("h1,h2,h3,h4");
      return !!h;
    }
    return false;
  }).map((el) => ({ where: label(el), text: text(el) }));
  const numberCount = numbers.length + numberLabels.length;
  if (numberCount) tells.push({ id: "section-number", count: numberCount, severity: "warn", samples: numbers.concat(numberLabels).slice(0, 4) });

  const arrowPattern = /[\u2192\u2197\u21aa\u27a1\u279c\u203a\u00bb]\s*$/;
  const arrows = clickable
    .map((el) => ({ where: label(el), text: text(el).slice(0, 40), external: el.target === "_blank" }))
    .filter((x) => arrowPattern.test(x.text));
  if (arrows.length) tells.push({ id: "arrow", count: arrows.length, severity: "warn", samples: arrows.slice(0, 5) });

  // ---- contrast ---------------------------------------------------------------
  const contrastFails = [];
  let contrastChecked = 0;
  for (const el of visible) {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" ");
    if (!own) continue;
    const s = style(el);
    const fg = parseColor(s.color);
    if (!fg) continue;
    if (s.backgroundImage && s.backgroundImage !== "none") continue; // text over an image: measure by eye
    const bg = backgroundOf(el);
    const size = px(s.fontSize);
    const bold = parseInt(s.fontWeight, 10) >= 700;
    const large = size >= 24 || (size >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    const r = ratio(blend(fg, bg), bg);
    contrastChecked++;
    if (r + 0.01 < need) {
      contrastFails.push({ where: label(el), text: own.slice(0, 40), ratio: Math.round(r * 100) / 100, need, size: Math.round(size) });
    }
  }
  contrastFails.sort((a, b) => a.ratio - b.ratio);

  // ---- targets ---------------------------------------------------------------
  const small = clickable
    .filter((el) => {
      // WCAG 2.5.8 exempts a link inside a sentence: its size is the sentence's.
      const inline = style(el).display === "inline";
      const inProse = el.closest("p,li,td,dd,figcaption,blockquote") && text(el.closest("p,li,td,dd,figcaption,blockquote")).length > 60;
      return !(inline && inProse);
    })
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { where: label(el), text: text(el).slice(0, 30), w: Math.round(r.width), h: Math.round(r.height) };
    })
    .filter((t) => t.w > 0 && (t.w < 44 || t.h < 44));
  const tiny = small.filter((t) => t.w < 24 || t.h < 24);

  // ---- nested radii ----------------------------------------------------------
  const radiusMismatch = [];
  for (const el of visible) {
    const s = style(el);
    const r = px(s.borderTopLeftRadius);
    if (!r) continue;
    const parent = el.parentElement;
    if (!parent) continue;
    const ps = style(parent);
    const pr = px(ps.borderTopLeftRadius);
    if (!pr) continue;
    const pbg = parseColor(ps.backgroundColor);
    if (!pbg || pbg.a < 0.5) continue;
    const pad = Math.min(px(ps.paddingTop), px(ps.paddingLeft), px(ps.paddingRight), px(ps.paddingBottom));
    const bw = px(ps.borderTopWidth);
    const expected = pr - bw - pad;
    if (expected <= 0) continue;
    const delta = Math.abs(r - expected);
    if (r >= pr * 0.9 && delta > 1.5) {
      radiusMismatch.push({ where: label(el), child: Math.round(r), parent: Math.round(pr), padding: Math.round(pad), expected: Math.round(expected), delta: Math.round(delta * 10) / 10 });
    }
  }

  // ---- palette and type ------------------------------------------------------
  const groundColors = new Set();
  const inkColors = new Set();
  for (const el of visible.slice(0, 4000)) {
    const s = style(el);
    const bg = parseColor(s.backgroundColor);
    const area = el.getBoundingClientRect().width * el.getBoundingClientRect().height;
    if (bg && bg.a > 0.5 && area > vw * 80) groundColors.add(hex(bg));
    if ([...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) inkColors.add(s.color);
  }
  const radii = new Set(visible.map((el) => style(el).borderTopLeftRadius).filter((v) => v && v !== "0px"));
  const sizes = [...new Set(visible.map((el) => Math.round(px(style(el).fontSize))).filter(Boolean))].sort((a, b) => a - b);
  const families = new Set(visible.map((el) => style(el).fontFamily.split(",")[0].trim()));
  const bodySize = Math.round(px(style(document.body).fontSize));
  const maxSize = sizes.length ? sizes.at(-1) : bodySize;

  // ---- regions and emphasis --------------------------------------------------
  const regions = visible.filter((el) => {
    if (/^(a|button|input|select|textarea)$/i.test(el.tagName)) return false;
    const s = style(el);
    const r = el.getBoundingClientRect();
    if (r.width < 120 || r.height < 40) return false;
    const bordered = px(s.borderTopWidth) > 0 && s.borderTopStyle !== "none";
    const shadowed = s.boxShadow !== "none";
    return bordered || shadowed;
  });
  const accents = new Set();
  for (const el of visible.slice(0, 3000)) {
    const s = style(el);
    const bg = parseColor(s.backgroundColor);
    if (!bg || bg.a < 0.6) continue;
    const max = Math.max(bg.r, bg.g, bg.b);
    const min = Math.min(bg.r, bg.g, bg.b);
    if (max - min < 30) continue; // near-neutral, not an accent
    const r = el.getBoundingClientRect();
    if (r.width * r.height < 400) continue;
    accents.add(hex(bg));
  }

  // ---- colour share ----------------------------------------------------------
  // How much of the document each colour paints as a *surface*. Every element with
  // an opaque background claims its box, and its children's boxes are taken back
  // out of it, so a card on a page ground counts as the card's tone rather than
  // both. Text ink, hairlines and pseudo-elements are not surfaces and are not
  // counted: a page whose accent is only type reads near zero here, which is a
  // limit of the measure to state, not a verdict on the page.
  const styleCache = new Map();
  const cachedStyle = (el) => {
    if (!styleCache.has(el)) styleCache.set(el, style(el));
    return styleCache.get(el);
  };
  const opaqueBg = (el) => {
    const c = parseColor(cachedStyle(el).backgroundColor);
    return c && c.a >= 0.99 ? c : null;
  };
  const docW = Math.max(document.documentElement.scrollWidth, vw);
  const docH = Math.max(document.documentElement.scrollHeight, vh);
  const canvas = docW * docH;
  const layers = new Map();
  layers.set(document.documentElement, {
    c: opaqueBg(document.documentElement) || { r: 255, g: 255, b: 255, a: 1 },
    area: canvas,
    taken: 0,
  });
  for (const el of [...document.body.children, ...visible]) {
    if (layers.has(el)) continue;
    const c = opaqueBg(el);
    if (!c) continue;
    const r = el.getBoundingClientRect();
    const area = Math.min(Math.max(r.width, 0) * Math.max(r.height, 0), canvas);
    if (area < 1) continue;
    let anc = el.parentElement;
    while (anc && !layers.has(anc)) anc = anc.parentElement;
    layers.set(el, { c, area, taken: 0 });
    if (anc) layers.get(anc).taken += area;
  }
  const areaByColour = new Map();
  for (const { c, area, taken } of layers.values()) {
    const net = Math.max(0, area - taken);
    if (!net) continue;
    const key = [c.r, c.g, c.b].map((v) => Math.min(255, Math.round(v / 8) * 8)).join(",");
    const prev = areaByColour.get(key);
    if (prev) prev.area += net;
    else areaByColour.set(key, { c, area: net });
  }
  const shareOf = (area) => Math.round((area / canvas) * 1000) / 10;
  const chromaOf = (c) => Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b);
  const byArea = [...areaByColour.values()].sort((a, b) => b.area - a.area);
  const chromaticPaint = byArea.filter((b) => chromaOf(b.c) >= 40);
  const accentPaint = chromaticPaint[0] || null;
  const colourShare = {
    documentArea: canvas,
    ground: byArea.length ? shareOf(byArea[0].area) : 0,
    groundColor: byArea.length ? hex(byArea[0].c) : null,
    accent: accentPaint ? shareOf(accentPaint.area) : 0,
    accentColor: accentPaint ? hex(accentPaint.c) : null,
    chromatic: shareOf(chromaticPaint.reduce((a, b) => a + b.area, 0)),
    top: byArea.slice(0, 6).map((b) => ({ color: hex(b.c), share: shareOf(b.area) })),
    note: "Share of the whole document painted as opaque surfaces; text ink, hairlines and pseudo-elements are not counted, and overlapping siblings can push the total above 100.",
  };

  // ---- stylesheet rules ------------------------------------------------------
  const motionBad = [];
  let reducedMotion = false;
  const focusRemoved = [];
  const hoverHidden = [];
  for (const sheet of document.styleSheets) {
    let rules;
    try {
      rules = sheet.cssRules;
    } catch {
      continue; // cross-origin sheet
    }
    for (const rule of rules) {
      if (rule.type === CSSRule.MEDIA_RULE) {
        if (/prefers-reduced-motion/.test(rule.conditionText || "")) reducedMotion = true;
        continue;
      }
      if (rule.type !== CSSRule.STYLE_RULE) continue;
      const sel = rule.selectorText || "";
      const d = rule.style;
      const trans = d.transitionProperty || d.transition || "";
      if (/^(all|width|height|top|left|right|bottom|margin|padding)/.test(trans) && !/transform|opacity/.test(trans)) {
        motionBad.push({ selector: sel.slice(0, 60), property: trans });
      }
      if (/:focus(?!-visible)/.test(sel) && /^(none|0px|0)$/.test((d.outlineWidth || d.outline || "").trim()) && !d.boxShadow && !d.borderColor) {
        focusRemoved.push({ selector: sel.slice(0, 60) });
      }
      const closes = /:hover/.test(sel) && /(close|dismiss|remove|delete|닫기|삭제|clear)/i.test(sel);
      const hides = /opacity\s*:\s*0(\.0*)?\s*(;|$)/.test(d.cssText) || /visibility\s*:\s*hidden/.test(d.cssText);
      if (closes && hides) hoverHidden.push({ selector: sel.slice(0, 60) });
    }
  }

  const summary = {
    headings: headings.length,
    h1: document.querySelectorAll("h1").length,
    clickable: clickable.length,
    firstViewportChoices: clickable.filter((el) => el.getBoundingClientRect().top < vh).length,
    regions: regions.length,
    distinctGrounds: groundColors.size,
    distinctInks: inkColors.size,
    distinctAccents: accents.size,
    distinctRadii: radii.size,
    distinctFontSizes: sizes.length,
    fontFamilies: families.size,
    bodySize,
    maxSize,
    displayRatio: bodySize ? Math.round((maxSize / bodySize) * 100) / 100 : 0,
    contrastChecked,
    contrastFails: contrastFails.length,
    targetsUnder44: small.length,
    targetsUnder24: tiny.length,
    nestedRadiusMismatch: radiusMismatch.length,
    groundShare: colourShare.ground,
    accentShare: colourShare.accent,
    accentColor: colourShare.accentColor,
    reducedMotion,
  };

  return {
    kind: "gestalt-measure",
    version: 1,
    url: location.href,
    viewport: { w: vw, h: vh },
    deviceScaleFactor: window.devicePixelRatio,
    summary,
    tells,
    contrastFails: contrastFails.slice(0, 12),
    targets: small.slice(0, 10),
    tinyTargets: tiny.slice(0, 6),
    nestedRadius: radiusMismatch.slice(0, 8),
    colors: { grounds: [...groundColors], inks: [...inkColors].slice(0, 12), accents: [...accents].slice(0, 8) },
    colourShare,
    radii: [...radii].slice(0, 12),
    fontSizes: sizes,
    motionBad: motionBad.slice(0, 8),
    focusRemoved: focusRemoved.slice(0, 6),
    hoverHidden: hoverHidden.slice(0, 6),
    notes: [NOTE],
  };
})()
