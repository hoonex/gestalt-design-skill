#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFile, mkdir, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { launchBrowser, openPage, pageURL, scrollToRatio, settle, textOverlaps } from './browser.mjs';
import { inspect, parseSpec } from './spec.mjs';
import { writeReport } from './report.mjs';

const usage = 'node check.mjs <file.html|URL> [--spec checks.json] [--out directory] [--scroll] [--reduced-motion]';
const stops = Array.from({ length: 9 }, (_, i) => i / 8);

async function act(page, step) {
  if (step.click) await page.locator('css=' + step.click).click();
  if (step.fill) await page.locator('css=' + step.fill[0]).fill(step.fill[1]);
  if (step.key) await page.keyboard.press(step.key);
  if ('scroll' in step) {
    await scrollToRatio(page, step.scroll);
    await page.waitForTimeout(180);
  }
  await settle(page);
}

async function observe(page, step) {
  // Allow late data or a short transition to settle. Inspect the entire
  // state together so checks cannot succeed at mutually exclusive times.
  const end = Date.now() + 1800;
  let result;
  do {
    result = await page.evaluate(inspect, step);
    if (!result.failures.length) break;
    await page.waitForTimeout(80);
  } while (Date.now() < end);
  return result;
}

async function checkViewport(browser, url, viewport, steps, options, rows) {
  const page = await browser.newPage({ viewport, reducedMotion: options['reduced-motion'] ? 'reduce' : 'no-preference' });
  const errors = [];
  page.setDefaultTimeout(3500);
  page.on('pageerror', e => errors.push('Page error: ' + e.message));
  const assetFailure = (request, reason) => {
    const type = request.resourceType();
    if (!['script','stylesheet','image','font','document'].includes(type)) return;
    const name = new URL(request.url()).pathname.split('/').pop();
    errors.push(type + ' failed to load: ' + (name || '(document)') + ' (' + reason + ')');
  };
  page.on('requestfailed', request => {
    const reason = request.failure()?.errorText;
    // A navigation or responsive image replacement can cancel an in-flight request.
    if (reason !== 'net::ERR_ABORTED') assetFailure(request, reason || 'request failed');
  });
  page.on('response', r => {
    if (r.status() >= 400) assetFailure(r.request(), 'HTTP ' + r.status());
  });
  const size = viewport.width + '×' + viewport.height;
  const record = async (step, data) => {
    if (options.out) {
      data.image = String(rows.length + 1).padStart(3, '0') + '.png';
      await page.screenshot({ path: join(options.out, data.image), timeout: 15000 });
    }
    data.failures.push(...errors.splice(0));
    const { name, fill, ...checks } = step;
    // Show what this state exercised without copying typed values into the report.
    if (fill) checks.fill = fill[0];
    if (checks.value) checks.value = checks.value.map(([selector]) => selector);
    rows.push({ size, name, checks, ...data });
  };
  try {
    await openPage(page, url);
    for (const [index, step] of steps.entries()) {
      const stop = () => {
        const remaining = steps.length - index - 1;
        if (remaining) rows.at(-1).skipped = remaining;
      };
      try { await act(page, step); }
      catch (error) {
        await record(step, { failures: ['Action failed: ' + error.message.split('\n')[0]] });
        return stop();
      }
      const data = await observe(page, step);
      if ('scroll' in step) {
        data.textOverlapCandidates = await page.evaluate(textOverlaps);
        const height = await page.evaluate(() => document.scrollingElement.scrollHeight - innerHeight);
        if (height <= 0 && step.scroll > 0) data.failures.push('No document scroll range');
      }
      await record(step, data);
      // A failed precondition invalidates subsequent interactions. Independent
      // scroll samples and other viewports still get their own coverage.
      if (options.spec && !options.sampling && data.failures.length) return stop();
    }
  } finally {
    await page.close();
  }
}

async function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    spec: { type: 'string' }, out: { type: 'string' }, scroll: { type: 'boolean' },
    'reduced-motion': { type: 'boolean' }, help: { type: 'boolean', short: 'h' }
  }});
  if (values.help) return console.log(usage);
  if (positionals.length !== 1 || values.spec === '' || values.out === '') throw Error(usage);
  const spec = values.spec ? parseSpec(JSON.parse((await readFile(values.spec, 'utf8')).replace(/^\uFEFF/, ''))) : {};
  const url = pageURL(positionals[0]);
  if (values.out) {
    await mkdir(values.out, { recursive: true });
    const entries = await readdir(values.out, { withFileTypes: true });
    if (entries.length && (!entries.some(e => e.name === '.gestalt-report') ||
        entries.some(e => !e.isFile() || !/^(?:\.gestalt-report|index\.html|results\.json|\d+\.png)$/.test(e.name)))) {
      throw Error('Use an empty output directory or a previous Gestalt report directory.');
    }
    await writeFile(join(values.out, '.gestalt-report'), 'Gestalt browser checks\n');
  }
  const browser = await launchBrowser();
  const rows = [];
  try {
    for (const [width, height] of spec.viewports ?? [[1440, 900], [390, 844]]) {
      const view = { width, height };
      if (spec.steps || !values.scroll) {
        await checkViewport(browser, url, view, spec.steps ?? [{ name: 'Load' }], values, rows);
      }
      if (values.scroll) {
        const samples = stops.map(scroll => ({ name: 'Scroll ' + (100 * scroll) + '%', scroll }));
        await checkViewport(browser, url, view, samples, { ...values, sampling: true }, rows);
      }
    }
  } finally {
    await browser.close();
  }
  const report = {
    mode: values['reduced-motion'] ? 'reduce' : 'no-preference',
    spec: Boolean(values.spec), failed: rows.filter(r => r.failures.length).length, checks: rows
  };
  if (values.out) {
    await writeFile(join(values.out, 'results.json'), JSON.stringify(report, null, 2) + '\n');
    await writeReport(values.out, report);
  }
  console.log(JSON.stringify(report, null, 2));
  if (report.failed) process.exitCode = 1;
}

main().catch(error => {
  console.error('Gestalt check could not finish. ' + error.message);
  process.exitCode = 2;
});
