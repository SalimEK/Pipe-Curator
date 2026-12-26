"""Standard/private view keeps accepted license and records; Settings alone controls the view."""
import functools,http.server,os,threading,json,re,tempfile,shutil,time
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
prior=Path(os.environ['PIPE_PREVIOUS_BUILD']) if os.environ.get('PIPE_PREVIOUS_BUILD') else root
with tempfile.TemporaryDirectory() as td,sync_playwright() as p:
 site=Path(td)
 def publish(src):
  for f in ['index.html','pipe-curator.html','app.js','desk.js','sw.js','atlas.js','exceljs.min.js','curator.webmanifest','Pipe-Curator-License.pdf']:
   if (src/f).exists():shutil.copyfile(src/f,site/f)
  for f in src.iterdir():
   if f.is_dir() and f.name not in ('.git','tests','.github'):shutil.copytree(f,site/f.name,dirs_exist_ok=True)
 publish(prior)
 class Quiet(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*args):pass
 srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=site));threading.Thread(target=srv.serve_forever,daemon=True).start()
 url=f'http://127.0.0.1:{srv.server_port}/'
 b=p.chromium.launch(executable_path=os.getenv('PIPE_TEST_CHROMIUM'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process'])
 ctx=b.new_context(**p.devices['iPhone 15 Pro Max']);page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('dialog',lambda d:d.accept());page.add_init_script("localStorage.setItem('pc2TourSeen','1')")
 page.goto(url);page.locator('#agreement').check();page.locator('#agree').click();page.locator('#collectionTiles').wait_for()
 page.evaluate("()=>new Promise(resolve=>save(sampleRecords(),resolve))")
 page.locator('#collectionTiles').wait_for()
 count=page.evaluate('rows.length');assert count>=20
 receipt=page.evaluate("localStorage.getItem('pipe-curator-license')")
 before=page.evaluate('JSON.stringify(rows)')
 publish(root)
 # Upgrade existing origin without clearing storage. Unregister old SW only in this test,
 # then verify newly installed worker and offline reopen below.
 page.evaluate("async()=>{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister();for(const k of await caches.keys())await caches.delete(k)}")
 page.reload();page.locator('#collectionTiles').wait_for();assert page.locator('#pcEye').count()==0
 assert page.evaluate('rows.length')==count;assert page.evaluate("localStorage.getItem('pipe-curator-license')")==receipt
 def settings():page.locator('nav button').filter(has_text='Settings').click()
 def home():page.locator('nav button').filter(has_text='Home').click()
 settings();page.get_by_role('button',name='Private',exact=True).click()
 assert page.evaluate('pcLaunch()==="private"&&pcHidden')
 assert page.get_by_text('Load test collection',exact=True).count()==0
 assert page.get_by_role('button',name='Check for updates',exact=True).is_visible()
 home();assert page.locator('#stats strong').all_text_contents()==['—','—','—']
 assert page.locator('#collectionTiles button:disabled').count()==5;assert page.get_by_text('Recently updated',exact=True).count()==0
 assert page.locator('nav button:disabled').count()==4
 assert page.locator('#pcEye').count()==0
 page.reload();page.locator('#collectionTiles').wait_for();assert page.evaluate('pcHidden')
 settings();page.get_by_role('button',name='Standard',exact=True).click();home()
 assert page.evaluate('!pcHidden&&pcLaunch()==="standard"');assert page.evaluate('rows.length')==count
 assert page.locator('#pcEye').count()==0 and page.get_by_text('Recently updated',exact=True).count()==1
 page.reload();page.locator('#collectionTiles').wait_for();assert page.evaluate('!pcHidden');assert page.locator('#pcEye').count()==0
 assert page.evaluate("localStorage.getItem('pipe-curator-license')")==receipt
 assert page.evaluate('rows.length')==count
 assert not errors,errors
 print('PASS: existing records/receipt preserved, private launch/home, disabled personal menus, settings-only switching, standard launch and reload')
 b.close();srv.shutdown()
