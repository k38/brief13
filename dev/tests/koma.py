"""動きをコマ送りで見る。python3 tests/koma.py 場面 変化 x0,y0,x1,y1 秒,秒,… → /tmp/koma.png（切り取りは 375×595 の点。時刻は場面の update に直接わたす）"""
import asyncio,sys
from playwright.async_api import async_playwright
from PIL import Image
async def main():
  k,v,r,ts=sys.argv[1:5];r=[int(a) for a in r.split(',')];ts=[float(a) for a in ts.split(',')]
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':375,'height':595},device_scale_factor=2);pg.on('pageerror',lambda e:print('ERR',e))
    # 時計を手で動かす
    await pg.add_init_script("window.__T=null;const _n=performance.now.bind(performance);performance.now=()=>window.__T??_n();const _r=window.requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>_r(t=>f(window.__T??t));")
    await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3500)
    await pg.evaluate("()=>document.querySelector('#title').classList.remove('on')")
    await pg.evaluate("([k,v])=>{window.__show(k,v);window.__fin();}",[k,v]);await pg.wait_for_timeout(1500)
    n=await pg.evaluate("()=>window.__T=performance.now()");O=[]
    for t in ts:
      # ゲームは1回に進む時間に上限があるので、1/30秒ずつ進める
      await pg.evaluate("async t=>{window.__T??=performance.now();while(window.__T<t){window.__T=Math.min(t,window.__T+33);await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));}}",n+t*1000);await pg.wait_for_timeout(200);await pg.screenshot(path='/tmp/_k.png');O.append(Image.open('/tmp/_k.png').convert('RGB').crop([a*2 for a in r]))
    w,h=O[0].size;c=4;S=Image.new('RGB',(w*c,h*((len(O)+c-1)//c)))
    for i,o in enumerate(O):S.paste(o,(i%c*w,i//c*h))
    S.save('/tmp/koma.png');await b.close()
asyncio.run(main())
