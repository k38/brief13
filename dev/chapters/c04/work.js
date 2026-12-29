/* 長い包囲：季節ごとに、4つの中から2つえらぶ。食べ物・兵の元気・町の囲みの、3つの目もりがどれも0にならなければ、つぎの季節へ */
const KK={v:null};
const KKS={
 A:{sc:'aki',n:'秋',mon:'10月〜12月',loss:[-3,-2,-1],tx:'包囲が始まった。兵は何千人もいる。毎日、たくさんの食べ物がいる。町には、夜になると、川から小舟が入っているようだ。',end:'木の葉が落ち、つめたい雨が降りはじめた。兵たちは、たくさん食べ、少しずつ、つかれてきた。',
  O:[{k:'tuna',n:'川に、綱と舟をならべる',d:[0,-1,3],t:'川に、綱でつないだ舟を、ずらりとならべた。町へ入る小舟は、もう通れない。',i:'<path d="M0 44 H100" stroke="#6aa0b8" stroke-width="22"/><path d="M8 40 H92" stroke="#e0cc90" stroke-width="2.4"/>'+[22,50,78].map(x=>`<path d="M${x-11} 40 q11 12 22 0z" fill="#8a5a34"/>`).join('')},
   {k:'mura',n:'近くの村から、食べ物を取り上げる',d:[4,0,-3],t:'食べ物は、たくさん集まった。けれども、村の人たちは、おこって、夜のあいだに、町へ食べ物を運ぶようになった。',i:'<path d="M20 50 V34 L34 22 L48 34 V50Z" fill="#c8a878"/><path d="M16 35 L34 19 L52 35" stroke="#7a4a2a" stroke-width="4" fill="none"/><path d="M58 44 h26 M76 36 l9 8 l-9 8" stroke="#e8dcc0" stroke-width="4" fill="none"/>'},
   {k:'kai',n:'近くの村から、お金をはらって買う',d:[3,0,0],t:'お金をはらうと聞いて、村の人たちが、麦やチーズを運んできた。道ばたに、小さな市場までできた。',i:'<circle cx="32" cy="36" r="13" fill="#e8c04a" stroke="#8a6420" stroke-width="2.4"/><path d="M60 50 q-6 -20 10 -24 q16 4 10 24z" fill="#c8a468" stroke="#7a5a30" stroke-width="2"/>'},
   {k:'seme',n:'はしごをかけて、城壁を攻める',d:[0,-3,0],t:'はしごは、短すぎた。上から、石や、あつい湯が降ってくる。何十人もけがをして、もどってきた。',i:'<path d="M56 10 H96 V60 H56Z" fill="#a8a090"/><path d="M20 58 L58 14 M30 62 L66 20" stroke="#b08a50" stroke-width="3.4"/><path d="M29 50 l9 6 M38 39 l9 6 M47 28 l9 6" stroke="#b08a50" stroke-width="3"/>'}]},
 F:{sc:'fuyu',n:'冬',mon:'1月〜2月',loss:[-3,-3,-1],tx:'雨と雪で、陣は、どろだらけ。天幕の中まで、水がしみてくる。せきをする兵が、ふえてきた。',end:'夜明けの寒さが、少しずつ、やわらいできた。アルプスの雪が、朝日で光っている。',
  O:[{k:'koya',n:'天幕を、木の小屋に建てかえる',d:[0,4,0],t:'森から木を切って、小屋をならべた。床に、わらをしき、火をたく。陣は、まるで小さな町のようになった。',i:'<path d="M26 54 V34 H74 V54Z" fill="#8a6844"/><path d="M18 36 L50 14 L82 36Z" fill="#b09a5c"/><path d="M44 54 V42 h12 v12z" fill="#2a1c12"/>'},
   {k:'kaesi',n:'兵の半分を、国へ帰す',d:[3,1,-4],t:'食べ物は、ずっと楽になった。けれども、見はりが足りない。夜になると、町から人が出入りしはじめた。',i:'<path d="M12 40 H64 M52 30 l14 10 l-14 10" stroke="#e8dcc0" stroke-width="5" fill="none"/>'+[76,86].map(x=>`<circle cx="${x}" cy="28" r="4.4" fill="#aab2ba"/><path d="M${x-4} 34 h8 v16 h-8z" fill="#a8352c"/>`).join('')},
   {k:'nig',n:'国から、荷車の列を呼ぶ',d:[4,-1,0],t:'荷車は、雪の峠で何日も止まった。それでも、半分は、とどいた。塩づけの肉と、麦のふくろが、山になった。',i:'<path d="M20 40 h44 v-10 q-22 -16 -44 0z" fill="#f0e8d4"/><path d="M18 40 h48 v6 h-48z" fill="#8a5a34"/><circle cx="30" cy="50" r="7" fill="#5a3c22"/><circle cx="56" cy="50" r="7" fill="#5a3c22"/>'},
   {k:'asobi',n:'力くらべや、歌の夜をひらく',d:[-1,2,0],t:'組み合いの勝ちぬき戦に、陣じゅうが、わきたった。夜は、火のまわりで、ふるさとの歌を歌った。',i:'<circle cx="38" cy="22" r="6" fill="#e2b48c"/><circle cx="62" cy="22" r="6" fill="#e2b48c"/><path d="M36 30 L50 40 L64 30 M36 30 L32 56 M64 30 L68 56" stroke="#e8dcc0" stroke-width="5" fill="none"/>'}]},
 H:{sc:'haru',n:'春',mon:'3月〜5月',loss:[-3,-2,-1],tx:'草が、のびてきた。もう、半年になる。兵たちは、ふるさとの畑を思い出して、ため息をついている。「いつ、帰れるんだろう」。',end:'陣のまわりに、花がさいた。町の壁の中は、しんと、しずかである。',
  O:[{k:'kazoku',n:'兵の家族を、陣に呼ぶ',d:[-1,4,0],t:'妻や子どもたちが、荷物をせおってやって来た。王妃も来ているのだ、だれも文句は言わない。陣に、わらい声がもどった。',i:'<circle cx="34" cy="22" r="6" fill="#e2b48c"/><path d="M26 30 h16 l4 26 h-24z" fill="#3a6a7a"/><circle cx="66" cy="22" r="6" fill="#e2b48c"/><path d="M58 30 h16 v26 h-16z" fill="#a8352c"/><circle cx="50" cy="38" r="4.6" fill="#e2b48c"/><path d="M45 44 h10 v12 h-10z" fill="#c89a4a"/>'},
   {k:'mihari',n:'見はりのやぐらを、建てる',d:[0,-1,3],t:'川と道を見おろす、高いやぐらを建てた。夜も、かわるがわる、町を見はる。ねずみ一ぴき、通さない。',i:'<path d="M34 58 L40 24 M66 58 L60 24 M36 46 L62 34 M64 46 L38 34" stroke="#8a6640" stroke-width="3.4"/><path d="M30 14 h40 v10 h-40z" fill="#a07a50"/>'},
   {k:'hatake',n:'陣のそばに、畑を作る',d:[3,1,0],t:'農民の兵たちは、土をさわると、急に元気になった。早くそだつ豆や青菜が、もう、食べられる。',i:'<path d="M10 56 H90 M14 46 H86" stroke="#6a4e34" stroke-width="7"/>'+[24,42,60,78].map(x=>`<path d="M${x} 44 v-16 M${x} 34 q-8 -2 -9 -9 M${x} 32 q8 -2 9 -9" stroke="#8aac50" stroke-width="3" fill="none"/>`).join('')},
   {k:'uwasa',n:'「来週には帰れる」と言う',d:[0,-3,0],t:'兵たちは、大よろこびした。……でも、来週になっても、町は落ちない。「王さまは、うそをついた」。陣は、すっかり暗くなった。',i:'<path d="M20 14 h60 q8 0 8 8 v16 q0 8 -8 8 h-34 l-12 12 v-12 h-14 q-8 0 -8 -8 v-16 q0 -8 8 -8z" fill="#f4ecd8"/><path d="M34 30 h4 M50 30 h4 M66 30 h4" stroke="#5a4a3a" stroke-width="6" stroke-linecap="round"/>'}]}};
const KKN=['食べ物','兵の元気','町の囲み'],KKC=['#e0b040','#5ac878','#6ab4f0'];
const kkM=(v,o)=>`<div style="display:grid;gap:4px;margin:4px 0 8px">${v.map((a,i)=>{const b=o?o[i]:a,d=a-b;return `<div style="display:grid;grid-template-columns:5.2em 1fr 2.6em;gap:8px;align-items:center;font-size:13px"><span>${KKN[i]}</span><span style="display:block;height:11px;border-radius:6px;background:#0006;overflow:hidden"><i style="display:block;height:100%;width:${Math.max(0,a)*10}%;background:${a<=2?'#e8604a':KKC[i]};transition:width .5s"></i></span><b style="color:${d>0?'#8ae08a':d<0?'#ff9a86':'#c8c0ac'}">${d>0?'+'+d:d<0?d:''}</b></div>`;}).join('')}</div>`;
async function kakoW(id){
 const K=KKS[id];show('jin',K.sc);const A=SC.jin.api;if(id==='A'||!KK.v){KK.v=[5,5,4];A.reset();}const W=$('#wk');W.classList.add('on');const D=`<div class="wkday">${K.n}　${K.mon}</div>`,add=(v,d)=>v.map((a,i)=>Math.max(0,Math.min(10,a+d[i])));
 const s0=KK.v.map(a=>Math.max(a,3)),on0=new Set(A.on);
 for(;;){let v=s0.slice(),used=[],bad=-1;
  for(let n=0;n<2&&bad<0;n++){const O=K.O.filter(o=>!used.includes(o.k));wkSet(`${D}${n?'':`<p>${K.tx}</p>`}<b class="t">${n?'もう1つ、えらぼう':'どうする？（2つ、えらべる）'}</b>${kkM(v)}<div class="opts" style="flex-wrap:wrap">${O.map(o=>`<button class="opt" style="flex:1 1 42%" data-v="${o.k}"><svg viewBox="0 0 100 70" style="max-height:44px"><rect width="100" height="70" fill="#3a4468"/>${o.i}</svg>${o.n}</button>`).join('')}</div>`);
   const c=await wkWait('.opt'),o=K.O.find(q=>q.k===c);used.push(c);const b=v;v=add(v,o.d);wkSet(`${D}<p class="ok" style="opacity:.9">……</p>`);await A.go(c);wkSet(`${D}<b class="t">${o.n}</b><p>${o.t}</p>${kkM(v,b)}<button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');bad=v.indexOf(0);}
  if(bad<0){const b=v;v=add(v,K.loss);wkSet(`${D}<b class="t">${K.n}が、すぎていく</b><p>${K.end}</p>${kkM(v,b)}<button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');bad=v.indexOf(0);}
  if(bad<0){KK.v=v;break;}
  wkFx('陣がもたない…',false);wkSet(`${D}<p class="ng">${['食べ物が、なくなった。兵たちは、おなかをすかせて、国へ帰りはじめた。','兵たちの心が、折れてしまった。夜のうちに、陣をぬけ出す者が、あとをたたない。','町へ、食べ物が、どんどん運びこまれている。これでは、何年かこんでも、終わらない。'][bad]}</p><button class="wkgo" data-v="1">この季節を、やり直す</button>`);await wkWait('button');A.on.clear();on0.forEach(q=>A.on.add(q));show('jin',K.sc);SC.jin.setVariant(K.sc);
 }
 if(id==='H'){const m=Math.min(...KK.v),t=KK.v[0]+KK.v[1]+KK.v[2];wkFx('もちこたえた！',true);wkSet(`${D}<b class="t">${t>=13&&m>=3?'みごとな陣だ！':t>=9?'陣は、しっかりもちこたえた':'ぎりぎり、もちこたえた'}</b><p>半年をこえても、カールの軍は、くずれなかった。長い包囲は、力くらべではなく、くらしくらべでもあった。</p>${kkM(KK.v)}<button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');}
 W.classList.remove('on');
}
WORKS.kakoA=()=>kakoW('A');WORKS.kakoF=()=>kakoW('F');WORKS.kakoH=()=>kakoW('H');
WORKS.jujika4=async function(){
 show('romo');const W=$('#wk');W.classList.add('on');const D='<div class="wkday">774年 4月2日　ローマの近く</div>',Z=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#b8c088"/><path d="M36 70 L46 0 H54 L64 70Z" fill="#d8c49a"/>${i}</svg>`,J=(x,y)=>`<path d="M${x} ${y} v26 M${x-7} ${y+7} h14" stroke="#f0c84a" stroke-width="3.4"/>`;
 await wkAsk(D,'十字架が、近づいてきた。どうする？','あなたは、強い軍をひきいる王だ。まわりには、よろいを着た騎士たちがいる。むこうからは、教皇の十字架と、枝をふる子どもたち。あなたがカールなら、どうする？',[
  {k:'uma',n:'馬に乗ったまま、どうどうと進む',svg:Z(J(50,6)+KB2D(50,52,0,'#a8352c'))},
  {k:'ok',n:'馬をおりて、歩いて進む',svg:Z(J(50,4)+'<circle cx="50" cy="40" r="4.4" fill="#e2b48c"/><path d="M45 45 h10 v11 h-10z" fill="#a8352c"/><path d="M46 56 l-3 9 M54 56 l3 9" stroke="#5a4a3a" stroke-width="3"/>'+KB2D(80,58,0,'#8a7a5a'))},
  {k:'gun',n:'軍をならべて、強さを見せる',svg:Z(J(50,4)+[16,33,67,84].map(x=>KB2D(x,56,0,'#4a5a7a')).join(''))}],
  {uma:'子どもたちが、少し、こわがってあとずさった。……父ピピンは、教皇をむかえたとき、馬をどうしていただろう？',gun:'歌声が、ぴたりと止まった。ローマの人たちは、つい先日まで、べつの王の軍に、おびえていたのだ。'},'おや……？');
 await wkOk(D,'馬をおりた','カールは馬をおり、騎士たちもそれにならった。そして、教会までの道を、自分の足で歩いた。子どもたちの歌が、いっそう大きくなった。父が教皇の馬を引いて歩いた、あの日のように。','歩いていく');
 show('romo','aruku');wkSet('');W.classList.remove('on');await wait(reduce?200:1800);
};
