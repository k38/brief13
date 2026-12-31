/* ---------- 第12章 北の海：潮の満ち引き。3ターン引いて、2ターン満ちる。満ちた時にひがた（o）にいると流される ---------- */
const MAPKI=['RRRRRRRR','oIIooIIo','oIIooIIo','oooooooo','FooPPooF','PooPPooP','oooooooo','PPooooPP','PPPPPPPP','PPPPPPPP'];
let SIO=null,SIOM=null,SIOG=null;
function mkUnitsKI(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),J=(id,x,y,sk,n='槍の歩兵')=>R({id,name:n,sk,x,y,mhp:28,atk:8,def:6,mov:4}),X=(id,x,y)=>R({id,name:'弓の兵',sk:'na',x,y,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),N=(id,x,y,sk,o={})=>E(Object.assign({id,name:'海べの兵',sk,x,y,mhp:17,atk:7,def:3,mov:4,mode:'hold'},o));
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:3,y:9,mhp:34,atk:9,def:5,mov:5}),R({id:'ka2',name:'息子カール',sk:'kj9',cav:1,big:1,col:'chest',x:4,y:9,mhp:30,atk:9,def:5,mov:5}),R({id:'tr',name:'トラスコ',sk:'trk',big:1,x:4,y:8,mhp:29,atk:8,def:5,mov:4}),J('s1',1,8,'fs1'),J('s2',3,8,'fs2'),J('s3',6,8,'fs1'),J('z1',0,8,'sx1','味方のザクセン兵'),J('t1',5,8,'vs1','オボトリートの兵'),X('x1',2,9),X('x2',5,9),
  N('a1',3,4,'sx1',{mode:'wait'}),N('a2',4,5,'sx2',{mode:'wait'}),N('b1',1,2,'sx2'),N('b2',2,2,'sx3'),N('b3',5,2,'sx1'),N('b4',6,2,'sx2'),
  E({id:'q1',name:'投げ槍の兵',sk:'sx3',x:2,y:1,mhp:14,atk:6,def:3,mov:4,mode:'snipe',rng:3,bow:3,bowT:'投げろ！'}),E({id:'q2',name:'投げ槍の兵',sk:'sx3',x:5,y:1,mhp:14,atk:6,def:3,mov:4,mode:'snipe',rng:3,bow:3,bowT:'投げろ！'}),
  E({id:'ki',name:'北のおさ',sk:'kitk',big:1,deco:1,ld:1,ridge:1,x:6,y:1,mhp:26,atk:8,def:4,mov:4,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
const HIG=()=>{const L=[];MAPKI.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='o')L.push([x,y]);}));return L;};
function sioIro(k){if(SIOG)SIOG.visible=k!=='ta';const c={hi:['#a08e6c','#978564'],mi:['#7c9098','#74888f'],ta:['#4c7f9a','#477892']}[k];for(const [x,y] of HIG()){const t=TILES[y*W+x];if(t){t.material=t.material.slice();t.material[2]=M(c[(x+y)%2]);}}}
/* マスの説明と、部隊の札に、潮のことを出す（km さん 12/30）。p＝周期の何ターンめか（0〜2 引き潮、3〜4 満ち潮） */
const sioP=()=>(F.turn-1)%5,isHig=(x,y)=>MAPKI[y]&&MAPKI[y][x]==='o';
const sioTx=(x,y)=>{if(!isHig(x,y))return '';const p=sioP();return p>2?`いまは海で、わたれない。${p===4?'つぎのターン':'2ターンあと'}に潮が引いて、歩けるようになる。`:p===2?'守-1。<b class="abu">つぎのターンのはじめに、海になる！ のこっていた部隊は、岸へ流されて、戦意が7へる。</b>':`守-1。${3-p}ターンあとのはじめに、海になる。のこっていた部隊は、岸へ流されて、戦意が7へる。`;};
const sioTag=u=>isHig(u.x,u.y)&&sioP()<3?(sioP()===2?'つぎのターン、潮に流される 戦意-7':`あと${2-sioP()}ターンは安全。そのあと潮が満ちる`):'';
async function turnKI(){const t=F.turn,p=(t-1)%5;S.busy=true;
 if(t===1){sioIro('hi');F.sio='hi';}
 if(p===2){sioIro('mi');if(t<5)await talk(T12A);for(const u of U)if(u.side==='r'&&!u.gone&&MAP[u.y][u.x]==='o')pop(u,'潮が来る！','r');}
 if(p===3){for(const [x,y] of HIG())MAP[y]=MAP[y].slice(0,x)+'R'+MAP[y].slice(x+1);sioIro('ta');if(SIOM){SIOM.visible=true;await tween(reduce?.05:1.1,k=>{SIOM.position.y=-.14+.18*ease(k);});}
  for(const u of U.filter(o=>!o.gone&&MAP[o.y][o.x]==='R')){let b=null;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(MAP[y][x]==='R'||unitAt(x,y))continue;const d=Math.abs(x-u.x)+Math.abs(y-u.y)+(u.side==='r'?(y<4?4:0):(y>6?4:0));if(!b||d<b[2])b=[x,y,d];}if(!b)continue;const q0=u.obj.position.clone(),q1=wp(b[0],b[1]);u.x=b[0];u.y=b[1];await tween(reduce?.05:.5,k=>{u.obj.position.lerpVectors(q0,new THREE.Vector3(q1.x,q1.y,q1.z),ease(k));});u.obj.position.set(q1.x,q1.y,q1.z);u.hp=Math.max(1,u.hp-7);paint(u);pop(u,'流された -7','d');}
  if(t<5)await talk(T12B);}
 if(p===0&&t>1){if(SIOM){await tween(reduce?.05:1.1,k=>{SIOM.position.y=.04-.18*ease(k);});SIOM.visible=false;}for(const [x,y] of HIG())MAP[y]=MAP[y].slice(0,x)+'o'+MAP[y].slice(x+1);sioIro('hi');const h=U.find(u=>u.id==='hero');if(h&&!h.gone)pop(h,'潮が引いた！','s');}
 if(t===9)await talk(T12C);if(t>=9&&t<=21&&t%2)for(const [x,y,i] of [[0,5,0],[7,5,1]])spawnU({id:'f'+t+i,name:'舟の兵',sk:i?'sx3':'sx2',side:'e',ban:null,x,y,mhp:20,atk:t>=13?13:8,def:4,mov:4,pila:0,mode:'atk',popT:'舟で来た！'},i?[[7,4],[7,7],[6,7]]:[[0,4],[0,7],[1,7]]);
 if(t===11)for(const u of U)if(u.side==='e'&&!u.gone){u.mode='atk';pop(u,'おし返せ！','r');}
 if(SIO)SIO(p);S.busy=false;render();}
function decorKI(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const D=new THREE.Group(),r=RN(12181);
 /* 盤のまわり：手前は草の岸、奥は海 */for(let i=0;i<150;i++){const x=(r()<.5?-1:1)*(W/2+.2+r()*4.6),z=H/2+1.6-r()*3.6;for(let j=0;j<3;j++){const m=mesh(cone(.018,.2+r()*.24,4),M(['#9a9c58','#848c4c','#a8a468'][j]),x+(r()-.5)*.2,.1,z+(r()-.5)*.2,false);m.rotation.z=(r()-.5)*.4;D.add(m);}}
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAPKI[y][x],p=wp(x,y);if(c==='o'&&r()<.6)for(let k=0;k<2;k++){const m=mesh(HX8(),M(['#9cb0b8','#8c7c5e','#a8bcc0'][k+(r()<.4?1:0)]),p.x+(r()-.5)*.5,p.y+.008+k*.001,p.z+(r()-.5)*.6,false);m.scale.set(.12+r()*.2,1,.03+r()*.05);D.add(m);}if(c==='P'&&r()<.5)for(let k=0;k<3;k++)D.add(mesh(cone(.018,.13,4),M(k%2?'#a8a860':'#848e4a'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false));}
 for(const x of [1.5,5.5]){D.add(place(kusaya(x<3?0:1),x-(W-1)/2,wp(1,1).y,-H/2+.72,x<3?.12:-.12,.62));}
 const b=baked('kikaza',()=>D);np(b);g.add(b);
 g.traverse(o=>{const p=o.geometry&&o.geometry.attributes.position;if(p&&p.count===51*51){for(let i=0;i<p.count;i++)if(p.getZ(i)<2)p.setY(i,-.08);p.needsUpdate=true;}});const zb=mesh(new THREE.PlaneGeometry(60,13).rotateX(-Math.PI/2),M('#8a9056'),0,-.012,H/2+4.2,false);np(zb);g.add(zb);
 {const w=mizuK(70,34,0,-.01,-H/2-16.0);w.userData.iro('#4c7f9a','#78a4b4','#c0d8dc','#ffffff',.34,1);np(w);g.add(w);}for(const s of [-1,1]){const w=mizuK(24,H-2.2,0,-.012,0);w.userData.iro('#7496a0','#5e8a9e','#4c7f9a','#ffffff',.28,1);const q=new THREE.Group();q.add(w);place(q,s*(W/2+12),0,-1.2);np(q);g.add(q);}
 /* 盤の外の海の岸：横は、ひがたのどろ。手前は、草の岸 */{const n={mz:0,mg:[0,0],ns:22,na:0,gc:'#978a62',suna:'#a08e6c',doro:'#7d6e50',za:-H/2+.2,zb:2.75};SIOG=new THREE.Group();kawaTate(SIOG,0,-4.13,{...n,kl:1,sd:12191});kawaTate(SIOG,4.13,0,{...n,kr:1,sd:12193});g.add(SIOG);for(const [za,zb,sd] of [[4.05,20,12195],[-20,-4.05,12197]]){const q=new THREE.Group();kawaTate(q,-2.72,0,{mz:0,mg:[0,0],kr:1,za,zb,sd,ns:16,na:18,gc:'#8a9056'});q.rotation.y=Math.PI/2;g.add(q);}}
 /* 満ちた時の海の面：ひがたのマスだけ */const P=[],N=[];for(const [x,y] of HIG()){const p=wp(x,y);for(const [a,c] of [[-.5,-.5],[-.5,.5],[.5,.5],[-.5,-.5],[.5,.5],[.5,-.5]]){P.push(p.x+a,0,p.z+c);N.push(0,1,0);}}const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(P,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));SIOM=new THREE.Mesh(G,new THREE.MeshLambertMaterial({color:'#5b93ae',transparent:true,opacity:.86}));SIOM.position.y=-.14;SIOM.visible=false;np(SIOM);g.add(SIOM);
 for(const [x,z,r,h] of [[-2.3,.75,.5,'#8a5a34'],[1.9,.8,-.45,'#a8845c']]){const c=new THREE.Group();c.add(place(karaK(),0,0,.55,0,1.4),place(usi(h),0,0,-.85,0,1.25));ad(c,x,0,H/2+z+.4,r,.62);}ad(place(kobune(),0,0,0),.1,0,H/2+1.15,1.35,.8);ad(hata('ka'),-.8,0,H/2+.4,0,1.3);}
