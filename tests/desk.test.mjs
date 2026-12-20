import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';

let browser;
before(async () => { browser = await launchBrowser(); });
after(async () => { await browser?.close(); });

async function desk(t, width = 1280, height = 800, hash = '') {
  const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce', hasTouch: true });
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push('Unexpected outbound request ' + req.url());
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
