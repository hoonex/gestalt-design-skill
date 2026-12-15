#!/usr/bin/env node
// Gestalt Design — Headless Renderer (Desktop 1440 + Mobile 390)
// Supports fold/full captures AND `--scroll` keyframe captures (0%, 25%, 50%, 75%, 100%)
// for verifying continuous sticky scrollytelling experiences.
// Usage:
//   node scripts/render.mjs <file.html> <outPrefix>
//   node scripts/render.mjs <file.html> <outPrefix> --scroll
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const scrollMode = args.includes('--scroll');
const positional = args.filter(a => !a.startsWith('-'));
const [file, outPrefix] = positional;

if (!file || !outPrefix) {
  console.error('Usage: node scripts/render.mjs <file.html> <outPrefix> [--scroll]');
  process.exit(2);
}

fs.mkdirSync(path.dirname(path.resolve(outPrefix)), { recursive: true });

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
const shots = [
  { name: 'desktop', width: 1440, height: 900, stops: [0, 0.25, 0.5, 0.75, 1] },
  { name: 'mobile',  width: 390,  height: 844, stops: [0, 0.5, 1] },
];
const result = {};

for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => errors.push('goto: ' + e.message));
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  await page.waitForTimeout(700);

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
    const frames = [];
    for (const p of s.stops) {
      const label = `p${String(Math.round(p * 100)).padStart(2, '0')}`;
      await page.evaluate(async ratio => {
        const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        window.scrollTo({ top: Math.round(maxY * ratio), behavior: 'instant' });
        if (typeof window.__seek === 'function') window.__seek(ratio);
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      }, p);
      await page.waitForTimeout(350);
      const outPath = `${outPrefix}-${s.name}-${label}.png`;
      await page.screenshot({ path: outPath });
      frames.push(outPath);
    }
    result[s.name] = {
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
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise(r => setTimeout(r, 40));
      }
      window.scrollTo(0, 0);
      if (typeof window.__seek === 'function') window.__seek(0);
    });
    await page.waitForTimeout(400);
    await page.screenshot({ path: `${outPrefix}-${s.name}-fold.png` });
    await page.screenshot({ path: `${outPrefix}-${s.name}-full.png`, fullPage: true });
    result[s.name] = {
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
  await page.close();
}

await browser.close();
console.log(JSON.stringify(result, null, 2));
