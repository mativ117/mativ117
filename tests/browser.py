from pathlib import Path
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[1]/'docs'
s=ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(r)));Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for lang,file in [('fr','index.html'),('en','en/index.html')]:
  for width in [320,375,768,1440]:
   page=b.new_page(viewport={'width':width,'height':1000})
   errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None);page.on('request',lambda r:requests.append(r.url))
   page.goto(f'http://127.0.0.1:{s.server_port}/{file}',wait_until='networkidle')
   page.evaluate('document.fonts.ready')
   assert page.locator('article.project').count()==5
   assert page.locator('.project-index a').count()==5
   assert page.locator('.project-links a').count()==10
   assert page.locator('.status-row').count()==5
   assert page.locator('.interests,[data-motion-toggle],.status-guide').count()==0
   assert page.locator('.about-copy').inner_text().startswith('Everyday tools' if lang=='en' else 'Des outils du quotidien')
   assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,width,'overflow')
   assert page.locator('.hero').bounding_box()['height']<=650,(width,'hero too tall')
   assert page.locator('.stellar-particle').first.evaluate('(e)=>getComputedStyle(e).animationPlayState')=='running'
   page.locator('.project-index a[href="#coachos"]').click()
   page.wait_for_timeout(650)
   assert page.locator('.header').bounding_box()['y']==0
   assert page.locator('.stellar-particle').first.evaluate('(e)=>getComputedStyle(e).animationPlayState')=='paused'
   assert page.locator('.project-index a[aria-current="location"]').count()>=1
   page.locator('.project-visual img').evaluate_all('(imgs)=>imgs.forEach(i=>i.loading="eager")')
   page.locator('.project-visual img').evaluate_all('(imgs)=>Promise.all(imgs.map(i=>i.decode()))')
   for card in page.locator('article.project').all():
    links=card.locator('.project-links a').evaluate_all('(links)=>links.map(a=>a.href)')
    assert 'github.io' in links[0] and 'github.com' in links[1]
    assert card.locator('img').evaluate('(e)=>getComputedStyle(e).objectFit')=='contain'
   page.evaluate('scrollTo(0,0)');page.wait_for_timeout(700)
   assert page.locator('.stellar-particle').first.evaluate('(e)=>getComputedStyle(e).animationPlayState')=='running'
   assert all(url.startswith(f'http://127.0.0.1:{s.server_port}/') for url in requests),requests
   assert not errors,errors
   page.screenshot(path=str(r.parent/f'{lang}-{width}.png'),full_page=True)
   page.close()
 # The site remains complete without enhancement JavaScript.
 context=b.new_context(java_script_enabled=False,viewport={'width':375,'height':900});page=context.new_page();page.goto(f'http://127.0.0.1:{s.server_port}/',wait_until='load')
 assert page.locator('article.project').count()==5 and page.locator('.project-primary').count()==5
 context.close();b.close()
print('PASS: FR/EN at 320/375/768/1440, layout, 5 statuses, direct/source links, local fonts, no third-party requests, CSP without errors, offscreen animation pause, progressive enhancement.')
