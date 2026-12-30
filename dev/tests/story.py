# 物語を通して遊ぶ：python3 story.py 章番号 [pre|post]   1画面ごとの写真 /tmp/st_章_番号.png と、文の一覧
#  作業は、まちがいを1つ選んでから正解を選び、ゲージは緑で押す。post は戦いに勝ったことにして、そのあとの物語を見る
import asyncio,sys
from playwright.async_api import async_playwright
CI=sys.argv[1];PH=sys.argv[2] if len(sys.argv)>2 else 'pre'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await b.new_page(viewport={'width':390,'height':760})
    pg.on('pageerror',lambda e:print('ERR',e,flush=True));pg.on('console',lambda m:print('LOG',m.text) if m.type=='error' and 'ERR_' not in m.text and '404' not in m.text else None)
    await pg.goto('http://localhost:8765/test.html?debug=1');await pg.wait_for_timeout(1500)
    await pg.evaluate("()=>localStorage.removeItem('karl_v1')");await pg.reload();await pg.wait_for_timeout(2500)
    await pg.click('#bB');await pg.wait_for_timeout(500)
    await pg.click(f"button[data-v={'b' if PH=='post' else 'c'}{CI}]");await pg.wait_for_timeout(3800)
    if PH=='post':
      await pg.evaluate("()=>document.querySelector('#dskip').click()");await pg.wait_for_timeout(500);await pg.evaluate("()=>document.querySelector('#dlg').click()");await pg.wait_for_timeout(300);await pg.evaluate("()=>document.querySelector('#dlg').click()");await pg.wait_for_timeout(800)
      await pg.click('#card button');await pg.wait_for_timeout(2500);await pg.evaluate("()=>{window.__win('ok')}");await pg.wait_for_timeout(5500);await pg.click('#rgo');await pg.wait_for_timeout(1500)
    n=0;K4=0;J=lambda s:pg.evaluate("(s)=>{const e=document.querySelector(s);e&&e.click()}",s)
    for i in range(90):
      if await pg.locator('#wk.on').count():
        print(i,'-- 作業',flush=True);await pg.wait_for_timeout(1500);tried=False
        for k in range(60):
          if not await pg.locator('#wk.on').count():break
          if CI=='14':
            if await pg.locator('#wk .ltr').count():
              K4+=1;v=[1,2,11,15][min(K4-1,3)];await pg.screenshot(path=f'/tmp/k14_{k:02d}.png');await pg.locator(f'#wk .ltr[data-v="{v}"]').click();await pg.wait_for_timeout(300);continue
            if await pg.locator('#wk .opt').count():
              o=await pg.evaluate("()=>[...document.querySelectorAll('#wk .opt')].map(e=>e.dataset.v)");await pg.screenshot(path=f'/tmp/k14_{k:02d}.png');sys.s14=getattr(sys,'s14',set());v=next(x for x in o if x+o[0] not in sys.s14);sys.s14.add(v+o[0]);await J(f'#wk .opt[data-v="{v}"]');await pg.wait_for_timeout(300);continue
          if CI=='13':
            if await pg.locator('#wk .wkgo[data-v=kime]').count():
              K4+=1;await pg.screenshot(path=f'/tmp/k13_{k:02d}.png');await J('#wk .wkgo[data-v='+('kime' if K4>=3 else 'hoka')+']');await pg.wait_for_timeout(400);continue
            N=await pg.locator('#wk .opt').count()
            if N: await pg.screenshot(path=f'/tmp/k13_{k:02d}.png');await pg.locator('#wk .opt').nth(K4%N if N==3 else 0).click();await pg.wait_for_timeout(400);continue
          if CI=='12' and await pg.locator('#wk .opt').count(): await pg.screenshot(path=f'/tmp/k12_{i if "i" in dir() else 0}.png');await pg.locator('#wk .opt').nth(1).click();await pg.wait_for_timeout(300);continue
          if CI=='11' and await pg.locator('#wk .opt').count():
            o=await pg.evaluate("()=>[...document.querySelectorAll('#wk .opt')].map(e=>e.dataset.v)");await pg.screenshot(path=f'/tmp/st_11_n{k:02d}.png');v=o[2] if o[0]=='naze' else (getattr(sys,'q11',None) or list('hhkckhhh')).__getitem__(0);
            if o[0]!='naze': sys.q11=(getattr(sys,'q11',None) or list('hhkckhhh'))[1:]
            await J(f"#wk .opt[data-v={v}]");await pg.wait_for_timeout(400);await pg.screenshot(path=f'/tmp/st_11_m{k:02d}.png');continue
          if CI=='10' and await pg.locator('#wk .opt').count():
            await pg.screenshot(path=f'/tmp/st_10_n{k:02d}.png');K4+=1;await J(f"#wk .opt[data-v={'to'[K4%2]}]");await pg.wait_for_timeout(600);continue
          if CI=='9' and await pg.locator('#wk .opt').count():
            o=await pg.evaluate("()=>[...document.querySelectorAll('#wk .opt')].map(e=>e.dataset.v)");sys.s9=getattr(sys,'s9',set());v=next((x for x in o if x not in sys.s9 and not x.startswith('ok')),None) if len(o[0])>1 else o[K4%3];K4+=1
            if v is None: v=next(x for x in o if x.startswith('ok'))
            sys.s9.add(v);await pg.screenshot(path=f'/tmp/st_9_n{k:02d}.png');await J(f'#wk .opt[data-v={v}]');await pg.wait_for_timeout(700);await pg.screenshot(path=f'/tmp/st_9_m{k:02d}.png');continue
          if CI=='8' and await pg.locator('#wk .opt').count():
            await pg.screenshot(path=f'/tmp/st_8_n{k:02d}.png');o=await pg.evaluate("()=>[...document.querySelectorAll('#wk button')].map(e=>e.dataset.v)");K4+=1;await J('#wk button[data-v=go]' if 'go' in o and K4>5 else f"#wk .opt[data-v={'wbokm'[(K4-1)%5]}]");await pg.wait_for_timeout(400);await pg.screenshot(path=f'/tmp/st_8_m{k:02d}.png');continue
          if CI=='7' and await pg.locator('#wk button[data-v=hint]').count():
            SEQ=getattr(sys,'sq',None) or ['hint','o','go','y','go','go','o','go','y','go','k','go','go','y','go'];sys.sq=SEQ
            while SEQ and SEQ[0]=='x':SEQ.pop(0)
            v=SEQ.pop(0) if SEQ else 'go';await pg.screenshot(path=f'/tmp/st_7_o{k:02d}.png');await J(f'#wk button[data-v={v}]');await pg.wait_for_timeout(1500 if v=='go' else 300);continue
          if CI=='6' and await pg.locator('#wk .opt').count() and not await pg.locator('#wk .opt[data-v=ok]').count():
            o=await pg.evaluate("()=>[...document.querySelectorAll('#wk .opt')].map(e=>e.dataset.v)");await pg.screenshot(path=f'/tmp/st_6_k{K4}.png');K4+=1
            if 'y1' in o: await J(f"#wk .opt[data-v=y{min(4,K4)}]");await pg.wait_for_timeout(1500)
            else:
              for v in 'bcde': await J(f"#wk .opt[data-v={v}]");await pg.wait_for_timeout(250)
              await pg.screenshot(path='/tmp/st_6_uta.png');await J('#wk .wkgo');await pg.wait_for_timeout(700)
            continue
          if await pg.locator('#wk .opt').count() and not await pg.locator('#wk .opt[data-v=ok]').count():
            # 第4章の包囲：1回目はわざと失敗し、そのあとは良い組み合わせ
            await pg.screenshot(path=f'/tmp/st_{CI}_k{K4}.png');bad=['seme','mura'];o=await pg.evaluate("()=>[...document.querySelectorAll('#wk .opt')].map(e=>e.dataset.v)")
            v=next(x for x in (bad if K4<2 else [])+['kai','tuna','koya','nig','kazoku','hatake'] if x in o);K4+=1;await J(f'#wk .opt[data-v={v}]');await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/st_{CI}_K{K4}_{v}.png');continue
          if await pg.locator('#wk .opt').count():
            if not tried:
              tried=True;await pg.screenshot(path=f'/tmp/st_{CI}_w{k}.png')
              for q in range(await pg.locator('#wk .opt:not([data-v=ok])').count()):
                await pg.locator('#wk .opt:not([data-v=ok])').nth(q).click();await pg.wait_for_timeout(1500);await pg.screenshot(path=f'/tmp/st_{CI}_wn{q}.png');await J('#wk .wkgo');await pg.wait_for_timeout(500)
            await J('#wk .opt[data-v=ok]');await pg.wait_for_timeout(1200);await pg.screenshot(path=f'/tmp/st_{CI}_wok.png');continue
          if await pg.locator('#wk .gauge').count() and not await pg.locator('#wk .wkgo[disabled]').count():
            await pg.screenshot(path=f'/tmp/st_{CI}_g{k}.png')
            await pg.evaluate("()=>new Promise(r=>{const f=()=>{const u=document.querySelector('#wk u');if(!u){r();return;}if(parseFloat(u.style.left)>84){document.querySelector('#wk .wkgo').click();r();}else setTimeout(f,4);};f();})")
            await pg.wait_for_timeout(350);await pg.screenshot(path=f'/tmp/st_{CI}_h{k}.png');continue
          if await pg.locator('#wk .wkgo:not([disabled])').count(): await pg.screenshot(path=f'/tmp/st_{CI}_e{i}_{k}.png');await J('#wk .wkgo');await pg.wait_for_timeout(900);continue
          await pg.wait_for_timeout(400)
        continue
      if await pg.locator('#card.on').count():
        print(i,'-- card',(await pg.inner_text('#card')).replace('\n',' | ')[:300]);await pg.screenshot(path=f'/tmp/st_{CI}_{PH}_card.png');break
      if await pg.locator('#battle.on').count():print(i,'-- battle');break
      if await pg.locator('#chap.on').count():print(i,'-- つぎの章');break
      await pg.wait_for_timeout(1700);await J('#dlg');await pg.wait_for_timeout(150)
      r=await pg.evaluate("()=>[document.querySelector('#dnm').hidden?'':document.querySelector('#dnm').textContent,document.querySelector('#dtx').textContent]")
      if await pg.locator('#wk.on').count():continue
      print(n,r[0],r[1][:36],flush=True);await pg.wait_for_timeout(500);await pg.screenshot(path=f'/tmp/st_{CI}_{PH}{n:02d}.png');n+=1
      await J('#dlg');await pg.wait_for_timeout(1500)
    await b.close()
asyncio.run(main())
