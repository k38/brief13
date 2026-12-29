# 第11章を足す。ch01.py 〜 ch10.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c11/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);ht(HT);bef("};/*NAMES*/",","+NAMES)
rep("wilp:{c:'#e4dcc6'",SP+",wilp:{c:'#e4dcc6'")
rep("'alk8','wid','sai'],P=","'alk8','wid','sai','ut11','yo11','sb11'],P=")
rep("\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid','sai'])ori(","\n"+rd('yak11.js')+"\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas','wid','sai','ut11','sb11'])ori(")
rep("const cams={sai:[","const cams={ut11:[0,.88,-.6,.05,1.0,5.8],yo11:[0,.88,-.6,.05,1.0,5.6],sb11:[0,.88,-.6,.05,1.0,5.8],sai:[")
scene(rd('scenes.js'),"kok:scKok,pru:scPru,unk:scUnk")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'))
rep("つぎの章：長男と運河（準備中）'}","つぎの章：長男と運河'},\n"+CH)
# 教会の中：夜（o.yoru）の時は、窓を暗くして、外からの光のすじを出さない
rep("mado(G,0,0,0,.34,1.15,'#e8e4c8',{t:'#b0a388'})","mado(G,0,0,0,.34,1.15,o.yoru?'#1e2a4a':'#e8e4c8',{t:'#b0a388'})")
rep("mado(q,s*2.5,2.9,-5.22,.42,1.1,'#e4e4d0',{t:'#b0a388'});hisasi(q,-2.5,2.9,-5,2.1,4.8,.62,{a:.36,c:'#f8ecc8'});hisasi(q,2.5,2.9,-5,-1.5,3.4,.62,{a:.22,c:'#f8ecc8'});if(!kin)hisasi(","mado(q,s*2.5,2.9,-5.22,.42,1.1,o.yoru?'#1e2a4a':'#e4e4d0',{t:'#b0a388'});if(!o.yoru){hisasi(q,-2.5,2.9,-5,2.1,4.8,.62,{a:.36,c:'#f8ecc8'});hisasi(q,2.5,2.9,-5,-1.5,3.4,.62,{a:.22,c:'#f8ecc8'});}if(!kin&&!o.yoru)hisasi(")
save();print(len(s))
