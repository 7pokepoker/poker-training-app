# 8-2 ソルバー活用ドリル100

# はじめに

こんにちは、ナナポケです。  

私は「ポーカー思考 × ビジネス」をテーマに、**練習問題集型の教材**を作っています。  
ナナポケ式の特徴はシンプルで、  
- ニッチな局面を切り出す  
- 体系化して整理する  
- 大量に解いて身につける  

この3つを徹底することで、ただ“読む”だけでなく、**“能動的に解いて学ぶ”実戦特化のドリル**として設計しています。 
ポーカーを「思考の武器」として鍛える場を提供するのが、私の活動の目的です。  

本書「ソルバー活用ドリル100」は、ポーカー学習ロードマップにおける「**レイヤー8：GTOとエクスプロイト**」に位置付けられています。

「ソルバーを回しているのに勝てない」という悩みは、多くのプレイヤーが抱える壁です。その原因は、ソルバーの計算結果をただ眺めるだけで、「なぜその結論に至ったのか」という思考プロセスを理解していないことにあります。本書は、その壁を打ち破るためのドリルです。シミュレーションの設定、ノードロック、頻度の読み解きといったソルバーの機能が、実際のハンドでどのように戦略的意思決定に結びつくのかを、100問の実戦形式で学びます。特に「**ソルバーの使い方は分かるが、その結果をどう自分のプレイに活かせばいいか分からない**」という課題を持つ方に最適な一冊です。

他にも、日本最多クラスの設問数を目指して、記事やクイズを発信していますので、ぜひ覗いてみてください：  
- 📘 [Kindle 書籍一覧](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3Aナナポケ)  
- 📝 [note 記事](https://note.com/7poke_poker)  
- 🐦 [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)  

それでは本文へどうぞ。

## 第1章：ソルバー運用の基礎
### 1-1 シミュレーション環境の設計
ソルバー解析は、正しい設定と前提が揃って初めて価値を持ちます。本節では、プリフロップレンジやベットサイズといったシミュレーションの「前提」が、実際のハンド分析においてどのようにEVに影響を与えるかを、具体的なシナリオを通して学びます。正しい環境設計が、信頼できるアウトプットへの第一歩です。

**【クイズ01】**
- **状況:** 6-max, 100BB。あなたはBTN。COのプレイヤーが2.5BBにレイズ。あなたのハンドはA♠5♠。
- **アクション:** あなたの最適アクションは？
  - ① 3ベット（8.5BB）
  - ② コール
  - ③ フォールド

> **解答: ① 3ベット（8.5BB）**
>
> **解説:** A5sは、COのオープンレンジに対して3ベットブラフとして非常に有効なハンドです。Aのブロッカーが相手のAAやAKといったプレミアハンドのコンボを減らします。ソルバーでこのスポットを検証する際、単一の3ベットサイズだけでなく、8.5BBと10BBのような複数のサイズを許可すると、より現実的なEV比較が可能です。この場合、小さいサイズでの3ベットが最も高いEVを示します。

---

**【クイズ02】**
- **状況:** 6-max, 60BB, アンティ無し。あなたはMP。UTGが2.2BBにレイズ。
- **ハンド:** A♠J♠
- **アクション:** あなたの最適アクションは？
  - ① 3ベット（7BB）
  - ② コール
  - ③ フォールド

> **解答: ① 3ベット（7BB）**
>
> **解説:** 60BBのスタック深度では、AJsはUTGのオープンレンジに対して十分に強く、3ベットで価値を主張すべきです。この状況をソルバーで分析する場合、100BB用のレンジを流用するのではなく、60BB専用のレンジパックを使用することが重要です。スタック深度によって3betや4betの頻度とEVが大きく変わるため、前提となるレンジ設定が解析の精度を左右します。

---

**【クイズ03】**
- **状況:** BTN vs BB, 100BB。あなたはBTNでK♠Q♠を持ち2.5BBにレイズ。BBがコール。
- **フロップ:** Q♥8♦3♠。BBがチェック。
- **アクション:** あなたのCベットサイズは？
  - ① 33%ポット
  - ② 75%ポット
  - ③ 125%ポット

> **解答: ① 33%ポット**
>
> **解説:** あなたはトップペアを持ち、レンジ全体で有利なボードです。このような場合、ソルバーは小さいサイズ（33%程度）で高頻度にベットすることを推奨します。解析の際、ベットサイズツリーに33%, 75%, 125%といった複数の選択肢を持たせることで、どのサイズが最もEVが高いかを比較できます。このボードでは、小さいベットで相手の弱いペアやドローから広くバリューを取るのが最適です。

---

**【クイズ04】**
- **状況:** 9-max MTT中盤, 40BB, アンティあり。あなたはHJでA♥K♥。
- **アクション:** あなたの最適アクションは？
  - ① 2.2BBにレイズ
  - ② 3BBにレイズ
  - ③ フォールド

> **解答: ① 2.2BBにレイズ**
>
> **解説:** AKsはHJからオープンするのに十分なハンドです。このシナリオをソルバーで正確に分析するには、アンティの存在を考慮したMTTモードを使用する必要があります。キャッシュゲームモードではポットに入るデッドマネーが異なるため、特にブラインドディフェンスの頻度などが変わり、誤った結論を導く可能性があります。アンティを考慮すると、より広いレンジでのオープンが正当化されます。

---

**【クイズ05】**
- **状況:** 6-max, 100BB。MPが2.5BBにレイズ。あなたはSBでK♠K♦。
- **アクション:** あなたの最適アクションは？
  - ① 3ベット（9BB）
  - ② 3ベット（12BB）
  - ③ コール

> **解答: ① 3ベット（9BB）**
>
> **解説:** KKはプレミアムハンドであり、SBからでも3ベットで価値を主張します。このスポットをソルバーで研究する際、SBのアクションとしてコールと複数の3ベットサイズ（例：8BBと12BB）を許可すると、より深い洞察が得られます。ソルバーは通常、KKのようなバリューハンドでは小さい方の3ベットサイズを選択し、相手の4ベットを誘います。コールはBBにスクイーズの機会を与えてしまうため、推奨されません。

---

**【クイズ06】**
- **状況:** BTN vs BB, 100BB。あなたはBTNでA♠K♠。2.5BBにレイズしBBがコール。
- **フロップ:** Q♠T♦4♣。BBがチェック。
- **アクション:** あなたの最適アクションは？
  - ① 33%ポットでCベット
  - ② 75%ポットでCベット
  - ③ チェック

> **解答: ① 33%ポットでCベット**
>
> **解説:** あなたはオーバーカードとガットショットストレートドローを持っています。これはセミブラフとしてCベットする絶好の機会です。このハンドをソルバーで分析する際、計算時間を短縮するためにフロップやターンで頻度の低いアクション（ノード）を削除（トリム）することがありますが、それは後のストリートの解析精度を歪める可能性があります。リバーでのみトリムするなど、設定を工夫することで、計算効率と精度のバランスを取ることが重要です。

---

**【クイズ07】**
- **状況:** BTN vs BB, 75BB。あなたはBTNでQ♠J♠。2.5BBにレイズしBBがコール。
- **フロップ:** T♠8♠3♣。BBがチェック。
- **アクション:** あなたの最適アクションは？
  - ① 66%ポットでCベット
  - ② 33%ポットでCベット
  - ③ チェック

> **解答: ① 66%ポットでCベット**
>
> **解説:** あなたはOESD（オープンエンドストレートドロー）とフラッシュドローを併せ持つモンスタードローです。このような強力なドローでは、ポットを大きくしてセミブラフの価値を最大化すべきです。ソルバーで大規模な計算を行う際、計算を停止する精度（Nash Distance）を0.25%程度に設定すると、計算時間と精度の良いバランスが取れます。精度を高くしすぎると（例：0.05%）、計算に膨大な時間がかかります。

---

**【クイズ08】**
- **状況:** 6-max, 100BB。あなたはCOでA♦5♦。2.5BBにレイズ。BBがコール。
- **フロップ:** K♦8♦3♠。BBがチェック。
- **アクション:** あなたの最適アクションは？
  - ① 33%ポットでCベット
  - ② 75%ポットでCベット
  - ③ チェック

> **解答: ① 33%ポットでCベット**
>
> **解説:** ナッツフラッシュドローは強力なセミブラフハンドです。小さいサイズでベットすることで、相手のコールを引き出しつつ、ターンで大きなポットを築く準備ができます。ソルバーでこのようなスポットを解析する際、ハンドサンプリングを12.5%程度に設定すると、計算時間を大幅に短縮しつつ、EVの誤差を最小限に抑えることができます。何度も解析を回す研究には効率的な設定です。

---

**【クイズ09】**
- **状況:** 9-max, 40BB。COが2.2BBにレイズ。あなたはBTNで8♠8♣。
- **フロップ:** 7♠6♠5♦。COがCベット。あなたはコール。
- **ターン:** A♠。COが再度ベット。あなたの最適アクションは？
  - ① レイズ
  - ② コール
  - ③ フォールド

> **解答: ① レイズ**
>
> **解説:** あなたはターンでフラッシュを完成させました。相手のダブルバレルに対して、コールするだけではバリューを取り逃す可能性があります。レイズすることで、相手のセットやツーペアから最大限の価値を引き出します。ソルバーでこのラインを分析する際、ターンのレイズサイズとして「ポット」と「オールイン」を許可すれば、40BBのスタック深度における最適なプレイを正確に再現できます。

---

**【クイズ10】**
- **状況:** 6-max, 100BB。あなたはUTGでT♠9♠。GTOではこのハンドはレイズとフォールドの混合戦略となる。
- **アクション:** この混合戦略を実戦でどう再現する？
  - ① 常にレイズする
  - ② ハンドのスート（♠♥♦♣）を使ってランダム化する
  - ③ 常にフォールドする

> **解答: ② ハンドのスート（♠♥♦♣）を使ってランダム化する**
>
> **解説:** 50%の頻度なら「赤のスートならレイズ、黒ならフォールド」のように、カードのスートを使ってランダム化するのが実戦的です。ソルバーのランダム化精度を3%程度に設定すると、このような物理的な方法で再現しやすくなります。常に同じアクションを取ると、相手にエクスプロイトされる隙を与えてしまいます。

---

### 1-2 ノードロックと仮説検証
ソルバーを実戦に合わせるには、相手の傾向をノードロックで仮定し、EV差を読み解く力が不可欠です。「この相手はフロップでベットしすぎる」といった仮説を数値化し、GTO戦略と比較することで、机上の戦略がフィールド特有の武器に進化します。本節では、ノードロックで仮説を検証し、最適な調整案を見つけ出すプロセスを学びます。

**【クイズ11】**
- **状況:** BTN vs BB。フロップK♣8♦4♦。あなたはBB。BTNのCベット率がGTOより明らかに高い（例：+15%）と分析済み。
- **ハンド:** T♦9♦（フラッシュドロー）
- **アクション:** あなたの最適アクションは？
  - ① チェックレイズ
  - ② チェックコール
  - ③ チェックフォールド

> **解答: ① チェックレイズ**
>
> **解説:** 相手のCベットレンジにブラフが多く含まれると仮定できるため、あなたのチェックレイズ（セミブラフ）はより効果的になります。ソルバーのノードロック機能でBTNのCベット頻度をGTO比+15%に固定して再計算すると、BB側のチェックレイズのEVが上昇することが確認できます。

---

**【クイズ12】**
- **状況:** 同スポットで、あなたはBB。相手のBTNはターンでダブルバレルを打った後、リバーではチェックすることが多い（ブラフを諦める傾向）。
- **フロップ:** K♣8♦4♦。**ターン:** T♠。
- **ハンド:** A♠8♠（ミドルペア）
- **アクション:** ターンの相手のベットに対するあなたの最適アクションは？
  - ① コール
  - ② レイズ
  - ③ フォールド

> **解答: ① コール**
>
> **解説:** 相手がリバーでブラフを諦める傾向があるなら、ターンでコールしてリバーのショーダウンを目指すプレイの価値が上がります。ソルバーで相手のリバーでのベット頻度を低くノードロックすると、BB側のターンでのコールEVが上昇し、フォールドすべきだったハンドの一部がコールに変わります。

---

**【クイズ13】**
- **状況:** CO vs BTN, 60BB。あなたはBTN。COのプレイヤーはプリフロップで3betに対して常に4betオールインかフォールドしかしない極端な戦略を取る。
- **ハンド:** A♠5♠
- **アクション:** あなたの3ベット戦略はどう調整する？
  - ① 3ベットブラフの頻度を上げる
  - ② 3ベットブラフの頻度を下げる
  - ③ 変更しない

> **解答: ① 3ベットブラフの頻度を上げる**
>
> **解説:** 相手がコールを選択しないため、あなたの3ベットブラフはフォールドエクイティが非常に高くなります。ソルバーで相手のコールアクションをノードロックで削除すると、A5sのようなブロッカーを持つハンドでの3ベットブラフのEVが大幅に上昇し、より積極的に行うべきだと分かります。

---

**【クイズ14】**
- **状況:** 6-max, 40BB。あなたはBB。BTNのプレイヤーはフロップのCベット後、ターンではほとんどチェックする（アグレッシブだが継続性がない）。
- **フロップ:** Q♠ 9♠ 5♦。BTNがCベット。
- **ハンド:** T♥8♥（ガットショット）
- **アクション:** あなたの最適アクションは？
  - ① チェックコール
  - ② チェックレイズ
  - ③ チェックフォールド

> **解答: ① チェックコール**
>
> **解説:** 相手がターンでチェックする傾向が強いなら、フロップでコールしてターンで相手がチェックした後にベットする（プローブベット）機会を窺うのが有効です。ソルバーでBTNのターンベット頻度を低くノードロックすると、BB側のフロップでのコールEVが上昇します。

---

**【クイズ15】**
- **状況:** BTN vs BB。あなたはBTN。BBのプレイヤーはリバーで決してブラフキャッチしない（常に強いハンドを要求する）。
- **リバー:** A♠ 7♦ 4♣ 4♦ 2♠。BBがチェック。
- **ハンド:** T♠9♠（ブラフ）
- **アクション:** あなたのベットサイズはどう調整する？
  - ① 小さいサイズでベットする
  - ② 大きいサイズでベットする
  - ③ チェックする

> **解答: ① 小さいサイズでベットする**
>
> **解説:** 相手がブラフキャッチしないなら、ブラフを成功させるために大きなベットをする必要はありません。最小限のベットで最大限のフォールドエクイティを得られます。ソルバーでBBのコールレンジを強いハンドのみにノードロックすると、小さいサイズのブラフベットのEVが最も高くなります。

---

**【クイズ16】**
- **状況:** 6-max, 100BB。あなたはBB。UTGのプレイヤーがGTOよりタイトにオープンしている（例：17%→12%）。
- **ハンド:** K♠J♠
- **アクション:** あなたの3ベット戦略はどう調整する？
  - ① 3ベットブラフの頻度を上げる
  - ② 3ベットブラフの頻度を下げる
  - ③ 変更しない

> **解答: ② 3ベットブラフの頻度を下げる**
>
> **解説:** 相手のオープンレンジが強くなっているため、あなたの3ベットブラフは成功しにくくなります。ソルバーでUTGのオープンレンジをタイトなものにノードロックすると、BB側の3ベットブラフ（KJsなど）のEVが低下し、コールやフォールドの頻度が上がります。

---

**【クイズ17】**
- **状況:** BTN vs BB。あなたはBTN。BBのプレイヤーが3ベットに対して過剰にフォールドする（例：GTO 40%→実戦 60%）。
- **ハンド:** 8♦7♦
- **アクション:** あなたのオープン戦略はどう調整する？
  - ① オープンレンジを広げる
  - ② オープンレンジを狭める
  - ③ 変更しない

> **解答: ① オープンレンジを広げる**
>
> **解説:** 相手が3ベットに降りすぎるなら、あなたのオープンレイズはより利益的になります。ソルバーでBBの3ベットコール/4ベット頻度を下げ、フォールド頻度をノードロックすると、BTN側のオープンレンジ全体のEVが上昇し、87sのような投機的なハンドでもオープンが正当化されます。

---

**【クイズ18】**
- **状況:** 6-max, 50BB。あなたはSB。COのプレイヤーが非常にアグレッシブで、どんなハンドでもオープンしてくる。
- **ハンド:** A♠T♠
- **アクション:** あなたの3ベット戦略はどう調整する？
  - ① 3ベットのバリューレンジを広げる
  - ② 3ベットのバリューレンジを狭める
  - ③ 変更しない

> **解答: ① 3ベットのバリューレンジを広げる**
>
> **解説:** 相手のレンジが非常に広いため、ATsのような通常は中程度の強さのハンドも、相手のレンジに対しては非常に強い「バリューハンド」として扱えます。ソルバーでCOのオープンレンジを非常に広くノードロックすると、SB側のATsでの3ベットがブラフではなくバリューベットとして高いEVを持つことが分かります。

---

**【クイズ19】**
- **状況:** BTN vs BB。あなたはBTN。BBのプレイヤーはフロップのCベットに対してほとんどコールしかせず、レイズを全くしない。
- **フロップ:** T♠8♦3♣。BBがチェック。
- **ハンド:** A♠K♠
- **アクション:** あなたのCベット戦略はどう調整する？
  - ① Cベットの頻度を上げる
  - ② Cベットの頻度を下げる
  - ③ 変更しない

> **解答: ① Cベットの頻度を上げる**
>
> **解説:** 相手がレイズで反撃してこないなら、あなたはCベットのリスクが低減します。AKのようなハンドでも、チェックされる心配なく積極的にベットしてポットを奪いにいけます。ソルバーでBBのチェックレイズ頻度を0%にノードロックすると、BTN側のCベット頻度が上昇し、EVも改善します。

---

**【クイズ20】**
- **状況:** あなたは、ある特定の相手とのヘッズアップのハンドを大量にソルバーで分析し、調整戦略を立てた。
- **アクション:** その調整戦略を他のプレイヤーにも同じように適用すべきか？
  - ① はい、常に適用すべき
  - ② いいえ、相手ごとに再評価すべき
  - ③ 最初の10ハンドだけ試すべき

> **Respuesta: ② いいえ,相手ごとに再評価すべき**
>
> **Explicación:** あるプレイヤーに対するエクスプロイト戦略は、そのプレイヤー特有のリーク（弱点）に基づいています。他のプレイヤーが同じリークを持っているとは限りません。GTO戦略をベースラインとしつつ、相手ごとに観察→仮説→検証のサイクルを回し、個別の調整を行うことが重要です。

---

### 1-3 出力の読み解きと可視化
ソルバーが吐き出す膨大な情報の中で、どこに目を配れば良いのか。EV差、頻度、レンジの構造、コンボの残存率、ラインごとの期待値。それぞれを整理し、実戦で即決できる指標に翻訳するスキルが必要です。私は毎回、Aggregate Report→Node EV→Strategy Matrix→Range Explorerの順で目を通し、スクリーンショットではなく簡易表に落とし込む癖を付けています。これを怠ると、翌日にはデータの意味を忘れ、同じシミュレーションを回すはめになります。本節では、数値の優先順位、ヒートマップの読み方、コンボ比較の基礎をドリル化しました。正しく読み解ければ、ソルバー出力は単なる色分布から、次のアクションを導く羅針盤に変わります。

**【Ejercicio 21】**
- **Situación:** BTN vs BB, revisando el Informe Agregado del flop. El EV de C-bet es +0.21, el EV de check es +0.18.
- **Board:** A♣ 9♠ 4♣
- **Acción:** ¿Cuál es la frecuencia de apuesta óptima?
  - ① Apostar 100%
  - ② Apostar 70%
  - ③ Apostar 0%

> **Respuesta: ② Apostar 70%**
>
> **Explicación:** Una diferencia de EV de 0.03 es significativa, pero la línea de check es similar. Limitarlo a aproximadamente el 70% es la salida de GTO. El 100% es explotable, y el 0% es abandonar EV.

---

**【Ejercicio 22】**
- **Situación:** Mismo board, el solver muestra una "Frecuencia Mínima de Defensa" del 63%.
- **Board:** A♣ 9♠ 4♣
- **Acción:** ¿Qué se debe tener en cuenta en la defensa de la BB?
  - ① Continuar con el 63% del rango
  - ② Continuar con el 37% del rango
  - ③ Continuar con el 50% del rango

> **Respuesta: ① Continuar con el 63% del rango**
>
> **Explicación:** MDF del 63% significa que el límite de fold es del 37%. La BB necesita defender el 63% de su rango pagando o subiendo.

---

**【Ejercicio 23】**
- **Situación:** La Matriz de Estrategia del Solver resalta verde (apuesta), azul (check) y rojo (subida).
- **Board:** K♠ 7♣ 2♦
- **Acción:** ¿Cómo interpretar una pantalla de 80% verde, 20% azul?
  - ① Siempre apostar
  - ② Apostar el 80% de las veces, checkear el 20%
  - ③ Checkear el 80% de las veces, apostar el 20%

> **Respuesta: ② Apostar el 80% de las veces, checkear el 20%**
>
> **Explicación:** Los colores de la Matriz de Estrategia indican la frecuencia. Verde = apuesta 80%, azul = check 20%. No lo malinterpretes.

---

**【Ejercicio 24】**
- **Situación:** El Explorador de Rango muestra "Conteo de Combos". El conteo de combos para A♠K♠ es 1, y para A♠K♦ es 1.
- **Board:** No revelado
- **Acción:** ¿Qué significa?
  - ① Existe una forma para cada combo de palo
  - ② Hay 2 formas en total
  - ③ Hay 4 combos

> **Respuesta: ① Existe una forma para cada combo de palo**
>
> **Explicación:** El solver cuenta los combos específicos como 1 unidad. Los suited son 1 combo, los offsuit se muestran como 4 combos.

---

**【Ejercicio 25】**
- **Situación:** Verificando el EV de Nodo. El EV de tu línea cambia de +2.3BB a +2.1BB.
- **Board:** Q♦ 9♦ 5♣ 3♠
- **Acción:** ¿Interpretación de este cambio?
  - ① La línea que ganaba 2.3BB ahora gana 2.1BB
  - ② Se convirtió en una línea que pierde 2.3BB
  - ③ La pérdida de 0.2BB es insignificante

> **Respuesta: ① La línea que ganaba 2.3BB ahora gana 2.1BB**
>
> **Explicación:** El EV de Nodo es el valor esperado al tomar esa línea. Un cambio de + a + es una disminución de la ganancia. No debe ignorarse; la causa debe ser investigada.

---

**【Ejercicio 26】**
- **Situación:** El Informe Agregado en el river muestra "Proporción de Bluff 0.38".
- **Board:** T♠ 6♦ 3♦ 3♣ K♦
- **Acción:** ¿Interpretación correcta?
  - ① 1 de valor por 0.38 de bluff
  - ② 1 de bluff por 0.38 de valor
  - ③ El 38% son bluffs

> **Respuesta: ① 1 de valor por 0.38 de bluff**
>
> **Explicación:** La Proporción de Bluff es la proporción de bluffs por 1 de valor. 0.38 significa que los bluffs son aproximadamente el 27.5% (0.38/1.38). No es un porcentaje simple.

---

**【Ejercicio 27】**
- **Situación:** En el gráfico de diferencia de EV, la línea roja (EV del héroe) tiene una suave pendiente descendente.
- **Board:** No revelado
- **Acción:** ¿Qué sugiere?
  - ① La línea elegida está perdiendo EV
  - ② El rango del oponente está perdiendo EV
  - ③ Es un error insignificante

> **Respuesta: ① La línea elegida está perdiendo EV**
>
> **Explicación:** Una línea roja descendente es una disminución del EV del héroe. El oponente es la línea azul. Ignorarlo conduce a un aprendizaje incorrecto.

---

**【Ejercicio 28】**
- **Situación:** Algunas celdas en la Matriz de Estrategia muestran 0.0%.
- **Board:** A♥ J♦ 7♣
- **Acción:** ¿Cómo manejarlo?
  - ① Excluir completamente
  - ② Tratar como una línea de baja frecuencia
  - ③ Marcar como objetivo de explotación

> **Respuesta: ② Tratar como una línea de baja frecuencia**
>
> **Explicación:** 0.0% es solo una pantalla cero debido al procesamiento de muestreo; puede existir una frecuencia extremadamente pequeña. La exclusión completa es peligrosa. Es demasiado pronto para juzgar la explotación.

---

**【Ejercicio 29】**
- **Situación:** Aplicando el filtro "Top Pair o Mejor" en el Explorador de Rango.
- **Board:** K♦ 8♣ 2♣
- **Acción:** ¿Qué se mostrará?
  - ① Combos y frecuencia de top pair o mejor
  - ② Todas las cartas altas
  - ③ Solo combos de bluff

> **Respuesta: ① Combos y frecuencia de top pair o mejor**
>
> **Explicación:** El filtro muestra los combos y la frecuencia de acción adoptada para la categoría especificada. No se incluyen cartas altas ni bluffs.

---

**【Ejercicio 30】**
- **Situación:** Comparando el EV de múltiples líneas. Línea A: +1.8BB, Línea B: +1.6BB, Línea C: +1.0BB.
- **Board:** No revelado
- **Acción:** ¿Cuál es la decisión recomendada?
  - ① Jugar principalmente la línea A con el EV máximo
  - ② Seleccionar aleatoriamente las 3 líneas por igual
  - ③ Adoptar la línea C con el EV más bajo

> **Respuesta: ① Jugar principalmente la línea A con el EV máximo**
>
> **Explicación:** Cuando la diferencia de EV es clara, la línea de EV máximo es la base, y el ajuste de frecuencia se realiza según sea necesario. La selección igual o las líneas de bajo EV reducen el valor esperado.

---

## Capítulo 2: Flujo de Trabajo por Spot
### 2-1 Construcción del Análisis Pre-flop
El pre-flop a menudo se considera terminado una vez que se ingresan los rangos y los tamaños, pero en realidad es el proceso más propenso a errores. La diferencia de stack entre posiciones, el tamaño de re-raise del defensor, la cantidad de ante, la configuración del rake: reflejar correctamente estos elementos y graficar los resultados es la esencia del análisis pre-flop. Desde el historial de manos de high stakes en línea, primero extraigo las frecuencias reales de VPIP, 3-bet y 4-bet, y luego creo un borrador de corrección comparando esos datos con la salida del solver. Además, visualizo la pérdida de EV para cada tamaño de re-raise, cuantifico cuántos BB de error están ocurriendo y lo comparto con mis compañeros. En esta sección, convertiremos el proceso de investigación pre-flop en un ejercicio y perfeccionaremos la habilidad de actualizar eficientemente las tablas de rangos.

**【Ejercicio 31】**
- **Situación:** 6-max, 100BB, UTG vs BTN. El resultado del solver muestra una tasa de apertura de UTG del 17%. El registro del juego real fue del 14%.
- **Board:** No revelado
- **Acción:** ¿Qué ajuste es apropiado?
  - ① Adoptar el rango de UTG tal cual
  - ② Bloquear el nodo para que coincida con el 14% del juego real
  - ③ Verificar la diferencia entre el 17% y el 14% como una hipótesis

> **Respuesta: ③ Verificar la diferencia entre el 17% y el 14% como una hipótesis**
>
> **Explicación:** Primero, replica la diferencia con el bloqueo de nodos y mide el impacto en el EV. Ajustar inmediatamente al 14% pierde la línea de base de GTO.

---

**【Ejercicio 32】**
- **Situación:** El CO usa 2.2BB y 2.5BB en el campo. Configuración del árbol pre-flop.
- **Board:** No revelado
- **Acción:** ¿Cuál es la definición óptima del tamaño de la apuesta?
  - ① Solo 2.2BB
  - ② Solo 2.5BB
  - ③ Dos tamaños: 2.2BB y 2.5BB

> **Respuesta: ③ Dos tamaños: 2.2BB y 2.5BB**
>
> **Explicación:** Permite ambos tamaños y verifica cuál es superior en términos de diferencia de EV. Un solo tamaño no permite una comparación real.

---

**【Ejercicio 33】**
- **Situación:** SB vs BB, 40BB. El solver ha generado una tabla de rangos completa para la SB.
- **Board:** No revelado
- **Acción:** ¿Cuál es el paso importante al transferir los resultados a las notas del juego real?
  - ① Memorizar los combos tal cual
  - ② Solo guardar una captura de pantalla del diagrama de rangos
  - ③ Registrar la tasa de participación, la tasa de 3-bet y la tasa de call como números

> **Respuesta: ③ Registrar la tasa de participación, la tasa de 3-bet y la tasa de call como números**
>
> **Explicación:** El registro numérico facilita la comparación. La memorización o el guardado de imágenes por sí solos no se pueden verificar más tarde.

---

**【Ejercicio 34】**
- **Situación:** BTN vs BB, 100BB. El Informe Agregado muestra una diferencia de EV de +0.18BB.
- **Board:** No revelado
- **Acción:** ¿Cómo usar el informe?
  - ① Ignorar ya que la diferencia de EV es pequeña
  - ② Registrar la diferencia de EV y verificar la discrepancia con el juego real
  - ③ Solo referirse a la distribución de colores

> **Respuesta: ② Registrar la diferencia de EV y verificar la discrepancia con el juego real**
>
> **Explicación:** Una diferencia de EV de 0.18BB es importante. Compárala con las ganancias/pérdidas del juego real para identificar áreas de mejora.

---

**【Ejercicio 35】**
- **Situación:** 6-max, 80BB. Estás en el BTN. El oponente usa un 3-bet de 9BB en el pre-flop.
- **Board:** No revelado
- **Acción:** ¿Qué conjunto de tamaños debería comparar el solver?
  - ① 7BB, 9BB, 11BB
  - ② Solo 9BB
  - ③ 11BB, 13BB

> **Respuesta: ① 7BB, 9BB, 11BB**
>
> **Explicación:** Comparar tamaños cercanos te permite comprender la pérdida de EV de los tamaños incorrectos. Un solo tamaño no es una verificación.

---

**【Ejercicio 36】**
- **Situación:** El CO usa con frecuencia un 4-bet de 22BB. Haces 3-bet desde el BTN.
- **Board:** No revelado
- **Acción:** ¿Qué configuración se debe incorporar al solver?
  - ① Agregar un tamaño de 4-bet de 22BB
  - ② No permitir 4-bets
  - ③ Fijar el 4-bet en 30BB

> **Respuesta: ① Agregar un tamaño de 4-bet de 22BB**
>
> **Explicación:** Incorpora el tamaño del juego real en el árbol para la comparación. No permitirlo no lo replica, y 30BB no es realista.

---

**【Ejercicio 37】**
- **Situación:** Proceso de transferir los resultados pre-flop a una tabla de rangos.
- **Board:** No revelado
- **Acción:** ¿Cuál es el método eficiente?
  - ① Usar la exportación a Excel del solver
  - ② Colorear a mano
  - ③ Pegar capturas de pantalla

> **Respuesta: ① Usar la exportación a Excel del solver**
>
> **Explicación:** Exportar a Excel facilita la edición y comparación numérica. Hacerlo a mano es ineficiente, y las imágenes no se pueden editar.

---

**【Ejercicio 38】**
- **Situación:** Cuantificando un error pre-flop. El 3-bet del juego real en BTN vs BB es un -2% menor que en GTO.
- **Board:** No revelado
- **Acción:** ¿Cómo evaluarlo?
  - ① Diferencia insignificante
  - ② Calcular la pérdida de EV y priorizar
  - ③ Duplicar inmediatamente el 3-bet en el juego real

> **Respuesta: ② Calcular la pérdida de EV y priorizar**
>
> **Explicación:** Convertir la diferencia en EV revela la prioridad de mejora. Ignorarlo no conduce a ninguna mejora, y duplicarlo es una sobrecorrección.

---

**【Ejercicio 39】**
- **Situación:** 6-max, 100BB. El solver propone una mezcla para el rango de defensa de la BB.
- **Board:** No revelado
- **Acción:** ¿Cuál es el método recomendado para la aplicación en el juego real?
  - ① Memorizar la frecuencia de la mezcla tal cual
  - ② Extraer las manos principales y crear una sub-tabla para la banda de mezcla
  - ③ Foldear todo

> **Respuesta: ② Extraer las manos principales y crear una sub-tabla para la banda de mezcla**
>
> **Explicación:** Núcleo → siempre adoptar, límite → elegir según la situación. La memorización completa de la mezcla no es realista, y foldear todo es una pérdida de EV.

---

**【Ejercicio 40】**
- **Situación:** Después de la investigación pre-flop, decidiendo el procedimiento para aplicarlo en el juego real.
- **Board:** No revelado
- **Acción:** ¿Qué se debe priorizar?
  - ① Recordatorio antes de comenzar la sesión
  - ② Publicar el rango investigado en las redes sociales
  - ③ No enseñárselo a otros jugadores

> **Respuesta: ① Recordatorio antes de comenzar la sesión**
>
> **Explicación:** Revisar el rango antes del juego real y cargar los datos más recientes en tu mente es lo más importante. La publicación es opcional, y ocultar información por sí solo no te hará ganar.

---

### 2-2 Procedimiento de Análisis de Pozos con una Sola Subida
Los pozos con una sola subida (SRP) son frecuentes, y la eficiencia del análisis está directamente relacionada con la tasa de victorias. El proceso que sigo habitualmente es Base de datos → Frecuencia de manos → Agrupación de boards → Selección de boards representativos → Resolver → Informe comparativo → Actualización de notas de juego real. Especialmente, si cometes un error en la Agrupación de boards, corres el riesgo de aplicar los resultados de un board seco a un escenario húmedo y tomar la decisión opuesta en el juego real. Además, es esencial no confiar en los resultados del solver de una sola vez, sino volver a calcular los nodos del turn en adelante para verificar los errores. En esta sección, practicaremos el flujo de trabajo de análisis de SRP y los errores comunes a través de ejercicios.

**【Ejercicio 41】**
- **Situación:** BTN vs BB, flop K♠ 7♦ 2♣. ¿Categoría del board?
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Cuál es la clasificación de clúster apropiada?
  - ① Seco con carta alta
  - ② Húmedo
  - ③ Board con pareja

> **Respuesta: ① Seco con carta alta**
>
> **Explicación:** Una carta alta + cartas bajas, un board seco con baja amenaza de color o escalera. No es húmedo.

---

**【Ejercicio 42】**
- **Situación:** Mismo spot. El solver mezcla 33% y 75%.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Qué puntos clave escribir en las notas del juego real?
  - ① Solo 33%
  - ② 33% principal + 75% para As-alto con proyecto backdoor
  - ③ Solo 75%

> **Respuesta: ② 33% principal + 75% para As-alto con proyecto backdoor**
>
> **Explicación:** El 33% es el eje, y las manos con muchos proyectos backdoor adoptan el 75%. Registrarlo en detalle aumenta la reproducibilidad en el juego real.

---

**【Ejercicio 43】**
- **Situación:** BTN vs BB, flop T♣ 9♣ 4♠.
- **Board:** T♣ 9♣ 4♠
- **Acción:** ¿Categoría del board?
  - ① Escalera simple
  - ② Medio húmedo
  - ③ Monocolor

> **Respuesta: ② Medio húmedo**
>
> **Explicación:** Es húmedo porque existen cartas conectadas y un proyecto de color. No es monocolor.

---

**【Ejercicio 44】**
- **Situación:** Mismo board, cae un 8♦ en el turn.
- **Board:** T♣ 9♣ 4♠ 8♦
- **Acción:** ¿Es necesario volver a calcular?
  - ① El árbol del flop es suficiente
  - ② Resolver el turn en adelante por separado
  - ③ Calcular todo manualmente

> **Respuesta: ② Resolver el turn en adelante por separado**
>
> **Explicación:** Carta que completa la escalera. Resolver el nodo del turn individualmente aumenta la precisión.

---

**【Ejercicio 45】**
- **Situación:** La salida del solver muestra una frecuencia de check-raise de la BB del 12%.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Aplicación al juego real?
  - ① Memorizar todas las líneas del 12%
  - ② Extraer solo los combos principales (set, proyecto fuerte)
  - ③ Ignorar el raise

> **Respuesta: ② Extraer solo los combos principales (set, proyecto fuerte)**
>
> **Explicación:** Las líneas de baja frecuencia son más reproducibles si se resumen en combos representativos. La memorización completa es imposible.

---

**【Ejercicio 46】**
- **Situación:** BTN vs BB, flop A♦ 6♠ 2♠. El solver recomienda un 60% de check.
- **Board:** A♦ 6♠ 2♠
- **Acción:** ¿Por qué hay tantos checks?
  - ① La ventaja de rango es baja
  - ② El board es húmedo
  - ③ El rango principal son las nuts

> **Respuesta: ① La ventaja de rango es baja**
>
> **Explicación:** Con un As alto, la BB defiende muchos Ases. La ventaja de rango del BTN es baja, por lo que aumenta la frecuencia de check.

---

**【Ejercicio 47】**
- **Situación:** Realizando un "turn cabin" (Resolver Flop → Resolver Turn).
- **Board:** Q♠ 9♠ 5♦ 2♥
- **Acción:** ¿Cuál es la preparación importante?
  - ① Agregar una línea de lead en el turn
  - ② Eliminar el tamaño incorrecto del flop
  - ③ Decidir primero el tamaño del river

> **Respuesta: ① Agregar una línea de lead en el turn**
>
> **Explicación:** Si no se permite que el OOP tome la iniciativa en el turn, el análisis del river se distorsiona. La definición del tamaño es importante.

---

**【Ejercicio 48】**
- **Situación:** Resumiendo la salida del solver en una Hoja de Calor.
- **Board:** No revelado
- **Acción:** ¿Qué indicador priorizar en un SRP?
  - ① Frecuencia de C-bet y MDF
  - ② Nombre del jugador
  - ③ Tiempo de apuesta

> **Respuesta: ① Frecuencia de C-bet y MDF**
>
> **Explicación:** En un SRP, la frecuencia de CB y el MDF del defensor son lo más importante. El nombre del jugador o el tiempo son irrelevantes.

---

**【Ejercicio 49】**
- **Situación:** En el registro del juego real, el CB del BTN es un -8% menor que en el solver.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Cuál es la respuesta prioritaria?
  - ① Convertir la diferencia de frecuencia en EV
  - ② Simplemente aumentar el número de veces
  - ③ Ignorar

> **Respuesta: ① Convertir la diferencia de frecuencia en EV**
>
> **Explicación:** Calcular cuántos BB de pérdida representa el -8% y juzgar la prioridad. Aumentar ciegamente podría ser contraproducente.

---

**【Ejercicio 50】**
- **Situación:** Terminando el análisis de SRP y compartiendo el informe.
- **Board:** No revelado
- **Acción:** ¿Qué elementos incluir en el informe?
  - ① Clasificación del board, frecuencia, diferencia de EV, plan de ajuste
  - ② Solo tus impresiones
  - ③ Solo capturas de pantalla

> **Respuesta: ① Clasificación del board, frecuencia, diferencia de EV, plan de ajuste**
>
> **Explicación:** Un informe reproducible necesita números y una guía de ajuste. Las impresiones por sí solas no se transmiten a los demás, y las imágenes por sí solas carecen de contexto.

---

### 2-3 Pozos 3-bet y Análisis de Nodos Profundos
Los pozos 3-bet tienen una relación stack-pozo baja, lo que limita los tamaños de apuesta en el turn y el river, requiriendo un flujo de trabajo diferente al de los SRP. Especialmente en pozos 3-bet con stacks profundos, la gestión del rango de check en el flop, la línea de polarización en el turn y la frecuencia de overbet en el river marcan la diferencia. Cuando analizo pozos 3-bet, empiezo resolviendo pre-flop → flop, luego recalculo solo las cartas principales en el turn con un script, podo las líneas marginales y luego lo anoto. Esto evita perder tiempo en información innecesaria y me permite recordar solo las bifurcaciones importantes en el juego real. En esta sección, confirmemos los puntos clave del análisis de pozos 3-bet con ejercicios.

**【Ejercicio 51】**
- **Situación:** El BTN hace 3-bet a la SB (9BB), la SB paga. Flop K♠ T♠ 3♦.
- **Board:** K♠ T♠ 3♦
- **Acción:** ¿Qué tamaño de CB sugiere el solver?
  - ① Solo 33%
  - ② 20% y 60%
  - ③ 50% y all-in

> **Respuesta: ② 20% y 60%**
>
> **Explicación:** En pozos 3-bet, es común una mezcla de apuestas de rango de tamaño bajo y líneas de polarización de tamaño medio. El 33% es un poco grande, y el all-in es excesivo.

---

**【Ejercicio 52】**
- **Situación:** Mismo spot, la SB considera un check-raise.
- **Board:** K♠ T♠ 3♦
- **Acción:** ¿Frecuencia de check-raise?
  - ① Alta frecuencia
  - ② Baja frecuencia (aproximadamente 8%)
  - ③ 0%

> **Respuesta: ② Baja frecuencia (aproximadamente 8%)**
>
> **Explicación:** La SB tiene combos de nuts limitados, y el check-raise es de baja frecuencia. El 0% no deja margen para bluffs, y una alta frecuencia es excesiva.

---

**【Ejercicio 53】**
- **Situación:** Cae un 9♣ en el turn en un pozo 3-bet.
- **Board:** K♠ T♠ 3♦ 9♣
- **Acción:** ¿Cuál es la línea óptima del BTN?
  - ① Check de alta frecuencia en el turn
  - ② Apostar 75% en el turn
  - ③ All-in

> **Respuesta: ① Check de alta frecuencia en el turn**
>
> **Explicación:** La carta conectada mejora la EQ del rango de la SB. El BTN protege su rango con un check. Una apuesta consecutiva del 75% es excesiva.

---

**【Ejercicio 54】**
- **Situación:** River Q♦ en un pozo 3-bet. El BTN tiene la parte superior del rango.
- **Board:** K♠ T♠ 3♦ 9♣ Q♦
- **Acción:** ¿Tamaño recomendado?
  - ① 75% del pozo
  - ② All-in (polarizado)
  - ③ 33%

> **Respuesta: ② All-in (polarizado)**
>
> **Explicación:** En el river, las nuts aumentan, y construir una línea de polarización con un all-in es óptimo. El 75% es un valor insuficiente, y el 33% es delgado.

---

**【Ejercicio 55】**
- **Situación:** Al analizar un pozo 3-bet, ¿por qué recalcular el nodo del turn?
- **Board:** No revelado
- **Acción:** ¿Cuál es la razón correcta?
  - ① Para alargar el tiempo de cálculo
  - ② Para capturar con precisión el cambio de EQ para cada carta del turn
  - ③ Para que la distribución de colores se vea bien

> **Respuesta: ② Para capturar con precisión el cambio de EQ para cada carta del turn**
>
> **Explicación:** El recálculo es necesario porque el impacto de la carta del turn es grande. No se trata de ganar tiempo ni de estética.

---

**【Ejercicio 56】**
- **Situación:** Verificando la defensa del rango de la SB en un pozo 3-bet. El MDF es del 54%.
- **Board:** No revelado
- **Acción:** ¿Qué significa?
  - ① La SB defiende el 54% de su rango
  - ② La SB defiende el 46%
  - ③ El BTN defiende el 54%

> **Respuesta: ① La SB defiende el 54% de su rango**
>
> **Explicación:** MDF = Tasa Mínima de Defensa. La SB continúa el 54%. No es el recíproco ni el BTN.

---

**【Ejercicio 57】**
- **Situación:** Pozo 3-bet con 150BB de profundidad. Agregas un overbet al árbol.
- **Board:** No revelado
- **Acción:** ¿En qué calle debería permitirse?
  - ① Solo en el flop
  - ② Turn y river
  - ③ Prohibido en todas

> **Respuesta: ② Turn y river**
>
> **Explicación:** Con stacks profundos, el overbet es importante en el turn y el river. No aparece mucho en el flop. Prohibirlo resulta en una pérdida de EV.

---

**【Ejercicio 58】**
- **Situación:** La salida del solver muestra una frecuencia de apuesta en el turn del BTN del 45%.
- **Board:** Q♣ J♠ 5♠ 4♦
- **Acción:** ¿Cómo usarlo en el juego real?
  - ① Aleatorizar con las cartas de la baraja para mantener el 45%
  - ② Siempre apostar
  - ③ Siempre checkear

> **Respuesta: ① Aleatorizar con las cartas de la baraja para mantener el 45%**
>
> **Explicación:** La frecuencia del turn se replica con aleatorización. Apostar/checkear siempre se desvía de GTO.

---

**【Ejercicio 59】**
- **Situación:** La SB tiene un rango de check en el flop en un pozo 3-bet.
- **Board:** A♠ 8♣ 4♦
- **Acción:** ¿Cuál es el propósito principal del rango de check?
  - ① Proteger el rango
  - ② Inducir un fold inmediato
  - ③ Consumir el banco de tiempo

> **Respuesta: ① Proteger el rango**
>
> **Explicación:** Hacer check protege la parte superior del rango y asegura el valor en calles posteriores. No está relacionado con inducir folds o el tiempo.

---

**【Ejercicio 60】**
- **Situación:** Registro después del análisis de un pozo 3-bet.
- **Board:** No revelado
- **Acción:** ¿Qué contenido de nota es importante?
  - ① Proporción de check en el flop, tamaño principal en el turn, proporción de polarización en el river
  - ② Solo tus impresiones
  - ③ Solo el nombre del oponente

> **Respuesta: ① Proporción de check en el flop, tamaño principal en el turn, proporción de polarización en el river**
>
> **Explicación:** Registrar números y tamaños lo hace reproducible. Las impresiones o los nombres por sí solos no son útiles.

---

## Capítulo 3: Aplicación Práctica y Aprendizaje Continuo
### 3-1 Verbalización de Frecuencias y Decisión Rápida
Es difícil aplicar directamente las frecuencias obtenidas del solver al juego. He perfeccionado mi capacidad de decisión rápida expresando las frecuencias como frases cortas de "situación × decisión" y convirtiéndolas en una lista de verificación. Por ejemplo, "Board seco en BTN vs BB: apuesta de rango del 33%, 75% con dos backdoors". En esta sección, practicaremos convertir las frecuencias en lenguaje práctico y crear frases que se puedan recordar al instante.

**【Ejercicio 61】**
- **Situación:** BTN vs BB, en un board K♠ 7♦ 2♣, la apuesta principal es del 33%.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Cómo lo expresarías?
  - ① "Apostar todo en seco"
  - ② "33% en seco, 75% con dos backdoors"
  - ③ "Checkear todo en seco"

> **Respuesta: ② "33% en seco, 75% con dos backdoors"**
>
> **Explicación:** Anotar la situación y la diferencia juntas facilita el recuerdo. Las expresiones extremas pueden llevar a malentendidos.

---

**【Ejercicio 62】**
- **Situación:** SB vs BB, board A♦ 6♠ 2♠. Se recomienda un 60% de check.
- **Board:** A♦ 6♠ 2♠
- **Acción:** ¿Frase?
  - ① "Priorizar check en board bajo con As"
  - ② "Apostar en board bajo con As"
  - ③ "Donk en board bajo con As"

> **Respuesta: ① "Priorizar check en board bajo con As"**
>
> **Explicación:** Verbaliza la característica de priorizar el check. La apuesta total o el donk son incorrectos.

---

**【Ejercicio 63】**
- **Situación:** BTN vs BB, el 9♣ en el turn cambia la EQ. 70% de check.
- **Board:** K♠ T♠ 3♦ 9♣
- **Acción:** ¿Frase?
  - ① "Conexión en el turn, desacelerar el rango"
  - ② "Conexión en el turn, línea de polarización"
  - ③ "Conexión en el turn, apuesta de rango"

> **Respuesta: ① "Conexión en el turn, desacelerar el rango"**
>
> **Explicación:** Expresa brevemente que la frecuencia de apuestas disminuye debido al cambio de EQ.

---

**【Ejercicio 64】**
- **Situación:** Pozo 3-bet, alta frecuencia de all-in en el river.
- **Board:** K♠ T♠ 3♦ 9♣ Q♦
- **Acción:** ¿Frase?
  - ① "Carta que aumenta las nuts = all-in"
  - ② "Carta que aumenta las nuts = check"
  - ③ "Carta que aumenta las nuts = mini-apuesta"

> **Respuesta: ① "Carta que aumenta las nuts = all-in"**
>
> **Explicación:** Indica de manera concisa que un aumento en la proporción de nuts → expansión del tamaño de polarización.

---

**【Ejercicio 65】**
- **Situación:** BTN vs BB, en el river, la Proporción de Bluff es 0.38.
- **Board:** T♠ 6♦ 3♦ 3♣ K♦
- **Acción:** ¿Frase?
  - ① "1 de valor por 0.4 de bluff"
  - ② "1 de bluff por 0.4 de valor"
  - ③ "40% de bluff"

> **Respuesta: ① "1 de valor por 0.4 de bluff"**
>
> **Explicación:** Recordar la proporción de bluff como una relación facilita el recálculo. La expresión del 40% puede llevar a malentendidos.

---

**【Ejercicio 66】**
- **Situación:** CO vs BTN, el 4-bet pre-flop de 22BB es común.
- **Board:** No revelado
- **Acción:** ¿Frase?
  - ① "CO 4-bet = 22BB"
  - ② "CO 4-bet = 30BB"
  - ③ "CO no hace 4-bet"

> **Respuesta: ① "CO 4-bet = 22BB"**
>
> **Explicación:** Recuerda brevemente el tamaño del juego real.

---

**【Ejercicio 67】**
- **Situación:** Frecuencia de check del 65% cuando cae una carta en blanco en el turn en un SRP.
- **Board:** K♠ 7♦ 2♣ 2♥
- **Acción:** ¿Frase?
  - ① "En blanco = mantener el rango"
  - ② "En blanco = overbet"
  - ③ "En blanco = rendirse"

> **Respuesta: ① "En blanco = mantener el rango"**
>
> **Explicación:** Indica claramente que no se cambia la política con una carta en blanco. No es un overbet ni una rendición.

---

**【Ejercicio 68】**
- **Situación:** Cómo recordar el MDF del 63% de la BB en el juego real.
- **Board:** No revelado
- **Acción:** ¿Frase?
  - ① "Foldear el 40% del tamaño de la apuesta"
  - ② "Foldear el 60% del tamaño de la apuesta"
  - ③ "Foldear el 80% del tamaño de la apuesta"

> **Respuesta: ① "Foldear el 40% del tamaño de la apuesta"**
>
> **Explicación:** MDF 63% → fold 37% ≈ 40%. Se puede recordar de forma concisa.

---

**【Ejercicio 69】**
- **Situación:** El overbet en el turn en un pozo 3-bet es del 20%.
- **Board:** Q♣ J♠ 5♠ 4♦
- **Acción:** ¿Frase?
  - ① "Carta de aumento rápido de EQ = 20% over"
  - ② "Carta de aumento rápido de EQ = siempre over"
  - ③ "Carta de aumento rápido de EQ = prohibido over"

> **Respuesta: ① "Carta de aumento rápido de EQ = 20% over"**
>
> **Explicación:** Anota la condición de activación y la frecuencia. Siempre o prohibido son incorrectos.

---

**【Ejercicio 70】**
- **Situación:** Replicando la frecuencia del solver con cartas físicas.
- **Board:** No revelado
- **Acción:** ¿Frase recomendada?
  - ① "Decidir con un dado"
  - ② "Decidir con el palo de una carta"
  - ③ "Decidir por tiempo"

> **Respuesta: ② "Decidir con el palo de una carta"**
>
> **Explicación:** Usar los 4 palos para incrementos del 25% es preciso. Los dados son difíciles de replicar para frecuencias finas, y el juicio por tiempo es inexacto.

---

### 3-2 Diseño de Ajustes desde la Línea Base de GTO
GTO es meramente una línea base; en la práctica, necesitas hacer ajustes finos basados en los errores de tu oponente. Sin embargo, los ajustes solo son efectivos cuando tienes una línea base. Los mejores profesionales que observé en el Evento Principal de la WSOP primero dominaron el equilibrio, luego aplicaron un 10-20% de ajuste para explotar las tendencias del oponente. En esta sección, aprenderemos cómo traducir los resultados del bloqueo de nodos en valores de ajuste.

**【Ejercicio 71】**
- **Situación:** El oponente foldea demasiado en el turn. Fold +15%.
- **Board:** Q♠ 9♠ 5♦ 2♥
- **Acción:** ¿Ajuste?
  - ① Aumentar la frecuencia de bluff
  - ② Disminuir la frecuencia de bluff
  - ③ Dejar de apostar

> **Respuesta: ① Aumentar la frecuencia de bluff**
>
> **Explicación:** Contra un fold excesivo, aumentar los bluffs aumenta el EV. Disminuirlos es una oportunidad perdida.

---

**【Ejercicio 72】**
- **Situación:** El oponente no hace apuestas de valor delgadas en el river.
- **Board:** A♠ 7♦ 4♣ 4♦ 2♠
- **Acción:** ¿Ajuste?
  - ① Reducir el rango de call
  - ② Ampliar el rango de call
  - ③ Aumentar la frecuencia de raise

> **Respuesta: ① Reducir el rango de call**
>
> **Explicación:** El valor se vuelve más delgado → solo se apuestan manos fuertes → baja el MDF y aumenta los folds.

---

**【Ejercicio 73】**
- **Situación:** El oponente sube en exceso en el flop (+10%).
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Ajuste?
  - ① Aumentar los 3-bets de bluff en el flop
  - ② Disminuir el tamaño de la apuesta
  - ③ Foldear inmediatamente

> **Respuesta: ① Aumentar los 3-bets de bluff en el flop**
>
> **Explicación:** Contraataca un raise excesivo con un 3-bet para recuperar la diferencia de EV. Cambiar solo el tamaño tiene poco efecto.

---

**【Ejercicio 74】**
- **Situación:** El oponente usa con frecuencia tamaños pequeños en el turn.
- **Board:** T♣ 9♣ 4♠ 8♦
- **Acción:** ¿Ajuste?
  - ① Aumentar la frecuencia de raise
  - ② Aumentar la frecuencia de fold
  - ③ Solo pagar

> **Respuesta: ① Aumentar la frecuencia de raise**
>
> **Explicación:** El uso excesivo de tamaños pequeños sugiere un rango debilitado. Toma EV con un raise.

---

**【Ejercicio 75】**
- **Situación:** El oponente hace pocos 3-bets pre-flop.
- **Board:** No revelado
- **Acción:** ¿Ajuste?
  - ① Ampliar el rango de apertura
  - ② Reducir el rango de apertura
  - ③ Disminuir la frecuencia de 4-bet

> **Respuesta: ① Ampliar el rango de apertura**
>
> **Explicación:** Pocos 3-bets → baja penalización → ampliar el rango de participación aumenta el EV.

---

**【Ejercicio 76】**
- **Situación:** El oponente usa overbets con frecuencia en el river.
- **Board:** J♠ 8♠ 3♦ T♦ 2♣
- **Acción:** ¿Ajuste?
  - ① Mantener el MDF y aumentar la frecuencia de call
  - ② Aumentar los folds
  - ③ Solo subir

> **Respuesta: ① Mantener el MDF y aumentar la frecuencia de call**
>
> **Explicación:** El uso excesivo de overbets a menudo significa un exceso de bluffs. Mantener el MDF y aumentar la frecuencia de call captura EV.

---

**【Ejercicio 77】**
- **Situación:** El oponente nunca sube en el turn.
- **Board:** Q♠ 9♠ 5♦ 2♥
- **Acción:** ¿Ajuste?
  - ① Aumentar la frecuencia de apuestas en el turn
  - ② Disminuir la frecuencia de apuestas en el turn
  - ③ Checkear antes

> **Respuesta: ① Aumentar la frecuencia de apuestas en el turn**
>
> **Explicación:** Sin raises = más folds. Aumenta la frecuencia de apuestas para aumentar el EV.

---

**【Ejercicio 78】**
- **Situación:** El oponente paga en exceso. Bloqueo de nodos con +12% de call.
- **Board:** A♣ 9♠ 4♣ 4♦ 2♠
- **Acción:** ¿Ajuste?
  - ① Disminuir la frecuencia de bluff
  - ② Aumentar la frecuencia de bluff
  - ③ Disminuir el tamaño de la apuesta

> **Respuesta: ① Disminuir la frecuencia de bluff**
>
> **Explicación:** Contra un call excesivo, disminuir los bluffs protege el EV. Aumentarlos te atrapa.

---

**【Ejercicio 79】**
- **Situación:** El oponente hace 4-bets con frecuencia pre-flop.
- **Board:** No revelado
- **Acción:** ¿Ajuste?
  - ① Disminuir los 3-bets de bluff
  - ② Aumentar los 3-bets de bluff
  - ③ Disminuir la apertura

> **Respuesta: ① Disminuir los 3-bets de bluff**
>
> **Explicación:** Muchos 4-bets → los 3-bets de bluff son atrapados → disminuye la frecuencia de bluff y fortalece el rango de valor.

---

**【Ejercicio 80】**
- **Situación:** El oponente hace C-bet en exceso en el flop (+10%).
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Ajuste?
  - ① Aumentar la frecuencia de defensa y hacer light raises
  - ② Disminuir la frecuencia de defensa
  - ③ Foldear todo

> **Respuesta: ① Aumentar la frecuencia de defensa y hacer light raises**
>
> **Explicación:** Contraataca un C-bet excesivo con calls y raises para robar EV. Foldear es una pérdida de EV.

---

### 3-3 Rutinización y Retroalimentación
La investigación con solvers no tiene sentido si se hace una sola vez. El proceso de acumular registros, revisarlos periódicamente y compararlos con los resultados del juego real es lo que hace que el aprendizaje sea cíclico. En esta sección, hemos preparado ejercicios para sistematizar el aprendizaje continuo, como revisiones semanales, notas de retroalimentación y métodos para compartir en grupos de estudio.

**【Ejercicio 81】**
- **Situación:** ¿Qué elementos verificar en una revisión semanal?
- **Board:** No revelado
- **Acción:** ¿Cuál es la combinación correcta?
  - ① Nuevo análisis, diferencia con el juego real, plan de mejora
  - ② Solo tasa de victorias
  - ③ Solo impresiones

> **Respuesta: ① Nuevo análisis, diferencia con el juego real, plan de mejora**
>
> **Explicación:** El aprendizaje se vuelve cíclico cuando se combinan los tres puntos: contenido del análisis → diferencia → siguiente acción.

---

**【Ejercicio 82】**
- **Situación:** Registrando los resultados del solver en Notion.
- **Board:** No revelado
- **Acción:** ¿Qué elementos son indispensables?
  - ① Categoría del board, frecuencia, diferencia de EV, notas
  - ② Solo imágenes
  - ③ Solo la fecha

> **Respuesta: ① Categoría del board, frecuencia, diferencia de EV, notas**
>
> **Explicación:** Dejar un conjunto de números e impresiones facilita su reutilización.

---

**【Ejercicio 83】**
- **Situación:** Creando materiales para compartir en un grupo de estudio.
- **Board:** No revelado
- **Acción:** ¿Qué puntos enfatizar?
  - ① Datos originales, diferencia, propuesta
  - ② Tus propios logros
  - ③ Especificaciones de la PC de análisis

> **Respuesta: ① Datos originales, diferencia, propuesta**
>
> **Explicación:** Para un material transparente, el flujo de datos → diferencia → propuesta es importante. La autopromoción o la información de la PC son innecesarias.

---

**【Ejercicio 84】**
- **Situación:** Gestionando el tiempo de estudio con el solver.
- **Board:** No revelado
- **Acción:** ¿Cuál es el método efectivo?
  - ① Fijar bloques de estudio en el calendario
  - ② Estudiar según el estado de ánimo
  - ③ Reducir las horas de sueño

> **Respuesta: ① Fijar bloques de estudio en el calendario**
>
> **Explicación:** Asegura el tiempo y conviértelo en un hábito. Dejarlo al estado de ánimo no es sostenible, y reducir el sueño es contraproducente.

---

**【Ejercicio 85】**
- **Situación:** Re-verificando una mano en la que cometiste un error en el juego real.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Qué hacer primero?
  - ① Introducir el historial de la mano en el solver
  - ② Twittearlo inmediatamente
  - ③ Olvidarlo

> **Respuesta: ① Introducir el historial de la mano en el solver**
>
> **Explicación:** Primero, analiza los hechos y obtén los datos. Publicar o ignorar no conduce a la mejora.

---

**【Ejercicio 86】**
- **Situación:** Los resultados del solver y los resultados del juego real no coinciden.
- **Board:** No revelado
- **Acción:** ¿Cómo lidiar con ello?
  - ① Replicar la tendencia del juego real con el bloqueo de nodos
  - ② No dudar del solver
  - ③ Ignorar el juego real

> **Respuesta: ① Replicar la tendencia del juego real con el bloqueo de nodos**
>
> **Explicación:** Hipótesis → bloqueo de nodos → recálculo revela la diferencia. La fe ciega o la ignorancia detienen el aprendizaje.

---

**【Ejercicio 87】**
- **Situación:** Compartiendo registros de estudio con un equipo.
- **Board:** No revelado
- **Acción:** ¿Cuál es una regla efectiva?
  - ① Unificar la plantilla adjunta
  - ② Cada uno a su manera
  - ③ No compartir

> **Respuesta: ① Unificar la plantilla adjunta**
>
> **Explicación:** Unificar el formato facilita la comparación y promueve la discusión. La libertad o la no compartición son ineficientes.

---

**【Ejercicio 88】**
- **Situación:** Midiendo los resultados del estudio con el solver.
- **Board:** No revelado
- **Acción:** ¿Indicadores?
  - ① Reducción de la diferencia de EV, disminución de la desviación de frecuencia
  - ② Tiempo de juego
  - ③ Temperatura de la PC

> **Respuesta: ① Reducción de la diferencia de EV, disminución de la desviación de frecuencia**
>
> **Explicación:** Los resultados del aprendizaje se miden con indicadores cuantitativos. El tiempo o la temperatura de la PC son irrelevantes.

---

**【Ejercicio 89】**
- **Situación:** ¿Qué hacer si te sientes cansado de estudiar?
- **Board:** No revelado
- **Acción:** ¿Cuál es una buena contramedida?
  - ① Tomar un descanso y refrescarse
  - ② Continuar a la fuerza
  - ③ Dejar de estudiar

> **Respuesta: ① Tomar un descanso y refrescarse**
>
> **Explicación:** Para mantener la calidad, el descanso es necesario. Continuar reduce la eficiencia, y detenerse por completo no crea un hábito.

---

**【Ejercicio 90】**
- **Situación:** ¿Qué decidir en la revisión de fin de mes?
- **Board:** No revelado
- **Acción:** ¿Cuál es la elección correcta?
  - ① Estado de logros, puntos de mejora, tema principal para el próximo mes
  - ② Solo la recompensa
  - ③ El castigo

> **Respuesta: ① Estado de logros, puntos de mejora, tema principal para el próximo mes**
>
> **Explicación:** Una revisión mensual es un lugar para organizar los logros y los desafíos, y establecer el tema de estudio para el próximo mes. Solo las recompensas o los castigos no crean un ciclo.

---

## Ejercicios Finales Completos (91-100)
Estos 10 problemas son un resumen completo que cubre de manera integral los temas tratados en los Capítulos 1 a 3, desde la configuración del solver hasta el análisis, el ajuste y la aplicación práctica. Formula una hipótesis, revisa la configuración, lee la salida, diseña un exploit e incorpóralo a tu proceso de aprendizaje. Aborda estos problemas utilizando todo lo que has aprendido hasta ahora.

**【Ejercicio 91】**
- **Situación:** 6-max, 100BB, BTN vs BB. El registro del juego real muestra que el CB del BTN es un +12% mayor que en GTO.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Cuál es la serie de respuestas?
  - ① Bloqueo de nodos → comprensión de la diferencia de EV → plan de defensa
  - ② Ajuste por intuición
  - ③ Ignorar

> **Respuesta: ① Bloqueo de nodos → comprensión de la diferencia de EV → plan de defensa**
>
> **Explicación:** Cuantifica la hipótesis → diferencia de EV → plan de ajuste. La intuición y la ignorancia no son reproducibles.

---

**【Ejercicio 92】**
- **Situación:** Mismo spot con MDF del 63%.
- **Board:** K♠ 7♦ 2♣
- **Acción:** ¿Frase del plan de defensa?
  - ① "Foldear el 40%"
  - ② "Foldear el 60%"
  - ③ "Foldear todo"

> **Respuesta: ① "Foldear el 40%"**
>
> **Explicación:** MDF 63% → fold 37%. Conviértelo en una frase para una decisión rápida.

---

**【Ejercicio 93】**
- **Situación:** Después de bloquear el nodo, la diferencia de EV es +0.28BB.
- **Board:** No revelado
- **Acción:** ¿Qué registrar?
  - ① Diferencia de EV y plan de ajuste
  - ② Solo diferencia de EV
  - ③ Solo plan de ajuste

> **Respuesta: ① Diferencia de EV y plan de ajuste**
>
> **Explicación:** Anotar no solo los números sino también cómo actuar lo hace reproducible en el juego real.

---

**【Ejercicio 94】**
- **Situación:** En un pozo 3-bet, la carta del turn completa una escalera. Es necesario volver a calcular.
- **Board:** K♠ T♠ 3♦ 9♣
- **Acción:** ¿Procedimiento?
  - ① Resolver el turn → ajustar el árbol del river → registrar en notas
  - ② Solo mirar los resultados del flop
  - ③ Juzgar por intuición

> **Respuesta: ① Resolver el turn → ajustar el árbol del river → registrar en notas**
>
> **Explicación:** Para cartas importantes, resolver el turn es esencial. El flujo es hasta registrar los resultados.

---

**【Ejercicio 95】**
- **Situación:** En el juego real, la frecuencia de recibir un raise en el turn es baja.
- **Board:** Q♠ 9♠ 5♦ 2♥
- **Acción:** ¿Procedimiento de utilización del solver?
  - ① Bloquear el nodo con 0% de raise → diferencia de EV → ajuste de la frecuencia de apuestas
  - ② No iniciar el solver
  - ③ Sin cambios

> **Respuesta: ① Bloquear el nodo con 0% de raise → diferencia de EV → ajuste de la frecuencia de apuestas**
>
> **Explicación:** Bloquear la hipótesis → evaluación de EV → ajuste en el juego real. Ignorarlo no conduce a ninguna mejora.

---

**【Ejercicio 96】**
- **Situación:** Compartiendo la salida del solver en un grupo de estudio.
- **Board:** No revelado
- **Acción:** ¿Materiales esenciales?
  - ① Datos originales, diferencia, propuesta de mejora
  - ② Solo capturas de pantalla
  - ③ Solo impresiones

> **Respuesta: ① Datos originales, diferencia, propuesta de mejora**
>
> **Explicación:** Para un intercambio transparente, se necesita un conjunto de datos → diferencia → propuesta.

---

**【Ejercicio 97】**
- **Situación:** No hay suficiente tiempo en la revisión semanal.
- **Board:** No revelado
- **Acción:** ¿Contramedida?
  - ① Asegurar un bloque de estudio en el calendario
  - ② Trasnochar
  - ③ Rendirse

> **Respuesta: ① Asegurar un bloque de estudio en el calendario**
>
> **Explicación:** Asegurar el tiempo es lo más importante. Trasnochar reduce la eficiencia, y rendirse es estancamiento.

---

**【Ejercicio 98】**
- **Situación:** Quieres identificar la causa de que un bluff sea atrapado en el juego real.
- **Board:** T♠ 6♦ 3♦ 3♣ K♦
- **Acción:** ¿Procedimiento?
  - ① Comparar el EV de la línea con el solver → verificar la Proporción de Bluff
  - ② Juzgar por intuición
  - ③ Criticar al oponente

> **Respuesta: ① Comparar el EV de la línea con el solver → verificar la Proporción de Bluff**
>
> **Explicación:** Verifica el EV y la proporción de bluff para juzgar si la frecuencia es apropiada. La intuición o la crítica no conducen a la mejora.

---

**【Ejercicio 99】**
- **Situación:** Analizando una nueva categoría de manos.
- **Board:** No revelado
- **Acción:** ¿Qué hacer primero?
  - ① Extraer el stack y el ante del spot del juego real
  - ② Elegir la configuración del solver al azar
  - ③ No analizar

> **Respuesta: ① Extraer el stack y el ante del spot del juego real**
>
> **Explicación:** Una configuración que coincida con la realidad es fundamental. Una configuración aleatoria lo arruina todo.

---

**【Ejercicio 100】**
- **Situación:** Resumen de fin de mes. Quieres comprender los resultados del estudio en números.
- **Board:** No revelado
- **Acción:** ¿Qué números tomar?
  - ① Diferencia de EV, diferencia de frecuencia, tasa de victorias en el juego real
  - ② Solo tasa de victorias
  - ③ Solo número de manos

> **Respuesta: ① Diferencia de EV, diferencia de frecuencia, tasa de victorias en el juego real**
>
> **Explicación:** Para conectar el solver y el juego real, es necesario cuantificar la diferencia de EV y la diferencia de frecuencia, y vincularlas a la tasa de victorias.

---

# Sección de Cierre

Gracias por leer hasta aquí.

Los ejercicios de ZenPoker priorizan "resolver" sobre "leer", y están diseñados para **perfeccionar tu pensamiento estratégico y tus habilidades de toma de decisiones para el juego práctico.**

El póker es más que un simple juego; es un "campo de entrenamiento para la toma de decisiones" que se aplica tanto a los negocios como a la vida misma.

Al dominar la "Teoría Básica de GTO" en este libro, tu siguiente paso es aprender la **"Utilización de Solvers"** para refinar aún más la precisión de tus decisiones. El siguiente simulacro te ayudará a elevar tus habilidades.

👉 **Siguiente paso:** [Simulacro de Utilización de Solvers 100](enlace por actualizar)

Un repaso de los "Rangos Básicos Pre-flop", que es el conocimiento previo para este libro, también es efectivo.

👉 **Para repasar:** [Simulacro de Estrategia de Rango Pre-flop UTG/MP 100](enlace por actualizar)

Continuaremos contribuyendo a tu aprendizaje a través de materiales y artículos prácticos y especializados.

👉 Para las últimas actualizaciones, síguenos en [Twitter (@zenpoker_es)](https://x.com/zenpoker_es)
👉 Para otros libros, por favor visita nuestra [Página de Publicación en Kindle](https://www.amazon.es/s?i=digital-text&rh=p_27%3AZenPoker) (Nota: Este enlace se actualizará a la tienda Kindle en español cuando esté disponible)

¡Esperamos verte en el próximo ejercicio o artículo!
