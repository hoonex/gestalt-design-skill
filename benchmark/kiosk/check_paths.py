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
    page.add_init_script('window.print=()=>{throw new Error("unexpected real print")};')
    page.on('pageerror',lambda e,errors=errors:errors.append(str(e)))
    page.on('request',lambda q,net=net:net.append(q.url) if q.url.startswith(('http:','https:')) else None)
    page.goto((root/('b.html' if arm=='run-p' else 'a.html')).as_uri())
    row=fn(page,touch,w)|{"errors":errors,"outbound":net}
    out[arm][w]=row
    assert not errors and not net
  b.close()
 (root/'actions.json').write_text(json.dumps(out,indent=2)+'\n')
 print(json.dumps(out,indent=2))

def p_arm(p,touch,w):
 a=p.locator('#act')
 idtext=p.get_by_text('RTN-2048',exact=True).first
 assert idtext.is_visible()
 act(p,a,touch)
 assert 'Label printed' in p.locator('h1').inner_text()
 assert p.get_by_text('Demo complete. No physical label was printed.').is_visible()
 act(p,a,touch)
 assert 'Print your' in p.locator('h1').inner_text()
 act(p,p.get_by_text('Printer controls',exact=True),touch)
 act(p,p.get_by_role('button',name='Simulate offline printer'),touch)
 act(p,a,touch)
 assert 'offline' in p.locator('h1').inner_text()
 assert p.get_by_text('No label has been printed.',exact=False).is_visible()
 assert idtext.is_visible()
 had_focus=a.evaluate('(e)=>document.activeElement===e')
 p.evaluate('window.scrollTo(0,0)')
 proof(p,'run-p',w,'offline')
 act(p,a,touch)
 assert p.get_by_text('Back online.',exact=True).is_visible()
 act(p,a,touch)
 assert 'Label printed' in p.locator('h1').inner_text() and idtext.is_visible()
 p.evaluate('window.scrollTo(0,0)')
 proof(p,'run-p',w,'success')
 return {"online_simulated_print":True,"explicit_offline_nonprint":True,"retry_reconnect_same_return":True,"alternate_label_delivery":"not implemented","offline_action_focus":had_focus}

def q_arm(p,touch,w):
 def button(n):return p.get_by_role('button',name=n,exact=True)
 def phase(h):
  loc=p.get_by_role('heading',name=h,exact=True);loc.wait_for(timeout=4000);return loc
 def select_mode(v):
  radio=p.locator(f'input[value="{v}"]')
  if not radio.is_visible():act(p,p.get_by_text('Demo printer settings',exact=True),touch)
  if touch:radio.tap()
  else:
   focus(p,p.locator('input[name=mode]:checked'))
   for _ in range(3):
    if radio.is_checked():break
    p.keyboard.press('ArrowRight')
  assert radio.is_checked()
 idtext=p.get_by_text('RT-4827',exact=True).first
 assert idtext.is_visible()
 act(p,button('Print label'),touch)
 phase('Printing label…')
 act(p,button('Cancel'),touch)
 phase('Print your return label.')
 p.wait_for_timeout(850)
 assert not p.get_by_role('heading',name='Label printed.').count()
 act(p,button('Print label'),touch)
 phase('Label printed.')
 act(p,button('Start over'),touch)
 select_mode('recover')
 act(p,button('Print label'),touch)
 offline=phase('Printer offline.')
 offline_focused=offline.evaluate('(e)=>document.activeElement===e')
 assert idtext.is_visible() and not button('Print label').count()
 p.evaluate('scrollTo(0,0)');proof(p,'run-q',w,'offline')
 act(p,button('Reconnect printer'),touch)
 phase('Printer is back.')
 assert p.get_by_text('hasn’t printed yet',exact=False).is_visible()
 act(p,button('Print label'),touch)
 phase('Label printed.')
 p.evaluate('scrollTo(0,0)');proof(p,'run-q',w,'success')
 act(p,button('Start over'),touch)
 select_mode('down')
 act(p,button('Print label'),touch)
 phase('Printer offline.')
 act(p,button('Reconnect printer'),touch)
 phase('Printer offline.')
 act(p,button('Use service counter'),touch)
 phase('Use the counter.')
 assert p.get_by_text('show return ID RT-4827',exact=False).is_visible() and idtext.is_visible()
 p.evaluate('scrollTo(0,0)');proof(p,'run-q',w,'handoff')
 return {"online_simulated_print":True,"explicit_offline_nonprint":True,"retry_reconnect_same_return":True,"cancel_does_not_later_print":True,"persistent_outage_counter_same_return":True,"offline_heading_focus":offline_focused}

if __name__=='__main__':run({'run-p':p_arm,'run-q':q_arm})
