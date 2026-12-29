/* 絵：雪の道を上から見た図 */
const YU2D=i=>`<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="#dfe7ec"/><path d="M0 52 Q30 44 50 46 T100 34" stroke="#c0b6a0" stroke-width="13" fill="none"/>${i}</svg>`,KU2D=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-11" y="-8" width="22" height="9" fill="#8a5a34"/><path d="M-10 -8 Q0 -20 10 -8Z" fill="#f0e8d4" stroke="#a89878" stroke-width="1"/><circle cx="-6" cy="3" r="4.4" fill="#5a3c22"/><circle cx="6" cy="3" r="4.4" fill="#5a3c22"/></g>`,YM2D=(x,y,s=1)=>`<path d="M${x-10*s} ${y} Q${x-6*s} ${y-11*s} ${x} ${y-9*s} Q${x+8*s} ${y-12*s} ${x+11*s} ${y}Z" fill="#fff" stroke="#b8c6d0" stroke-width="1.2"/>`;
WORKS.mukae=async function(){
 show('yuki','work');const A=SC.yuki.api;A.reset();const W=$('#wk');W.classList.add('on');const D=t=>`<div class="wkday">雪の道${t?'　'+t:''}</div>`;
 await wkAsk(D(),'教皇の一行を、どうする？','教皇の車が、雪にはまって動けない。山をこえてきた人たちは、つかれて、ふるえている。王の館までは、まだ何日もかかる。あなたがカールなら、どうする？',[
  {k:'yobu',n:'いそいで館へもどり、父に知らせる',svg:YU2D(KU2D(74,42)+YM2D(58,48)+KB2D(26,46,0,'#a8352c')+'<path d="M17 38 H4 l5 -5 M4 38 l5 5" stroke="#a8352c" stroke-width="2.6" fill="none"/>')},
  {k:'ok',n:'まず火をたいて休んでもらい、みんなで雪をどける',svg:YU2D(KU2D(76,42)+HI2D(52,30)+YM2D(24,40,.8)+YM2D(24,62,.8)+'<path d="M40 60 V46 M36 60 h8 v5 h-8z" stroke="#7a5230" stroke-width="2.4" fill="#a8845a"/>')},
  {k:'hiku',n:'車に馬をたくさんつないで、力まかせに引く',svg:YU2D(KU2D(76,40)+YM2D(60,46)+KB2D(42,46,0,'#a8352c')+KB2D(24,49,0,'#4a5a7a')+'<path d="M50 42 L64 38" stroke="#6a5230" stroke-width="2"/>')}],
  {yobu:'館までは、馬でも何日もかかる。そのあいだ、この寒さの中で待たせることになってしまう。',hiku:'車輪は、ますます深くしずんでいく。馬も人も、つかれきってしまう。引く前に、することがありそうだ。'},'まって！');
 await wkOk(D(),'そうしよう！','「まず、あたたまってください！」。カールの声で、騎士たちが、たき火の用意を始めた。王子も、大きな木のシャベルを持って、雪の中へ入っていく。','はじめる');
 const PL=['火をおこす','雪をどける','車をおす'];for(let i=0;i<3;i++){let ok=false;while(!ok){
   ok=await wkGauge(D(PL[i]),['風がやんだときに、火をつける。印が緑の所に来たら、いまだ！','車輪の前に、雪がつもっている。力をこめて、すくい上げよう。','さあ、道があいた。みんなで車のうしろに回って、せーので、おす！'][i],2.2+i*.35,['つけ！','どける！','おせ！'][i],[['ボッ！','ザクッ！','ゴトンッ！'][i],'あと少し…']);await A.go(i,ok);
   if(!ok){wkSet(`${D(PL[i])}<p class="ng">つめたい風が、ふきつけてきた。手に息をかけて……もう一度！</p>`);await wait(1000);}else await wait(300);}}
 wkSet(`${D()}<b class="t">車が、動きだした！</b><p>雪まみれの王子を見て、つかれていた人たちが、はじめてわらった。馬にのりかえた教皇が、カールの前で、足をとめた。</p><button class="wkgo" data-v="1">つぎへ</button>`);await wkWait('button');W.classList.remove('on');
};
const HI2D=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-9 10 L9 4 M-9 4 L9 10" stroke="#7a5a38" stroke-width="3"/><path d="M-7 5 Q-6 -5 0 -13 Q6 -5 7 5Z" fill="#ff9a3a"/><path d="M-3.4 5 Q-2 -3 0 -7 Q2 -3 3.4 5Z" fill="#ffe08a"/></g>`;
