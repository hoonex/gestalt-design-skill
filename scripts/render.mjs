#!/usr/bin/env node
// Gestalt Design — Headless Renderer (Desktop 1440 + Mobile 390, fold + full page)
// Usage: node scripts/render.mjs <file.html> <outPrefix>
import { chromium } from 'playwright';
import path from 'node:path';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const [, , file, outPrefix] = process.argv;
if (!file || !outPrefix) {
  console.error('Usage: node scripts/render.mjs <file.html> <outPrefix>');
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
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];
const result = {};

for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.width, height: s.height }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(e => errors.push('goto: ' + e.message));
  await page.evaluate(() => document.fonts?.ready).catch(() => {});
  await page.waitForTimeout(800);

  // Trigger any scroll-based reveals before full-page capture, then return to top
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise(r => setTimeout(r, 50));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);

  const m = await page.evaluate(() => ({
    scrollW: document.documentElement.scrollWidth,
    clientW: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
    fontsLoaded: [...(document.fonts || [])].filter(f => f.status === 'loaded').map(f => f.family),
  }));
  await page.screenshot({ path: `${outPrefix}-${s.name}-fold.png` });
  await page.screenshot({ path: `${outPrefix}-${s.name}-full.png`, fullPage: true });
  result[s.name] = {
    scrollW: m.scrollW,
    clientW: m.clientW,
    height: m.height,
    horizontalOverflow: m.scrollW > m.clientW + 1,
    fontsLoaded: [...new Set(m.fontsLoaded)],
    errors,
  };
  await page.close();
}

await browser.close();
console.log(JSON.stringify(result, null, 2));
