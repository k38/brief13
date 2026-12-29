# 第12章を足す。ch01.py 〜 ch11.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c12/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);on(ON);bef("};/*NAMES*/",","+NAMES)
rep("'sai','ut11','yo11','sb11'],P=","'sai','ut11','yo11','sb11','oki12'],P=")
rep("\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid','sai','ut11','sb11'])ori(","\n"+rd('yak12.js')+"\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid','sai','ut11','sb11','oki12'])ori(")
rep("const cams={ut11:[","const cams={oki12:[0,.88,-.6,.05,1.0,5.8],ut11:[")
# 第8章の墓の教会に、ファストラーダの墓（794年）を足す
rep("P=PH(g,['all','hil','haha']),q=P.all,k=KIT(g,P);kyokaiRo(q,'hak',{});","P=PH(g,['all','hil','haha','fst']),q=P.all,k=KIT(g,P);kyokaiRo(q,'hak',{});{const b=P.fst;put(b,'kaf',-.55,.35,-.2,1.64);k.p('fst','kj4',.6,.3,.25,1.5);k.p('fst','p2',1.55,-1.0,HR+.4,1.42);const s=new THREE.Group();cy(s,.018,.018,.62,'#d8dee4',0,0,0,0,0,0,8);cy(s,.07,.07,.03,'#c8d0d8',0,-.16,0,0,0,0,12);sp(s,1,'#e8ecf0',0,.04,0,.05,.14,.05);place(s,0,1.02,-.85,0,1);s.rotation.z=.5;b.add(s);}")
rep("haha:[0,.95,-.9,-.05,1.1,5.9]};","haha:[0,.95,-.9,-.05,1.1,5.9],fst:[0,.95,-.9,.05,1.1,5.7]};")
rep("const n=v==='haha'?v:'hil';for(const o in P)vis(P[o],o==='all'||o===n);okunai(g,sun,'yo',{h:.32});","const n=cams[v]?v:'hil';for(const o in P)vis(P[o],o==='all'||o===n);okunai(g,sun,'yo',{h:.32});")
scene(rd('scenes.js'),"lun:scLun,tur:scTur,aac:scAac,had:scHad")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE)
rep("つぎの章：北の海へ（準備中）'}","つぎの章：北の海へ'},\n"+CH)
save();print(len(s))
