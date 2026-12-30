# 第14章を足す。ch01.py 〜 ch13.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c14/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);ht(HT);nb(NB);bef("};/*NAMES*/",","+NAMES)
rep("'oki12','ro13'],P=","'oki12','ro13','gak14','toke14','yo14','ko14'],P=")
rep("'sb11','oki12','ro13'])ori(","'sb11','oki12','ro13','gak14','toke14','ko14'])ori(")
rep("\n for(const n of ['haha','yome',","\n"+rd('yak14.js')+"\n for(const n of ['haha','yome',")
rep("const cams={ro13:[","const cams={gak14:[0,.95,-.8,.05,1.0,5.9],toke14:[0,.92,-.7,.05,1.0,5.6],yo14:[0,.88,-.6,.05,.95,5.4],ko14:[0,.88,-.6,.05,1.0,5.7],ro13:[")
# 第8章の川岸に、年をとったカール（810年）を足す
rep("const P=PH(g,['all','base','ato','rou']),k=KIT(g,P),q=P.all,G='#7c8064'","const P=PH(g,['all','base','ato','rou','toshi']),k=KIT(g,P),q=P.all,G='#7c8064'")
rep(" {put(P.rou,'kaf',-.74,.25,HL-.4,1.64);"," {put(P.toshi,'kao',-.72,.2,Math.PI-.2+Math.PI,1.64);put(P.toshi,'ein',.72,.3,HR+.4,1.24);k.p('toshi','fr1',1.6,-.8,HR+.5,1.42);k.p('toshi','fs1',-1.65,-1.2,.2,1.42);P.toshi.add(place(hata('ka'),1.5,0,-2.3,.1,2.0));}\n {put(P.rou,'kaf',-.74,.25,HL-.4,1.64);")
rep("ato:[0,1.0,-4.0,.0,1.0,8.4],rou:[","ato:[0,1.0,-4.0,.0,1.0,8.4],toshi:[0,1.1,-1.8,.05,1.08,6.5],rou:[")
# 第11章の修道院の庭に、だれもいない場面（811年）を足す
rep("const P=PH(g,['base']),q=P.base,k=KIT(g,P),G='#82985a';okaRow(q,6,-54,-44,-30,30,'#7e9468')","const P=PH(g,['all','base','nokori']),q=P.all,k=KIT(g,P),G='#82985a';okaRow(q,6,-54,-44,-30,30,'#7e9468')")
rep("put(q,'pim',-.35,.1,.5,1.48);{const s=suki();place(s,-.14,.1,.3,.3,1.08);s.rotation.x=-.15;q.add(s);}","put(P.base,'pim',-.35,.1,.5,1.48);{const s=suki();place(s,-.14,.1,.3,.3,1.08);s.rotation.x=-.15;P.base.add(s);const u=suki();place(u,-.3,.02,-.75,.35,1.08);u.rotation.x=.12;P.nokori.add(u);k.p('nokori','p2',1.0,-.2,HR+.8,1.42);}")
rep("cams:{base:[0,1.0,-1.2,.05,1.05,6.2]},on(){hikari(g,sun,'d',{i:.74});}","cams:{base:[0,1.0,-1.2,.05,1.05,6.2],nokori:[0,1.0,-1.2,.05,1.05,6.0]},on(v){const n=v==='nokori'?v:'base';for(const o in P)vis(P[o],o==='all'||o===n);hikari(g,sun,n==='base'?'d':'c',{i:n==='base'?.74:.6});}")
scene(rd('scenes.js'),"aaz:scAaz,kap:scKap")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：アーヘンの老皇帝（準備中）'}","つぎの章：アーヘンの老皇帝'},\n"+CH)
save();print(len(s))
