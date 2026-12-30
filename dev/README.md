# カール大帝の物語 開発用ファイル

土台は「ノルマン・コンクエスト」（k38/brief12、12/29 の main）。場面・台本・戦い・記録は新しくし、しくみと部品だけを写した。

## このゲームでの作り方
- **`src.html` は、じかに書きかえない。** `chapters/base.html`（しくみと部品）と `chapters/c01/`（序章と第1章の中身）を直し、`python3 chapters/ch01.py` → `python3 build.py` → `node --check /tmp/g.js`。毎回、作り直す。
- 組み立ては `python3 chapters/ch01.py && python3 chapters/ch02.py && python3 chapters/ch03.py && python3 chapters/ch04.py && python3 chapters/ch05.py && python3 chapters/ch06.py && python3 chapters/ch07.py && python3 chapters/ch08.py && python3 chapters/ch09.py && python3 chapters/ch10.py && python3 chapters/ch11.py && python3 chapters/ch12.py && python3 chapters/ch13.py && python3 chapters/ch14.py && python3 chapters/ch15.py && python3 chapters/kao.py && python3 chapters/basyo.py`（章がふえたら、続けて順に）。次の章は `ch07.py`・`c07/` を、`ch03.py`・`c03/` を手本に作る（道具は `chapters/lib.py`）。
- 公開：`tools/ship.sh "題"`（brief13 に push される）。保存の名前は `karl_v1`、デバッグは `?debug=1`（`karl_debug`）。
- 地図：経度 -7〜24・緯度 39.5〜58（`geo/ext2.js`）。1度 `MK=3.2`、東西のちぢみ `CF=.66`。変化は eu/rom/fra/alp/muk/tik/wake/aki/mon/ang/hun/kaw/gas/owa。
- 地図の写真は、カメラが動き終わるまで待つ：`WAIT=9000 python3 tests/utusu.py map,gas`。
- 旗：`ka` カール、`cm` カールマン、`pi` 父ピピン、`hu` フナルド。盾は丸い `maru`。**たこ形の盾・鼻あてのかぶと・槍をかかえた突撃（`lan:1`）・石の大きな城は、8世紀なので使わない。**
- 場面（`c01/scenes.js`）：`osya` 牛車の王、`yak` 館の部屋、`yuki` 雪の道（作業 `mukae`）、`pon` ポンティオン、`kyo` 教会、`oka` 川べりの丘、`monc` 別れ道、`ang` アングレーム、`mori` 森、`kawa` 川の岸、`fron` とりで作り。
- 新しい部品：`yakataF` 木の館、`basiF` 教会、`karaK`・`horoK` 車、`kobune` 小舟、`noruK` 騎馬、`yukiG` 雪の地面、`yukiki` 雪の木。
- 第1章の戦い `dordo`（8×10）：林に待ちぶせ4部隊（`lurk`）、3マス先まで見つける猟師の老人（`scout:1`）、投げ槍の騎兵（`mode:'kite'`）。しんがりの隊長（`kill:['to']`）を退けると勝ち。5ターンめにフナルドの舟が去り、敵が前へ。9ターンめから1つおきに増援。攻めると6ターン・評価B、何もしないと敗北。

- 第2章の場面（`c02/scenes.js`）：`tabi`(base/fuyu) `cor`(base/hitori) `worm` `erz`(base/ue) `hasira`(base/kiru/kare/mizu) `vez`(base/waka)、`yak`(haha/yome/oi/hil は `c02/yak2.js`)。地図は sel/fut/ger/sax/zak/ves、色分け `zen`。
- 第2章の部品：`doruiM` 丸太でおさえた土の壁、`kusaya` ザクセンの家、`hasiraM` イルミンスール（想像）、`maru1` 丸太1本。女の人の立ち絵は `onnaP`。しずんだ顔のカールは `karl_s`。
- **イルミンスールを、左右に枝のひらいた形の印で描かない**（後の時代の想像で、いまは極右の団体が使うことがある）。
- 第2章の戦い `eres`：`logPlan` が次に丸太の落ちる列を決めて赤くし、`logRoll` が次のターンのはじめに落とす（最初に当たった部隊に8）。岩 `K` で止まる。ザクセンの兵がいる列には落とさない。台 `A` の「丸太を落とす兵」を退けると止まる。`ono:1` の兵だけが、さく `X` を切れる（`umeW`）。`te:{…}` で、マスの高さを戦いごとに変えられる。`onRout(u)` は部隊が退いた時の合図。攻めると5ターン・評価A、何もしないと敗北。

- 第3章の場面（`c03/scenes.js`）：`roma` `gene` `touge` `kabe`(base/yoru/nige/tuno) `pavi`、`yak`(tio/kin は `c03/yak3.js`)。地図 had/pet/two/sus/pav、色分け `ita`。部品：`kabeS` 石の壁、`kabeMon(高さ,1で開く)` 門、`oyumi` いしゆみ、`tategoto` 琴、`gake` 谷の両がわの斜面。旗 `lo`、軍勢 `gun(…,'l')` ＝ランゴバルド。
- 第3章の戦い `susa`：`onEnemy`（敵のターンのはじめに呼ばれる）で、壁の前（y=4〜6・x≦5）に味方が2部隊以上いるかを数え、王のまわりの兵（`rs:1`）が壁を見るか、山道の出口をふさぐかを決める。`climb:1` の部隊だけが `v`（けわしい山道）を通れる。攻めると7ターン・評価A、何もしないと敗北。
- 第4章（戦いなし、`ch04.py`・`c04/`）：場面 `jin`(aki/fuyu/haru/natu/kazo/yoi) `vero` `romo`(base/aruku) `petro`(base/ue) `aku`、`roma:chika` は `c03/scenes.js` に足した。地図 pvm/ver/rom4/lom、色分け `hut`（二つの国の王）。部品：`akumon` 開いた門と町、`jinkoya`、`jujika`、`syuro`、`seibako` 墓、`paviM` パヴィアの城壁。
- 第4章の作業 `kakoA/kakoF/kakoH`（`c04/work.js`）：秋・冬・春に、4つの中から2つえらぶ。食べ物・兵の元気・町の囲みの数字は `KKS` の `d`（えらんだとき）と `loss`（季節のおわり）。どれかが0になると、その季節をやり直し。0に近いまま次へ行っても、はじめは3にもどす（行きどまりをなくすため）。えらんだ物は `SC.jin.api.on` に入り、陣の景色に残る。`jujika4` は馬をおりる場面。`tests/story.py 4 pre` は、はじめの秋をわざと失敗する。
- 第5章（`ch05.py`・`c05/`）：場面 `fri` `wes`(base/hasi/ato/hes/si) `lid` `pad`(base/syu/sup) `kita`。地図 fri/bru/oke/fru/esp。部品：`yakeie` 焼けた家、`funaB` 舟の橋、`kusataba` 草のたば、`neru` ねむる人。
- 第5章の戦い `wese`：`dai:1` の「大工の兵」が、となりの `X`（深い川）を `g`（舟の橋）にする（`ume` のしくみ）。`rs:1` の岸の隊は、`onEnemy` で、浅瀬に2部隊以上なら浅瀬の前、そうでなければ橋の前へ動く。`td:{r:-3}` で、マスの守りを戦いごとに変えられる。土手の上 `I` に3部隊で勝ち。攻めると4〜8ターン。何もしないと、10ターンめから敵が川をわたって来て、負ける。
- 第6章（戦いなし、`ch06.py`・`c06/`）：場面 `zara`(base/mon 門の上) `pamp` `ron`(base/wak/yube/yoru/asa、`y1`〜`y4` は作業のカメラ) `uta`、`yak:lui`（`c06/yak6.js`）。地図 `sara`。部品：`taoreK` 横だおしの荷車、`otiisi` 落とされた石、`sasari` ささった槍、`asiato` 足あと、`tukaM` 墓、`yurikago`。
- 第6章の作業：`tani6`（4つの手がかりを調べてから、何が起きたかを考える。カメラは `camTo(SC.ron.cams.y1)`）、`uta6`（歌で変えられた所を、いくつでもえらぶ）。人物の顔は、各章の data ではなく `kaodata.js` にだけ書く（`NAMES` は `bef("};/*NAMES*/",…)`）。`tests/story.py 6 pre` は5分ほどかかる。
- 第7章（戦い `boho`、`ch07.py`・`c07/`）：場面 `rai`(base 焼けた岸/wata 舟でわたる) `boh`(base/ato/nige) `kan`（ふたりの幼い王）`par`（アルクイン）、`yak:rusu`。地図 `rhi` `med`。部品：`watasi` 渡し舟、`honM(0/1)` 本、`tukueM` 机、`dote(w)` 戦いの盤の土の壁。作業 `ookami`（川わたりのなぞなぞ、SVG）。
- 第7章の戦い：壁に2部隊が上がると、敵のターンのはじめ（`enemyBO`）に守り手がつぎの壁へ下がる。下がるあいだ `u.nige`＝守-3。戦いごとの新しい設定は `tc:{マス:進みにくさ}` と `hiki:1.12`（盤のカメラを引く。わきのマスまで見せたい時）。
- 第8章（戦い `haze`、`ch08.py`・`c08/`）：場面 `lip` `ver`(base/ato だれもいない岸/rou 老人) `hak`(hil/haha 墓) `haz`(base/ato/yake)、`yak:shi8/yoru8/fas/alk8`。地図 `snt` `has8`。作業 `naze8`（答えが1つではない問い）。ヴェルデンの場面は `bgm:'off'`（曲なし）。処刑の様子は描かない。
- 第8章の戦い：`hasa:3`＝はさみうち（敵をはさんで向かいあう2マスに同じ側の部隊がいると 攻+3。敵も同じ）。3ターンめにテオデリヒの隊が左に出る。その前に上から6れつめより前へ出ると、敵が全員おそってくる（`enemyHA`）。
- 第9章（戦いなし、`ch09.py`・`c09/`）：場面 `miz`（大雨のヴェーザー川）`era`(base/ko/yoru 雪のとりで) `bar`（ハイデの野）`att`(base/iku) `sen`（洗礼）、`yak:wid`。地図 `kou` `bar`。部品：`suibanM` 水盤、`soriM` そり、`yukidama` 雪だるま。作業 `tukai9`（使い・言葉・しるしをえらぶ。相手の気持ちの目もりつき）、`sono9`（記録・言い伝え・研究者の考えを見分ける）。
- 第10章（戦い `dona`、`ch10.py`・`c10/`）：場面 `lec`（タッシロ）`reg`(base/aki 港) `enn`（夜の祈りと手紙）`kum`(base/ato とりで) `raa`（馬の病気）、`yak:sai`。地図 `bai` `dan`。部品：`yurtM` アヴァールの天幕、`niB` 荷舟、`dona` ドナウ川の面。作業 `saiban10`（裁判、正解なし）。
- 第10章の戦い：まん中の川に船（`g` のマス、2×2）があり、`turnDN` が毎ターン `MAP` を書きかえて、乗っている部隊ごと1マス進める（`funeMap`）。`fune:1` で敵は船に乗らない。
- 第11章（戦いなし、`ch11.py`・`c11/`）：場面 `kok`（夜の教会）`pru`（修道院の庭）`unk`(base/ame/ima 運河)、`yak:ut11/yo11/sb11`。地図 `unk`。部品：`tutiY` 土の山、`kuiR` 杭の列、`kagoT` 土のかご、`suki` すき。`kyokaiRo` に `yoru:1`（夜の窓）。作業 `koto11`（父の言葉、正解なし）、`unga11`（8週間の工事。雨と土の山で壁がくずれる）。`bgm:'senate'` は、この章の夜の教会だけ。
- 第12章（`ch12.py`・`c12/`）：場面 `lun`（エルベ川の岸）`tur`（うつされる家族）`aac`(base 建てかけの教会/yu 温泉)`had`(base ひがた/ato 盛り土の村)、`hak:fst`、`yak:oki12`。地図 `sin`・`had`。部品：`hakkaku(段)` 八角の教会、`takaraG` 宝の牛車、`terpM` 盛り土。戦い `kita2`：**潮の満ち引き**（`turnKI`。5ターンの周期。3ターン引いて2ターン満ちる。満ちると `o`→`R`、いた部隊は近い岸へ流されて−7）。1ユニットの位置をマスの半分に置くとき `wp(1.5,…)` は使えない（MAP を読むので落ちる）。作業 `kimari12`。目安：攻めて6ターン・評価B、何もしないと22ターンめで敗北。
- 第13章（戦いなし、`ch13.py`・`c13/`）：場面 `paj`(base/teki)`tou`(tega/base/haka トゥールの修道院)`pie`(base/tika/kagi/inori/kan 大聖堂の中)、`petro:leo`、`yak:ro13`。地図 `le13`・`ro13`。部品：`basirika(q,key)` 柱の列と金の丸天井の大聖堂、`kanN` 冠。人：`leop` 教皇レオ、`pas`、`zak`、`karo`/`kkan` ローマ風の衣のカール（`kkan` は冠つき）、立ち絵 `karl_r`・`karl_e`。作業 `sabaki13`・`kan13`。
- 第14章（戦いなし、`ch14.py`・`c14/`）：場面 `aaz`（できあがった教会の前に象）`kap`(siz/kan/hito アーヘンの教会の中)、`yak:gak14/toke14/yo14/ko14`、`ver:toshi`、`pru:nokori`。地図 `dan14`。部品：`zouM` 象、`tokeiM` 水時計、`hakuti(q,key)` 八角の教会の中。人：`kao` 年をとったカール（立ち絵 `karl_o`・`karl_os`）、`isa`、`ldw` 大人のルイ、`bzi`。作業 `moji14`。
- 終章（戦い・作業なし、`ch15.py`・`c15/`）：場面 `fyu`(base 814年の冬/ima 今の大聖堂)`sto`（ストラスブール）、`yak:kak15/pog15`、`kap:oto`。地図 `san15`（三つの国の色分け `overlayTex('san')`）`nor15`・`fin15`。`fb:1` で序章の `yuki:au` をセピア色で見せる。部品：`daiseido` 今の大聖堂、`kareF` 枯れ木。これで全16（序章〜終章）がそろった。
- 地名の地図（`basyo.py`・`basyo.js`・`basyo.html`。brief12 から写した。kao.py のあと、いちばん最後に動かす）：左上の地名（`#dtag`）と戦いの名前（`.top .era`）をタップすると `#pm` が開く。地名をたしたら `basyo.js` の `PL` に `[経度,緯度,説明,広がり,名前]` をたし、`python3 tests/places.py`（ぬけ）と `python3 tests/chizu.py --all`（全部開いて調べる）。地図アプリの選択 `norman-map` は、ノルマン・コンクエストと共通。
- マント `mantoG`（brief12 から写した。`kusari` と `hito` の `cp`）。
- 記録の写真とメモリ（brief12 から写した）：写真は `../kiroku/場面_変化.jpg`（`tools/kiroku.py`。`ship.sh` が毎回作り直す）。ない時は `snap` でとって、すぐ片づける。物語でも、使い終わった場面は `useScene`・`freeScene` が片づける（4つまで残す）。確認は `python3 tests/kioku.py`。場面の中身を、外の変数に長く持たない。
- 勝ちの画面：`winH` の上に「勝利」の札（`#rkati`）。勝ったが評価で負けになる時は「勝ちきれなかった」。`winH` は7文字まで。
- あぶないマス：`BATTLES` に `txF(x,y)`（マスの説明を、その時のようすで変える。空なら `tx`）と `tagF(u)`（部隊の札）。第2章の丸太、第12章の潮で使用。
- **音（km さん 12/30「マップアプリからもどると音が鳴らず、♪でも直らない」）**：brief12 の `783dd1c` から写した。もどったら `BGM.stale`、つぎのタップ（`bgmUnlock` → `bgmRebuild`）で AudioContext と曲を作り直し、続きから鳴らす。その時の♪は、切らずに鳴らし直すだけ。確認は `python3 tests/oto.py`（iPhone のふりで、出口が止まった形を作る。実機の代わりにはならない）。
- **ベルンハルトは787年になくなる**（第10章のレヒ川のあと）。788年からは出さない。かわりに息子カール（立ち絵 `kart`、場面 `kj4`・よろい `kj9`）。

## 顔の描き分け（km さん 12/29「同じような顔がくり返し出ると、間違い探しのように混乱する」）
- `chapters/kaolib.js`（部品）と `chapters/kaodata.js`（ひとりずつ）。`python3 chapters/kao.py` を、**全部の章のあと、build.py の前**に動かす。各章の `POR` の古い絵は、ここで置きかわる。
- `kx({f:輪郭,e:目,b:まゆ,n:鼻,m:口,k:前髪,ku:うしろ髪,h:ひげ,ex:[しわ・そばかす・きず…],hat:かぶり物,body:服})`。
- **新しい人は、輪郭・目・鼻・髪（ひげ）のうち3つ以上を、同じ章に出る人とちがう形にする。** 髪と服の色は、場面の人に合わせる。表情だけ変える時は、まゆ・口・目だけ変える。
- 見くらべ：`python3 tests/por.py 名前,名前…`。

## 城壁の作り込み（km さん 12/29）
- パヴィアの `paviM`（`c03/scenes.js`）：大きさのちがう石を1つずつ、広がった土台、帯の飾り、矢狭間、うめた昔の門、つた、雨のあと、かわら屋根の塔、びょうを打った門。石は重ねずに置く（重ねるとちらつく）。教会 `basiF` の石も、同じ理由で、ならべて置く形に直した。

## 12/29 の直し（km さんの指摘）
- **馬に乗る人**：立ち姿を馬に重ねない。聖職者と子どもも `soldier('種類:ride')`（すそが両がわにたれ、足が見える）。場面では `noruK`。たづなは、馬の口から手の位置まで計算して引く（`pon`）。
- **泳ぐ人**は `oyogiM`（クロール。体は水面に平ら、うで・足・しぶき・V字の波。輪をえがいて進む）。岸に近づけすぎると、波が草の上に出る。
- **分かれ道**は `wakare3`。道の帯（`tutimiti`）を重ねると、交わる所がちらつく。
- **かくれた敵（`lurk`）**：動かしただけでは見つからない。待機・攻撃などで行動を決めたあとに現れる（`spotL` は、行動中の部隊 `S.sel` を数えない）。敵のいるマスも青く出て、そこへ進むと、手前で止まる。
- **立ち絵の服の色は、場面の人に合わせる**：上着が主役、マントは肩のうしろだけ（`furaF`）。長い衣は `nagaF`＋冠 `kanM`。よろいの場面では `karl_k`・`bern_k` を使う。新しい人は、場面と立ち絵をならべて見くらべる。

## 曲（km さんの決定）
- 物語（ナレーション・会話・タイトル）＝ The Mantle of Rule（`mantle.mp3`）。戦い＝ Before The Shield Wall Breaks（`shield.mp3`）。
- 勝ち・負け・「政敵」は、シリーズ共通の3曲で、変えない。「政敵」は第11章だけ。

## 土台から引きついだ決まり
- **子ども（km さん 12/29）**：大人をちぢめない。`HT` に `ko:1`（2〜3歳、約3.2頭身）`2`（7歳ごろ、約4）`3`（12歳ごろ、約4.8）を書くと、`kodomo` の体になる（頭が大きく、手足が短く、肩がせまい）。立ち絵は `koF`（せまい肩）と `hoho`（ほお）、目は大きく低く。
- **城壁（km さん 12/29）**：れんがの赤い帯は入れない（ローマ末期やビザンツの積み方）。`ishiM` は荒い石の段と、ななめの「矢はず積み」。`jouB`・`touB`・`monB2` と、`f` のつくもの全部に効く。
- **火の光（km さん 12/29）**：光は、火がいちばん強くもえる所（根もとの少し上）に置き、動かさない。ゆらぎは明るさの強弱だけ。`fire`・`fireK`（ゆらぎ）・`fireL`（近くの `glowL` を火の所へ移す。`KIT` の中で自動）。場面では、火のそばに `glowL` を1つ置けばよい。直す所は `chapters/base.html`。
- **物語のカメラ**：`sLine(l)`→`sCam(寄り,右,上,角度,秒)`（base.html の `nextLine` の前）。話す人の側へ少し寄る。ナレーションはゆっくり。台本に `cam:[…]` で1行だけ指定。作業は `wkAsk`・`wkOk`・`wkGauge` の中。地図・戦い・動きをへらす設定では動かない。寄るほど、人が会話の枠にかくれないように見る所を下げる。
- `yukaI`（石の床）は石を1枚ずつ＋`isiTex` の絵を重ねる。`seibako(0)` は台なしの聖遺物箱。`msm` はモン・サン・ミシェル（11世紀の教会。とがった塔はまだない）。
- **戦いのカメラ（km さん 12/29）**：`bCam`（`render` から呼ぶ）と `bFight`。移動をえらぶ＝動ける範囲、攻撃をえらぶ＝とどく範囲、攻撃の時＝二つの部隊へ寄る（たてにならぶ時は、ななめ横から）。やめた時・終わった時は、もとへ。敵のターンは動かさない。写真は `tests/zoom.py 章`。
- **戦いの川（km さん 12/29）**：`kawaBan(g,奥の岸,手前の岸,[明るい水,暗い水],{…})`。水の色はマスの色 `R` と同じにする。`gap` 橋、`oku` 盤のうしろまで水、`isi` 浅瀬の石、`mashi` 潮がみちた時の1段。
- **丘のふもと（km さん 12/29）**：球と平面のつぎ目を見せない。`hillAt` は、ふもとがゆるく広がる形（`okaF`）で、外は地面にとけこむ。近くの丘 `okaK` は、`susoI` が岩・やぶ・草をきわに置く。丘の半径の1.36倍まで広がるので、手前に物を置く時は気をつける。高さは `h*okaF(d)`。
- 立ち絵の `mayu(t)`：t がプラスだと心配顔、マイナスだときびしい顔。

---
（ここから下は、brief6 から引きついだ説明。場面・章・曲・保存の名前の話は、このゲームにはあてはまらない）
（ここから下は、brief6 から引きついだ説明。十字軍の場面と章の話は、このゲームにはない）

# ボエモンと第一回十字軍 開発用ファイル

公開中のゲーム（リポジトリ直下の `index.html`）の元になるファイル一式です。会話・記録・作業・戦闘のしくみは「源平合戦」（k38/brief3）から来ています。ヨーロッパ中世の部品をそろえるため、源平合戦をもとにした「ジャンヌ・ダルク」（k38/brief5、第2章の時点）のソースを土台にし、場面・台本・地図・戦闘データを新しくしました。
**戦闘の設定（守って進む、にげる、守りぬく など）は、k38/brief3 の `dev/README.md` を見てください。** ただし brief3 の第10章よりあとのしくみ（ねむっている敵 `sleep`、海の戦い、川の流れ、`captN`・`captPop` の一部など）は、まだ入っていないものがあります。使う章（第11章など）で brief3 から移します。

| ファイル | 内容 |
|---|---|
| `src.html` | ゲームの全ソース（1ファイル）。陸地データの所だけ `%%LAND%%` |
| `build.py` | `geo/land.txt` を埋めこみ、`index.html`（公開用）と `test.html`（テスト用）を作る |
| `geo/ext2.js` | 陸地データを作る（`npm install` のあと `node ext2.js`）。範囲は経度-2〜45、緯度23〜53、land-50m |
| `tests/`、`tools/ed.py` | Playwright のテスト、文字の置きかえ |

## ビルドと確認
```
python3 build.py && node --check /tmp/g.js
python3 -m http.server 8765     # このフォルダで起動
python3 tests/shots.py 場面,変化,ミリ秒 ...
python3 tests/story.py 章番号 [pre|post]
python3 tests/bot.py 章番号 [attack|hold|end]
python3 tests/por.py 立ち絵の名前,…   # /tmp/por.png
python3 tests/rec.py            # [] なら、関係図の文字の重なりなし
```
- `end`＝ターン終了だけ（負けるか、評価Dになるはず。決着がつかないときは敵の `mode` を直す）。
- 公開：`index.html` をリポジトリ直下にコピーして push。

## 部品（人は全員 -z が正面、建物は +z が正面、船のへさきは -z）
- `soldier('種類:姿勢')`：`KN`（鎖かたびら。関数は `kusari`）、`AR` 弓兵、`gen` 弩の兵、`NB` 王・貴族（`:sit` すわる）、`ON` 女の人、`HT_` 町や村の人、`SP_` 聖職者。
- `KN` の項目：`c` 服、`m`・`md` よろいの色、`lam:1` うろこのよろい、`hl` かぶと（nas 鼻あて / rnd 丸い / byz 赤い羽根 / turk 毛皮つき / bare なし）、`cp` マント、`sh`・`sc`・`s2`・`sp` 盾の形・色・もよう、`w` 持ち物（sword/lance/couch/spear/dane/bow/bare）、`be` ひげ、`kr:1` 冠。
- 主な人物：`boh`・`boh0` ボエモン（`0` はかぶとなし）、`rob`・`rob0`・`roby`（若い）・`robd`（NB、ふだん着）ロベール、`sik`・`sikd` シケルガイタ、`alx`・`alx0`・`bas`（NB、玉座）アレクシオス、`pal`・`pal0` パレオロゴス、`va`・`va2`・`nab` ヴァリャーグ、`by`・`by2`・`byc` 帝国の兵、`tk`・`tk0` トルコ系の兵、`sul` スルタン、`bo` 小さいボエモン（4頭身のまま）。
- ボエモンは背が高いので、場面では大きさ 1.62 くらい（ほかの人は 1.42〜1.5）。
- 場面の人は約6頭身、戦闘の駒（材料つき）は約4頭身。
- `hata('bo'|'ro'|'bz'|'po'|'se'|色)`：ボエモン、ロベール、ビザンツ、教皇、セルジューク朝。
- 建物など：`ishi` 石の家、`dokyo` 円い屋根の教会、`hagia` ハギア・ソフィア、`jouB`・`touB`・`monB2` 帝国の城壁・塔・門、`toride` 木のとりで、`yaguraN` 攻める塔、`norF(色, 帆)` ノルマンの船、`gale` 櫂の軍船、`tento`。

## 場面
`cp` 都の広場、`kyuden`（base/iru 玉座）、`toride`、`tuku`（base/ato、`api` は作業用）、`yakata`（base/ko/tan/kou）、`manz`、`hama`（base/hero）、`umi`（base 嵐/yoru）、`dyr`（base/paleo/yamai/mon）、`jin`（base 皇帝/va/nor/kaeru）、`no`（base/kyo/alex）。
地図は `map:` med/byz/nor/civ/bari/manz/aft/adr/wat/dyr/via/alx/gre。色分けは `overlayTex`（地形の上にうすくかさねる）。東西に広い所は `PAN` で動かす。

- 第13章から：`CHART` の `nodes` に書いた人が `PEOPLE` にいないと、記録の画面がまるごと空になる（重なりの試験は `[]` のまま通ってしまう）。`rec.py` が章のボタンの数を確かめるようにした。会話だけに出ていた人（ソクマンなど）を関係図に出すときは、`people` に足す。
- 第14章から：教会の中（`scDare` の `kyo(q)`）、組み立て中の攻城塔（`maa`）、門の前の別れ（`wak`）がある。教会の柱は影を落とさない（壁に変な影が出るため）。手に持つ物は、人の子ではなく場面に置く（人の大きさで拡大されて浮く）。
- 第15章から：エルサレムの部品 `jouE`（石の城壁）`touE`（塔）`haE`（平らな屋根の家）`iwaD`（岩のドーム）`erMachi`（丘から見る町）`koutou`（攻城塔）。長い衣の人（総督など）は `nb` に書く（`ht` だと麦わら帽子になる）。
- 第16章から：山あいの谷（`scTora` の `tani`。丘は x=±5.3 より内側に置かないと、スマホの画面に入らない）、城の一室（`rou`）、夜の谷を走る兵（`api.hasiru`）。アンティオキアの門の前は `dare:wak` を使い回す。知らない人の種類を `rider` にわたすと麦わら帽子の人になるので、写真で確かめる。
- 第17章から：はちの巣の形の家 `hatiE`、川べり `kawa`、夜の列（`har:yami`）。夜の戦いの `nightK` は、大きいほど明るい（0.46 くらい）。結果の見出し `winH` は4〜5文字だと1行に入る。
- 第18章から：教会や宮殿の中（`scNisi` の `hall(k,壁の色)`）、船の上（`nisi:fune`、通りすぎる船は `api.kensa`）、大人のアンナの立ち絵 `anna2`。関係図で別の立ち絵を使うときは `as:{anna:{por:'anna2'}}`。`sheet.sh` の地図は CAM の位置で写るので、動きの終わり（PAN の2つめ）は test.html の CAM を一時的に書きかえて見る。
- 第19章から：丸太のさく `maruta(幅)`、もえる船と塔（`futa:fune`・`futa:tou`）、皇帝の天幕（`futa:devol`）、年をとったパレオロゴスの立ち絵 `paleo2`。町の門が遠くに見える場面では、人を z=-1 くらいまで奥に置かないと、会話の枠にかくれる。
- 終章：ボエモンの墓 `haka`、市場（`noko:ichi`）、ウサーマの庭（`noko:usa`）。さいごの `map:fin` は、7秒ほどで地図が引いて雲が閉じる。全21章がそろったので、`chapter()` の「準備中」はもうない。章を足すときは、終章の `next` ではなく、`CH` の並びに直接入れる。
第2章から：`lar`（base/mati/suku）、`tes`（base 車/tani/otori/toru/sima/uma）、`jin:kam`・`jin:kyu`、`kyuden:takara`。第3章から：`cler`（base 教皇/pet 民衆の列/rain 夕方の町）、`amal`（base/retsu/manto＝作業/ato/nokori）、`hama:otou`・`hama:tatsu`、`yakata:ani`。第4章から：`miti`（base 街道の列／usi 牛を返す）、`kos`（base 食卓／niku＝作業「肉を焼く」／asa／kura 金貨と絹の部屋）、`kyuden:boe`・`anna`・`isu`・`chika`、`umi:tan`（夜の海峡）。第5章から：`roum`（ルーム・セルジューク朝の宮殿 base/hito/wakare）、`mal`（base/tukai/dan/hasi）、`nik`（ニカイアを見おろす山 base/yoru/kabe 城壁の上/juji 十字軍の側）。第6章から：`mizu`（ニカイアの西の湖 base 小舟/hiku＝作業「船を引く」/asa 帝国の船/hata 城壁の旗/pel 皇帝の天幕）、`roum:mitu`、`kyuden:oku`。第7章から：`dori`（ドリュラエウムの野 base/sul/asa/en 盾の輪/mizu 水をはこぶ人/kita 本隊/ato らくだ/yoru/oka）、部品 `rakuda()`。第8章から：`natu`（夏の道 base/usi 牛に乗る騎士/ike 川べり/mizu＝作業「水をくむ」/tar タルソス/yoru/yama 山道/arm アルメニアの町/aki アンティオキアを望む）、部品 `hituji()`・`inu()`・`fukuro()`。第9章から：`ant`（アンティオキア base/yagi 城壁の上/otoko 門の外/aki/fuyu/iti/tori＝作業「とりで」/sora 赤い空/pier/tati）。町は `antMachi({kawa:false で川なし})`、雨は `ameM()`（`userData.up(t)` を毎フレームよぶ）。第10〜14章で使い回す。第10章から：`mizube`（base 天幕の会議/yoru 船の橋/asa 丘のうしろ/rid/kati/sisya エジプトの使い）。第11章から：`tou`（base 塔の下/mitu/niga/hata/asa 朝の通り/nige）。第12章から：`kako`（base 城壁の上から見る大軍/hara 飢えた通り/nawa 縄/mon＝作業「門をしめる」/phil 皇帝の陣/moe 燃える家/kyo 教会/ker ケルボガの天幕）。作業のとちゅうで場面を変えるときは `show(名,変化)` をよぶ。
人の `ju:1`＝胸の十字のしるし（`boj` ボエモン、`tanj` タンクレード、`pk` 騎馬の騎士、`ps`・`pb` 歩兵）。東への旅の章では、これを使う。

## 戦闘で新しくしたこと
- 部隊の `lan:1`：槍をかかえた突撃。3マス以上走ってから攻めると 攻+3（`CHG`）。
- 部隊の `axe:1`：大きなおの。騎馬に 攻+3。`tired:1` になると、なくなる。
- `BATTLES` の `tx:{マス:説明}`：マスの説明を戦いごとに変える。
- 第1章：2ターンめに味方の右がにげ、3ターンめにシケルガイタが来て、親衛隊の息が切れる。4ターンめにやとわれた兵が去り、5ターンめにパレオロゴスが来る。6ターンめから敵の全員が前へ、9ターンめから皇帝も前へ出る（何もしないで決着がつかなくなるのをふせぐ）。

- （いまは使う章なし。東征記から移したしくみ）`feint:true, feintBy:'部隊のid', feintW:u=>…`＝「退くふりをする」。`feintW` の部隊だけが下がる。敵の `chase:1, mode:'wait'` は追いかけ、`chaseT`（4）ターンめまではおとりだけをねらう。`capt:'I', captN:2`＝陣に2部隊で勝ち。
- 弓の部隊の `um:1`（`sling:true` といっしょに）：馬をねらう。当たった騎馬は移-2、突撃もできなくなる（`lame`）。
- 第2章（12/28 からボエモンの側）：谷の入り口（`z`）に1部隊が着くか、6ターンめになると `onVip2`。`midScene(lines)` で戦いの途中に場面を見せて盤へもどる。そのあと仲間（`ref`）2部隊が `u` に着けば終わり（`esc`、`escW:true`＝合図のあとだけ数える）。`goal2`・`note2` があると、合図のあと「目標」のカードが変わる。`popT` で現れた時の言葉を変えられる。
- 目安（第2章）：攻めると5〜6ターンで評価S〜A、何もしないと敗北。

- 第5章（12/29 から十字軍の側）：敵の `mode:'goal'` が門の前（`B`）へ走る。1部隊でも `B` に入ると負け（`bLose`）。`kill:['ki']` でスルタンを退けると終わり。スルタンは4ターンめから動く。敵が下から来るので、駒の向きは `face` で決めている。
- 目安（第5章）：攻めると5ターン・評価A、何もしないと6ターンめに敗北。
- 第7章：守りぬく戦い（`holdT:7`、`B` に敵が入ると負け）。騎馬の弓兵は `mode:'kite'`（はなれた部隊をねらい、射ては下がる）、槍兵の一部は `mode:'goal'` で陣のまん中をめざす。`I`（水のある所）にいる味方は、`turnDL` で体力がもどる。
- 目安（第7章）：動かずに守ると評価A、前へ攻めて出ると敗北、何もしないと敗北。
- `BATTLES` の `pre`（戦い前のセリフ）には `bg` をつけない（戦場が画面に出なくなる）。
- 第10章：`yobi:true`＝予備の隊。`yob:1` の部隊は `mov:0` で始まり、ボエモンのボタン「予備の隊を出す」（`doYobi`、1回だけ）で動けるようになる。敵の本隊が動いたあと（`F.hon`、3ターンめから）に出すと、そのターン味方はみな攻+3（`amb`）、敵は守-2。早いと効果なし。`kill:['ri']` でリドワーンを退ければ勝ち。
- 第11章：`mode:'sleep', m1:'起きたあとの mode'`＝眠っている敵（動かず、反撃せず、攻撃+3。戦いの音で2マス以内が目をさます `wakeU`）。`quiet:true`＝静かな終わり方（「勝利」の文字も曲も出さず、敵も消えない）。第15章でも使う。
- 目安（第11章）：左の道から攻めて7ターン・評価A、何もしないと敗北。

- 第13章：1ターンに2隊ずつ橋から出る（`turnAN` の `spawnU`、置けないときは `HAN13` の順にさがす）。予備の大将は `mov:0` で始め、5ターンめに `mov:4`。火は `setTile(x,3,'y')`（通れないマス、2ターンで消える。人のいるマスには置かない）。ドゥカークの隊は `dam:1`、7ターンめに `leaveU` で去り、のこった敵の守りが1下がる。

- 第15章：攻城塔の部隊（`kind:'tower'`、`noatk`、`vip`）。`vipAt:'u'` のマスに着くと終わり、`vipWho` は塔のid。`mov` はとなりの味方が2部隊以上で2、ほかは1（`Object.defineProperty`）。`ume:true` で、となりの空ぼり（`X`）を「石でうめる」（`e` になる）。火の玉は `turnER`。

- 第17章：味方をにがす戦い（`esc:3`＝にがす部隊の数、`escLose`、部隊に `ref:1,noatk:1`、出口は `u`）。出口に着いた部隊は `leaveU` で去り、戦意の計算では「のこった」に数える。負けの説明は `vipLose` と `vipHist` に書く。

- 第19章：第15章の「石でうめる」の言葉を変えて使う（`umeL` ボタン、`umeP` 出る文字、`umeC` あとのマス、`umeF(x,y)` 飾りを消す）。10ターンめから敵がうしろから来つづけるので、待っていると負ける。

## 曲の使い方（km さんの決定）
- 物語（ナレーション・会話・タイトル）＝ Crown of Cold Stone（`crown.mp3`）。戦い＝ Blood on the Heath（`heath.mp3`）。どちらも km さんの曲（12/29）。勝ち・負け・「政敵」（`marble.mp3`）はシリーズ共通で、変えない。
- 勝ち（`victory.mp3`）、負け（`defeat.mp3`）、「政敵」（`marble.mp3`）は、**戦略シミュレーションのシリーズ共通の曲**。変えない（km さん 12/29 決定）。
- 「政敵」（`bgm:'senate'`、marble.mp3）は、**ボエモンの味方の立場の人が、裏切りを企てている場面だけ**に使う（第2章の給料の場面、第6章のひそかな話し合い、第19章のクラレが皇帝のもとへ走る夜）。病気や死の場面も無音にせず、曲を続ける（12/28 決定。`bgm:'off'` は使わない）。`quiet:true` の戦いでも、勝利の曲は流す。

## 記録
- 関係図の名前の上（`y`）には、もとのつづり、または読みを書く。`col` は、赤＝ノルマン、青＝ビザンツ、緑＝トルコ系、金＝そのほか。
- セーブは localStorage `bohemond_v1`、デバッグは `?debug=1`。

## 章を1つ足す手順
1. `chapters/chN.py` を作り、`dev/` で `python3 chapters/chN.py` を1回だけ実行する（道具は `chapters/lib.py`、見本は `chapters/ch2.py`）。足す所：人（`kn` `nb` `on` `ht`）、場面（`scene`。`cams` には必ず `base` を入れる）、地図（`mapv`）、立ち絵（`por`）、記録（`people` `chart` `events` `yomi`）、台本（`story`）、作業（`works`）、戦闘（`battle`）、章の一覧（`chapter`。前の章の `next` も直る）。直すときは `src.html` と `chN.py` の両方を直す。
2. テストをして、写真を目で見る。エラーや、勝てない・決着がつかない戦いがあるときは push しない。

気をつけること：答えを作業の前に見せない。同じ操作は3回まで。死や処刑は短く静かに。どちらの宗教も、悪や正しさとして描かない。「異教徒」などの言葉は当時の人のセリフだけ。伝説は「伝えられる」。ひらがな多め。

章の番号のセーブの名前：戦いのある章は `BATTLES` の id、ない章は `story章番号`。戦いの見出しを「勝利」にしないときは `winH`。

## 12/28 の直し（A. 全体に効く不具合）
- `chapters/fix_1228_a.py` にまとめた（当てるのは1回だけ。もう当ててある）。部品は k38/brief5 の dev から写し、鎖かたびらと十字軍の旗に合わせた。`chapters/chN.py` は作った時の記録で、直したあとの正しい中身は `src.html`。
- **腕**：`udeM(g,肩,ひじ,手,{w,c,…})`。**おじぎ**：`put(P.x,'ps:oj28',…)`（腰から28度）。体ごと `rotation.x` で倒さない。
- **旗**：`hata(色,材料,風)`。風なし＝垂れ下がる（ふだん）。`hata('bo',0,1)`＝なびく（城壁・塔・船の上）。馬の旗は `{flag,kz,fy}`。たおれた旗は `h.rotation.z=1.56;neruH(h);`。
- **たおれた馬**：`neruU(h)`。いちばん低い所を地面に合わせる。
- **城壁の上の兵**：壁の中心より少しうしろ、足もとは壁の高さより 0.2〜0.3 下。
- 草と木の色は、黄緑の彩度をおさえる（目安 `#a5b57a`）。
- 場面の写真と重さ：`python3 tests/utusu.py 場面,変化 …` / `--all`（iPhone 13 mini の大きさ）。
- ちらつき（同じ面の重なり）さがし：`python3 tests/tiratuki.py 場面,変化 …`（つけないと全場面）。数が300点をこえたら、面が重なっていないか見る。板をならべて壁を作るときは、はばを間かくより広くしない。

## 12/28 地面・背景・光の共通部品と、見本の1場面（ant の base）
- `chapters/fix_1228_b1.py`（もう当ててある）。いまは**見本の1場面だけ**。km さんが見て決まったら、ほかへ広げる。
- **地面**：`kusaji`（草地）、`tutimiti`（土の道）、`isimiti`（石だたみ）、`kusaT`（草のたば）、`iwakusa(n,at,sd,s)`（かわいた丘の低い木と岩）。
- **水**：`mizuK(w,d,x,y,z)` と `w.userData.iro(…)`、`kisi(g,z,向き,地面の色)`（岸の帯）、`asi`（アシ）、`isibasi(z0,z1,はば,高さ,アーチ)`（石橋）。
- **昼の光**：`dayN(g,sun)` を1回よび、見せる変化だけ `g.userData.day=1`。日ざしが強く、空の明かりが弱くなり、雲と、流れる雲のかげが出る。0 なら前のまま。
- **帝国の町の細かい形**：`jouBf`・`touBf`・`monB2f`・`ishif`・`dokyof`。画面の手前だけに使い、遠くと戦いの盤は、もとの軽い形（`f` のない名前）。
- `P.base` のように、まとまりごと奥へずらしてある場面がある（ant の base は z -3.6）。地面はずれないよう、`g` に直接入れる。

## 12/28 アンティオキア（ant）の全部の変化の近景と、共通の天幕・火・けむり
- `chapters/fix_1228_b2.py`（もう当ててある）。
- **どの場面にも効く部品**：`tento(壁,屋根,o)`（o：0 ふつう、1 遠くの軽い形、'b' 雨にたるんだ形）、`fire(s)`（s が .36 より小さいと、ろうそく・たいまつ用の炎1つ）、`smoke`、`usi`、`mountain`（つぎ目のすき間を直した）。
- **陣の地面**：`jinti(g,色,{…})`（ふまれた草地）、`nukarumi(g,{mizu,wadati,ame})`（雨のぬかるみ。返す関数を update でよぶと、雨の輪が動く）。
- **小物**：`komono('名前',[[種類,x,z,向き,大きさ,y,傾き],…])`。種類：taru kara hako fukuro mugi budou ringo maki oke yari tate isi ya kame kura wara tuna sukop kuwa kago hibati。1つの形にまとまるので、描画は1回。
- **近くのけむり**：`kemuri(g,x,y,z,{…})`。返す関数を update でよぶ。
- **場所の部品（第10〜14章で作った。中身は chapters/b3/bui.js）**：`antKawa(m,q,GC,n)`（antMachi に新しい川・アーチ橋・岸をつける。m を動かす前によぶ。n は場面ごとに変える）、`hasiY(z)`（橋の上の高さ）、`jouUe(q,{key,c,n,nh,ha})`（城壁の上と、見おろす天幕の野）、`tenumi(key,n,at,色)`（遠くの天幕を1つの形に）、`gun(key,L,"f"/"t"/"b")`（遠くの列や軍勢を1つの形に。L=[x,z,向き,馬,y]）、`monA(W,H,T,D)`（開いた門のアーチ）、`toori(q,{sd,k,g,c})`（石だたみの通り）、`juutan(色,色,色,w,d)`、`okaK(…)`（岩と木の丘）、`yamajiro(q)`（山の上の城）、`robaM(horse(…))`（ろば）。key と sd は、場面ごとに別の名前・数にする（形をためて使い回すため）。
- **場所の部品（第15〜19章で作った。中身は chapters/b4/bui.js）**：`jouEf`・`touEf`・`haEf`・`iwaDf`（切り石だけの城壁・塔・家・岩のドーム。近くで見る形）、`hamabe(q,z,{c,iro,awa,sd})`（砂浜と波うちぎわ。返す関数を update でよぶ）、`taniM`（谷の両がわの丘）、`zaimoku(0/1)`、`marutaF(w)`、`kinbako()`。ひざをつく人は `put(…,'w1:oj28',…,y=-.26)`（足もとを地面の下へ）。
- **机の高さ**：1.5倍くらいの人に対して、天板の高さは .5 くらい（腰の少し下）。胸の高さにしない。
- 赤い空（ant:sora）は北を向いた別の景色（町は出ない）。光は地平の側から当て、手前を暗くする。はじめの約4秒、地面がゆれる（動きをへらす設定のときは、ゆれない）。

## 12/28 序章〜第8章と終章の外の場面
- `chapters/fix_1228_f.py`（もう当ててある）。場面の中身は `chapters/b5/*.js`（関数まるごと）。これで、外の場面は全部作り込んだ。
- **場面づくりの道具（b5/bui.js）**：`KIT(g,P)`（人 `p`・馬 `rd`・たき火 `hi`・火 `f1`・けむり `ke` を置き、`tick(t,場面=>[馬の速さ,ゆれ])` で見えているものだけ動かす）、`hikari(g,sun,'d/s/e/n/c',{…})`（昼・夏・夕方・夜・くもりの光）、`kiri(this,色,近く,遠く)`、`jiG(q,色,{…})`（平らな面と草）、`hayasi`・`waki`（林）、`oliv`・`itosugi`、`mure(key,L,{j,t,c})`（町や村の人びとを1つの形に。j=十字 t=つえ）。
- **建物**：`hagiaf`（聖ソフィア）、`hasira`（柱の廊）、`mise(0-3)`（市の店）、`toridef`（ノルマンのとりで）、`yaguraf`（攻城塔）、`duraMati(q,{aki})`（デュッラキウム）、`romakyo`・`kominka(0-2)`・`dai18`・`gan`（nisi の中から外へ出した）、`mizuteri`（水にうつる火）。
- ニカイア（nik）の遠くの町は、野だけを傾け、建物は `Y(z)` の高さにまっすぐ立てる。juji は北の陣から見るので左右を反対にする（湖は右）。
- 歩く列は、`HL`＝右向き、`HR`＝左向き。`position.x` を動かす向きと、顔の向きを合わせる。

## 12/28 火の形と、屋内・教会の光
- `chapters/fix_1228_g.py`（もう当ててある）。中身は `chapters/b6/`。
- **火**：`honoG`。外の舌ほど根もとが広く、先はまん中へ集まる（km さん 12/28）。`fire()` を使う所の全部に効く。ゆれは `f.userData.s0` のもとの大きさにかける（1 をかけると、たいまつが縦に長くのびる）。
- **屋内の光**：`okunai(g,sun,'hi/yo/kyo',{…})`（窓の光／あかりだけの夜／教会）。まわりは暗く、人のいる所は `glowL` で照らす。外の変化もある場面では、on() の `nakaOn(this,g,sun,{変化:[種類,{…},霧の色,近く,遠く]}[k])`。
- **光のもと**：`mado`（窓。k=1 丸いガラス、2 ななめ格子）、`hisasi`（窓からの光のすじ）、`tomosi(q,key,L)`（ろうそくを何本でも1つの形に）、`turi`（つるした輪）、`shokudai`（燭台）、`sumibi`（炭の火鉢）。
- **部屋**：`kyokaiBz`（帝国の町の教会）、`kyokaiRo`（西の国の教会。kin=1 で金のモザイク）、`heyaEd`（エデッサの一室）、`apusu`・`apuKabe`（奥の丸いくぼみ）、`hasiraN`・`arcZ`（柱とアーチ）、`saidan`、`yukaI`・`yukaIta`（床）、`kabeI`（石の壁）、`oriM`（かべかけ）。
- 聖なる槍の場面（kako:kyo）は、光のすじを入れない（本物だと決めつけないため）。

## 12/28 第2章をボエモンの側に
- `chapters/fix_1228_h.py`（もう当ててある）。中身は `chapters/b7/`（story・work・battle・tes）。`chapters/ch2.py` と作業 `otori` は、前の形（アレクシオスの側）の記録。
- 皇帝の作戦（ケファラスの手紙、教会の宝、スルタンの兵、おとり、くぼ地）は、戦いのあとの種明かしで見せる。戦いの前には、ボエモンが知らないことを書かない。

## 12/29 第5章を十字軍の側に
- `chapters/fix_1229_a.py`（もう当ててある）。中身は `chapters/b8/`（story・work・battle・nik）。前の形（クルチ・アルスラーンの側）は `chapters/ch5.py`。
- 相手の側から遊ぶ章は、もうない。スルタンの身の上は、戦いのあとに、とらえた使いの話として見せる。
- 場面 `nik` に kome（北の陣に食べ物）・supai（とらえた使い、夜）・nawa（南の門の前の縄）を足した。夜は湖の色も `mzI(1)` で暗くする。

## 12/29 台本と画面の見くらべ
- `chapters/fix_1229_b.py`（もう当ててある）。中身は `chapters/b9/`。全部の行（約500行）を、その場面の画像と見くらべ、合わない所の場面をさしかえた。
- **`an2`**（アンティオキアを取ったあとの外の景色）：yuu 夕方・nirami にらみ合い・natu 夏・aka 冬、みんな赤い旗・yakou 夜の行軍・ikusa 都の城壁の前。橋の門と塔の旗は `FL`、山の上の城の旗は `mc.userData.siroT`（緑）/`siroB`（赤）で変える。`ant:base` は1097年10月だけに使う。
- **広間** `hiroma(n)`（noko の中）：kou 公・rusu るす番・kin からの箱・kara だれもいない。
- 同じ場面で、物だけ変えるもの：`mizu:sou`（帝国の旗があがる前）、`hasi:toji`（門が開く前）、`noko:hama2`（ボエモンがいない浜）、`ant:yagi2`（夕方）。
- ほかに足したもの：`dare:zen`、`tora:ato`、`futa:yamai`、`kyuden:ray`、`dori:kaku`、`natu:tar0`・`mami`。
- 城壁の細かい形（`jouBf`・`touBf`）のそばの門は、`monB2f` を使う（`monB2` は戦いの盤用）。

## 屋根と壁の部品（12/31 作り直し）
km さんの指摘「近景の屋根や壁の質感が雑」。原因は、板や石を**ばらばらの位置にまいていた**ことと、家や教会の横の壁に何もなかったこと。今は、段をそろえて重ねる。
- `yaneS(g,r,色,{W,D,H,y,n,w,t,j,gap})` 草ぶき・板ぶきの屋根。軒から棟へ n 段。草は細く（w 小）・厚く（t）・すそを不ぞろいに（j）、板は gap をあける。
- `muneK` 草の屋根の棟（折りかけた草と、おさえの木）。`tumaI` 側面の三角の板の壁（うしろに1枚入れて、光がもれないようにしている）。
- `kawaraY(g,r,色,e,軒x,軒y,上x,上y,z0,z1,段,はば,u)` かわらの屋根（平らなかわらと丸がわら）。u=1 は遠景用（丸がわらなし）、u=2 は小さい家用。
- `isiFc`・`sankakuK`・`archK`・`kasaI` は brief12 と同じ（石積みの面・三角の壁・石のアーチ・笠石）。
- 使っている所：`basiF`（教会。**遠くの町にまぜる時は `basiF(1)`**＝三角形が約4分の1）、`kusaya`・`jinkoya`・`yakataF`・`kominka`、`isiE`（近くに置く石の家。遠くは今までの `ishi`）、`hakkaku(3)` の屋根、`tou` の回廊。
- 部品だけを見る：`python3 tests/buhin.py 'basiF()' 'isiE(1)'` → `/tmp/buhin.png`（正面・45度・横・うしろ）。新しい部品は、場面に入れる前にこれで見る。

## 門・城壁・山・机・雪・うしろ髪（12/31、ノルマン・コンクエストの直しの3回目）
- **矢を射る細いすきまは、全部なくした**（`jouBf`・`touBf`・`monB2f`・`paviM`）。8世紀の町にあったと確かめられないため。塔の高い所のアーチの窓だけ残す。
- `monA2(w,h,d,R,yc)` 開いた門（アーチの向こうが見える）。`isiA(g,r,C,w,y0,y1,z,R,yc)` アーチに合わせて切った石の段。石の色は `WC`。
- 遠くの城壁と塔は `jouF`・`touF`（大きめの石を荒く積む）。戦いの盤は、軽い `jouB`・`touB` のまま。
- 山は `yamaS(q,[[x,z,半径,高さ],…],すその色,雪のさかい)`。中身は `yukiYama`（brief12 から写し、`k`＝雪のさかい、`i2`＝岩の色を足した）。雪のさかい：1 冬、.4 くらい 春と秋のアルプス、.12 夏のピレネー。三角すいの `mountain` は使わない。
- 机 `tukueM` は、天板の高さ .45（人の高さの約 .47）。上に置く物の y は、机の大きさ×.45。
- 雪の中の建物のすそは `yukiS(x,z,壁までの半径,外の半径,高さ,雪の色)`。
- 立ち絵：波の長い髪・三つあみ・ずきんの内がわは `kxUu` などで暗くうめる（首のわきから、うしろの景色が見えないように）。すきまは、囲まれた背景の色の画素を数えると見つかる。
