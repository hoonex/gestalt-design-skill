#!/usr/bin/env node
// Gestalt Design — Deterministic 2026 AI-Tell + Accessibility Floor Linter
// Measures rendered DOM at 1440x900 and 390x844 using Playwright.
// Usage: node scripts/slop-lint.mjs <file.html>
import { chromium } from 'playwright';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/slop-lint.mjs <file.html>');
  process.exit(2);
}

async function launchBrowser() {
  for (const channel of ['chrome', 'msedge', undefined]) {
    try {
      return await chromium.launch(channel ? { channel } : {});
    } catch { /* try next */ }
  }
  throw new Error('No Chromium/Chrome/Edge found. Run `npx playwright install chromium`.');
}

const browser = await launchBrowser();
const url = /^https?:\/\//i.test(file) ? file : pathToFileURL(path.resolve(file)).href;

// 1. Desktop 1440x900 evaluation
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
await page.evaluate(() => document.fonts?.ready).catch(() => {});
await page.waitForTimeout(700);

const desktop = await page.evaluate(() => {
  const vis = el => {
    const s = getComputedStyle(el);
    const b = el.getBoundingClientRect();
    return s.display !== 'none' && s.visibility !== 'hidden' && parseFloat(s.opacity) > 0.05 && b.width > 0 && b.height > 0;
  };
  const parseRGB = str => {
    const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(str || '');
    return m ? { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] } : null;
  };
  const lum = ({ r, g, b }) => {
    const f = c => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const contrast = (c1, c2) => {
    const l1 = lum(c1), l2 = lum(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  };
  const effectiveBg = el => {
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const c = parseRGB(getComputedStyle(cur).backgroundColor);
      if (c && c.a > 0.85) return c;
      cur = cur.parentElement;
    }
    return { r: 255, g: 255, b: 255, a: 1 };
  };

  const all = [...document.querySelectorAll('body *')].filter(vis);
  const textOf = el => (el.innerText || '').trim();
  const headings = [...document.querySelectorAll('h1,h2,h3')].filter(vis);
  const sections = [...document.querySelectorAll('section, main > div, main > article, header, footer')].filter(vis);
  const findings = {};
  const add = (k, v) => { if (v) findings[k] = v; };

  // 1. Eyebrow labels
  let eyebrows = 0;
  for (const h of headings) {
    let prev = h.previousElementSibling;
    if (!prev && h.parentElement) prev = h.parentElement.previousElementSibling;
    if (!prev || !vis(prev)) continue;
    const s = getComputedStyle(prev);
    const t = textOf(prev);
    const cls = String(prev.className || '');
    const isNamed = /\b(eyebrow|kicker|overline|pretitle|section-label)\b/i.test(cls);
    const isStyled = t && t.length < 60 && parseFloat(s.fontSize) <= 14 &&
      (s.textTransform === 'uppercase' || (t === t.toUpperCase() && /[A-Z]/.test(t))) && parseFloat(s.letterSpacing) > 0.5;
    if (isNamed || isStyled) eyebrows++;
  }
  add('eyebrow_labels', eyebrows);

  // 2. Single italic or serif accent word inside a headline
  let italicAccent = 0;
  for (const h of headings) {
    const hs = getComputedStyle(h);
    for (const c of h.querySelectorAll('em,i,span')) {
      const cs = getComputedStyle(c);
      if ((cs.fontStyle === 'italic' && hs.fontStyle !== 'italic') ||
          (cs.fontFamily !== hs.fontFamily && /serif/i.test(cs.fontFamily) && !/sans/i.test(cs.fontFamily))) {
        italicAccent++;
        break;
      }
    }
  }
  add('italic_or_serif_accent_in_headline', italicAccent);

  // 3. Arrows appended to buttons/links
  const actions = [...document.querySelectorAll('a,button')].filter(vis);
  const arrowed = actions.filter(a => /[→↗➝⟶↘»]|->/.test(textOf(a))).length;
  add('arrow_on_actions', arrowed ? `${arrowed}/${actions.length}` : 0);

  // 4. Decorative 01/02/03 section numbers
  const numbered = all.filter(el => el.children.length === 0 && /^(0\d|\d{2})(\s*[\/.—–:-]|\s*$)/.test(textOf(el)) && textOf(el).length < 8).length;
  add('decorative_section_numbers', numbered >= 3 ? numbered : 0);

  // 5. Repeated 3+ card grids
  const cardish = all.filter(el => {
    const s = getComputedStyle(el); const b = el.getBoundingClientRect();
    const boxed = (parseFloat(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none') || (s.boxShadow !== 'none');
    return boxed && parseFloat(s.borderRadius) >= 6 && b.width > 160 && b.height > 100 && b.width < 700;
  });
  let cardGrids = 0;
  const parents = new Map();
  for (const c of cardish) parents.set(c.parentElement, (parents.get(c.parentElement) || 0) + 1);
  for (const [, n] of parents) if (n >= 3) cardGrids++;
  add('repeated_card_grids', cardGrids >= 2 ? cardGrids : 0);

  // 6. Gradients, purple-indigo, blurred glow blobs
  let gradients = 0, purple = 0, blurGlow = 0;
  for (const el of all) {
    const s = getComputedStyle(el);
    if (/gradient/.test(s.backgroundImage)) {
      gradients++;
      if (/(rgb\((1[0-4]\d|[5-9]\d),\s*\d{1,2},\s*2[0-5]\d\))|(rgb\(1[2-6]\d,\s*[5-9]\d,\s*2[3-5]\d\))/.test(s.backgroundImage)) purple++;
    }
    if (/blur\((\d{2,})px\)/.test(s.filter)) blurGlow++;
  }
  add('purple_indigo_gradient', purple);
  add('blurred_glow_blobs', blurGlow);

  // 7. Anti-slop cream+serif uniform check
  const bodyBg = effectiveBg(document.body);
  const isCream = bodyBg.r >= 235 && bodyBg.r <= 253 && bodyBg.g >= 228 && bodyBg.g <= 250 && bodyBg.b >= 210 && bodyBg.b <= 242 && (bodyBg.r - bodyBg.b >= 8);
  const h1 = document.querySelector('h1');
  const h1Serif = h1 ? /serif|batang|myung|playfair|instrument serif|fraunces/i.test(getComputedStyle(h1).fontFamily) && !/sans/i.test(getComputedStyle(h1).fontFamily) : false;
  if (isCream && h1Serif) add('anti_slop_cream_serif_uniform', `bg rgb(${bodyBg.r},${bodyBg.g},${bodyBg.b}) + serif h1`);

  // 8. Default fonts
  const fams = new Set(all.map(el => getComputedStyle(el).fontFamily.split(',')[0].replace(/["']/g, '').trim()));
  const bodyFam = getComputedStyle(document.body).fontFamily;
  add('default_font_inter_or_system', /^\s*("?Inter"?|system-ui|-apple-system|Roboto|Arial|Helvetica|Malgun Gothic)/i.test(bodyFam) ? bodyFam.split(',')[0] : 0);

  // 9. Centered headings everywhere
  const centered = headings.filter(h => getComputedStyle(h).textAlign === 'center').length;
  add('centered_headings', headings.length >= 4 && centered / headings.length > 0.7 ? `${centered}/${headings.length}` : 0);

  // 10. Emoji as UI icons
  const emoji = all.filter(el => el.children.length === 0 && /^\p{Extended_Pictographic}/u.test(textOf(el))).length;
  add('emoji_icons', emoji);

  // 11. Spec-sheet mono micro-labels
  const mono = all.filter(el => el.children.length === 0 && textOf(el) && /mono|courier|consolas/i.test(getComputedStyle(el).fontFamily) && parseFloat(getComputedStyle(el).fontSize) <= 13).length;
  add('mono_micro_labels', mono >= 12 ? mono : 0);

  // 12. Template lexicon (EN + KO)
  const bodyText = document.body.innerText;
  const lex = [
    'seamless', 'empower', 'unlock', 'elevate', 'supercharge', 'cutting-edge', 'game-chang',
    'revolutioniz', 'next-generation', 'effortless', 'everything you need', 'built for modern',
    'reimagined', 'the future of', 'all-in-one', 'trusted by',
    '혁신적인', '완벽한 경험', '당신의 모든 것', '한 차원 높은', '새로운 차원', '비즈니스에 날개'
  ];
  const hits = lex.filter(w => bodyText.toLowerCase().includes(w));
  add('template_lexicon', hits.length ? hits.join(', ') : 0);

  // 13. Round-number social proof
  const proof = (bodyText.match(/\b\d{1,3}(,\d{3})+\+|\b\d+(\.\d)?\/5\b|\b9\d(\.\d)?%|만족도\s*9\d/g) || []).length;
  add('round_number_social_proof', proof >= 2 ? proof : 0);

  // Accessibility floors: contrast & target size & overflow
  let lowContrast = 0;
  const textEls = [...document.querySelectorAll('p,li,a,button,label,td,th,span')].filter(el => vis(el) && el.children.length === 0 && textOf(el).length > 1);
  for (const el of textEls.slice(0, 120)) {
    const s = getComputedStyle(el);
    const fg = parseRGB(s.color);
    const bg = effectiveBg(el);
    if (!fg || !bg) continue;
    const size = parseFloat(s.fontSize);
    const bold = parseInt(s.fontWeight, 10) >= 700;
    const minRatio = (size >= 24 || (size >= 18.66 && bold)) ? 3.0 : 4.5;
    if (contrast(fg, bg) < minRatio - 0.1) lowContrast++;
  }
  const smallTargets = actions.filter(a => {
    const b = a.getBoundingClientRect();
    return Math.min(b.width, b.height) < 24;
  }).length;

  // Layout-property transition check (only when transitionDuration > 0)
  const layoutProps = /\b(width|height|max-width|max-height|min-width|min-height|top|left|right|bottom|margin|padding|aspect-ratio|all)\b/i;
  let layoutTransitions = 0;
  for (const el of all) {
    const cs = getComputedStyle(el);
    const dur = parseFloat(cs.transitionDuration || '0');
    const tr = cs.transitionProperty || '';
    if (dur > 0 && tr && tr !== 'none' && layoutProps.test(tr)) layoutTransitions++;
  }

  // Check for overflow:hidden breaking position:sticky ancestors
  const stickyCount = all.filter(el => getComputedStyle(el).position === 'sticky').length;
  const htmlOv = getComputedStyle(document.documentElement).overflowX;
  const bodyOv = getComputedStyle(document.body).overflowX;
  const stickyBrokenByOverflowHidden = stickyCount > 0 && (htmlOv === 'hidden' || bodyOv === 'hidden');

  const sizes = all.filter(el => el.children.length === 0 && textOf(el)).map(el => parseFloat(getComputedStyle(el).fontSize));
  const bodySize = parseFloat(getComputedStyle(document.body).fontSize) || 16;

  return {
    findings,
    floors: {
      desktopOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
      lowContrastSamples: lowContrast,
      targetsUnder24px: smallTargets,
      layoutTransitions,
      stickyBrokenByOverflowHidden,
    },
    metrics: {
      displayRatio: +(Math.max(...sizes, 0) / bodySize).toFixed(2),
      bodyBg: `rgb(${bodyBg.r},${bodyBg.g},${bodyBg.b})`,
      fontFamilies: [...fams].slice(0, 6),
      headings: headings.length,
      sections: sections.length,
      visualElements: document.querySelectorAll('img,svg,canvas,picture,video').length,
      pageHeight: document.documentElement.scrollHeight,
    },
  };
});
// 2. Mid-scroll text-overlap check (catches crossfading absolute text bugs at intermediate scroll stops)
let scrollTextOverlaps = 0;
const midStops = [0.09, 0.14, 0.19, 0.31, 0.37, 0.43, 0.58, 0.63, 0.69, 0.83, 0.88];
for (const ratio of midStops) {
  await page.evaluate(async r => {
    const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    window.scrollTo({ top: Math.round(maxY * r), behavior: 'instant' });
    if (typeof window.__seek === 'function') window.__seek(r);
    await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
  }, ratio);
  await page.waitForTimeout(80);
  const ov = await page.evaluate(() => {
    const effOpacity = el => {
      let op = 1, cur = el;
      while (cur && cur.nodeType === 1) {
        const s = getComputedStyle(cur);
        if (s.display === 'none' || s.visibility === 'hidden') return 0;
        op *= parseFloat(s.opacity);
        cur = cur.parentElement;
      }
      return op;
    };
    const els = [...document.querySelectorAll('h1,h2,h3,p')].filter(el => {
      const b = el.getBoundingClientRect();
      return effOpacity(el) > 0.06 && b.width > 20 && b.height > 10 && b.bottom > 0 && b.top < window.innerHeight;
    });
    let count = 0;
    for (let i = 0; i < els.length; i++) {
      const a = els[i].getBoundingClientRect();
      for (let j = i + 1; j < els.length; j++) {
        if (els[i].contains(els[j]) || els[j].contains(els[i])) continue;
        const b = els[j].getBoundingClientRect();
        const xOv = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const yOv = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (xOv > 12 && yOv > 8) count++;
      }
    }
    return count;
  });
  scrollTextOverlaps += ov;
}
desktop.floors.scrollTextOverlaps = scrollTextOverlaps;
await page.close();

// 3. Mobile 390x844 overflow check
const mpage = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mpage.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => {});
await mpage.waitForTimeout(500);
const mobileOverflow = await mpage.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
const mobileHeight = await mpage.evaluate(() => document.documentElement.scrollHeight);
await mpage.close();
await browser.close();

desktop.floors.mobileOverflow = mobileOverflow;
desktop.metrics.mobileHeight = mobileHeight;

const weights = {
  eyebrow_labels: 1, italic_or_serif_accent_in_headline: 2, arrow_on_actions: 1,
  decorative_section_numbers: 2, repeated_card_grids: 2, purple_indigo_gradient: 3,
  blurred_glow_blobs: 2, anti_slop_cream_serif_uniform: 2, default_font_inter_or_system: 1,
  centered_headings: 1, emoji_icons: 2, mono_micro_labels: 1, template_lexicon: 2,
  round_number_social_proof: 1,
};
let score = 0;
for (const k of Object.keys(desktop.findings)) score += weights[k] || 1;

console.log(JSON.stringify({ file, tellScore: score, tellCount: Object.keys(desktop.findings).length, ...desktop }, null, 2));
