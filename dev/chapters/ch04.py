# 第4章を足す（戦いのない章。作業4つ）。ch01.py 〜 ch03.py のあとに動かす
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c04/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);on(ON);ht(HT);por(POR,NAMES)
scene(rd('scenes.js'),"jin:scJin,vero:scVero,romo:scRomo,petro:scPetro,aku:scAku")
# 場面のデシデリウス（よろいなし）
nb(" desi:{c:'#3a6a5a',f:'#f0c84a',hr:'#4a3a2a',hat:'cor',hs:'bob',be:2,sk:'#dcaa80'}".strip())
# 地図の色分け hut：フランクとランゴバルドが、ひとりの王の国に
rep("if(kind==='ita'){","if(kind==='hut'){poly(POLY.fr,RD);poly(POLY.ak,RD);poly(POLY.la,'rgba(232,120,60,.5)');poly(POLY.pa,YE);poly(POLY.sx,'rgba(70,120,220,.5)');}if(kind==='ita'){")
rep("ita:overlayTex('ita')}","ita:overlayTex('ita'),hut:overlayTex('hut')}")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：かこまれたパヴィア（準備中）'}","つぎの章：かこまれたパヴィア'},\n"+CH)
save();print(len(s))
