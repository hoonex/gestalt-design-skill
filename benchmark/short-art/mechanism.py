from pathlib import Path
import os,json
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'),args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
 page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
 page.clock.install()
 for arm in ('baseline','treatment'):
  mapping=json.loads((base/'mapping.json').read_text());page.goto((base.parents[1]/'docs'/'compare'/'short-art'/mapping[arm]).as_uri())
  page.clock.run_for(100)
  surf=page.locator('canvas');r=surf.bounding_box()
  drag=lambda y0,y1:(page.mouse.move(r['x']+.2*r['width'],r['y']+y0*r['height']),page.mouse.down(),page.mouse.move(r['x']+.8*r['width'],r['y']+y1*r['height'],steps=18),page.mouse.up())
  drag(.24,.76)
  if arm=='treatment':
   page.evaluate('window.__firstUserMark=marks.findLast(m=>!m.seed)')
   count=lambda:page.evaluate('window.__firstUserMark.pts.filter(p=>p.cut).length')
   before=count(); drag(.76,.24);after=count()
   assert after>before,(before,after)
   print('treatment older frond points cut by second gesture',before,after)
  else:
   page.evaluate('window.__firstUserMark=marks[0];window.__firstCoordinates=JSON.stringify(marks[0])')
   drag(.76,.24)
   assert page.evaluate('JSON.stringify(window.__firstUserMark)===window.__firstCoordinates')
   print('baseline older mark state unchanged when second gesture crosses it')
 b.close()
