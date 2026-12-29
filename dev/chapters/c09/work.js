/* どうすれば、会いに来てくれる？：使い・言葉・しるしを、順にえらぶ。相手の気持ちが目もりに出る */
WORKS.tukai9=async function(){
 show('bar');const W=$('#wk');W.classList.add('on');const D='<div class="wkday">785年 夏　ヴィドゥキントへの使い</div>',Z=i=>`<svg viewBox="0 0 100 70" style="max-height:52px"><rect width="100" height="70" fill="#3a4468"/>${i}</svg>`,H=(x,y,c,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-12" r="6" fill="#e2b48c"/><path d="M-8 14 q0 -19 8 -19 q8 0 8 19z" fill="${c}"/></g>`;
 let v=1;const mt=(a,b)=>`<div style="display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:12px;margin:2px 0 9px"><span style="color:#ff9a86">うたがう</span><span style="position:relative;display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#8a2a22,#6a6a50,#3a8a5a)"><i style="position:absolute;top:-4px;left:calc(${b*10}% - 10px);width:20px;height:20px;border-radius:50%;background:#d8b060;border:2px solid #fff6dc;box-sizing:border-box"></i></span><span style="color:#8ae08a">信じる</span></div>`;
 const Q=[
  {t:'だれを、使いに行かせる？',x:'ヴィドゥキントは、エルベ川の、むこうの森にいる。フランクの王を、少しも信じていない。',O:[
   {k:'gun',n:'将軍と、100人の兵',i:H(24,42,'#6a7480')+H(42,42,'#6a7480')+H(60,42,'#6a7480')+H(78,42,'#a8352c'),d:-1,r:'兵の列を見て、ザクセン人は、森のおくへ、にげてしまった。話をするどころか、「攻めて来た」と、うわさになった。'},
   {k:'kane',n:'金のうでわを持った商人',i:H(32,42,'#8a6a2a')+'<circle cx="66" cy="36" r="13" fill="none" stroke="#f0c84a" stroke-width="6"/>',d:-1,r:'「おれを、金で買えると思ったのか」。うでわは、エルベ川に、投げすてられた。'},
   {k:'ok1',n:'カールの味方になった、ザクセン人',i:H(36,42,'#5a6a7a')+H(62,42,'#7a6a4a')+'<path d="M44 40 h10" stroke="#e2b48c" stroke-width="5" stroke-linecap="round"/>',d:3,r:'同じ言葉を話し、同じ森を知っている人たちだ。ヴィドゥキントは、火のそばにすわらせて、話を聞いた。'}]},
  {t:'何を、伝える？',x:'使いのザクセン人たちが、カールの言葉を待っている。みじかく、ひとことで。',O:[
   {k:'yaku',n:'「来なければ、また村を焼く」',i:'<path d="M26 54 V36 L44 22 L62 36 V54Z" fill="#6a4a2c"/><path d="M52 40 q-8 -12 2 -24 q2 10 10 12 q8 10 -2 20 q-8 2 -10 -8z" fill="#f08a3a"/>',d:-2,r:'「いつもの言葉だ。そう言って、いつも、本当に焼いてきた」。ヴィドゥキントは、立ちあがって、行ってしまった。'},
   {k:'make',n:'「あなたは、もう負けている」',i:H(50,46,'#5a7058')+'<path d="M20 14 h26 M20 22 h18 M56 14 h26" stroke="#e8dcc0" stroke-width="3"/>',d:-1,r:'「負けたかどうかは、おれが決める」。使いは、すぐに、追いかえされた。'},
   {k:'ok2',n:'「来れば、命も、身分も、守る」',i:H(50,44,'#5a7058')+'<path d="M50 6 L78 16 V38 Q78 56 50 66 Q22 56 22 38 V16Z" fill="none" stroke="#8ac8f4" stroke-width="4"/>',d:2,r:'ヴィドゥキントは、だまって、火を見ていた。「……言葉は、よい。だが、ヴェルデンの者たちも、武器をおけば助かると、思っていた」。'}]},
  {t:'約束を、どうやって信じてもらう？',x:'「口だけでは、信じない」。それが、ヴィドゥキントの答えだった。',O:[
   {k:'tega',n:'りっぱな手紙に、王の印をおす',i:'<path d="M26 12 h48 v46 h-48z" fill="#f0e4c4"/><path d="M34 22 h32 M34 30 h32 M34 38 h20" stroke="#6a5a4a" stroke-width="3"/><circle cx="64" cy="48" r="7" fill="#b8302a"/>',d:-1,r:'ヴィドゥキントは、手紙を、うら返して見た。「紙は、よく燃えそうだな」。'},
   {k:'juji',n:'十字架に手をおいて、ちかう',i:'<path d="M50 8 v52 M32 24 h36" stroke="#f0c84a" stroke-width="7"/>',d:-1,r:'「それは、おまえの神だ。おれの神ではない」。ヴィドゥキントは、首をふった。'},
   {k:'ok3',n:'フランクのほうから、人質を出す',i:H(26,42,'#a8352c')+H(44,42,'#4a5a7a')+'<path d="M58 36 h26 M76 28 l9 8 l-9 8" stroke="#f0c84a" stroke-width="5" fill="none"/>',d:4,r:'使いの話を聞いて、森の人たちが、ざわめいた。いままで人質を出すのは、いつも、ザクセンのほうだった。……ヴィドゥキントが、はじめて、顔を上げた。'}]}
 ];let mis=0;
 for(const q of Q){for(;;){SCK='';sCam(.92,0,.03,.05,2.4);wkSet(`${D}<b class="t">${q.t}</b><p>${q.x}</p>${mt(v,v)}<div class="opts">${q.O.map(o=>`<button class="opt" data-v="${o.k}">${Z(o.i)}${o.n}</button>`).join('')}</div>`);const c=await wkWait('.opt'),o=q.O.find(z=>z.k===c),ok=c.startsWith('ok');v=Math.max(ok?1:0,Math.min(10,v+o.d));if(!ok)mis++;else v=Math.max(v,[4,6,10][Q.indexOf(q)]);
   wkSet(`${D}<b class="t">${o.n}</b>${mt(0,v)}<p class="${ok?'ok':'ng'}">${o.r}</p><button class="wkgo" data-v="1">${ok?'つぎへ':'別のやり方を、考える'}</button>`);await wkWait('button');if(ok)break;}}
 wkFx('心が動いた！',true);wkSet(`${D}<b class="t">${mis?'何度も、使いが行き来した':'一度も、まちがえなかった！'}</b><p>力でも、金でも、りっぱな言葉でもなく、<b>自分たちも、同じだけの危険を引き受ける</b>こと。それが、約束のしるしになった。</p><p style="font-size:12.5px;opacity:.85">年代記にも、カールが人質を出したことが書かれている。フランクのほうから出したという記録は、ザクセンとの長い戦いの中で、めずらしい。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');wkSet('');W.classList.remove('on');
};
/* ヴィドゥキントは、そのあと：記録・言い伝え・研究者の考えを、分ける */
WORKS.sono9=async function(){
 show('att','iku');const W=$('#wk');W.classList.add('on');const D='<div class="wkday">歴史のなぞ　ヴィドゥキントの、その後</div>',KI={k:['その時代の記録','#6ab4f0'],d:['あとの時代の言い伝え','#e8a040'],s:['研究者の考え','#8ae08a']};
 const Q=[['カールは、ヴィドゥキントの名づけ親になった。','k','カールの時代に書かれた年代記にある。ただし、年代記によって、くわしさがちがう。'],['こじきのすがたで、カールの陣にしのびこみ、教会で、ふしぎなものを見て、神を信じるようになった。','d','ずっとあとの時代に広まった話。カールの時代の記録には、ない。'],['修道院に入れられて、そこで一生を終えたのではないか。','s','1983年に、歴史学者アルトホフが考えた説。カールは、ほかの国の王や公を、修道院に入れたことがある。ただ、反対する研究者も多い。'],['エンガーという町の教会に、墓がある。','d','中世から、そう言われてきた。りっぱな墓の石は、12世紀のもの。ほねも調べられたが、本人だとは、わからなかった。']];let ok=0;
 wkSet(`${D}<b class="t">このあと、ヴィドゥキントは、どうなったのだろう？</b><p>785年のあとのことを、その時代の人は、何も書きのこしていない。それでも、いろいろな話が、伝わっている。……それぞれ、<b>どんな話なのか</b>、見分けられるかな？</p><button class="wkgo" data-v="1">見分けてみる</button>`);await wkWait('button');
 for(let i=0;i<Q.length;i++){const q=Q[i];wkSet(`${D}<b class="t">${i+1}／${Q.length}</b><p style="background:#f0e4c4;color:#2a2018;border-radius:8px;padding:10px 12px;font-weight:700;line-height:1.6">${q[0]}</p><div style="display:grid;gap:6px">${Object.entries(KI).map(([k,a])=>`<button class="opt" style="padding:9px;font-size:14px;border-left:5px solid ${a[1]}" data-v="${k}">${a[0]}</button>`).join('')}</div>`);
  const c=await wkWait('.opt'),r=c===q[1];if(r)ok++;wkSet(`${D}<b class="t" style="color:${r?'#8ae08a':'#ffb09a'}">${r?'そのとおり！':'じつは……'}</b><p><b style="color:${KI[q[1]][1]}">${KI[q[1]][0]}</b></p><p>${q[2]}</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');}
 if(ok===4)wkFx('ぜんぶ正解！',true);wkSet(`${D}<b class="t">4つのうち、${ok}つ正解</b><p>カールの一生は、くわしく書きのこされた。ヴィドゥキントの一生は、ほとんど、わからない。……のこっている記録は、ほぼすべて、<b>勝ったほうの人たちが、書いたもの</b>だからだ。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');wkSet('');W.classList.remove('on');
};
