/* ---------- 第5章 ヴェーザー川：浅瀬と、舟をつないだ橋。敵は、わたってきそうなほうへ集まる ---------- */
const MAPWE=['FPIIIIPF','PPIIIIPP','PPPPPPPP','RrrRRXRR','RrrRRXRR','RrrRRXRR','PPPPPPPP','PPPPPPPP','PPPPPPPP','FPPPPPPF'];
const HASB={};
function mkUnitsWE(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,x,y,sk,col)=>R({id,name:'フランクの騎兵',sk,cav:1,col,x,y,mhp:27,atk:8,def:5,mov:5}),N=(id,x,y,sk,o={})=>E(Object.assign({id,name:'ザクセンの兵',sk,x,y,mhp:20,atk:7,def:4,mov:3,mode:'hold'},o));
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:3,y:8,mhp:34,atk:9,def:5,mov:5}),R({id:'be',name:'ベルンハルト',sk:'berk',cav:1,big:1,col:'chest',x:1,y:8,mhp:29,atk:8,def:5,mov:5}),K('c1',2,7,'fr1','bay'),K('c2',1,7,'fr3','grey'),
  R({id:'s1',name:'槍の歩兵',sk:'fs1',x:0,y:7,mhp:28,atk:7,def:6,mov:4}),R({id:'s2',name:'槍の歩兵',sk:'fs2',x:4,y:7,mhp:28,atk:7,def:6,mov:4}),R({id:'eg',name:'エギハルト',sk:'egk',big:1,x:6,y:8,mhp:28,atk:9,def:5,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:2,y:8,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:6,y:7,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  R({id:'d1',name:'大工の兵',sk:'fso',dai:1,x:5,y:7,mhp:25,atk:7,def:5,mov:4}),R({id:'d2',name:'大工の兵',sk:'fso',dai:1,x:5,y:8,mhp:25,atk:7,def:5,mov:4}),
  E({id:'q1',name:'投げ槍の兵',sk:'sx3',x:1,y:1,mhp:17,atk:5,def:3,mov:0,mode:'snipe',rng:3,bow:5,bowT:'投げろ！'}),E({id:'q2',name:'投げ槍の兵',sk:'sx3',x:6,y:1,mhp:17,atk:5,def:3,mov:0,mode:'snipe',rng:3,bow:5,bowT:'投げろ！'}),
  N('g1',1,2,'sx1'),N('g3',0,2,'sx2'),N('g2',6,2,'sx2'),
  N('r1',2,2,'sx1',{rs:1,mhp:21,mov:4}),N('r2',3,2,'sx2',{rs:1,mhp:21,mov:4}),N('r3',4,2,'sx1',{rs:1,mhp:21,mov:4}),
  E({id:'os',name:'川を守るおさ',sk:'sxu',big:1,deco:1,ld:1,x:4,y:0,mhp:27,atk:8,def:5,mov:3,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
const hasiN=()=>MAP.reduce((n,r)=>n+[...r].filter(c=>c==='g').length,0);
/* 岸の隊（rs）：浅瀬に2部隊以上いれば浅瀬の前へ、いなければ、のびてきた橋の前へ */
async function enemyWE(){
 const w=U.filter(u=>u.side==='r'&&!u.gone&&u.x<=3&&u.y<=5).length,b=hasiN(),m=w>=2?'a':b?'h':'n',L=U.filter(u=>u.rs&&!u.gone),G={a:[[2,2],[1,2],[3,2]],h:[[5,2],[4,2],[6,2]],n:[[2,2],[3,2],[4,2]]}[m];
 if(m==='h'&&!F.hT){F.hT=1;await talk(T5A);}if(m==='a'&&!F.aT){F.aT=1;await talk(T5B);}
 L.forEach((u,i)=>{const t=bestAtk(u,reach(u));if(t){u.mode='hold';return;}u.mode='goal';u.goal=G[i%3];});
 if(F.mu!==m&&m!=='n'&&L[0]){F.mu=m;pop(L[0],m==='a'?'浅瀬へ集まれ！':'橋の前へ集まれ！','r');await wait(500);}
}
async function turnWE(){const t=F.turn;S.busy=true;
 if(MAP[3][5]==='g'&&!F.brT){F.brT=1;await talk(T5E);}
 if(t===3)await talk(T5C);
 if(t===7)await talk(T5D);if(t>=7&&t<=21&&t%2)for(const [x,i] of [[0,0],[7,1]])spawnU({id:'z'+t+i,name:'森から来た兵',sk:i?'sx3':'sx2',side:'e',ban:null,x,y:1,mhp:20,atk:t>=11?10:8,def:4,mov:4,pila:0,mode:'atk',popT:'森から来た！'},i?[[7,1],[7,2],[6,0]]:[[0,1],[0,2],[1,0]]);
 if(t===10)for(const u of U)if(u.side==='e'&&!u.gone&&u.mode!=='snipe'){u.rs=0;u.mode='atk';pop(u,'川をわたれ！','r');}
 S.busy=false;render();}
function hasiF(x,y){const o=HASB[key(x,y)];if(o){o.visible=true;tween(.5,k=>{o.position.z=o.userData.z+(1-ease(k))*.7;});}}
function decorWE(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});for(const q in HASB)delete HASB[q];
 const D=new THREE.Group(),r=RN(9501);
 for(let i=0;i<46;i++){const s=i%2?1:-1,f=i<30,z=f?-H/2-.4+r()*2.6:H/2-3+r()*4.6;D.add(place(kigi(1.2+r()*.7,['#5c783e','#6a8648','#4f6a38'][i%3]),s*(W/2+.9+r()*6),0,z,r()*6));}for(let i=0;i<26;i++)D.add(place(kigi(1.4+r()*.7,['#56723e','#627e48','#4b6638'][i%3]),(r()*2-1)*10,0,-H/2-1.6-r()*4,r()*6));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if((c==='P'||c==='I')&&r()<.5)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#a4b060':'#82944c'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false);D.add(m);}}
 for(const s of [-1,1]){const p=wp(5,5),q=wp(5,3);for(const z of [p.z+.62,q.z-.62])cy(D,.05,.06,.5,'#6a4a2c',p.x+s*.4,.25,z,0,0,0,7);}
 const b=baked('wekaza',()=>D);np(b);g.add(b);
 kawaBan(g,-2,1,['#31618a','#2c5878'],{isi:1,gc:'#8f9c58',sd:7501});
 for(let y=3;y<=5;y++){const p=wp(5,y),o=funaB();place(o,p.x,.0,p.z,0,1);o.visible=false;o.userData.z=p.z;np(o);g.add(o);HASB[key(5,y)]=o;}
 for(const [x,z,q] of [[2.6,1.35,1.2],[3.3,1.5,1.9]])ad(kobune(),x,.0,z,q,.95);
 for(const [x,z,q,h] of [[-13,-28,9,3],[0,-32,11,3.4],[12,-28,9,3]])hillAt(g,x,z,q*1.4,h*.7,'#8a9a68',.5);
 /* 森のきわで見ている若者 */{const h=noruK('sxy','black',.13,.98);ad(h,-2.6,0,-H/2-.75,Math.PI-.2,1.25);}
 for(const [x,z,c] of [[-1.9,1.0,'#a8352c'],[.2,1.3,'#c8a040'],[2.2,1.0,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.8,0,H/2+.4,0,1.3);}
