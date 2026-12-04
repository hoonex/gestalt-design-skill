from pathlib import Path
import re, os
import json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
chrome=os.environ.get('CHROMIUM')
def focus_path(page, label):
    for _ in range(40):
      n=page.evaluate("document.activeElement.getAttribute('aria-label') || document.activeElement.textContent.trim().slice(0,100)")
      if re.search(label,n,re.I): return n
      page.keyboard.press('Tab')
    raise AssertionError(f'keyboard could not reach {label}')
def snap(p,arm,w,state):p.screenshot(path=str(root/f'{arm}-{w}-{state}.png'),animations='disabled')
def x(page,touch,w):
  view=page.get_by_role('button',name='View 10:40 sailing')
  open_name='View 10:40 sailing'
  if touch:view.tap()
  else:
    assert focus_path(page,open_name)==open_name
    page.keyboard.press('Enter')
  assert page.get_by_role('heading',name='10:40 sailing').is_visible()
  assert page.get_by_text('does not reserve a seat',exact=False).is_visible()
  snap(page,'run-x',w,'next')
  if touch:page.get_by_role('button',name='Go back').tap()
  else:page.keyboard.press('Escape')
  assert not page.locator('dialog').is_visible()
  assert view.evaluate('(e)=>document.activeElement===e')
  view.click();page.get_by_role('button',name='Save plan').click()
  assert page.get_by_text('Plan saved: 10:40 from Pier 2.',exact=True).is_visible()
  page.get_by_role('button',name='Clear plan').click()
  assert page.get_by_text('Plan cleared.').is_visible()
  no=page.get_by_text('What if I can’t travel today?')
  no.click()
  assert page.get_by_text('Ask at the Port Alder ticket desk',exact=False).is_visible()
  snap(page,'run-x',w,'none')
  return {"open_return_focus_and_save_clear":True,"refund_policy_path":True,"all_later_sailings_unavailable_state":"not implemented; fallback is guidance while all 3 options remain available"}

def main(selected):
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
  data={}
  for arm in selected:
   for w,h in [(320,844),(390,844),(1280,900)]:
    touch=w<400
    c=b.new_context(viewport={"width":w,"height":h},reduced_motion='reduce',has_touch=touch,is_mobile=touch)
    pg=c.new_page();errors=[];out=[]
    pg.on('pageerror',lambda e,errors=errors:errors.append(str(e)))
    pg.on('request',lambda req,out=out:out.append(req.url) if req.url.startswith(('https:','http:')) else None)
    pg.goto((root/('b.html' if arm=='run-x' else 'a.html')).as_uri())
    data[f'{arm}/{w}']=(x if arm=='run-x' else y)(pg,touch,w)|{"errors":errors,"outbound":out}
  b.close()
 (root/'paths.json').write_text(json.dumps(data,indent=2)+'\n')
 print(json.dumps(data,indent=2))

def y(page,touch,w):
  view=page.get_by_role('button',name='View boarding details')
  route=page.get_by_role('combobox',name='Outbound route')
  if touch:view.tap()
  else:
    focus_path(page,'View boarding details')
    page.keyboard.press('Enter')
  assert page.get_by_role('heading',name='Boarding for Moss Island').is_visible()
  assert page.get_by_text('does not reserve a place',exact=False).is_visible()
  snap(page,'run-y',w,'next')
  if touch: page.get_by_role('button',name='Back to status').tap()
  else: page.keyboard.press('Escape')
  assert not page.locator('dialog').is_visible()
  assert view.evaluate('(e)=>document.activeElement===e')
  if touch: route.select_option(index=1)
  else:
    route.focus();page.keyboard.press('ArrowDown');page.keyboard.press('Enter')
  assert page.get_by_role('heading',name='No later crossing today').is_visible()
  assert not view.count()
  snap(page,'run-y',w,'none')
  alt=page.get_by_role('button',name='View ticket office details')
  if touch:alt.tap()
  else: focus_path(page,'View ticket office details'); page.keyboard.press('Enter')
  assert page.get_by_role('heading',name='Port Alder ticket office').is_visible()
  assert page.get_by_text('opposite Pier 2',exact=False).is_visible()
  page.get_by_role('button',name='Back to status').click()
  assert alt.evaluate('(e)=>document.activeElement===e')
  route.select_option(index=0)
  assert view.is_visible() and not alt.count()
  return {"boarding_path_and_return_focus":True,"no_same_route_and_ticket_desk_return":True,"mobile_route_choice":"select_option; native picker UI not tested"}

if __name__=='__main__':main(['run-x','run-y'])
