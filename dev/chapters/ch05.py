# 第5章を足す。ch01.py 〜 ch04.py のあとに動かす
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c05/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);kn(KN);nb(NB);ht(HT);por(POR,NAMES)
rep("wilp:{c:'#e4dcc6'",SP+",wilp:{c:'#e4dcc6'")
scene(rd('scenes.js'),"fri:scFri,wes:scWes,lid:scLid,pad:scPad,kita:scKita")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'));battle(rd('battle.js'),BATTLE,LOSE)
rep("つぎの章：ヴェーザー川（準備中）'}","つぎの章：ヴェーザー川'},\n"+CH)
# 戦い：マスの守りを戦いごとに変える（td）
rep("TER[k].e=(def.te&&k in def.te)?def.te[k]:TERE[k];}","TER[k].e=(def.te&&k in def.te)?def.te[k]:TERE[k];TER[k].d=(def.td&&k in def.td)?def.td[k]:TERD[k];}")
rep("const TERE={};for(const k in TER)TERE[k]=TER[k].e;","const TERE={},TERD={};for(const k in TER){TERE[k]=TER[k].e;TERD[k]=TER[k].d;}")
save();print(len(s))
