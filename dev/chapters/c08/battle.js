/* ---------- 第8章 ハーゼ川：味方を待ってから、いっしょに攻める。はさみうち（向かいあう2マスに味方）で 攻+3 ---------- */
const MAPHA=['RRRrrRRR','PPPPPPPP','PPFPPFPP','PPPPPPPP','PPPPPPPP','oPPPPPPo','FPPPPPPF','PPPPPPPP','PPPPPPPP','PPPPPPPP'];
function mkUnitsHA(){
 const R=o=>bu(Object.assign({side:'r'},o)),E=o=>bu(Object.assign({side:'e',ban:null},o)),N=(id,x,y,sk,o={})=>E(Object.assign({id,name:'ザクセンの兵',sk,x,y,mhp:22,atk:8,def:4,mov:4,mode:'wait'},o));
 const a=[R({id:'hero',ld:1,cav:1,name:'カール',sk:'kark',col:'white',deco:1,ban:'ka',x:3,y:9,mhp:34,atk:9,def:5,mov:5}),R({id:'be',name:'ベルンハルト',sk:'berk',big:1,x:4,y:8,mhp:29,atk:8,def:5,mov:4}),R({id:'c1',name:'フランクの騎兵',sk:'fr1',cav:1,col:'bay',x:6,y:9,mhp:27,atk:8,def:5,mov:6}),
  R({id:'s1',name:'槍の歩兵',sk:'fs1',x:1,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'s2',name:'槍の歩兵',sk:'fs2',x:3,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'s3',name:'槍の歩兵',sk:'fs1',x:6,y:8,mhp:28,atk:8,def:6,mov:4}),R({id:'x1',name:'弓の兵',sk:'na',x:2,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),R({id:'x2',name:'弓の兵',sk:'na',x:5,y:9,mhp:20,atk:6,def:4,mov:4,pila:6,sling:true}),
  N('a1',2,4,'sx1'),N('a2',3,4,'sx2'),N('a3',4,4,'sx1'),N('a4',5,4,'sx3'),N('a5',6,4,'sx2'),
  N('g1',1,2,'sx2',{mode:'hold'}),N('g2',6,2,'sx1',{mode:'hold'}),
  E({id:'k1',name:'投げ槍の兵',sk:'sx3',x:2,y:5,mhp:16,atk:6,def:3,mov:5,mode:'kite',rng:2,bow:4,bowT:'投げろ！'}),E({id:'k2',name:'投げ槍の兵',sk:'sx3',x:5,y:5,mhp:16,atk:6,def:3,mov:5,mode:'kite',rng:2,bow:4,bowT:'投げろ！'}),
  E({id:'wa',name:'若いおさ',sk:'sxwk',big:1,deco:1,ld:1,ridge:1,x:2,y:1,mhp:28,atk:9,def:4,mov:4,mode:'wait'}),E({id:'ni',name:'西のおさ',sk:'sxnk',big:1,deco:1,ld:1,ridge:1,x:5,y:1,mhp:30,atk:8,def:5,mov:4,mode:'wait'})];
 a.forEach(u=>{u.hp=u.mhp;u.done=false;u.gone=false;});return a;
}
/* 味方が来る前に線（上から6れつめ）より前へ出ると、かこまれる */
async function enemyHA(){
 if(F.turn<3&&!F.dete&&U.some(u=>u.side==='r'&&!u.gone&&u.y<=5)){F.dete=1;await talk(T8A);for(const u of U)if(u.side==='e'&&!u.gone&&'ag'.includes(u.id[0])){u.mode='atk';u.atk+=2;pop(u,'かこめ！','r');}await wait(500);}
}
async function turnHA(){const t=F.turn;S.busy=true;
 if(t===3){const R=(o,alt)=>spawnU(bu(Object.assign({side:'r',popT:'かけつけた！'},o)),alt);
  R({id:'te',name:'テオデリヒ',sk:'teok',cav:1,big:1,col:'chest',x:0,y:4,mhp:30,atk:9,def:5,mov:6},[[0,3],[0,5]]);R({id:'c2',name:'テオデリヒの騎兵',sk:'fr3',cav:1,col:'grey',x:0,y:3,mhp:27,atk:8,def:5,mov:6},[[0,2],[0,5]]);R({id:'c3',name:'テオデリヒの騎兵',sk:'fr1',cav:1,col:'dun',x:1,y:3,mhp:27,atk:8,def:5,mov:6},[[1,4],[0,2]]);R({id:'s4',name:'槍の歩兵',sk:'fs2',x:0,y:5,mhp:28,atk:8,def:6,mov:4},[[0,6],[1,5]]);
  await wait(500);await talk(T8B);for(const u of U)if(u.side==='e'&&!u.gone&&u.id[0]==='a')u.mode='hold';}
 if(t===7)await talk(T8C);if(t>=7&&t<=21&&t%2)for(const [x,i] of [[3,0],[4,1]])spawnU({id:'z'+t+i,name:'川むこうの兵',sk:i?'sx3':'sx2',side:'e',ban:null,x,y:0,mhp:20,atk:t>=11?11:8,def:4,mov:4,pila:0,mode:'atk',popT:'川をわたって来た！'},i?[[4,1],[6,1],[7,1]]:[[3,1],[1,1],[0,1]]);
 if(t===10)for(const u of U)if(u.side==='e'&&!u.gone){u.mode='atk';pop(u,'おし返せ！','r');}
 S.busy=false;render();}
function decorHA(g){const np=o=>o.traverse(q=>q.userData.noPick=1),ad=(o,x,y,z,r=0,s=1)=>{place(o,x,y,z,r,s);np(o);g.add(o);return o;};Object.values(STK).forEach(o=>{o.visible=false;});const D=new THREE.Group(),r=RN(9881);
 for(let i=0;i<50;i++){const s=i%2?1:-1;D.add(place(kigi(1.3+r()*.7,['#5a783e','#688648','#4e6a38'][i%3]),s*(W/2+1.0+r()*6),0,-H/2+2+r()*9,r()*6));}for(let i=0;i<24;i++)D.add(place(kigi(1.4+r()*.7,['#56743e','#648248','#4b6638'][i%3]),(r()*2-1)*10,0,-H/2-1.2-r()*4,r()*6));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=MAP[y][x],p=wp(x,y);if(c==='P'&&r()<.55)for(let k=0;k<3;k++){D.add(mesh(cone(.018,.13,4),M(k%2?'#a8ae60':'#848e4a'),p.x+(r()-.5)*.84,p.y+.06,p.z+(r()-.5)*.84,false));}if(c==='o')for(let k=0;k<7;k++){const m=mesh(cone(.016,.3+r()*.16,4),M(['#8a9a4a','#a09a5a'][k%2]),p.x+(r()-.5)*.8,p.y+.15,p.z+(r()-.5)*.8,false);m.rotation.z=(r()-.5)*.3;D.add(m);}}
 const b=baked('hakaza',()=>D);np(b);g.add(b);
 kawaBan(g,-5,-4,['#31618a','#2c5878'],{isi:1,gc:'#8f9c58',sd:9883});
 for(const [x,z,q,h] of [[-13,-28,9,3],[0,-32,11,3.4],[12,-28,9,3]])hillAt(g,x,z,q*1.4,h*.7,'#8a9a68',.5);
 for(const [x,z,c] of [[-1.9,1.0,'#a8352c'],[.2,1.3,'#c8a040'],[2.2,1.0,'#2a4a86']])ad(tento('#d8ccb0',c),x,0,H/2+z+.3,0,.85);ad(hata('ka'),-.8,0,H/2+.4,0,1.3);}
