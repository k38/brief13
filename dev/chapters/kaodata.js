/* 立ち絵の顔（12/29 の作り直し）。上の古い絵を、ここで置きかえる。服の色は、場面の人に合わせたまま */
{const V=(a,b)=>kx(Object.assign({},a,b)),paL=(c,s,l='#0002')=>`<path d="M12 170 C18 130 44 114 70 112 C96 114 122 130 128 170Z" fill="${c}"/><path d="M34 122 Q70 152 106 122 L111 130 Q74 162 74 170 H64 Q66 160 29 130Z" fill="${s}" stroke="${l}" stroke-width="1"/>`;
/* カール：大きな丸い目、高い鼻、口ひげ */
const KA={f:'tama',sk:'#efc8a4',e:'maru',ec:'#4a86ac',ek:1.08,b:'hutu',bc:'#7a5428',n:'taka',m:'niko',k:'bowl',hc:'#a87c44',h:'kuti',hgc:'#94692f'},kaB=furaF('#a8352c','#2a4a86');
/* ピピン・カールマン */
const CA={f:'saki',sk:'#ecc29c',e:'hoso',ec:'#6a6a3a',b:'turi',bc:'#5a3a1e',n:'sen',m:'he',k:'wake',hc:'#8a5a30'};
/* ベルンハルト：四角いあご、ふさふさの白いひげ、つぶれた鼻 */
const BE={f:'kaku',sk:'#dcae88',e:'ten',b:'ge',bc:'#c8c2b8',n:'hiro',m:'sen',k:'mizi',hc:'#a8a29a',h:'hoo',ex:['siwa','kizu']};
const HU={f:'hone',sk:'#d8a074',e:'turi',ec:'#6a4a2a',b:'turiF',bc:'#241812',n:'wasi',m:'naname',k:'naka',ku:'bob',hc:'#3a2a1e',h:'ago',ex:['hone']};
/* エギハルト：丸顔、そばかす、まき毛、上を向いた鼻 */
const EG={f:'maru',sk:'#f0c8a0',e:'maru',ec:'#6a7a3a',b:'hoso',bc:'#4a2c18',n:'ue',m:'niko',k:'kuru',hc:'#5a3a22',ex:['soba'],mimi:1};
/* ヴィドゥキント：とがった顔、つりあがった目、長い金髪、編んだ髪 */
const WI={f:'saki',sk:'#ecc29c',e:'turi',ec:'#3f8aa8',ek:1.1,b:'futo',bc:'#a8843c',n:'ore',m:'sen',k:'bara',ku:'long',hc:'#d8b060',body:furaF('#5a7058','#3f3a30','#c8b88a')};
Object.assign(POR,{
 karl:V(KA,{body:kaB}),karl_s:V(KA,{body:kaB,b:'tare',m:'he',e:'tare',ek:1}),karl_k:V(KA,{body:kusS('#a8352c','#2a4a86'),b:'turi',m:'sen',k:'',hat:['hel','#aab2ba']}),
 karl_c:kx({f:'ko',sk:'#f8d6b6',e:'maru',ec:'#4a86ac',ek:1.25,y:5,b:'hutu',bc:'#8a6230',n:'chii',m:'niko',k:'bowl',hc:'#b88c4e',ex:['hoho'],body:koF(humei('#a8352c','#e8c878')),ny:-2}),
 pipin:kx({f:'futo',sk:'#e4b68e',e:'nemu',ec:'#5a6a4a',b:'futo',bc:'#4a3422',n:'dan',m:'sen',k:'ushi',hc:'#7a5a3a',h:'agoM',ex:['hou'],hat:['kan','#f0c84a'],body:nagaF('#6a3a6a','#e8c878')}),
 berta:kx({f:'naga',sk:'#eec6a2',e:'hoso',ec:'#4a7a9a',b:'yama',bc:'#7a5428',n:'taka',m:'atu',k:'onna',hc:'#a87c44',ex:['hou'],hat:['maki','#f0e8d8'],body:humei('#3a6a7a','#e8d8a8')}),
 stef:kx({f:'maru',sk:'#e8be9a',e:'hoso2',b:'tareF',bc:'#d8d2c6',n:'dan',m:'niko',k:'ton',hc:'#d8d2c6',ex:['siwa','hoho'],body:`<path d="M12 170 C18 130 44 114 70 112 C96 114 122 130 128 170Z" fill="#f2ecdd"/><path d="M34 122 Q70 152 106 122 L111 130 Q74 162 74 170 H64 Q66 160 29 130Z" fill="#fffaf0" stroke="#d8ccb0" stroke-width="1"/><path d="M66 150 h8 M70 146 v9 M44 131 l6 5 M50 130 l-5 7 M90 131 l6 5 M96 130 l-6 7" stroke="#2a2422" stroke-width="2.4"/>`}),
 carl:V(CA,{body:furaF('#3f7a4a','#6a4a2a')}),
 carl_c:kx({f:'ko',sk:'#f8d6b6',e:'tare',ec:'#6a6a3a',ek:1.25,y:6,b:'tare',bc:'#7a5024',n:'chii',m:'chii',k:'wake',hc:'#9a6836',ex:['hoho'],body:koF(humei('#3f7a4a','#e8dcc0')),ny:-2}),
 bern:V(BE,{body:kusS('#4a5a6a','#6a4a3a')}),bern_k:V(BE,{body:kusS('#4a5a6a','#6a4a3a'),k:'',hat:['hel','#aab2ba']}),
 hun:V(HU,{body:furaF('#c89a2a','#6a2a4a')}),hun_k:V(HU,{body:kusS('#c89a2a','#6a2a4a'),k:'',ku:'',hat:['helT','#aab2ba']}),
 lup:kx({f:'futo',sk:'#cf9870',e:'nemu',ec:'#4a3a2a',b:'futo',bc:'#2e221a',n:'hiro',m:'hiro',k:'naka',ku:'nami',hc:'#4a3a30',h:'naga',ex:['kuma'],hat:['wa','#e8c04a'],body:nagaF('#5a3a7a','#d8c49a')}),
 ryosi:kx({f:'hoso',sk:'#c89468',e:'hoso2',b:'ge',bc:'#c8c2b4',n:'wasi',m:'niko',hc:'#c8c2b4',h:'ago',ex:['siwa','hone'],hat:['zukin','#5a5236'],body:humei('#6a6240','#8a8058')}),
 taicho:kx({f:'kaku',sk:'#c88e64',e:'turi',ec:'#5a3a22',b:'turiF',bc:'#3a2618',n:'ore',m:'he',hc:'#5a3a22',h:'futoi',ex:['kizu','hone'],hat:['helT','#9aa2a8'],body:kusS('#6a2a4a','#8a6a1e')}),
 kerai:kx({f:'naga',sk:'#e6ba92',e:'ten',b:'mizi',bc:'#5a3a20',n:'sen',m:'chii',k:'mizi',hc:'#7a5230',h:'busho',body:humei('#7a5a44','#5e4432')}),
 mero:kx({f:'hoso',sk:'#ecc6a2',e:'nemu',ec:'#6a8aa0',b:'tare',bc:'#8a6a3a',n:'taka',m:'chii',k:'naka',ku:'long',hc:'#b8925a',h:'kutiN',ex:['kuma'],body:humei('#8a8468','#d8c49a')}),
 oujo:kx({f:'tama',sk:'#eec09a',e:'ooki',ec:'#4a3424',b:'hoso',bc:'#2a1c14',n:'chii',m:'atu',k:'onna',ku:'long',hc:'#3a2a1e',hat:['usuW','#f4ecdc'],body:humei('#d8c088','#8a2a2a'),ue:''}),
 gerb:kx({f:'saki',sk:'#f4d0ac',e:'hoso',ec:'#5a7a3a',ek:1.12,b:'hoso',bc:'#8a4a22',n:'sen',m:'he',k:'onna',hc:'#b05a2c',ex:['soba'],hat:['beru','#d8d0c0'],body:humei('#3f6a4a','#d8c49a')}),
 hild:kx({f:'maru',sk:'#f8d8b8',e:'ooki',ec:'#4a8a74',ek:1.08,b:'hutu',bc:'#a88040',n:'chii',m:'atuN',k:'onna',ku:'ami',hc:'#d0a04c',ex:['hoho'],hat:['usu','#f0e8d8'],body:humei('#a8583a','#e8d8a8'),ue:kxAmi('#d0a04c')}),
 himi:kx({f:'hoso',sk:'#e6b890',e:'tare',ec:'#5a5a3a',b:'tare',bc:'#6a4424',n:'sen',m:'sen',k:'onna',hc:'#8a5a30',ex:['hoku'],hat:['maki','#c8b89a'],body:humei('#6a5a7a','#d8c49a')}),
 ansa:kx({f:'kaku',sk:'#dcae84',e:'nemu',ec:'#4a4a3a',b:'yama',bc:'#4a3828',n:'wasi',m:'he',k:'onna',hc:'#7a6a60',ex:['siwa','hou'],hat:['usu','#efe4cc'],body:humei('#8a6a2a','#e8dcb0'),ku:'bob'}),
 adal:kx({f:'hoso',sk:'#f4d2b0',e:'maru',ec:'#4a7a9a',b:'hutu',bc:'#94703a',n:'ore',m:'he',k:'wake',hc:'#d0a868',ex:['soba'],body:furaF('#4a7a6a','#3a4a5a','#e8dcc0')}),
 wilc:kx({f:'hone',sk:'#e0b48e',e:'hoso',ec:'#6a7a8a',b:'ge',bc:'#a8a29a',n:'taka',m:'sen',k:'usu',hc:'#a8a29a',ex:['siwa','hou','hone'],body:paL('#e4dcc6','#4a5a7a','#3a4860')}),
 rouj:kx({f:'naga',sk:'#cc9a70',e:'nemu',ec:'#8aa0a8',b:'tareF',bc:'#eae6dc',n:'dan',m:'sen',k:'hage',ku:'long',hc:'#e4e0d6',h:'naga',ex:['siwa','kuma'],body:humei('#a8a088','#5a6a7a')}),
 osa:kx({f:'kaku',sk:'#dcaa80',e:'hoso',ec:'#5a7a8a',b:'futo',bc:'#7a5628',n:'dan',m:'sen',k:'mage',hc:'#b8864a',h:'kutiN',ex:['hou'],body:furaF('#5a6a7a','#6a5238','#c8b88a')}),
 toride:kx({f:'futo',sk:'#d49e74',e:'ten',b:'turiF',bc:'#8a4a1e',n:'hiro',m:'he',k:'bara',ku:'bob',hc:'#a85a26',h:'ami',ex:['kizu'],body:kusS('#4a5a6a','#5a4a34')}),
 desi:kx({f:'futo',sk:'#dcaa80',e:'nemu',ec:'#4a3a2a',b:'turi',bc:'#2e2218',n:'wasi',m:'he',k:'naka',ku:'bob',hc:'#4a3a2a',h:'naga',ex:['kuma','siwa'],hat:['kan','#f0c84a'],body:furaF('#3a6a5a','#7a5a2a','#f0c84a')}),
 adelg:kx({f:'hone',sk:'#e0b088',e:'hoso',ec:'#4a3a2a',b:'yama',bc:'#3a2c1c',n:'ore',m:'naname',k:'ushi',ku:'bob',hc:'#5a4630',h:'agoM',body:furaF('#4a7a5a','#8a3a3a','#e8dcb0')}),
 pipk:kx({f:'ko',sk:'#f8d6b6',e:'maru',ec:'#5a6a4a',ek:1.3,y:7,b:'mizi',bc:'#7a5024',n:'chii',m:'chii',k:'mizi',hc:'#a87c44',ex:['hoho'],body:koF(humei('#c89a4a','#e8dcc0')),ny:-3}),
 pip_c:kx({f:'ko',sk:'#f4cea8',e:'tare',ec:'#5a6a4a',ek:1.2,y:5,b:'mizi',bc:'#7a5024',n:'ue',m:'niko',k:'mizi',hc:'#a87c44',ex:['soba'],mimi:1,body:koF(humei('#c89a4a','#e8dcc0')),ny:-2}),
 karj:kx({f:'ko',sk:'#fadcc0',e:'maru',ec:'#4a86ac',ek:1.35,y:7,b:'hoso',bc:'#b08a50',n:'chii',m:'ha',k:'kuru',hc:'#d0a860',ex:['hoho'],body:koF(humei('#a8352c','#e8c878')),ny:-3}),
 hadr:kx({f:'kaku',sk:'#e0b288',e:'maru',ec:'#5a4a2a',b:'futo',bc:'#4a3220',n:'wasi',m:'sen',k:'tonK',hc:'#6a4a30',h:'busho',ex:['hou','wareA'],body:paL('#f4eedf','#a8302a','#7a2018')}),
 petr:kx({f:'saki',sk:'#d4a078',e:'maru',ec:'#4a3424',ek:1.12,b:'tareF',bc:'#2a1c14',n:'ore',m:'he',k:'usu',hc:'#3a2a1e',ex:['kuma'],mimi:1,body:humei('#7a5a3a','#e8dcc0')}),
 egi:V(EG,{body:furaF('#c87a3a','#6a7a3a','#f0e0b0')}),egi_k:V(EG,{body:kusS('#8a3a2a','#6a7a3a'),k:'',b:'hutu',m:'sen',hat:['hel','#aab2ba']}),
 gaku:kx({f:'naga',sk:'#dca880',e:'hoso2',b:'hoso',bc:'#7a5428',n:'taka',m:'ha',k:'naka',ku:'nami',hc:'#b8864a',h:'ago',body:furaF('#7a5a9a','#a8402a','#f0d878')}),
 lbt:kx({f:'kaku',sk:'#cc986c',e:'turi',ec:'#3a2a1e',b:'turiF',bc:'#1e1610',n:'taka',m:'naname',k:'ushi',ku:'bob',hc:'#2e221a',h:'hoo',ex:['hoku'],body:humei('#3a6a5a','#d8b45c')}),
 husa:kx({f:'futo',sk:'#b8845a',e:'hoso',ec:'#3a2414',b:'turiF',bc:'#2a1a12',n:'dan',m:'naname',hc:'#2a1a12',h:'naga',ex:['kuma'],hat:['turb','#a83a2a'],body:humei('#e8dcc0','#a8352c')}),
 basu:kx({f:'maru',sk:'#d8a67c',e:'turi',ec:'#5a4a2a',b:'ge',bc:'#8a857c',n:'wasi',m:'he',k:'onna',hc:'#8a857c',ex:['siwa','hou','hoku'],hat:['maki','#e8e0d0'],body:humei('#7a3a4a','#e8dcc0')}),
 hruo:kx({f:'kaku',sk:'#e8bc94',e:'maru',ec:'#4a7a5a',b:'turi',bc:'#4a2e18',n:'taka',m:'niko',k:'naka',ku:'bob',hc:'#6a4426',h:'busho',ex:['wareA'],body:kusS('#e0d4b0','#7a2a3a')}),
 anse:kx({f:'hone',sk:'#e4b890',e:'nemu',ec:'#5a6a7a',b:'yama',bc:'#4a3a2c',n:'sen',m:'sen',k:'ushi',hc:'#5a4a3a',h:'ago',ex:['hou'],body:furaF('#4a4a7a','#8a6a2a','#e8d8a8')}),
 ludo:kx({f:'ko',sk:'#fbdcc4',e:'toji',b:'',bc:'#d8b88a',n:'chii',m:'chii',y:9,ny:-4,k:'mizi',hc:'#e4c898',ex:['hoho'],body:koF(humei('#f0e8d8','#c8583a'))}),
 utai:kx({f:'saki',sk:'#ecc09a',e:'ooki',ec:'#4a8aa0',b:'hoso',bc:'#a87a38',n:'ore',m:'ha',k:'kuru',hc:'#c89a50',h:'kutiN',body:furaF('#3a6a8a','#c87a3a','#f0d878')}),
 teod:kx({f:'hoso',sk:'#ecc09a',e:'hoso',ec:'#4a7a6a',b:'futo',bc:'#9a6030',n:'ore',m:'sen',k:'ushi',hc:'#b8784a',h:'momi',ex:['kizu'],body:furaF('#5a8a8a','#4a3a5a','#e8dcc0')}),
 ful:kx({f:'naga',sk:'#e4b48c',e:'tare',ec:'#6a5a3a',b:'tare',bc:'#5a3a20',n:'ue',m:'he',k:'ton',hc:'#7a5230',ex:['kuma','hoku'],mimi:1,body:humei('#4a4238','#6a5e4c')}),
 karm:kx({f:'ko',sk:'#f6d0ac',e:'turi',ec:'#6a4a2a',ek:1.2,y:6,ny:-3,b:'mizi',bc:'#6a441e',n:'chii',m:'naname',k:'wake',hc:'#9a6a34',ex:['hoho'],hat:['kan','#f0c84a'],body:koF(humei('#4a6aa0','#e8c878'))}),
 pip7:kx({f:'hoso',sk:'#eec6a0',e:'tare',ec:'#5a6a4a',ek:1.15,y:2,b:'tare',bc:'#7a5024',n:'ore',m:'chii',k:'bara',hc:'#a87c44',ex:['soba'],mimi:1,body:koF(humei('#c89a4a','#e8dcc0'))}),
 alku:kx({f:'futo',sk:'#eec09c',e:'hoso2',b:'yama',bc:'#c8b89a',n:'dan',m:'ha',k:'tonK',hc:'#c8b89a',ex:['hoho','siwa'],body:paL('#e6ddc8','#7a3a2a','#5a2a1e')}),
 adgi:kx({f:'saki',sk:'#eec09a',e:'turi',ec:'#4a3a2a',ek:1.08,b:'yama',bc:'#2a1c14',n:'taka',m:'naname',k:'naka',hc:'#2e2018',h:'kuti',body:furaF('#c8803a','#7a2a3a','#f0e0b0')}),
 sxwo:kx({f:'hone',sk:'#e2b890',e:'tare',ec:'#5a6a4a',b:'tareF',bc:'#7a5030',n:'dan',m:'he',k:'onna',hc:'#8a5a34',ex:['kuma','hoho'],hat:['beru','#c8bc98'],body:humei('#5a6a5a','#c8bc98')}),
 waso:kx({f:'kaku',sk:'#eabb92',e:'maru',ec:'#3a5a4a',b:'turiF',bc:'#4a2a18',n:'ue',m:'atu',k:'bara',hc:'#5a3420',h:'busho',ex:['kizu'],body:furaF('#8a4a3a','#4a4238','#c8b88a')}),
 nisi:kx({f:'futo',sk:'#d8a880',e:'hoso',ec:'#4a4a3a',b:'futo',bc:'#8a8278',n:'wasi',m:'hiro',k:'usu',hc:'#8a8278',h:'agoM',ex:['siwa','hou'],body:furaF('#4a6a4a','#6a5238','#c8b88a')}),
 fast:kx({f:'maru',sk:'#f6d6b8',e:'nemu',ec:'#3a3a5a',ek:1.12,b:'yama',bc:'#2e1e14',n:'sen',m:'chii',k:'onna',hc:'#2e1e14',ex:['hoku'],hat:['beru','#e8d8a0'],body:humei('#3a5a8a','#e8c878')}),
 kars:kx({f:'tama',sk:'#f4cca6',e:'maru',ec:'#4a86ac',ek:1.1,y:2,b:'turi',bc:'#a88040',n:'taka',m:'atu',k:'bowl',hc:'#c8a058',ex:['hoho'],body:furaF('#c84a34','#d8b45c','#f0e8d0')}),
 sxko:kx({f:'maru',sk:'#f2caa4',e:'tare',ec:'#5a8a6a',ek:1.2,y:5,ny:-2,b:'mizi',bc:'#b8964a',n:'ue',m:'he',k:'mizi',hc:'#e0c078',ex:['soba'],mimi:1,body:koF(humei('#6a7a5a','#c8bc98'))}),
 amal:kx({f:'hone',sk:'#e6b690',e:'maru',ec:'#5a5a3a',b:'ge',bc:'#3a3a3e',n:'dan',m:'sen',k:'wake',hc:'#4a4a4e',h:'hooM',body:furaF('#6a7a3a','#8a5a3a','#e8dcc0')}),
 abbi:kx({f:'maru',sk:'#e8b48c',e:'hoso',ec:'#4a7a8a',b:'futo',bc:'#8a4a20',n:'hiro',m:'naname',k:'naka',ku:'ami',hc:'#b06a34',h:'futoi',body:furaF('#7a4a5a','#4a4a3a','#c8b88a')}),
 tass:kx({f:'naga',sk:'#eabd96',e:'tare',ec:'#5a7a8a',ek:.95,b:'tareF',bc:'#6a4e34',n:'taka',m:'he',k:'naka',ku:'nami',hc:'#8a6a4a',h:'kuti',ex:['siwa'],hat:['wa','#e8c04a'],body:nagaF('#2f6a8a','#f0d890')}),
 liut:kx({f:'saki',sk:'#f0cca8',e:'hoso',ec:'#4a3a2a',ek:1.1,b:'turi',bc:'#2e2018',n:'wasi',m:'atu',k:'onna',hc:'#3a2a1e',ex:['hone'],hat:['beru','#e8dcc8'],body:humei('#7a3a5a','#e8c878')}),
 megi:kx({f:'kaku',sk:'#ecc09a',e:'nemu',ec:'#4a5a3a',b:'yama',bc:'#5a3a24',n:'dan',m:'niko',k:'usu',hc:'#6a4a30',ex:['hou'],body:furaF('#8a5a9a','#c8a040','#f0e0b0')}),
 avaa:kx({f:'maru',sk:'#d8a67a',e:'hoso2',b:'turiF',bc:'#241a14',n:'chii',m:'hiro',k:'naka',ku:'ami',hc:'#241a14',h:'naga',body:furaF('#b8862a','#6a2a2a','#e8d8a8')}),
 avab:kx({f:'hone',sk:'#d4a074',e:'turi',ec:'#2a1c14',b:'hoso',bc:'#4a4440',n:'wasi',m:'sen',k:'hage',ku:'long',hc:'#4a4440',h:'ago',ex:['hoho','kizu'],body:furaF('#2f6a62','#8a3a2a','#e8c458')}),
 sisu:kx({f:'maru',sk:'#e8be9a',e:'tare',ec:'#7a8a94',b:'tare',bc:'#b8b4aa',n:'hiro',m:'he',k:'hage',hc:'#d8d4ca',ex:['siwa','kuma','hou'],mimi:1,body:humei('#6a5a48','#8a7a60')}),
 hessi:kx({f:'hone',sk:'#d8a67c',e:'tare',ec:'#5a7a8a',b:'ge',bc:'#8a867c',n:'ore',m:'sen',k:'ushi',ku:'ami',hc:'#9a948a',h:'agoM',ex:['siwa','hone'],body:furaF('#3f6a80','#7a4a34','#e8d8a8'),ue:kxAmi('#9a948a','#a8402a')}),
 waka:V(WI,{}),widu:V(WI,{}),
 taisx:kx({f:'futo',sk:'#d8a67c',e:'hoso',ec:'#4a6a7a',b:'futo',bc:'#6a4a24',n:'dan',m:'he',hc:'#8a6230',h:'ami',ex:['hou'],hat:['helT','#8f969c'],body:kusS('#8a8478','#5a4a34')}),
 sigf:kx({f:'futo',sk:'#e8b892',e:'ten',b:'ge',bc:'#a8743a',n:'dan',m:'ha',k:'naka',ku:'long',hc:'#c89a50',h:'naga',ex:['hoho'],hat:['wa','#c8ccd2'],body:furaF('#a83a2a','#4a5a70','#e8c878')}),
 sula:kx({f:'naga',sk:'#c08c5c',e:'maru',ec:'#3a2414',b:'futo',bc:'#1c1410',n:'wasi',m:'niko',hc:'#1c1410',h:'hoo',hat:['turb','#f4efe2'],body:furaF('#2f6a5a','#f0e8d4','#e8c458')})
});}
