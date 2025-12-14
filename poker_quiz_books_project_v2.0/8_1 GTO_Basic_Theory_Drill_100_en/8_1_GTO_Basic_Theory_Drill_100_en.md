# Poker Quiz Book 8-1: GTO Basic Theory Drill 100

# Introduction

Hello, this is ZenPoker.

We create **practice problem-based learning materials** focused on "Poker Thinking × Business." The ZenPoker method is simple:
- Isolate niche situations
- Systematize and organize them
- Master by solving many problems

By thoroughly applying these three principles, our drills are designed for **practical application, where you "learn by solving"** rather than just "reading." Our mission is to provide a platform for honing poker as a "tool for thought."

This book, "GTO Basic Theory Drill 100," is positioned as **"Layer 8: GTO and Exploitation"** in the poker learning roadmap.

When I first heard the term GTO, I was skeptical, thinking, "Is it just theoretical, perfect in theory but impractical?" However, seeing top pros I admire discussing solver screens in the WSOP and EPT backrooms made me realize the "depth of understanding" behind their consistent wins. Balancing offense and defense without breaking equilibrium isn't just about formulas; it's a shield to protect yourself long-term and a spear to prevent opponents from taking the initiative. This book aims to help you internalize the basics of GTO through 100 drill questions, moving you from "knowing" to "mastering" it. Each section carefully builds the foundation—range construction, pot odds, defense frequency, blocker calculations—culminating in comprehensive problems that simulate real-game decision-making. I've also sprinkled in insights gathered from countless failures, so as you solve each problem carefully, cultivate your own GTO intuition. This book is ideal for those who, even if they think they understand the concept of GTO, struggle with how to apply it to actual play.

We also publish articles and quizzes, aiming for one of the largest question counts in the world. Please feel free to explore:
- 📘 [Kindle Book List](https://www.amazon.com/s?i=digital-text&rh=p_27%3AZenPoker) (Note: This link will be updated to the English Kindle store once available)
- 📝 [ZenPoker Blog/Articles](https://zenpoker.com/blog) (Note: This link will be updated to the English blog once available)
- 🐦 [Twitter (@zenpoker_en)](https://twitter.com/zenpoker_en)

Now, please enjoy the main content.

## Chapter 1: The Foundation of GTO
### 1-1 Grasping the Sense of Range Equilibrium
The core of GTO is to "balance all actions in terms of ranges so that opponents cannot immediately find exploitable holes." The mixed strategies shown by solvers are standards that top players I respect at the WSOP constantly verify, not just mathematical games. By managing pre-flop open ranges at 15-30% and balancing value and bluff combos even after the board opens, opponents cannot unilaterally attack you. The goal is not to memorize range distributions by color, but to understand "how many combos of this hand exist and on what boards they create an advantage." If you can play at an advantageous frequency without being swayed by emotion, you can stand on equal footing in terms of EV, even against legends. I once thought "intuition is enough" and learned the hard way, but as soon as I verbalized frequencies and range widths, my decisions became surprisingly clear. In this section, let's tackle drills to solidify your initial range construction and sense of equilibrium.

**【Quiz 01】**
- **Situation:** 6-max, 100BB, you are UTG. Hand is A♦Q♦.
- **Board:** Undisclosed
- **Action:** What is the optimal pre-flop action?
  - ① Raise (2.5BB)
  - ② Limp
  - ③ Fold

> **Answer: ① Raise (2.5BB)**
>
> **Explanation:** In GTO Wizard's UTG range, 4 combos of AQs are always opened. Within the overall range of about 17%, this combo is close to the nuts. A 2.5BB raise allows you to manage the pot and betting frequency while being able to respond appropriately to subsequent 3-bets. Limping unbalances the range, and folding is an EV loss.

---

**【Quiz 02】**
- **Situation:** 6-max, 100BB, you are UTG. Hand is T♠9♠.
- **Board:** Undisclosed
- **Action:** What is the optimal action, considering equilibrium?
  - ① Always raise (2.5BB)
  - ② Always fold
  - ③ Raise about 50% of the time, fold the rest

> **Answer: ③ Raise about 50% of the time, fold the rest**
>
> **Explanation:** In Pio's 6-max UTG chart, 4 combos of T9s are at the edge of the range, opening about 40-50% of the time. The goal is to balance avoiding domination and board coverage, and by adopting a mixed strategy, 24 combos of middle connectors (flushes/straights) are appropriately distributed. Always raising gives opponents room to increase their 3-bet bluff frequency, and always folding results in loss of board coverage.

---

**【Quiz 03】**
- **Situation:** 9-max, 100BB, you are UTG. Hand is K♣J♣.
- **Board:** Undisclosed
- **Action:** What is the GTO pre-flop decision?
  - ① Raise (2.5BB)
  - ② Call
  - ③ Fold

> **Answer: ③ Fold**
>
> **Explanation:** In a 9-max UTG range, which is tightened to about 13-15%, 4 combos of KJs are at the lower end with a slightly negative expected EV. The risk of being dominated by the 8 players behind is high. Excluding it from the range protects nut-like combos such as AQs-KTs (24 combos). Raising increases the 3-bet rate from BTN onwards, and calling collapses the range distribution.

---

**【Quiz 04】**
- **Situation:** 6-max, 100BB, UTG raises 2.5BB. BTN 3-bets to 8BB. Hand is A♠Q♠.
- **Board:** Undisclosed
- **Action:** What is the next optimal response?
  - ① Fold
  - ② Call
  - ③ 4-bet (22BB) 25% of the time, call the rest

> **Answer: ③ 4-bet (22BB) 25% of the time, call the rest**
>
> **Explanation:** 4 combos of AQs are close to the nuts. The solver mixes AQs combos, including A♠Q♠, with a 4-bet frequency of 25-35%, also keeping them in the call line to maintain range strength. The overall 4-bet range ensures a balance of 18 value combos / 12 bluff combos, suppressing BTN's 3-bet bluffs (about 30%). A complete fold would be a significant EV loss.

---

**【Quiz 05】**
- **Situation:** 6-max, 100BB, UTG raises 2.5BB. SB 3-bets to 9BB. Hand is J♠J♦.
- **Board:** Undisclosed
- **Action:** What is the optimal response?
  - ① 4-bet (22BB)
  - ② Call
  - ③ Fold

> **Answer: ② Call**
>
> **Explanation:** SB's 3-bet range is tighter than BB's, with a higher nut ratio. 6 combos of JJ are mainly called in GTO, maintaining balance with 22 combos of 4-bet value (QQ+ and AK). Calling allows you to defensively play about 50 combos of range strength post-flop, while folding falls below MDF (about 47%) and reduces EV.

---

**【Quiz 06】**
- **Situation:** 6-max, 100BB, UTG raises 2.5BB. BB 3-bets to 8.5BB. Hand is A♥5♥.
- **Board:** Undisclosed
- **Action:** What is the optimal response to maintain equilibrium?
  - ① 4-bet bluff (22BB)
  - ② Call
  - ③ Fold

> **Answer: ① 4-bet bluff (22BB)**
>
> **Explanation:** 4 combos of A5s have an Ace blocker, suppressing BB's value range (AA, AK) of 16 combos. The solver uses A5s for 4-bet bluffs about 50% of the time, ensuring a ratio of around 20 bluff combos to 22 value combos. Calling is positionally disadvantaged and degrades EV, while folding results in insufficient bluff frequency.

---

**【Quiz 07】**
- **Situation:** 6-max, 100BB. What is the recommended raise size when opening from UTG according to GTO standards?
- **Board:** Undisclosed
- **Action:** Choose the raise size
  - ① 2.0BB
  - ② 2.5BB
  - ③ 3.5BB

> **Answer: ② 2.5BB**
>
> **Explanation:** The solver finds that raising the UTG range (about 17%, total 216 combos) to 2.5BB yields the highest EV. 2.5BB optimizes the pot ratio for subsequent 3-bet sizes (about 8BB), making pot odds and MDF calculations easier for the entire range. 2.0BB increases BB's defense (230 combos) too much, and 3.5BB cannot support about 60 bluff combos, making the range rigid.

---

**【Quiz 08】**
- **Situation:** 6-max, 100BB, you are UTG. Hand is 7♠6♠.
- **Board:** Undisclosed
- **Action:** What is the optimal action from a range construction perspective?
  - ① Raise (2.5BB)
  - ② Mix: raise about 30% of the time, fold 70%
  - ③ Always fold

> **Answer: ② Mix: raise about 30% of the time, fold 70%**
>
> **Explanation:** 76s has 4 combos. The solver mixes 12 combos of low connectors at a low frequency to ensure board coverage while preventing excessive exposure of weaknesses. Raising about 30% of the time addresses low boards, and folding 70% maintains range strength. Always raising reduces overall range equity, and always folding reduces low board adaptability.

---

**【Quiz 09】**
- **Situation:** 6-max, 100BB, you are UTG. Hand is A♣J♣.
- **Board:** Undisclosed
- **Action:** What is the optimal action?
  - ① Raise (2.5BB)
  ② Limp
  ③ Fold

> **Answer: ① Raise (2.5BB)**
>
> **Explanation:** 4 combos of AJs are core to the UTG range. They combine nut straight and flush potential, boosting overall range equity by +0.18BB. Creating a limp range splits 48 value combos, and folding abandons pot odds.

---

**【Quiz 10】**
- **Situation:** 9-max, 100BB, you are UTG. Hand is A♠J♦.
- **Board:** Undisclosed
- **Action:** What is the equilibrium-conscious choice?
  - ① Raise (2.5BB)
  ② Call
  ③ Fold

> **Answer: ③ Fold**
>
> **Explanation:** In 9-max UTG, 12 combos of offsuit AJ are at the bottom of the range, and the solver almost always recommends folding. By omitting dominated offsuit AJs and allocating slots to stronger offsuit combos like AQo and KQo (total 24 combos), range equity is secured. Raising increases the 3-bet rate from BTN onwards, and calling collapses the range distribution.

---

### 1-2 Pot Odds and Defense Frequency
Pot odds, equity, and MDF are the three sacred tools of GTO. Understanding how much you need to defend based on bet size reveals an automatic defense line against opponent attacks. I was impressed when Jason Koon at the EPT would verbally calculate MDF under the shot clock, and since then, I've made it a habit to confirm "pot ratio → required call frequency" aloud in any tense situation. Even for calculations, estimating the bet percentage relative to the pot and the number of combos within your range is sufficient. Don't fear the formulas; internalize the relationship between bet size and the number of combos you should defend. In this section, we'll derive appropriate call frequencies from pot odds and hone your ability to punish bluffs while maintaining equilibrium.

**【Quiz 11】**
- **Situation:** 6-max, 100BB, turn after the flop. Pot 20BB, opponent bets 10BB (50% pot). You hold a range of 120 combos.
- **Board:** K♠ 7♦ 2♣ T♥
- **Action:** What is the required defense frequency to maintain equilibrium?
  - ① 33%
  - ② 50%
  - ③ 67%

> **Answer: ③ 67%**
>
> **Explanation:** MDF = Pot / (Pot + Bet) = 20 / (20 + 10) = 0.67. Therefore, you need to continue with about 80 combos out of your 120-combo range. Defending 67% makes your opponent's bluff EV 0; falling below MDF allows your opponent to profitably bluff without limit.

---

**【Quiz 12】**
- **Situation:** 9-max, 100BB, river. Pot 30BB, opponent bets 22.5BB (75% pot). Your range is 90 combos.
- **Board:** Q♥ 9♣ 5♠ 5♦ 2♠
- **Action:** What is the minimum combo ratio you should maintain for calling?
  - ① 57%
  - ② 40%
  - ③ 25%

> **Answer: ① 57%**
>
> **Explanation:** MDF = 30 / (30 + 22.5) = 0.57. Maintaining about 51 combos out of 90 by calling or raising keeps equilibrium. On the river, it's recommended to design your range to include A-high and pairs (total 52 combos) for bluff catching. Falling below 40% concedes EV to your opponent's 30% bluff frequency.

---

**【Quiz 13】**
- **Situation:** 6-max, 100BB, turn. Pot 40BB. Opponent goes all-in for 40BB. You hold a range including 18 draw combos.
- **Board:** J♣ T♠ 4♠ 2♦
- **Action:** What is the minimum equity required to call?
  - ① 25%
  - ② 33%
  - ③ 40%

> **Answer: ② 33%**
>
> **Explanation:** Required equity = Call amount / (Existing pot + Opponent bet + Call amount) = 40 / (40 + 40 + 40) = 0.33. Therefore, you need a showdown win probability of 33%. 18 combos, including 9 flush draw outs + 4 gutshot outs, have about 36% equity, making calling an equilibrium play. 25% is insufficient, and 40% is over-defending.

---

**【Quiz 14】**
- **Situation:** 6-max, 100BB, flop. Pot 18BB, opponent bets 4.5BB (25%). Your range is 150 combos.
- **Board:** A♠ 8♦ 3♣
- **Action:** What is the MDF?
  - ① 80%
  - ② 67%
  - ③ 83%

> **Answer: ① 80%**
>
> **Explanation:** MDF = 18 / (18 + 4.5) = 0.8. Continue with 150 combos × 0.8 = 120 combos. If you maintain 48 combos of top pair+, 18 combos of middle pair, 24 combos of strong draws, and 30 combos of A-high, you will have 120 combos, suppressing your opponent's bluff frequency.

---

**【Quiz 15】**
- **Situation:** 9-max, 100BB, river. Pot 24BB. Opponent bets 24BB (pot size). Your range is 60 combos.
- **Board:** K♦ Q♠ 6♦ 6♣ 4♥
- **Action:** What is the MDF?
  - ① 50%
  - ② 40%
  ③ 60%

> **Answer: ① 50%**
>
> **Explanation:** MDF = 24 / (24 + 24) = 0.5. Continue with 60 combos × 0.5 = 30 combos. If you construct your range with 12 combos of top pair + strong kicker, 10 combos of middle pair, and 8 combos of failed flush draws (A-high), you can keep your opponent's bluff EV at 0.

---

**【Quiz 16】**
- **Situation:** 6-max, 100BB, river. You are considering a bluff. Pot 40BB, planning to bet 30BB (75% pot).
- **Board:** J♠ 9♠ 3♦ 3♣ Q♥
- **Action:** What is the required fold equity for the bluff to be break-even?
  - ① 38%
  - ② 43%
  - ③ 50%

> **Answer: ② 43%**
>
> **Explanation:** Fold equity = Bet amount / (Pot + Bet) = 30 / (40 + 30) = 0.429. Achieving about 43% fold equity makes it break-even. By injecting bluff combos (e.g., T♠8♠, 12 combos) at this frequency, a 2:1 ratio with 18 value combos is maintained.

---

**【Quiz 17】**
- **Situation:** 6-max, 100BB, turn. Pot 25BB. Opponent bets 16.5BB (66%). You hold A♠5♠ (flush draw with 9 outs) and a gutshot (3 outs).
- **Board:** Q♠ 8♣ 2♠ 4♦
- **Action:** GTO-wise?
  - ① Call
  - ② Fold
  - ③ Raise

> **Answer: ① Call**
>
> **Explanation:** Required equity = 16.5 / (25 + 16.5 + 16.5) = 0.33. You have 12 outs, giving you about 36% win probability on the river. MDF also requires about 40% defense, making calling an equilibrium play. Folding results in insufficient range MDF, and raising is an excessive bluff frequency.

---

**【Quiz 18】**
- **Situation:** 6-max, 100BB, river. Pot 28BB. Opponent bets 42BB (150% pot).
- **Board:** T♥ 6♠ 6♦ 2♣ 2♥
- **Action:** What is the MDF to maintain equilibrium?
  - ① 50%
  - ② 40%
  - ③ 30%

> **Answer: ② 40%**
>
> **Explanation:** MDF = 28 / (28 + 42) = 0.4. If your range is 100 combos, continue with 40 combos. It's recommended to construct your range with 18 combos of nuts/full houses, plus 22 combos of A-high and 66 blockers.

---

**【Quiz 19】**
- **Situation:** 9-max, 80BB effective. Turn. Pot 32BB, opponent goes all-in for 48BB (150% pot).
- **Board:** K♠ 9♠ 4♦ 2♣
- **Action:** What is the minimum equity required to call?
  - ① 37.5%
  - ② 45%
  - ③ 50%

> **Answer: ① 37.5%**
>
> **Explanation:** Required equity = Call amount 48 / (32 + 48 + 48) = 48 / 128 ≈ 0.375. Therefore, you need a showdown win probability of 37.5%. 12 combos of top pair + strong kicker have about 55% equity, making calling an equilibrium play. 45% or 50% required equity is an overestimation.

---

**【Quiz 20】**
- **Situation:** 6-max, 100BB, flop. Pot 15BB. Opponent bets 10BB (about 67%). Your range is 100 combos.
- **Board:** J♦ 7♣ 3♠
- **Action:** How many combos should you continue with to maintain equilibrium?
  - ① About 60 combos
  - ② About 45 combos
  - ③ About 30 combos

> **Answer: ① About 60 combos**
>
> **Explanation:** MDF = 15 / (15 + 10) = 0.6. Continue with 100 combos × 0.6 = 60 combos. Constructing your range with 16 combos of top pair + strong kicker, 12 combos of middle pair, 14 combos of strong draws, and 18 combos of broadways with backdoor draws (total 60 combos) suppresses opponent bluffs (about 30%).

---

### 1-3 Range Construction and Line Design
GTO is not about a single "correct" move, but about managing the proportion of your entire range that you should defend. Especially, pre-flop to flop range construction is a lifeline for enduring pressure on later streets. As Stephen Chidwick, whom I respect at the EPT final table, showed, appropriately distributing combos of middle straights and mid-flushes makes you unreadable to any aggressor. By dividing your range into three layers (value, middle, bluff) and being aware of which combos to keep at what frequency to maintain equilibrium, your subsequent lines will automatically fall into place. If you can verbalize your range, you'll have more room to consciously exploit later, bridging theory and practice. In this section, let's solidify your range design through drills.

**【Quiz 21】**
- **Situation:** 6-max, 100BB. UTG vs BB, flop K♠ 7♠ 2♦. Your hand is A♣K♦.
- **Action:** What is the GTO recommended line?
  - ① C-bet 33% pot
  - ② Check
  - ③ C-bet 75% pot

> **Answer: ① C-bet 33% pot**
>
> **Explanation:** The UTG range holds 48 combos of top pair+ and 16 combos of semi-bluffs (e.g., A♠Q♠). On a high-card dominant board, a small bet applies pressure to the entire range, maintaining equilibrium. A 33% bet allows you to maintain a 1:1 ratio of 36 value combos to 36 bluff combos. Checking loses initiative, and 75% is insufficient value.

---

**【Quiz 22】**
- **Situation:** BTN vs BB, flop Q♦ 9♣ 9♠. Your hand is A♠9♠.
- **Action:** What is the GTO recommended line?
  - ① Check back
  - ② Bet 30% pot
  - ③ Bet 80% pot

> **Answer: ① Check back**
>
> **Explanation:** Trips are 12 combos at the top of the range. BTN has 74 air combos, but A♠9♠ should be checked to protect the value layer of the range. If you don't keep strong hands in your checking range, your opponent can increase their bluff frequency to over 80% on the turn. Betting skews the range distribution.

---

**【Quiz 23】**
- **Situation:** CO vs BB. Flop J♣ 8♦ 4♠. Your hand is T♠T♥.
- **Action:** What is the line to maintain equilibrium?
  - ① C-bet 33% pot
  - ② Check
  - ③ Bet 100% pot

> **Answer: ② Check**
>
> **Explanation:** T♠T♥ has 6 combos of middle showdown value. The solver C-bets about 55% of the time on this board, but half of the 18 combos of middle pairs are checked to ensure turn defense. If you don't keep strength in your checking range, BB's turn bet rate will rise above 80%.

---

**【Quiz 24】**
- **Situation:** BTN vs BB. Flop A♥ 6♥ 2♣. Your hand is Q♥J♥.
- **Action:** What is the recommended line?
  - ① Bet 30% pot
  - ② Check
  - ③ Bet 75% pot

> **Answer: ① Bet 30% pot**
>
> **Explanation:** Q♥J♥ is a nut-level flush draw, part of BTN's 16 semi-bluff combos. A small bet maintains a 1:1 ratio of 48 value combos to 48 bluff combos, preparing for polarization on the turn. Checking leaves 24 heart draw combos excessively, and 75% breaks range equilibrium.

---

**【Quiz 25】**
- **Situation:** SB vs BB, flop K♠ 5♦ 3♦. Your hand is 5♠4♠.
- **Action:** What does the solver recommend?
  - ① Check
  - ② Bet 25% pot
  - ③ Bet 75% pot

> **Answer: ② Bet 25% pot**
>
> **Explanation:** The SB range has high equity with low cards, and 5♠4♠ has 4 combos of pair + gutshot. A 25% bet allows you to balance 28 value combos (Kx, strong 5x) with 28 semi-bluff combos. Checking increases fold frequency on the turn, and 75% is insufficient value.

---

**【Quiz 26】**
- **Situation:** BB defense. Flop 9♠ 6♣ 2♠, SB C-bets 33% pot. Your hand is 9♣6♣.
- **Action:** What is the GTO response?
  - ① Call
  - ② Raise (3.5x)
  - ③ Fold

> **Answer: ② Raise (3.5x)**
>
> **Explanation:** 9♣6♣ is 6 combos of two pair, a nut-level hand in BB's range. The solver constructs a check-raise range of 24 combos on this board, using 6 of them as pure value. Calling fails to protect the top of your range and results in EV loss.

---

**【Quiz 27】**
- **Situation:** BTN vs BB. Flop K♦ 9♦ 4♣. Your hand is K♣7♣.
- **Action:** What is the recommended line?
  - ① Bet 33% pot
  - ② Check
  - ③ Bet 66% pot

> **Answer:** ② Check
>
> **Explanation:** K♣7♣ is 12 combos of top pair weak kicker. BTN has 42 combos of Kx on this board, but checking back 12 combos ensures turn defense. Betting allows your opponent to increase their check-raise rate against weak Kx.

---

**【Quiz 28】**
- **Situation:** CO vs BB. Flop 8♠ 5♣ 2♣, 33% bet → call. Turn Q♦. Your hand is Q♠8♠.
- **Action:** What is the optimal line on the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ All-in

> **Answer: ① Bet 60% pot**
>
> **Explanation:** On the Q♦ turn, top two pair is 12 combos. The range is polarized, and a 60% bet size maintains a 1:1 ratio of 18 value combos (top two pair + sets) to 18 bluff combos (e.g., A♣J♣). Checking misses the opportunity to capitalize on your advantage.

---

**【Quiz 29】**
- **Situation:** BTN vs BB. Flop T♠ 8♠ 2♦. Your hand is 2♠2♥.
- **Action:** What is the line to maintain equilibrium?
  - ① Bet 33% pot
  - ② Check
  - ③ Bet 75% pot

> **Answer: ② Check**
>
> **Explanation:** A set is 6 combos at the top of the range. BTN has many air hands, so about 12 combos are checked to create a check-raise line on the turn. If strong hands are not kept in the checking range, it cannot withstand opponent aggression.

---

**【Quiz 30】**
- **Situation:** UTG vs BB. Flop A♠ K♥ 5♣, small bet → call. Turn 8♣, check-check. River 5♠. Your hand is A♦Q♦.
- **Action:** What is the optimal action on the river?
  - ① Bet 75% pot
  - ② Bet 30% pot
  - ③ Check

> **Answer: ③ Check**
>
> **Explanation:** The board paired on the river. UTG's range has 12 combos of full houses and 24 combos of A-high kickers. A♦Q♦ is in the middle of the range. Checking back maintains 32 bluff catcher combos. Betting is too thin for value.

---

## Chapter 2: Range Evaluation and Frequency Management
### 2-1 Identifying Range Advantage
Range advantage is the concept of numerically evaluating which player holds more nuts or strong hands on a given board. Solvers constantly count combos to determine who should take the initiative. Daniel Negreanu, whom I admire at the WPT, also said, "Knowing your nut ratio on each board is the basis for decision-making." Specifically, it's crucial to calculate the proportion of nut combos, semi-nuts, and air, and to combine their size and frequency. Quantifying range advantage allows you to construct lines without relying on intuition. In this section, we will evaluate range advantage on specific boards and learn through drills who should take the initiative.

**【Quiz 31】**
- **Situation:** UTG vs BB. Flop A♠ K♦ 3♣. UTG to act.
- **Action:** What is the optimal strategy, considering range advantage?
  - ① C-bet 30% pot at high frequency
  - ② Check at high frequency
  - ③ Polarize with 90% pot bet

> **Answer: ① C-bet 30% pot at high frequency**
>
> **Explanation:** UTG holds 36 nut-level combos (AK, AA, KK, QQ, AQs+). BB, on the other hand, has fewer nuts (12 combos, mainly AQo-). Therefore, UTG has a high range advantage, and a small bet to pressure about 70% of the entire range is GTO. Checking primarily loses initiative, and 90% is insufficient value.

---

**【Quiz 32】**
- **Situation:** UTG vs BB. Flop 8♠ 6♠ 4♣. UTG to act.
- **Action:** What is the optimal strategy?
  - ① C-bet 30% pot at high frequency
  - ② Check primarily
  - ③ Bet 75% pot

> **Answer: ② Check primarily**
>
> **Explanation:** BB holds 28 combos of straights/two pairs (86s, 64s, 75s, 43s, etc.), while UTG mainly has 24 combos of overpairs and fewer nuts. BB has a range advantage, so UTG should check about 60% to protect their range, and the betting range should be tightened to 14 combos (e.g., A♠K♠).

---

**【Quiz 33】**
- **Situation:** BTN vs BB. Flop J♠ 7♣ 2♣. BTN to act.
- **Action:** What is the strategy based on range advantage?
  - ① C-bet 25% pot at high frequency
  - ② Check primarily
  - ③ Bet 70% pot

> **Answer: ① C-bet 25% pot at high frequency**
>
> **Explanation:** BTN holds 48 combos of top pair+ and 24 combos of strong draws. BB has about 14 combos of Jx nuts. BTN has an equity advantage of about 56%, so a small bet to attack broadly is equilibrium. Checking primarily fails to leverage the advantage.

---

**【Quiz 34】**
- **Situation:** BTN 3-bets (pot 22BB), BB calls. Flop Q♠ J♦ 3♣. BTN to act.
- **Action:** What is the optimal line?
  - ① Bet 25% pot
  - ② Check
  - ③ Bet 75% pot

> **Answer: ① Bet 25% pot**
>
> **Explanation:** In a 3-bet range, BTN holds 30 nut-level combos (QQ+, AQs+), while BB has 12 combos (JJ, 33). BTN has an equity advantage of about 58%. A small bet continues 60% of the entire range. Checking misses the advantage.

---

**【Quiz 35】**
- **Situation:** BTN 3-bets, BB calls. Flop 6♣ 5♣ 4♦. BTN to act.
- **Action:** From a range advantage perspective?
  - ① Bet 25%
  - ② Check
  - ③ Bet 60%

> **Answer: ② Check**
>
> **Explanation:** On a low board, BB has an advantage with 9 combos of sets (66, 55, 44) and 8 combos of straights (87s, 32s). BTN's overpairs like AA, KK (24 combos) have only a slight equity advantage. The solver checks about 70% to protect the range.

---

**【Quiz 36】**
- **Situation:** CO vs BB. Flop K♠ Q♣ 5♦, CO C-bets 25% → call. Turn A♥. CO to act.
- **Action:** What is the strategy aligned with range advantage?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 150% pot

> **Answer: ① Bet 60% pot**
>
> **Explanation:** On the A♥ turn, CO has 32 combos of two pair or better, while BB's only nut is JT (8 combos). CO has a significant range advantage and should polarize. A 60% bet size balances 32 value combos with 32 bluff combos (e.g., T♠9♠).

---

**【Quiz 37】**
- **Situation:** BTN vs BB. Flop T♦ 7♠ 3♠, 25% C-bet → call. Turn 7♦. BTN to act.
- **Action:** Optimal strategy?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 150% pot

> **Answer: ② Check**
>
> **Explanation:** The board paired on the turn, giving BB's 7x (e.g., 7♠6♠, 24 combos) an advantage. BTN only has 12 combos of full houses. The solver recommends checking 80% to protect the range. Betting allows BB to check-raise 25%.

---

**【Quiz 38】**
- **Situation:** HJ vs BB. Flop Q♠ 9♠ 4♠. HJ to act.
- **Action:** What is the strategy based on range advantage?
  - ① Check primarily
  - ② Bet 25% pot
  - ③ Bet 75% pot

> **Answer: ① Check primarily**
>
> **Explanation:** On a monotone board, BB holds 20 combos of nut flushes and 24 combos of semi-nuts, giving them an advantage. HJ's nuts are reduced to 16 combos. Checking over 70% is recommended to protect the range. Indiscriminate betting allows for check-raise frequency.

---

**【Quiz 39】**
- **Situation:** SB vs BB (SB raises → BB calls). Flop 4♣ 4♦ 2♠. SB to act.
- **Action:** From a range advantage perspective?
  - ① Bet 33% pot
  - ② Check
  - ③ Bet 75% pot

> **Answer: ② Check**
>
> **Explanation:** On a double-paired board, BB holds 12 combos of 4x and 3 combos of full houses. SB lacks 4x, so their nut ratio is low. The solver checks about 80% to protect the range. A 33% bet inflates the pot while the range is at a disadvantage.

---

**【Quiz 40】**
- **Situation:** BTN vs BB. Flop K♣ J♣ 8♥. BTN to act.
- **Action:** What is the strategy based on range advantage?
  - ① Bet 30% pot
  - ② Check
  - ③ Bet 70% pot

> **Answer: ③ Bet 70% pot**
>
> **Explanation:** BTN holds 22 combos of nuts (KJ, JJ, KK, AA) and 16 combos of strong draws. The equity difference is 60% vs 40%. Polarize with a 70% bet size, presenting 22 value combos / 22 bluff combos. A small bet fails to maximize the advantage.

---

### 2-2 Bluff Frequency and Ratio Management
Betting frequency and bluff ratio are the backbone of constructing a polarized range. For example, with a pot-sized bet on the river, how you set the ratio of value to bluff changes the pressure on your opponent's MDF. Justin Bonomo, whom I respect from the Triton series, said he instantly swaps bluff combos when changing sizes. GTO solvers show how many bluffs to mix in, given a fixed number of value combos, to make your opponent's call EV indifferent. In this section, we'll solve drills to calculate bluff combos for specific sizes and prevent frequency errors. Even in live games, this intuition alone will eliminate hesitation in decision-making.

**【Quiz 41】**
- **Situation:** River. Pot 40BB. You choose a pot-sized bet. You have 18 value combos.
- **Action:** How many bluff combos are needed to maintain equilibrium?
  - ① 9 combos
  - ② 18 combos
  - ③ 27 combos

> **Answer: ① 9 combos**
>
> **Explanation:** For a pot-sized bet, bluff ratio = Bet amount / (Pot + Bet) = 1/2. 9 bluff combos are appropriate for 18 value combos. 18 or 27 would be excessive and allow your opponent to adjust by calling more.

---

**【Quiz 42】**
- **Situation:** River. Pot 40BB. You bet 30BB (75%). You have 14 value combos.
- **Action:** How many equilibrium bluff combos?
  - ① About 6 combos
  ② About 10 combos
  ③ About 14 combos

> **Answer: ① About 6 combos**
>
> **Explanation:** Bluff ratio = 30 / (40 + 30) = 0.429. 14 × 0.429 ≈ 6. Mixing in about 6 bluff combos matches your opponent's MDF of 0.57. 10 or 14 would be too many bluffs.

---

**【Quiz 43】**
- **Situation:** River. Pot 50BB. You choose an overbet of 75BB (150%). You have 12 value combos.
- **Action:** What is the appropriate number of bluff combos?
  - ① 5 combos
  - ② 7 combos
  - ③ 12 combos

> **Answer: ② 7 combos**
>
> **Explanation:** Bluff ratio = 75 / (50 + 75) = 0.6. 12 × 0.6 = 7.2 → about 7 combos is optimal. Overbetting increases the bluff ratio, but 12 combos would be excessive.

---

**【Quiz 44】**
- **Situation:** River. Pot 32BB. You bet 16BB (50%). You have 15 value combos.
- **Action:** How many equilibrium bluff combos?
  - ① 5 combos
  ② 10 combos
  ③ 15 combos

> **Answer: ① 5 combos**
>
> **Explanation:** Bluff ratio = 16 / (32 + 16) = 0.333. 15 × 0.333 ≈ 5. For a half-pot bet, a 3:1 value-to-bluff ratio is ideal. 10 or 15 would be too many bluffs.

---

**【Quiz 45】**
- **Situation:** Flop. Pot 12BB. You plan a C-bet of 4BB (33%). You have 20 value combos.
- **Action:** How many bluff combos are needed?
  - ① About 5 combos
  ② About 10 combos
  ③ About 15 combos

> **Answer: ① About 5 combos**
>
> **Explanation:** Bluff ratio = 4 / (12 + 4) = 0.25. 20 × 0.25 = 5. With a small size, bluffs should be tightened and expanded on later streets. 10 or 15 would be too many bluffs.

---

**【Quiz 46】**
- **Situation:** Turn. Pot 30BB. You choose to bet 18BB (60%). You have 16 value combos.
- **Action:** What is the appropriate number of bluff combos?
  - ① 4 combos
  - ② 6 combos
  - ③ 8 combos

> **Answer: ② 6 combos**
>
> **Explanation:** Bluff ratio = 18 / (30 + 18) = 0.375. 16 × 0.375 = 6. Keeping 6 bluff combos (e.g., nut draws) maintains the value/bluff ratio. 4 would be insufficient, and 8 would be excessive.

---

**【Quiz 47】**
- **Situation:** River. Pot 45BB. You go all-in for 90BB (200%). You have 8 value combos.
- **Action:** How many bluff combos?
  - ① 5 combos
  - ② 8 combos
  - ③ 12 combos

> **Answer: ① 5 combos**
>
> **Explanation:** Bet amount 90, pot 45. Bluff ratio = 90 / (45 + 90) = 0.667. 8 × 0.667 ≈ 5.3 → about 5 combos is optimal. 8 or 12 would be too many bluffs.

---

**【Quiz 48】**
- **Situation:** Flop. Your range is 120 combos. GTO recommends a betting frequency of 55% (size 33%).
- **Action:** How many combos should be in your betting range?
  - ① About 55 combos
  - ② About 66 combos
  - ③ About 88 combos

> **Answer: ② About 66 combos**
>
> **Explanation:** 120 × 0.55 = 66. This is composed of 40 value combos + 26 bluff combos. 55 is insufficient frequency, and 88 is excessive, leaving no strength for the turn.

---

**【Quiz 49】**
- **Situation:** Range reaching the turn is 90 combos. The solver recommends a betting frequency of 40% (size 75%).
- **Action:** How many combos should continue?
  - ① 24 combos
  - ② 36 combos
  - ③ 45 combos

> **Answer: ② 36 combos**
>
> **Explanation:** 90 × 0.4 = 36. Composing with 20 value combos + 16 bluff combos approaches a 0.6 ratio for a 75% size. 24 is insufficient, and 45 is excessive.

---

**【Quiz 50】**
- **Situation:** The solver outputs A♠K♣ as a mixed strategy on the turn: 60% bet, 40% check.
- **Action:** What is the optimal play to maintain equilibrium?
  - ① Always bet
  - ② Always check
  - ③ Reproduce 60% bet, 40% check

> **Answer: ③ Reproduce 60% bet, 40% check**
>
> **Explanation:** Mixed strategies are necessary for range balance. By betting 2-3 combos out of 4 combos of A♠K♣ and checking the rest, a value/bluff ratio of about 1.6:1 is maintained on the turn. Always betting weakens the checking range, and always checking makes the betting range too thin.

---

### 2-3 Blockers and Combo Counting
Blockers and combo counting are the parts of GTO that most demand your "counting" skills. Whether you can bluff effectively on the river depends on your ability to instantly grasp how many of your opponent's nut combos you are blocking. I once folded a hand at APPT Macau, missing a nut blocker, and later realized how much EV I threw away when I ran the solver. Since then, I've made it a habit to verbally count the combos I block on each street. In this section, we'll confirm through drills how specific hole cards reduce certain combos and open up certain lines, honing your ability to speak in numbers.

**【Quiz 51】**
- **Situation:** BTN vs BB. River T♠ 7♠ 4♠ 9♥ 2♣. You have A♠5♦, missed flush. BB checks.
- **Action:** What is the optimal line from a blocker perspective?
  - ① Bluff 75% pot
  - ② Check back
  - ③ All-in bluff

> **Answer: ① Bluff 75% pot**
>
> **Explanation:** A♠ completely blocks 16 combos of nut flushes, reducing BB's nut count from 8 to 0. A 75% bet size allows you to use the remaining 12 combos of A♠x no-pair to match the bluff ratio of 0.43. Checking is insufficient bluffing, and all-in is insufficient value.

---

**【Quiz 52】**
- **Situation:** River Q♥ 9♥ 5♣ 5♠ 2♦. Opponent bets 75%. You have A♥Q♣.
- **Action:** From a blocker perspective?
  - ① Call
  - ② Fold
  - ③ Raise

> **Answer: ② Fold**
>
> **Explanation:** A♥ blocks 8 combos of opponent's flush draw bluffs (A♥X♥), reducing their bluff frequency. Only 12 bluff candidates (e.g., T♥8♥) remain, while 24 value combos (Qx, 5x, full houses) are dominant. Therefore, folding is GTO.

---

**【Quiz 53】**
- **Situation:** River K♠ J♠ 4♦ 4♣ 2♠. Opponent pot bets. You have A♠9♣.
- **Action:** From a blocker perspective?
  - ① Call
  - ② Fold
  - ③ Raise

> **Answer: ① Call**
>
> **Explanation:** A♠ reduces 16 combos of nut flushes by half, and 9♣ blocks 4 combos of full houses (e.g., K9s). 18 value combos (KJ, 44) remain. 20 bluff candidates (e.g., Q♠T♠, T♠9♠) remain, so calling is equilibrium.

---

**【Quiz 54】**
- **Situation:** River Q♣ 9♣ 7♠ 4♦ 2♣. You have A♣5♦. Opponent checks.
- **Action:** What is the optimal action, considering blockers?
  - ① Bluff 75% pot
  - ② Check back
  - ③ Pot bet

> **Answer: ② Check back**
>
> **Explanation:** A♣ blocks 12 combos of opponent's flush folding range (A♣x), reducing bluff success rate. 5♦ does not block middle pairs, which are targets, and you have showdown value, so checking is best. Betting is insufficient value.

---

**【Quiz 55】**
- **Situation:** Flop A♣ K♣ 3♦. Opponent bets 33%. You have Q♣J♦.
- **Action:** From a blocker perspective?
  - ① Call
  - ② Raise
  - ③ Fold

> **Answer: ② Raise**
>
> **Explanation:** Q♣ blocks nut flush candidates, and J♦ reduces opponent's bluff candidates (JTs). The solver uses 12 combos, including Q♣ on A-high boards, for mixed raises, protecting 48 combos of nut range.

---

**【Quiz 56】**
- **Situation:** UTG opens 2.5BB. You are in the SB with A♦5♦, 100BB deep.
- **Action:** What is the optimal response, considering blockers?
  - ① 3-bet (8BB)
  - ② Call
  - ③ Fold

> **Answer: ① 3-bet (8BB)**
>
> **Explanation:** A♦5♦ has 4 combos and blocks 16 combos of UTG's premiums (AA, AK). It's a core part of SB's 20 bluff combos in the 3-bet range, ensuring a 0.7 ratio with 28 value combos (JJ+, AQs+). Calling is positionally disadvantaged, and folding abandons blocker value.

---

**【Quiz 57】**
- **Situation:** River. Pot 35BB, opponent bets 20BB (57%). Board is J♦ 7♣ 7♦ 4♠ 2♣. You have A♠7♠.
- **Action:** What is the optimal action?
  - ① Call
  - ② Raise
  - ③ Fold

> **Answer: ① Call**
>
> **Explanation:** A♠7♠ is trips and blocks 18 combos of opponent's value (7x, JJ). 24 bluff candidates (e.g., A♣5♣) remain, so calling maximizes EV. Raising is excessive polarization, and folding ignores nut blockers.

---

**【Quiz 58】**
- **Situation:** River A♠ Q♣ 8♣ 8♠ 4♦. Opponent pot bets. You have Q♠J♣.
- **Action:** From a blocker perspective?
  - ① Call
  - ② Fold
  - ③ Raise

> **Answer: ② Fold**
>
> **Explanation:** Q♠ blocks 16 combos of opponent's bluffs (QJ, QT), halving their bluff amount. 22 value combos (A8s, AQ, 88) remain dominant. Calling is a loss, and folding is equilibrium.

---

**【Quiz 59】**
- **Situation:** River K♣ Q♠ 7♠ 7♦ 4♠. You are on the BTN choosing a bluff candidate. Which hand is the most appropriate bluff blocker?
  - ① A♠5♠
  - ② T♦8♦
  - ③ Q♣J♣

> **Answer: ① A♠5♠**
>
> **Explanation:** The board is a completed flush. A♠5♠ blocks nut flushes while having low showdown value, making it a core part of 12 bluff candidates. T♦8♦ has no blocker effect, and Q♣J♣ is top pair and suitable for checking.

---

**【Quiz 60】**
- **Situation:** River J♣ 7♠ 7♣ 3♦ 2♦. Opponent pot bets. Which of the following hands is most suitable for calling?
  - ① A♣7♥
  - ② A♦J♦
  - ③ K♥Q♥

> **Answer: ① A♣7♥**
>
> **Explanation:** A♣7♥ blocks opponent's 7x (A7s, K7s, etc., 12 combos) and also beats top pair JJ (6 combos). A♦J♦ blocks opponent's bluffs (A♦X♦, 12 combos), reducing call EV. K♥Q♥ has insufficient showdown value.

---

## Chapter 3: Practical Lines and Adjustment Basics
### 3-1 Multi-Street Planning
The true value of GTO lies in "plans" that don't end on a single street. A small bet on the flop leads to a large polarization on the turn, culminating in a bluff on the river. When you understand this chain, solver outputs transform from mere tables into "stories." Adrian Mateos, whom I admire at EPT Barcelona, showed a 3-barrel that was a textbook example of range planning. By being aware of which combos to keep on each street, you naturally determine "what to do on the next street." In this section, we'll practice making lines consistent from flop to river, internalizing how range composition on each street interlocks.

**【Quiz 61】**
- **Situation:** UTG vs BB. Flop A♠ 6♦ 2♣. UTG bets 33% → call. Turn 8♠. Your hand is A♣K♣.
- **Action:** What is the optimal line on the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 125% pot

> **Answer: ① Bet 60% pot**
>
> **Explanation:** The core of the range that made a small bet on the flop is 48 combos of top pair. On the 8♠ turn, draws increase, and A♣K♣ is in the polarized value layer. A 60% bet size balances 24 value combos with 24 bluff combos (e.g., A♠5♠).

---

**【Quiz 62】**
- **Situation:** CO vs BB. Flop Q♦ 9♠ 4♠, 30% bet → call. Turn 2♣. Your hand is K♠Q♠.
- **Action:** Optimal line?
  - ① Bet 70% pot
  - ② Check
  - ③ All-in

> **Answer: ② Check**
>
> **Explanation:** K♠Q♠ is top pair + nut flush draw with high equity, but it should be checked on the turn to be held as polarization material for the river. About 60% of 12 similar combos are checked to secure a check-raise line on the river.

---

**【Quiz 63】**
- **Situation:** BTN vs BB. Flop 8♣ 5♣ 3♦, 33% bet → call. Turn K♦. Your hand is A♣5♣.
- **Action:** What is the optimal line on the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 150% pot

> **Answer: ① Bet 60% pot**
>
> **Explanation:** On the K♦ turn, you have a range advantage. A♣5♣ forms 16 combos of middle pair + nut flush draw. A 60% bet size balances 20 value combos with 20 bluff combos, preparing for river polarization.

---

**【Quiz 64】**
- **Situation:** SB vs BB. Flop J♠ T♠ 4♦, 30% bet → call. Turn K♥. Your hand is A♥8♥.
- **Action:** What is the optimal line on the turn?
  - ① Bet 75% pot
  - ② Check and give up
  - ③ Bet 125% pot

> **Answer: ② Check and give up**
>
> **Explanation:** A♥8♥ had a backdoor draw on the flop but didn't improve on the turn. SB's 24 bluff combos have no showdown value with this card, and the solver checks about 80% of the time. Continuing to bet would be excessive bluffing.

---

**【Quiz 65】**
- **Situation:** CO vs BB. Flop 9♦ 7♣ 5♣, 33% bet → call. Turn 3♣. Your hand is A♣K♣.
- **Action:** On the turn?
  - ① Bet 75% pot
  - ② Check
  - ③ Bet 150% pot

> **Answer: ③ Bet 150% pot**
>
> **Explanation:** The nut flush is completed on the turn. GTO uses a 150% overbet to balance 12 value combos with 12 bluff combos (e.g., A♣Q♣), responding to opponent's MDF of 0.4.

---

**【Quiz 66】**
- **Situation:** BTN vs BB. Flop K♦ 8♦ 2♠, 30% bet → call. Turn 2♥. Your hand is K♣Q♣.
- **Action:** On the turn?
  - ① Bet 50% pot
  - ② Check
  - ③ Bet 100% pot

> **Answer: ② Check**
>
> **Explanation:** The board paired, strengthening BB's range. K♣Q♣ is in the middle layer of 48 value combos, and checking back keeps the river bluff-catching range thick. Betting would expose you to check-raises.

---

**【Quiz 67】**
- **Situation:** UTG vs BB. Flop Q♠ 8♣ 3♣, 30% bet → call. Turn T♣. Your hand is A♣K♦.
- **Action:** Turn strategy?
  - ① Bet 75% pot
  - ② Check
  - ③ Bet 33% pot

> **Answer:** ① Bet 75% pot
> **Explanation:** The flush is completed on the turn. A♣K♦ is a nut draw + 2 overcards, and a 75% bet size continues 16 combos including A♣ to polarize on the river. 33% makes the range rigid.

---

**【Quiz 68】**
- **Situation:** BTN vs BB. Flop 7♠ 5♦ 2♦, 30% bet → call. Turn 7♣. Your hand is 7♦7♥.
- **Action:** Turn strategy?
  - ① Bet 50% pot
  - ② Check
  - ③ Bet 120% pot

> **Answer: ② Check**
>
> **Explanation:** Part of the 6 combos of full houses are checked to secure a check-raise line on the river. The solver checks about 40% of strong hands to strengthen the checking range.

---

**【Quiz 69】**
- **Situation:** CO vs BB. Flop J♣ 6♠ 2♠, 30% bet → call. Turn 4♦. Your hand is A♠5♠.
- **Action:** On the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 30% pot

> **Answer:** ① Bet 60% pot
> **Explanation:** A♠5♠ is a nut flush draw + gutshot with about 48% equity. A 60% bet size maintains 24 value combos / 24 bluff combos, building an all-in line for the river.

---

**【Quiz 70】**
- **Situation:** BTN vs BB. Flop Q♥ 9♣ 2♦, 30% bet → call. Turn J♠. Your hand is A♦3♦.
- **Action:** Turn strategy?
  - ① Bet 60% pot
  ② Check
  ③ Bet 125% pot

> **Answer: ② Check**
>
> **Explanation:** A♦3♦ has lost its gutshot and has insufficient equity. The solver checks 18 combos of A-high to meet MDF. Betting would lead to excessive bluffing on the river.

---

### 3-2 Optimizing Size Selection
Bet size is a parameter of GTO strategy itself. Even with the same range, using a 1/3 pot bet versus an overbet significantly changes the required bluff ratio and the combos you need to defend. Michael Addamo, whom I respect in high roller tournaments, switches sizes freely because he instantly rewrites his range distribution in the background. Incorrect size selection distorts the entire range and reduces options on subsequent streets. In this section, we will train to verbalize not only which size to choose on specific boards but also the reasons behind it.

**【Quiz 71】**
- **Situation:** BTN vs BB. Flop A♦ J♦ 5♣. Your hand is A♣K♣.
- **Action:** What is the optimal C-bet size?
  - ① 25% pot
  - ② 60% pot
  - ③ 120% pot

> **Answer: ① 25% pot**
>
> **Explanation:** BTN holds 66 combos of top pair+ and 24 combos of nut draws, giving them a range advantage. A small size attacks the entire range, maintaining a ratio of 44 value combos / 22 bluff combos. 60% or 120% would be insufficient bluffing and reduce EV.

---

**【Quiz 72】**
- **Situation:** UTG vs BB. Flop 9♠ 9♥ 4♦. Your hand is A♠K♠.
- **Action:** What is the optimal size?
  - ① Check
  - ② 25% pot
  - ③ 75% pot

> **Answer: ① Check**
>
> **Explanation:** On a double-paired board, BB has many 9x, 4x (total 28 combos). UTG has overcards with showdown value and should check to protect the range. Betting would expose you to check-raises and make the range vulnerable.

---

**【Quiz 73】**
- **Situation:** CO vs BB. Flop K♠ Q♠ 8♣. Your hand is K♠K♦.
- **Action:** What is the optimal C-bet size?
  - ① 30% pot
  - ② 70% pot
  - ③ 150% pot

> **Answer:** ② 70% pot
>
> **Explanation:** A set is 6 combos at the top of the range. There are many draws, so you want to polarize. A 70% size presents 24 value combos and 24 bluff combos. 30% gives cheap cards to draws, and 150% is insufficient bluffing.

---

**【Quiz 74】**
- **Situation:** BTN vs BB. Flop T♣ 7♣ 2♣. Your hand is A♣Q♦.
- **Action:** What is the optimal size?
  - ① 20% pot
  - ② 50% pot
  - ③ Check

> **Answer: ③ Check**
>
> **Explanation:** On a monotone board, BB has about 30 flush combos. A♣Q♦ has a blocker but also showdown value, so checking protects the range. Betting makes you susceptible to check-raises.

---

**【Quiz 75】**
- **Situation:** BTN vs BB. Flop 8♠ 6♣ 4♣, 30% bet → call. Turn Q♣. Your hand is A♣K♣.
- **Action:** What is the turn bet size?
  - ① 50% pot
  - ② 100% pot
  ③ 150% pot

> **Answer: ③ 150% pot**
>
> **Explanation:** The nut flush is completed, polarizing the range. An overbet of 150% builds 12 value combos and 12 bluff combos. 50% or 100% fails to extract enough value.

---

**【Quiz 76】**
- **Situation:** CO vs BB. Flop K♥ 7♣ 3♠, 30% bet → call. Turn K♣. Your hand is K♦J♦.
- **Action:** What is the turn size?
  - ① 30% pot
  - ② 75% pot
  - ③ Check

> **Answer: ① 30% pot**
>
> **Explanation:** You have top trips, but the board paired, shrinking your opponent's range. A small size presents 18 value combos and 18 bluff combos to maximize EV. 75% is insufficient bluffing, and checking misses value.

---

**【Quiz 77】**
- **Situation:** 3-bet pot (BTN vs SB). Flop A♠ Q♦ 5♣. SB is the aggressor. Hand is A♦J♦.
- **Action:** What is the optimal size?
  - ① 25% pot
  - ② 55% pot
  - ③ Check

> **Answer: ① 25% pot**
>
> **Explanation:** In a 3-bet pot on a dry board, SB has a range advantage. A small size bets the entire range, maintaining 36 value combos and 12 bluff combos. 55% is insufficient bluffing, and checking misses the advantage.

---

**【Quiz 78】**
- **Situation:** BTN vs BB. Flop J♠ T♣ 9♣. Your hand is A♣K♣.
- **Action:** What is the optimal size?
  - ① 30% pot
  - ② 70% pot
  - ③ Check

> **Answer: ② 70% pot**
>
> **Explanation:** A♣K♣ is a nut straight + flush draw. A polarized large size presents 24 value combos and 24 bluff combos. 30% only gives cheap draws to your opponent.

---

**【Quiz 79】**
- **Situation:** Check-check until turn → River A♥ 8♠ 4♠ 4♦ 9♣. You have A♣T♣. Opponent checks.
- **Action:** What is the river size?
  - ① 30% pot
  - ② 75% pot
  - ③ Check

> **Answer: ① 30% pot**
>
> **Explanation:** A♣T♣ is a thin value bet. A small size extracts value from your opponent's 48 middle pair combos. 75% shrinks the calling range and reduces EV. Checking misses value.

---

**【Quiz 80】**
- **Situation:** River K♠ Q♠ 6♦ 6♣ 3♠. You have T♠9♠. Opponent checks.
- **Action:** What is the optimal size?
  - ① 50% pot
  - ② 100% pot
  - ③ 150% pot

> **Answer: ③ 150% pot**
>
> **Explanation:** Nut flush. A 150% size with 16 value combos and 10 bluff combos matches opponent's MDF of 0.4, maximizing EV. A small size is insufficient value extraction.

---

### 3-3 Safe Adjustments from the Baseline
GTO is merely a baseline; in practice, you need to make fine adjustments based on your opponent's mistakes. However, adjustments are only effective when you have a baseline. Top pros I observed at the WSOP Main Event first mastered equilibrium, then applied 10-20% tuning to exploit opponent tendencies. In this section, we'll examine case studies on how to adjust when opponent frequencies deviate from GTO lines. Cultivate the sense of "safe exploitation" that adds expected value without breaking range balance.

**【Quiz 81】**
- **Situation:** You observe your opponent folds 20% more than MDF on the river. You plan a pot-sized bet. GTO recommends 18 value combos and 9 bluff combos.
- **Action:** What is the adjusted number of bluff combos?
  - ① 9 combos (unchanged)
  - ② 12 combos
  - ③ 6 combos

> **Answer: ② 12 combos**
>
> **Explanation:** If your opponent folds excessively, increase your bluff frequency. For a pot-sized bet, adding 3 bluff combos (18 × 0.5 = 9 → 12) to account for the increased fold equity maximizes EV. (Theoretical value is 0.5).

---

**【Quiz 82】**
- **Situation:** Your opponent calls excessively on the turn (MDF +15%). You bet 75%, with 14 value combos.
- **Action:** What is the optimal number of bluffs?
  - ① 6 combos
  - ② 4 combos
  - ③ 2 combos

> **Answer: ③ 2 combos**
>
> **Explanation:** The GTO ratio is 14 × 0.43 ≈ 6, but since your opponent calls too much, you should significantly reduce your bluff frequency to about 2 combos, prioritizing value. Keeping 6 bluffs would lead to unnecessary calls and losses.

---

**【Quiz 83】**
- **Situation:** Your opponent's flop check-raise rate is 3%, lower than GTO (10%). What is your small C-bet strategy?
  - ① Maintain small size
  - ② Increase size (70%)
  - ③ Decrease betting frequency

> **Answer: ① Maintain small size**
>
> **Explanation:** If your opponent check-raises infrequently, betting broadly with a small size increases EV. Maintain GTO's 40 value / 20 bluff ratio and absorb your opponent's mistake.

---

**【Quiz 84】**
- **Situation:** BTN reduces their 3-bet rate from theoretical 12% to 8%. How do you adjust your CO open range?
  - ① No change
  - ② Expand range by 2%
  - ③ Increase 3-bet fold frequency

> **Answer: ② Expand range by 2%**
>
> **Explanation:** As the 3-bet frequency decreases, CO can open wider. Slightly expand from GTO's 17% to 19% (about 30 combos more) to leverage positional advantage. Not adjusting misses EV.

---

**【Quiz 85】**
- **Situation:** SB increases their 3-bet rate from theoretical 12% to 18%. How do you adjust as UTG?
  - ① Tighten open by 2%
  - ② Decrease 4-bet frequency
  - ③ Widen call range

> **Answer: ① Tighten open by 2%**
>
> **Explanation:** Under adverse conditions, tighten your UTG range from 15% to 13%, removing 36 weaker combos. It's preferable to maintain/increase 4-bet frequency, and widening the call range would decrease EV out of position.

---

**【Quiz 86】**
- **Situation:** Opponent's flop C-bet bluff frequency is 15%, lower than theoretical 30%. You are in an MDF 67% situation.
- **Action:** What is the adjusted defense frequency?
  - ① Maintain 67%
  - ② Decrease to about 55%
  - ③ Increase to 80%

> **Answer: ② Decrease to about 55%**
>
> **Explanation:** Since bluffs are halved, reduce defense frequency to increase folds. Adjust from about 66 to 54 combos (out of 120) to avoid excessive calling.

---

**【Quiz 87】**
- **Situation:** Opponent's turn barrel frequency increases from theoretical 45% to 65%. Your range is 80 combos. GTO MDF is 60%.
- **Action:** What is the adjusted number of continuing combos?
  - ① 48 combos
  - ② 60 combos
  - ③ 68 combos

> **Answer: ③ 68 combos**
>
> **Explanation:** If barrels increase by about 1.44 times, defense frequency should also increase by about 10% to about 68 combos to catch extra bluffs. 48 is under-defending, and 60 is insufficient adjustment.

---

**【Quiz 88】**
- **Situation:** BB's check-raise rate increases from theoretical 10% to 18%. You plan a 33% C-bet on the BTN.
- **Action:** Optimal adjustment?
  - ① Maintain small size and strengthen range
  - ② Increase size to 50%
  - ③ Decrease C-bet frequency by 20%

> **Answer: ③ Decrease C-bet frequency by 20%**
>
> **Explanation:** Against an opponent who raises excessively, check marginal hands to suppress the frequency of being check-raised. Cutting bluff combos from 24 to 12 and prioritizing strong hands maximizes EV.

---

**【Quiz 89】**
- **Situation:** Opponent excessively raises flushes on the river (value ratio is doubled). You hold a middle flush.
- **Action:** Adjustment?
  - ① Call as per GTO
  - ② Fold at high frequency
  - ③ 3-bet all-in

> **Answer: ② Fold at high frequency**
>
> **Explanation:** Value density is high, so 36 combos of middle flushes are folded, and only 16 combos of nuts are played. Following GTO would lead to frequent losses. 3-betting has no value.

---

**【Quiz 90】**
- **Situation:** BTN's fold rate to 4-bet is 70% (theoretical 55%). You are in the SB with A♣4♣.
- **Action:** Adjustment?
  - ① Increase 4-bet bluff frequency
  - ② Maintain 4-bet frequency
  - ③ Decrease 4-bet bluffs

> **Answer: ① Increase 4-bet bluff frequency**
>
> **Explanation:** Since your opponent folds excessively, add blocker combos like A♣4♣ and increase 4-bet bluff combos from 20 to 28. This maximizes EV from a 70% fold rate.

---

## Comprehensive Final Exercises (91-100)
This is the culmination of everything you've learned about equilibrium, frequency, blockers, and size selection. Each problem spans multiple streets, forcing you to change your line mid-hand. Players who excel at WPT and WSOP distinguish themselves with this comprehensive ability. The 10 problems here will solidify your GTO basic theory to a practical level, allowing you to explain "why that line" without relying on memorized range charts.

**【Quiz 91】**
- **Situation:** UTG vs BB. Flop K♣ 8♠ 4♠. UTG bets 30%. You have K♦Q♦. BB calls. Turn 2♠, BB checks.
- **Action:** On the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 125% pot

> **Answer: ① Bet 60% pot**
>
> **Explanation:** You have a top pair close to the nuts, with no suit blocker. The flush completes on the turn, so polarize your range. A 60% size maintains 24 value combos and 24 bluff combos (e.g., A♠5♠), keeping the correct ratio on the river.

---

**【Quiz 92】**
- **Situation:** BTN vs BB. Flop J♠ 7♣ 3♣, 30% bet → call. Turn Q♣. Your hand is A♣J♦.
- **Action:** On the turn?
  - ① Check
  - ② Bet 70% pot
  - ③ Bet 30% pot

> **Answer: ① Check**
>
> **Explanation:** The flush completes on the turn. A♣J♦ is top pair + nut blocker with high showdown value. Strengthen your checking range and prepare to punish BB's overbluffs on the river.

---

**【Quiz 93】**
- **Situation:** Same situation, river J♠ 7♣ 3♣ Q♣ 7♠. BB pot bets. You have A♣J♦.
- **Action:** Optimal response?
  - ① Call
  - ② Fold
  - ③ Raise

> **Answer: ① Call**
>
> **Explanation:** A♣ blocks 16 combos of nut flushes, and J♦ suppresses 4 combos of full houses (J7s). 12 bluff combos (e.g., A♣X♥) remain, so calling is equilibrium. Folding allows bluffs.

---

**【Quiz 94】**
- **Situation:** CO vs BB. River A♥ T♣ 6♣ 4♠ 2♣. You bet 24BB into a 32BB pot (75%). Value is 14 flush combos.
- **Action:** How many equilibrium bluffs?
  - ① 6 combos
  ② 9 combos
  ③ 12 combos

> **Answer: ① 6 combos**
>
> **Explanation:** For a 75% bet, bluff ratio = 24 / (32 + 24) = 0.429. 14 × 0.429 ≈ 6. Allocate 6 combos (e.g., A♣Q♦) to bluffs to match opponent's MDF of 0.57.

---

**【Quiz 95】**
- **Situation:** SB vs BB. Flop Q♦ 8♦ 2♠, 30% bet → call. Turn 5♣. Your hand is A♠5♠.
- **Action:** On the turn?
  - ① Bet 60% pot
  - ② Check
  - ③ Bet 30% pot

> **Answer:** ② Check
>
> **Explanation:** A♠5♠ had a backdoor draw on the flop but formed a middle pair on the turn. Since it now has showdown value, check to secure MDF on the river. 60% would be excessive bluffing.

---

**【Quiz 96】**
- **Situation:** UTG opens 2.3BB, HJ 3-bets 7BB. You are in CO with A♠K♠.
- **Action:** What is the optimal response based on GTO?
  - ① Call
  - ② 4-bet (17BB)
  - ③ Fold

> **Answer: ② 4-bet (17BB)**
>
> **Explanation:** A♠K♠ is 12 value combos, and in GTO, it's 4-bet about 50% of the time. The A♠ blocker reduces opponent's 16 premium combos, balancing 24 value combos (QQ+, AK) + 20 bluff combos (e.g., A♠5♠) in the 4-bet range.

---

**【Quiz 97】**
- **Situation:** Flop T♠ 6♠ 4♦. Opponent bets 75%. You have 8♠7♠.
- **Action:** Equilibrium decision?
  - ① Call
  - ② Raise
  - ③ Fold

> **Answer: ① Call**
>
> **Explanation:** 8♠7♠ is an OESD + flush draw with about 56% equity. Required equity = Bet / (Pot + Bet) = 0.43. Since your equity is well above this, call. Raising is excessive bluffing, and folding is an EV loss.

---

**【Quiz 98】**
- **Situation:** River K♣ 9♣ 5♠ 5♣ 3♣. Opponent pot bets. You have A♣2♣.
- **Action:** Optimal response?
  - ① Call
  - ② Raise
  - ③ Fold

> **Answer: ② Raise**
>
> **Explanation:** You have the nut flush, allowing you to extract additional value from your opponent's 24 second-nut flush combos. Even with a 2.5x all-in relative to the pot, you can construct a bluff ratio (12 combos with A♣ blocker). Just calling is insufficient value.

---

**【Quiz 99】**
- **Situation:** River Q♠ 7♦ 4♦ 4♣ 2♠. You are on the BTN with bluff candidate K♦J♦. Opponent checks.
- **Action:** Which line?
  - ① Bluff 70% pot
  - ② Check
  - ③ Pot bet

> **Answer: ② Check**
>
> **Explanation:** K♦J♦ blocks opponent's folding candidates (K-high, J-high) and also blocks diamond draws. Bluff success rate decreases, so go to showdown. If you bluff, use hands without blockers.

---

**【Quiz 100】**
- **Situation:** River. Pot 50BB. You plan an all-in of 100BB. You have 10 value combos.
- **Action:** How many bluff combos are appropriate?
  - ① About 7 combos
  - ② About 10 combos
  - ③ About 15 combos

> **Answer: ① About 7 combos**
>
> **Explanation:** Bluff ratio = 100 / (50 + 100) = 0.667. 10 × 0.667 ≈ 6.7 → about 7 combos is optimal. 10 or 15 would be excessive bluffing, allowing your opponent to adjust by calling more.

---

# Closing Section

Thank you for reading this far.

The ZenPoker drills prioritize "solving" over "reading," designed to **hone your strategic thinking and decision-making skills for practical play.**

Poker is more than just a game; it's a "training ground for decision-making" that applies to business and life itself.

By mastering "GTO Basic Theory" in this book, your next step is to learn **"Solver Utilization"** to further refine the accuracy of your decisions. The following drill will help elevate your skills.

👉 **Next Step:** [Solver Utilization Drill 100](link to be updated)

A review of "Pre-flop Basic Ranges," which is the prerequisite knowledge for this book, is also effective.

👉 **For Review:** [Pre-flop UTG/MP Range Strategy 100](link to be updated)

We will continue to contribute to your learning through practical, specialized materials and articles.

👉 For the latest updates, follow us on [Twitter (@zenpoker_en)](https://twitter.com/zenpoker_en)
👉 For other books, please visit our [Kindle Publishing Page](https://www.amazon.com/s?i=digital-text&rh=p_27%3AZenPoker) (Note: This link will be updated to the English Kindle store once available)

We look forward to seeing you in the next drill or article!
