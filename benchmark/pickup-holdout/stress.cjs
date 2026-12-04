const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),assert=require('assert/strict');
(async()=>{
const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox','--disable-gpu','--no-zygote','--single-process']});
try {
for (const name of process.argv.slice(2)){const file=path.resolve(__dirname,'../../docs/compare/pickup',name==='baseline'?'a.html':'b.html');for(const [w,h,font] of [[640,960,null],[640,960,'Arial'],[780,1688,'Verdana']]){
const page=await browser.newPage({viewport:{width:w,height:h}});const errors=[],requests=[];
page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
for(const index of [1,2]){
await page.goto(pathToFileURL(file).href);await page.addStyleTag({content:'html { zoom: 2; }'+(font?' body,body *:not(svg):not(path) {font-family: '+font+', sans-serif !important}':'')});const body=await page.locator('body').innerText();
assert.match(body,/The Weather Atlas/i);assert.match(body,/Tuesday/i);assert.match(body,/4:00\s*PM/i);assert.match(body,/hold|held|reserved/i);
const opts=page.getByRole('radio');assert.equal(await opts.count(),3);const confirm=page.getByRole('button',{name:/confirm/i}).first();
const dim=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);assert(await dim(),'horizontal overflow under 200% zoom / '+(font||'original')+' at '+w);
if(w===390){for(const el of [confirm,...await opts.all()]){const b=await el.boundingBox();assert(b && b.y>=0 && b.y+b.height<=h,'not fully in first viewport');}
for(const word of [/The Weather Atlas/i,/Tuesday/i,/still (?:on hold|held|reserved|holding)|still yours/i]){const ok=await page.evaluate(pattern=>{let n;const t=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(n=t.nextNode()){if(!new RegExp(pattern,'i').test(n.textContent))continue;const r=new Range();r.selectNodeContents(n);const b=r.getBoundingClientRect();if(b.height>0&&b.top>=0&&b.bottom<=innerHeight)return true}return false},word.source);assert(ok,'first viewport: '+word)}}
if(index===1)await page.screenshot({path:path.join(process.env.BENCH_OUTPUT||process.cwd(),name+'-stress-'+w+'-'+(font||'original')+'.png'),fullPage:true});
for(let n=0;n<15&&!await opts.evaluateAll(a=>a.includes(document.activeElement));n++)await page.keyboard.press('Tab');
assert(await opts.evaluateAll(a=>a.includes(document.activeElement)),'radio keyboard focus');
await page.keyboard.press('Home');for(let n=0;n<6&&!await opts.nth(index).isChecked();n++)await page.keyboard.press('ArrowRight');assert(await opts.nth(index).isChecked());
await page.keyboard.press('Tab');assert(await confirm.evaluate(el=>el===document.activeElement),'confirm keyboard focus');await page.keyboard.press('Enter');
const visible=await page.locator('body').innerText();assert.match(visible,/confirm(?:ed|ation)|booked|scheduled/i);const day=index===1?'Wednesday':'Thursday',tm=index===1?'4:30':'12:30';assert.match(visible,new RegExp(day+'[\\s,·|–-]*(?:at\\s+)?'+tm+'\\s*PM','i'));assert(await dim(),'horizontal overflow under 200% zoom / '+(font||'original')+' at '+w);
const confirmationFocus=await page.evaluate(()=>document.activeElement.tagName+': '+document.activeElement.textContent.trim().slice(0,60));
const edit=page.getByRole('button',{name:/change|edit|choose/i}).last();
if(await edit.isVisible()){for(let n=0;n<5&&!await edit.evaluate(e=>e===document.activeElement);n++)await page.keyboard.press('Tab');assert(await edit.evaluate(e=>e===document.activeElement),'change focus reachable');await page.keyboard.press('Enter');assert(await confirm.isVisible(),'form reopened');for(let n=0;n<8&&!await confirm.evaluate(e=>e===document.activeElement);n++)await page.keyboard.press('Tab');assert(await confirm.evaluate(e=>e===document.activeElement),'confirm focus reachable after changing');}
console.log(name,w,font||'original',index===1?'middle':'last','PASS; focus after confirm:',confirmationFocus);
}
assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log(name,w,font||'original','0 runtime errors / external requests');
// Keep contexts alive: single-process Chromium exits when its final context closes.
}}
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
