import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser?.close(); });

async function desk(t, width = 1280, height = 800, hash = '', captures) {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: true });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push('Unexpected outbound request ' + req.url());
    if (req.url().endsWith('.webp')) captures?.add(req.url().split('/').pop());
  });
  t.after(async () => {
    await context.close();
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
const screenIds = (p, selector) => p.locator(selector).evaluateAll(rows => rows.map(r => r.dataset.id));

test('the first view compares a feature without duplicating or inventing search matches', async t => {
  const p = await desk(t);
  assert.equal(await text(p, '#heading'), 'UI 레퍼런스 비교');
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['canva-templates', 'miro-templates']);
  assert.match(await text(p, '#pairScreens [data-id=miro-templates] p'), /개수/);
  await p.focus('[data-example=canva-templates]');
  await p.keyboard.press('ArrowRight');
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['strava-alerts', 'headspace-alerts']);
  assert.equal(await p.getAttribute(':focus', 'data-example'), 'strava-alerts');
  const ids = await screenIds(p, '#board .entry');
  assert.equal(ids.length, 30);
  assert.equal(new Set(ids).size, 30);
  assert.equal(await text(p, '#count'), '0');
  await p.click('[data-filter=web]');
  assert.equal(await count(p, '#board .shot'), 23);
  assert.equal(await count(p, '[data-example=strava-alerts]'), 0);
  await p.fill('#query', 'Canva');
  assert.equal(await count(p, '#comparePair'), 0);
  assert.ok((await screenIds(p, '#board .entry')).every(id => id.startsWith('canva-')));
  await p.fill('#query', '템플릿 검색');
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['canva-templates', 'miro-templates']);
  await p.click('#comparePair');
  assert.deepEqual(await screenIds(p, '#comparison .column'), ['canva-templates', 'miro-templates']);
  await p.keyboard.press('Escape');
  assert.equal(await p.getAttribute(':focus', 'id'), 'comparePair');
  assert.equal(await p.inputValue('#query'), '템플릿 검색');
  assert.equal(await p.getAttribute('[data-filter=web]', 'aria-pressed'), 'true');
});

test('each bilingual feature search opens exactly its two stated examples and focuses the actual controls', async t => {
  const p = await desk(t, 933, 620);
  const pairs = await p.evaluate(() => window.gestaltPairs);
  assert.ok(pairs.length >= 8);
  for (const {ko, en, screens} of pairs) {
    const ids = screens.map(item => item.id);
    assert.equal(new Set(ids).size, 2);
    for (const q of [ko, en]) {
      await p.fill('#query', q);
      assert.deepEqual(await screenIds(p, '#pairScreens article'), ids, q);
    }
    await p.click('#comparePair');
    await p.click('#detailZoom');
    await settle(p);
    for (const {id, focus:[x,y]} of screens) {
      const col = p.locator(`.column[data-id="${id}"]`);
      const box = await col.locator('img').boundingBox();
      const view = await col.locator('.pane').boundingBox();
      const dx = box.x + x * box.width / 100 - view.x;
      const dy = box.y + y * box.height / 100 - view.y;
      assert.ok(dx > 0 && dx < view.width && dy > 0 && dy < view.height, id);
    }
    assert.equal(await count(p, '.marker'), 0);
    await p.click('#back');
  }
});

test('a pair from My library retains local names and never offers a public link', async t => {
  const p = await desk(t, 360, 740);
  await p.tap('#add');
  await p.setInputFiles('#file', ['docs/reference-cases/google-dates.webp', 'docs/reference-cases/headspace-time.webp']);
  await p.tap('#saveImport');
  await p.waitForSelector('#pairScreens img[src^="blob:"]');
  const ids = await screenIds(p, '#pairScreens article');
  assert.equal(ids.length, 2);
  assert.ok(ids.every(id => id.startsWith('user-')));
  await p.tap('#comparePair');
  assert.deepEqual(await screenIds(p, '.column'), ids);
  assert.equal(await p.isVisible('#detailZoom'), false);
  await p.fill(`[data-note="${ids[1]}"]`, '공유하지 않을 메모');
  await p.tap('#manage');
  assert.equal(await p.isVisible('#copyPair'), false);
  await p.tap('#workspaces .close');
  await p.uncheck(`[data-included="${ids[1]}"]`);
  await p.tap('#write');
  const output = await p.inputValue('#requestOutput');
  assert.match(output, /google-dates\.webp/);
  assert.doesNotMatch(output, /headspace-time|공유하지|file:|blob:|data:/);
});

test('opening a different pair isolates existing selections and only saves a new comparison after an edit', async t => {
  const p = await desk(t);
  await choose(p, 'live-preview');
  await p.click('#compare');
  await p.fill('[data-note=live-preview]', '사내 자료');
  await p.click('#write');
  await p.fill('#brief', '작업 중인 요청');
  await p.keyboard.press('Escape');
  await p.click('#back');
  const original = await p.evaluate(() => localStorage.getItem('gestalt.desk.v1'));
  assert.equal(await text(p, '#comparePair'), '따로 비교');
  await p.click('#comparePair');
  await p.click('#detailZoom');
  await p.click('#write');
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /사내|작업 중인|Slack|표시 위치/);
  await p.keyboard.press('Escape');
  await p.click('#back');
  assert.equal(await p.evaluate(() => window.gestaltWorkspaces.boards().length), 1);
  assert.deepEqual(await screenIds(p, '#board .entry.selected'), ['live-preview']);
  await p.click('#comparePair');
  await p.fill('[data-note=canva-templates]', '새 카테고리');
  await p.uncheck('[data-included=miro-templates]');
  assert.equal(await text(p, '#exportCount'), '1');
  await p.click('#back');
  await p.click('#comparePair');
  assert.equal(await p.isChecked('[data-included=miro-templates]'), false);
  await p.click('#write');
  assert.match(await p.inputValue('#requestOutput'), /새 카테고리/);
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /Miro|사내|작업 중인/);
  await p.keyboard.press('Escape');
  assert.equal(await p.evaluate(() => window.gestaltWorkspaces.boards().length), 2);
  assert.equal(await p.evaluate(() => localStorage.getItem('gestalt.desk.v1')), original);
  await p.click('#manage');
  await p.click('[data-open-board="gestalt.desk.v1"]');
  assert.equal(await p.inputValue('[data-note=live-preview]'), '사내 자료');
});

test('keyboard and mouse marks stay at the visible location when entering from a focused pair', async t => {
  const p = await desk(t, 1440, 900);
  await p.click('#comparePair');
  await p.click('#detailZoom');
  await p.click('.options [data-view=canva-templates]');
  await p.waitForSelector('#surface.magnified');
  await p.locator('#pinboard img').evaluate(img => img.decode());
  await settle(p);
  const stage = await p.locator('.stage').boundingBox();
  const x = Math.round(stage.x + stage.width / 2);
  const y = Math.round(stage.y + stage.height / 2);
  const at = async (x, y) => {
    await settle(p);
    const pin = await p.locator('#pinboard .marker.current').boundingBox();
    assert.ok(Math.abs(pin.x + pin.width / 2 - x) < 1.1);
    assert.ok(Math.abs(pin.y + pin.height / 2 - y) < 1.1);
  };
  await p.mouse.click(x - 35, y + 20);
  await at(x - 35, y + 20);
  await p.click('#erase');
  await p.focus('#pinboard');
  await p.keyboard.press('Enter');
  await at(x, y);
  await p.keyboard.press('Shift+ArrowLeft');
  await at(x - 1, y);
  await p.keyboard.press('Escape');
  await p.setViewportSize({width:320, height:568});
  await p.click('.options [data-view=canva-templates]');
  await p.click('#erase');
  assert.equal(await p.locator('#viewer').evaluate(el => el.scrollTop), 0);
  await p.locator('#viewer').evaluate(el => el.scrollTop = el.scrollHeight);
  await p.keyboard.press('Escape');
  await p.click('.options [data-view=miro-templates]');
  await settle(p);
  assert.equal(await p.locator('#viewer').evaluate(el => el.scrollTop), 0);
});

test('phone details show both controls, and only deliberate marks appear in a saved comparison', async t => {
  const p = await desk(t, 390, 844);
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['strava-alerts', 'headspace-alerts']);
  await p.tap('.shot[data-view=headspace-alerts]');
  assert.ok(await p.isVisible('#viewer [data-pair=strava-alerts]'));
  await p.tap('#viewer .close');
  await p.tap('#comparePair');
  await p.tap('#detailZoom');
  const panes = p.locator('.pane');
  const a = await panes.first().boundingBox(), b = await panes.last().boundingBox();
  assert.equal(a.x, b.x);
  assert.ok(a.width > 335 && b.y > a.y + a.height && b.y + b.height < 844);
  assert.equal(await count(p, '.marker'), 0);
  await p.tap('.options [data-view=strava-alerts]');
  assert.ok(await p.isVisible('#surface.magnified'));
  const r = await p.locator('.stage').boundingBox();
  await p.touchscreen.tap(r.x + r.width / 2, r.y + r.height * .68);
  await p.fill('#viewer textarea', '권한을 설정하는 버튼');
  await p.tap('#viewer .close');
  await p.waitForSelector('.column .marker');
  const position = () => p.locator('.column .marker').getAttribute('style');
  const mark = await position();
  await p.tap('#detailZoom');
  assert.equal(await text(p, '#amount'), '100%');
  assert.ok((await panes.first().boundingBox()).x < (await panes.last().boundingBox()).x);
  await p.tap('#detailZoom');
  await p.setViewportSize({width:1024, height:768});
  await settle(p);
  assert.equal(await position(), mark);
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await count(p, '.column .marker'), 1);
  assert.equal(await position(), mark);
  assert.equal(await p.inputValue('[data-note=strava-alerts]'), '권한을 설정하는 버튼');
  assert.equal(await p.inputValue('[data-note=headspace-alerts]'), '');
});

test('returning from a preview restores a shared, unsaved comparison even on a narrow English screen', async t => {
  const p = await desk(t, 320, 620, '#compare=docs-edit,inplace-editor');
  await p.tap('#back');
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['docs-edit', 'inplace-editor']);
  await p.tap('#menu');
  await p.tap('#language');
  await p.focus('[data-example][aria-pressed=true]');
  await p.keyboard.press('End');
  await p.tap('#comparePair');
  await p.tap('#back');
  const selected = await p.locator('[data-example][aria-pressed=true]').boundingBox();
  const strip = await p.locator('.examples-nav').boundingBox();
  assert.ok(selected.x >= strip.x - 1 && selected.x + selected.width <= strip.x + strip.width + 1);
  await p.tap('#compare');
  assert.deepEqual(await screenIds(p, '.column'), ['docs-edit', 'inplace-editor']);
  assert.equal(await p.evaluate(() => window.gestaltWorkspaces.unsaved), true);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
  assert.equal(await p.evaluate(() => window.gestaltWorkspaces.boards().length), 1);
  await p.fill('[data-note=docs-edit]', '원문 유지');
  await p.reload();
  await ready(p);
  assert.deepEqual(await screenIds(p, '#pairScreens article'), ['docs-edit', 'inplace-editor']);
  await p.tap('#comparePair');
  assert.equal(await p.inputValue('[data-note=docs-edit]'), '원문 유지');
});

test('screens load locally, point to specific captures and offer a different related case', async t => {
  const p = await desk(t);
  const entries = await p.evaluate(async () => {
    // Also verify offscreen files which normal browsing only requests on scroll.
    for (const img of document.images) img.loading = 'eager';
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
  await p.click('#compare');
  await p.click('#write');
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

test('each screen has a visible avoid field that survives saving and export', async t => {
  const p = await desk(t, 1000, 800, '#compare=canva-templates,miro-templates');
  await p.fill('[data-note=canva-templates]', '검색 분류는 참고');
  await p.fill('[data-avoid=canva-templates]', '화면 아래로 너무 멀리 밀림');
  await p.tap('#write');
  assert.match(await p.inputValue('#requestOutput'), /피할 점 · 화면 아래로 너무 멀리 밀림/);
  await p.tap('#briefDialog .close');
  await p.reload();
  await ready(p);
  await p.tap('#compare');
  assert.equal(await p.inputValue('[data-avoid=canva-templates]'), '화면 아래로 너무 멀리 밀림');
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

test('a refs desk manifest keeps downloaded previews paired with their case links', async t => {
  const p = await desk(t);
  const manifest = {
    version: 1,
    captures: [
      { name: 'Live filter case', url: 'https://example.org/cases/live-filter', file: 'live-filter.webp' },
      { name: 'Preview case', url: 'https://example.org/cases/live-preview', file: 'live-preview.webp' }
    ]
  };
  await p.click('#add');
  await p.setInputFiles('#file', [
    { name: 'gestalt-desk.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(manifest)) },
    { name: 'sources.json', mimeType: 'application/json', buffer: Buffer.from('{}') },
    { name: 'live-filter.webp', mimeType: 'image/webp', buffer: await readFile('docs/reference-cases/live-filter.webp') },
    { name: 'live-preview.webp', mimeType: 'image/webp', buffer: await readFile('docs/reference-cases/live-preview.webp') }
  ]);
  await p.click('#saveImport');
  await p.waitForSelector('#board .shot img[src^="blob:"]');
  assert.equal(await count(p, '#board .shot'), 2);
  assert.deepEqual(await p.locator('#board .caption strong').allTextContents(), ['Live filter case', 'Preview case']);
  await p.fill('#query', 'Live filter case');
  assert.equal(await count(p, '#board .shot'), 1);
  await p.fill('#query', 'live-filter.webp');
  assert.equal(await count(p, '#board .shot'), 1);
  await p.fill('#query', 'https://example.org/cases/live-filter');
  assert.equal(await count(p, '#board .shot'), 1);
  await p.fill('#query', 'https://example.org/cases/live-filter-extra');
  assert.equal(await count(p, '#board .shot'), 0);
  await p.fill('#query', '');
  const picks = p.locator('#board [data-id^=user-] .pick');
  await picks.nth(0).click();
  await picks.nth(1).click();
  await p.click('#compare');
  assert.deepEqual(await p.locator('.column a').evaluateAll(items => items.map(item => item.href)), [
    'https://example.org/cases/live-filter', 'https://example.org/cases/live-preview'
  ]);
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
  const files = new Set();
  const p = await desk(t, 390, 844, '#compare=strava-alerts,headspace-alerts', files);
  await p.locator('.column img').evaluateAll(images => Promise.all(images.map(i => i.decode())));
  assert.deepEqual([...files].sort(), ['headspace-alerts.webp','strava-alerts.webp']);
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

test('existing drafts survive linked comparisons, personal notes never enter example briefs', async t => {
  const p = await desk(t);
  await p.evaluate(() => localStorage.setItem('gestalt.desk.v1', JSON.stringify({
    chosen: [['live-preview', true], ['google-dates', false]], brief:'고객사 작업', keep:'사내 용어',
    notes: [['google-dates',{note:'내부용 일정',point:[80,30]}],['live-preview',{note:'계정',point:null}]]
  })));
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await p.inputValue('[data-note=google-dates]'), '내부용 일정');
  const link = pageURL('docs/index.html') + '#compare=google-dates,momondo-date';
  await p.goto(link);
  await p.waitForSelector('[data-included=momondo-date]');
  assert.equal(await count(p, '.column'), 2);
  assert.equal(await count(p, '.marker'), 0);
  await p.click('#write');
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /고객사|사내|계정|내부용|Slack/);
  await p.keyboard.press('Escape');
  await p.fill('[data-note=google-dates]', '예시에서만 보이는 메모');
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await p.inputValue('[data-note=google-dates]'), '예시에서만 보이는 메모');
  await p.click('#manage');
  await p.click('[data-open-board="gestalt.desk.v1"]');
  assert.equal(await p.inputValue('[data-note=google-dates]'), '내부용 일정');
  assert.equal(await p.isChecked('[data-included=google-dates]'), false);
  await p.click('#write');
  assert.match(await p.inputValue('#requestOutput'), /고객사 작업/);
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /예시에서만/);
});

test('independently edited tabs keep both versions when they started on the same comparison', async t => {
  const p = await desk(t);
  await choose(p, 'live-preview');
  await p.click('#compare');
  const other = await p.context().newPage();
  await other.goto(pageURL('docs/index.html'));
  await ready(other);
  await other.click('#compare');
  await p.fill('[data-note=live-preview]', '먼저 쓴 탭');
  await other.fill('[data-note=live-preview]', '둘째 탭');
  assert.match(await text(other, '#deskTitle'), /복사본/);
  await other.reload();
  await ready(other);
  await other.click('#compare');
  assert.equal(await other.inputValue('[data-note=live-preview]'), '둘째 탭');
  await other.close();
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await p.inputValue('[data-note=live-preview]'), '먼저 쓴 탭');
  await p.click('#manage');
  assert.equal(await count(p, '#boardList [data-open-board]'), 1);
});

test('comparisons can be created, renamed and reopened on a phone', async t => {
  const p = await desk(t, 320, 568);
  await p.tap('#menu');
  await p.tap('#switcher');
  await p.fill('#newName', '새 비교함');
  await p.tap('#newForm button');
  await choose(p, 'canva-templates');
  await p.tap('#compare');
  await p.tap('#manage');
  await p.fill('#workName', '새 프로젝트 <data> ' + '긴이름'.repeat(12));
  await p.tap('#nameForm button');
  assert.equal(await count(p, '#deskTitle data'), 0);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
  await p.tap('#manage');
  await p.tap('[data-open-board]');
  assert.equal(await count(p, '.column'), 0);
  await p.tap('#manage');
  p.once('dialog', dialog => dialog.accept());
  await p.tap('[data-drop-board]');
  assert.equal(await count(p, '[data-open-board]'), 0);
});

test('swap, remove and undo preserve each screen’s mark, notes and inclusion state', async t => {
  const p = await desk(t, 375, 812);
  const order = () => p.locator('.column').evaluateAll(cols => cols.map(v => v.dataset.id));
  const ids = ['canva-templates','strava-alerts','live-preview','miro-templates'];
  for (const id of ids) await choose(p, id);
  await p.tap('#compare');
  await p.fill('[data-note=miro-templates]', '마지막 자료');
  await p.uncheck('[data-included=miro-templates]');
  await p.tap('.picture[data-view=miro-templates]');
  await p.tap('#pinboard');
  await p.keyboard.press('Escape');
  await p.tap('[data-swap-from=strava-alerts]');
  await p.tap('[data-swap-to=miro-templates]');
  assert.deepEqual(await order(), [ids[0], ids[3], ids[2], ids[1]]);
  assert.equal(await count(p, '.column:nth-child(2) .marker'), 1);
  assert.equal(await p.inputValue('.column:nth-child(2) textarea'), '마지막 자료');
  await p.tap('#undo');
  assert.deepEqual(await order(), ids);
  await p.tap('[data-remove=miro-templates]');
  assert.equal(await count(p, '.column'), 3);
  await p.tap('#undo');
  assert.deepEqual(await order(), ids);
  await p.tap('#clear');
  assert.equal(await text(p, '#count'), '0');
  await p.tap('#undo');
  assert.deepEqual(await order(), ids);
  assert.equal(await p.isChecked('[data-included=miro-templates]'), false);
});

test('a personal draft can find a second screen without leaving the comparison or leaking an excluded note', async t => {
  const p = await desk(t, 390, 844);
  await p.tap('#add');
  await p.setInputFiles('#file', 'docs/reference-cases/live-preview.webp');
  await p.fill('#customName', '내 시안 <초안>');
  await p.tap('#saveImport');
  await p.tap('#board [data-id^=user-] .pick');
  await p.fill('#query', '템플릿 검색');
  await p.tap('[data-action=widen]');
  assert.equal(await p.inputValue('#query'), '템플릿 검색');
  assert.equal(await text(p, '#total'), '2');
  await p.tap('#compare');
  await p.fill('.column textarea', '유지할 배치');
  await p.uncheck('.column input');
  await p.tap('.column .picture');
  await p.tap('#pinboard');
  await p.tap('#viewer .close');
  const [original] = await screenIds(p, '.column');
  await p.tap('#findMatch');
  assert.equal(await p.inputValue('#matchQuery'), '템플릿 검색');
  assert.equal(await text(p, '#matchAnchor strong'), '내 시안 <초안>');
  assert.equal(await count(p, '#matches button'), 2);
  await p.tap('[data-match=miro-templates]');
  assert.deepEqual(await screenIds(p, '.column'), [original, 'miro-templates']);
  assert.equal(await count(p, '.column:first-child .marker'), 1);
  await p.tap('#undo');
  assert.deepEqual(await screenIds(p, '.column'), [original]);
  await p.tap('#findMatch');
  await p.tap('[data-match=canva-templates]');
  await p.fill('[data-note=canva-templates]', '제외한 메모');
  await p.uncheck('[data-included=canva-templates]');
  await p.tap('[data-replace=canva-templates]');
  await p.tap('[data-match=miro-templates]');
  await p.tap('#write');
  const output = await p.inputValue('#requestOutput');
  assert.match(output, /Miro/);
  assert.doesNotMatch(output, /Canva|내 시안|유지할|제외한|live-preview\.webp|blob:/);
  await p.tap('#briefDialog .close');
  await p.reload();
  await ready(p);
  await p.tap('#compare');
  await p.tap('[data-replace=miro-templates]');
  assert.match(await text(p, '[data-match=canva-templates] em'), /제외/);
  await p.tap('[data-match=canva-templates]');
  assert.deepEqual(await screenIds(p, '.column'), [original, 'canva-templates']);
  assert.equal(await p.inputValue('.column:first-child textarea'), '유지할 배치');
  assert.equal(await count(p, '.column:first-child .marker'), 1);
  assert.equal(await p.inputValue('[data-note=canva-templates]'), '제외한 메모');
  assert.equal(await text(p, '#exportCount'), '0');
  await p.tap('#manage');
  assert.ok(await p.isHidden('#sharePair'));
});

test('replacing one side keeps manual zoom and the other pane’s scroll position through undo', async t => {
  const p = await desk(t, 1440, 900, '#compare=canva-templates,miro-templates');
  const pane = p.locator('.column:first-child .pane');
  const position = () => pane.evaluate(el => [el.scrollLeft, el.scrollTop]);
  await p.locator('#scale').fill('250');
  await settle(p);
  await pane.evaluate(el => el.scrollTo(180, 350));
  const before = await position();
  assert.deepEqual(before, [180,350]);
  await p.click('[data-replace=miro-templates]');
  await p.fill('#matchQuery', 'Slack');
  await p.keyboard.press('ArrowDown');
  assert.equal(await p.getAttribute(':focus', 'data-match'), 'live-preview');
  await p.keyboard.press('Enter');
  await settle(p);
  assert.deepEqual(await position(), before);
  assert.equal(await text(p, '#deskTitle'), 'Canva · Slack');
  assert.equal(await p.evaluate(() => location.hash), '');
  assert.equal(await p.getAttribute(':focus', 'data-replace'), 'live-preview');
  await p.keyboard.press('Control+z');
  await settle(p);
  assert.equal(await text(p, '#deskTitle'), 'Canva · Miro');
  assert.deepEqual(await position(), before);
  await p.click('#manage');
  await p.fill('#workName','A named comparison');
  await p.click('#nameForm button');
  await p.click('[data-replace=canva-templates]');
  await p.fill('#matchQuery', 'no-such-feature');
  await p.click('[data-action=all-matches]');
  await p.fill('#matchQuery', 'live-preview');
  await p.keyboard.press('Enter');
  assert.deepEqual(await screenIds(p, '.column'), ['live-preview', 'miro-templates']);
  assert.equal(await text(p, '#deskTitle'), 'A named comparison');
});

test('the chooser reflects removal of a candidate or the fixed screen in a second tab', async t => {
  const p = await desk(t, 320, 610);
  await p.tap('#add');
  await p.setInputFiles('#file', ['docs/reference-cases/live-filter.webp','docs/reference-cases/live-preview.webp']);
  await p.tap('#saveImport');
  await p.waitForSelector('#board [data-id^=user-] .pick');
  const [first, second] = await screenIds(p, '#board .entry');
  await choose(p, first);
  await p.tap('#compare');
  await p.tap('#findMatch');
  await p.tap('#onlyMine');
  assert.equal(await count(p, '[data-match]'), 1);
  assert.equal(await p.getAttribute('[data-match]', 'data-match'), second);
  const other = await p.context().newPage();
  other.setDefaultTimeout(5000);
  await other.goto(pageURL('docs/index.html'));
  await ready(other);
  for (const id of [second,first]) {
    await other.click(`#board .shot[data-view="${id}"]`);
    other.once('dialog', d => d.accept());
    await other.click('#viewer .delete');
    await p.waitForSelector(`[data-match="${id}"]`,{state:'detached'});
    if (id === second) {
      assert.ok(await p.isVisible('#match'));
      assert.ok(await p.isHidden('#onlyMine'));
      assert.equal(await count(p, '[data-match]'), 30);
    }
  }
  await p.waitForSelector('#comparison .empty');
  assert.ok(await p.isHidden('#match'));
  assert.equal(await text(p, '#count'), '0');
  assert.equal(await text(p, '#deskCount'), '0');
});

test('zoomed images can be dragged without opening details or moving a mark', async t => {
  const p = await desk(t);
  await choose(p, 'strava-alerts');
  await choose(p, 'live-preview');
  await p.click('#compare');
  await p.fill('#scale', '300');
  const pane = p.locator('.pane').first();
  async function pan(locator) {
    const bounds = await locator.boundingBox();
    await p.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height * .7);
    await p.mouse.down();
    await p.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height * .3, {steps:5});
    await p.mouse.up();
  }
  await pan(pane);
  assert.ok(await pane.evaluate(el => el.scrollTop > 80));
  assert.equal(await count(p, 'dialog[open]'), 0);
  await p.click('[data-remove=live-preview]');
  await settle(p);
  const center = await pane.evaluate(el => {
    const r = el.getBoundingClientRect();
    return document.elementFromPoint(r.x + r.width/2, r.y + r.height/2).tagName;
  });
  assert.equal(center, 'IMG');
  await p.locator('.picture').first().click();
  await p.click('#magnify');
  await pan(p.locator('.stage'));
  assert.equal(await count(p, '#pinboard .marker'), 0);
  await p.click('#pinboard');
  assert.equal(await count(p, '#pinboard .marker'), 1);
});

test('the shared URL only contains two public screen IDs, even in local file mode', async t => {
  const p = await desk(t);
  await choose(p, 'miro-templates');
  await choose(p, 'canva-templates');
  await p.click('#add');
  await p.fill('#customUrl','https://example.org/private-draft');
  await p.click('#saveImport');
  await p.click('.site .pick');
  await p.click('#compare');
  await p.fill('[data-note=miro-templates]', 'private');
  await p.click('#manage');
  assert.ok(await p.isHidden('#sharePair'));
  await p.keyboard.press('Escape');
  await p.uncheck('.column:last-child input');
  await p.click('#manage');
  await p.click('#copyPair');
  assert.equal(await p.evaluate(() => window.copied), 'https://hoonex.github.io/gestalt-design-skill/#compare=miro-templates,canva-templates');
});

test('the shared library updates other tabs and cleans only the deleted file across drafts', async t => {
  const p = await desk(t);
  const other = await p.context().newPage();
  other.setDefaultTimeout(5000);
  await other.goto(pageURL('docs/index.html'));
  await ready(other);
  await other.click('#switcher');
  await other.fill('#newName', '새 작업');
  await other.click('#newForm button');
  await p.click('#add');
  await p.setInputFiles('#file', 'docs/reference-cases/live-filter.webp');
  await p.click('#saveImport');
  for (const tab of [p, other]) {
    await tab.waitForSelector('#board .shot img[src^="blob:"]');
    await tab.click('#board [data-id^=user-] .pick');
    await tab.click('#home');
    await choose(tab, 'live-preview');
    await tab.click('#compare');
    await tab.fill('[data-note^=user-]', tab === p ? '첫 비공개 메모' : '둘째 비공개 메모');
    await tab.fill('[data-note=live-preview]', tab === p ? '남을 첫 메모' : '남을 둘째 메모');
  }
  await other.click('#write');
  assert.match(await other.inputValue('#requestOutput'), /둘째 비공개 메모/);
  await p.click('#comparison [data-id^=user-] .picture');
  let warning;
  p.once('dialog', async d => { warning = d.message(); await d.dismiss(); });
  await p.click('.delete');
  assert.match(warning, /비교함 2곳/);
  assert.equal(await count(p, '.column'), 2);
  p.once('dialog', d => d.accept());
  await p.click('.delete');
  await other.waitForFunction(() => !document.querySelector('#requestOutput').value.includes('비공개'));
  await other.keyboard.press('Escape');
  assert.equal(await count(other, '.column'), 1);
  assert.equal(await other.inputValue('[data-note=live-preview]'), '남을 둘째 메모');
  await other.fill('[data-note=live-preview]', '둘째 수정');
  assert.equal(await text(other, '#deskTitle'), '새 작업');
  await p.waitForSelector('#viewer', {state:'hidden'});
  await p.fill('[data-note=live-preview]', '첫 수정');
  const saved = await p.evaluate(() => Object.values(localStorage));
  assert.doesNotMatch(saved.join(''), /비공개|user-|복사본/);
  assert.equal(saved.filter(s => s.includes('수정')).length, 2);
  await other.close();
});

test('temporarily missing IndexedDB cannot erase personal notes when saving a public selection', async t => {
  const p = await desk(t);
  await p.click('#add');
  await p.setInputFiles('#file','docs/reference-cases/strava-alerts.webp');
  await p.click('#saveImport');
  await p.waitForSelector('#board .shot img[src^="blob:"]');
  await p.click('#board .pick');
  await p.click('#compare');
  await p.fill('[data-note^=user-]', '원본과 함께 보관');
  await p.addInitScript(() => {
    if (sessionStorage.getItem('test-block-indexeddb')) {
      Object.defineProperty(window, 'indexedDB', { get() { throw Error('Storage blocked'); } });
    }
  });
  await p.evaluate(() => sessionStorage.setItem('test-block-indexeddb','1'));
  await p.reload();
  await ready(p);
  assert.equal(await text(p, '#count'), '0');
  await choose(p, 'live-preview');
  await p.click('#compare');
  await p.fill('[data-note=live-preview]', '작업 계속');
  await p.click('#write');
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /원본과 함께 보관/);
  await p.evaluate(() => sessionStorage.removeItem('test-block-indexeddb'));
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await count(p, '.column'), 2);
  assert.equal(await p.inputValue('[data-note^=user-]'), '원본과 함께 보관');
  assert.equal(await p.inputValue('[data-note=live-preview]'), '작업 계속');
});
test('long captures stay legible and preserve the exact marked row across zoom and rotation', async t => {
  const p = await desk(t, 390, 844);
  const png = await p.evaluate(() => {
    const c = document.createElement('canvas');
    c.width = 390;
    c.height = 9985;
    return c.toDataURL().split(',')[1];
  });
  await p.tap('#add');
  await p.setInputFiles('#file', {name:'long.png', mimeType:'image/png', buffer:Buffer.from(png,'base64')});
  await p.tap('#saveImport');
  await p.waitForSelector('.shot img.tall');
  await p.tap('#board .shot');
  await p.waitForSelector('#pinboard img.tall');
  await settle(p);
  const stage = await p.locator('.stage').boundingBox();
  const image = await p.locator('#pinboard').boundingBox();
  assert.ok(image.width > 300 && image.height > stage.height * 12);
  await p.locator('.stage').evaluate(el => el.scrollTop = 6719);
  const x = Math.round(stage.x + 35);
  const y = Math.round(stage.y + stage.height - 36);
  await p.touchscreen.tap(x, y);
  const spot = await p.locator('#viewer .marker').boundingBox();
  assert.ok(Math.abs(spot.x + spot.width / 2 - x) <= 1);
  assert.ok(Math.abs(spot.y + spot.height / 2 - y) <= 1);
  const centered = async selector => {
    await settle(p);
    const offset = await p.locator(selector).evaluate(el => {
      const r = el.getBoundingClientRect();
      const m = el.querySelector('.marker').getBoundingClientRect();
      return Math.abs(m.y + m.height / 2 - r.y - el.clientHeight / 2);
    });
    assert.ok(offset < 2, 'Vertical distance from marked point to viewport center was ' + offset);
  };
  await p.tap('#magnify');
  await centered('.stage');
  await p.setViewportSize({width:1152, height:760});
  await centered('.stage');
  await p.tap('#viewer .pick');
  await p.tap('#viewer .close');
  await p.tap('#compare');
  await p.waitForSelector('.pane img.tall');
  await centered('.pane');
  await p.fill('#scale','275');
  await centered('.pane');
  await p.reload();
  await ready(p);
  await p.click('#compare');
  await p.waitForSelector('.pane img.tall');
  await centered('.pane');
});
test('a mark near a corner stays under the pointer and centers on zoom', async t => {
  const p = await desk(t, 768, 1024, '#compare=canva-templates,miro-templates');
  for (const width of [768, 320]) {
    await p.setViewportSize({width, height:width === 768 ? 1024 : 568});
    await p.locator('.column .picture').first().tap();
    await p.locator('#pinboard img').evaluate(img => img.decode());
    await settle(p);
    const r = await p.locator('#pinboard').boundingBox();
    const x = Math.round(r.x + r.width * 0.973), y = Math.round(r.y + r.height * 0.025);
    await p.touchscreen.tap(x, y);
    const spot = await p.locator('#viewer .marker').boundingBox();
    assert.ok(Math.abs(spot.x + spot.width / 2 - x) < 1);
    assert.ok(Math.abs(spot.y + spot.height / 2 - y) < 1);
    await p.tap('#magnify');
    await settle(p);
    const stage = await p.locator('.stage').boundingBox();
    const mark = await p.locator('#viewer .marker').boundingBox();
    assert.ok(Math.abs(mark.x + mark.width / 2 - stage.x - stage.width / 2) < 2);
    assert.ok(Math.abs(mark.y + mark.height / 2 - stage.y - stage.height / 2) < 2);
    await p.tap('#erase');
    await p.tap('#viewer .close');
  }
});
test('each screen keeps its own numbered notes across swapping, zoom and refresh', async t => {
  const p = await desk(t);
  await choose(p, 'canva-templates');
  await choose(p, 'miro-templates');
  await choose(p, 'strava-alerts');
  await p.click('#compare');
  const mark = async (x, y, note) => {
    const image = await p.locator('#pinboard').boundingBox();
    await p.mouse.click(image.x + x * image.width, image.y + y * image.height);
    await p.fill('#viewer textarea', note);
  };
  for (const [id, a, b] of [['canva-templates', '검색창 너비', '분류 간격'], ['miro-templates', '추천 검색어', '비공개 필터']]) {
    await p.click(`.column[data-id=${id}] .picture`);
    await p.locator('#pinboard img').evaluate(img => img.decode());
    await mark(.34, .32, a);
    await p.click('#addMark');
    assert.equal(await p.inputValue('#viewer textarea'), '');
    await mark(.77, .64, b);
    await p.click('#viewer .marker.secondary');
    assert.equal(await p.inputValue('#viewer textarea'), a);
    await p.click('#viewer .close');
  }
  await p.click('.column[data-id=miro-templates] [data-mark="1"]');
  await p.uncheck('[data-included=miro-templates]');
  await p.click('[data-swap-from=canva-templates]');
  await p.click('[data-swap-to=miro-templates]');
  await p.fill('#scale','275');
  await settle(p);
  const marks = await p.locator('.pane:has(.marker)').evaluateAll(panes => panes.map(pane => {
    const m = pane.querySelector('.marker.current').getBoundingClientRect();
    const r = pane.getBoundingClientRect();
    return [Math.abs(m.x + m.width/2 - r.x - pane.clientWidth/2), Math.abs(m.y + m.height/2 - r.y - pane.clientHeight/2)];
  }));
  assert.equal(marks.length, 2);
  assert.ok(marks.flat().every(n => n < 2));
  await p.reload();
  await ready(p);
  await p.click('#compare');
  assert.equal(await p.locator('.column').first().getAttribute('data-id'), 'miro-templates');
  assert.equal(await p.inputValue('[data-note=miro-templates]'), '비공개 필터');
  assert.equal(await p.inputValue('[data-note=canva-templates]'), '검색창 너비');
  assert.equal(await count(p, '.pane .marker'), 4);
  await p.click('#write');
  const output = await p.inputValue('#requestOutput');
  assert.match(output, /표시 위치 1 .+\n  내 메모 1 · 검색창 너비\n  표시 위치 2 .+\n  내 메모 2 · 분류 간격/);
  assert.doesNotMatch(output, /추천 검색어|Miro|비공개 필터/);
});

test('close marks remain individually accessible and cancelling a new mark keeps the last note', async t => {
  const p = await desk(t, 375, 812, '#compare=canva-templates,miro-templates');
  await p.locator('.column .picture').first().tap();
  await p.locator('#pinboard').focus();
  await p.keyboard.press('Enter');
  await p.fill('#viewer textarea','검색창');
  await p.tap('#addMark');
  await p.keyboard.press('Enter');
  await p.keyboard.press('ArrowRight');
  await p.fill('#viewer textarea','검색어');
  assert.equal(await count(p, '#viewer .marker:visible'), 1);
  assert.equal(await count(p, '#viewer .mark-choices button'), 2);
  await p.tap('#viewer [data-mark="0"]');
  assert.equal(await p.inputValue('#viewer textarea'), '검색창');
  await p.tap('#addMark');
  await p.tap('#viewer .close');
  await p.waitForSelector('.column .mark-choices');
  assert.equal(await count(p, '.column .mark-choices button'), 2);
  assert.equal(await p.inputValue('[data-note=canva-templates]'), '검색창');
  const columns = await p.locator('.column').evaluateAll(items => items.map(item =>
    ['.pane','textarea'].map(selector => item.querySelector(selector).getBoundingClientRect().y)));
  assert.deepEqual(columns[0], columns[1]);
  await p.click('.column [data-mark="1"]');
  await p.locator('.column .options button').first().tap();
  assert.equal(await p.inputValue('#viewer textarea'), '검색어');
  p.once('dialog', d => d.dismiss());
  await p.tap('#erase');
  assert.equal(await p.inputValue('#viewer textarea'), '검색어');
  p.once('dialog', d => d.accept());
  await p.tap('#erase');
  assert.equal(await p.inputValue('#viewer textarea'), '검색창');
  await p.tap('#viewer .close');
  await p.tap('#write');
  assert.match(await p.inputValue('#requestOutput'), /내 메모 · 검색창/);
  assert.doesNotMatch(await p.inputValue('#requestOutput'), /내 메모.*검색어/);
});
test('a narrow screen can select and edit the last of many notes without losing line breaks', async t => {
  const p = await desk(t, 320, 568, '#compare=canva-templates,miro-templates');
  await p.locator('.column .picture').first().tap();
  const multiline = '\n\n  검색창 & <필터>\n  두 번째 줄\n';
  for (let i = 0; i < 8; i++) {
    if (i) await p.tap('#addMark');
    await p.locator('#pinboard').focus();
    await p.keyboard.press('Enter');
    await p.fill('#viewer textarea',i === 7 ? multiline : '메모 ' + (i + 1));
  }
  const visible = selector => p.locator(selector + ' .mark-choices').evaluate(group => {
    const active = group.querySelector('[aria-pressed=true]').getBoundingClientRect();
    const box = group.getBoundingClientRect();
    return active.left >= box.left - 1 && active.right <= box.right + 1 && box.right <= innerWidth;
  });
  assert.equal(await visible('#viewer'), true);
  await p.tap('#viewer [data-mark="0"]');
  await p.tap('#viewer [data-mark="7"]');
  assert.equal(await p.inputValue('#viewer textarea'), multiline);
  await p.tap('#viewer .close');
  await p.reload();
  await ready(p);
  await p.tap('#compare');
  assert.equal(await visible('#comparison'), true);
  assert.equal(await p.inputValue('[data-note=canva-templates]'), multiline);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
});
test('Undo remains usable in the viewer and leaves text undo to the editor', async t => {
  const p = await desk(t, 320, 568);
  await choose(p, 'canva-templates');
  await p.tap('.shot[data-view=canva-templates]');
  await p.tap('#viewer .pick');
  const add = await p.locator('#viewer .pick').boundingBox();
  const undo = await p.locator('#viewer #undo').boundingBox();
  assert.ok(undo.y > add.y + add.height);
  await p.tap('#undo');
  assert.equal(await text(p, '#count'), '1');
  await p.tap('#viewer .pick');
  await p.locator('#viewer textarea').press('a');
  await p.keyboard.press('Control+z');
  assert.equal(await p.inputValue('#viewer textarea'), '');
  assert.equal(await text(p, '#count'), '0');
  await p.locator('#viewer .pick').focus();
  await p.keyboard.press('Control+z');
  assert.equal(await text(p, '#count'), '1');
  await p.tap('#viewer .pick');
  await p.tap('#viewer .close');
  await p.tap('#undo');
  assert.equal(await text(p, '#count'), '1');
  assert.equal(await count(p, '#notice'), 1);
});
test('search connects an archive pattern with matching screens and preserves the filter on return', async t => {
  const p = await desk(t, 390,844);
  await p.fill('#query', '모바일 알림 권한');
  await p.tap('[data-filter=mobile]');
  assert.equal(await text(p, '#total'), '3');
  await p.tap('#moreSources button');
  assert.equal(await p.locator('.site>a').first().getAttribute('href'), 'https://ui-patterns.com/patterns/PermissionPriming');
  await p.tap('.capture-toggle');
  assert.equal(await count(p, '.source-results .shot'), 3);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth),390);
  await choose(p, 'headspace-alerts');
  await choose(p, 'strava-alerts');
  await p.tap('#compare');
  assert.deepEqual(await p.locator('.column').evaluateAll(xs => xs.map(x => x.dataset.id)), ['headspace-alerts','strava-alerts']);
  await p.tap('#back');
  assert.equal(await p.getAttribute('.capture-toggle', 'aria-expanded'), 'true');
  await p.tap('#moreSources button');
  assert.equal(await p.inputValue('#query'), '모바일 알림 권한');
  assert.equal(await p.getAttribute('[data-filter=mobile]', 'aria-pressed'), 'true');
  assert.equal(await count(p, '.tiles.phones .selected'), 2);
});

test('a directory lead with no built-in capture can collect and display a local screenshot', async t => {
  const p = await desk(t);
  await p.fill('#query','슬라이더');
  assert.equal(await count(p, '#board .shot'), 0);
  assert.ok(await count(p, '#board .site') > 0);
  await p.locator('#board [data-attach]').first().click();
  const url = 'https://coss.com/ui/docs/components/slider';
  assert.equal(await p.inputValue('#customUrl'), url);
  await p.fill('#customName','음량 조절기');
  await p.setInputFiles('#file','docs/reference-cases/live-preview.webp');
  await p.click('#saveImport');
  await p.waitForSelector('.shot img[src^="blob:"]');
  await p.fill('#query','슬라이더');
  await p.click('[data-section=sources]');
  assert.equal(await p.inputValue('#query'),'슬라이더');
  await p.click('.capture-toggle');
  assert.equal(await count(p, '.source-results .entry'), 1);
  await p.click('.source-results .pick');
  await p.click('#compare');
  assert.equal(await p.getAttribute('.column a','href'), url);
  await p.click('#write');
  assert.match(await p.inputValue('#requestOutput'), /음량 조절기[\s\S]*\/ui\/docs\/components\/slider/);
  await p.keyboard.press('Escape');
  await p.click('#back');
  await p.fill('#query','음량 조절기');
  await p.click('#moreSources button');
  assert.equal(await count(p,'#board .shot'),1);
});
