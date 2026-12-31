/* ---------- 第1章 ドルドーニュ川の手前：林の待ちぶせを、猟師の目で見つけながら進む ---------- */
const MAPDO=['RRrrrRRR','PPPPPPPP','FPPHHPPF','FFPPPPFF','PPPPPPPP','PFPPPPFP','FFPPPPFF','PPPPPPFP','PPPPPPPP','PPPPPPPP'];
let HUNF=null;
function mkUnitsDO(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,name,sk,col,x,y,o={})=>R(Object.assign({id,name,sk,cav:1,col,x,y,mhp:26,atk:8,def:4,mov:5},o));
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:3,y:9,mhp:32,atk:9,def:5,mov:5}),K('be','ベルンハルト','berk','chest',5,9,{big:1,mhp:28,def:5}),
  K('k1','フランクの騎兵','fr1','bay',2,9),K('k2','フランクの騎兵','fr3','grey',6,9),R({id:'s1',name:'槍の歩兵',sk:'fs1',x:3,y:8,mhp:26,atk:7,def:6,mov:4}),R({id:'s2',name:'槍の歩兵',sk:'fs2',x:5,y:8,mhp:26,atk:7,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:2,y:8,mhp:20,atk:6,def:4,mov:4,pila:5,sling:true}),
  R({id:'ry',name:'猟師の老人',sk:'ryk',scout:1,x:4,y:8,mhp:18,atk:5,def:4,mov:5,pila:4,sling:true}),
  E({id:'l1',name:'待ちぶせの兵',sk:'aq2',lurk:1,x:1,y:6,mhp:16,atk:7,def:3,mov:4}),E({id:'l2',name:'待ちぶせの兵',sk:'aq2',lurk:1,x:6,y:6,mhp:16,atk:7,def:3,mov:4}),E({id:'l3',name:'待ちぶせの兵',sk:'aq1',lurk:1,x:1,y:3,mhp:16,atk:7,def:3,mov:4}),E({id:'l4',name:'待ちぶせの兵',sk:'aq1',lurk:1,x:6,y:3,mhp:16,atk:7,def:3,mov:4}),
  E({id:'v1',name:'投げ槍の騎兵',sk:'vas',cav:1,col:'dun',x:2,y:3,mhp:15,atk:6,def:3,mov:5,mode:'kite'}),E({id:'v2',name:'投げ槍の騎兵',sk:'vas',cav:1,col:'bay',x:5,y:3,mhp:15,atk:6,def:3,mov:5,mode:'kite'}),
  E({id:'e1',name:'アキテーヌの兵',sk:'aq3',x:2,y:1,mhp:20,atk:7,def:4,mov:3,mode:'hold'}),E({id:'e2',name:'アキテーヌの兵',sk:'aq3',x:5,y:1,mhp:20,atk:7,def:4,mov:3,mode:'hold'}),E({id:'e3',name:'アキテーヌの兵',sk:'aq1',x:3,y:1,mhp:18,atk:7,def:4,mov:3,mode:'hold'}),
  E({id:'to',name:'しんがりの隊長',sk:'taik',cav:1,big:1,deco:1,ld:1,ridge:1,ban:'hu',col:'black',x:3,y:2,mhp:28,atk:8,def:5,mov:4,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
async function turnDO(){
 const t=F.turn;S.busy=true;
 if(t===3){const u=U.find(u=>u.id==='to'&&!u.gone);if(u)await talk(T1A);}
 if(t===5){if(HUNF){tween(9,k=>{HUNF.position.x=-1.5+k*.9;HUNF.position.z=-H/2-1.0-k*3.2;});}await wait(500);await talk(T1B);for(const u of U.filter(u=>u.side==='e'&&!u.gone&&(u.mode==='hold'||u.mode==='kite'))){u.mode='atk';pop(u,'進め！','r');}for(const u of U)if(hidE(u)){u.seen=true;paint(u);pop(u,'林から出てきた！','r');}}
 if(t===7){const u=U.find(u=>u.id==='to'&&!u.gone);if(u){await talk(T1C);u.mode='atk';u.mov=5;}}
 if(t>=9&&t<=21&&t%2)spawnU({id:'z'+t,name:'もどってきた騎兵',sk:t%4===1?'vas':'aq3',side:'e',cav:1,ban:null,col:HC[t%5],x:6,y:1,mhp:21,atk:8,def:4,mov:5,pila:0,mode:'atk',popT:'もどってきた！'},[[1,1],[5,1],[2,1],[4,1]]);
 S.busy=false;render();
}
function decorDO(g){
 const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};
 for(let i=0;i<34;i++)ad(zoki(rr(1.2,1.9)),(i%2?1:-1)*rr(W/2+.8,W/2+7),0,rr(-H/2+1,H/2+2));
 for(const [x,z,r,h] of [[-12,-27,9,3],[-1,-30,11,3.4],[11,-27,9,2.8]])hillAt(g,x,z,r*1.4,h*.7,'#7f8c56',.5);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&rnd()<.5)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#9aa05a':'#7f8f4c'),p.x+rr(-.42,.42),.06,p.z+rr(-.42,.42),false);np(m);g.add(m);}}
 kawaBan(g,-H/2-4.2,-H/2+1,['#31618a','#2c5878'],{oku:1,isi:1,gc:'#8f9c58',sd:7201});
 /* 岸の小舟と、フナルドの乗った舟 */HUNF=new THREE.Group();HUNF.add(place(kobune(),0,0,0,Math.PI/2,1.25));HUNF.add(place(soldier('hunk'),0,.1,0,Math.PI,1.3),place(soldier('ros'),.62,.1,0,Math.PI/2,1.2));{const f=hata('hu');place(f,-.45,.08,0,0,1.1);HUNF.add(f);}ad(HUNF,-1.5,.0,-H/2-1.0,0,1);
 for(const [x,z,r] of [[1.6,-H/2-.75,1.2],[2.9,-H/2-1.3,1.8]])ad(kobune(),x,.0,z,r,1.2);
 for(const [x,z,c] of [[-1.6,.9,'#a8352c'],[.2,1.2,'#a89a7a'],[2.0,1.0,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.7,0,H/2+.35,0,1.3);
}
const BATTLES={
 dordo:{id:'dordo',pside:'カールの軍',name:'ドルドーニュ川の手前の戦い',era:'769年',par:8,map:MAPDO,pre:B1,units:mkUnitsDO,decor:decorDO,onTurn:turnDO,lurk:true,kill:['to'],killT:KATI1,strip:true,gcol:'#87954f',minR:.25,arrow:2,winH:'川に着いた',eauraT:'隊長のはげまし',
  duel:[['hero','to',DU1],['be','to',DU2]],
  tn:{P:'草地',F:'林',H:'ゆるい丘',R:'ドルドーニュ川',r:'川の浅い所'},tx:{R:'深くてわたれない',H:'高い所から攻めると 攻+2',F:'守+1・進みにくい。敵がかくれているかもしれない'},top:{P:['#8f9e56','#8b9a53'],F:['#5f7840','#637c44'],H:['#a6ac66','#a2a862']},
  note:'しんがりの隊長（オレンジの輪）を退ければ勝ち。<b>林には、敵がかくれている。</b>となりまで行くと、とつぜんおそわれる。<b>猟師の老人</b>は、3マス先までにかくれた敵を見つけられる（ほかの部隊は2マス）。老人を林の少し手前まで進めて、見つけてから攻めよう。敵が見つかるのは、待機や攻撃で、行動を決めたあと。それまでは、もどれる。ただし老人は弱いので、たたかいは仲間にまかせよう。',
  goal:['しんがりの隊長を退ける','カール（金の輪）が退く'],
  fail:{unrest:{hist:'弟の兵が来なかったので、カールの軍は小さかった。じっさいのカールは、アングレームで兵を集めなおしてから進んでいる。'},senate:{hist:'フナルドは土地をよく知っていて、何度もカールの軍をふりきった。じっさいには、追いつくことはできなかったといわれる。'}}}
};
const FAIL={
 unrest:{lines:[{bg:'kawa',tag:['','川の手前'],sp:'kerai',t:'川には着きました。ですが……戦える者が、ほとんど、のこっていません。'}],
  seal:'陣',from:'味方の陣で',title:'兵を失いすぎた',msg:'敵を追いはらったものの、のこった兵はわずかだった。これでは、とりでを守ることもできない。',hist:'',tip:'傷ついた部隊は前に出しすぎず、となりの味方と力を合わせよう。'},
 senate:{lines:[{bg:'mori',tag:['','アキテーヌの森'],sp:'kerai',t:'手間どるあいだに、フナルドの軍は、みんな森へ消えてしまいました！'}],
  seal:'陣',from:'味方の陣で',title:'また、にげられた',msg:'戦いが長引くあいだに、敵は、よく知っている森の中へ消えてしまった。',hist:'',tip:'目安のターン数を意識して、すばやく勝とう。'}
};
const LOSEH='<b>この時代</b>大きな戦いは、王にとっても、かけだった。負ければ、それまで従っていた人たちまで、はなれてしまう。カールは生きているあいだに、50回ほども遠征をしたが、自分で戦った大きな会戦は、とても少ない。';
const LOSETIP={dordo:'林の2マス手前で止まり、猟師の老人を近づけて、かくれた敵を見つけよう。見つけた敵は、弓で弱らせてから、2部隊でかこむ。投げ槍の騎兵は、ひとりでいる部隊をねらうので、味方はとなりどうしで進もう。'};/*LOSETIP*/
