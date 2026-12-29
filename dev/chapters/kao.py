# 顔の描き分け（いちばん最後に動かす）。kaolib.js＝部品、kaodata.js＝ひとりずつの顔
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
R=lambda n:open('chapters/'+n,encoding='utf-8').read().rstrip('\n')
bef("const NAMES={karl:",R('kaolib.js')+"\n"+R('kaodata.js')+"\n")
save();print(len(s))
