/* ---------- 第2章 エーレスブルク：丸太の落ちてくる坂をのぼり、門のさくを切って、とりでの中へ入る ---------- */
const MAPEB=['QIIIIIIQ','QIIIIIIQ','QAQXXQAQ','FHHHHHHF','FHKHHKHF','HHHHHHHH','PKPPPPKP','PPPPPPPP','PPPPPPPP','PPPPPPPP'];
const SAKE={};let LOGG=null;
const LOGR=x=>{const a=[];for(let y=3;y<=7&&MAP[y][x]!=='K';y++)a.push(y);return a;};
function mkUnitsEB(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),SX=(id,x,y,o={})=>E(Object.assign({id,name:'ザクセンの兵',sk:'sx1',x,y,mhp:21,atk:7,def:4,mov:3,mode:'hold'},o));
 const a=[R({id:'hero',ld:1,name:'カール',sk:'kark',deco:1,ban:'ka',x:3,y:8,mhp:34,atk:9,def:5,mov:4}),R({id:'be',name:'ベルンハルト',sk:'berk',big:1,x:5,y:8,mhp:28,atk:8,def:5,mov:4}),
  R({id:'o1',name:'おのの兵',sk:'fso',ono:1,x:2,y:8,mhp:26,atk:8,def:5,mov:4}),R({id:'o2',name:'おのの兵',sk:'fso',ono:1,x:4,y:8,mhp:26,atk:8,def:5,mov:4}),R({id:'s1',name:'槍の歩兵',sk:'fs1',x:1,y:8,mhp:26,atk:7,def:6,mov:4}),R({id:'s2',name:'槍の歩兵',sk:'fs2',x:6,y:8,mhp:26,atk:7,def:6,mov:4}),
  R({id:'x1',name:'弓の兵',sk:'na',x:2,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  E({id:'yl',name:'丸太を落とす兵',sk:'sxp',x:1,y:2,mhp:14,atk:5,def:3,mov:0,mode:'wait'}),E({id:'yr',name:'丸太を落とす兵',sk:'sxp',x:6,y:2,mhp:14,atk:5,def:3,mov:0,mode:'wait'}),
  SX('e1',3,4),SX('e2',4,4,{sk:'sx2'}),SX('e3',2,3,{sk:'sx3',mhp:19}),SX('e4',5,3,{mhp:19}),SX('n1',3,1,{sk:'sx2',mhp:19}),SX('n2',4,1,{sk:'sx3',mhp:19}),
  E({id:'os',name:'とりでの長',sk:'sxt',big:1,deco:1,ld:1,x:4,y:0,mhp:24,atk:8,def:5,mov:3,mode:'hold'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* つぎに丸太の落ちる列を決め、赤くする。落とす兵ひとりに、1列。味方（ザクセンの兵）のいる列には落とさない */
function logPlan(){
 F.log=[];for(const [id,cs] of [['yl',[1,2,3]],['yr',[6,5,4]]]){if(!U.some(u=>u.id===id&&!u.gone))continue;let b=null;
  for(const x of cs){let n=0,ok=true;for(const y of LOGR(x)){const o=unitAt(x,y);if(o&&o.side==='e')ok=false;else if(o)n++;}if(!ok)continue;const s=n*10+(x===3||x===4?2:0)+((F.turn*2+x)%3);if(!b||s>b.s)b={s,x};}
  if(b){F.log.push([id,b.x]);const u=U.find(u=>u.id===id);pop(u,'つぎは、ここだ！','r');}}
 logMark();
}
function logMark(){
 if(LOGG)LOGG.parent&&LOGG.parent.remove(LOGG);LOGG=new THREE.Group();BT.fx.add(LOGG);
 for(const [id,x] of F.log||[]){if(!U.some(u=>u.id===id&&!u.gone))continue;for(const y of LOGR(x)){const p=wp(x,y),m=new THREE.Mesh(geo('lgm',()=>new THREE.PlaneGeometry(.94,.94).rotateX(-Math.PI/2)),new THREE.MeshBasicMaterial({color:'#ff4a2a',transparent:true,opacity:.42,depthWrite:false}));m.position.set(p.x,p.y+.02,p.z);m.renderOrder=1;m.userData.noPick=1;LOGG.add(m);const v=new THREE.Mesh(geo('lgv',()=>{const s=new THREE.Shape();s.moveTo(-.2,-.12);s.lineTo(0,.12);s.lineTo(.2,-.12);s.lineTo(.2,0);s.lineTo(0,.24);s.lineTo(-.2,0);return new THREE.ShapeGeometry(s).rotateX(-Math.PI/2).rotateY(Math.PI);}),new THREE.MeshBasicMaterial({color:'#fff0d8',transparent:true,opacity:.85,depthWrite:false,side:THREE.DoubleSide}));v.position.set(p.x,p.y+.03,p.z);v.renderOrder=2;v.userData.noPick=1;LOGG.add(v);}}
}
/* マスの説明と、部隊の札に、あぶない所を出す（km さん 12/30） */
const maruAt=(x,y)=>(F.log||[]).some(([id,c])=>c===x&&U.some(u=>u.id===id&&!u.gone)&&LOGR(x).includes(y));
const maruTx=(x,y)=>maruAt(x,y)?'<b class="abu">つぎのターンのはじめに、ここへ丸太が落ちてくる。最初に当たった部隊は、戦意が8へる。</b>':'';
async function logRoll(){
 const L=F.log||[];F.log=[];logMark();
 for(const [id,x] of L){if(!U.some(u=>u.id===id&&!u.gone))continue;const ys=LOGR(x);let t=null,yn=ys[ys.length-1];for(const y of ys){const o=unitAt(x,y);if(o){t=o;yn=y;break;}}
  const m=new THREE.Group();m.add(maru1(.86,.17));m.traverse(o=>o.userData.noPick=1);BT.fx.add(m);const y0=2.4,P0=y=>{const a=Math.max(3,Math.min(9,Math.floor(y))),b=Math.min(9,a+1),f=Math.max(0,y-a);return (TH(x,a)*(1-f)+TH(x,b)*f)+.18;};
  await tween(.2+.14*(yn-2),k=>{const y=y0+(yn-y0)*k*k;m.position.set(x+.5-W/2,P0(y)+(y<3?.35*(3-y):0)+Math.abs(Math.sin(k*14))*.05,y+.5-H/2);m.rotation.x=k*(yn-2)*5;});
  if(t){pop(t,'丸太！','r');await hit(t,8);if(t.hp<=0)await rout(t);}else if(MAP[yn+1]&&MAP[yn+1][x]==='K'){const e=U.find(u=>u.id===id);if(e&&!F.iwaT){F.iwaT=1;await wait(120);}}
  await tween(.35,k=>{m.position.y-=.012;m.scale.setScalar(1-k*.98);});BT.fx.remove(m);if(await checkEnd())return;}
}
function sakeF(x,y){const m=SAKE[key(x,y)];if(m)tween(.5,k=>{m.rotation.x=-1.4*k;}).then(()=>{m.visible=false;});if(!F.kiriT){F.kiriT=1;}}
async function turnEB(){const t=F.turn;S.busy=true;
 if(t===2)await talk(T2A);await logRoll();if(F.over)return;
 if(t===6){await talk(T2B);for(const u of U)if(u.side==='e'&&!u.gone&&/^e/.test(u.id)){u.mode='atk';pop(u,'進め！','r');}}
 if(t>=6&&t<=20){const c=[[0,6],[7,6],[0,7],[7,7],[0,5],[7,5],[0,8],[7,8]];for(const [x,i] of t%2?[]:[[0,0],[7,1]])spawnU({id:'z'+t+i,name:'森からもどった兵',sk:i?'sx3':'sx2',side:'e',ban:null,x,y:6,mhp:19,atk:8,def:4,mov:4,pila:0,mode:'atk',popT:'もどってきた！'},i?c.filter(p=>p[0]):c.filter(p=>!p[0]));}
 logPlan();S.busy=false;render();}
function decorEB(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});for(const q in SAKE)delete SAKE[q];
 /* 丘：盤のまわりの斜面 */
 g.add(baked('ebyama',()=>{const f=new THREE.Group(),r=RN(9651),C=['#8f8c54','#9c9660','#7f7e48'];const P=[[-9.5,-.1],[-7,.35],[-4.02,1]],zs=[[-9,.95],[-3.6,.86],[-2,.44],[.95,.42],[2.4,.02],[6,.0]];for(const s of [-1,1]){const p=[],n=P.length;for(let i=0;i<zs.length-1;i++)for(let j=0;j<n-1;j++){const v=(a,b)=>[s*-P[b][0],zs[a][1]*P[b][1]-.03,zs[a][0]];const a=v(i,j),b=v(i+1,j),c=v(i+1,j+1),d=v(i,j+1);for(const q of s<0?[a,b,c,a,c,d]:[a,c,b,a,d,c])p.push(...q);}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(p,3));G.computeVertexNormals();f.add(new THREE.Mesh(G,M('#8b8850',{side:THREE.DoubleSide})));}
  return f;},null,false));g.add(mesh(box(8,.95,4),M('#8b8850'),0,.4,-H/2-2,false));
 const DK=new THREE.Group();{const r=RN(9661);for(let i=0;i<40;i++){const s=i%2?1:-1,u=r(),x=s*(4.7+u*4.5),z=-5+r()*11,h=z<-3?.8:z<1?.42:z<2.4?.2:0;DK.add(place(kigi(1.2+r()*.7,['#6a8046','#7a8c50','#5c723c'][i%3]),x,h*(1-Math.min(1,u*1.05))-.02,z,r()*6));}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='Q'){if(y===2)DK.add(place(doruiM(.98,.5),p.x,.42,p.z+.05));else DK.add(place(kisaku(.98),p.x+(x?.4:-.4),TH(x,y),p.z,Math.PI/2,1));}
  if(c==='X'){const q=new THREE.Group();q.add(kisaku(.98));ad(q,p.x,p.y,p.z+.25,0,1.15);SAKE[key(x,y)]=q;}
  if(c==='A'){for(let i=0;i<3;i++)DK.add(place(maru1(.8,.13),p.x,p.y+.12+(i>1?.22:0),p.z+(i>1?.3:.18+i*.24)));}
  if(c==='K')DK.add(place(mesh(RK(),M('#8e8876')),p.x,p.y+.22,p.z,x+y,1.5));
  if('HP'.includes(c)&&rnd()<.4)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#b0a45c':'#948c4a'),p.x+rr(-.42,.42),p.y+.06,p.z+rr(-.42,.42),false);DK.add(m);}}
 for(let x=1;x<7;x++)DK.add(place(kisaku(.98),wp(x,0).x,.84,wp(x,0).z-.46));for(const [x,v,r] of [[-2.4,0,.1],[.6,1,-.1],[3.2,2,-.2]])DK.add(place(kusaya(v),x,.85,-H/2-1.7,r,.95));{const b=baked('ebkaza',()=>DK);np(b);g.add(b);}
 for(const [x,z,r,h] of [[-13,-28,9,3],[0,-32,11,3.4],[12,-28,9,3]])hillAt(g,x,z,r*1.4,h*.7,'#8a9468',.5);
 for(const [x,z,c] of [[-1.9,1.0,'#a8352c'],[2.0,1.2,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.4,0,H/2+.4,0,1.3);}
