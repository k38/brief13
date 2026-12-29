# 第2章を足す。python3 chapters/ch01.py のあとに動かす（src.html に足す。ch01.py からやり直せば、何回でも作り直せる）
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c02/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);on(ON);ht(HT);por(POR,NAMES)
rep("pst:{c:'#f2ecdd',st:'#8a2a3a',hr:'#d8d2c6'}}","pst:{c:'#f2ecdd',st:'#8a2a3a',hr:'#d8d2c6'},"+SP+"}")
# 女の人の立ち絵：o.f 肌 o.b まゆ o.k 口 o.mu まゆの形
bef("const POR={","const onnaP=(c,f,hr,zu,e,o)=>svgP(`<path d=\"M32 150 C26 86 36 32 70 28 C104 32 114 86 108 150Z\" fill=\"${zu}\"/>`+kao(o.f,22,30)+humei(c,f)+`<path d=\"M46 62 C46 42 58 36 70 36 C82 36 94 42 94 62 C86 50 54 50 46 62Z\" fill=\"${hr}\"/><path d=\"M40 60 C44 36 58 30 70 30 C82 30 96 36 100 60 C94 44 82 38 70 38 C58 38 46 44 40 60Z\" fill=\"${zu}\"/>`+mayu(o.mu,2.5,o.b)+me2(e,76,1.12)+hana(79)+kuti(o.k));\n")
# 遠くの軍勢 x=ザクセン
rep("const GUNC={","const GUNC={x:[['#8a8468','#6a7a80','#7a6a4a'],['#4a6a7a','#c8bc98','#5a6a3a'],'#a88850','round'],")
# 館の中（scYak）に、第2章の4つの場面を足す
rep("KS=['pip','ko','sira','shi','lup'],P=","KS=['pip','ko','sira','shi','lup','haha','yome','oi','hil'],P=")
rep(" glowL(g,-.2,2.6,2.4,.6,7,'#ffd8a8');\n const cams={base:[0,.95,-.6,-.3,.95,5.8],",rd('yak2.js')+"\n for(const n of ['haha','yome','oi','hil'])ori(P[n],'#7a2822','#d8b45c','#2a4a86');\n glowL(g,-.2,2.6,2.4,.6,7,'#ffd8a8');\n const cams={haha:[0,.9,-.6,-.1,.9,5.7],yome:[0,.9,-.6,.1,.95,5.8],oi:[0,.9,-.6,.2,.85,5.7],hil:[0,.95,-.7,.0,1.0,5.8],base:[0,.95,-.6,-.3,.95,5.8],")
scene(rd('scenes.js'),"tabi:scTabi,cor:scCor,worm:scWorm,erz:scErz,hasira:scHasi,vez:scVez")
# 地図の色分け zen：ひとつになったフランク王国（赤）・ランゴバルド（緑）・ザクセン（青）
rep(" ak:[[-1.4,47.2]"," sx:[[6.9,52.1],[7.0,53.3],[8.4,53.8],[9.2,54.3],[10.9,54.0],[11.3,53.0],[11.7,52.0],[11.0,51.5],[9.6,51.45],[8.3,51.35]],\n ak:[[-1.4,47.2]")
rep("if(kind==='aki')poly(POLY.ga,PU);","if(kind==='zen'){poly(POLY.fr,RD);poly(POLY.ak,RD);poly(POLY.la,GR);poly(POLY.sx,'rgba(70,120,220,.5)');}if(kind==='aki')poly(POLY.ga,PU);")
rep("wake:overlayTex('wake')}","wake:overlayTex('wake'),zen:overlayTex('zen')}")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE)
rep("つぎの章：聖なる柱（準備中）'}","つぎの章：聖なる柱'},\n"+CH)
# 戦い：マスの高さを戦いごとに変える（te）、部隊が退いた時の合図（onRout）、さくを切れる部隊（umeW）
rep("for(const k in TERN)TER[k].n=TERN[k];if(def.tn)","for(const k in TERN){TER[k].n=TERN[k];TER[k].e=(def.te&&k in def.te)?def.te[k]:TERE[k];}if(def.tn)")
rep("for(const k in TER)TERN[k]=TER[k].n;","for(const k in TER)TERN[k]=TER[k].n;const TERE={};for(const k in TER)TERE[k]=TER[k].e;")
rep("async function rout(u){\n u.gone=true;","async function rout(u){\n u.gone=true;if(BD&&BD.onRout)BD.onRout(u);")
rep("if(!BD||!BD.ume||u.kind==='tower')","if(!BD||!BD.ume||u.kind==='tower'||(BD.umeW&&!BD.umeW(u)))")
save();print(len(s))
