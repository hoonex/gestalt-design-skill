import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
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

test('gallery controls, deep links and both languages on short, narrow and wide screens', async()=>{
  const page = await browser.newPage({ reducedMotion:'reduce' });
  page.setDefaultTimeout(7500);
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('requestfailed',r=>{if(r.failure().errorText!=='net::ERR_ABORTED') errors.push(r.url())});
  try {
    await page.goto(pageURL('docs/index.html')+'#pickup');
    await page.waitForSelector('#project[src*="pickup.html"]');
    for (const [width,height] of [[320,568],[360,640],[390,844],[600,540],[768,800],[1280,720],[1440,900]]) {
      await page.setViewportSize({width,height});
      await settle(page);
      for (const id of ['orbit','pulse','pickup']) {
        const frame = await example(page,id);
        await screen(page,{usable:['#install','#lang','#github','#brief','#open','[data-id="'+id+'"][aria-pressed=true]']});
        assert.ok((await page.getAttribute('#open','href')).includes('work/'+id+'.html'));
        const controls = {
          orbit:['#visit','#angle','#toggle'],
          pulse:['#kick1','#bell8','#play','#tempo','#clear'],
          pickup:['#order-421','#order-427','#handoff','#search']
        }[id];
        await screen(frame,{usable:controls});
        await page.click('#lang');
        await frame.waitForSelector('html[lang=en]');
        await screen(frame,{usable:controls});
        await page.click('#lang');
        await frame.waitForSelector('html[lang=ko]');
        if (width===360 || width===1280) {
          await page.click('#brief');
          assert.equal(await page.getAttribute('#sheet a','href'),'work/'+id+'.json');
          await page.keyboard.press('Escape');
          await screen(page,{hidden:['#sheet'],focused:'#brief'});
        }
      }
    }
    assert.deepEqual(errors,[]);
  } finally { await page.close() }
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
    const frame = await example(page,'pickup');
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
