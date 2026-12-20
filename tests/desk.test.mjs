import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser?.close(); });

async function desk(t, width = 1280, height = 800, hash = '') {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: true });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push('Unexpected outbound request ' + req.url());
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  // The test never reads or changes the system clipboard.
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', {
    configurable: true, value: { writeText: async text => { window.copied = text; } }
  }));
  await page.goto(pageURL('docs/index.html') + hash);
  await ready(page);
  return page;
}
async function ready(page) {
  await page.waitForFunction(() => document.fonts.status === 'loaded' && document.querySelector('#board .shot'));
  await settle(page);
}
const text = (p, selector) => p.locator(selector).textContent();
const choose = (p, id) => p.click(`#board [data-id="${id}"] .pick`);
const count = (p, selector) => p.locator(selector).count();

test('screens load locally, point to specific captures and offer a different related case', async t => {
  const p = await desk(t);
  const entries = await p.evaluate(async () => {
    await Promise.all([...document.images].map(img => img.decode()));
    return window.gestaltCases;
  });
  assert.equal(entries.length, 30);
  assert.equal(new Set(entries.map(item => item.id)).size, 30);
  assert.equal(new Set(entries.map(item => item.url)).size, 30);
  for (const item of entries) {
    assert.match(item.url, /^https:\/\/ui-patterns\.com\/patterns\/[\w-]+#screenshot-\d+$/);
    assert.match(item.original, /^https:\/\/ui-patterns\.com\/uploads\/image\/file\/\d+\/[\w.-]+\.webp$/);
    assert.ok(entries.some(other => other.id === item.related && other.id !== item.id));
    assert.ok(item.observeKo && item.observeEn);
  }
  await p.click('[data-filter=mobile]');
  assert.equal(await count(p, '.shot'), 7);
  await p.click('[data-filter=web]');
  assert.equal(await count(p, '.shot'), 23);
  await p.click('[data-section=dates]');
  assert.equal(await count(p, '.shot'), 3);
  await p.fill('#query', '없음foobar');
  assert.equal(await count(p, '.shot'), 0);
  await p.click('[data-action=reset]');
  assert.equal(await count(p, '.shot'), 3);
});

test('a Korean brief searches screens and routes the 60 sites to relevant pages', async t => {
  const p = await desk(t);
  await p.click('#openBrief');
  await p.fill('#brief', '두 날짜의 예약 시간을 비교하고 싶어.');
  await p.click('#find');
  assert.equal(await count(p, '.shot'), 3);
  assert.equal(await count(p, '[data-id=google-dates]'), 1);
  await p.click('#moreSources button');
  await p.fill('#query', '');
  assert.equal(await count(p, '.site'), 60);
  await p.fill('#query', '예약');
  assert.equal(await count(p, '.site'), 3);
  const url = 'https://ui-patterns.com/patterns/CalendarPicker';
  await p.click(`[data-pick="${url}"]`);
  await p.fill('#query', '슬라이더');
  assert.ok(await count(p,'.site a[href$="/slider"]'));
  await p.click('#language');
  assert.equal(await p.locator('html').getAttribute('lang'), 'en');
  assert.equal(await p.locator('#query').inputValue(), '슬라이더');
  assert.match(await p.getAttribute('#query','placeholder'), /Search/);
  await p.click('#compare');
  await p.fill('.column textarea', 'range over adjacent months');
  await p.click('#write');
  assert.match(await p.inputValue('#requestOutput'), /CalendarPicker[\s\S]*range over adjacent months/);
  assert.match(await p.inputValue('#brief'), /예약/);
});

test('comparison keeps the marked point and exports only approved choices', async t => {
  const p = await desk(t);
  await p.click('.shot[data-view=canva-templates]');
  await p.locator('#pinboard').focus();
  await p.keyboard.press('Enter');
  await p.keyboard.press('ArrowLeft');
  await p.fill('#viewer textarea', '검색창 아래 분류만');
  await p.click('[data-pair=miro-templates]');
  await p.waitForSelector('#viewer', {state:'hidden'});
  assert.equal(await count(p, '.column'), 2);
  assert.equal(await count(p, '#comparison .marker'), 1);
  await p.fill('[data-note=miro-templates]', '빼 둔 내용');
  await p.uncheck('[data-included=miro-templates]');
  await p.fill('#scale', '200');
  assert.equal(await text(p,'#amount'), '200%');
  await p.click('#write');
  await p.fill('#brief', '검색 화면');
  await p.fill('#keep', '브랜드 색');
  await p.fill('#avoid', '화살표');
  await p.click('#copy');
  const output = await p.inputValue('#requestOutput');
  assert.equal(await p.evaluate(() => window.copied), output);
  assert.match(output, /^\$gestalt-design\n검색 화면/);
  for (const part of ['브랜드 색','화살표','Canva','#screenshot-19206','49%','50%','검색창 아래 분류만']) assert.ok(output.includes(part), part);
  assert.doesNotMatch(output, /Miro|빼 둔 내용/);
  const download = p.waitForEvent('download');
  await p.click('#download');
  const file = await download;
  assert.equal(await readFile(await file.path(), 'utf8'), output);
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await p.inputValue('[data-note=miro-templates]'), '빼 둔 내용');
  assert.equal(await p.isChecked('[data-included=miro-templates]'), false);
  await p.click('#write');
  assert.equal(await p.inputValue('#requestOutput'), output);
  await p.keyboard.press('Escape');
  await p.click('[data-remove=miro-templates]');
  assert.equal(await text(p, '#count'), '1');
  await p.click('#clear');
  assert.equal(await text(p, '#count'), '0');
});

test('local screenshots are saved as files, survive refresh, and can be deleted', async t => {
  const p = await desk(t, 390, 844);
  await p.tap('#add');
  await p.setInputFiles('#file', ['docs/reference-cases/live-filter.webp','docs/reference-cases/strava-alerts.webp']);
  await p.click('#saveImport');
  await p.waitForSelector('.shot img[src^="blob:"]');
  assert.equal(await text(p, '#heading'), '내 자료');
  assert.equal(await count(p, '.shot'), 2);
  await p.click('[data-filter=mobile]');
  assert.equal(await count(p, '.shot'), 1);
  await p.click('#board .pick');
  await p.reload();
  await ready(p);
  await p.click('#compare');
  await p.locator('.column img').evaluate(img => img.decode());
  await p.click('#write');
  const brief = await p.inputValue('#requestOutput');
  assert.match(brief, /strava-alerts\.webp/);
  assert.doesNotMatch(brief, /blob:|data:|uploads|C:\\/);
  await p.keyboard.press('Escape');
  await p.click('.picture');
  p.once('dialog', dialog => dialog.accept());
  await p.click('.delete');
  await p.waitForSelector('#comparison .empty');
  await p.reload();
  await ready(p);
  assert.equal(await text(p, '#count'), '0');
  await p.tap('#menu');
  await p.tap('[data-section=mine]');
  assert.equal(await count(p, '.shot'), 1);
});
test('new links are local, unsafe URLs and invalid images cannot be saved', async t => {
  const p = await desk(t);
  await p.click('#add');
  await p.fill('#customUrl', 'javascript:void(0)');
  await p.click('#saveImport');
  assert.match(await text(p, '#importError'), /https/);
  await p.fill('#customUrl', '');
  await p.setInputFiles('#file', {name:'bad.png', mimeType:'image/png', buffer:Buffer.from('bad')});
  await p.click('#saveImport');
  await p.waitForFunction(() => document.querySelector('#importError').innerText.includes('PNG'));
  await p.setInputFiles('#file', []);
  await p.fill('#customName', '<em>자료</em>');
  await p.fill('#customUrl', 'https://example.org/screens/7?a=1&b=2');
  await p.click('#saveImport');
  const link = p.locator('.site>a');
  assert.equal(await link.getAttribute('href'), 'https://example.org/screens/7?a=1&b=2');
  assert.equal(await count(p, '.site em'), 0);
  await p.click('.site .pick');
  await p.click('#compare');
  await p.fill('.column textarea', '검색 결과에 남길 정보');
  await p.click('[data-attach]');
  assert.equal(await p.inputValue('#customUrl'), 'https://example.org/screens/7?a=1&b=2');
  await p.setInputFiles('#file','docs/reference-cases/live-filter.webp');
  await p.click('#saveImport');
  await p.waitForSelector('.column img[src^="blob:"]');
  assert.equal(await count(p, '.column'), 1);
  assert.equal(await p.inputValue('.column textarea'), '검색 결과에 남길 정보');
  await p.click('#write');
  await p.evaluate(() => Object.defineProperty(navigator, 'clipboard', {value:undefined}));
  await p.click('#copy');
  assert.equal(await p.locator('#requestOutput').evaluate(el => el.selectionEnd - el.selectionStart === el.value.length), true);
});

test('pasted files can be annotated and never trigger network requests', async t => {
  const p = await desk(t);
  const data = await readFile('docs/reference-cases/live-preview.webp');
  await p.evaluate(bytes => {
    const clipboardData = new DataTransfer();
    clipboardData.items.add(new File([new Uint8Array(bytes)], 'paste.webp', { type:'image/webp' }));
    document.dispatchEvent(new ClipboardEvent('paste', { clipboardData }));
  }, [...data]);
  await p.fill('#customName', '내 화면');
  await p.click('#saveImport');
  await p.waitForSelector('.shot img[src^="blob:"]');
  await p.click('.shot');
  await p.click('#pinboard');
  await p.fill('#detail textarea', '이 위치');
  await p.click('#detail .pick');
  await p.keyboard.press('Escape');
  await p.click('#compare');
  assert.equal(await p.inputValue('#comparison textarea'), '이 위치');
  assert.equal(await count(p, '#comparison .marker'), 1);
});

test('a shared pair opens side by side and keeps the mobile mark visible when zoomed', async t => {
  const p = await desk(t, 390, 844, '#compare=strava-alerts,headspace-alerts');
  const columns = p.locator('.column');
  assert.equal(await columns.count(), 2);
  assert.ok((await columns.first().boundingBox()).x < (await columns.last().boundingBox()).x);
  await p.tap('#stack');
  assert.equal((await columns.first().boundingBox()).x, (await columns.last().boundingBox()).x);
  await p.tap('#stack');
  await p.locator('.picture').first().tap();
  const rect = await p.locator('#pinboard img').boundingBox();
  await p.touchscreen.tap(rect.x + rect.width * .33, rect.y + rect.height * .5);
  await p.tap('#magnify');
  const stage = await p.locator('.stage').boundingBox();
  const point = await p.locator('#viewer .marker').boundingBox();
  assert.ok(Math.abs(point.x + point.width/2 - (stage.x + stage.width/2)) < 12);
  await p.tap('#erase');
  assert.equal(await count(p, '#viewer .marker'), 0);
  await p.keyboard.press('Escape');
  assert.equal(await count(p, '#comparison .marker'), 0);
});

test('list, bookmarks, dialogs, and comparison fit tablet and phone widths', async t => {
  const p = await desk(t);
  const fits = async () => {
    const broken = await p.evaluate(() => [document.documentElement, ...document.querySelectorAll('dialog[open]')]
      .filter(el => el.scrollWidth > el.clientWidth + 1).map(el => [el.id, el.scrollWidth, el.clientWidth]));
    assert.deepEqual(broken, []);
  };
  await choose(p, 'live-preview');
  await choose(p, 'headspace-today');
  for (const [width,height] of [[1280,720],[933,620],[820,660],[600,540],[390,844],[320,568]]) {
    await p.setViewportSize({width,height});
    await settle(p);
    await fits();
    await p.click('#compare');
    await fits();
    await p.locator('.picture').first().click();
    await fits();
    await p.keyboard.press('Escape');
    await p.click('#write');
    await fits();
    await p.keyboard.press('Escape');
    await p.click('#back');
    if (width <= 860) await p.click('#menu');
    await p.click('[data-section=sources]');
    await fits();
    await p.click('#home');
  }
});
