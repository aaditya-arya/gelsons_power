"""Check rendered pages and the SEO migration without a browser dependency."""
import json, urllib.request, urllib.error, sys
from html.parser import HTMLParser
from html import unescape
from urllib.parse import urlparse, quote
import math
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
BASE=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:5173'
PATHS=['/','/products/','/about/','/services/','/contact/','/resources/','/privacy/','/site-map/','/our-clients/']
PATHS += ['/products/'+x+'/' for x in ['online-ups','ups-inverter-batteries','servo-voltage-stabilizers','inverters','isolation-transformers']]
PATHS += ['/resources/'+x+'/' for x in ['choosing-a-ups','battery-replacement-checklist','ups-vs-voltage-stabilizer']]
CATALOGUE=json.loads((Path(__file__).resolve().parents[1]/'lib/catalogue.json').read_text(encoding='utf-8'))
BLOG=json.loads((Path(__file__).resolve().parents[1]/'lib/blog-posts.json').read_text(encoding='utf-8'))
CLIENTS=json.loads((Path(__file__).resolve().parents[1]/'lib/official-clients.json').read_text(encoding='utf-8'))
PATHS += ['/blog/']+['/blog/'+post['slug']+'/' for post in BLOG]
PATHS += ['/catalogue/']+['/catalogue/'+c['slug']+'/' for c in CATALOGUE['categories']]+['/product/'+p['slug']+'/' for p in CATALOGUE['products']]
COLLECTIONS=[('/catalogue/',len(CATALOGUE['products']))]+[('/catalogue/'+c['slug']+'/',len(c['productIds'])) for c in CATALOGUE['categories']]
PATHS += [base+'page/'+str(page)+'/' for base,total in COLLECTIONS for page in range(2,math.ceil(total/12)+1)]
INDEXING_ENABLED='--indexing-enabled' in sys.argv
class Page(HTMLParser):
 def __init__(self): super().__init__(); self.h1=0; self.title=''; self.in_title=False; self.description=''; self.canonical=''; self.robots=''; self.links=[]; self.assets=[]; self.schemas=[]; self.schema=False; self.schema_text=''
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='h1': self.h1+=1
  if tag=='title': self.in_title=True
  if tag=='meta' and a.get('name')=='description': self.description=a.get('content','')
  if tag=='meta' and a.get('name')=='robots': self.robots=a.get('content','')
  if tag=='link' and a.get('rel')=='canonical': self.canonical=a.get('href','')
  if tag=='a' and a.get('href','').startswith('/'): self.links.append(a['href'])
  if tag=='img':
   assert 'alt' in a, 'Image missing alt attribute'
   assert a.get('width') and a.get('height'), 'Image missing explicit dimensions'
   self.assets.append(a['src'])
  if tag=='script' and a.get('type')=='application/ld+json': self.schema=True; self.schema_text=''
 def handle_data(self,data):
  if self.in_title:self.title+=data
  if self.schema:self.schema_text+=data
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
  if tag=='script' and self.schema:self.schemas.append(json.loads(self.schema_text));self.schema=False
class SectorRows(HTMLParser):
 def __init__(self):super().__init__();self.rows={};self.sector=None;self.depth=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='div' and a.get('data-sector'):
   assert self.sector is None,'Nested client sector row'
   self.sector=a['data-sector'];self.rows[self.sector]=set();self.depth=1
  elif self.sector and tag=='div':self.depth+=1
  if self.sector and tag=='img':self.rows[self.sector].add(a['src'])
 def handle_endtag(self,tag):
  if self.sector and tag=='div':
   self.depth-=1
   if self.depth==0:self.sector=None
def get(path):
 with urllib.request.urlopen(BASE+path,timeout=90) as r:return r.status,r.read().decode('utf-8')
def check_page(path):
 status,html=get(path);p=Page();p.feed(html)
 assert status==200,(path,status)
 assert p.h1==1,(path,'H1 count',p.h1)
 assert p.title and p.description,(path,'Missing title or description')
 assert urlparse(p.canonical).path==urlparse(path).path and urlparse(p.canonical).query==urlparse(path).query,(path,'Canonical',p.canonical)
 assert ('noindex' not in p.robots if INDEXING_ENABLED else 'noindex' in p.robots),(path,'Unexpected indexing directive',p.robots)
 assert any(s.get('@type')=='LocalBusiness' and s.get('telephone')=='+918511127348' and s.get('email')=='gelsonspower.ahm@gmail.com' for s in p.schemas),(path,'Business contacts missing or stale')
 assert 'tel:+918511127348' in html and 'https://wa.me/918511127347' in html,(path,'Call/WhatsApp links missing')
 assert 'tel:+917942794168' not in html and '079 4279 4168' not in html,(path,'Legacy phone remains')
 header=html.split('</header>',1)[0].split('<header',1)[-1]
 assert '/our-clients/' not in header,(path,'Client link remains in header')
 footer=html.split('<footer',1)[-1].split('</footer>',1)[0]
 assert '/our-clients/' in footer,(path,'Client portfolio missing from footer')
 assert 'View all products' in header,(path,'Catalogue shortcut missing from menu')
 assert 'class="mobile-contact-bar"' in html and 'aria-label="Quick contact"' in html,(path,'Mobile contact navigation missing')
 if path=='/blog/':
  assert {'/blog/'+post['slug']+'/' for post in BLOG} <= set(p.links),'Blog directory misses an article'
  assert any(s.get('@type')=='CollectionPage' and s.get('mainEntity',{}).get('numberOfItems')==20 for s in p.schemas),'Blog collection schema mismatch'
 if path.startswith('/blog/') and path!='/blog/':
  post=next(post for post in BLOG if path=='/blog/'+post['slug']+'/')
  article=next((s for s in p.schemas if s.get('@type')=='BlogPosting'),None)
  assert article and article.get('headline')==post['title'] and article.get('wordCount',0)>=800,(path,'Article schema or substantive content missing')
  assert len([s for s in p.schemas if s.get('@type')=='BreadcrumbList'])==1,(path,'Missing article breadcrumbs')
  body=unescape(html.split('<article id="blog-content"',1)[1].split('</article>',1)[0])
  for section in post['sections']:
   for paragraph in section['paragraphs']:
    assert paragraph in body,(path,'Article content not rendered in HTML')
  assert post['action']['href'] in p.links and post['product']['href'] in p.links and '/services/' in p.links,(path,'Relevant product/service links missing')
  assert {'/blog/'+slug+'/' for slug in post['related']} <= set(p.links),(path,'Related articles missing')
  assert article.get('citation') and all(url.startswith('https://') for url in article['citation']),(path,'Manufacturer references missing')
 if path=='/':
  assert 'client-motion-toggle' not in html,'Client pause control remains'
  showcase=html.split('class="client-showcase"',1)[1].split('</section>',1)[0]
  assert 'client-sector-tag' not in showcase and 'client-sector-filters' not in showcase,'Homepage client strip should show logos without sector controls or badges'
  assert '/our-clients/' not in showcase,'Homepage client portfolio button should be removed'
  assert 'Powering businesses across</h2>' in showcase,'Sector heading should lead directly into labelled logo rows'
  sectors=SectorRows();sectors.feed(showcase)
  assert set(sectors.rows)=={s['id'] for s in CLIENTS['sectors']},'Every client sector needs its own row'
  for sector in CLIENTS['sectors']:
   assert sectors.rows[sector['id']]=={c['src'] for c in CLIENTS['clients'] if c['sector']==sector['id']},('Clients mixed between sectors',sector['id'])
  assert html.count('<picture class="hero-slide"')==3,'Homepage needs three generated background scenes'
  for scene in ['ups','inverter','service']:
   assert '/images/hero/'+scene+'.webp' in html and '/images/hero/'+scene+'-mobile.webp' in html,('Responsive hero scene missing',scene)
  assert 'Need a UPS, a replacement battery or help with a power problem?' in html,'Original hero introduction should be restored'
  assert 'class="hero-equipment"' not in html,'Small equipment tiles should not replace the hero background'
  assert 'Say hi on WhatsApp' not in html and 'Start with a hi on WhatsApp' not in html,'Repeated homepage WhatsApp prompts remain'
  assert 'class="cta-actions"' in html and 'Message on WhatsApp' in html,'Help choosing section needs a clear WhatsApp action'
  assert '<span>Call us</span>' in html,'Mobile call label should be Call us'
  for phrase in ['Since 2021.','Good power needs','Good questions.','Clearer decisions.']:
   assert phrase not in html,('Old homepage copy remains',phrase)
  assert 'Hi%20Gelsons%20Power' in html,'Friendly WhatsApp greeting missing'
 if path=='/products/':
  assert 'id="power-services"' in html and html.count('class="service-offer service-offer-link"')==5,'Products overview must include services'
 if path=='/services/':
  assert html.count('class="service-offer service-offer-link"')==5,'Expected five linked service cards'
  for target in ['/product/online-ups-repairing-services/','/catalogue/repairing-service/','/catalogue/amc-service/','/catalogue/ups-battery/','/catalogue/ups-rental-service/']:
   assert target in p.links,('Service card destination missing',target)
  assert 'What to discuss' not in html,'Service disclosures remain'
  assert 'Keep your power plan working.' not in html,'Old service introduction remains'
 if path=='/contact/':
  assert 'https://www.google.com/maps/embed?pb=' in html,'Official map missing'
  assert 'mailto:gelsonspower.ahm@gmail.com' in html,'Official email missing'
 if path=='/our-clients/':
  assert len({a for a in p.assets if a.startswith('/images/clients/')})==54,'Client portfolio image coverage mismatch'
  assert any(s.get('@type')=='CollectionPage' and s.get('mainEntity',{}).get('numberOfItems')==51 for s in p.schemas),'Client schema mismatch'
 if path.startswith('/product/'):
  item=next(i for i in CATALOGUE['products'] if '/product/'+i['slug']+'/'==path)
  expected='Service' if item['kind']=='service' else 'Product'
  assert any(s.get('@type')==expected for s in p.schemas),(path,'Missing item schema')
  assert len([s for s in p.schemas if s.get('@type')=='BreadcrumbList'])==1,(path,'Missing breadcrumbs')
  assert html.index('class="detail-heading"') < html.index('class="detail-gallery"'),(path,'Product name should precede the gallery in reading order')
  assert 'id="product-specifications"' in html and 'href="#product-specifications"' in html,(path,'Direct specification navigation missing')
  assert 'https://wa.me/918511127347?text='+quote('Hi Gelsons Power, I would like to ask about '+item['name']+'.',safe="~()*!.'-_") in html,(path,'Product WhatsApp enquiry loses product context')
 if path.startswith('/catalogue/'):
  route=urlparse(path).path
  base=route.split('page/')[0]
  total=next(total for route,total in COLLECTIONS if route==base)
  page=int(route.split('page/')[1].strip('/')) if 'page/' in route else 1
  expected=min(12,total-(page-1)*12)
  assert any(s.get('@type')=='CollectionPage' and s.get('mainEntity',{}).get('numberOfItems')==expected for s in p.schemas),(path,'Collection inventory mismatch')
  product_links={a for a in p.links if a.startswith('/product/')}
  assert len(product_links)==expected,(path,'Visible product count',len(product_links),expected)
 return path,p
with ThreadPoolExecutor(max_workers=4) as pool:
 pages=[]
 for n,result in enumerate(pool.map(check_page,PATHS),1):
  pages.append(result)
  if n%25==0:print('Checked',n,'/',len(PATHS),'pages',flush=True)
assert len({p.title for _,p in pages})==len(pages),'Duplicate titles'
assert len({p.description for _,p in pages})==len(pages),'Duplicate descriptions'
assets=set(a for _,p in pages for a in p.assets)
links=set(urlparse(a).path+('?' + urlparse(a).query if urlparse(a).query.startswith('page=') else '') for _,p in pages for a in p.links if urlparse(a).path!='/sitemap.xml')
assert links<=set(PATHS),('Unknown internal links',links-set(PATHS))
def check_asset(path):
 with urllib.request.urlopen(BASE+path,timeout=60) as r:assert r.status==200,path
with ThreadPoolExecutor(max_workers=5) as pool:list(pool.map(check_asset,assets|{'/favicon-32.png','/favicon-192.png','/apple-touch-icon.png','/og-image.png','/images/gelsons-power-logo@2x.webp'}))
_,robots=get('/robots.txt')
assert ('Allow: /' in robots and 'Disallow: /' not in robots) if INDEXING_ENABLED else 'Disallow: /' in robots,'Unexpected robots.txt directives'
_,sitemap=get('/sitemap.xml')
xml=ET.fromstring(sitemap)
ns={'s':'http://www.sitemaps.org/schemas/sitemap/0.9'}
xml_urls=[x.text for x in xml.findall('s:url/s:loc',ns)]
assert len(xml_urls)==len(set(xml_urls))==len(PATHS),('Sitemap duplicates or coverage',len(xml_urls),len(PATHS))
for path in PATHS:assert any(urlparse(u).path+('?' + urlparse(u).query if urlparse(u).query else '')==path for u in xml_urls),('Missing from sitemap',path)
html_map=next(p for path,p in pages if path=='/site-map/')
assert {'/product/'+p['slug']+'/' for p in CATALOGUE['products']} <= set(html_map.links),'HTML sitemap misses product links'
assert {'/blog/'+post['slug']+'/' for post in BLOG} <= set(html_map.links),'HTML sitemap misses blog links'
for bad in ['/catalogue/page/999/','/catalogue/online-ups/page/0/','/catalogue/page/02/','/blog/this-article-does-not-exist/']:
 try:get(bad);raise AssertionError('Invalid page returned 200: '+bad)
 except urllib.error.HTTPError as e:assert e.code==404,e.code
try:get('/products/this-product-does-not-exist/');raise AssertionError('Missing product returned 200')
except urllib.error.HTTPError as e:assert e.code==404,e.code
REDIRECTS=json.loads((Path(__file__).resolve().parents[1]/'lib/legacy-redirects.json').read_text(encoding='utf-8'))
for rule in REDIRECTS:
 with urllib.request.urlopen(BASE+rule['source'],timeout=60) as r:assert urlparse(r.url).path==rule['destination'],(rule,r.url)
report={'pages':len(pages),'images':len(assets),'categories':len(CATALOGUE['categories']),'listings':len(CATALOGUE['products']),'blogArticles':len(BLOG),'checks':['20 long-form articles in HTML, BlogPosting and breadcrumbs','blog directory and contextual service/product links','unique metadata','canonical URLs','one H1','LocalBusiness, Product/Service, CollectionPage and breadcrumb schema','confirmed call, WhatsApp and email contacts','linked service cards and combined solutions overview','header/footer navigation','sector labels and friendly WhatsApp links','official map','54 client logos and portfolio schema','internal links','images','XML/image and HTML sitemaps','crawlable pagination','production robots' if INDEXING_ENABLED else 'preview robots','404',str(len(REDIRECTS))+' redirects']}
report_path=Path(__file__).resolve().parents[1]/'.sites-runtime/catalogue-verification.json'
report_path.parent.mkdir(exist_ok=True)
report_path.write_text(json.dumps(report,indent=2))
print(f'Validated {len(pages)} pages, {len(assets)} images, metadata, JSON-LD, local links, sitemap, robots, 404 and legacy redirects.')
