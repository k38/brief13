# 左上の地名 → 場所の地図（kao.py のあと、いちばん最後に動かす）。basyo.js＝地名と座標、basyo.html＝見た目。もとは brief12
import os
H=os.path.dirname(os.path.abspath(__file__));os.chdir(os.path.join(H,'..'))
exec(open('chapters/lib.py',encoding='utf-8').read())
R=lambda n:open('chapters/'+n,encoding='utf-8').read().rstrip('\n')
bef('<div id="rec" class="rec">',"<style>\n"+R('basyo.html').replace('\n<div id="pm"','\n</style>\n<div id="pm"')+"\n")
bef("const dlg=$('#dlg');let tl=null;",R('basyo.js')+"\n")
rep("$('#dtag').hidden=false;}","$('#dtag').hidden=false;PLN=placeOf(l.tag[1],l.bg||lastBgOf(tl));$('#dtag').classList.toggle('tp',!!PLN);}")
aft(" if(e.target.id==='drec'){openRec();return;}\n"," if(PLN&&e.target.closest('#dtag')){openPlace($('#dtag b').textContent,PLN);return;}\n")
aft("$('#rx').onclick=()=>$('#rec').classList.remove('on');","\n$('#pmg').onclick=()=>setMapK('g');$('#pma').onclick=()=>setMapK('a');$('#pmx').onclick=()=>$('#pm').classList.remove('on');$('#pmz').onclick=()=>{pmW=!pmW;drawPlace();};$('#pm').onclick=e=>{if(e.target.id==='pm')$('#pm').classList.remove('on');};\n$('.top .era').classList.add('tp');$('.top .era').onclick=()=>{const r=placeOfBattle();if(r)openPlace(...r);};")
save();print(len(s))
