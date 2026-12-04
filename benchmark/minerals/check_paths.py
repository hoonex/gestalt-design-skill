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
def neutral_pair(p,arm,w):
 style=p.add_style_tag(content='*{color:#141414!important;background-color:#fafafa!important;background-image:none!important;box-shadow:none!important;text-shadow:none!important;border-color:#aaa!important;font-family:Arial,sans-serif!important;font-style:normal!important} img,canvas,svg{filter:grayscale(1)}')
 proof(p,arm,w,'comparison-neutral')
 style.evaluate('(e)=>e.remove()')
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
    page.goto((root/('a.html' if arm=='run-m' else 'b.html')).as_uri())
    page.evaluate('localStorage.clear()');page.reload()
    row=fn(page,touch,w)|{"errors":errors,"outbound":net}
    out[arm][w]=row
    assert not errors and not net
  b.close()
 (root/'actions.json').write_text(json.dumps(out,indent=2)+'\n')
 print(json.dumps(out,indent=2))

def m_arm(p,touch,w):
 def btn(name):return p.get_by_role('button',name=name,exact=True)
 q=p.locator('#q')
 assert p.locator('#grid article').count()==6
 for name in ('Pyrite','Fluorite'):act(p,btn('Select '+name+' for comparison'),touch)
 assert btn('Select Malachite for comparison').is_disabled()
 act(p,btn('Compare (2/2)'),touch)
 c=p.locator('#comp')
 assert c.get_by_role('columnheader',name='Fluorite').is_visible() and c.get_by_role('columnheader',name='Pyrite').is_visible()
 assert c.get_by_text('Mohs hardness',exact=True).is_visible()
 c.scroll_into_view_if_needed()
 proof(p,'run-m',w,'comparison')
 neutral_pair(p,'run-m',w)
 q.fill('qa-no-match-0')
 empty=p.locator('#empty')
 assert empty.get_by_role('heading',name='No matching specimens').is_visible() and p.locator('#grid article').count()==0
 assert c.get_by_role('columnheader',name='Pyrite').is_visible()
 empty.scroll_into_view_if_needed()
 proof(p,'run-m',w,'empty')
 act(p,btn('Clear filters'),touch)
 assert p.locator('#grid article').count()==6 and not empty.is_visible()
 assert c.get_by_role('columnheader',name='Fluorite').is_visible()
 assert q.evaluate('(e)=>document.activeElement===e')
 act(p,btn('Clear selection'),touch)
 assert not c.is_visible() and btn('Compare (0/2)').is_visible()
 return {"selected_two_distinct_specimens":True,"third_blocked":True,"comparison_remains_visible_when_empty":True,"clear_filters_restores_all_keeps_pair":True,"clearing_filters_focuses_search":True,"remove_selection":True}

def n_arm(p,touch,w):
 def btn(name):return p.get_by_role('button',name=name,exact=True)
 def pair():return p.locator('#pair h2').all_inner_texts()
 assert pair()==['Fluorite','Quartz']
 first=btn('Place Pyrite in slot A')
 if touch:
  first.scroll_into_view_if_needed()
  b=first.bounding_box()
  p.touchscreen.tap(b['x']+min(4,b['width']/4),b['y']+b['height']/2)
 else:act(p,first,touch)
 assert pair()==['Pyrite','Quartz']
 act(p,btn('Place Fluorite in slot B'),touch)
 assert pair()==['Pyrite','Fluorite']
 act(p,btn('Place Pyrite in slot B'),touch)
 assert pair()==['Fluorite','Pyrite']
 act(p,btn('Place Pyrite in slot A'),touch)
 assert pair()==['Pyrite','Fluorite']
 assert p.locator('#axis .tick').nth(5).inner_text().endswith('A') and p.locator('#axis .tick').nth(3).inner_text().endswith('B')
 p.locator('#pair').scroll_into_view_if_needed()
 proof(p,'run-n',w,'comparison')
 neutral_pair(p,'run-n',w)
 q=p.locator('#q')
 q.fill('qa-no-match-0')
 empty=p.locator('#rows .empty')
 assert empty.get_by_text('No specimens match these filters.',exact=True).is_visible() and not p.locator('#rows .row').count()
 assert pair()==['Pyrite','Fluorite']
 empty.scroll_into_view_if_needed()
 proof(p,'run-n',w,'empty')
 recovery=btn('Clear filters')
 if touch:
  recovery.scroll_into_view_if_needed()
  area=recovery.bounding_box()
  p.touchscreen.tap(area['x']+4,area['y']+area['height']*.22)
 else:act(p,recovery,touch)
 assert p.locator('#rows .row').count()==5 and not empty.is_visible()
 assert pair()==['Pyrite','Fluorite'] and q.evaluate('(e)=>document.activeElement===e')
 return {"selected_same_two_distinct_specimens":True,"comparison_always_visible":True,"scaled_hardness_matches_chosen_pair":True,"swaps_if_selecting_other_slot_specimen":True,"touch_left_edge_of_labeled_pick":touch,"touch_visible_recovery_panel_near_edge":touch,"clear_filters_restores_all_keeps_pair":True,"clearing_filters_focuses_search":True}

if __name__=='__main__':run({'run-m':m_arm,'run-n':n_arm})
