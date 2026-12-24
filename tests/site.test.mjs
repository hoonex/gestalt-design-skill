import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser?.close(); });

async function openSite(t, width = 1440, height = 900) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push('Unexpected outbound request: ' + req.url());
  });
  t.after(async () => {
    await context.close();
    assert.deepEqual(errors, []);
  });
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true,
    value: { writeText: async text => { window.__copied = text; } }
  }));
  await page.goto(pageURL('docs/index.html'));
  await page.waitForFunction(() => document.fonts.status === 'loaded' && document.querySelectorAll('#systemTabs [role="tab"]').length === 6);
  await settle(page);
  return page;
}

test('all 6 official layout systems and verified primary URLs exist in both SKILL.md and the website', async t => {
  const skill = await readFile(new URL('../skills/gestalt-design/SKILL.md', import.meta.url), 'utf8');
  const expectedUrls = [
    'https://developer.apple.com/design/human-interface-guidelines/layout',
    'https://m3.material.io/foundations/layout',
    'https://fluent2.microsoft.design/layout',
    'https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview',
    'https://atlassian.design/foundations/spacing',
    'https://ant.design/docs/spec/layout'
  ];
  for (const url of expectedUrls) {
    assert.ok(skill.includes(url), 'Missing official URL in SKILL.md: ' + url);
  }

  const p = await openSite(t);
  const heroUrls = await p.locator('#heroIndex .bible-ext').evaluateAll(els => els.map(a => a.href));
  assert.deepEqual(heroUrls, expectedUrls);
  assert.equal(await p.locator('#matrixBody tr').count(), 6);
});

test('interactive simulator switches systems, breakpoints, grid overlay, and copies spacing tokens', async t => {
  const p = await openSite(t);

  // Switch via keyboard on tabs (Apple -> Material 3)
  await p.focus('#tab-apple');
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('#sysTitle').textContent(), 'Google Material Design 3');
  assert.equal(await p.locator('#bpBar .bp-btn').count(), 5);

  // Switch breakpoint from XL to Compact
  await p.click('#bpBar .bp-btn >> nth=0');
  assert.equal(await p.locator('#metricCols').textContent(), '4');
  assert.match(await p.locator('#metricWidth').textContent(), /600dp/);

  // Toggle grid overlay off and back on
  await p.uncheck('#gridOverlayToggle');
  assert.ok(await p.locator('#simGridOverlay').evaluate(el => el.classList.contains('is-hidden')));
  await p.check('#gridOverlayToggle');
  assert.ok(!(await p.locator('#simGridOverlay').evaluate(el => el.classList.contains('is-hidden'))));

  // Switch to Carbon and copy $spacing-01 (2px)
  await p.click('#tab-carbon');
  assert.equal(await p.locator('#scaleList .scale-row').count(), 13);
  await p.click('#scaleList .scale-row >> nth=0');
  assert.match(await p.evaluate(() => window.__copied), /^2px .*\$spacing-01/);
});

test('Gestalt laws proof toggle, bilingual switch, and AI prompt builder all work end-to-end', async t => {
  const p = await openSite(t, 390, 844);

  // Toggle Before / After proof
  assert.equal(await p.locator('.law-state-tag.is-good').count(), 4);
  await p.click('#modeSlop');
  assert.equal(await p.locator('.law-state-tag.is-slop').count(), 4);
  await p.click('#modeGestalt');
  assert.equal(await p.locator('.law-state-tag.is-good').count(), 4);

  // Preset updates system, density, task, and prompt output
  await p.click('[data-preset="enterprise"]');
  assert.equal(await p.locator('#builderSystem').inputValue(), 'carbon');
  const promptKo = await p.locator('#promptOutput').inputValue();
  assert.match(promptKo, /\$gestalt-design/);
  assert.match(promptKo, /IBM Carbon Design System/);
  assert.match(promptKo, /carbondesignsystem\.com\/building-blocks\/foundations\/spacing\/overview/);

  // Copy prompt and install command
  await p.click('#copyPrompt');
  assert.equal(await p.evaluate(() => window.__copied), promptKo);

  await p.click('#copyInstall');
  assert.equal(
    await p.evaluate(() => window.__copied),
    'npx skills add hoonex/gestalt-design-skill --skill gestalt-design'
  );

  // Bilingual switch updates document language and headings
  await p.click('#langToggle');
  assert.equal(await p.evaluate(() => document.documentElement.lang), 'en');
  assert.match(await p.locator('#heroTitle').textContent(), /Stop telling AI/);

  // Verify zero horizontal overflow on 390px mobile
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  assert.ok(overflow <= 1, 'Unexpected mobile overflow: ' + overflow + 'px');
});
