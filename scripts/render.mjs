#!/usr/bin/env node
// Render existing fold/full or scroll-keyframe comparisons.
import { launchBrowser, openPage, pageURL, scrollToRatio } from '../skills/gestalt-design/scripts/browser.mjs';
import path from 'node:path';
import fs from 'node:fs';

const args = process.argv.slice(2);
const scrollMode = args.includes('--scroll');
const [file, outPrefix] = args.filter(a => !a.startsWith('-'));
if (!file || !outPrefix) {
  console.error('Usage: node scripts/render.mjs <file.html|URL> <outPrefix> [--scroll]');
  process.exit(2);
}

const shots = [
  { name: 'desktop', width: 1440, height: 900, stops: [0, 0.25, 0.5, 0.75, 1] },
  { name: 'mobile',  width: 390,  height: 844, stops: [0, 0.5, 1] },
];

async function render(page, url, s) {
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await openPage(page, url);

  const m = await page.evaluate(() => {
    const htmlOv = getComputedStyle(document.documentElement).overflowX;
    const bodyOv = getComputedStyle(document.body).overflowX;
    const stickyEls = [...document.querySelectorAll('*')].filter(el => getComputedStyle(el).position === 'sticky').length;
    return {
      scrollW: document.documentElement.scrollWidth,
      clientW: document.documentElement.clientWidth,
      height: document.documentElement.scrollHeight,
      fontsLoaded: [...(document.fonts || [])].filter(f => f.status === 'loaded').map(f => f.family),
      stickyCount: stickyEls,
      stickyBlockedByOverflowHidden: stickyEls > 0 && (htmlOv === 'hidden' || bodyOv === 'hidden'),
    };
  });

  if (scrollMode) {
    if (m.height <= s.height) errors.push('No document scroll range');
    const frames = [];
    for (const p of s.stops) {
      const label = `p${String(Math.round(p * 100)).padStart(2, '0')}`;
      await scrollToRatio(page, p, true);
      await page.waitForTimeout(350);
      const outPath = `${outPrefix}-${s.name}-${label}.png`;
      await page.screenshot({ path: outPath });
      frames.push(outPath);
    }
    return {
      scrollW: m.scrollW,
      clientW: m.clientW,
      height: m.height,
      horizontalOverflow: m.scrollW > m.clientW + 1,
      stickyCount: m.stickyCount,
      stickyBlockedByOverflowHidden: m.stickyBlockedByOverflowHidden,
      fontsLoaded: [...new Set(m.fontsLoaded)],
      keyframes: frames.length,
      errors,
    };
  } else {
    // Classic fold + fullPage mode
    await page.evaluate(async () => {
      const end = document.body.scrollHeight;
      for (let y = 0; y < end; y += 600) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
      if (typeof window.__seek === 'function') window.__seek(0);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${outPrefix}-${s.name}-fold.png` });
    await page.screenshot({ path: `${outPrefix}-${s.name}-full.png`, fullPage: true });
    return {
      scrollW: m.scrollW,
      clientW: m.clientW,
      height: m.height,
      horizontalOverflow: m.scrollW > m.clientW + 1,
      stickyCount: m.stickyCount,
      stickyBlockedByOverflowHidden: m.stickyBlockedByOverflowHidden,
      fontsLoaded: [...new Set(m.fontsLoaded)],
      errors,
    };
  }
}

async function main() {
  const url = pageURL(file);
  fs.mkdirSync(path.dirname(path.resolve(outPrefix)), { recursive: true });
  const browser = await launchBrowser();
  try {
    const result = {};
    for (const s of shots) {
      const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1 });
      result[s.name] = await render(page, url, s);
      await page.close();
      if (result[s.name].errors.length) process.exitCode = 1;
    }
    console.log(JSON.stringify(result, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch(e => {
  console.error('Render could not finish. ' + e.message);
  process.exitCode = 2;
});
