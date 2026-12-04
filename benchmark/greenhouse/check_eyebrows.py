"""Local number/eyebrow ablation; never edits the frozen source."""
import hashlib, importlib.util, json, os, re, tempfile
from datetime import datetime, timezone
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parents[2]
old=root/'docs/compare/greenhouse'
out=Path(tempfile.mkdtemp(prefix='gestalt-greenhouse-ablation-'))
spec=importlib.util.spec_from_file_location('old_ops', Path(__file__).with_name('check_paths.py'))
ops=importlib.util.module_from_spec(spec)
spec.loader.exec_module(ops)
ops.proof=lambda *args: None
targets={'a':[r'<p class="caps">House 01\s*&nbsp;/&nbsp;\s*Irrigation</p>',r'<small>Field sheet\s*&nbsp; 01 / 01</small>',r'<small>Fig\. 01</small>'],
'b':[r'<small>Grower.s fieldbook / 01</small>',r'<small>0[123] / (?:Monitor|Plan|Queue)</small>']}
res={}
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM'),args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
 for arm in ('a','b'):
  frozen=(old/f'{arm}.html').read_bytes()
  trimmed=frozen.decode()
  hits=[]
  for pattern in targets[arm]:
   trimmed,n=re.subn(pattern,'',trimmed,flags=re.I)
   hits.append(n)
  assert hits==([1,1,1] if arm=='a' else [1,3]),(arm,hits)
  res[arm]={"sha256":hashlib.sha256(frozen).hexdigest(),"hits":hits,"runs":{}}
  for flag,body in [('source',frozen),('trim',trimmed.encode())]:
   f=out/f'{arm}-{flag}.html'; f.write_bytes(body)
   for w,h in [(390,844),(1280,900)]:
    ctx=b.new_context(viewport={"width":w,"height":h},has_touch=w==390,is_mobile=w==390,reduced_motion='reduce',locale='en-US',timezone_id='UTC')
    pg=ctx.new_page()
    pg.clock.install(time=datetime(2026,12,4,12,tzinfo=timezone.utc))
    pg.goto(f.as_uri())
    pg.evaluate('localStorage.clear()')
    pg.reload()
    loc=pg.get_by_role('button',name='Save schedule' if arm=='a' else 'Add to schedule',exact=True)
    bounds=loc.bounding_box()
    pg.screenshot(path=str(out/f'{arm}-{flag}-{w}.png'),animations='disabled')
    run=(ops.h_arm if arm=='a' else ops.g_arm)(pg,w==390,w)
    res[arm]['runs'][f'{flag}-{w}']={"initial_action_y":round(bounds['y']),"assertions":run}
 b.close()
for w in (390,1280):
 pages=[Image.open(out/f'{arm}-{flag}-{w}.png').convert('RGB') for arm in ('a','b') for flag in ('source','trim')]
 for p in pages:
  p.thumbnail((650,700))
 ww,hh=pages[0].size
 c=Image.new('RGB',(ww*2,hh*2),'white')
 for i,p in enumerate(pages): c.paste(p,((i%2)*ww,(i//2)*hh))
 c.save(out/f'comparison-{w}.jpg',quality=88)
(out/'result.json').write_text(json.dumps(res,indent=2)+'\n')
print(json.dumps(res,ensure_ascii=False))
print(out)
