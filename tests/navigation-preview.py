"""Verify six quickbar tabs and origin-aware cellar navigation using disposable data."""
import functools,http.server,os,threading
from pathlib import Path
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=root))
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
with sync_playwright() as p:
 chromium=os.getenv('PIPE_TEST_CHROMIUM')
 browser=p.chromium.launch(executable_path=chromium,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--single-process']) if chromium else p.webkit.launch()
 ctx=browser.new_context(**{**p.devices['iPhone 15 Pro Max'],'viewport':{'width':390,'height':844}})
 page=ctx.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.add_init_script("localStorage.setItem('pc2TourSeen','1')")
 page.goto(url)
 page.locator('#agreement').check();page.locator('#agree').click()
 page.locator('#collectionTiles').wait_for()
 page.wait_for_function("document.getElementById('status')?.textContent.includes('Offline files ready')")
 names=page.locator('nav button').all_text_contents()
 assert names==['Home','Pipes','Tobaccos','Accessories','Journal','Settings'],names
 def layout():
  return page.evaluate("""()=>{let nav=document.querySelector('nav'),buttons=[...nav.children];return {width:innerWidth,scroll:document.documentElement.scrollWidth,nav:nav.scrollWidth,client:nav.clientWidth,buttons:buttons.map(b=>[b.clientWidth,b.scrollWidth,b.clientHeight])}}""")
 for w,h in [(320,640),(390,844),(430,932),(820,1180)]:
  page.set_viewport_size({'width':w,'height':h})
  v=layout();assert v['scroll']<=v['width'] and v['nav']<=v['client'] and all(a>=44 and b<=a+1 and c>=44 for a,b,c in v['buttons']),v
 page.set_viewport_size({'width':390,'height':844})
 output=os.getenv('PIPE_NAV_PREVIEW')
 if output: page.screenshot(path=output+'/Pipe-Curator-Home-Quickbar.png',animations='disabled')
 page.locator('nav button').filter(has_text='Accessories').click()
 page.get_by_role('heading',name='Accessories (0)',exact=True).wait_for()
 assert page.locator('nav button.on').inner_text()=='Accessories'
 page.locator('nav button').filter(has_text='Home').click()
 page.locator('.hub button').filter(has_text='My Cellar').click()
 page.get_by_role('heading',name='My Cellar',exact=True).wait_for()
 page.locator('#back').click();page.locator('#collectionTiles').wait_for()
 # Sample database lives in a different IndexedDB; no personal records accessed.
 page.evaluate("sessionStorage.setItem('pc-sample-mode','yes');location.reload()")
 page.locator('#collectionTiles').wait_for()
 page.locator('nav button').filter(has_text='Tobaccos').click()
 page.get_by_role('heading',name='Tobaccos (5)',exact=True).wait_for()
 assert page.locator('.actions button').all_text_contents()==['Reports','Dashboards','My Cellar']
 assert page.locator('#cellarNav').locator('..').get_attribute('class')=='actions tobacco-actions'
 if output: page.screenshot(path=output+'/Pipe-Curator-Tobaccos-Cellar.png',animations='disabled')
 for w in [320,390,430]:
  page.set_viewport_size({'width':w,'height':844})
  assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
  assert page.evaluate("[...document.querySelectorAll('.tobacco-actions button')].every(b=>b.scrollWidth<=b.clientWidth+1)")
 page.set_viewport_size({'width':390,'height':844})
 page.locator('#q').fill('Mill Lane');page.locator('#sort').select_option(label='Name')
 page.locator('#cellarNav').click();page.get_by_role('heading',name='My Cellar',exact=True).wait_for()
 page.locator('#back').click()
 assert page.locator('#q').input_value()=='Mill Lane'
 assert page.locator('#sort').input_value()=='Name'
 assert page.get_by_role('heading',name='Tobaccos (5)',exact=True).is_visible()
 assert page.locator('nav button.on').inner_text()=='Tobaccos'
 page.locator('nav button').filter(has_text='Home').click()
 page.locator('.hub button').filter(has_text='Collector’s desk').click()
 page.locator('main button').filter(has_text='My Cellar').click()
 page.locator('#back').click();page.get_by_role('heading',name='Collector’s desk',exact=True).wait_for()
 assert not errors,errors
 print('PASS: six navigation destinations, width/touch targets, toolbar, Home/Tobaccos/Collector’s desk Back, and restored filters')
 browser.close()
