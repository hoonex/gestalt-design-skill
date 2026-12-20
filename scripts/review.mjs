#!/usr/bin/env node
// Advisory samples. The scenario checker enforces project-specific conditions.
import { launchBrowser, openPage, pageURL, scrollToRatio, textOverlaps } from '../skills/gestalt-design/scripts/browser.mjs';

function inspectStyle() {
  const vis = el => {
    const s = getComputedStyle(el);
    const b = el.getBoundingClientRect();
    if (s.visibility !== 'visible' || !b.width || !b.height) return false;
    for (let p = el; p; p = p.parentElement) {
      if (Number(getComputedStyle(p).opacity) <= 0.05) return false;
    }
    return true;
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
  const over = (fg, bg) => {
    const value = k => fg[k] * fg.a + bg[k] * (1 - fg.a);
    return { r: value('r'), g: value('g'), b: value('b'), a: 1 };
  };
  const effectiveBg = el => {
    const layers = [];
    for (let cur = el; cur; cur = cur.parentElement) {
      const style = getComputedStyle(cur);
      const c = parseRGB(style.backgroundColor);
      if (!c || style.backgroundImage !== 'none') return null;
      layers.push(c);
      if (c.a === 1) break;
    }
    return layers.reduceRight((bg, fg) => over(fg, bg), { r: 255, g: 255, b: 255, a: 1 });
  };

  const all = [...document.querySelectorAll('body *')].filter(vis);
  const textOf = el => (el.innerText || '').trim();

  const actions = [...document.querySelectorAll('a[href],button,input,select,textarea,summary,[role=button]')].filter(vis);
  const candidates = [];
  const identify = el => el.id ? '#'+el.id : el.localName + ' · ' + (el.getAttribute('aria-label') || textOf(el)).slice(0,45);
  // Sample ordinary text over flat backgrounds. Compositing may need visual review.
  let lowContrast = 0, indeterminateContrast = 0;
  const textEls = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a,button,label,td,th,span')].filter(el => vis(el) && el.children.length === 0 && textOf(el).length > 1);
  for (const el of textEls.slice(0, 120)) {
    const s = getComputedStyle(el);
    const fg = parseRGB(s.color);
    const bg = effectiveBg(el);
    if (!fg || !bg) { indeterminateContrast++; continue; }
    const size = parseFloat(s.fontSize);
    const bold = parseInt(s.fontWeight, 10) >= 700;
    const minRatio = (size >= 24 || (size >= 18.66 && bold)) ? 3.0 : 4.5;
    const ratio = contrast(over(fg, bg), bg);
    if (ratio < minRatio) {
      lowContrast++;
      candidates.push({ element:identify(el), contrast:Number(ratio.toFixed(2)), threshold:minRatio });
    }
  }
  const smallTargets = actions.filter(a => {
    const b = a.getBoundingClientRect();
    if (Math.min(b.width,b.height) >= 24) return false;
    candidates.push({ element:identify(el), target:[Math.round(b.width),Math.round(b.height)] });
    return true;
  }).length;

  for (const el of all) {
    if (el.children.length || !textOf(el)) continue;
    const style = getComputedStyle(el);
    if (['hidden','clip'].includes(style.overflowX) && el.scrollWidth > el.clientWidth + 1 ||
        ['hidden','clip'].includes(style.overflowY) && el.scrollHeight > el.clientHeight + 1) {
      candidates.push({ element:identify(el), clipping:true });
    }
  }
  return {
    candidates,
    overflow: Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    lowContrast, indeterminateContrast, smallTargets,
    height: document.documentElement.scrollHeight
  };
}

async function review(browser, url, width, height) {
  const page = await browser.newPage({ viewport: { width, height } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await openPage(page, url);
    const result = await page.evaluate(inspectStyle);
    const stops = result.height > height
      ? [0, 0.09, 0.14, 0.19, 0.31, 0.37, 0.43, 0.58, 0.63, 0.69, 0.83, 0.88, 1] : [0];
    result.overlaps = [];
    for (const ratio of stops) {
      if (ratio) {
        await scrollToRatio(page, ratio);
        await page.waitForTimeout(80);
      }
      const count = await page.evaluate(textOverlaps);
      if (count) result.overlaps.push({ ratio, count });
    }
    return { ...result, errors };
  } finally {
    await page.close();
  }
}

async function main(file) {
  if (!file) throw Error('Usage: node scripts/review.mjs <file.html|URL>');
  const url = pageURL(file);
  const browser = await launchBrowser();
  try {
    const desktop = await review(browser, url, 1440, 900);
    const mobile = await review(browser, url, 390, 844);
    console.log(JSON.stringify({
      advisory: 'Check these estimates in context. Cropping, spacing and overlay intent require review.',
      desktop, mobile
    }, null, 2));
    if (desktop.errors.length || mobile.errors.length) process.exitCode = 1;
  } finally {
    await browser.close();
  }
}

main(process.argv[2]).catch(e => {
  console.error('Review could not finish. ' + e.message);
  process.exitCode = 2;
});
