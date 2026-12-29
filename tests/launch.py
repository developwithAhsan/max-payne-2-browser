"""Run from the repository root with Node 22+, Python Playwright and Chromium.
Set CHROME_PATH for a custom executable. Every network request is intercepted.
"""
import json, os, subprocess
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright
report=json.loads(subprocess.check_output(['node','tests/render.mjs']))
pages=report['pages']
origin='https://maxpayne2.net'
def route(r):
    url=r.request.url
    path=urlsplit(url).path
    if url.startswith(origin+'/') and url[len(origin):] in pages:
        headers={'Content-Type':'text/html; charset=utf-8'}
        if probe!='noIsolation':
            headers.update({'Cross-Origin-Embedder-Policy':'require-corp','Cross-Origin-Opener-Policy':'same-origin'})
        return r.fulfill(body=pages[url[len(origin):]],headers=headers)
    if path in ('/reading.css','/community.js','/gallery.js'):
        return r.fulfill(path='web'+path)
    if path=='/loading.js':
        starts.append(path)
        return r.fulfill(content_type='application/javascript',body='// test')
    return r.abort()
def run(case,url='/'):
    global probe,starts
    kind,ram,threads,probe,expected=case
    touch=kind in ('phone','tablet')
    starts=[]
    errors=[]
    width=768 if kind=='tablet' else 390 if touch else 1366
    height=1024 if kind=='tablet' else 844 if touch else 768
    p=b.new_page(viewport={'width':width,'height':height},has_touch=touch,is_mobile=touch)
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',route)
    p.add_init_script("""(() => {
    const [kind,ram,cores,probe]=%s;
    const set=(k,v)=>Object.defineProperty(navigator,k,{value:v});
    set('deviceMemory',ram??undefined); set('hardwareConcurrency',cores);
    if(kind==='chromebook')set('appVersion','CrOS test');
    set('connection',{saveData:probe==='saveData'});
    if(probe==='interrupted')sessionStorage.setItem('mp2.starting',String(Date.now()));
    window.probes=0;
    set('gpu',{requestAdapter:async()=>{window.probes++;return probe==='allow'?{}:null}});
    const get=HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext=function(k,...args){
        if(k==='webgl2')return probe==='webgl'?{isContextLost:()=>false,getParameter:()=>4096,getExtension:()=>null}:null;
        return get.call(this,k,...args);
    };
    })()"""%json.dumps(case))
    p.goto(origin+url,wait_until='domcontentloaded')
    if touch:
        assert p.locator('#rotate-prompt').is_visible() and not starts,case
        if url=='/':assert p.locator('#mp2-about').is_visible()
        p.set_viewport_size({'width':height,'height':width})
    if expected=='manual' or (ram is None and expected=='graphics'):
        p.locator('#player-attempt').wait_for(timeout=3500)
        assert not starts
        p.locator('#player-attempt').click(timeout=3000)
    if expected in ('auto','manual'):
        p.wait_for_function("document.body.querySelector('script[src=\"loading.js\"]') !== null",timeout=3500)
        p.wait_for_timeout(120)
        assert len(starts)==1,(starts,case)
    else:
        p.locator('#player-warning').wait_for(timeout=3500)
        expected_text={'threads':'threads','memory':'enough memory','graphics':'WebGPU','choice':'report memory','saver':'Data Saver','interrupted':'interrupted'}
        assert expected_text[expected] in p.locator('#player-reason').inner_text(),case
        assert p.locator('#player-attempt').is_visible()==(expected=='choice')
        if probe=='unknown':assert p.evaluate('window.probes')==0
        p.locator('#player-dismiss').click(timeout=2500)
        assert p.locator('#boot').is_visible() and not starts
        assert p.locator('#player-warning').is_hidden()
    assert not errors,(case,errors)
    p.close()
    print(kind,ram,probe,expected,'passed')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=os.getenv('CHROME_PATH'),args=['--disable-gpu'])
    for row in report['cases']:run(row)
    run(report['cases'][0],'/embed')
    run(report['cases'][1],'/embed')
    probe='unknown'
    for url,html in pages.items():
        if url=='/embed':continue
        p=b.new_page(viewport={'width':360,'height':800},has_touch=True,is_mobile=True)
        p.route('**/*',route)
        p.goto(origin+url)
        assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),url
        if url=='/':assert p.locator('head meta[name=monetag]').count()==1
        p.close()
    b.close()
    print('All mobile page widths passed')
