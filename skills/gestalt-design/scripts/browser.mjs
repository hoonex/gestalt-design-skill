import { createRequire } from 'node:module';
import { statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// A copied skill can use the consuming project's Playwright installation.
export async function launchBrowser() {
  let chromium;
  for (const base of [import.meta.url, path.resolve('package.json')]) {
    const load = createRequire(base);
    for (const pkg of ['playwright', 'playwright-core']) {
      try { ({ chromium } = load(pkg)); break; }
      catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }
    }
    if (chromium) break;
  }
  if (!chromium) throw Error('Install Playwright in the current project or the skill directory.');
  if (process.env.CHROME) return chromium.launch({ executablePath: process.env.CHROME });
  for (const channel of ['chrome', 'msedge', undefined]) {
    try { return await chromium.launch({ channel }); } catch { /* try the next installed browser */ }
  }
  throw Error('Set CHROME to a browser executable or run npx playwright install chromium.');
}

export function pageURL(target) {
  if (/^https?:\/\//i.test(target)) return new URL(target).href;
  if (!statSync(target).isFile()) throw Error('Expected an HTML file or an HTTP(S) URL.');
  return pathToFileURL(path.resolve(target)).href;
}

export async function openPage(page, url) {
  const response = await page.goto(url, { waitUntil: 'load', timeout: 30000 });
  if (response && !response.ok()) throw Error('Page returned HTTP ' + response.status());
  await page.waitForFunction(() => document.body && document.fonts.status === 'loaded', null, { timeout: 10000 });
  await page.waitForFunction(() => Boolean(document.body.innerText.trim()) ||
    [...document.body.querySelectorAll('*')].some(el => {
      const r = el.getBoundingClientRect();
      return r.width && r.height && getComputedStyle(el).visibility === 'visible';
    }), null, { timeout: 3500 }).catch(() => {
      throw Error('No rendered page content found. Check the target or wait for the app to load.');
    });
  await settle(page);
}

export async function settle(page) {
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}

export async function scrollToRatio(page, ratio, seek = false) {
  await page.evaluate(({ ratio, seek }) => {
    const end = Math.max(0, document.scrollingElement.scrollHeight - innerHeight);
    window.scrollTo({ top: Math.round(end * ratio), behavior: 'instant' });
    if (seek && typeof window.__seek === 'function') window.__seek(ratio);
  }, { ratio, seek });
  await settle(page);
}

// Run inside the page. Candidate pairs deserve visual review, including
// intentional overlays and text occluded by a different stacking context.
export function textOverlaps() {
  const items = [];
  for (const el of document.querySelectorAll('h1,h2,h3,h4,h5,h6,p')) {
    const b = el.getBoundingClientRect();
    if (b.bottom <= 0 || b.top >= innerHeight || b.right <= 0 || b.left >= innerWidth ||
        b.width <= 20 || b.height <= 10 || !el.innerText.trim()) continue;
    let opacity = 1;
    for (let p = el; p; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.display === 'none' || s.visibility === 'hidden') opacity = 0;
      opacity *= Number(s.opacity);
    }
    if (opacity > 0.06) items.push({ el, b });
  }
  let count = 0;
  for (let i = 0; i < items.length; i++) {
    const { el, b: a } = items[i];
    for (let j = i + 1; j < items.length; j++) {
      const { el: other, b } = items[j];
      if (el.contains(other) || other.contains(el)) continue;
      const width = Math.min(a.right, b.right, innerWidth) - Math.max(a.left, b.left, 0);
      const height = Math.min(a.bottom, b.bottom, innerHeight) - Math.max(a.top, b.top, 0);
      if (width > 12 && height > 8) count++;
    }
  }
  return count;
}
