"""Playwright interaction checks and frozen-state screenshots."""
from pathlib import Path
import json,os,sys,tempfile
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parent.parent
chrome=os.environ.get('CHROMIUM',None)
out=Path(tempfile.mkdtemp(prefix='gestalt-sound-check-'))
sizes=((320,844),(390,844),(1280,900))

def action(pg, loc, touch):
    if touch:
        loc.tap()
        return
    for count in range(85):
        if loc.evaluate('(el)=>el===document.activeElement'):
            pg.keyboard.press('Enter')
            return
        pg.keyboard.press('Tab')
    raise AssertionError(f'Keyboard could not reach {loc}')

def snap(pg, key, state, target=None):
    if target is not None:
        target.scroll_into_view_if_needed()
    else:
        pg.evaluate('window.scrollTo(0,0)')
    pg.screenshot(path=str(out/f'{key}-{state}.png'),animations='disabled')

def audio_advances(pg, clock):
    pg.wait_for_function(f'()=>({clock}) > 0.03')
    a=pg.evaluate(f'()=>({clock})')
    pg.wait_for_function(f'()=>({clock}) > {a+0.06}')
    return round(pg.evaluate(f'()=>({clock})'),3)

def P(pg,touch,key):
    pick=lambda n: pg.locator(f'[data-pick="{n}"]')
    msg=pg.locator('#msg')
    pair=lambda: pg.locator('.lane h3').all_text_contents()
    a=lambda l: action(pg,l,touch)
    snap(pg,key,'start')
    a(pick(0)); a(pick(3))
    assert pair()==['Kiln hum','Harbor bell'],pair()
    snap(pg,key,'pair',pg.get_by_role('heading',name='Listening bench'))
    a(pg.locator('summary')); a(pg.locator('#test'))
    assert pair()==['Kiln hum','Harbor bell']
    assert pg.locator('#retry').is_visible()
    assert pg.evaluate("document.activeElement.id")=='retry'
    snap(pg,key,'failure',msg)
    a(pg.locator('#retry'))
    pg.wait_for_function("()=>document.querySelector('#msg').textContent==='Playing Kiln hum.'")
    clockA=audio_advances(pg,'active?.currentTime??0')
    a(pg.locator('.lane [data-play="3"]'))
    pg.wait_for_function('()=>playing===3')
    clockB=audio_advances(pg,'active?.currentTime??0')
    assert pair()==['Kiln hum','Harbor bell']
    snap(pg,key,'recovered',msg)
    return dict(pair=pair(),failure_recovery=True,focus_on_retry=True,audio_clock_A=clockA,audio_clock_B=clockB)

def Q(pg,touch,key):
    a=lambda sel: action(pg,pg.locator(sel),touch)
    selected=lambda: [pg.locator('#s0').input_value(),pg.locator('#s1').input_value()]
    snap(pg,key,'start')
    pg.locator('#s0').select_option('2')
    pg.locator('#s1').select_option('3')
    assert selected()==['2','3']
    snap(pg,key,'pair')
    a('#play')
    ca=audio_advances(pg,'now()')
    a('#b')
    pg.wait_for_function("()=>run && active===1")
    cb=audio_advances(pg,'now()')
    assert cb>=ca, (ca,cb)
    a('#play')
    if touch:
        seek=pg.locator('#seek'); seek.scroll_into_view_if_needed()
        seek.tap(position={'x':seek.bounding_box()['width']*.43, 'y':seek.bounding_box()['height']/2})
    else:
        seek=pg.locator('#seek')
        for _ in range(85):
            if seek.evaluate('(e)=>document.activeElement===e'): break
            pg.keyboard.press('Tab')
        assert seek.evaluate('(e)=>document.activeElement===e')
        pg.keyboard.press('Home')
        for _ in range(30):pg.keyboard.press('ArrowRight')
    pos=pg.evaluate('now()')
    assert (0.75 if touch else 0.29)<=pos<=2.7, pos
    a('summary');a('#breakIt');a('#play')
    assert pg.locator('#err').is_visible()
    assert pg.evaluate("document.activeElement.id")=='retry'
    assert pg.evaluate('now()')==pos and selected()==['2','3']
    snap(pg,key,'failure',pg.locator('#err'))
    a('#retry')
    pg.wait_for_function(f'()=>run && active===1 && now()>{pos+0.08}')
    resumed=round(pg.evaluate('now()'),3)
    assert selected()==['2','3'] and not pg.locator('#err').is_visible()
    assert pg.evaluate('ctx.state')=='running'
    snap(pg,key,'recovered',pg.locator('#status'))
    return dict(pair=['Glass rim','Wood block'],failure_recovery=True,focus_on_retry=True,audio_clock_A=ca,audio_clock_B=cb,failed_at=round(pos,3),resumed_audio_clock=resumed,retry_kept_position=True)

def run(fns):
    rows={}
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=chrome,args=['--no-sandbox','--disable-gpu','--no-zygote','--single-process'])
        for arm,fn in fns.items():
            rows[arm]={}
            for w,h in sizes:
                touch=w<400
                ctx=b.new_context(viewport={"width":w,"height":h},device_scale_factor=1,has_touch=touch,is_mobile=touch,reduced_motion='reduce',locale='en-US')
                pg=ctx.new_page()
                pg.set_default_timeout(6500)
                errors=[]; net=[]
                pg.on('pageerror',lambda e,errs=errors:errs.append(str(e)))
                pg.on('request',lambda r,net=net:net.append(r.url) if r.url.startswith(('http:','https:')) else None)
                pg.goto((root/'docs/compare/sound'/('a.html' if arm=='arm-q' else 'b.html')).as_uri())
                row=fn(pg,touch,f'{arm}-{w}')
                assert not errors and not net,(errors,net)
                assert pg.evaluate('document.documentElement.scrollWidth <= innerWidth')
                rows[arm][str(w)]=row|dict(overflow=False,external_requests=net,errors=errors)
        b.close()
    name='actions-'+'-'.join(fns)+'.json'
    (out/name).write_text(json.dumps(rows,indent=2)+'\n')
    print(json.dumps(rows,indent=2))
    print(out)

if __name__=='__main__':run({k: {'arm-p':P,'arm-q':Q}[k] for k in (sys.argv[1:] or ['arm-p','arm-q'])})
