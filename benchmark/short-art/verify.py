from pathlib import Path
import json,sys,os
from PIL import Image,ImageChops
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
chrome=os.environ.get('CHROMIUM_PATH')
proof=Path(os.environ.get('BENCH_OUTPUT','art-proof')).resolve();proof.mkdir(parents=True,exist_ok=True)
def rect(e):return {k:round(v,2) for k,v in (e.bounding_box() or {}).items()}
def imgdiff(a,b):
 ia=Image.open(a).convert('RGB')
 ib=Image.open(b).convert('RGB')
 diff=ImageChops.difference(ia,ib)
 return sum(1 for p in diff.getdata() if max(p)>20)
def cap(page,path):
 page.screenshot(path=path,animations='disabled',caret='hide')
report={}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
 for arm in (sys.argv[1:] or ('baseline','treatment')):
  mapping=json.loads((base/'mapping.json').read_text());site=base.parents[1]/'docs'/'compare'/'short-art'/mapping[arm];report[arm]={}
  for w,h in [(390,844),(1280,900)]:
   c=browser.new_context(viewport={'width':w,'height':h},reduced_motion='reduce',device_scale_factor=1,has_touch=w==390,is_mobile=w==390)
   page=c.new_page()
   errors=[];net=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('request',lambda q:net.append(q.url) if q.url.startswith(('https:','http:')) else None)
   page.goto(site.as_uri())
   s=report[arm][str(w)]={'title':page.title(),'copy':page.locator('body').inner_text(),'errors':errors,'network':net,'reduced':page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches"),'overflow':page.evaluate('document.documentElement.scrollWidth > innerWidth')}
   candidates=page.locator("canvas, svg, [data-art], [role='application']").all()
   viable=[(rect(e),e) for e in candidates if e.is_visible()]
   viable=[(b,e) for b,e in viable if b.get('width',0)>100 and b.get('height',0)>100]
   surface=max(viable,key=lambda pair:pair[0]['width']*pair[0]['height'])[1] if viable else page.locator('canvas').first
   button=page.get_by_role('button',name=__import__('re').compile('reset|clear|erase|start (?:over|again)|begin (?:again|anew)|restore|clean|rewind|wipe|wash',__import__('re').I)).first
   if not button.count() and page.get_by_role('button').count()==1:button=page.get_by_role('button').first
   s['surface']=rect(surface) if surface.count() else None
   s['reset']=button.get_attribute('aria-label') or button.inner_text() if button.count() else None
   prefix=proof/f'{arm}-{w}'
   initial=Path(str(prefix)+'-idle.png'); path=Path(str(prefix)+'-marks.png'); reset=Path(str(prefix)+'-reset.png')
   cap(page,initial)
   if s['surface']:
    b=s['surface']
    x0=max(13,b['x']+b['width']*.18);x1=min(w-13,b['x']+b['width']*.82)
    y0=max(13,b['y']+b['height']*.22);y1=min(h-13,b['y']+b['height']*.68);y2=(y0+y1)/2
    if w==390:
     cd=c.new_cdp_session(page)
     def drag(ax,ay,bx,by):
      cd.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':ax,'y':ay}]})
      for i in range(1,25):
       u=i/24
       cd.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':ax+(bx-ax)*u,'y':ay+(by-ay)*u}]})
      cd.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
    else:
     def drag(ax,ay,bx,by):
      page.mouse.move(ax,ay)
      page.mouse.down()
      page.mouse.move(bx,by,steps=24)
      page.mouse.up()
    drag(x0,y0,x1,y1)
    first=Path(str(prefix)+'-first.png')
    cap(page,first)
    drag(x0,y1,x1,y0)
    cap(page,path);s['inputChangedPixels']=imgdiff(initial,path);s['secondGestureChangedPixels']=imgdiff(first,path)
    if button.count():
     button.click()
     page.mouse.move(1,1)
     cap(page,reset)
     s['resetPixelsFromIdle']=imgdiff(initial,reset)
   page.reload()
   for _ in range(12):
    if surface.count() and surface.evaluate('(e)=>e===document.activeElement'):break
    current=page.evaluate("document.activeElement.getAttribute('aria-label') || document.activeElement.tagName")
    if 'draw' in str(current).lower() or 'canvas' in str(current).lower():break
    page.keyboard.press('Tab')
   s['keyboardFocus']=page.evaluate("document.activeElement.getAttribute('aria-label') || document.activeElement.tagName")
   k0=Path(str(prefix)+'-key-before.png');k1=Path(str(prefix)+'-key-after.png')
   cap(page,k0)
   for k in ('ArrowRight','ArrowRight','ArrowDown','ArrowDown','ArrowLeft','ArrowUp','Enter','Space'):page.keyboard.press(k)
   cap(page,k1)
   s['keyboardChangedPixels']=imgdiff(k0,k1)
   # Keep callbacks and contexts alive until the end; single-process Chromium.
 browser.close()
(proof/'data.json').write_text(json.dumps(report,indent=2,ensure_ascii=False)+'\n')
print(json.dumps(report,indent=2,ensure_ascii=False))
