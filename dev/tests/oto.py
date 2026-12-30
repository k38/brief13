"""別のアプリ（地図など）からもどった時に、曲が鳴り直すか。python3 tests/oto.py
   iPhone のふりをして、出口（AudioContext）を「止まったまま、resume でも直らない」形にこわし、もどったあとの最初のタップで直るかを見る。実機の代わりにはならない"""
import asyncio
from playwright.async_api import async_playwright
UA='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
ST="()=>{const t=BGM.live&&BGM.tr[BGM.live];return {live:BGM.live,on:BGM.on,stale:BGM.stale,ctx:BGM.ctx&&BGM.ctx.state,paused:t&&t.a.paused,at:t&&+t.a.currentTime.toFixed(1),vol:t&&t.g&&+t.g.gain.value.toFixed(2),src:t&&t.a.src.split('/').pop().slice(0,20)}}"
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    bad=0
    for how in ('画面','♪'):
      c=await b.new_context(viewport={'width':375,'height':595},user_agent=UA,has_touch=True);pg=await c.new_page();pg.on('pageerror',lambda e:print('ERR',e))
      h=open('test.html').read().replace('window.__show=show;','window.__show=show;window.BGM=BGM;window.bgmSetT=bgmSet;',1)
      async def ok(r): await r.fulfill(body=h,content_type='text/html; charset=utf-8')
      await pg.route('**/test.html',ok)
      # 曲のファイルを、長い無音の音に差しかえる（この機械のブラウザは mp3 を鳴らせないことがある）
      import struct;n=8000*60;wav=b'RIFF'+struct.pack('<I',36+n)+b'WAVEfmt '+struct.pack('<IHHIIHH',16,1,1,8000,8000,1,8)+b'data'+struct.pack('<I',n)+b'\x80'*n
      async def mu(r):
        g=r.request.headers.get('range')
        if not g: await r.fulfill(body=wav,content_type='audio/wav',headers={'Accept-Ranges':'bytes'});return
        x,y=g.split('=')[1].split('-');x=int(x);y=int(y) if y else len(wav)-1
        await r.fulfill(status=206,body=wav[x:y+1],headers={'Content-Type':'audio/wav','Accept-Ranges':'bytes','Content-Range':f'bytes {x}-{y}/{len(wav)}'})
      await pg.route('**/bgm/*.mp3',mu)
      await pg.goto('http://localhost:8765/test.html');await pg.wait_for_timeout(3000)
      await pg.tap('#title h1') if await pg.locator('#title h1').count() else await pg.touchscreen.tap(180,120)
      await pg.wait_for_timeout(500);await pg.evaluate("()=>{if(!BGM.want){BGM.want='story';}document.querySelector('#title').classList.remove('on');window.__show('kap','siz')}")
      await pg.touchscreen.tap(180,300);await pg.wait_for_timeout(4000);a=await pg.evaluate(ST);print(how,'前',a)
      # 出口をこわして、別のアプリへ → もどる
      await pg.evaluate("()=>{const c=BGM.ctx;c.suspend();c.resume=()=>new Promise(()=>{});Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}")
      await pg.wait_for_timeout(800);await pg.evaluate("()=>{Object.defineProperty(document,'hidden',{get:()=>false,configurable:true});document.dispatchEvent(new Event('visibilitychange'))}")
      await pg.wait_for_timeout(1500);print(how,'もどった',await pg.evaluate(ST))
      if how=='♪':
        await pg.evaluate("()=>{document.querySelector('#battle').classList.add('on');}");s=pg.locator('.snd:visible').first;await s.tap()
      else: await pg.touchscreen.tap(180,300)
      await pg.wait_for_timeout(3500);z=await pg.evaluate(ST);print(how,'タップ後',z)
      if not(z['live']==a['live'] and z['ctx']=='running' and z['paused'] is False and z['on'] and z['vol']>.3 and z['at']>=a['at']-.5 and not z['stale']):bad+=1
      # そのあと：♪で切る → つける → 戦いの曲へ
      await pg.evaluate("()=>document.querySelector('#battle').classList.add('on')");await pg.wait_for_timeout(1000);q=pg.locator('.snd:visible').first
      await q.tap();await pg.wait_for_timeout(1800);y=await pg.evaluate("()=>[BGM.on,BGM.live]");await q.tap();await pg.wait_for_timeout(1800);y2=await pg.evaluate(ST)
      await pg.evaluate("()=>bgmSetT('battle')");await pg.wait_for_timeout(2500);y3=await pg.evaluate(ST);print(how,'切る',y,'つける',y2['live'],y2['vol'],'戦い',y3)
      if y!=[False,None] or y2['paused'] or y3['live']!='battle' or y3['paused'] or y3['vol']<.3 or y3['src']!='shield.mp3':bad+=1
      await c.close()
    print('NG' if bad else 'OK');await b.close()
asyncio.run(main())
