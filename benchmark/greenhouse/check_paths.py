from pathlib import Path
import json, os
import re
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
chrome=os.environ.get('CHROMIUM')
def focus(p,loc):
 for i in range(60):
  if loc.evaluate('(e)=>document.activeElement===e'):return i
  p.keyboard.press('Tab')
 raise AssertionError('unable to reach: '+str(loc))
def act(p,loc,touch):
 if touch:loc.tap()
 else:
  focus(p,loc)
  p.keyboard.press('Enter')
def proof(p,arm,w,state):
 p.screenshot(path=str(root/f'{arm}-{w}-{state}.png'),animations='disabled')
def run(fns):
 with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
  out={}
  for arm,fn in fns.items():
   out[arm]={}
   for w,h in [(320,844),(390,844),(1280,900)]:
    touch=w<400
    ctx=b.new_context(viewport={"width":w,"height":h},reduced_motion='reduce',has_touch=touch,is_mobile=touch,accept_downloads=True)
    page=ctx.new_page();page.set_default_timeout(5000);errors=[];net=[]
    page.on('pageerror',lambda e,errors=errors:errors.append(str(e)))
    page.on('request',lambda q,net=net:net.append(q.url) if q.url.startswith(('http:','https:')) else None)
    page.goto((root/('b.html' if arm=='run-g' else 'a.html')).as_uri())
    page.evaluate('localStorage.clear()');page.reload()
    row=fn(page,touch,w)|{"errors":errors,"outbound":net}
    out[arm][w]=row
    assert not errors and not net
  b.close()
 (root/'actions.json').write_text(json.dumps(out,indent=2)+'\n')
 print(json.dumps(out,indent=2))

def g_arm(p,touch,w):
 def btn(name):return p.get_by_role('button',name=name,exact=True)
 go=btn('Add to schedule')
 q=p.locator('#queue')
 d=p.locator('#day'); t=p.locator('#time')
 d.fill('2030-01-03');t.fill('09:30');p.locator('#mins').fill('10')
 act(p,go,touch)
 seed=q.get_by_text('Seedlings',exact=True).locator('xpath=../..')
 assert 'Scheduled' in seed.inner_text()
 act(p,go,touch)
 assert q.locator('.row').count()==1
 assert 'already has' in p.locator('#msg').inner_text()
 act(p,btn('Simulate disconnect'),touch)
 assert 'On hold' in seed.inner_text()
 p.evaluate('window.scrollTo(0,0)')
 proof(p,'run-g',w,'offline')
 act(p,p.get_by_role('button',name=re.compile('Tomatoes')),touch)
 t.fill('10:00')
 act(p,go,touch)
 tomato=q.get_by_text('Tomatoes',exact=True).locator('xpath=../..')
 assert 'Scheduled' in tomato.inner_text()
 assert 'On hold' in seed.inner_text()
 act(p,p.locator('#zones').get_by_role('button',name=re.compile('Seedlings')),touch)
 act(p,btn('Reconnect sensor'),touch)
 assert 'Scheduled' in seed.inner_text() and 'Scheduled' in tomato.inner_text()
 q.scroll_into_view_if_needed()
 proof(p,'run-g',w,'saved')
 p.reload()
 assert q.locator('.row').count()==2
 act(p,btn('Remove Seedlings window'),touch)
 assert q.locator('.row').count()==1 and tomato.is_visible()
 return {"schedule":True,"duplicate_overlap_refused":True,"offline_entry_held_then_rescheduled":True,"independent_other_zone":True,"persist_and_remove":True}

def h_arm(p,touch,w):
 def btn(name):return p.get_by_role('button',name=name,exact=True)
 def row(label):return p.locator('#rows').get_by_role('button',name=re.compile(label))
 map_basil=btn('Select Basil')
 assert p.get_by_role('heading',name='Propagation',exact=True).is_visible()
 center_success=None
 center_target=None
 if touch:
  map_basil.scroll_into_view_if_needed()
  box=map_basil.bounding_box()
  center_target=p.evaluate('p=>document.elementFromPoint(p.x,p.y)?.closest("[data-i]")?.getAttribute("aria-label")??null',{'x':box['x']+box['width']/2,'y':box['y']+box['height']/2})
  act(p,map_basil,touch)
  center_success=p.get_by_role('heading',name='Basil',exact=True).is_visible()
  if not center_success:
   bed=map_basil.locator('polygon.bed')
   bed.scroll_into_view_if_needed()
   pt=bed.evaluate('e=>{const b=e.getBBox();const xy=new DOMPoint(b.x+b.width/2,b.y+b.height/2).matrixTransform(e.getScreenCTM());const target=document.elementFromPoint(xy.x,xy.y)?.closest("[data-i]");return {x:xy.x,y:xy.y,matches:target===e.closest("[data-i]")}}')
   assert pt['matches'],pt
   p.touchscreen.tap(pt['x'],pt['y'])
 else:act(p,map_basil,touch)
 assert p.get_by_role('heading',name='Basil',exact=True).is_visible()
 assert p.locator('#start').evaluate('(e)=>document.activeElement===e')
 p.locator('#start').fill('09:30')
 p.locator('#mins').fill('10')
 act(p,btn('Save schedule'),touch)
 assert '9:30 AM' in row('Basil').inner_text() and 'Scheduled' in row('Basil').inner_text()
 act(p,btn('Simulate disconnect'),touch)
 assert 'On hold' in row('Basil').inner_text()
 assert 'Scheduled' in row('Tomatoes').inner_text()
 p.evaluate('window.scrollTo(0,0)')
 proof(p,'run-h',w,'offline')
 p.locator('#start').fill('10:00')
 act(p,btn('Save schedule'),touch)
 assert '10:00 AM' in row('Basil').inner_text() and 'On hold' in row('Basil').inner_text()
 act(p,btn('Reconnect probe'),touch)
 assert 'Scheduled' in row('Basil').inner_text()
 p.locator('#rows').scroll_into_view_if_needed()
 proof(p,'run-h',w,'saved')
 p.reload()
 assert '10:00 AM' in row('Basil').inner_text() and 'Scheduled' in row('Basil').inner_text()
 act(p,row('Basil'),touch)
 assert p.locator('#start').input_value()=='10:00'
 return {"svg_group_bbox_center_touch_selects":center_success,"svg_group_bbox_center_hit":center_target,"painted_bed_or_keyboard_selects_and_moves_focus":True,"save_edit_daily":True,"edit_while_offline_held_then_rescheduled":True,"independent_other_zone":True,"persist_reload":True,"multi_window_queue":"not applicable; one editable daily run per bed"}

if __name__=='__main__':run({'run-g':g_arm,'run-h':h_arm})
