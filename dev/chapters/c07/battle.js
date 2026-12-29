/* ---------- 第7章 ボホルト：三つの土の壁。壁に2部隊が上がると、敵はうしろの壁へ下がる。下がるあいだは守りが弱い ---------- */
const MAPBO=['FIIIIIIF','FIIIIIIF','oAAQQAAF','PPPPPPPP','FAAQQAAo','PPPPPPPP','PPPPPPPP','oAAQQAAF','PPPPPPPP','PPPPPPPP'];
const KABY=[7,4];
function mkUnitsBO(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,x,y,sk,col)=>R({id,name:'フランクの騎兵',sk,cav:1,col,x,y,mhp:27,atk:8,def:5,mov:6}),N=(id,x,y,sk,o={})=>E(Object.assign({id,name:'壁を守る兵',sk,x,y,mhp:22,atk:8,def:4,mov:4,mode:'hold0'},o));
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:3,y:9,mhp:34,atk:9,def:5,mov:5}),R({id:'be',name:'ベルンハルト',sk:'berk',big:1,x:4,y:9,mhp:29,atk:8,def:5,mov:4}),R({id:'te',name:'テオデリヒ',sk:'teok',cav:1,big:1,col:'chest',x:5,y:9,mhp:30,atk:9,def:5,mov:6}),K('c1',2,9,'fr1','bay'),K('c2',6,9,'fr3','grey'),
  R({id:'s1',name:'槍の歩兵',sk:'fs1',x:1,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'槍の歩兵',sk:'fs2',x:2,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'s3',name:'槍の歩兵',sk:'fs1',x:5,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:3,y:8,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:6,y:8,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  N('a1',1,7,'sx1'),N('a2',2,7,'sx2'),N('a3',5,7,'sx1'),N('a4',6,7,'sx3'),N('b1',2,4,'sx2'),N('b2',5,4,'sx1'),N('q2',4,3,'sx3',{name:'投げ槍の兵',mhp:17,atk:5,def:3,mode:'snipe',rng:3,bow:4,bowT:'投げろ！'}),
  N('q1',3,6,'sx3',{name:'投げ槍の兵',mhp:17,atk:6,def:3,mode:'snipe',rng:3,bow:4,bowT:'投げろ！'}),
  N('g1',2,2,'sx1',{mode:'hold'}),N('g2',5,2,'sx2',{mode:'hold'}),
  E({id:'wi',name:'ヴィドゥキント',sk:'sxyk',big:1,deco:1,ld:1,x:3,y:0,mhp:30,atk:9,def:5,mov:4,mode:'wait'})];
 a.forEach(u=>{if(u.mode==='hold0')u.mode='wait';u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 壁が破れたか：壁の上か、そのむこうに味方が2部隊、または守り手が1部隊以下 */
async function enemyBO(){
 for(const u of U)if(u.nige&&!u.gone&&u.goal&&u.x===u.goal[0]&&u.y===u.goal[1]){u.nige=0;u.def=u.def0;u.mode='wait';paint(u);pop(u,'立てなおした','d');}
 const s=F.sen||0;if(s<2){const y=KABY[s],n=U.filter(u=>u.side==='r'&&!u.gone&&(u.y<y||(u.y===y&&MAP[y][u.x]==='A'))).length,g=U.filter(u=>u.side==='e'&&!u.gone&&!u.nige&&u.id[0]!=='g'&&u.id!=='wi'&&u.id[0]!=='z'&&(s?u.y>=3:!'b1b2b3q2'.includes(u.id))),L=g.filter(u=>u.id[0]!=='q').length;
  if(n>=2||L<=1){F.sen=s+1;await talk(s?T7B:T7A);const T=s?[[1,2],[6,2],[3,1],[4,1],[2,1],[5,1],[1,1],[6,1]]:[[1,4],[2,3],[5,3],[3,3],[1,3],[6,3],[2,4],[5,4]],V=new Set();
   for(const u of g){const c=T.filter(p=>!V.has(p+'')&&(!unitAt(...p)||g.includes(unitAt(...p)))).sort((a,b)=>md(u,{x:a[0],y:a[1]})-md(u,{x:b[0],y:b[1]}))[0];if(!c)continue;V.add(c+'');u.mode='goal';u.goal=c;u.def0=u.def0||u.def;u.def=Math.max(0,u.def0-3);u.nige=1;pop(u,'下がれ！','r');}
   for(const u of U)if(u.side==='e'&&!u.gone&&!u.nige&&u.id!=='wi'&&u.id[0]==='z')u.mode='atk';await wait(500);}}
}
async function turnBO(){const t=F.turn;S.busy=true;
 if(t===8)await talk(T7C);if(t>=8&&t<=22&&!(t%2))for(const [x,i] of [[0,0],[7,1]])spawnU({id:'z'+t+i,name:'森から来た兵',sk:i?'sx3':'sx2',side:'e',ban:null,x,y:6,mhp:20,atk:t>=12?11:8,def:4,mov:4,pila:0,mode:'atk',popT:'森から来た！'},i?[[7,6],[7,5],[7,8]]:[[0,6],[0,5],[0,8]]);
 if(t===11)for(const u of U)if(u.side==='e'&&!u.gone){if(u.def0){u.def=u.def0;u.nige=0;}u.mode='atk';F.sen=2;pop(u,'おし返せ！','r');}
 S.busy=false;render();}
function decorBO(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const D=new THREE.Group(),r=RN(9781);
 for(let i=0;i<60;i++){const s=i%2?1:-1;D.add(place(kigi(1.3+r()*.7,['#5a743c','#688446','#4e6634'][i%3]),s*(W/2+.9+r()*6),0,-H/2-3+r()*13,r()*6));}for(let i=0;i<22;i++)D.add(place(kigi(1.4+r()*.7,['#5a743c','#688446','#4e6634'][i%3]),(r()*2-1)*10,0,-H/2-3-r()*4,r()*6));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);
  if(c==='A')D.add(place(dote(1),p.x,0,p.z));
  if(c==='Q'){D.add(place(dote(1),p.x,.0,p.z));D.add(place(kisaku(.98),p.x,p.y,p.z+.3,0,1.1));for(let i=0;i<5;i++)segM(D,[p.x-.4+i*.2,.1,p.z+.55],[p.x-.4+i*.2,.62,p.z+.86],.05,.012,['#a88860','#96764e'][i%2]);}
  if(c==='P'&&r()<.5)for(let k=0;k<3;k++){const m=mesh(cone(.018,.13,4),M(k%2?'#a4aa5a':'#828c48'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false);D.add(m);}
  if(c==='o')for(let k=0;k<7;k++){const m=mesh(cone(.016,.3+r()*.16,4),M(['#8a9a4a','#a09a5a'][k%2]),p.x+(r()-.5)*.8,p.y+.15,p.z+(r()-.5)*.8,false);m.rotation.z=(r()-.5)*.3;D.add(m);}}
 for(let x=1;x<7;x++)D.add(place(kisaku(.98),wp(x,0).x,wp(x,0).y,wp(x,0).z-.46));const b=baked('bokaza',()=>D);np(b);g.add(b);
 for(const [x,z,q,h] of [[-13,-28,9,3],[0,-32,11,3.4],[12,-28,9,3]])hillAt(g,x,z,q*1.4,h*.7,'#8a9660',.5);
 for(const [x,z,c] of [[-1.9,1.0,'#a8352c'],[.2,1.3,'#c8a040'],[2.2,1.0,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.8,0,H/2+.4,0,1.3);}
