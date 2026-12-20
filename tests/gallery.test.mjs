import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser?.close(); });

async function loadGallery(width = 1280, height = 800) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => {
    if (request.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(request.url());
  });
  await page.goto(pageURL('docs/index.html'));
  await page.waitForFunction(() => document.fonts.status === 'loaded');
  await settle(page);
  return { page, errors };
}

test('the gallery opens references, switches language and keeps the brief', async () => {
  const { page, errors } = await loadGallery(390, 844);
  try {
    await page.click('[data-modal="directory"]');
    assert.equal(await page.locator('#results > div').count(), 60);
    await page.fill('#query', '예약');
    assert.equal(await page.locator('#results > div').count(), 3);
    await page.click('#results button[data-name="Refero"]');
    await page.fill('#brief', '두 날짜의 같은 시간대를 비교하는 예약 화면');
    await page.locator('#directory .dismiss').click();
    assert.equal(await page.locator('dialog[open]').count(), 0);
    await page.click('#language');
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.locator('#language').textContent(), '한국어');
    await page.click('[data-modal="directory"]');
    assert.equal(await page.locator('#query').inputValue(), '예약');
    assert.equal(await page.locator('#brief').inputValue(), '두 날짜의 같은 시간대를 비교하는 예약 화면');
    await page.locator('#directory .dismiss').click();
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test('one level survives switching between the landscape and mixer views', async () => {
  const { page, errors } = await loadGallery();
  try {
    await page.click('[aria-controls="mixer"]');
    const rain = page.locator('.channel[data-id="rain"] input');
    await rain.fill('20');
    assert.equal(await rain.inputValue(), '20');
    await page.click('[aria-controls="valley"]');
    await page.click('[data-id="rain"] .spot');
    assert.equal(await page.locator('#range-rain').inputValue(), '20');
    await page.locator('#range-rain').fill('12');
    await page.click('[aria-controls="mixer"]');
    assert.equal(await rain.inputValue(), '12');
    await page.locator('.channel[data-id="rain"] .mute').click();
    assert.equal(await rain.inputValue(), '0');
    await page.locator('.channel[data-id="rain"] .mute').click();
    assert.equal(await rain.inputValue(), '12');
    await page.click('#reset');
    assert.equal(await rain.inputValue(), '64');
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test('playback changes the transport and is reversible', async () => {
  const { page, errors } = await loadGallery(600, 540);
  try {
    await page.click('[aria-controls="mixer"]');
    await page.click('#mixer .transport');
    await page.waitForFunction(() => document.querySelector('#status').textContent === 'PLAYING');
    await page.click('#mixer .transport');
    await page.waitForFunction(() => document.querySelector('#status').textContent === 'PAUSED');
    await page.click('[aria-controls="valley"]');
    await page.click('#valley .transport');
    await page.waitForFunction(() => document.querySelector('#valley .transport span').textContent === '일시정지');
    await page.click('#valley .transport');
    await page.waitForFunction(() => document.querySelector('#valley .transport span').textContent === '소리 듣기');
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test('responsive views remain within the viewport', async () => {
  const { page, errors } = await loadGallery(320, 568);
  try {
    for (const view of ['#valley', '#mixer']) {
      await page.click(view === '#valley' ? '[aria-controls="valley"]' : '[aria-controls="mixer"]');
      const measure = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        client: document.documentElement.clientWidth,
        height: document.documentElement.scrollHeight,
        canvas: [...document.querySelectorAll('canvas')].every(el => el.width > 0 && el.height > 0)
      }));
      assert.ok(measure.width <= measure.client + 1);
      assert.equal(measure.height, 568);
      assert.equal(measure.canvas, true);
    }
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});
