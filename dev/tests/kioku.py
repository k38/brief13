"""記録とメモリ：全部の出来事を出して、記録を開いた時に組み立てた場面の数と、写真がファイルから出ているかを見る。python3 tests/kioku.py（直下の index の代わりに test.html を ../ に見立てて開く）"""
import asyncio,re,os
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    for file in (True,False):
      pg=await b.new_page(viewport={'width':375,'height':595});pg.on('pageerror',lambda e:print('ERR',e))
      if file:
        async def k(r): 
          f='../kiroku/'+r.request.url.split('/')[-1]
          await (r.fulfill(path=f) if os.path.exists(f) else r.abort())
        await pg.route('**/kiroku/*.jpg',k)
      s=open('src.html').read();bt=re.findall(r"^ (\w+):\{id:'\w+',pside",s,re.M)
      await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3000)
      n=len(re.findall(r"short:'",s))
      await pg.evaluate("([bt,n])=>{const S={clear:{},best:{},seen:{ev:{},pp:{},intro:1}};bt.forEach(k=>S.clear[k]=true);for(let i=0;i<n;i++)S.seen['story'+i]=1;__imgs;localStorage.setItem('karl_v1',JSON.stringify(S));}",[bt,n])
      await pg.reload();await pg.wait_for_timeout(3000);await pg.click('#bR');await pg.click('[data-t=ev]')
      for i in range(12):
        await pg.evaluate("i=>{const b=document.querySelector('#rbody');b.scrollTop=b.scrollHeight*i/11;}",i);await pg.wait_for_timeout(1500 if not file else 400)
      print('ファイルあり' if file else 'ファイルなし',await pg.evaluate("()=>{const L=[...document.querySelectorAll('#rbody img')];return {出来事:L.length,写真OK:L.filter(i=>i.complete&&i.naturalWidth).length,場面:__scn().length,名前:__scn()}}"))
      await pg.screenshot(path='/tmp/kioku.png');await pg.click('.evr >> nth=5');await pg.wait_for_timeout(700);await pg.screenshot(path='/tmp/kioku2.png');await pg.close()
    await b.close()
asyncio.run(main())
