# 序章と第1章を組み立てる。chapters/base.html（brief12 から写した土台）→ src.html
# 直すときは chapters/c01/ を書きかえて、これをもう一度動かす。第2章からは src.html に足していく（ch01.py のあとに続けて動かす）
import re,os
H=os.path.dirname(os.path.abspath(__file__));C=os.path.join(H,'c01')
s=open(os.path.join(H,'base.html'),encoding='utf-8').read()
rd=lambda n:open(os.path.join(C,n),encoding='utf-8').read().rstrip('\n')
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]);s=s.replace(a,b)
def cut(a,b,new,inc=False):
    """a で始まる所から b の手前（inc なら b もふくむ）までを new にかえる"""
    global s
    assert s.count(a)>=1,a[:80];i=s.index(a);j=s.index(b,i+1)+(len(b) if inc else 0);s=s[:i]+new+s[j:]
rep("<title>ウィリアムとノルマン・コンクエスト</title>","<title>カール大帝の物語</title>")
# --- 地図：経度 -7〜24・緯度 39.5〜58
rep("const LON0=-2,LON1=45,LAT0=23,LAT1=53,MK=2,CF=.77,","const LON0=-7,LON1=24,LAT0=39.5,LAT1=58,MK=3.2,CF=.66,");rep("CLON=20,CLAT=40;","CLON=6,CLAT=48.5;")
s=re.sub(r"/\* ヴァン湖[^\n]*\n",'',s);s=re.sub(r"const LAKES=\[\[\[[^\n]*","const LAKES=[[[6.15,46.2],[6.25,46.32],[6.5,46.46],[6.85,46.42],[6.9,46.38],[6.6,46.36],[6.3,46.24]],ell(9.35,47.6,.3,.09),ell(17.7,46.85,.4,.1)];",s)
cut("/* 山なみ：","/* かわいた土地",rd('map.js')+"\n");s=re.sub(r"/\* かわいた土地[^\n]*\n",'',s);s=re.sub(r"function SUNA[^\n]*\n",'',s)
cut("const RV={","function tube(",rd('rv.js')+"\n")
s=re.sub(r"const SUC=new THREE\.Color\('#d9bf84'\);",'',s);s=re.sub(r"  if\(h>0&&h<\.7&&lat<38\.5\)[^\n]*\n",'',s)
s=re.sub(r"const TEX=\{[^}]*\}","const TEX={fr:overlayTex('fr'),aki:overlayTex('aki'),wake:overlayTex('wake')}",s);rep("map:TEX.byz","map:TEX.fr")
cut(" const CP=[28.98"," const L=(t,lon,lat",rd('mapr.js')+"\n");cut(" const labels=["," const clouds=",rd('maplab.js')+"\n");cut(" const PAN={"," let cur='base'",rd('mappan.js')+"\n")
rep("openV:'med'","openV:'eu'")
s=s.replace("Math.max(50,d*1.8)","Math.max(50,d*2.2)")
s=s.replace('V3(0,78,4)','V3(0,108,4)').replace('clouds.position.set(c[0],30,c[2]+6);clouds.scale.setScalar(1.8)','clouds.position.set(c[0],44,c[2]+6);clouds.scale.setScalar(2.3)')
# --- 旗：ka カール（赤に金の玉） cm カールマン（緑） pi ピピン（むらさき） hu フナルド（黄）。もようは想像
rep("/^(bo|ro|po|se)$/","/^(bo|ro|po|se|ka|cm|pi|hu)$/")
rep(" else p(w,h,k,w/2,y);"," else if(k==='ka'){p(w,h,'#a8301e',w/2,y);tail('#a8301e');for(const [a,b] of [[.1,.08],[.26,.08],[.18,0],[.1,-.08],[.26,-.08]])p(.05,.05,'#f0c84a',a,y+b,0,.013);}\n else if(k==='cm'){p(w,h,'#3f7a4a',w/2,y);tail('#3f7a4a');p(w,.05,'#e8dcb8',w/2,y+.06,0,.013);p(w,.05,'#e8dcb8',w/2,y-.06,0,.013);}\n else if(k==='pi'){p(w,h,'#6a3a6a',w/2,y);tail('#6a3a6a');p(.16,.16,'#f0c84a',w/2,y,0,.013);}\n else if(k==='hu'){p(w,h,'#d0a030',w/2,y);tail('#d0a030');p(.05,h,'#6a2a4a',.1,y,0,.013);p(.05,h,'#6a2a4a',.26,y,0,.013);}\n else p(w,h,k,w/2,y);")
rep(" else f(k,0,0,W,H);"," else if(k==='ka'){const B=o('#a8301e');x.fillStyle='#f0c84a';for(const [a,b] of [[.24,60],[.76,60],[.5,128],[.24,196],[.76,196]]){x.beginPath();x.arc(B*a,b,20,0,7);x.fill();}}\n else if(k==='cm'){const B=o('#3f7a4a');f('#e8dcb8',0,62,B,34);f('#e8dcb8',0,160,B,34);}\n else if(k==='pi'){const B=o('#6a3a6a');x.fillStyle='#f0c84a';x.beginPath();x.moveTo(B/2,48);x.lineTo(B/2+60,128);x.lineTo(B/2,208);x.lineTo(B/2-60,128);x.fill();}\n else if(k==='hu'){const B=o('#d0a030');f('#6a2a4a',B*.18,0,34,H);f('#6a2a4a',B*.62,0,34,H);}\n else f(k,0,0,W,H);")
# --- 8世紀の道具：大きな丸い盾（maru）。小物の盾も丸くする。遠くの軍勢 k=フランク m=カールマン a=アキテーヌ
rep(" else{q.add(mesh(kiteG(1.09)"," else if(k==='maru'){const a=mesh(cyl(.2,.2,.014,18),M('#6a4a30'),0,0,0);a.rotation.x=Math.PI/2;q.add(a);const b=mesh(cyl(.186,.19,.02,18),M(c),0,0,-.004);b.rotation.x=Math.PI/2;q.add(b);if(c2)for(let i=0;i<3;i++)bx(q,.02,.35,.006,c2,0,0,-.017,0,0,i*1.047);sp(q,.05,'#c0c6cc',0,0,-.018,1,1,.8);}\n else{q.add(mesh(kiteG(1.09)")
rep("shieldM(g,0,.36,0,0,'kite','#8a3a30','#d8c8a0','c',-.28);shieldM(g,.27,.34,.05,.35,'kite','#46658c','#d8c8a0','x',-.32);","shieldM(g,0,.3,0,0,'maru','#8a3a30','#d8c8a0',0,-.28);shieldM(g,.34,.28,.05,.35,'maru','#46658c','#d8c8a0',0,-.32);")
rep("const GUNC={","const GUNC={k:[['#8d949c','#8a5a48','#7f868e','#6a6a52'],['#a8352c','#5a6a86','#a08a4a','#7a5a48'],'#a8aeb4','round'],m:[['#8d949c','#5a7a58','#7f868e'],['#3f7a4a','#6a8a5a','#c8b880'],'#a8aeb4','round'],a:[['#b08a3a','#8a6a4a','#8a8478'],['#c89a2a','#6a2a4a','#8a7a5a'],'#8a6e50','round'],")
# 村の人の形（hito）に、ふちどり f・マント cp・足の巻き布 ge
rep("cy(g,.09,.122,.1,c,0,.235,0,0,0,0,8);bx(g,.16,.13,.12,c,0,.345,0);","cy(g,.09,.122,.1,c,0,.235,0,0,0,0,8);if(o.ge)for(const e of [-1,1])for(const y of [.06,.1,.14])bx(g,.059,.008,.065,'#7a5a3a',e*.043,y,0,.0,0,.2*e);if(o.f){cy(g,.119,.124,.022,o.f,0,.194,0,0,0,0,8);cy(g,.052,.06,.02,o.f,0,.415,0,0,0,0,8);}if(o.cp){bx(g,.2,.27,.02,o.cp,0,.29,.082,.12);bx(g,.19,.035,.11,o.cp,0,.404,.03);bx(g,.05,.2,.1,o.cp,-.098,.32,.03,0,0,-.12);sp(g,.018,'#e8c04a',.066,.4,-.056);}bx(g,.16,.13,.12,c,0,.345,0);")
# --- 人
ch=re.split(r'^(KN|NB|ON|HT)\n',rd('chars.txt'),flags=re.M);D=dict(zip(ch[1::2],ch[2::2]))
def ent(k,mark):
    global s
    t=D[k].strip('\n').rstrip(',');assert s.count(mark)==1,(s.count(mark),mark);s=s.replace(mark,",\n"+t+mark)
s=re.sub(r",\s*\n\};\nfor\(const k of \['nk'","\n};\nfor(const k of ['nk'",s)
ent('KN',"\n};\nfor(const k of ['nk'");ent('NB',"};\nconst ON={");ent('ON',"};\nconst HT_={");ent('HT',"};\nconst SP_={")
rep("gr:{c:'#26222a',hr:'#26222a'}}","gr:{c:'#26222a',hr:'#26222a'},pst:{c:'#f2ecdd',st:'#8a2a3a',hr:'#d8d2c6'}}")
rep("const AR={","const AR={ryk:{c:'#6a6240',h:'#4a4030',hl:'hood',hc:'#5a5236'},")
# --- 場面
s=re.sub(r"/\* タイトル：[^\n]*\n",'/* タイトル：丘をこえるカールの一行 */\n',s);cut("function scTitle(","\n/* ",rd('title.js'))
cut("const SCN={","/*SCN*/","const SCN={map:buildMap,hill:scTitle,osya:scOsya,yak:scYak,yuki:scYuki,pon:scPon,kyo:scKyo,oka:scOka,monc:scMonc,ang:scAng,mori:scMori,kawa:scKawa,fron:scFron};")
rep("function scVoid(){",rd('scenes.js')+"\nfunction scVoid(){")
# --- 立ち絵・記録・台本
cut("const POR={","const NAMES={",rd('por.js')+"\n");s=re.sub(r"const NAMES=\{[^\n]*",lambda m:rd('names.js'),s)
cut("const PEOPLE={","/* 関係図。",rd('people.js')+"\n");cut("const CHART=[","const EVENTS=[",rd('chart.js')+"\n")
i=s.index("const EVENTS=[");j=s.index("\n];",i)+3;s=s[:i]+rd('events.js')+s[j:]
rep("/*YOMI*/'"," 宮宰:きゅうさい 教皇:きょうこう 帝国:ていこく 民族:みんぞく 修道院:しゅうどういん 王子:おうじ 館:やかた 峠:とうげ 猟師:りょうし 寝室:しんしつ 大帝:たいてい 反乱:はんらん 丸太:まるた 大工:だいく 背たけ:せたけ 地元:じもと 寄進:きしん 戴冠式:たいかんしき 遠征:えんせい 会戦:かいせん 投げ槍:なげやり 会見:かいけん 祝福:しゅくふく 産地:さんち 伝記:でんき 年代記:ねんだいき 有力:ゆうりょく 短躯王:たんくおう 習わし:ならわし/*YOMI*/'")
cut("WORKS.totsugeki=","/*WORKS*/",'')
rep("/*STORY*/",rd('story.js'));rep("/*WORKS*/",rd('work.js'))
# 戦いの土台にのこっている予備・堀のしくみは brief12 の c01/yobi.js から
rep("/*BATTLE_CODE*/",rd('battle.js').split('const BATTLES={')[0]+rd('yobi.js')+"\n/*BATTLE_CODE*/")
cut("const CH=[","function goalCard(",rd('chap.js')+"\nconst BATTLES={"+rd('battle.js').split('const BATTLES={')[1]+"\n")
# --- 題と説明
s=re.sub(r'<meta name="claude:search"[^\n]*','<meta name="claude:search" content="フランク王国のカール大帝の物語をたどる、シミュレーションゲーム。中学1年生向けの学習ゲーム。">',s)
s=re.sub(r"   IDEA: ローポリ3D[^\n]*","   IDEA: ローポリ3Dのジオラマ。丸い盾のフランクの騎兵、板ぶきの王の館、カールの赤い旗",s);s=re.sub(r"   COLOUR and TYPE:[^\n]*","   COLOUR and TYPE: カールの赤と金、マントの青。Shippori Mincho B1（見出し・名札）+ Zen Maru Gothic（本文）",s)
s=re.sub(r'(white-space:nowrap">)ボエモン</h1>(<p class="ch"[^>]*>)[^<]*',r'\1カール</h1>\2ヨーロッパをまとめた王の物語',s)
s=re.sub(r'<p class="ss">試作版[^<]*</p>','<p class="ss">試作版　カール大帝（748年ごろ〜814年）の一生を、当時の年代記や伝記などをもとにえがく物語です</p>',s)
open(os.path.join(H,'..','src.html'),'w',encoding='utf-8').write(s);print(len(s))
