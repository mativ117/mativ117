from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
 for route in ['','en/']:
  page=b.new_page(viewport={'width':1440,'height':1000})
  requests=[];errors=[];page.on('request',lambda r:requests.append(r.url));page.on('pageerror',lambda e:errors.append(str(e)));page.on('console',lambda m:errors.append(m.text) if m.type=='error' else None)
  response=page.goto('https://mativ117.github.io/mativ117/'+route+'?v=weekly-20261207',wait_until='networkidle',timeout=45000)
  assert response.status==200
  assert page.locator('script[src*="experience.js"]').count()==1
  assert page.locator('article.project').count()==5
  assert page.locator('#eclipse .project-primary').get_attribute('href').endswith('?v=2.0-sequence-6')
  assert 'Iria' in page.locator('#eclipse .description').inner_text()
  assert page.locator('.status-row').count()==5
  assert page.locator('.project-index .index-copy').count()==5
  assert page.locator('link[href*="style.css?v=layout-restored-20261204"]').count()==1
  assert page.locator('.hero h1 br').count()==2
  assert page.locator('.hero-copy').bounding_box()['x']+page.locator('.hero-copy').bounding_box()['width']/2 < page.locator('.universe').bounding_box()['x']
  cards=page.locator('article.project').evaluate_all('(cards)=>cards.map(e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width}})')
  assert cards[0]['width']>cards[1]['width']*1.9 and cards[0]['y']<cards[1]['y']
  assert abs(cards[1]['y']-cards[2]['y'])<2 and cards[1]['x']<cards[2]['x']
  assert abs(cards[3]['y']-cards[4]['y'])<2 and cards[3]['y']>cards[0]['y'] and abs(cards[3]['width']-cards[1]['width'])<2
  assert page.locator('meta[http-equiv="Content-Security-Policy"]').count()==1
  assert any('assets/fonts/' in url for url in requests)
  assert all(url.startswith('https://mativ117.github.io/') for url in requests),requests
  assert not errors,errors
  page.screenshot(path=str(Path(__file__).resolve().parents[1]/('live-en.png' if route else 'live-fr.png')))
  page.set_viewport_size({'width':375,'height':900})
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
  assert page.locator('article.project').evaluate_all('(cards)=>cards.every(e=>Math.abs(e.getBoundingClientRect().x-cards[0].getBoundingClientRect().x)<2)')
  page.screenshot(path=str(Path(__file__).resolve().parents[1]/('live-en-mobile.png' if route else 'live-fr-mobile.png')))
  print('Verified live',route or 'fr','HTTP',response.status,'local assets only',flush=True)
  page.close()
 b.close()
