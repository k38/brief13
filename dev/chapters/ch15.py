# 終章を足す。ch01.py 〜 ch14.py のあとに動かす。顔は kaodata.js にある
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
C='chapters/c15/';rd=lambda n:open(C+n,encoding='utf-8').read().rstrip('\n')
exec(rd('data.py'))
people(PEOPLE);chart(CHART);events(EVENTS);yomi(YOMI);ht(HT);bef("};/*NAMES*/",","+NAMES)
rep("'yo14','ko14'],P=","'yo14','ko14','kak15','pog15'],P=")
rep("\n for(const n of ['haha','yome',","\n"+rd('yak15.js')+"\n for(const n of ['haha','yome',")
rep("const cams={gak14:[","const cams={kak15:[0,.92,-.7,.05,1.0,5.5],pog15:[0,.95,-.8,.05,1.05,5.8],gak14:[")
# 第14章の教会に、オットー（936年）を足す
rep("P=PH(g,['all','siz','kan','hito']),k=KIT(g,P);hakuti","P=PH(g,['all','siz','kan','hito','oto']),k=KIT(g,P);hakuti")
rep(" const cams={siz:["," {const b=P.oto;b.add(baked('isu15',()=>{const f=new THREE.Group();for(let i=0;i<3;i++)bx(f,1.5-i*.24,.13,1.2-i*.24,['#c8bca4','#d4c8b0','#dcd0ba'][i],.1,.065+i*.13,-1.15);bx(f,.62,.36,.5,'#e4dcc8',.1,.57,-1.2);bx(f,.66,.8,.07,'#ece4d2',.1,.95,-1.46);for(const s of [-1,1])bx(f,.06,.3,.46,'#ece4d2',.1+s*.32,.88,-1.2);return f;}));put(b,'oto',.62,.3,HR+.45,1.56);k.p('oto','bi',-.75,.1,HL-.45,1.46);k.p('oto','wilp',-1.35,-.9,HL-.5,1.46);k.p('oto','sxc',1.45,-.7,HR+.5,1.48);k.p('oto','hes',1.8,-1.6,HR+.5,1.48);}\n const cams={oto:[0,1.35,-1.8,.05,1.3,6.5],siz:[")
# 三つに分かれた国の色分け
rep("if(kind==='wake'){","if(kind==='san'){poly([[-1.6,48.7],[.2,49.9],[1.6,51.0],[3.2,51.4],[4.2,50.2],[4.9,49.0],[4.9,47.0],[4.5,45.4],[4.3,43.5],[3.0,42.6],[.4,42.9],[-1.6,43.4],[-1.2,45.6],[-1.6,47.2]],GR);poly([[3.4,51.5],[4.6,52.9],[6.4,53.3],[6.7,51.8],[7.4,50.4],[7.8,49.0],[7.7,47.6],[9.4,46.7],[12.6,46.6],[13.4,45.8],[12.4,45.0],[13.6,43.4],[12.6,42.0],[10.6,42.8],[9.4,44.2],[7.4,43.7],[4.6,43.4],[4.8,45.4],[5.2,47.0],[5.2,49.0],[4.5,50.3]],YE);poly([[6.7,53.3],[8.6,54.0],[10.8,54.0],[11.6,52.6],[12.4,50.8],[13.6,49.2],[15.6,48.2],[15.4,46.8],[13.0,46.8],[9.6,47.0],[8.0,47.8],[8.1,49.1],[7.7,50.6],[7.0,51.9]],'rgba(70,120,220,.5)');}if(kind==='wake'){")
rep("hut:overlayTex('hut')} ;","hut:overlayTex('hut'),san:overlayTex('san')} ;")
scene(rd('scenes.js'),"fyu:scFyu,sto:scSto")
mapv(MAPR,LAB,CAM,'',TEXV)
story(rd('story.js'))
rep("さいごの章：のこったもの（準備中）'}","さいごの章：のこったもの'},\n"+CH)
save();print(len(s))
