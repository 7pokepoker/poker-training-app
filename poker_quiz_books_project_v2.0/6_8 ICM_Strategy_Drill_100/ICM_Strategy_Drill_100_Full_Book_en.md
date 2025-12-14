# ICM Strategy Drill 100

## Opening Section

Hello, this is ZenPoker.

We create **practice problem-based learning materials** focused on "Poker Thinking × Business." The ZenPoker method is simple:
- Isolate niche situations
- Systematize and organize them
- Master by solving many problems

By thoroughly applying these three principles, our drills are designed for **practical application, where you "learn by solving"** rather than just "reading." Our mission is to provide a platform for honing poker as a "tool for thought."

This book, "ICM Strategy Drill 100," is positioned in **Layer 3: Advanced Tournament Strategy** of the poker learning roadmap.

ICM is the ultimate weapon for long-term tournament success. This book is especially perfect for those facing challenges like, **"I know the theory, but I don't know how to make decisions on the bubble or at the final table to maximize my prize money."**

We also publish articles and quizzes, aiming for one of the largest question counts in the world. Please feel free to explore:
- 📘 [Kindle Book List](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1) (Note: This link will be updated to the English Kindle store once available)
- 📝 [ZenPoker Blog/Articles](https://note.com/7poke_poker) (Note: This link will be updated to the English blog once available)
- 🐦 [Twitter (@zenpoker_en)](https://twitter.com/zenpoker_en)

Now, please enjoy the main content.

---

## Chapter 1: Basic Theory of ICM

The journey to learning ICM strategy begins with understanding its fundamental theory. Why can't tournament chips be exchanged for their face value like casino chips? Why doesn't doubling your chip stack double your prize money equity? This chapter explores the core of ICM: the "non-linear value of chips." You will touch upon the basic idea of how your prize money expectation ($EV) is calculated from the current tournament situation (each player's stack and the prize structure). Furthermore, we will introduce the powerful concept of the "Bubble Factor," which quantifies the risk involved in an all-in confrontation with an opponent. These basic theories may seem daunting at first, but they are the key to deciphering all the perplexing plays on the bubble and at the final table.

### Section 1: Chip Value and $EV (Prize Money Expectation)

One of the biggest misconceptions in tournament poker is the idea that "if I double my chips, my value also doubles." In reality, the value of chips follows the "law of diminishing marginal utility." That is, the more chips you accumulate, the smaller the increase in value per chip becomes. The ICM (Independent Chip Model) is a model that converts this chip value into the probability of winning the tournament, and from there calculates the final prize money expectation ($EV). This section uses simple examples to teach you why the value of chips is non-linear and how that affects $EV. Understanding this concept is the first step to logically grasping why cautious play is required on the bubble.

**Quiz 1**
- **Situation:** 3 players left, all have the same stack of 1000 chips. The prizes are 1st: $600, 2nd: $400, 3rd: $0.
- **Question:** What is your $EV (Prize Money Expectation) at this point?
   ① $200
   ② $333
   ③ $500

> **Answer:** ②
> **Explanation:** Since everyone has the same stack, the probability of finishing 1st, 2nd, or 3rd is equal for all players (1/3). Therefore, your $EV is ($600 * 1/3) + ($400 * 1/3) + ($0 * 1/3) = 200 + 133.3 = $333.3. This is the most basic concept in ICM calculation.

**Quiz 2**
- **Situation:** Continuing from Quiz 1. You win an all-in against Player B, and your stack becomes 2000 chips (A: 2000, B: 0, C: 1000).
- **Question:** Your stack has doubled. Does your $EV also double to $666?
   ① Yes, it does
   ② No, it does not

> **Answer:** ②
> **Explanation:** Since your stack now accounts for 2/3 of the total chips, we can assume your probability of finishing 1st is 2/3, and 2nd is 1/3. Your $EV becomes ($600 * 2/3) + ($400 * 1/3) = 400 + 133.3 = $533.3. Although your stack doubled, your $EV only increased from $333.3 to $533.3, about a 1.6x increase. This is the "non-linear value of chips."

**Quiz 3**
- **Situation:** Returning to the situation in Quiz 1 (all players have 1000 chips). You lose an all-in against Player B, and your stack becomes 0.
- **Question:** What happens to your $EV?
   ① It decreases to $166
   ② It becomes $0

> **Answer:** ②
> **Explanation:** If you lose an all-in and are eliminated from the tournament, your chance of winning any prize money becomes zero. Therefore, your $EV also becomes $0. If you win, your $EV increases by $200 ($533.3 - $333.3), but if you lose, you lose $333.3 in $EV. Since the "pain of losing" outweighs the "joy of winning," this all-in is a negative $EV play.

**Quiz 4**
- **Question:** In a tournament, during which phase does ICM have the biggest impact?
   ① Early stages of the tournament
   ② The bubble phase when prizes are about to be awarded, and the final table where prize money fluctuates greatly
   ③ Heads-up

> **Answer:** ②
> **Explanation:** The impact of ICM is more pronounced when the difference in prize money between ranks (pay jumps) is large. Especially on the bubble, which determines whether you get in the money, and in the late stages of a final table where the prize money for 1st and 2nd can be nearly double, playing without regard for ICM can lead to fatal mistakes.

**Quiz 5**
- **Situation:** 10 players left, prizes start from 9th place (on the bubble). You have an average stack.
- **Question:** If you face an all-in confrontation that is slightly positive in chip expected value (cEV), should you take it?
   ① Yes, because the cEV is positive
   ② No, because it is likely to be negative in prize money expectation ($EV)

> **Answer:** ②
> **Explanation:** On the bubble, "surviving to get in the money" has enormous value. Even if a confrontation is +cEV (e.g., 51% win rate), the $EV loss from busting on the bubble is immeasurable. In most cases, it is better to avoid such high-risk confrontations and wait for someone else to bust, as this maximizes your $EV.

**Quiz 6**
- **Situation:** Final table, 3 players left. Stacks are A: 80BB, B (you): 20BB, C: 5BB.
- **Question:** What should be your next goal?
   ① To take down the chip leader, A
   ② To wait for the short stack, C, to bust and secure 3rd place

> **Answer:** ②
> **Explanation:** If you fight the chip leader A and lose, you might finish in 3rd place. However, if you do nothing, it is highly likely that C, with the small stack, will be the next to be eliminated. If C busts, you are guaranteed at least 2nd place prize money. Thus, when there is a player with a smaller stack than you, aiming to "ladder up" by waiting for that player to bust is a basic ICM strategy.

**Quiz 7**
- **Question:** An ICM calculator calculates your $EV in a certain situation as "$1,200". What does this mean?
   ① You are guaranteed to win $1,200 in prize money next.
   ② If you participate in this tournament many times in the same situation, the average amount of prize money you win will be $1,200.

> **Answer:** ②
> **Explanation:** $EV is an "expected value" for a future uncertain outcome. It does not mean you will win $1,200 in that single tournament. It is a statistical figure that means if you repeat the same situation infinitely, the average prize money won will converge to $1,200. Poker decisions are based on this long-term expected value.

**Quiz 8**
- **Situation:** On the bubble of a satellite tournament (the top 10 players all win the same ticket).
- **Question:** How does the concept of ICM in this tournament differ from a normal tournament?
   ① It is the same
   ② The value of finishing in the top 10 is everything, and the value of increasing your chip stack is almost zero.

> **Answer:** ②
> **Explanation:** In a satellite, the prize (the ticket) is the same for 1st place and 10th place. Therefore, once you reach a safe zone (a stack size that will likely get you into the top 10), there is no meaning in increasing your chips further. The only goal is "not to bust." Therefore, the ICM pressure is extremely high, much more so than in a normal tournament, and you should avoid any advantageous gamble.

**Quiz 9**
- **Situation:** You are the chip leader at the final table.
- **Question:** How does the value of one of your chips compare to the value of one of a short stack's chips?
   ① Higher
   ② Lower

> **Answer:** ②
> **Explanation:** The more chips you have, the smaller the increase in $EV per chip becomes (diminishing marginal utility). On the other hand, for a short stack, even a small increase in chips is directly linked to survival and greatly improves their $EV. Therefore, the value of one of a short stack's chips is higher than one of the chip leader's. This is one of the reasons why a chip leader can call a short stack's all-in with a relatively wide range of hands.

**Quiz 10**
- **Question:** Is ICM a perfect model? Or does it have limitations?
   ① It is a perfect model.
   ② It has limitations, as it does not consider players' skill levels or future actions.

> **Answer:** ②
> **Explanation:** ICM is based on the assumption that all players have the same skill level and does not consider future developments. However, in reality, there are skill differences between players, and positional advantages exist. In recent years, more advanced models like FGS (Future Game Simulation) have been developed to consider these factors. However, ICM remains the most important and powerful tool for understanding the basics of tournament strategy.

### Section 2: Bubble Factor and Risk Management

A powerful tool for applying ICM theory to in-game decisions is the "Bubble Factor (BF)." The Bubble Factor is a number that indicates how many times greater the "loss in $EV from losing" is compared to the "gain in $EV from winning" in an all-in confrontation with a specific opponent. For example, if the BF is 2.0, it means the loss from losing that confrontation is twice as large as the profit from winning. The higher this number, the more you should avoid a confrontation with that opponent. This section will teach you how the Bubble Factor changes with stack distribution and how to use it to determine the required equity to call an all-in, which differs from normal situations. By mastering the Bubble Factor, you can make risk judgments based on clear numerical criteria instead of just intuition.

**Quiz 11**
- **Situation:** On the bubble. You are a mid-stack. Your bubble factor in an all-in against the big stack is "1.8".
- **Question:** What does this number mean?
   ① Your probability of winning is 1.8 times higher.
   ② The loss you incur if you lose this confrontation is 1.8 times the profit you gain if you win.
   ③ You only need to win 1 out of 1.8 times.

> **Answer:** ②
> **Explanation:** A bubble factor of 1.8 indicates that this all-in is very high-risk. Since the loss in $EV from losing far outweighs the gain in $EV from winning, you need a much higher win rate than usual to make the call.

**Quiz 12**
- **Situation:** In a normal situation (low ICM impact), you calculate from the pot odds that you need 35% equity to call an opponent's all-in.
- **Question:** If you face the same confrontation on the bubble with a bubble factor of 2.0, what happens to the required equity to call?
   ① It becomes lower than 35%.
   ② It remains at 35%.
   ③ It becomes higher than 35%.

> **Answer:** ③
> **Explanation:** The bubble factor is used to calculate the required equity to call. The required equity can be approximated as: Required Equity ≈ (Amount to Call) / (Total Pot Size after Calling) * Bubble Factor. If the BF is 2.0, you need about twice the equity compared to a normal situation. This means you might need 50% or more equity instead of 35% to call (*this is a simplified way of thinking).

**Quiz 13**
- **Situation:** On the bubble. You are the big stack. What is your bubble factor typically like in an all-in against a short stack?
   ① Close to 1.0 (low risk)
   ② 2.0 or higher (high risk)

> **Answer:** ①
> **Explanation:** As the big stack, your $EV does not decrease significantly even if you lose an all-in against a short stack. Since the ratio of loss to profit is almost equal, the bubble factor is close to 1.0. This means you can call based on a judgment close to pure cEV (chip expected value).

**Quiz 14**
- **Situation:** On the bubble. You are a mid-stack. What is your bubble factor typically like in an all-in against another mid-stack of similar size?
   ① Close to 1.0
   ② Around 1.5 to 2.0

> **Answer:** ②
> **Explanation:** In a battle of mid-stacks, winning brings you closer to being a big stack, but losing likely means elimination from the tournament. Since the loss from losing is very large, the bubble factor is high. Therefore, there is an incentive for both players to avoid a confrontation.

**Quiz 15**
- **Situation:** Final table, 3 players left. Stacks are 1st: 100BB, 2nd (you): 20BB, 3rd: 18BB. Prizes are 1st: $10,000, 2nd: $6,000, 3rd: $4,000.
- **Question:** Your bubble factor in an all-in against the 3rd place player is very high. What is the reason for this?
   ① The opponent has a strong hand.
   ② You can become 1st if you win.
   ③ If you lose, you are almost certain to finish 3rd, losing the large prize difference ($2,000) between 2nd and 3rd.

> **Answer:** ③
> **Explanation:** The most important thing in this situation is the large pay jump between 2nd and 3rd place. If you lose an all-in against the 3rd place player, you are very likely to finish with the 3rd place prize of $4,000. However, if you survive, the 2nd place prize of $6,000 is within reach. The risk of losing this $2,000 prize difference is very large, so the bubble factor is extremely high.

**Quiz 16**
- **Situation:** On the bubble. You are a mid-stack. You are considering a 3-bet all-in against a raise from the big stack.
- **Question:** Besides the bubble factor, what is another important element in judging the expected value of this action?
   ① The probability that the opponent will fold (fold equity)
   ② The brightness of the table lighting

> **Answer:** ①
> **Explanation:** The expected value of an all-in must consider not only the outcome if called but also the profit gained if the opponent folds. EV = (Fold Probability * Pot Won) + ($EV Change when Called). If you judge that the opponent's folding rate is high, an all-in can have a positive expected value even if you are in a disadvantageous situation when called.

**Quiz 17**
- **Situation:** On the bubble. You are a short stack (10BB). You go all-in from the BTN. The big stack in the BB calls.
- **Question:** At this time, the big stack's bubble factor was 1.1, and your bubble factor was 1.5. What does this asymmetry mean?
   ① The big stack needs a hand 1.5 times stronger than yours to call.
   ② You are taking on more risk than the big stack, and the big stack can call you more lightly.

> **Answer:** ②
> **Explanation:** The bubble factor is asymmetrical in the relationship between players. For the big stack, this confrontation is low-risk (BF=1.1), but for you, it is high-risk (BF=1.5). This imbalance of power is the source of ICM pressure. The big stack uses this asymmetry to make aggressive plays against you.

**Quiz 18**
- **Situation:** On the bubble. You are a mid-stack. A mid-stack in the CO raises, and you 3-bet from the BTN. The opponent 4-bets all-in.
- **Question:** Why is this call decision more difficult than going all-in against an opponent heads-up?
   ① The opponent has a strong hand.
   ② You have already invested chips preflop, and the pot odds are good.
   ③ The chips you have already put in the pot are a "sunk cost," and you should only judge based on the "additional amount to call," the "opponent's range," and the "bubble factor."

> **Answer:** ③
> **Explanation:** A common mistake many players make is thinking, "I've already put in so many chips, I can't fold now." However, the chips already in the pot are no longer yours. The only thing to judge is whether the additional amount of chips required to call is justified by the win rate, considering the bubble factor. Your judgment should not be distorted by past investments.

**Quiz 19**
- **Question:** Applying the concept of the bubble factor, what happens to a big stack's opening range on the bubble?
   ① Since the opponent's (mid/short) bubble factor is high and it is difficult for them to call, the big stack can raise with a wider range.
   ② Since their own bubble factor is high, they should raise with a tight range.

> **Answer:** ①
> **Explanation:** The big stack knows that the mid-stacks and short stacks they are up against have a high bubble factor. In other words, they can take advantage of the fact that it is very difficult for them to call and aggressively open-raise with even weak hands that they would normally not raise with for a steal. This is the logical basis for bubble aggression.

**Quiz 20**
- **Situation:** You are on the bubble and want to know your exact bubble factor.
- **Question:** What is the most accurate method?
   ① Judge by feel.
   ② Use an ICM calculator or software and input the stack situation and prize structure to calculate it.
   ③ Ask the player next to you.

> **Answer:** ②
> **Explanation:** The bubble factor is calculated based on complex ICM calculations. The only way to get an accurate number is to use specialized software like ICMizer or HoldemResources Calculator. By using these tools, you can make accurate judgments based on mathematical evidence rather than just feel.

### Section 3: Practical Use of Bubble Factor

Once you understand the concept of the bubble factor, the next step is to train to use it in real-game situations. This section will cover various bubble scenarios and practice determining your opponent's bubble factor and deciding your action based on it. As a big stack, who should you pressure the most? As a mid-stack, whose confrontation should you avoid? And as a short stack, against whom is it most effective to go all-in? Answering these questions will dramatically improve your ICM-based judgment. Those who conquer the bubble conquer the tournament. Let's learn the practical thinking for that.

**Quiz 21**
- **Situation:** On the bubble. You are the big stack. You raise, and the mid-stack in the BB 3-bets. You call. The flop is A♠ K♦ Q♣. Your opponent C-bets, you call. The turn is 2♥. You bet, and your opponent calls. The river is J♠. Your opponent checks.
- **Hand:** A♥ T♥
- **Question:** What is your optimal action?
   ① Check and go to showdown
   ② Bet for value

> **Answer:** ②
> **Explanation:** You have top pair. A J on the river brings some straight possibilities, but since your opponent checked, it's unlikely they have a straight. They are more likely to have a weak Ax or Kx. Although it's thin value, you can make a profit if you bet and get called.

**Quiz 22**
- **Situation:** Final table, 4 players left. You are 2nd in chips (40BB). You are on the BTN. The chip leader in the CO (80BB) raises. The 4th place player in the SB (5BB) goes all-in. The 3rd place player in the BB (35BB) folds.
- **Hand:** 7♠ 7♥
- **Question:** After the chip leader calls, what is your optimal action?
   ① Call
   ② Fold

> **Answer:** ②
> **Explanation:** Since the chip leader called the short stack's all-in, their range is slightly stronger than usual. Your 77 is in a 50/50 or slightly unfavorable situation against that range. If you call and lose here, you will significantly reduce your stack and be in a similar situation to the 3rd place player. The risk is too high, so folding is wise.

**Quiz 23**
- **Situation:** On the bubble. You are a short stack (15BB). You are in the BB. The big stack on the BTN goes all-in.
- **Hand:** A♠ 8♣
- **Question:** What is your optimal action?
   ① Call
   ② Fold

> **Answer:** ①
> **Explanation:** An all-in from the big stack on the BTN is made with a very wide range (any two). Your A8o has about 55% equity against that 100% range and is a favorable call. This is a situation where you should call.

**Quiz 24**
- **Situation:** Final table, 3 players left. Stacks are 1st: 60BB, 2nd: 25BB, 3rd (you): 12BB.
- **Action:** 1st place raises from the BTN. 2nd place 3-bets from the SB. You are in the BB.
- **Hand:** 9♠ 9♥
- **Question:** What is your optimal action?
   ① Go all-in
   ② Fold

> **Answer:** ①
> **Explanation:** 99 is a strong hand. The 1st and 2nd place players are fighting, and the pot is large. If you go all-in here, they will have a hard time calling unless they have a monster hand like AA or KK. Even if one of them calls, you are often in a favorable flip. This is one of your biggest chances to survive.

**Quiz 25**
- **Situation:** On the bubble. You are a mid-stack (30BB). You raise from the CO. The big stack on the BTN 3-bets. You call.
- **Flop:** K♥ T♦ 9♥. You check. Your opponent C-bets.
- **Hand:** Q♥ J♥ (open-ended straight draw and flush draw)
- **Question:** What is your optimal action?
   ① Call
   ② Raise all-in
   ③ Fold

> **Answer:** ②
> **Explanation:** You have a very strong combo draw. Just calling would surrender the initiative to your opponent. By raising all-in, you can make many of your opponent's hands (AK, overpairs) fold as a semi-bluff. Even if you are called, you have a huge number of outs to win.

**Quiz 26**
- **Situation:** Final table, 4 players left. You are the chip leader (50BB). 2nd place (45BB), 3rd place (12BB), and 4th place (10BB) are the other players. You are in UTG.
- **Hand:** A♠ K♠
- **Question:** What is your optimal action?
   ① Raise (2.2BB)
   ② Fold

> **Answer:** ①
> **Explanation:** You are the chip leader, but the 2nd place stack is very close, so you want to avoid a confrontation with them. However, AKs is a premium hand strong enough to open even from UTG. You should, however, raise a standard size and be prepared to respond cautiously (such as just calling) if the 2nd place player 3-bets.

**Quiz 27**
- **Situation:** On the bubble. You are a short stack (10BB). You are in MP. A player in UTG limps in.
- **Hand:** 8♠ 8♥
- **Question:** What is your optimal action?
   ① Go all-in
   ② Fold

> **Answer:** ①
> **Explanation:** A limp from UTG is usually either a weak hand or a trap (slow playing a strong hand). However, in either case, your 88 is a strong enough hand to compete. You only have a 10BB stack and should not miss this opportunity. Go all-in and put your opponent to a difficult decision.

**Quiz 28**
- **Situation:** Final table, 3 players left. Stacks are 1st: 40BB, 2nd (you): 35BB, 3rd: 20BB.
- **Action:** 1st place raises from the BTN. You are in the SB.
- **Hand:** A♥ Q♣
- **Question:** What is your optimal action?
   ① 3-bet all-in
   ② Call
   ③ Fold

> **Answer:** ①
> **Explicación:** Los stacks de los tres jugadores están cerca y la presión del ICM es alta, pero tienes una buena oportunidad de contraatacar al líder en fichas. AQo es favorable contra el amplio rango de subida del BTN. Pagar le daría al jugador de la BB la oportunidad de hacer un squeeze. Ir all-in para decidir el enfrentamiento es la jugada de mayor valor esperado para aspirar al campeonato.

**【クイズ29】**
- **状況:** バブル期。あなたはミドルスタック（25BB）。あなたはBBにいます。BTNのビッグスタックが2BBにレイズ。あなたはコールしました。
- **フロップ:** T♠ 5♦ 4♣。あなたはチェック。相手はCベット。あなたはコール。
- **ターン:** 9♠。あなたはチェック。相手は再度ベット。
- **ハンド:** 6♠ 5♠（ペアとフラッシュドロー）
- **質問:** あなたの最適なアクションは？
   ① コール
   ② レイズオールイン
   ③ フォールド

> **解答:** ②
> **解説:** あなたはミドルペアとフラッシュドローという、そこそこのエクイティを持っています。相手は2ストリートでベットしており、強いハンドを持っている可能性もありますが、ブラフの可能性も十分にあります。レイズオールインすることで、セミブラフとして相手を降ろしにいくことができます。コールするだけでは、リバーで難しい判断を迫られることになります。

**【クイズ30】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 50BB, 2位(あなた): 25BB, 3位: 23BB。
- **アクション:** 1位のプレイヤーがBTNからフォールド。あなたはSBにいます。
- **ハンド:** A♥ 5♣
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② リンプ（コール）
   ③ フォールド

> **解答:** ①
> **解説:** あなたとBBのスタックは非常に近く、この勝負に勝った方が2位、負けた方が3位になる可能性が高い、ヘッズアップに近い状況です。あなたのA5oは、相手がコールしてくるであろうレンジに対して、十分なエクイティを持っています。また、Aのブロッカー効果もあります。フォールドエクイティも考慮すると、オールインが最も期待値の高いプレイです。ここで主導権を握ることが、優勝への道を開きます。

---

## Capítulo 2: Estrategia Preflop bajo ICM

Una vez que entiendes la teoría del ICM, el siguiente paso es aplicar ese conocimiento a tu estrategia preflop. En la burbuja y en la mesa final, todas las acciones preflop se distorsionan enormemente por el ICM. Un open-raise que sería rentable en una situación normal puede convertirse en una acción que genera pérdidas bajo el ICM. Las manos necesarias para pagar un all-in se limitan a manos increíblemente fuertes. Este capítulo te enseñará cómo la presión del ICM afecta los rangos de apertura, 3-bet y call preflop. Aprenderás cómo los grandes stacks amplían sus rangos, cómo los stacks medianos deben ajustarlos, y cómo cambian las decisiones de push-or-fold de los short stacks debido al ICM. A través de rangos de manos y situaciones específicas, dominarás la estrategia preflop correcta bajo el ICM.

### Sección 1: Distorsión de los Rangos de Apertura y Call

Bajo la presión del ICM, el "open-raise" (la primera entrada en el bote preflop) y el "rango de call" (el rango para participar pagando esa subida) toman formas completamente diferentes a las normales. Los grandes stacks amplían enormemente su rango de apertura, aprovechando que es difícil para los oponentes pagar. Por el contrario, los stacks medianos deben ajustar mucho su rango de apertura para evitar 3-bets de los grandes stacks y enfrentamientos con otros jugadores. Y el cambio más drástico es en el rango de call. En la burbuja, pagar una subida a la ligera solo te pone en una situación difícil, y en la mayoría de los casos, retirarse es la respuesta correcta. Esta sección te enseñará cuánto se distorsionan los rangos de apertura y call por el ICM, dependiendo del tamaño del stack y la posición.

**【クイズ31】**
- **状況:** バブル期。あなたはビッグスタック（100BB）。あなたはBTNにいます。SBとBBはミドルスタック（40BB）です。
- **質問:** あなたのBTNからのオープンレイズレンジは、通常時と比較してどうなりますか？
   ① 狭くなる
   ② 変わらない
   ③ 広くなる

> **解答:** ③
> **解説:** SBとBBのミドルスタックは、あなたとの勝負を極端に嫌がります。彼らのバブルファクターは非常に高いため、あなたのレイズに対して非常にタイトなハンドでしかディフェンスできません。そのため、あなたは普段ならフォールドするような弱いハンドでも利益的にオープンレイズすることができます。これがICMを利用したアグレッションです。

**【クイズ32】**
- **状況:** バブル期。あなたはミドルスタック（35BB）。あなたはUTGにいます。
- **質問:** あなたのUTGからのオープンレイズレンジは、通常時と比較してどうなりますか？
   ① 狭くなる
   ② 変わらない
   ③ 広くなる

> **解答:** ①
> **解説:** あなたはミドルスタックであり、UTGという最も早いポジションにいます。あなたの後ろには、あなたをカバーしているビッグスタックや他のミドルスタックが控えています。もしあなたがレイズして彼らから3ベットされると、非常に難しい判断を迫られます。このリスクを避けるため、オープンレンジを通常よりもさらにタイトにし、本当に強いハンド（例: 99+, AQ+）に絞るべきです。

**【クイズ33】**
- **状況:** バブル期。あなたはミドルスタック（40BB）。あなたはBBにいます。ビッグスタックがBTNから2BBにレイズしてきました。
- **ハンド:** A♥ 8♠
- **質問:** このハンドでコールしてディフェンスするのは適切ですか？
   ① はい、ポットオッズが良いから
   ② いいえ、ポストフロップでドミネートされ、難しい判断を迫られるから

> **解答:** ②
> **解説:** バブル期にミドルスタックがビッグスタックのレイズにコールするのは非常に危険なプレイです。A8oのようなハンドは、フロップでAがヒットしても相手のより良いキッカーに負けている可能性が高く（ドミネーション）、大きなポットを失う原因になります。このような状況では、コールレンジを大幅に狭め、3ベットオールインできるハンドか、あるいは潔くフォールドするかの二択で考えるべきです。

**【クイズ34】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。COのビッグスタックが2BBにレイズ。あなたはBTNにいます。
- **ハンド:** 8♠ 8♥
- **質問:** このハンドでコール（フラットコール）するのは適切ですか？
   ① はい、セットを狙えるから
   ② いいえ、3ベットするかフォールドすべき

> **解答:** ②
> **解説:** 88のような中程度のペアでコールすると、フロップでオーバーカードが出た場合に非常に難しい判断を迫られます。また、後ろのブラインドからスクイーズされるリスクもあります。このスタックサイズでは、3ベットオールインで相手のAKやAQを降ろしにいくか、あるいは潔くフォールドするのが、より明確で期待値の高いプレイとなります。コールは最も中途半端な選択です。

**【クイズ35】**
- **状況:** バブル期。あなたはビッグスタック。MPのミドルスタックがレイズし、あなたがBTNからコールしました。
- **質問:** あなたがコールしたハンドとして、最も考えられるのはどれですか？
   ① A♠ K♠
   ② 8♥ 7♥
   ③ A♥ Q♣

> **解答:** ②
> **解説:** ビッグスタックは、ICMプレッシャーがないため、広いハンドでプレイできます。特にポジションがある場合、87sのようなスーテッドコネクターでコールするのは非常に良いプレイです。フロップで強いドローやペアを作れば、相手のミドルスタックにプレッシャーをかけてポットを奪うことができます。AKsやAQoのようなハンドは、通常3ベットを選択することが多いです。

**【クイズ36】**
- **状況:** バブル期。あなたはショートスタック（15BB）。あなたはBBにいます。BTNのミドルスタックが2.5BBにレイズしてきました。
- **質問:** あなたのオールインレンジは、相手がビッグスタックの場合と比べてどうなりますか？
   ① 狭くなる
   ② 変わらない
   ③ 広くなる

> **解答:** ③
> **解説:** 相手はミドルスタックであり、彼もまた飛ぶリスクを負っています。そのため、ビッグスタックほど広いハンドであなたのオールインにコールすることはできません。相手がよりタイトにコールしてくることを見越して、あなたは通常よりも少し広いハンドでオールインを仕掛けることができます。

**【クイズ37】**
- **状況:** ファイナルテーブル、残り5人。全員が同程度のスタック（30BB）です。
- **質問:** この状況でのオープンレイズレンジは、通常のトーナメント中盤と比べてどうなりますか？
   ① 狭くなる
   ② 変わらない
   ③ 広くなる

> **解答:** ①
> **解説:** 全員のスタックが近く、ペイジャンプが大きいファイナルテーブルでは、ICMプレッシャーが非常にかかります。誰か一人と衝突して負けると、順位が大きく下がり、$EVを大きく損ないます。そのため、全てのプレイヤーは通常よりもオープンレンジを狭め、非常に慎重にプレイする傾向にあります。

**【クイズ38】**
- **状況:** バブル期。あなたはミドルスタック（40BB）。COのビッグスタックがレイズし、あなたがBTNから3ベット。相手はコールしました。
- **質問:** 相手のコールレンジは、通常時と比べてどうなっていると推測されますか？
   ① 変わらない
   ② 4ベットブラフを警戒し、より広いハンドでコールしている
   ③ あなたとの衝突を避けるため、非常に強いハンド（セットマイニングのペアなど）に絞っている

> **解答:** ③
> **解説:** ビッグスタックは、ミドルスタックのあなたとの大きなポットを望んでいません（たとえチップで勝っていても）。彼らの目標は、あなたをいじめて小さなポットを奪うことです。あなたが3ベットで強く反撃してきた場合、彼らは本当に強いハンド（例: セットを狙えるポケットペア）や、あなたをドミネートしているハンド（例: AK）でなければ、多くの場合フォールドします。したがって、そのコールレンジは通常時よりタイトになっていると読むのが妥当です。 

**【クイズ39】**
- **状況:** バブル期。あなたはショートスタック（12BB）。あなたはBTNからオールインしました。
- **質問:** BBのミドルスタックがコールするために必要なハンドの強さは、BBがビッグスタックの場合と比べてどうですか？
   ① より強いハンドが必要になる
   ② 同じでよい
   ③ より弱いハンドでもコールできる

> **解答:** ①
> **解説:** BBのミドルスタックは、あなたのオールインにコールして負けると、彼自身もショートスタックになり、バブルで飛ぶリスクが高まります。このICM的なリスクのため、彼は非常に強いハンドでなければコールできません。一方、ビッグスタックは負けても痛くないため、より広いハンドでコールできます。したがって、ミドルスタックはビッグスタックよりも強いハンドを要求されます。

**【クイズ40】**
- **状況:** バブル期。あなたはミドルスタック。ビッグスタックのレイズに対して、あなたはBBからコールしてフロップを見ました。
- **質問:** このプレイの最大のリスクは何ですか？
   ① フロップで何もヒットしないこと
   ② ポジションがなく、相手のプレッシャーにさらされ続け、難しい判断を迫られること
   ③ 相手がブラフであることを見抜けないこと

> **解答:** ②
> **解説:** バブル期にビッグスタックのレイズにコールするプレイは、多くの場合、その後のストリートで自分を苦しめることになります。ポジションがないため、相手のアクションに対応するしかなく、相手はICMプレッシャーを背景にどんなボードでもベットしてくる可能性があります。ヒットしてもポットをコントロールできず、ヒットしなくてもブラフを仕掛けられ、非常に不利な戦いを強いられます。

### 第2節: プッシュ・オア・フォールドの判断

スタックが20BBを下回ると、戦略は「プッシュ（オールイン）・オア・フォールド」に単純化されます。しかし、その判断はICMによって大きく影響を受けます。通常時であれば利益的なオールインが、バブル期では$EVを損なう致命的なミスになることがあります。逆に、通常ならフォールドすべきハンドでも、ICMプレッシャーを利用して利益的なオールインになることもあります。この節では、ICMを考慮した上でのプッシュ・オア・フォールド戦略を学びます。自分のポジション、スタックサイズ、そしてテーブルの他のプレイヤーのスタック構成を考慮して、いつ、どのハンドでオールインのボタンを押すべきか。その判断精度を、具体的なシナリオを通じて高めていきます。

**【クイズ41】**
- **状況:** バブル期。あなたはショートスタック（15BB）。あなたはUTGにいます。
- **ハンド:** A♥ J♣
- **質問:** あなたはオールインすべきですか？
   ① はい
   ② いいえ

> **解答:** ②
> **解説:** AJoは強いハンドですが、UTGという最も早いポジションから15BBでオールインするには、まだリスクが高いです。バブル期では、後のプレイヤーがコールしてくるレンジが通常より広くなる可能性があり、より強いAxにドミネートされる危険があります。より安全なAQs+や99+といったハンドまで待つのが、ICM的には賢明な判断です。

**【クイズ42】**
- **状況:** バブル期。あなたはショートスタック（10BB）。あなたはBTNにいます。
- **ハンド:** K♠ 8♠
- **質問:** あなたはオールインすべきですか？
   ① はい
   ② いいえ

> **解答:** ①
> **解説:** BTNという絶好のポジションから、10BBのスタックでオールインする場合、非常に広いレンジでプッシュできます。K8sは、SBとBBがディフェンスしてくるレンジに対して十分なエクイティがあり、フォールドエクイティも非常に高いです。ここでフォールドしていては、ブラインドで削られてしまいます。

**【クイズ43】**
- **状況:** バブル期。あなたはショートスタック（12BB）。あなたはBBにいます。BTNのビッグスタックが2BBにレイズしてきました。
- **ハンド:** K♥ T♣
- **質問:** あなたはオールイン（リジャム）すべきですか？
   ① はい
   ② いいえ

> **解答:** ①
> **解説:** ビッグスタックはICMプレッシャーをかけるために非常に広いレンジでレイズしてきています。あなたのKToは、そのエニーツーに近いレンジに対して圧倒的に有利です。これは絶好のダブルアップのチャンスであり、オールインで反撃すべきです。

**【クイズ44】**
- **状況:** バブル期。あなたはマイクロスタック（5BB）。あなたはMPにいます。
- **ハンド:** Q♥ J♥
- **質問:** あなたはオールインすべきですか？
   ① はい
   ② いいえ

> **解答:** ①
> **解説:** スタックが5BBまで減ると、もはやポジションやICMプレッシャーを深く考える余裕はありません。QJsのようなプレイアブルなハンドが来たら、どのポジションからでもオールインして、ダブルアップを狙うしかありません。フォールドしても、次の周にはブラインドでほぼスタックがなくなってしまいます。

**【クイズ45】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。COのショートスタック（10BB）がオールインしました。あなたはBTNにいます。
- **ハンド:** A♠ T♠
- **質問:** あなたはコールすべきですか？
   ① はい
   ② いいえ

> **解答:** ②
> **解説:** ATsは良いハンドですが、あなたがこのコールに負けると、あなたのスタックも危険な領域（20BB）に入ってしまいます。COから10BBでオールインしてくるレンジはそれなりに強く、あなたのATsはドミネートされている可能性もあります。他のプレイヤーが飛ぶのを待つ方が$EV的に有利なため、ここはタイトにフォールドするのが正解です。

**【クイズ46】**
- **状況:** ファイナルテーブル、残り4人。スタックは1位: 80BB, 2位: 40BB, 3位(あなた): 15BB, 4位: 10BB。
- **アクション:** あなたはBTNからオールインを検討しています。
- **質問:** あなたのオールインレンジは、4位のプレイヤーがいない場合と比べてどうなりますか？
   ① 狭くなる
   ② 広くなる

> **解答:** ①
> **解説:** あなたの後ろに、あなたよりスタックの少ないプレイヤーがいます。もしあなたがオールインして負けても、4位のプレイヤーが先に飛べば、あなたは3位になれます。このラダーアップの価値が非常に大きいため、あなたは通常よりもリスクを避け、よりタイトなレンジでオールインすべきです。

**【クイズ47】**
- **状況:** バブル期。あなたはショートスタック（12BB）。あなたはSBにいます。BTNのミドルスタックが2BBにレイズし、あなたはオールインしました。
- **質問:** このプレイの期待値は、BTNがビッグスタックの場合と比べてどうなりますか？
   ① 高くなる
   ② 低くなる

> **解答:** ①
> **解説:** 相手がミドルスタックの場合、彼も飛ぶリスクがあるため、ビッグスタックほど広いハンドであなたのオールインにコールできません。つまり、相手のコールレンジがよりタイトになるため、あなたがフォールドさせてポットを奪える確率（フォールドエクイティ）が上がります。したがって、このプレイの期待値は高くなります。

**【クイズ48】**
- **状況:** バブル期。あなたはショートスタック（18BB）。あなたはMPからオールインしました。BBのビッグスタックがコールしました。
- **あなたのハンド:** 7♠ 7♥
- **相手のハンド:** A♥ 9♣
- **質問:** この状況はあなたにとって有利ですか、不利ですか？
   ① 有利
   ② 不利

> **解答:** ①
> **解説:** あなたの77は、相手のA9oに対して約53%の勝率があり、わずかに有利な状況です（いわゆるフリップまたはコインフリップ）。ビッグスタックが広いレンジでコールしてくることを見越したあなたのオールインは、このような有利なフリップを作り出すための正しいプレイでした。

**【クイズ49】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。UTGのショートスタック（10BB）がオールインし、あなたがBBでコールしました。
- **質問:** このコール判断において、最も重要なことは何ですか？
   ① 自分のハンドの強さ
   ② UTGから10BBでオールインしてくる相手のハンドレンジを正確に推測すること

> **解答:** ②
> **解説:** あなたのコールが利益的かどうかは、全て相手のオールインレンジにかかっています。相手が非常にタイトでAA, KKしか持っていないなら、あなたはどんなハンドでもフォールドすべきです。相手が非常にルースでどんなペアでもオールインしてくるなら、あなたのAKは絶好のコールになります。相手のレンジを正確に読むことが、正しい判断の鍵です。

**【クイズ50】**
- **状況:** ファイナルテーブル、残り3人。全員がほぼ同じスタック（30BB）です。
- **アクション:** あなたはBTNからオールインを検討しています。
- **質問:** この状況でのあなたのオープンジャムレンジは、通常の30BBのレンジと比べてどうなりますか？
   ① 非常にタイトになる
   ② ほぼ変わらない
   ③ 非常にルースになる

> **解答:** ①
> **解説:** 全員のスタックが同じで、ペイジャンプが大きいこの状況では、ICMプレッシャーが最大になります。誰か一人と衝突して負けると、即座に3位が確定してしまいます。そのため、3人全員が非常にタイトになり、本当に強いハンドでしかオールインできなくなります。通常のプッシュ・フォールドチャートは全く役に立たず、ICMを考慮した特殊な判断が求められます。

### 第3節: 複雑なプリフロップの攻防

ICMの影響下では、単純なオープンやリジャムだけでなく、さらに複雑なプリフロップの攻防が発生します。例えば、レイズとコールが入った後のスクイーズオールイン。あるいは、ビッグスタックからの3ベットに、ミドルスタックとしてどう対応するか。この節では、これまでの知識を応用し、複数のプレイヤーのアクションやスタック状況が絡み合う、より高度なプリフロップのシナリオを解決していきます。ICMを考慮した上でのリスクとリターンの計算、そして自分の$EVを最大化するための最適なアクションを見つけ出す訓練です。

**【クイズ51】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。あなたはBBにいます。BTNのビッグスタックが2BBにレイズ。SBのショートスタック（10BB）がオールイン。ビッグスタックはコールしました。
- **ハンド:** A♠ K♠
- **質問:** あなたの最適なアクションは？
   ① コール（オールイン）
   ② フォールド

> **解答:** ①
> **解説:** AKsはプレミアムハンド中のプレミアムハンドです。ショートスタックのオールインレンジ、そしてそれをコールしたビッグスタックの広いレンジの両方に対して、あなたは非常に有利な状況にあります。ここで勝てば一気にトリプルアップし、トーナメントの主導権を握れます。これは躊躇なくオールインすべき絶好の機会です。

**【クイズ52】**
- **状況:** バブル期。あなたはミドルスタック（35BB）。COのビッグスタックがレイズし、BTNのショートスタックがオールイン。あなたはSBにいます。
- **ハンド:** A♠ K♣
- **質問:** あなたの最適なアクションは？
   ① コール
   ② リレイズオールイン
   ③ フォールド

> **解答:** ③
> **解説:** AKoは強力なハンドですが、状況が最悪です。あなたの後にアクションするビッグスタックがまだ控えています。もしあなたがコールやリレイズオールインをしても、ビッグスタックがさらに強いハンド（AA, KK）を持っていて、それにコールされると、あなたはトーナメントから脱落する可能性が非常に高いです。ショートスタックが飛ぶのを待つ方が、ICM的にはるかに有利です。非常に悔しいですが、ここはフォールドが正解です。

**【クイズ53】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。あなたはMPにいます。あなたの左隣にアグレッシブなビッグスタックがいます。
- **ハンド:** K♠ Q♠
- **質問:** あなたの最適なアクションは？
   ① レイズ
   ② フォールド

> **解答:** ②
> **解説:** KQsは良いハンドですが、ポジションが悪いです。あなたのすぐ左にいるアグレッシブなビッグスタックが、高い確率で3ベットしてくるでしょう。OOP（アウト・オブ・ポジション）でビッグスタックと戦うのは非常に不利です。ここは規律あるフォールドを選択し、彼がいない時に他のプレイヤーを攻撃する機会を待ちましょう。

**【クイズ54】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック3位（18BB）。あなたはBBにいます。BTNのチップリーダーがレイズ。SBの2位プレイヤーが3ベット。チップリーダーはフォールドしました。
- **ハンド:** A♠ T♣
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ②
> **解説:** あなたのAToは悪くないハンドですが、SBの2位プレイヤーは、チップリーダーに対して3ベットしています。これは、彼が本当に強いハンドを持っていることを示唆します。もしあなたがここでオールインして負けると、4位で終わってしまいます。リスクが高すぎるため、フォールドするのが正解です。

**【クイズ55】**
- **状況:** バブル期。あなたはミドルスタック（25BB）。あなたはSBにいます。BTNのビッグスタックが2BBにレイズ。あなたは8BBに3ベット。相手はコールしました。
- **フロップ:** A♠ 8♦ 7♣。
- **ハンド:** K♠ K♥
- **質問:** あなたの最適なアクションは？
   ① Cベット（5BB）
   ② チェック
   ③ オールイン

> **解答:** ①
> **解説:** フロップにAが出てしまいましたが、相手の広いコールレンジにAが含まれているとは限りません。あなたはプリフロップで強さを見せており、Cベットを打つことで相手の多くのハンドを降ろすことができます。チェックは弱さを見せることになり、相手にブラフの機会を与えてしまいます。Cベットを打ち、相手がレイズしてきたらフォールド、というプランが良いでしょう。

**【クイズ56】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 40BB, 2位: 35BB, 3位(あなた): 20BB。
- **アクション:** 1位がBTNからレイズ。2位がSBからコール。あなたはBBにいます。
- **ハンド:** Q♥ J♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② コール
   ③ フォールド

> **解答:** ③
> **解説:** 3人のスタックが近く、ICMプレッシャーが非常に高い状況です。QJsは良いハンドですが、2人のプレイヤーがすでに入っているポットに参加するのはリスクが高すぎます。特に、あなたがここで飛ぶと3位が確定してしまいます。フォールドして、2人が争うのを待つのが最も$EVの高いプレイです。

**【クイズ57】**
- **状況:** バブル期。あなたはショートスタック（12BB）。あなたはBTNにいます。COのビッグスタックがレイズしてきました。
- **ハンド:** 5♠ 5♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ①
> **解説:** ビッグスタックのCOからのレイズは非常に広いです。あなたの55は、その広いレンジに対して有利なフリップです。ここでフォールドしていては生き残れません。オールインで勝負すべきです。

**【クイズ58】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック3位（30BB）。あなたはBTNにいます。COの4位プレイヤー（10BB）がオールインしました。
- **ハンド:** A♠ 8♠
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたはショートスタックをカバーしており、A8sはCOからの10BBオールインレンジに対して十分に有利です。後ろのブラインドが参加してくるリスクはありますが、この有利な状況を逃す手はありません。コールして、相手を飛ばしにいくべきです。

**【クイズ59】**
- **状況:** バブル期。あなたはミドルスタック（35BB）。あなたはBBにいます。UTGのタイトなプレイヤーがレイズ。MPのプレイヤーがコール。COのプレイヤーもコールしました。
- **ハンド:** J♠ J♥
- **質問:** あなたの最適なアクションは？
   ① スクイーズオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** JJは非常に強いハンドですが、マルチウェイポットではポストフロップのプレイが難しくなります。特にオーバーカードが出た場合です。ポットはすでに大きく、スクイーズオールインをすることで、相手の投機的なハンドを降ろし、ポットをプリフロップで獲得するか、あるいは有利な状況でオールイン勝負に持ち込むことができます。

**【クイズ60】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位(あなた): 80BB, 2位: 15BB, 3位: 12BB。
- **アクション:** あなたはBTNから2BBにレイズ。SBの2位プレイヤーがオールイン。BBの3位プレイヤーもオールインしました。
- **ハンド:** A♥ T♥
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたのハンドがATsにアップグレードされています。2人のオールインレンジに対して、ATsは非常に有利です。これはトーナメントを終わらせる絶好のチャンスであり、迷わずコールすべきです。

---

## 第3章: ファイナルテーブルでのICM戦略

トーナメントの最終局面、ファイナルテーブル（FT）。ここからは、一つ順位を上げるごとに賞金額が跳ね上がる「ペイジャンプ」との戦いになります。ICMの影響はバブル期以上に大きくなり、全ての判断が賞金期待値（$EV）に直結します。この章では、ファイナルテーブルという特殊な環境下でのICM戦略を学びます。ショートスタックを脱落させて自分の賞金を確定させる「ラダーアップ」の考え方。チップリーダーとして、中位スタックにプレッシャーをかけ、テーブルを支配する方法。そして、プレイヤー間で賞金を分け合う「ディール交渉」の際に、自分の$EVを正しく主張するための知識。これらの高度な戦略を身につけ、トーナメントの頂点を目指しましょう。

### 第1節: ペイジャンプとラダーアップ

ファイナルテーブルでは、次のペイジャンプ（賞金が上がる順位）を常に意識する必要があります。例えば、4位の賞金が$10,000で、3位の賞金が$15,000の場合、3位以内に入ることには$5,000の価値があります。このペイジャンプの価値を最大化するための戦略が「ラダーアップ」です。これは、自分よりスタックの少ないプレイヤーがいる場合に、そのプレイヤーが先に脱落するのを待ち、自分の順位を一つでも上げることを目指す考え方です。この節では、ペイジャンプの大きさが自分のプレイにどう影響するか、そしてラダーアップを狙うべき状況と、逆にリスクを取ってでもチップを増やしにいくべき状況の見極め方を学びます。

**【クイズ61】**
- **状況:** ファイナルテーブル、残り6人。賞金は6位から。あなたはスタック5位（20BB）です。6位のプレイヤーは5BBしかありません。
- **アクション:** UTGのチップリーダーがレイズ。あなたはBBにいます。
- **ハンド:** A♥ J♣
- **質問:** あなたの最適なアクションは？
   ① 3ベットオールイン
   ② フォールド

> **解答:** ②
> **解説:** あなたの後ろに、あなたより圧倒的にスタックの少ないプレイヤーがいます。彼が次に脱落する可能性が非常に高く、あなたが何もしなくても順位が一つ上がる（ラダーアップする）可能性が高いです。ここでチップリーダーと衝突して飛んでしまうのは、最悪のシナリオです。AJoは良いハンドですが、この$EV的な損失を考えると、フォールドして6位のプレイヤーが飛ぶのを待つのが正解です。

**【クイズ62】**
- **状況:** ファイナルテーブル、残り4人。スタックは全員ほぼ同じ（25BB）。次のペイジャンプは非常に大きいです。
- **アクション:** あなたはUTG（実質的なBTN）にいます。
- **ハンド:** 5♠ 5♥
- **質問:** あなたはオールインすべきですか？
   ① はい
   ② いいえ

> **解答:** ②
> **解説:** 全員のスタックが同じでペイジャンプが大きいこの状況では、ICMプレッシャーが全員に均等にかかります。誰か一人と衝突して負けると、即座に最下位の賞金が確定してしまいます。55のような投機的なハンドでオールインするのはリスクが高すぎます。より強いプレミアムハンド（99+, AQ+など）が来るまで、辛抱強く待つべきです。

**【クイズ63】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位(あなた): 80BB, 2位: 15BB, 3位: 12BB。
- **アクション:** 2位のプレイヤーがSBからオールイン。あなたはBBにいます。
- **ハンド:** K♠ T♠
- **質問:** あなたはコールすべきですか？
   ① はい
   ② いいえ

> **解答:** ①
> **解説:** あなたは圧倒的なチップリーダーです。2位と3位のスタックが近いため、彼らは互いに衝突するのを嫌がります。SBの2位プレイヤーがオールインしてくるレンジは、あなたが思うより広いかもしれません。あなたのKTsは、そのレンジに対して十分なエクイティがあり、あなたはコールしても全くリスクがありません。ここでコールして相手を飛ばせば、ヘッズアップに持ち込めます。

**【クイズ64】**
- **状況:** ファイナルテーブル、残り5人。あなたはスタック2位（50BB）。1位のチップリーダー（100BB）がレイズし、4位のショートスタック（10BB）がオールイン。あなたはBBにいます。
- **ハンド:** A♥ Q♥
- **質問:** チップリーダーがフォールドした後、あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたはショートスタックをカバーしており、このコールで負けてもまだ2位のスタックを維持できます。AQsは、ショートスタックのオールインレンジに対して圧倒的に有利です。これはチップを増やし、さらに1位の座を脅かす絶好のチャンスです。ICM的なリスクは低いため、コールすべきです。

**【クイズ65】**
- **状況:** ファイナルテーブル、残り4人。スタックは1位: 60BB, 2位(あなた): 30BB, 3位: 28BB, 4位: 10BB。
- **アクション:** チップリーダーがBTNからレイズ。4位のショートスタックがSBからオールイン。あなたはBBにいます。
- **ハンド:** 8♠ 8♥
- **質問:** チップリーダーがフォールドした後、あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ②
> **解説:** あなたの88は良いハンドですが、状況が良くありません。もしあなたがコールして負けると、あなたのスタックは20BBになり、3位のプレイヤー（28BB）に抜かれてしまいます。しかし、フォールドすれば、ショートスタックがチップリーダーに負けて飛ぶ可能性があり、あなたは3位以上が確定します。このラダーアップの価値が非常に大きいため、ここはリスクを避けてフォールドするのが$EV的に正しい判断です。

### 第2節: ファイナルテーブルでのスタック別戦略

ファイナルテーブルは、スタックサイズによってプレイヤーの役割が明確に分かれる舞台です。絶対的な権力者である「チップリーダー」、虎視眈々と逆転を狙う「セカンドスタック」、生き残りと上位進出の狭間で揺れる「ミドルスタック」、そして一発逆転に全てを賭ける「ショートスタック」。自分がどの立場にいるかを理解し、その役割に応じた戦略を取ることが、ファイナルテーブルを勝ち抜くための鍵となります。この節では、それぞれのスタック状況で、誰をターゲットにし、誰を避け、どのような戦略を取るべきかを、具体的なシナリオを通じて学びます。

**【クイズ66】**
- **役割:** チップリーダー (80BB)
- **状況:** FT残り7人。あなたはMPにいます。
- **質問:** あなたのオープンレンジは、通常のトーナメント中盤と比べてどうすべきですか？
   ① よりタイトにすべき
   ② よりルースにすべき

> **解答:** ②
> **解説:** あなたはチップリーダーとして、テーブル上の全員にICMプレッシャーをかけることができます。特に、あなたをカバーしていないミドルスタックやショートスタックは、あなたとの勝負を極端に嫌がります。このアドバンテージを活かし、通常よりも広いレンジでオープンし、積極的にブラインドやアンティを奪いにいくべきです。

**【クイズ67】**
- **役割:** セカンドスタック (50BB)
- **状況:** FT残り5人。チップリーダー(100BB)がUTGからレイズ。あなたはBBにいます。
- **ハンド:** A♥ J♠
- **質問:** あなたの最適なアクションは？
   ① 3ベット
   ② コール
   ③ フォールド

> **解答:** ③
> **解説:** あなたはセカンドスタックであり、チップリーダーとの衝突は最も避けたいシナリオです。ここで負けると、一気にミドルスタック以下に転落してしまいます。AJoは良いハンドですが、チップリーダーのUTGオープンレンジに対してはドミネートされている可能性もあります。リスクを冒す価値はなく、フォールドして他のプレイヤーが脱落するのを待つのが賢明です。

**【クイズ68】**
- **役割:** ミドルスタック (30BB)
- **状況:** FT残り6人。あなたはBTNにいます。COのチップリーダーがレイズしてきました。
- **ハンド:** 7♠ 7♥
- **質問:** あなたの最適なアクションは？
   ① 3ベットオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** チップリーダーは広いレンジでレイズしてきています。あなたの77は、その広いレンジに対して有利なフリップです。コールしてポストフロップを戦うにはスタックが浅すぎます。3ベットオールインで反撃することで、相手の多くのブラフハンドを降ろし、ダブルアップを狙うことができます。ミドルスタックがチップリーダーに抵抗するための重要な一手です。

**【クイズ69】**
- **役割:** ショートスタック (12BB)
- **状況:** FT残り7人。あなたはUTG+1にいます。
- **ハンド:** A♠ T♠
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ②
> **解説:** ファイナルテーブルではペイジャンプが大きいため、UTG+1という早いポジションからの12BBのオールインレンジは非常にタイトになります。ATsは良いハンドですが、後のプレイヤーにコールされてドミネートされるリスクを考えると、まだ勝負するには早いかもしれません。より良いポジション、より強いハンドを待つのが、$EV的には正しい判断となることが多いです。

**【クイズ70】**
- **役割:** チップリーダー (90BB)
- **状況:** FT残り4人。2位(30BB)、3位(28BB)、4位(10BB)がいます。あなたはBTNにいます。
- **質問:** あなたが最もプレッシャーをかけるべき相手は誰ですか？
   ① 2位と3位のミドルスタック
   ② 4位のショートスタック

> **解答:** ①
> **解説:** 2位と3位のミドルスタックは、4位のショートスタックが飛ぶのを待っているため、非常に動きにくい状況です。彼らはあなたとの勝負を絶対に避けたいと考えています。あなたはこの状況を利用し、彼らのブラインドを積極的に攻撃すべきです。ショートスタックは失うものが少ないため、反撃してくる可能性があります。

### 第3節: 3-4人でのFT戦略

ファイナルテーブルが終盤に差し掛かり、残りプレイヤーが3人や4人になると、ICMの計算はさらに複雑かつダイナミックになります。各プレイヤーのスタックサイズがわずかに違うだけで、取るべき戦略が180度変わることも珍しくありません。この節では、ショートハンドでのファイナルテーブル戦略に特化します。チップリーダー、ミドルスタック、ショートスタックが混在する状況で、誰が誰にプレッシャーをかけ、誰が誰を避けるべきなのか。ヘッズアップに持ち込むための戦い方、そして3位以上を確定させるための立ち回りなど、賞金期待値を最大化するための具体的な判断をドリル形式で学びます。

**【クイズ71】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 50BB, 2位(あなた): 30BB, 3位: 18BB。
- **アクション:** 1位のプレイヤーがBTNからレイズ。3位のプレイヤーがSBからオールイン。あなたはBBにいます。
- **ハンド:** A♠ J♠
- **質問:** 1位のプレイヤーがフォールドした後、あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたは相手をカバーしており、AJsはSBのショートスタックのオールインレンジに対して十分に有利です。ここで勝てば、チップリーダーとほぼ同じスタックでヘッズアップに臨めます。負けてもまだ2位のスタックが残ります。これはコールすべき有利な状況です。

**【クイズ72】**
- **状況:** ファイナルテーブル、残り4人。あなたはチップリーダー（60BB）。あなたはBBにいます。BTNの2位プレイヤー（40BB）がレイズ。SBのショートスタック（10BB）がオールイン。BTNはコールしました。
- **ハンド:** 6♠ 6♥
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ②
> **解説:** 66は悪くないハンドですが、2人のプレイヤーがすでにもつれ合っています。特に2位のプレイヤーがショートスタックのオールインにコールしているため、彼のレンジはかなり強いと推測されます。あなたがコールして負けると、2位のプレイヤーにダブルアップを許し、チップリーダーの座を脅かされます。リスクが高すぎるため、フォールドが賢明です。

**【クイズ73】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 40BB, 2位: 35BB, 3位(あなた): 20BB。
- **アクション:** 1位がBTNからレイズ。2位がSBからコール。あなたはBBにいます。
- **ハンド:** Q♥ J♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② コール
   ③ フォールド

> **解答:** ③
> **解説:** 3人のスタックが近く、ICMプレッシャーが非常に高い状況です。QJsは良いハンドですが、2人のプレイヤーがすでに入っているポットに参加するのはリスクが高すぎます。特に、あなたがここで飛ぶと3位が確定してしまいます。フォールドして、2人が争うのを待つのが最も$EVの高いプレイです。

**【クイズ74】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位(あなた): 90BB, 2位: 12BB, 3位: 10BB。
- **アクション:** あなたはBTNからレイズ。SBの2位プレイヤーがオールイン。BBの3位プレイヤーもオールインしました。
- **ハンド:** 5♠ 5♥
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたは圧倒的なチップリーダーであり、2人のプレイヤーを同時に飛ばしてトーナメントを優勝で終える絶好のチャンスです。あなたの55は、彼らのオールインレンジに対して、決して有利とは言えませんが、この状況ではどんな2枚のカードでもコールして良いほどの有利な状況です。リスクはゼロに等しく、リターンは無限大です。

**【クイズ75】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック2位（35BB）。あなたはBBにいます。BTNのチップリーダーがレイズ。SBの3位プレイヤー（20BB）がコールしました。
- **ハンド:** A♥ T♥
- **質問:** あなたの最適なアクションは？
   ① スクイーズオールイン
   ② コール
   ③ フォールド

> **解答:** ③
> **解説:** ATsは良いハンドですが、状況が最悪です。チップリーダーのレイズと、3位プレイヤーのコールに挟まれています。もしあなたがオールインしてチップリーダーにコールされると、トーナメント生命の危機です。コールしてもポストフロップは難しくなります。ここはぐっとこらえてフォールドし、他の3人が争うのを見るのが最も$EVの高いプレイです。

**【クイズ76】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 60BB, 2位(あなた): 25BB, 3位: 15BB。
- **アクション:** 1位のプレイヤーがBTNから2.5BBにレイズ。あなたはSBにいます。
- **ハンド:** T♠ T♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** TTは非常に強力なハンドです。チップリーダーの広いBTNレイズレンジに対して、あなたは有利です。コールすると、BBのショートスタックにスクイーズの機会を与えてしまいます。オールインすることで、チップリーダーを降ろしつつ、もしコールされても有利なフリップに持ち込めます。2位の座を固め、1位を狙うための重要な一歩です。

**【クイズ77】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック3位（30BB）。あなたはBTNにいます。COの4位プレイヤー（10BB）がオールインしました。
- **ハンド:** A♠ 8♠
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたはショートスタックをカバーしており、A8sはCOからの10BBオールインレンジに対して十分に有利です。後ろのブラインドが参加してくるリスクはありますが、この有利な状況を逃す手はありません。コールして、相手を飛ばしにいくべきです。

**【クイズ78】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 40BB, 2位(あなた): 35BB, 3位: 20BB。
- **アクション:** 1位がBTNからレイズ。あなたはSBにいます。
- **ハンド:** A♥ Q♣
- **質問:** あなたの最適なアクションは？
   ① 3ベットオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** 3人のスタックが近く、ICMプレッシャーが高いですが、あなたはチップリーダーに対して反撃できる良い機会を得ました。AQoは、BTNの広いレイズレンジに対して有利です。コールすると、BBのプレイヤーにスクイーズの機会を与えてしまいます。オールインで勝負を決めに行くのが、優勝を目指す上で最も期待値の高いプレイです。

**【クイズ79】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック2位（40BB）。あなたはBTNにいます。COのチップリーダー（80BB）がレイズ。SBの4位プレイヤー（5BB）がオールイン。BBの3位プレイヤー（35BB）がフォールドしました。
- **ハンド:** 7♠ 7♥
- **質問:** チップリーダーがコールした後、あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ②
> **解説:** チップリーダーがショートスタックのオールインにコールしたため、彼のレンジは通常より少し強くなっています。あなたの77は、そのレンジに対して五分五分か少し不利な状況です。あなたがここでコールして負けると、スタックを大きく減らし、3位のプレイヤーと変わらない状況になってしまいます。リスクが高すぎるため、フォールドが賢明です。

**【クイズ80】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 50BB, 2位(あなた): 25BB, 3位: 23BB。
- **アクション:** 1位のプレイヤーがBTNからフォールド。あなたはSBにいます。
- **ハンド:** A♥ 5♣
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② リンプ（コール）
   ③ フォールド

> **解答:** ①
> **解説:** あなたとBBのスタックは非常に近く、この勝負に勝った方が2位、負けた方が3位になる可能性が高い、ヘッズアップに近い状況です。あなたのA5oは、相手がコールしてくるであろうレンジに対して、十分なエクイティを持っています。また、Aのブロッカー効果もあります。フォールドエクイティも考慮すると、オールインが最も期待値の高いプレイです。ここで主導権を握ることが、優勝への道を開きます。

**【クイズ81】**
- **状況:** バブル期。あなたはビッグスタック。あなたのレイズにBBのミドルスタックがコール。フロップはA♠ K♦ Q♣。
- **アクション:** 相手はチェック。あなたはCベット。相手はコール。ターンは2♥。あなたはベット。相手はコール。リバーはJ♠。相手はチェック。
- **ハンド:** A♥ T♥
- **質問:** あなたの最適なアクションは？
   ① チェックしてショーダウン
   ② ベットしてバリューを狙う

> **解答:** ②
> **解説:** あなたはトップペアを持っています。リバーでJが落ち、ストレートの可能性がいくつか出てきましたが、相手がチェックしたことで、相手がストレートを持っている可能性は低いと読めます。相手は弱いAxやKxを持っている可能性が高いです。薄いバリューですが、ベットしてコールされれば利益が出ます。

**【クイズ82】**
- **状況:** ファイナルテーブル、残り4人。あなたはスタック2位（40BB）。あなたはBTNにいます。COのチップリーダー（80BB）がレイズ。SBの4位プレイヤー（5BB）がオールイン。BBの3位プレイヤー（35BB）がフォールドしました。
- **ハンド:** 7♠ 7♥
- **質問:** チップリーダーがコールした後、あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ②
> **解説:** チップリーダーがショートスタックのオールインにコールしたため、彼のレンジは通常より少し強くなっています。あなたの77は、そのレンジに対して五分五分か少し不利な状況です。あなたがここでコールして負けると、スタックを大きく減らし、3位のプレイヤーと変わらない状況になってしまいます。リスクが高すぎるため、フォールドが賢明です。

**【クイズ83】**
- **状況:** バブル期。あなたはショートスタック（15BB）。あなたはBBにいます。BTNのビッグスタックがオールインしてきました。
- **ハンド:** A♠ 8♣
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** ビッグスタックのBTNからのオールインは、非常に広いレンジ（エニーツー）で行われます。あなたのA8oは、その100%のレンジに対して約55%の勝率があり、有利です。これはコールすべき状況です。

**【クイズ84】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 60BB, 2位: 25BB, 3位(あなた): 12BB。
- **アクション:** 1位がBTNからレイズ。2位がSBから3ベット。あなたはBBにいます。
- **ハンド:** 9♠ 9♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ①
> **解説:** 99は強力なハンドです。1位と2位が争っており、ポットは大きくなっています。あなたがここでオールインすれば、彼らはAAやKKのようなモンスターハンドでなければコールしにくいです。もしどちらかにコールされても、あなたは有利なフリップになることが多いです。これはあなたが生き残るための最大のチャンスの一つです。

**【クイズ85】**
- **状況:** バブル期。あなたはミドルスタック（30BB）。あなたはCOからレイズ。BTNのビッグスタックが3ベット。あなたはコールしました。
- **フロップ:** K♥ T♦ 9♥。あなたはチェック。相手はCベット。
- **ハンド:** Q♥ J♥（オープンエンドストレートドローとフラッシュドロー）
- **質問:** あなたの最適なアクションは？
   ① コール
   ② レイズオールイン
   ③ フォールド

> **解答:** ②
> **解説:** あなたは非常に強力なコンボドローを持っています。コールするだけでは、相手に主導権を渡したままです。レイズオールインすることで、セミブラフとして相手の多くのハンド（AKやオーバーペアなど）を降ろしにいくことができます。たとえコールされても、あなたには非常に多くの勝ち目（アウツ）があります。

**【クイズ86】**
- **状況:** ファイナルテーブル、残り4人。あなたはチップリーダー（50BB）。2位（45BB）、3位（12BB）、4位（10BB）がいます。あなたはUTGにいます。
- **ハンド:** A♠ K♠
- **質問:** あなたの最適なアクションは？
   ① レイズ（2.2BB）
   ② フォールド

> **解答:** ①
> **解説:** あなたはチップリーダーですが、2位のスタックが非常に近いため、彼との衝突は避けたい状況です。しかし、AKsはUTGからでもオープンするのに十分なプレミアムハンドです。ただし、レイズサイズは通常通りにし、もし2位のプレイヤーから3ベットされた場合は、慎重に対応する（コールに留めるなど）必要があります。

**【クイズ87】**
- **状況:** バブル期。あなたはショートスタック（10BB）。あなたはMPにいます。UTGのプレイヤーがリンプインしました。
- **ハンド:** 8♠ 8♥
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ①
> **解説:** UTGからのリンプインは、通常弱いハンドか、あるいはトラップ（強いハンドでのスロープレイ）のどちらかです。しかし、どちらの場合でも、あなたの88は十分に戦えるハンドです。あなたのスタックは10BBしかなく、このチャンスを逃すべきではありません。オールインして、相手に難しい判断を迫りましょう。

**【クイズ88】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 40BB, 2位(あなた): 35BB, 3位: 20BB。
- **アクション:** 1位がBTNからレイズ。あなたはSBにいます。
- **ハンド:** A♥ Q♣
- **質問:** あなたの最適なアクションは？
   ① 3ベットオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** 3人のスタックが近く、ICMプレッシャーが高いですが、あなたはチップリーダーに対して反撃できる良い機会を得ました。AQoは、BTNの広いレイズレンジに対して有利です。コールすると、BBのプレイヤーにスクイーズの機会を与えてしまいます。オールインで勝負を決めに行くのが、優勝を目指す上で最も期待値の高いプレイです。

**【クイズ89】**
- **状況:** バブル期。あなたはミドルスタック（35BB）。あなたはBBにいます。UTGのタイトなプレイヤーがレイズ。MPのプレイヤーがコール。COのプレイヤーもコールしました。
- **ハンド:** J♠ J♥
- **質問:** あなたの最適なアクションは？
   ① スクイーズオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** JJは非常に強いハンドですが、マルチウェイポットではポストフロップのプレイが難しくなります。特にオーバーカードが出た場合です。ポットはすでに大きく、スクイーズオールインをすることで、相手の投機的なハンドを降ろし、ポットをプリフロップで獲得するか、あるいは有利な状況でオールイン勝負に持ち込むことができます。

**【クイズ90】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位(あなた): 90BB, 2位: 12BB, 3位: 10BB。
- **アクション:** あなたはBTNからレイズ。SBの2位プレイヤーがオールイン。BBの3位プレイヤーもオールインしました。
- **ハンド:** 5♠ 5♥
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたは圧倒的なチップリーダーであり、2人のプレイヤーを同時に飛ばしてトーナメントを優勝で終える絶好のチャンスです。あなたの55は、彼らのオールインレンジに対して、決して有利とは言えませんが、この状況ではどんな2枚のカードでもコールして良いほどの有利な状況です。リスクはゼロに等しく、リターンは無限大です。

---

## 第4章: 最終総合テスト

これまでの章で学んだICMの概念を、最終確認するための総合問題です。バブル期、ファイナルテーブル、様々なスタック状況が入り混じった中で、あなたは常に$EVを最大化するアクションを選択できるでしょうか。10問の最終試験に挑戦し、あなたのICMスキルを証明してください。

**【クイズ91】**
- **状況:** バブル期。あなたはビッグスタック。あなたのレイズにBBのショートスタック（10BB）がオールイン。あなたはコールしました。
- **あなたのハンド:** A♥ 2♥
- **相手のハンド:** K♠ Q♠
- **フロップ:** K♦ T♦ 2♣
- **質問:** このフロップで、あなたの勝率は約何%ですか？
   ① 約10%
   ② 約25%
   ③ 約45%

> **解答:** ②
> **解説:** 相手はトップペアをヒットさせました。あなたが勝つためには、残りの2枚のカードで2をヒットさせる（セットにする）か、Aを2枚とも出す必要があります。アウツ（勝ちにつながるカード）は、残りの2とAの合計5枚です。ターンとリバーで逆転する確率は約25%程度です。

**【クイズ92】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 70BB, 2位(あなた): 20BB, 3位: 8BB。
- **アクション:** 1位のプレイヤーがBTNからフォールド。あなたはSBです。
- **ハンド:** 5♠ 4♠
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② リンプ
   ③ フォールド

> **解答:** ①
> **解説:** あなたはBBのショートスタックをカバーしており、彼を飛ばせばヘッズアップです。ショートスタックはICMプレッシャーから非常にタイトにコールせざるを得ません。あなたの54sは弱いですが、フォールドエクイティが非常に高いため、オールインが利益的なプレイになります。

**【クイズ93】**
- **状況:** バブル期。あなたはミドルスタック（40BB）。あなたはMPから2.2BBにレイズ。BBのビッグスタックがコール。
- **フロップ:** J♥ 8♦ 4♠。相手はチェック。あなたはCベット。相手はコール。
- **ターン:** A♥。相手はチェック。
- **ハンド:** K♠ K♥
- **質問:** あなたの最適なアクションは？
   ① チェックしてポットコントロール
   ② ベットしてバリューを狙う

> **解答:** ②
> **解説:** あなたはオーバーペアという強いハンドを持っています。ターンでAが出て少し怖くなりましたが、相手がAxを持っているならフロップでチェックレイズしている可能性もあります。チェックすると相手にフリーカードを与えてしまいます。バリューとプロテクションのために、もう一度ベットするのが標準的なプレイです。

**【クイズ94】**
- **状況:** ファイナルテーブル、残り5人。あなたはスタック4位（15BB）。あなたはBBにいます。BTNの3位プレイヤー（20BB）がレイズ。SBのショートスタック（5BB）がオールイン。BTNはコールしました。
- **ハンド:** 9♠ 9♥
- **質問:** あなたの最適なアクションは？
   ① コール（オールイン）
   ② フォールド

> **解答:** ①
> **解説:** 99は非常に強いハンドです。SBのショートスタックのレンジは広く、BTNのコールレンジもそこまで強くない可能性があります。あなたがここで勝てば一気にスタックを増やし、上位を狙えます。リスクはありますが、このハンドで勝負しない手はありません。

**【クイズ95】**
- **状況:** バブル期。あなたはビッグスタック。あなたのレイズにBBのミドルスタックが3ベット。あなたはコール。
- **フロップ:** T♥ 9♣ 8♦。相手はCベット。あなたはコール。
- **ターン:** 7♠。相手はオールイン。
- **ハンド:** A♠ Q♠（ターンでナッツストレート完成）
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたはターンでナッツを完成させました。相手がセットや2ペアを持っている可能性もありますが、あなたが負けているハンドはJQsだけです。相手がブラフである可能性も十分にあり、これはコールする以外に選択肢はありません。

**【クイズ96】**
- **状況:** ファイナルテーブル、残り4人。スタックは全員ほぼ同じ（25BB）。
- **アクション:** UTGのプレイヤーがフォールド。あなたはCOにいます。
- **ハンド:** A♠ J♣
- **質問:** あなたの最適なアクションは？
   ① レイズ
   ② フォールド

> **解答:** ①
> **解説:** スタックが全員同じでICMプレッシャーが高い状況ですが、COというレイトポジションからのAJoは十分にオープンできるハンドです。ただし、レイズサイズは通常より少し小さめ（例: 2BB）にし、3ベットされたらフォールドするなど、リスク管理を徹底する必要があります。

**【クイズ97】**
- **状況:** バブル期。あなたはショートスタック（10BB）。あなたはSBにいます。全員フォールド。
- **ハンド:** J♥ 8♠
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② フォールド

> **解答:** ①
> **解説:** SBから10BBでオールインする場合、非常に広いレンジでプッシュできます。J8oは決して強いハンドではありませんが、BBがフォールドする確率と、コールされた場合のエクイティを考えると、期待値はプラスになります。ここでフォールドはありえません。

**【クイズ98】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位(あなた): 90BB, 2位: 12BB, 3位: 10BB。
- **アクション:** あなたはBTNからレイズ。SBの2位プレイヤーがオールイン。BBの3位プレイヤーもオールインしました。
- **ハンド:** 5♠ 5♥
- **質問:** あなたの最適なアクションは？
   ① コール
   ② フォールド

> **解答:** ①
> **解説:** あなたは圧倒的なチップリーダーであり、2人のプレイヤーを同時に飛ばしてトーナメントを優勝で終える絶好のチャンスです。あなたの55は、彼らのオールインレンジに対して、決して有利とは言えませんが、この状況ではどんな2枚のカードでもコールして良いほどの有利な状況です。リスクはゼロに等しく、リターンは無限大です。

**【クイズ99】**
- **状況:** バブル期。あなたはミドルスタック（35BB）。あなたはBBにいます。UTGのタイトなプレイヤーがレイズ。MPのプレイヤーがコール。COのプレイヤーもコールしました。
- **ハンド:** J♠ J♥
- **質問:** あなたの最適なアクションは？
   ① スクイーズオールイン
   ② コール
   ③ フォールド

> **解答:** ①
> **解説:** JJは非常に強いハンドですが、マルチウェイポットではポストフロップのプレイが難しくなります。特にオーバーカードが出た場合です。ポットはすでに大きく、スクイーズオールインをすることで、相手の投機的なハンドを降ろし、ポットをプリフロップで獲得するか、あるいは有利な状況でオールイン勝負に持ち込むことができます。

**【クイズ100】**
- **状況:** ファイナルテーブル、残り3人。スタックは1位: 50BB, 2位(あなた): 25BB, 3位: 23BB。
- **アクション:** 1位のプレイヤーがBTNからフォールド。あなたはSBにいます。
- **ハンド:** A♥ 5♣
- **質問:** あなたの最適なアクションは？
   ① オールイン
   ② リンプ（コール）
   ③ フォールド

> **解答:** ①
> **解説:** あなたとBBのスタックは非常に近く、この勝負に勝った方が2位、負けた方が3位になる可能性が高い、ヘッズアップに近い状況です。あなたのA5oは、相手がコールしてくるであろうレンジに対して、十分なエクイティを持っています。また、Aのブロッカー効果もあります。フォールドエクイティも考慮すると、オールインが最も期待値の高いプレイです。ここで主導権を握ることが、優勝への道を開きます。

---

## おわりに

「ICM戦略ドリル100」を最後までやり遂げたあなた、本当にお疲れ様でした。本書を通じて、トーナメントポーカーの根幹をなすICMという概念の重要性と、その実践的な応用方法について、深い理解が得られたことと思います。

ICMは、単にバブル期を乗り切るための守りの理論ではありません。それは、相手の心理とトーナメントの構造を読み解き、賞金期待値を最大化するための、極めて攻撃的な武器にもなり得ます。ビッグスタックとしてプレッシャーをかける時も、ショートスタックとして反撃の機会を窺う時も、その判断の根底には常にICMの考え方が存在します。

本書で学んだ知識を実戦で試す際、最初は計算や判断に戸惑うかもしれません。しかし、経験を積むことで、バブルファクターの感覚や、ペイジャンプを意識した立ち回りが自然と身についてくるはずです。重要なのは、チップの量だけでなく、そのチップが持つ「賞金への価値」を常に意識し続けることです。

ポーカーは単なるゲームではなく、ビジネスや人生にも通じる“意思決定のトレーニング”です。これからも、実戦特化の教材や記事を通じて、あなたの学びに貢献していきたいと思います。本書があなたのトーナメント成績を向上させる一助となれば、これに勝る喜びはありません。テーブルでの幸運を祈ります！

👉 **次のステップへ:** [ライブポーカー戦略ドリル100](ここにリンク)

また、本書の前提知識となる「スチール＆リスチール戦略」の復習も効果的です。

👉 **復習はこちら:** [スチール & リスチールドリル100](ここにリンク)

👉 最新情報は [Twitter (@7poke_poker)](https://twitter.com/7poke_poker) で発信中  
👉 他の書籍は [Kindle出版ページ](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3Aナナポケ) をご覧ください  

次のドリルや記事でまたお会いしましょう！