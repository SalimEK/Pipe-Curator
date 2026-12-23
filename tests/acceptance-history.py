"""Acceptance history is local, read-only, and survives renewed acceptance."""
import functools,http.server,os,threading,json,re
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/'
current_id=re.search(r"const documentId='([a-f0-9]+)'",(root/'app.js').read_text()).group(1)
key='pipe-curator-license'
def record(version,fingerprint,identifier,date):
    return dict(app='Pipe Curator',version=version,documents=fingerprint,id=identifier*32,time=date,action='I agree and continue')
cur=record('2.0',current_id,'a','2026-12-23T10:00:00Z')
prev=record('1.0','b'*64,'b','2026-12-20T10:00:00Z')
older=record('0.9','c'*64,'c','2026-12-19T10:00:00Z')
with sync_playwright() as p:
    binary=os.getenv('PIPE_TEST_CHROMIUM')
    b=p.chromium.launch(executable_path=binary,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process']) if binary else p.webkit.launch()
    ctx=b.new_context(**p.devices['iPhone 15 Pro Max'])
    page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
    page.add_init_script(f"""if(!localStorage.getItem('acceptance-history-test-initialized')){{
      localStorage.setItem('pc2TourSeen','1');
      localStorage.setItem('{key}',JSON.stringify({json.dumps(cur)}));
      localStorage.setItem('{key}-previous',JSON.stringify({json.dumps(prev)}));
      localStorage.setItem('{key}-history',JSON.stringify([{json.dumps(older)},{json.dumps(prev)}]));
      localStorage.setItem('acceptance-history-test-initialized','1');
    }}""")
    page.goto(url);page.locator('#collectionTiles').wait_for()
    assert page.locator('#agreement').count()==0
    def history():
        page.locator('nav button').filter(has_text='Settings').click()
        page.get_by_role('button',name='License, privacy and acceptance history').click()
        page.locator('.acceptanceHistory').wait_for()
        assert page.locator('.acceptanceEntry').count()>=3
        assert page.get_by_text('Save acceptance receipt',exact=True).count()==0
        assert page.locator('#licenseCopy').get_attribute('download')=='Pipe-Curator-License.pdf'
    history()
    assert page.locator('.acceptanceEntry strong').all_text_contents()==['Version 2.0 · Current terms','Version 1.0','Version 0.9']
    assert json.loads(page.evaluate(f"localStorage.getItem('{key}')"))==cur
    if os.getenv('PIPE_LEGAL_PREVIEW'):page.screenshot(path=os.getenv('PIPE_LEGAL_PREVIEW'),animations='disabled')
    # Simulated older installed license prompts one new acceptance; all prior
    # valid receipts (including legacy previous and archived) remain.
    old=record('1.5','d'*64,'d','2026-12-22T10:00:00Z')
    page.evaluate(f"""()=>{{localStorage.setItem('{key}',JSON.stringify({json.dumps(old)}));location.reload()}}""")
    page.locator('#agreement').wait_for();assert page.locator('#agree').is_disabled()
    page.locator('#agreement').check();page.locator('#agree').click()
    page.locator('#collectionTiles').wait_for()
    history()
    assert page.locator('.acceptanceEntry strong').all_text_contents()==['Version 2.0 · Current terms','Version 1.5','Version 1.0','Version 0.9']
    assert not errors,errors
    b.close()
print('PASS: no new acceptance for current terms, no receipt download, deduplicated history, and previous records retained after renewed consent')
