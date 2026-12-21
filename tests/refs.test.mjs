import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {plan, sources, extract, rank, discover} from '../skills/gestalt-design/scripts/refs.mjs';

const script = fileURLToPath(new URL('../skills/gestalt-design/scripts/refs.mjs',import.meta.url));
const cli = (...args) => spawnSync(process.execPath,[script,...args],{encoding:'utf8',cwd:tmpdir()});

test('the copied skill can route Korean and English tasks from another working directory',()=>{
  assert.equal(sources.size,60);
  for (const topic of cli('--list').stdout.trim().split(' ')) {
    const {gallery,index,alternatives}=plan('',topic);
    assert.notEqual(new URL(gallery.url).hostname,new URL(index.url).hostname);
    for (const item of [gallery,index,...alternatives]) assert.ok(item.question && item.url.startsWith('https://'));
  }
  const result=JSON.parse(cli('휴대폰에서 재고 관리 표 필터').stdout);
  assert.equal(result.mode,'offline');
  assert.equal(result.gallery.url,'https://ui-patterns.com/patterns/TableFilter');
  assert.equal(result.index.url,'https://www.hyperui.dev');
  assert.equal(plan('예약 시간 선택').topic,'booking');
  assert.equal(plan('AI chat file upload').index.url,'https://www.prompt-kit.com');
  assert.equal(plan('상점가 간판').topic,'local');
  assert.equal(plan('magazine typography').topic,'editorial');
  assert.equal(plan('cafe').topic,'dining');
  assert.equal(plan('sports match').topic,'sport');
  assert.equal(plan('denim','nav').gallery.url,'https://www.navbar.gallery');
  assert.equal(plan('unknown').topic,'explore');
  const alternatives=plan('한글 글꼴과 배경 질감').alternatives.map(item=>item.url);
  assert.ok(alternatives.includes('https://noonnu.cc') && alternatives.includes('https://haikei.app'));
  assert.ok(plan('아이콘').alternatives.some(item=>item.url==='https://iconoir.com'));
  assert.equal(cli('--topic','bogus').status,2);
  assert.equal(cli('--images','reference','website').status,2);
  assert.equal(cli('--offset','-2','website').status,2);
});

test('public listing extraction pairs each case with its own preview and ignores off-site links',()=>{
  const base='https://webdesignclip.com/category/local-info/';
  const example = (slug,src,alt) => '<figure><img src="'+src+'" alt="'+alt+'"><a href="'+slug+'" aria-label="Detail"></a></figure>';
  const html=example('/a/','/street.jpg','商店街')+example('/b/','/shop.jpg','shop')+
     example('https://other.example/a/','/x.jpg','wrong page')+example('/bad/','https://other.example/ad','wrong image');
  const cases=extract(base,html+html);
  assert.equal(cases.length,2);
  assert.equal(cases[0].image,'https://webdesignclip.com/street.jpg');
  assert.equal(cases[1].page,'https://webdesignclip.com/b/');
  assert.equal(rank(cases,'동네 상점가')[0].label,'商店街');
  assert.equal(rank(cases,'shop')[0].label,'shop');
  assert.equal(rank(cases,'shop','',1)[0].label,'商店街');
  const [item]=extract('https://ui-patterns.com/patterns/undo','<a href="#screenshot-7"><img alt="Example" src="/uploads/x.webp"></a>');
  assert.equal(item.page,'https://ui-patterns.com/patterns/undo#screenshot-7');
  assert.equal(item.image,'https://ui-patterns.com/uploads/x.webp');
});

test('different gallery layouts preserve direct case URLs',()=>{
  const fixtures=[
    ['https://www.navbar.gallery','<a href="/navbar/new"><img src="https://cdn.navbar.gallery/n.avif"></a>','/navbar/new'],
    ['https://sankoudesign.com/','<figure><img src="data:," data-src="/one.jpg"></figure><a href="https://sankoudesign.com/web/name/">','/web/name/'],
    ['https://fontsinuse.com/','<a href="/uses/5/book"><picture><img src="https://assets.fontsinuse.com/x.jpg"></picture></a>','/uses/5/book'],
    ['https://httpster.net/','<article><img src="/work.webp"><a href="/website/site/">Site</a></article>','/website/site/'],
    ['https://coss.com/ui','<a href="/ui/docs/components/slider">Slider</a>','/ui/docs/components/slider'],
    ['https://www.hyperui.dev','<a href="/components/application/tables">Tables</a>','/components/application/tables'],
    ['https://www.prompt-kit.com','<a href="/docs/message">Message</a>','/docs/message']
  ];
  for(const [url,html,path] of fixtures) assert.equal(extract(url,html)[0].page,new URL(path,url).href);
});

test('live selection ranks locally and reports blocked, exhausted or empty indexes honestly',async()=>{
  const brief='비공개 열쇠표 각인';
  const {index,targets}=plan(brief);
  const pages=['undo','Wizard','LivePreview','InplaceEditor'];
  const requests=[];
  const read=async url=>{
    requests.push(url);
    return {bytes:Buffer.from(pages.map(p=>'<a href="/patterns/'+p+'"></a>').join(''))};
  };
  const result=await discover(index,brief,targets,0,read);
  assert.deepEqual(requests,['https://ui-patterns.com/patterns']);
  assert.deepEqual(result.cases.map(item=>item.label),['LivePreview','undo','InplaceEditor']);
  assert.ok((await discover(index,brief,targets,4,read)).error);
  for (const broken of [()=>({bytes:Buffer.from('<html>login</html>')}),()=>{ throw Error('Timeout') }]) {
    const failed=await discover(index,brief,targets,0,broken);
    assert.ok(failed.error && !failed.cases);
  }
});

test('existing image folders cannot be overwritten',async()=>{
  const dir=await mkdtemp(join(tmpdir(),'gestalt-refs-'));
  try{
    const run=cli('--images',dir,'--live','booking');
    assert.equal(run.status,2);
    assert.match(run.stderr,/EEXIST/);
  } finally { await rm(dir,{recursive:true}) }
});
test('lookup distinguishes alerts, templates, onboarding and typography from graph references', () => {
  for (const [brief, pattern] of [
    ['모바일 알림 권한을 요청할 때','PermissionPriming'], ['notification opt-in','PermissionPriming'],
    ['알림 설정','PermissionPriming'],
    ['반복 알림 설정','ReminderScheduler'], ['template search','TemplateGallery'],
    ['첫 사용 체크리스트','OnboardingChecklist'], ['시작 안내 투어','OnboardingCarousel'],
    ['빈 화면','BlankSlate'], ['empty search results','BlankSlate'], ['되돌리기','undo'], ['table filters','TableFilter']
  ]) {
    assert.equal(plan(brief).gallery.url, 'https://ui-patterns.com/patterns/' + pattern);
  }
  assert.equal(plan('inline editing').topic, 'editor');
  for (const query of ['인라인 편집', 'inline editing', 'in-place edit']) {
    assert.equal(plan(query).gallery.url, 'https://ui-patterns.com/patterns/InplaceEditor');
  }
  for (const brief of ['magazine typography','photography portfolio']) {
    assert.ok(!plan(brief).alternatives.some(item => /d3-graph-gallery|tremor\.so/.test(item.url)));
  }
  assert.ok(plan('line graphs').alternatives.some(item => item.url.includes('d3-graph-gallery')));
});

async function deskLibrary() {
  const context = {window:{}};
  for (const file of ['catalog.js','reference-cases.js','library.js']) {
    runInNewContext(await readFile(new URL('../docs/' + file, import.meta.url), 'utf8'), context);
  }
  return context.window.gestaltLibrary;
}

test('screen searches respect devices, matching tasks, named products and exact source links', async () => {
  const library = await deskLibrary();
  const ids = q => Array.from(library.findScreens(q), item => item.id);
  for (const screen of library.screens) {
    for (const q of [screen.id, screen.name, screen.ko, screen.en, screen.url, screen.original]) {
      assert.ok(ids(q).slice(0,3).includes(screen.id), screen.id + ' · ' + q);
    }
  }
  for (const q of ['모바일 알림 권한','mobile notification permission','푸시알림을 허용할 때']) {
    assert.deepEqual(ids(q).sort(), ['duolingo-alerts','headspace-alerts','strava-alerts']);
  }
  for (const q of ['알림 설정', 'notification settings']) {
    assert.deepEqual(ids(q).sort(), ['duolingo-alerts','headspace-alerts','strava-alerts']);
  }
  for (const q of ['템플릿 검색', 'template search']) {
    assert.deepEqual(ids(q).sort(), ['canva-templates','miro-templates']);
  }
  for (const q of ['빈 검색 결과', 'empty search results']) {
    assert.deepEqual(ids(q), ['amplitude-empty']);
  }
  for (const q of ['인라인 편집', 'inline editing']) {
    assert.deepEqual(ids(q).sort(), ['docs-edit', 'inplace-editor']);
  }
  assert.deepEqual(ids('onboarding checklist').sort(), ['headspace-today', 'mailchimp-tasks', 'strava-tasks', 'trello-board']);
  assert.deepEqual(ids('autocomplete search'), []);
  assert.deepEqual(ids('모바일 예약 시간 선택'), ['headspace-time']);
  assert.deepEqual(ids('Headspace permission'), ['headspace-alerts']);
  assert.deepEqual(ids('빈 화면'), ['amplitude-empty']);
  assert.deepEqual(ids('실시간미리보기'), ['live-preview']);
  assert.deepEqual(ids('table filters').sort(), ['table-filter-controls','table-filter-jobs','table-filter-list']);
  assert.equal(ids('웹').length,23);
  assert.equal(ids('모바일').length,7);
  assert.equal(ids('design system').length,0);
  assert.ok(!library.findSources('mobile booking time picker').some(item => item.url === 'https://realtimecolors.com'));
  assert.equal(library.findSources('잡지')[0].url, 'https://httpster.net/type/magazine/');
  assert.equal(library.findSources('japan')[0].url, 'https://muuuuu.org');
});

test('all directory names and addresses remain searchable, including older saved destinations', async () => {
  const lib = await deskLibrary();
  for (const item of lib.entries) {
    assert.equal(lib.findSources(item.name)[0].url, item.url);
    assert.equal(lib.findSources(item.url)[0].url, item.url);
  }
  for (const url of ['https://httpster.net/style/non-standard-layout/', 'https://webdesignclip.com/category/design/']) {
    assert.equal(lib.get(url).url, url);
  }
  for (const [q, path] of [['모바일 예약','CalendarPicker'],['mobile notifications','PermissionPriming'],
    ['템플릿 검색','TemplateGallery'],['빈 화면','BlankSlate'],['시작 안내','OnboardingCarousel']]) {
    assert.equal(lib.findSources(q)[0].url, 'https://ui-patterns.com/patterns/' + path);
  }
  assert.ok(!lib.findSources('타이포그래피').some(item => item.url.includes('d3-graph-gallery')));
});

test('personal screens stay searchable by title, file name and the task at their source', async () => {
  const lib = await deskLibrary();
  const records = [
    ['새앱 알림 권한','mobile','알림창.png','https://my.example.org'],
    ['빈 검색 결과','web','none.png'],
    ['인라인 편집','web','work_619.png'],
    ['Notification opt-in','mobile','demo.avif'],
    ['Spotlight','mobile','3.webp','https://ui-patterns.com/patterns/PermissionPriming#screenshot-731'],
    ['음량 조절기','web','mixer-control.avif','https://coss.com/ui/docs/components/slider'],
    ['다른 작업','web','my_file.png'],
    ['표 필터','web','목록.webp','https://ui-patterns.com/patterns/TableFilter#screenshot-555']
  ];
  lib.screens.unshift(...records.map(([name, platform, fileName, url], i) =>
    ({ id:'user-'+i, name, platform, fileName, url, custom:true, tags:[], image:'blob:test' })));
  const names = (q, section='mine') => Array.from(lib.findScreens(q, section), item => item.name);
  for (const [name,,file] of records) {
    assert.ok(names(name).includes(name), name);
    assert.deepEqual(names(file), [name], file);
  }
  for (const query of ['모바일 알림 권한', 'mobile notification permission']) {
    assert.deepEqual(names(query).sort(), ['새앱 알림 권한', 'Notification opt-in', 'Spotlight'].sort());
  }
  assert.ok(names('인라인 편집', 'all').includes('인라인 편집'));
  assert.deepEqual(names('empty search results'), ['빈 검색 결과']);
  assert.deepEqual(names('슬라이더'), ['음량 조절기']);
  assert.deepEqual(names('autocomplete search'), []);
  assert.deepEqual(names('work_619'), ['인라인 편집']);
  assert.equal(lib.findSources('인라인 편집')[0].url, 'https://ui-patterns.com/patterns/InplaceEditor');
});

test('a directory address finds captures by path without crossing hosts or sibling paths', async () => {
  const lib = await deskLibrary();
  const pattern = 'https://ui-patterns.com/patterns/PermissionPriming';
  for (const q of [pattern, pattern + '/', 'ui-patterns.com/patterns/PermissionPriming']) {
    assert.equal(lib.findScreens(q).length, 3, q);
    assert.equal(lib.findSources(q)[0].url, pattern);
  }
  const exact = lib.get('headspace-alerts').url;
  assert.equal(lib.findSources(exact)[0].url, pattern);
  assert.equal(lib.findScreens(exact).length, 1);
  assert.equal(lib.findScreens('ui-patterns.com').length, 30);
  assert.equal(lib.findScreens(pattern + 'Extra').length, 0);
  assert.equal(lib.findScreens('https://ui-patterns.com.other.example/').length, 0);
  assert.equal(lib.findSources('coss.com/ui')[0].url, 'https://coss.com/ui');
});
