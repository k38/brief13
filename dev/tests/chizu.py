"""左上の地名 → 地図の画面を撮る。python3 tests/chizu.py 場面:変化/地名 …  （/tmp/pm_N.png。最後に w をつけると「ひろく見る」）。--all は、全部の地名を順に開いてエラーと名前のはみ出しを調べる"""
import asyncio,sys,os,re
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':375,'height':595},device_scale_factor=2);pg.on('pageerror',lambda e:print('ERR',e))
    h=open('test.html').read().replace('window.__show=show;','window.__show=show;window.__pl={openPlace,placeOf,PL,CH,BATTLES};',1)
    async def ok(r): await r.fulfill(body=h,content_type='text/html; charset=utf-8')
    await pg.route('**/test.html',ok);await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3500)
    await pg.evaluate("()=>document.querySelector('#title').classList.remove('on')")
    if '--all' in sys.argv:
      s=open('src.html').read();L=[]
      for m in re.finditer(r"bg:'([^']+)'[^{}]*?tag:\['([^']*)','([^']*)'\]",s):
        k=m[1]+'/'+m[3]
        if not m[1].startswith('map') and k not in L:L.append(k)
    else:L=[a for a in sys.argv[1:]]
    for i,a in enumerate(L):
      w=a.endswith('/w');a=a[:-2] if w else a;bg,n=a.split('/')
      r=await pg.evaluate("""([bg,n,w])=>{const p=__pl.placeOf(n,bg);if(!p)return 'ない';__pl.openPlace(n,p);if(w)document.querySelector('#pmz').click();const B=document.querySelector('.pmb').getBoundingClientRect(),v=document.querySelector('#pmv').getBoundingClientRect(),o=[...document.querySelectorAll('#pmv span')].map(e=>[e.textContent,e.getBoundingClientRect()]).filter(([t,q])=>q.left<v.left-1||q.right>v.right+1||q.top<v.top-1||q.bottom>v.bottom+1).map(x=>x[0]);return {o,me:!!document.querySelector('#pmv .me,#pmv .ar'),pin:(document.querySelector('#pmv a.pin')||{}).href,hi:B.top<0||B.bottom>innerHeight}}""",[bg,n,w])
      if '--all' in sys.argv:
        if r=='ない' or r['o'] or not r['me'] or not r['pin'] or r['hi']:print(a,r)
      else:
        await pg.wait_for_timeout(300);await pg.screenshot(path=f'/tmp/pm_{i}.png');print(a,r)
    print('数',len(L));await b.close()
asyncio.run(main())
