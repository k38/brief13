/* ---------- 第12章（1つめ） アヴァールの「輪」：二重の土の壁。門は互いちがい。もう1つの門には、戦うかまよっている兵がいる ---------- */
const MAPWA=['QIIIIIIQ','QIIIIIIQ','QPPPPPPQ','QQPQQQPQ','QPPPPPPQ','QPPPPPPQ','QPQQQPQQ','PPPPPPPP','PPPPPPPP','PPPPPPPP'];
function mkUnitsWA(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),K=(id,x,y,sk,col)=>R({id,name:'フリウリの騎兵',sk,cav:1,col,x,y,mhp:27,atk:8,def:5,mov:6}),J=(id,x,y,sk,n)=>R({id,name:n||'槍の歩兵',sk,x,y,mhp:28,atk:8,def:6,mov:4}),X=(id,x,y)=>R({id,name:'弓の兵',sk:'na',x,y,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  N=(id,x,y,sk,o={})=>E(Object.assign({id,name:'輪を守る兵',sk,x,y,mhp:18,atk:7,def:4,mov:4,mode:'hold'},o)),V=(id,x,y,col)=>E({id,name:'馬の弓兵',sk:'avh',cav:1,col,x,y,mhp:16,atk:6,def:3,mov:6,mode:'kite',rng:2,bow:4}),Y=(id,x,y,sk)=>E({id,name:'まよっている兵',sk,x,y,mhp:20,atk:7,def:5,mov:4,mode:'mayou'});
 const a=[R({id:'hero',ld:1,cav:1,name:'エーリヒ',sk:'erik',col:'chest',deco:1,ban:'ka',x:4,y:9,mhp:32,atk:9,def:5,mov:6}),R({id:'vo',name:'ヴォイニミール',sk:'voik',big:1,x:2,y:8,mhp:30,atk:9,def:5,mov:5}),K('c1',5,8,'fr1','bay'),K('c2',6,9,'fr3','grey'),J('s1',4,8,'fs1'),J('s2',6,8,'fs2'),J('v1',1,8,'vs1','ヴォイニミールの兵'),J('v2',1,9,'vs1','ヴォイニミールの兵'),X('x1',3,9),X('x2',5,9),
  N('g1',5,6,'av1',{mode:'wait'}),N('g2',5,4,'av2'),V('k1',3,4,'dun'),V('k2',4,5,'grey'),Y('m1',1,6,'av2'),Y('m2',6,3,'av1'),N('g3',2,3,'av1',{mode:'wait'}),N('g4',1,2,'av2'),N('g5',5,1,'av1'),
  E({id:'q1',name:'弓の兵',sk:'avh',x:3,y:2,mhp:14,atk:6,def:3,mov:3,mode:'snipe',rng:3,bow:3,bowT:'射て！'}),
  E({id:'ki',name:'輪の守り手',sk:'avk',big:1,deco:1,ld:1,ridge:1,x:3,y:0,mhp:26,atk:8,def:4,mov:4,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* まよっている兵：味方がとなりで1ターン待つと、武器をおいて道をあける。攻めると、みんな敵になる */
const mayoi=()=>U.filter(u=>!u.gone&&u.mode==='mayou');
function mayoiOko(){for(const u of mayoi()){u.mode='atk';u.name='おこった兵';pop(u,'やはり、敵か！','r');}F.oko=1;}
async function mayoiOku(u){u.gone=true;pop(u,'武器をおいた','s');const o=u.obj,s=o.position.clone(),d=u.x<4?-1:1,ms=Object.values(o.userData.mc);await wait(reduce?50:500);o.rotation.y=d<0?Math.PI/2:-Math.PI/2;ms.forEach(m=>{m.transparent=true;});await tween(reduce?.05:1,k=>{o.position.x=s.x+d*1.1*k;o.position.z=s.z+.9*k;ms.forEach(m=>m.opacity=1-Math.max(0,k-.4)/.6);});BT.units.remove(o);u.obj=null;u.bar.style.display='none';}
const mayoTag=u=>u.mode==='mayou'?'戦うか、まよっている。となりで1ターン待つと、武器をおく。攻めると、敵になる':'';
async function turnWA(){const t=F.turn;S.busy=true;
 for(const u of mayoi())if(U.some(r=>r.side==='r'&&!r.gone&&md(r,u)===1)){await mayoiOku(u);if(!F.oki){F.oki=1;await talk(TWA1);}}
 if(t===3&&!F.oki&&!F.oko)await talk(TWA2);
 if(t===9)await talk(TWA3);if(t>=9&&t<=23&&t%2)for(const [x,i] of [[0,0],[7,1]])spawnU({id:'w'+t+i,name:'草原の騎馬兵',sk:'avh',cav:1,col:i?'bay':'dun',side:'e',ban:null,x,y:8,mhp:20,atk:t>=13?13:8,def:4,mov:6,pila:0,mode:'atk',popT:'草原から来た！'},i?[[7,7],[7,9],[6,7]]:[[0,7],[0,9],[1,7]]);
 if(t===11)for(const u of U)if(u.side==='e'&&!u.gone&&u.mode!=='mayou'){u.mode='atk';pop(u,'おし返せ！','r');}
 S.busy=false;render();}
/* 輪の土の壁：前に丸太、上に短いさく。w=長さ */
const waKabe=(w=1,h=.62)=>baked('waK'+w+h,()=>{const g=new THREE.Group(),r=RN(12301+Math.round(w*50)),n=Math.round(w/.125),D=['#8a7650','#7c6a48','#94805a'];for(let i=0;i<5;i++){const y=h*(i+.5)/5,d=.92-.42*(i/5);bx(g,w,h/5+.004,d,D[i%3],0,y,0);}for(let i=0;i<n;i++){const x=-w/2+(i+.5)*w/n;cy(g,.055,.06,h*.96+r()*.05,['#7a5a38','#6c4e30','#866440'][i%3],x,h*.48,.45-.0,-.12,0,0,6);cy(g,.032,.036,.34+r()*.05,['#8a6844','#7a5a3a'][i%2],x,h+.15,.12,0,0,0,5);const m=mesh(cone(.034,.09,5),M('#a08058'),x,h+.36,.12);g.add(m);}bx(g,w,.045,.05,'#5e4329',0,h+.2,.17);for(let i=0;i<n*.8;i++){const m=mesh(cone(.02,.12+r()*.08,4),M(['#8a9450','#9aa05a'][i%2]),(r()-.5)*w,h+.05,-.1-r()*.25,false);g.add(m);}return g;});
function decorWA(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const D=new THREE.Group(),r=RN(12311),A=(o,x,y,z,q=0,s=1)=>D.add(place(o,x,y,z,q,s));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='Q'){const side=(x===0||x===7)&&y!==3&&y!==6;A(waKabe(1),p.x,0,p.z,side?(x?Math.PI/2:-Math.PI/2):0);}if(c==='P'&&r()<.5)for(let k=0;k<3;k++)D.add(mesh(cone(.018,.13,4),M(k%2?'#b0ac5c':'#8a8e48'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false));}
 /* 門の柱 */for(const [x,y] of [[1,6],[5,6],[2,3],[6,3]]){const p=wp(x,y);for(const s of [-1,1]){cy(D,.085,.1,1.25,'#5e4329',p.x+s*.5,.62,p.z+.3,0,0,0,8);sp(D,.09,'#c8a040',p.x+s*.5,1.28,p.z+.3);}}
 /* 盤の外へつづく、外の輪：左右へ丸く回りこむ */for(const s of [-1,1])for(let i=0;i<9;i++){const a=.12+i*.17,R0=5.2,x=s*(3.9+Math.sin(a)*R0*.92),z=wp(0,6).z-(1-Math.cos(a))*R0*1.35;if(x*s<4.4)continue;A(waKabe(1),x,0,z,s*Math.min(1.45,a*1.02));}
 /* うしろ：奥の壁と、宿営 */for(let i=0;i<13;i++){const x=-7.2+i*1.2;A(waKabe(1.2,.7),x,0,-H/2-6.2-Math.cos(x*.2)*.9);}
 for(const [x,z,c,b,k] of [[-2.6,-1.5,'#e2d8c0','#a8462a',.85],[2.5,-1.6,'#d8ccb0','#3a6a8a',.85],[-.05,-2.5,'#eadfbe','#c8a040',1.25],[-4.6,-3.2,'#d8ccb0','#a8462a',.8],[4.7,-3.3,'#e2d8c0','#5a7a4a',.8],[-6.6,-1.4,'#d0c4a8','#3a6a8a',.75],[6.6,-1.6,'#e2d8c0','#a8462a',.75],[-2.2,-4.4,'#d0c4a8','#5a7a4a',.75],[2.4,-4.5,'#d8ccb0','#a8462a',.75]])A(yurtM(c,b),x,0,-H/2+z,(r()-.5)*.5,k);
 for(const [x,z,c] of [[-5.3,2.2,'dun'],[5.4,2.6,'bay'],[-6.2,.9,'grey'],[6.4,1.2,'chest']]){}
 for(let i=0;i<120;i++){const x=(r()<.5?-1:1)*(W/2+.3+r()*5),z=H/2+2-r()*4.2;for(let j=0;j<3;j++){const m=mesh(cone(.018,.18+r()*.24,4),M(['#a8a45c','#8f9450','#b8b06a'][j]),x+(r()-.5)*.2,.1,z+(r()-.5)*.2,false);m.rotation.z=(r()-.5)*.4;D.add(m);}}
 const b=baked('wakaza',()=>D);np(b);g.add(b);
 for(const [x,z,q,h] of [[-13,-30,9,2],[0,-34,12,2.2],[13,-30,9,2]])hillAt(g,x,z,q*1.4,h*.7,'#9aa068',.5);
 for(const [x,z,c] of [[-2.0,1.0,'#a8352c'],[2.0,1.1,'#7a6a9a']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.2,0,H/2+.4,0,1.3);}
