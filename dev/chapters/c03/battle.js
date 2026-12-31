/* ---------- 第3章 スーザの谷の壁：正面の隊が敵の目を引きつけるあいだに、山道の隊が壁のうしろへ回る ---------- */
const MAPSU=['RIIIIIHH','RIIIIIKH','RIIIIIvH','QQQGGQKH','RPPPPPKH','RPPPPPKv','RPPPPPKH','RPPPPPKv','RPPPPPKH','RPPPPPvH','RPPPPPPK'];
function mkUnitsSU(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,x,y,sk,col)=>R({id,name:'フランクの騎兵',sk,cav:1,col,x,y,mhp:28,atk:8,def:5,mov:5}),Y=(id,x,y,sk)=>R({id,name:'山道の兵',sk,climb:1,x,y,mhp:24,atk:8,def:5,mov:5});
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:2,y:9,mhp:34,atk:9,def:5,mov:5}),K('c1',1,9,'fr1','bay'),K('c2',3,9,'fr3','grey'),R({id:'s1',name:'槍の歩兵',sk:'fs1',x:2,y:8,mhp:28,atk:7,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:1,y:10,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  R({id:'eg',name:'エギハルト',sk:'egk',big:1,climb:1,x:5,y:9,mhp:28,atk:9,def:5,mov:5}),Y('m1',6,10,'fs2'),Y('m2',5,10,'fs1'),Y('m3',4,10,'fs2'),
  E({id:'q1',name:'いしゆみの兵',sk:'lbp',x:1,y:3,mhp:20,atk:5,def:5,mov:0,mode:'snipe',rng:3,bow:5,bowT:'放て！'}),E({id:'q2',name:'いしゆみの兵',sk:'lbp',x:5,y:3,mhp:20,atk:5,def:5,mov:0,mode:'snipe',rng:3,bow:5,bowT:'放て！'}),
  E({id:'f1',name:'ランゴバルドの兵',sk:'lb1',x:2,y:5,mhp:20,atk:7,def:4,mov:3,mode:'hold'}),E({id:'f2',name:'ランゴバルドの兵',sk:'lb2',x:4,y:5,mhp:20,atk:7,def:4,mov:3,mode:'hold'}),
  E({id:'w1',name:'山道の見はり',sk:'lb2',x:7,y:6,mhp:17,atk:7,def:4,mov:2,mode:'hold'}),E({id:'w2',name:'山道の見はり',sk:'lb1',x:7,y:2,mhp:17,atk:7,def:4,mov:2,mode:'hold'}),
  E({id:'r1',name:'王のまわりの兵',sk:'lb1',rs:1,x:2,y:2,mhp:22,atk:8,def:5,mov:4,mode:'hold'}),E({id:'r2',name:'王のまわりの兵',sk:'lb3',rs:1,x:3,y:2,mhp:22,atk:8,def:5,mov:4,mode:'hold'}),E({id:'r3',name:'王のまわりの兵',sk:'lb2',rs:1,x:4,y:2,mhp:22,atk:8,def:5,mov:4,mode:'hold'}),
  E({id:'de',name:'デシデリウス',sk:'desk',big:1,deco:1,ld:1,ban:'lo',x:2,y:0,mhp:28,atk:8,def:6,mov:3,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 敵の目：壁の前（壁から3マス以内）に、味方が2部隊以上いれば、壁の前を見ている */
const meSU=()=>U.filter(u=>u.side==='r'&&!u.gone&&u.x<=5&&u.y>=4&&u.y<=6).length>=2;
const uraSU=()=>U.some(u=>u.side==='r'&&!u.gone&&u.y<=2&&u.x<=6);
async function enemySU(){
 const k=meSU()||F.turn===1,ura=uraSU(),L=U.filter(u=>u.rs&&!u.gone),H1=[[2,2],[3,2],[4,2]],H2=[[5,2],[5,1],[5,0]];
 if(ura){if(!F.uraT){F.uraT=1;await talk(T3D);}for(const u of L){if(u.mode!=='atk')pop(u,'うしろに敵だ！','r');u.mode='atk';}return;}
 if(!k&&!F.ayaT){F.ayaT=1;await talk(T3E);}
 L.forEach((u,i)=>{const b=bestAtk(u,reach(u,1));if(b){u.mode='hold';return;}u.mode='goal';u.goal=(k?H1:H2)[(+u.id[1]-1)%3];});F.me=k;
 const c=L[1]||L[0];if(c){pop(c,k?'壁の前を見はれ！':'山を見はれ！',k?'s':'r');await wait(500);}
}
async function turnSU(){const t=F.turn;S.busy=true;if(t===2)await talk(T3A);
 if(t===5){await talk(T3B);for(const u of U)if(/^f/.test(u.id)&&!u.gone){u.mode='atk';pop(u,'進め！','r');}}
 if(t===8)await talk(T3C);if(t>=8&&t<=22){for(const x of t%2?[3]:[3,4])spawnU({id:'g'+t+x,name:'門から出た騎兵',sk:'lbk',side:'e',cav:1,ban:null,col:HC[(t+x)%5],x,y:4,mhp:22,atk:9,def:4,mov:5,pila:0,mode:'atk',popT:'門から出た！'},[[2,4],[5,4],[1,4],[3,5]]);}
 S.busy=false;render();}
function decorSU(g){const np=o=>o.traverse(q=>q.userData.noPick=1),D=new THREE.Group(),A=(o,x,y,z,r=0,s=1)=>D.add(place(o,x,y,z,r,s)),r=RN(9951);Object.values(STK).forEach(o=>{o.visible=false;});
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='K'){for(let i=0;i<3;i++){const m=mesh(RK(),M(['#8e8876','#9c9684','#7f7968'][(i+y)%3]),p.x+(r()-.5)*.5,p.y+.1+r()*.12,p.z+(r()-.5)*.6);m.scale.setScalar(.9+r()*.9);m.rotation.y=r()*6;D.add(m);}if(r()<.45)A(kigi(.8,'#54704a'),p.x+(r()-.5)*.4,p.y+.05,p.z+(r()-.5)*.4,0,.7);}
  if(c==='P'&&r()<.45)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#9aa05a':'#7f8f4c'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false);D.add(m);}
  if(c==='v')for(let k=0;k<4;k++)bx(D,.7,.05,.14,['#a89a80','#938770'][k%2],p.x,p.y+.03+k*.012,p.z+.33-k*.21,0,(r()-.5)*.1);
  if(c==='I'&&(y===0||y===1)&&(x===4||x===5)&&r()<.0)A(tento('#e2d6ba','#3a6a5a'),p.x,p.y,p.z);}
 /* 壁：川から、がけまで */for(const x of [0,1,2,5]){A(kabeS(.99,.86),wp(x,3).x,0,wp(x,3).z+.12,0,1);}const G=new THREE.Group();G.add(place(kabeMon(1.0,0),wp(3,3).x+.5,0,wp(3,3).z+.1,0,1));D.add(G);for(const x of [1,5])A(oyumi(),wp(x,3).x+.0,.9,wp(x,3).z+.2,Math.PI,.62);
 /* 川の上の壁：水を通す、低いアーチ */{const p=wp(0,3),z=p.z+.505;for(let x=0;x<6;x++){const q=wp(x,3);isiFc(D,r,['#a49c8c','#8f8778','#b0a896','#99917f'],.99,q.y-.01,q.x,0,q.z+.487,0,.9,{h:.17,l:.3});}for(let i=0;i<9;i++){const a=(i+.5)/9*Math.PI;bx(D,.12,.12,.06,['#b4ac9a','#a49c8c','#99917f'][i%3],p.x-Math.cos(a)*.33,.02+Math.sin(a)*.4,z+.02,0,0,Math.PI/2-a);}const h=new THREE.Shape();h.moveTo(-.29,0);h.absellipse(0,0,.29,.36,Math.PI,0,true);D.add(mesh(new THREE.ShapeGeometry(h,10),M('#1f2a30',{side:THREE.DoubleSide}),p.x,.015,z+.012,false));}
 for(const [x,z,c,q] of [[-2.9,-1.4,'#3a6a5a',.1],[-.6,-1.6,'#c8b070',0],[1.5,-1.4,'#3a6a5a',-.1]])A(tento('#e2d6ba',c),x,0,-H/2+z,q,.9);
 for(let i=0;i<30;i++){const x=-(W/2+1.0+r()*5),h=(-x-4.6)*.75;A(kigi(1.2+r()*.6,['#54704a','#5f7c4e','#4a6642'][i%3]),x,Math.max(0,h)*.9,-H/2-1+r()*(H+3),r()*6,1.2);}
 const b=baked('sukaza',()=>D);np(b);g.add(b);
 const s1=new THREE.Group(),s2=new THREE.Group();gake(s1,'su',1,0,H/2+1,-H/2-6,{h:6.5,ki:.35});s1.position.set(W/2+.05,.75,0);gake(s2,'sul',-1,0,H/2+2,-H/2-6,{h:6,ki:.3});s2.position.set(-W/2-.35,-.02,0);np(s1);np(s2);g.add(s1,s2);
 /* 左の川：がけのすそを、盤の外まで流れる */kawaTate(g,-4.0,-3.03,{sd:3193,mg:[0,0],gc:'#9a9a6a',c:'#4a86a0',L:.25});
 for(const [x,z,c] of [[-2.0,1.0,'#a8352c'],[.6,1.3,'#c8a040']]){const t=tento('#d8ccb0',c);place(t,x,0,H/2+z+.3,0,.85);np(t);g.add(t);}{const f=hata('ka');place(f,-.7,0,H/2+.4,0,1.3);np(f);g.add(f);}
 for(const [x,z,R,h,sd] of [[-6,22,11,7.6,3],[5,25,12,9.6,8]]){const m=yukiYama(x,-H/2-z,R,h,sd,'#8f9c78',{k:.4,i:'#6c757a',i2:'#8b938c',s:'#e8edf0',n:44,m:13});np(m);g.add(m);}}
