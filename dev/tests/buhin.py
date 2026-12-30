"""部品だけを取り出して、いくつかの向きから見る。python3 tests/buhin.py 'basiF()' 'kusaya(0)' …  → /tmp/buhin.png（1行に1つ。正面・45度・横・うしろ）"""
import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':520,'height':520});pg.on('pageerror',lambda e:print('ERR',e))
    h=open('test.html').read().replace('window.__gal=()=>','window.__ev=s=>eval(s);window.__gal=()=>',1)
    async def ok(r): await r.fulfill(body=h,content_type='text/html; charset=utf-8')
    await pg.route('**/test.html',ok);await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3500)
    L=sys.argv[1:];S=Image.new('RGB',(4*520,len(L)*520))
    await pg.add_style_tag(content='body>*:not(canvas){visibility:hidden!important}canvas{visibility:visible!important;position:fixed!important;inset:0!important}')
    for i,a in enumerate(L):
      for j,r in enumerate([0,-.75,-1.45,2.6]):
        n=await pg.evaluate("""([a,r])=>__ev(`(()=>{window.__nodraw=1;const g=new THREE.Group();g.add(sky('#a8c4dc','#e8ecec','#a0ac74'));const sun=dayL(g);dayN(g,sun);hikari(g,sun,'d',{});const f=new THREE.Mesh(new THREE.CircleGeometry(30,24).rotateX(-Math.PI/2),M('#9aa866'));f.receiveShadow=true;g.add(f);const o=${a};o.position.set(0,0,0);o.rotation.set(0,${r},0);o.scale.setScalar(1);g.add(o);o.updateMatrixWorld(true);const B=new THREE.Box3().setFromObject(o),c=B.getCenter(new THREE.Vector3()),R=B.getSize(new THREE.Vector3()).length()/2;const s=new THREE.Scene();s.add(g);const k=new THREE.PerspectiveCamera(34,1,.1,200);k.position.set(c.x,c.y+R*.55,c.z+R*3.1);k.lookAt(c);ren.setSize(520,520,false);ren.render(s,k);let t=0;o.traverse(m=>{if(m.geometry)t+=(m.geometry.index?m.geometry.index.count:m.geometry.attributes.position.count)/3;});return Math.round(t);})()`)""",[a,r])
        await pg.screenshot(path='/tmp/_b.png');S.paste(Image.open('/tmp/_b.png').convert('RGB'),(j*520,i*520))
      print(a,'三角形',n)
    S.save('/tmp/buhin.png');await b.close()
asyncio.run(main())
