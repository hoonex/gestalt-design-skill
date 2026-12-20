import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtemp, rm} from 'node:fs/promises';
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
