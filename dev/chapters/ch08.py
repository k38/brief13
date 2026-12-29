# 第8章を足す。ch01.py 〜 ch07.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c08/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);ht(HT);on(ON);bef("};/*NAMES*/",","+NAMES)
rep("'lui','rusu'],P=","'lui','rusu','shi8','yoru8','fas','alk8'],P=")
rep("\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu'])ori(","\n"+rd('yak8.js')+"\n for(const n of ['haha','yome','oi','hil','tio','kin','lui','rusu','shi8','yoru8','fas'])ori(")
rep("const cams={rusu:[","const cams={shi8:[0,.88,-.6,.1,.98,5.8],yoru8:[0,.88,-.6,-.1,.98,5.6],fas:[0,.88,-.6,.05,.98,5.8],alk8:[0,.88,-.7,.05,1.05,5.5],rusu:[")
scene(rd('scenes.js'),"lip:scLip,ver:scVer,hak:scHak,haz:scHaz")
mapv(MAPR,LAB,CAM)
story(rd('story.js'));works(rd('work.js'));battle(rd('battle.js'),BATTLE,LOSE)
rep("つぎの章：ヴェルデン（準備中）'}","つぎの章：ヴェルデン'},\n"+CH)
# 戦い：はさみうち（hasa）。敵をはさんで向かいあう2マスに味方がいると強くなる。敵も同じ
rep("function calc0(a,d,t,ap=a,dp=d){if(a.noatk)return 0;","const HASM=(a,d,ap=a,dp=d)=>!!(BD&&BD.hasa&&md(ap,dp)===1&&U.some(o=>o!==a&&!o.gone&&o.side===a.side&&!hidE(o)&&o.x===2*dp.x-ap.x&&o.y===2*dp.y-ap.y));\nfunction calc0(a,d,t,ap=a,dp=d){if(a.noatk)return 0;")
rep("const bd=(a.amb?3:0)+","const bd=(a.amb?3:0)+(HASM(a,d,ap,dp)?BD.hasa:0)+")
rep("else{if(CHG(a))l.push(","else{if(HASM(a,d))l.push('はさみうち 攻+'+BD.hasa);if(CHG(a))l.push(")
save();print(len(s))
