/* ---------- 第10章 ドナウ川：両岸の二つのとりで。まん中の船の列が、毎ターン1マスずつ進み、壁のうしろへ兵を運ぶ ---------- */
const MAPDN=['PPPRRPPP','IIIRRIII','IIIRRIII','QAQRRQAQ','PPPRRPPP','FPPRRPPF','PPPRRPPP','PPPggPPP','PPPggPPP','PPPRRPPP'];
let FUNE=null;
function mkUnitsDN(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,x,y,sk,col,n)=>R({id,name:n||'フランクの騎兵',sk,cav:1,col,x,y,mhp:27,atk:8,def:5,mov:6}),J=(id,x,y,sk)=>R({id,name:'槍の歩兵',sk,x,y,mhp:28,atk:8,def:6,mov:4}),X=(id,x,y)=>R({id,name:'弓の兵',sk:'na',x,y,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  V=(id,x,y,col)=>E({id,name:'馬の弓兵',sk:'avh',cav:1,col,x,y,mhp:19,atk:7,def:3,mov:6,mode:'kite',rng:2,bow:4}),N=(id,x,y,sk,mode)=>E({id,name:'とりでの兵',sk,x,y,mhp:23,atk:8,def:4,mov:3,mode});
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:6,y:9,mhp:34,atk:9,def:5,mov:5}),R({id:'be',name:'ベルンハルト',sk:'berk',big:1,x:6,y:8,mhp:29,atk:8,def:5,mov:4}),K('c1',7,9,'fr1','bay'),J('s1',5,8,'fs1'),
  R({id:'te',name:'テオデリヒ',sk:'teok',cav:1,big:1,col:'chest',x:1,y:9,mhp:30,atk:9,def:5,mov:6}),R({id:'me',name:'メギンフレト',sk:'megk',big:1,x:1,y:8,mhp:28,atk:8,def:5,mov:4}),J('s2',2,8,'fs2'),R({id:'z1',name:'ザクセンの兵',sk:'sx1',x:0,y:8,mhp:26,atk:8,def:5,mov:4}),
  J('s3',3,7,'fs1'),J('s4',4,7,'fs2'),X('x1',3,8),X('x2',4,8),
  N('a1',1,3,'av1','wait'),N('a2',6,3,'av2','wait'),N('b1',0,2,'av2','hold'),N('b2',7,2,'av1','hold'),N('b3',2,1,'av1','hold'),N('b4',5,1,'av2','hold'),V('v1',1,5,'dun'),V('v2',2,5,'grey'),V('v3',6,5,'bay'),V('v4',5,4,'dun'),
  E({id:'ka',name:'カンプの守り手',sk:'avk',big:1,deco:1,ld:1,ridge:1,x:1,y:1,mhp:28,atk:8,def:5,mov:3,mode:'wait'}),E({id:'ku',name:'クメオベルクの守り手',sk:'avq',big:1,deco:1,ld:1,ridge:1,x:6,y:1,mhp:28,atk:8,def:5,mov:3,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
const funeMap=y0=>{for(let y=0;y<H;y++)MAP[y]=MAP[y].slice(0,3)+(y===y0||y===y0+1?'gg':'RR')+MAP[y].slice(5);};
async function turnDN(){const t=F.turn;S.busy=true;if(F.fl===undefined||t===1)F.fl=7;
 if(t>1&&F.fl>1){const L=U.filter(u=>!u.gone&&MAP[u.y][u.x]==='g');F.fl--;funeMap(F.fl);const z0=FUNE?FUNE.position.z:0,P0=L.map(u=>u.obj.position.z);L.forEach(u=>{u.y--;});await tween(reduce?.05:.9,k=>{const e=ease(k);if(FUNE)FUNE.position.z=z0-e;L.forEach((u,i)=>{u.obj.position.z=P0[i]-e;paint(u);});});
  if(F.fl===3)await talk(T10A);}
 if(t===8)await talk(T10B);if(t>=8&&t<=22&&!(t%2))for(const [x,i] of [[0,0],[7,1]])spawnU({id:'w'+t+i,name:'馬の弓兵',sk:'avh',cav:1,col:i?'bay':'grey',side:'e',ban:null,x,y:0,mhp:20,atk:t>=12?11:8,def:4,mov:6,pila:0,rng:2,bow:4,mode:'atk',popT:'かけつけた！'},i?[[6,0],[5,0]]:[[1,0],[2,0]]);
 if(t===11)for(const u of U)if(u.side==='e'&&!u.gone){u.mode='atk';u.mov=Math.max(u.mov,4);pop(u,'おし返せ！','r');}
 S.busy=false;render();}
function decorDN(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const D=new THREE.Group(),r=RN(10191);
 for(let i=0;i<46;i++){const s=i%2?1:-1;D.add(place(kigi(1.3+r()*.7,['#5a783e','#688648','#4e6a38'][i%3]),s*(W/2+1.0+r()*6),0,-H/2+1+r()*10,r()*6));}for(let i=0;i<26;i++){const x=(r()*2-1)*10;if(Math.abs(x)<1.8)continue;D.add(place(kigi(1.4+r()*.7,['#56743e','#648248','#4b6638'][i%3]),x,0,-H/2-1.6-r()*4,r()*6));}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='A')D.add(place(dote(1),p.x,0,p.z));if(c==='Q'){D.add(place(dote(1),p.x,.0,p.z),place(kisaku(.98),p.x,p.y,p.z+.3,0,1.1));for(let i=0;i<5;i++)segM(D,[p.x-.4+i*.2,.1,p.z+.55],[p.x-.4+i*.2,.62,p.z+.86],.05,.012,['#a88860','#96764e'][i%2]);}if((c==='P')&&r()<.5)for(let k=0;k<3;k++)D.add(mesh(cone(.018,.13,4),M(k%2?'#b0ac5c':'#8a8e48'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false));}
 /* 岸の石とあし */for(let i=0;i<70;i++){const s=i%2?1:-1,z=(r()*2-1)*(H/2+4),m=mesh(RK(),M(['#a49c8a','#b8b09c','#8a8272'][i%3]),s*(1.0+(r()-.5)*.16),.03,z);m.scale.set(.14+r()*.2,.1+r()*.14,.14+r()*.2);D.add(m);if(i%3===0)for(let k=0;k<4;k++)D.add(mesh(cone(.014,.2+r()*.2,4),M('#8a9850'),s*(1.06+r()*.1),.12,z+(r()-.5)*.2,false));}
 const b=baked('dnkaza',()=>D);np(b);g.add(b);
 {const w=mizuK(H+26,2.02,0,.0,0);w.userData.iro('#3f7a9a','#5f9ab0','#a8d0d8','#ffffff',.32,1);const q=new THREE.Group();q.add(w);place(q,0,.02,-6,Math.PI/2);np(q);g.add(q);}
 FUNE=new THREE.Group();for(const s of [-1,1])FUNE.add(place(watasi(),s*.5,-.02,0,0,.68));FUNE.position.set(0,0,wp(3,7).z+.5);np(FUNE);g.add(FUNE);
 const y1=wp(1,1);for(const [x,c] of [[-3.5,'#a8462a'],[3.5,'#3a6a8a']])ad(yurtM('#e2d8c0',c),x+(x<0?-.9:.9),0,-H/2-.9,0,.8);
 for(const [x,z,q,h] of [[-13,-28,9,3],[0,-32,11,3.4],[12,-28,9,3]])hillAt(g,x,z,q*1.4,h*.7,'#8a9a68',.5);
 for(const [x,z,c] of [[-2.4,1.0,'#a8352c'],[2.4,1.2,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),1.5,0,H/2+.4,0,1.3);}
