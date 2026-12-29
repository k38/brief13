/* 子どもの立ち絵：目を大きく低く、肩をせまく、ほおを赤く */
const koF=q=>`<g transform="translate(14 0) scale(.8 1)">${q}</g>`,hoho='<ellipse cx="55" cy="88" rx="5" ry="3" fill="#e89a80" opacity=".5"/><ellipse cx="85" cy="88" rx="5" ry="3" fill="#e89a80" opacity=".5"/>';
/* フランクの身なり：ふちどりのある上着と、右の肩でとめるマント */
const furaF=(c,cp,f='#e8c458')=>`${cp?`<path d="M4 170 C4 134 24 116 50 108 L90 108 C116 116 136 134 136 170Z" fill="${cp}"/>`:''}<path d="M21 170 C22 138 40 120 60 113 L80 113 C100 120 118 138 119 170Z" fill="${c}"/><path d="M36 170 C36 154 38 146 42 138 M104 170 C104 154 102 146 98 138" stroke="#0002" stroke-width="2.4" fill="none"/><path d="M52 113 Q70 131 88 113 L92 119 Q70 142 48 119Z" fill="${f}"/>${cp?`<path d="M88 108 C99 111 108 117 114 124 L103 131 C98 124 92 119 85 116Z" fill="${cp}"/><circle cx="100" cy="124" r="6" fill="#e8c04a" stroke="#8a6420" stroke-width="1.6"/><circle cx="100" cy="124" r="2.2" fill="#a8281e"/>`:''}`;
/* すその長い衣（場面の人の NB と同じ、金のふちどり） */
const nagaF=(c,f)=>`<path d="M12 170 C16 130 44 116 70 112 C96 116 124 130 128 170Z" fill="${c}"/><path d="M46 116 Q70 128 94 116 L100 122 Q70 148 40 122Z" fill="${f}"/><path d="M66 138 h8 v32 h-8z" fill="${f}"/>`,kanM=`<path d="M46 47 Q70 37 94 47 L93 54 Q70 44 47 54Z" fill="#f0c84a" stroke="#a87a20" stroke-width="1.2"/>`;
const kutihi=(c)=>`<path d="M57 92 Q63 87.5 70 90 Q77 87.5 83 92 Q77 92.6 70 92.4 Q63 92.6 57 92Z" fill="${c}"/>`;
const POR={
 karl:svgP(kao('#efc8a4',24.5,31)+furaF('#a8352c','#2a4a86')+kamiS('#a87c44','bowl')+mayu(-1,3.1,'#7a5428')+me2('#4a7a9a',75,1.18)+hana()+kutihi('#94692f')+kuti(2,97)),
 karl_k:svgP(kao('#efc8a4',24.5,31)+kusS('#a8352c','#2a4a86')+mayu(-2,3.1,'#7a5428')+me2('#4a7a9a',76,1.12)+kutihi('#94692f')+kuti(0,97)+kabuN('rnd')),
 karl_c:svgP(kao('#f8d6b6',25,27)+koF(humei('#a8352c','#e8c878'))+kamiS('#b88c4e','bowl')+mayu(1,2.2,'#8a6230',70)+me2('#4a7a9a',80,1.5)+hoho+hana(84)+kuti(3,94)),
 pipin:svgP(kao('#e4b68e',24,30)+nagaF('#6a3a6a','#e8c878')+kamiS('#7a5a3a','bowl')+mayu(-1.5,3.5,'#4a3422')+me2('#5a6a4a',75,1)+hana()+siwa+kuti(1)+hige('#7a5a3a',2)+`<path d="M46 47 Q70 37 94 47 L93 54 Q70 44 47 54Z" fill="#f0c84a" stroke="#a87a20" stroke-width="1.2"/><circle cx="70" cy="44" r="3" fill="#b8281e"/>`),
 berta:svgP(`<path d="M32 150 C26 86 36 32 70 28 C104 32 114 86 108 150Z" fill="#f0e8d8"/>`+kao('#f2ccaa',22.5,30)+humei('#3a6a7a','#e8d8a8')+`<path d="M46 62 C46 42 58 36 70 36 C82 36 94 42 94 62 C86 50 54 50 46 62Z" fill="#a87c44"/><path d="M40 60 C44 36 58 30 70 30 C82 30 96 36 100 60 C94 44 82 38 70 38 C58 38 46 44 40 60Z" fill="#f0e8d8"/>`+mayu(-.5,2.6,'#7a5428')+me2('#4a7a9a',76,1.08)+hana()+kuti(2)),
 stef:svgP(kao('#e8be9a',23,31)+`<path d="M12 170 C18 130 44 114 70 112 C96 114 122 130 128 170Z" fill="#f2ecdd"/><path d="M34 122 Q70 152 106 122 L111 130 Q74 162 74 170 H64 Q66 160 29 130Z" fill="#fffaf0" stroke="#d8ccb0" stroke-width="1"/><path d="M66 150 h8 M70 146 v9 M44 131 l6 5 M50 130 l-5 7 M90 131 l6 5 M96 130 l-6 7" stroke="#2a2422" stroke-width="2.4"/>`+`<path d="M46 74 C42 58 44 48 50 44 C48 54 48 62 49 74Z M94 74 C98 58 96 48 90 44 C92 54 92 62 91 74Z M48 50 C54 42 86 42 92 50 C84 45 56 45 48 50Z" fill="#d8d2c6"/>`+mayu(1,3,'#a8a090')+me(76,.95)+hana()+siwa+kuti(3)),
 carl:svgP(kao('#ecc29c',22.5,30)+furaF('#3f7a4a','#6a4a2a')+kamiS('#8a5a30','bowl')+mayu(-2,3,'#5a3a1e')+me2('#6a6a3a',75,1.05)+hana()+kuti(-2)),
 carl_c:svgP(kao('#f8d6b6',26,26)+koF(humei('#3f7a4a','#e8dcc0'))+kamiS('#9a6836','bowl')+mayu(1.5,2,'#7a5024',71)+me2('#6a6a3a',81,1.6)+hoho+hana(85)+kuti(2,94)),
 bern:svgP(kao('#dcae88',25,31)+kusS('#4a5a6a','#6a4a3a')+kamiS('#a8a29a','bowl')+mayu(-1,3.6,'#8a857c')+me2('#4a6a7a',76,.92)+hana()+siwa+kuti(2)+hige('#a8a29a',3)),
 bern_k:svgP(kao('#dcae88',25,31)+kusS('#4a5a6a','#6a4a3a')+mayu(-2,3.6,'#8a857c')+me2('#4a6a7a',76,.92)+kuti(0)+hige('#a8a29a',3)+kabuN('rnd')),
 hun:svgP(kamiU('#3a2a1e','bob')+kao('#dca67c',24,31)+furaF('#c89a2a','#6a2a4a')+kamiS('#3a2a1e','bob')+mayu(-2.5,3.8,'#241812')+me(75,1.02)+hana()+siwa+kuti(-1)+hige('#3a2a1e',2)),
 hun_k:svgP(kao('#dca67c',24,31)+kusS('#c89a2a','#6a2a4a')+mayu(-3,3.8,'#241812')+me(76,1)+kuti(-1)+hige('#3a2a1e',2)+kabuN('rnd')),
 lup:svgP(kamiU('#4a3a30','bob')+kao('#d8a27a',24,30)+nagaF('#5a3a7a','#d8c49a')+kamiS('#4a3a30','bob')+mayu(1,3.4,'#2e221a')+me(75,.95)+hana()+siwa+kuti(1)+hige('#4a3a30',3)+kanM),
 ryosi:svgP(kao('#cf9f76',23,30)+humei('#6a6240','#8a8058')+`<path d="M36 104 C32 52 50 28 70 28 C90 28 108 52 104 104 L95 106 C98 74 90 52 70 52 C50 52 42 74 45 106Z" fill="#5a5236"/>`+mayu(0,3.2,'#c8c2b4')+me(77,.8)+hana()+siwa+kuti(3)+hige('#c8c2b4',2)),
 taicho:svgP(kao('#d8a27a',25,31)+kusS('#6a2a4a','#8a6a1e')+mayu(-4,3.9,'#3a2618')+me(76,.95)+kuti(-2)+hige('#5a3a22',3)+kabuN('rnd')),
 kerai:svgP(kao('#e6ba92',23,30)+humei('#7a5a44','#5e4432')+kamiS('#7a5230','bowl')+mayu(1,3,'#5a3a20')+me(76,1.05)+hana()+kuti(-1)),
 mero:svgP(kamiU('#b8925a','long')+kao('#ecc6a2',22,30)+humei('#8a8468','#d8c49a')+kamiS('#b8925a','bob')+mayu(3,2.6,'#8a6a3a')+me(76,1)+hana()+siwa+kuti(-1)+hige('#b8925a',1)),
 frank:mon_(`<circle cx="70" cy="80" r="33" fill="#a8352c" stroke="#e8c458" stroke-width="4"/><path d="M70 47 V113 M37 80 H103 M47 57 L93 103 M93 57 L47 103" stroke="#e8c458" stroke-width="3.4"/><circle cx="70" cy="80" r="10" fill="#c4cad0" stroke="#6a7078" stroke-width="2"/>`,'#2a3a5e','#e8dcb8')
};
