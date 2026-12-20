import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { launchBrowser, pageURL, settle } from '../skills/gestalt-design/scripts/browser.mjs';
import { inspect } from '../skills/gestalt-design/scripts/spec.mjs';

let browser;
before(async()=>{ browser = await launchBrowser() });
after(async()=>{ await browser?.close() });

async function example(page,id) {
  await page.click('[data-id="'+id+'"]');
  const box = await page.waitForSelector('#project[src*="'+id+'.html"]');
  const frame = await box.contentFrame();
  await frame.waitForURL('**/work/'+id+'.html*');
  await frame.waitForFunction(() => document.fonts.status==='loaded' && document.body);
  await settle(frame);
  return frame;
}
async function screen(frame, spec) {
  const result = await frame.evaluate(inspect, spec);
  assert.deepEqual(result.failures, [], frame.url()+' · '+result.failures.join(', '));
}

test('shops, source notes, two languages and return navigation across screen sizes', async()=>{
  const page = await browser.newPage({ reducedMotion:'reduce' });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('requestfailed',r=>{if(r.failure().errorText!=='net::ERR_ABORTED') errors.push(r.url())});
  try {
    await page.goto(pageURL('docs/index.html'));
    await page.click('#references');
    assert.equal(await page.locator('#sheet .case a').count(),2);
    await page.keyboard.press('Escape');
    await screen(page,{focused:'#references',hidden:['#sheet']});
    for (const [width,height] of [[320,568],[360,640],[390,844],[600,540],[768,800],[844,390],[1280,720],[1440,900]]) {
      await page.setViewportSize({width,height});
      await page.evaluate(()=>scrollTo(0,0));
      await settle(page);
      await screen(page,{usable:['#install','#lang','#github','#references','#about']});
      for (const id of ['key','match','hem']) {
        const frame = await example(page,id);
        await screen(page,{usable:['#back','#lang','#brief','#open'],hidden:['#street']});
        assert.ok((await page.getAttribute('#open','href')).includes('work/'+id+'.html'));
        const controls = {
          key:['#shop','#number','[data-mark=pine]','#save'],
          match:['#blue','#red','#restart'],
          hem:['#lift','#length','#less','#more','#copy']
        }[id];
        await screen(frame,{usable:controls});
        await page.click('#lang');
        await frame.waitForSelector('html[lang=en]');
        await settle(frame);
        await screen(frame,{usable:controls});
        assert.match(await page.getAttribute('#open','href'),/lang=en/);
        if (width===360 || width===1280) {
          await page.click('#brief');
          assert.equal(await page.locator('#sheet .case a[href^="https://"]').count(),2);
          assert.equal(await page.locator('#sheet a[href^="work/"]').getAttribute('href'),'work/'+id+'.json');
          await page.keyboard.press('Escape');
          await screen(page,{hidden:['#sheet'],focused:'#brief'});
        }
        await page.click('#lang');
        await frame.waitForSelector('html[lang=ko]');
        await page.click('#back');
        await page.waitForSelector('#street');
        await screen(page,{hidden:['#project'],focused:'[data-id="'+id+'"]'});
      }
    }
    assert.deepEqual(errors,[]);
  } finally { await page.close() }
});

test('old gallery links still open and can return to the street', async()=>{
  const page=await browser.newPage({viewport:{width:360,height:640}});
  try {
    for (const id of ['pickup','pulse','orbit']) {
      await page.goto(pageURL('docs/index.html')+'#'+id);
      await page.waitForSelector('#project[src*="'+id+'.html"]');
      await screen(page,{usable:['#back','#lang','#open'],hidden:['#brief']});
      await page.click('#back');
      await page.waitForSelector('#street');
    }
  } finally {await page.close()}
});

test('engraving survives language and ornament changes and exports the edited pixels',async()=>{
  const page=await browser.newPage({viewport:{width:360,height:640},acceptDownloads:true});
  try {
    await page.goto(pageURL('docs/index.html'));
    const frame=await example(page,'key');
    const pixels=()=>frame.evaluate(()=>document.querySelector('#print').toDataURL());
    const start=await pixels();
    await frame.fill('#shop','파랑새 여인숙');
    await frame.fill('#number','902');
    const edited=await pixels();
    assert.notEqual(edited,start);
    await frame.click('[data-mark=bloom]');
    await frame.click('#inks button:nth-child(2)');
    const final=await pixels();
    assert.notEqual(final,edited);
    await page.click('#lang');
    await frame.waitForSelector('html[lang=en]');
    assert.equal(await pixels(),final);
    await screen(frame,{value:[['#shop','파랑새 여인숙'],['#number','902']],usable:['[data-mark=bloom][aria-pressed=true]']});
    const [download]=await Promise.all([page.waitForEvent('download'),frame.click('#save')]);
    assert.equal(download.suggestedFilename(),'daegwang-902.png');
    const data=await readFile(await download.path());
    const counts=await frame.evaluate(async base64=>{
      const img=new Image();
      img.src='data:image/png;base64,'+base64;
      await img.decode();
      const proof=document.createElement('canvas');
      const ink=document.querySelector('#print');
      proof.width=img.width; proof.height=img.height;
      const ctx=proof.getContext('2d');
      ctx.drawImage(img,0,0);
      const expected=ink.getContext('2d').getImageData(0,0,ink.width,ink.height).data;
      const actual=ctx.getImageData(0,0,img.width,img.height).data;
      let solid=0, errors=0;
      for (let i=0;i<expected.length;i+=4) if (expected[i+3]===255) {
        solid++;
        if (expected[i]!==actual[i] || expected[i+1]!==actual[i+1] || expected[i+2]!==actual[i+2]) errors++;
      }
      return [img.width,img.height,solid>4000,errors];
    },data.toString('base64'));
    assert.deepEqual(counts,[1122,1402,true,0]);
    await frame.click('#reset');
    assert.equal(await pixels(),start);
  } finally { await page.close() }
});

test('deuce, undo after a win, reset confirmation and Escape within a shop',async()=>{
  const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true});
  page.setDefaultTimeout(6000);
  try {
    await page.goto(pageURL('docs/index.html'));
    const frame=await example(page,'match');
    for (let i=0;i<10;i++) {
      await frame.tap('#blue');
      await frame.tap('#red');
    }
    await screen(frame,{text:[['#state','듀스']], usable:['#blue.serving']});
    await frame.tap('#red');
    await screen(frame,{text:[['#b','11']],usable:['#red.serving']});
    await page.click('#lang');
    await frame.waitForSelector('html[lang=en]');
    await frame.tap('#red');
    assert.ok(await frame.isDisabled('#blue'));
    await page.touchscreen.tap(72,370);
    await screen(frame,{text:[['#state','Red wins'],['#a','10'],['#b','12']],hidden:['.service']});
    await frame.tap('#undo');
    await screen(frame,{text:[['#b','11']], usable:['#red.serving']});
    await frame.tap('#restart');
    await page.keyboard.press('Escape');
    await frame.waitForSelector('dialog',{state:'hidden'});
    await screen(frame,{text:[['#b','11']]});
    await frame.tap('#restart');
    await frame.click('[value=yes]');
    await frame.waitForSelector('#undo:disabled',{state:'attached'});
    await screen(frame,{text:[['#a','0'],['#b','0']],usable:['#blue.serving']});
    await page.keyboard.press('Escape');
    await page.waitForSelector('#street');
    await screen(page,{focused:'[data-id=match]'});
  } finally { await page.close() }
});

test('two-digit scoreboard stays on one line at the landscape breakpoint',async()=>{
  const page=await browser.newPage();
  try {
    await page.goto(pageURL('docs/work/match.html'));
    await page.evaluate(async()=>{
      await document.fonts.ready;
      for(let i=0;i<10;i++) {
        document.querySelector('#blue').click();
        document.querySelector('#red').click();
      }
    });
    for(const [width,height] of [[600,540],[568,320],[960,640],[360,640],[768,768]]) {
      await page.setViewportSize({width,height});
      await settle(page);
      await screen(page,{usable:['#restart','#undo'],text:[['#state','듀스']],separate:[['#a','#b']]});
      assert.ok(await page.evaluate(()=>[...document.querySelectorAll('strong')].every(el=>
        el.offsetHeight < parseFloat(getComputedStyle(el).fontSize)*1.25 && el.scrollWidth<=el.clientWidth+1)),width+'px');
    }
  } finally {await page.close()}
});

test('drag, keys, tap and manual copy all agree on the hem and finished length',async()=>{
  const page=await browser.newPage({viewport:{width:360,height:640},hasTouch:true});
  await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{value:{
    writeText:async value=>{ if (window.failCopy) throw Error(); window.copied=value; }
  }}));
  try {
    await page.goto(pageURL('docs/index.html'));
    const frame=await example(page,'hem');
    await frame.fill('#length','101.5');
    const scale=await frame.locator('#scale').boundingBox();
    const x=scale.x-45;
    const y=amount=>scale.y+scale.height*(1-amount/12);
    await page.mouse.move(x,y(4));
    await page.mouse.down();
    await page.mouse.move(x,y(7.5),{steps:6});
    await page.mouse.up();
    await screen(frame,{value:[['#lift','7.5']],text:[['#result','94.0 cm']]});
    const hem=await frame.locator('#hem').boundingBox();
    assert.ok(Math.abs(hem.y+hem.height-y(7.5))<2);
    await frame.focus('#lift');
    await page.keyboard.press('ArrowUp');
    await screen(frame,{value:[['#lift','8']],text:[['#result','93.5 cm']]});
    await page.touchscreen.tap(x,y(6));
    await screen(frame,{value:[['#lift','6']],text:[['#result','95.5 cm']]});
    await frame.click('#copy');
    assert.match(await frame.evaluate(()=>window.copied),/101.5cm.*6cm.*95.5cm/);
    await page.click('#lang');
    await frame.waitForSelector('html[lang=en]');
    await frame.evaluate(()=>window.failCopy=true);
    await frame.click('#copy');
    await frame.waitForSelector('#note');
    assert.match(await frame.inputValue('#note'),/101.5 cm.*6 cm.*95.5 cm/);
    await frame.fill('#length','10');
    assert.ok(await frame.isDisabled('#copy'));
    await screen(frame,{hidden:['#note'],text:[['#result','—']]});
  } finally {await page.close()}
});

test('installer platform commands and clipboard fallback follow the language', async()=>{
  const page = await browser.newPage({viewport:{width:360,height:640},reducedMotion:'reduce'});
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{
      if (window.testFailure) throw Error('No clipboard');
      window.testCopy = text;
    }}});
  });
  try {
    await page.goto(pageURL('docs/index.html'));
    for(const lang of ['ko','en']) {
      await page.click('#install');
      for (const [index,marker] of ['Copy-Item','CODEX_HOME:-','/.claude/skills'].entries()) {
        await page.selectOption('#sheet select',{index});
        const command = await page.innerText('#command');
        assert.ok(command.includes('skills/gestalt-design'));
        assert.ok(command.includes(marker));
        assert.ok(command.includes('Already installed'));
        await page.click('#copy');
        assert.equal(await page.evaluate(()=>window.testCopy),command);
        assert.equal(await page.innerText('#copy'),lang==='en'?'Copied':'복사했어요');
      }
      await page.evaluate(()=>{window.testFailure=true});
      await page.click('#copy');
      assert.match(await page.evaluate(()=>getSelection().toString()),/gestalt-design-skill/);
      await page.evaluate(()=>{window.testFailure=false});
      await page.keyboard.press('Escape');
      await screen(page,{focused:'#install',hidden:['#sheet']});
      await page.click('#lang');
    }
  } finally { await page.close() }
});

test('language changes preserve the search, selected ticket and undo target', async()=>{
  const page = await browser.newPage({viewport:{width:360,height:640}});
  try {
    await page.goto(pageURL('docs/index.html'));
    await page.goto(pageURL('docs/index.html')+'#pickup');
    const box = await page.waitForSelector('#project[src*="pickup.html"]');
    const frame = await box.contentFrame();
    await frame.waitForSelector('#search');
    await frame.fill('#search','이수민');
    await frame.click('#order-427');
    await frame.click('#handoff');
    await page.click('#lang');
    await frame.waitForSelector('html[lang=en]');
    await screen(frame,{text:[['#item','Yellow daisies'],['#state','Collected'],['#ticket','#427']],value:[['#search','이수민']]});
    await frame.click('#handoff');
    await page.click('#lang');
    await frame.waitForSelector('html[lang=ko]');
    await screen(frame,{text:[['#total','대기 5건'],['#state','수령 대기']],value:[['#search','이수민']]});
    await frame.fill('#search','#436');
    await screen(frame,{text:[['#ticket','#436']],usable:['#order-436']});
  } finally { await page.close() }
});

test('reduced-motion canvas is still until a drag changes its pixels and tilt', async()=>{
  const page = await browser.newPage({viewport:{width:390,height:720},reducedMotion:'reduce'});
  const pixels = () => page.evaluate(()=>document.querySelector('canvas').toDataURL());
  try {
    await page.goto(pageURL('docs/work/orbit.html'));
    await page.evaluate(()=>document.fonts.ready);
    await settle(page);
    const first = await pixels();
    await page.waitForTimeout(120);
    assert.ok(first.length > 5000 && first === await pixels());
    await page.mouse.move(130,210);
    await page.mouse.down();
    await page.mouse.move(245,210,{steps:5});
    await page.mouse.up();
    assert.notEqual(await page.inputValue('#angle'),'145');
    assert.ok(first !== await pixels());
    await screen(page,{usable:['#toggle[aria-pressed=false]']});
  } finally { await page.close() }
});

test('a deliberate play sends real synthesized samples, stop silences them and editing is reversible', async()=>{
  const page = await browser.newPage({ viewport:{width:360,height:640} });
  await page.addInitScript(()=>{
    const connect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function(target,...rest) {
      if (target === this.context.destination) {
        window.meter = this.context.createAnalyser();
        connect.call(this,window.meter);
        connect.call(window.meter,target);
        return target;
      }
      return connect.call(this,target,...rest);
    };
    window.peak = () => {
      const buffer = new Float32Array(meter.fftSize);
      meter.getFloatTimeDomainData(buffer);
      return Math.max(...buffer.map(Math.abs));
    };
  });
  try {
    await page.goto(pageURL('docs/work/pulse.html'));
    const pattern = ()=>page.locator('.row [aria-pressed=true]').evaluateAll(buttons=>buttons.map(b=>b.id));
    await page.focus('#kick1');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Space');
    await screen(page,{focused:'#snare1',usable:['#snare1[aria-pressed=true]']});
    const edited = await pattern();
    assert.equal(await page.evaluate(()=>typeof window.meter),'undefined');
    await page.click('#play');
    await page.waitForFunction(()=>window.meter && window.peak() > .005,null,{timeout:6000});
    await page.waitForSelector('#count span:nth-child(2).now',{timeout:6000});
    await page.click('#play');
    await page.waitForFunction(()=>window.peak()===0,null,{timeout:6000});
    await page.click('#clear');
    assert.deepEqual(await pattern(),[]);
    await page.click('#undo');
    assert.deepEqual(await pattern(),edited);
  } finally { await page.close() }
});
