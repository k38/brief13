# 第10章を足す。ch01.py 〜 ch09.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c10/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);on(ON);bef("};/*NAMES*/",","+NAMES)
rep("'fas','alk8','wid'],P=","'fas','alk8','wid','sai'],P=")
rep("\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid'])ori(","\n"+rd('yak10.js')+"\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid','sai'])ori(")
rep("const cams={wid:[","const cams={sai:[0,1.0,-.9,.05,1.05,5.9],wid:[")
scene(rd('scenes.js'),"lec:scLec,reg:scReg,enn:scEnn,kum:scKum,raa:scRaa")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE)
rep("つぎの章：ドナウ川（準備中）'}","つぎの章：ドナウ川'},\n"+CH)
# 戦い：船の上（fune）には、敵は乗らない
rep("const tcost=(u,x,y)=>{const t=MAP[y][x];","const tcost=(u,x,y)=>{const t=MAP[y][x];if(t==='g'&&BD&&BD.fune&&u.side==='e')return 99;")
save();print(len(s))
