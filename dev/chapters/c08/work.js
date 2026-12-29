/* なぜ、戦いは終わらないのか：カードを開いて考える。答えは1つではない */
WORKS.naze8=async function(){
 show('yak','alk8');const W=$('#wk');W.classList.add('on');const D='<div class="wkday">783年 冬　先生と考える</div>',I=s=>`<svg viewBox="0 0 60 44" style="width:52px;height:38px;flex:none;border-radius:6px;background:#1a1830">${s}</svg>`,hito=(x,c,y=0)=>`<circle cx="${x}" cy="${15+y}" r="5" fill="#e2b48c"/><path d="M${x-7} ${36+y} q0 -15 7 -15 q7 0 7 15z" fill="${c}"/>`;
 const Q=[
  ['w','ヴィドゥキントが、つかまらないから',I(hito(30,'#5a7058')+'<path d="M48 10 l6 6 l-6 6 M40 16 h13" stroke="#f0c84a" stroke-width="2.5" fill="none"/>'),'人びとを集める力は、たしかに大きい。でも、783年の戦いの記録に、ヴィドゥキントの名は出てこない。かれがいなくても、人びとは立ちあがった。'],
  ['b','罰が、きびしすぎたから',I('<path d="M30 6 v26 M18 12 h24 M12 24 l6 -12 l6 12z M36 24 l6 -12 l6 12z M22 34 h16" stroke="#e8a060" stroke-width="2.4" fill="none"/>'),'ヴェルデンのあと、反乱は、ザクセンじゅうに広がった。家族や友だちを失った人が、武器を取ったのだろう。'],
  ['o','ザクセンに、王がいないから',I(hito(14,'#5a6a7a')+hito(30,'#7a6a4a')+hito(46,'#3f6a80')),'ザクセンは、たくさんの土地に分かれ、それぞれに、おさがいた。ひとりが約束しても、ほかの人は、約束したことにならない。'],
  ['k','信じる神と、決まりを、いちどに変えさせたから',I('<path d="M20 6 v30 M11 15 h18" stroke="#f0e0b0" stroke-width="4"/><path d="M38 8 h14 v28 h-14z M41 14 h8 M41 20 h8 M41 26 h8" stroke="#c8b48a" stroke-width="2" fill="none"/>'),'「洗礼をこばむ者は、死刑」という決まりまで作られた。取れたものの10分の1を、教会におさめる決まりもあった。くらしの、すべてが変わってしまう。'],
  ['m','毎年、勝つと、すぐ帰ってしまうから',I('<path d="M6 30 q12 -14 24 0 t24 0" stroke="#8ab4d8" stroke-width="2.5" fill="none"/><path d="M44 10 h-26 M24 4 l-7 6 l7 6" stroke="#f0c84a" stroke-width="2.8" fill="none"/>'),'夏に来て、勝って、秋には帰る。カールがいなくなると、また立ちあがる。……それなら、帰らずに、ザクセンで冬をこしたら、どうなるだろう？']
 ],S=new Set();
 for(;;){wkSet(`${D}<b class="t">なぜ、戦いは終わらないのだろう？</b><p>気になるカードを、開いてみよう。（${S.size<3?`あと${3-S.size}まい`:'ぜんぶ見ても、先へ進んでもよい'}）</p><div style="display:grid;gap:6px;margin-bottom:8px">${Q.map(q=>`<button class="opt" style="display:flex;align-items:center;gap:9px;text-align:left;padding:5px 9px;font-size:13px;${S.has(q[0])?'border-color:#f0c84a;opacity:.8':''}" data-v="${q[0]}">${q[2]}<span>${q[1]}</span></button>`).join('')}</div>${S.size>=3?'<button class="wkgo" data-v="go">考えをまとめる</button>':''}`);
  const v=await wkWait('button');if(v==='go')break;const q=Q.find(o=>o[0]===v);S.add(v);wkSet(`${D}<b class="t">${q[1]}</b><p>${q[3]}</p><button class="wkgo" data-v="1">もどる</button>`);await wkWait('button');}
 wkSet(`${D}<b class="t">いちばん大きいわけは、どれだと思う？</b><p>正解は、ありません。自分の考えで、えらんでみよう。</p><div style="display:grid;gap:6px">${Q.map(q=>`<button class="opt" style="text-align:left;padding:8px 10px;font-size:13px" data-v="${q[0]}">${q[1]}</button>`).join('')}</div>`);
 const v=await wkWait('.opt'),q=Q.find(o=>o[0]===v);wkSet(`${D}<b class="t">「${q[1]}」</b><p>${{w:'では、その人と、戦うのではなく、話をしたら、どうなるだろう。',b:'では、こわがらせるかわりに、何をすれば、武器をおいてもらえるだろう。',o:'では、みんなが「あの人が言うなら」と思える人は、だれだろう。',k:'では、相手が、自分から「変わってもよい」と思うのは、どんなときだろう。',m:'では、ずっとそばにいて、カールは、何をすればよいだろう。'}[v]}</p><p>歴史の研究者も、いくつものわけが、重なっていたと考えている。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');wkSet('');W.classList.remove('on');
};
