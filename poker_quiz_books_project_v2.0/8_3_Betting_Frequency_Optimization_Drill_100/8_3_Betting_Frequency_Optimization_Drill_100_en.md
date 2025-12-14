# 8-3 Betting Frequency Optimization Drill 100

# Introduction

Hello, this is Nanapoke.

I create **practice-drill-style educational materials** centered around the theme of "Poker Thinking × Business."
The Nanapoke method is simple:
- Isolate and focus on niche situations.
- Systematize and organize the concepts.
- Internalize them by solving a high volume of problems.

By adhering to these three principles, I design my materials not just for passive "reading" but as **practical, action-oriented drills for learning by solving.**
My mission is to provide a space where you can forge poker into a "weapon of thought."

This book, "Betting Frequency Optimization Drill 100," is positioned in "Layer 8: GTO and Exploitative Play" of our poker learning roadmap.

"Why should I bet on this flop but check on another?" Can you answer this question with confidence? I, too, once struggled, understanding GTO theory but feeling lost when trying to apply it to different boards in real games. The concept of "Betting Frequency" is the bedrock of all GTO strategy. Without understanding it, you cannot master GTO.

The purpose of this book is to deeply ingrain this crucial concept into your thinking through 100 practical drill questions. By the time you finish this book, you will be able to instantly assess "which range has the advantage" the moment you see the flop and build a coherent strategy. This book is especially recommended for those who feel they "**understand the logic of GTO but lack a framework for different boards and end up playing based on feel.**"

I also publish articles and quizzes, aiming to create one of the largest collections of poker questions in Japan. Please feel free to check them out:
- 📘 [Kindle Book List](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1)
- 📝 [note Articles](https://note.com/7poke_poker)
- 🐦 [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)

Now, let's get started.

---

## Chapter 1: Fundamentals of GTO Betting Frequency

GTO (Game Theory Optimal) strategy in poker refers to a strategy that cannot be exploited, meaning you cannot gain more profit against it, no matter how your opponent plays. One of the most crucial elements in constructing this GTO strategy is understanding "betting frequency." Many players decide whether to "bet or check" based on their hand strength and the board situation, but in GTO, the perspective of "how often" is extremely important. By optimizing this frequency, your range becomes balanced, and your opponent can no longer easily read your play.

In this chapter, we will first learn the basic concepts of betting frequency in GTO and understand its importance. Then, focusing on the pre-flop, the first street of poker, we will delve into the optimal frequencies for actions such as open-raising, 3-betting, calling, and folding.

By the end of this chapter, you should understand that pre-flop actions are determined not just by hand strength, but by the balance and frequency of your entire range, enabling you to build a more robust pre-flop strategy.

### 1-1: The Concept of Betting Frequency in GTO

At the core of GTO strategy are "range balance" and "betting frequency." Why is frequency so important? It's because by mixing value hands (strong hands) and bluff hands (weak hands) in appropriate proportions when you bet in a specific situation, you prevent your opponent from pinpointing your hand. If you only bet with strong hands and always check or fold with weak hands, your opponent will immediately deduce your hand is strong when you bet and easily fold. This leads to missed value and unsuccessful bluffs.

In GTO strategy, you bet at a frequency that makes your opponent "indifferent" to whether they call or fold your bet. This concept is closely related to **"Minimum Defense Frequency (MDF)."** MDF is the frequency at which you must defend (call or raise) a minimum proportion of your range against your opponent's bet size. By adhering to this MDF, your opponent cannot bluff you out of the pot easily and cannot exploit your range.

For example, if your opponent bets 2/3 of the pot, the MDF is approximately 60%. This means you must defend 60% of your range. By adhering to this MDF, your opponent cannot bluff you out of the pot easily and cannot exploit your range. GTO strategy does not always recommend betting only with value hands. By mixing in bluffs at appropriate frequencies, you can force your opponent into difficult decisions.

#### 【Quiz 1】
- **Situation:** In GTO strategy, which of the following is the most appropriate reason for the importance of betting frequency?
   ① To always bluff your opponent out of the pot
   ② To balance your range and prevent exploitation by your opponent
   ③ To hide the strength of your hand

> **Answer:** ② To balance your range and prevent exploitation by your opponent
>
> **Explanation:** The goal of GTO strategy is to build a robust strategy that cannot be exploited by your opponent. By optimizing betting frequency, you can mix value hands and bluff hands in appropriate proportions, making it impossible for your opponent to pinpoint the strength of your hand just by seeing your bet. This prevents your opponent from exploiting your range and allows you to maximize long-term profit.

#### 【Quiz 2】
- **Situation:** If your opponent bets 1/2 of the pot, what is the GTO-optimal frequency to defend (call or raise)?
   ① Approximately 50%
   ② Approximately 67%
   ③ Approximately 75%

> **Answer:** ② Approximately 67%
>
> **Explanation:** The formula for Minimum Defense Frequency (MDF) is `MDF = Pot Size / (Pot Size + Bet Size)`. If the pot size is 1 and the bet size is 0.5, then `1 / (1 + 0.5) = 1 / 1.5 = 0.666...`, which is approximately 67%. This means you must defend 67% of your range against your opponent's bet.

#### 【Quiz 3】
- **Situation:** Does GTO strategy always recommend betting only with value hands?
   ① Yes, you should always bet only with value hands.
   ② No, you should also mix in bluffs at appropriate frequencies.
   ③ It depends on the situation.

> **Answer:** ② No, you should also mix in bluffs at appropriate frequencies.
>
> **Explanation:** GTO strategy balances the range by mixing value hands and bluff hands in appropriate proportions. If you only bet with value hands, your opponent will immediately deduce your hand is strong when you bet and easily fold. Mixing in bluffs forces your opponent into difficult decisions, and your value bets will also get called more often.

#### 【Quiz 4】
- **Situation:** When you bet, which of the following is the most appropriate purpose for mixing value hands and bluff hands?
   ① To confuse your opponent
   ② To prevent your opponent from pinpointing your range
   ③ To hide the strength of your hand

> **Answer:** ② To prevent your opponent from pinpointing your range
>
> **Explanation:** By mixing value hands and bluff hands, your betting range becomes balanced, and your opponent cannot determine whether you have a strong hand or are bluffing just by seeing your bet. This prevents your opponent from exploiting your range.

#### 【Quiz 5】
- **Situation:** If your opponent is folding more frequently than the MDF against your bet, what should you do?
   ① Decrease your bluffing frequency
   ② Increase your bluffing frequency
   ③ Increase your value betting frequency

> **Answer:** ② Increase your bluffing frequency
>
> **Explanation:** If your opponent is folding more frequently than the MDF, it means they are over-folding (exploitable). Against such an opponent, increasing your bluffing frequency allows you to win more pots directly and maximize your profit.

#### 【Quiz 6】
- **Situation:** In GTO strategy, what is the most important factor in determining betting frequency?
   ① The strength of your hand
   ② Your opponent's bet size
   ③ Your opponent's playing style

> **Answer:** ② Your opponent's bet size
>
> **Explanation:** Betting frequency, especially MDF, is mathematically determined by your opponent's bet size. The larger the bet size, the more frequently your opponent must fold, and the more bluffs you can make. While your opponent's playing style is important in exploitative strategy, bet size is the most crucial factor in determining GTO betting frequency.

#### 【Quiz 7】
- **Situation:** When you bet, what is the most important concept in determining the ratio of value hands to bluff hands?
   ① Pot odds
   ② Minimum Defense Frequency (MDF)
   ③ Equity

> **Answer:** ② Minimum Defense Frequency (MDF)
>
> **Explanation:** MDF is the minimum frequency at which you must defend a portion of your range against your opponent's bet size. By adhering to this MDF, your opponent cannot bluff you out of the pot easily and cannot exploit your range. By determining the ratio of value hands to bluff hands based on this MDF, your betting range becomes balanced, forcing your opponent into difficult decisions.

#### 【Quiz 8】
- **Situation:** Does GTO strategy always recommend betting at the same frequency?
   ① Yes, you should always bet at the same frequency.
   ② No, you should adjust the frequency according to the situation.
   ③ You should adjust the frequency according to your opponent's playing style.

> **Answer:** ② No, you should adjust the frequency according to the situation.
>
> **Explanation:** GTO strategy recommends optimal frequencies for specific situations, but these vary depending on the situation (position, board texture, stack size, etc.). By adjusting the frequency according to the situation, rather than always betting at the same frequency, you can build a more robust strategy.

#### 【Quiz 9】
- **Situation:** If your opponent is folding less frequently than the MDF against your bet, what should you do?
   ① Increase your bluffing frequency
   ② Increase your value betting frequency
   ③ Decrease your bluffing frequency

> **Answer:** ② Increase your value betting frequency
>
> **Explanation:** If your opponent is folding less frequently than the MDF, it means they are over-calling (exploitable). Against such an opponent, increasing your value betting frequency allows you to extract more value and maximize your profit.

#### 【Quiz 10】
- **Situation:** What is the greatest benefit of understanding the concept of betting frequency in GTO strategy?
   ① You will always be able to bluff your opponent out of the pot.
   ② Your play will become less exploitable.
   ③ You will always have the best hand.

> **Answer:** ② Your play will become less exploitable.
>
> **Explanation:** By understanding and applying the concept of betting frequency in GTO strategy, your range becomes balanced, and your opponent loses clues to read your play. This makes your play less exploitable and ensures stable long-term profit.

### 1-2: Pre-flop Aggression Frequency

Pre-flop is the foundation of poker strategy. Optimal frequency in action selection here is crucial for gaining an advantage in post-flop play. In GTO strategy, pre-flop aggression frequency, specifically open-raising and 3-betting frequencies, varies significantly by position. The general rule is that the earlier your position, the tighter your open-raising range should be, and the later your position, the looser it can be. For example, in a 6-max cash game, the UTG open-raise frequency is typically 12-15%, while the BTN's can expand to 40-50%. By understanding these frequencies and incorporating them into your play, your pre-flop strategy will become more robust and less exploitable.

#### 【Quiz 11】
- **Situation:** In a 6-max cash game, what is the most appropriate GTO-optimal range for open-raising frequency from the BTN?
   ① 10-20%
   ② 25-35%
   ③ 40-50%

> **Answer:** ③ 40-50%
>
> **Explanation:** The BTN is the most profitable position, and with fewer players to act after, it is GTO-recommended to open-raise with a very wide range. This maximizes opportunities to steal the blinds and secures the advantage of playing in position post-flop.

#### 【Quiz 12】
- **Situation:** A player's open-raise frequency from UTG is 50%. What kind of leak (weakness) does this player have from a GTO perspective?
   ① Too tight
   ② Too loose
   ③ Balanced

> **Answer:** ② Too loose
>
> **Explanation:** UTG is the worst position, and with many players to act after, one should open-raise with a very tight range. A frequency of 50% is extremely loose, meaning they are entering the pot with many weak hands. Such players will face difficult decisions post-flop and are easily exploitable.

#### 【Quiz 13】
- **Situation:** In GTO strategy, what is the purpose of mixing bluffs into a 3-betting range?
   ① To confuse your opponent
   ② To prevent your opponent from pinpointing your 3-betting range
   ③ To hide the strength of your hand

> **Answer:** ② To prevent your opponent from pinpointing your 3-betting range
>
> **Explanation:** By mixing value hands and bluff hands in appropriate proportions into your 3-betting range, your opponent cannot determine whether you have a strong hand or are bluffing just by seeing your 3-bet. This prevents your opponent from exploiting your 3-betting range, and your value 3-bets will also get called more often.

#### 【Quiz 14】
- **Situation:** You open-raise from the BTN, and the SB player 3-bets. If their 3-bet frequency is 2%, what is the tendency of their 3-betting range?
   ① Polarized (mix of strong hands and bluffs)
   ② Merged (includes medium-strength hands)
   ③ Value-heavy (biased towards strong hands)

> **Answer:** ③ Value-heavy (biased towards strong hands)
>
> **Explanation:** A 3-bet frequency of 2% is an extremely low number. This strongly suggests that they are 3-betting only with premium hands like AA or KK. Against such an opponent's 3-bet, you should consider folding unless you have a very strong hand.

#### 【Quiz 15】
- **Situation:** In a 6-max cash game, what is the most appropriate GTO-optimal range for open-raising frequency from the CO?
   ① 10-15%
   ② 20-25%
   ③ 30-40%

> **Answer:** ② 20-25%
>
> **Explanation:** The CO is the second most profitable position after the BTN, and has opportunities to steal the BTN and blinds. It is GTO-recommended to open-raise with a wider range than UTG or MP.

#### 【Quiz 16】
- **Situation:** You are in the BB. The BTN player open-raises. Their open-raise frequency is high at 45%. You hold K♠ Q♠. From a GTO perspective, should you 3-bet with this hand?
   ① Yes
   ② No
   ③ It depends on the situation

> **Answer:** ① Yes
>
> **Explanation:** If the BTN's open-raise frequency is high at 45%, their range is very loose and includes many weak hands. KQs is overwhelmingly advantageous against their range, and by 3-betting, you can win the pot directly pre-flop or take them heads-up and seize the initiative post-flop. This is part of a GTO 3-betting strategy for blind defense.

#### 【Quiz 17】
- **Situation:** In GTO strategy, what is the main purpose of adjusting pre-flop open-raise frequency by position?
   ① To confuse your opponent
   ② To maximize the advantage of position
   ③ To hide the strength of your hand

> **Answer:** ② To maximize the advantage of position
>
> **Explanation:** Position is a very important factor in poker. In GTO strategy, open-raise frequency is adjusted to be tighter in early positions and looser in late positions to maximize the advantage of position. This allows you to play more profitably post-flop.

#### 【Quiz 18】
- **Situation:** You are in MP. The UTG player open-raised. Their open-raise frequency is very tight at 12%. You hold A♥ J♥. From a GTO perspective, should you 3-bet with this hand?
   ① Yes
   ② No
   ③ It depends on the situation

> **Answer:** ② No
>
> **Explanation:** If UTG's open-raise frequency is very tight at 12%, their range is very strong and biased towards premium hands like AA, KK, QQ, and AK. 3-betting with a hand like AJ suited is disadvantageous against their range, and even if called, you are likely to face difficult decisions post-flop. In such situations, 3-betting should be avoided.

#### 【Quiz 19】
- **Situation:** In GTO strategy, what is the main purpose of polarizing a 3-betting range (mixing strong hands and bluffs)?
   ① To prevent your opponent from pinpointing your hand
   ② To force your opponent into difficult decisions
   ③ Both

> **Answer:** ③ Both
>
> **Explanation:** By polarizing your 3-betting range, your opponent cannot determine whether you have a strong hand or are bluffing just by seeing your 3-bet. This prevents your opponent from exploiting your range, and your value 3-bets will also get called more often. Additionally, by forcing your opponent into difficult decisions, you can induce mistakes and maximize your profit.

#### 【Quiz 20】
- **Situation:** In a 6-max cash game, what is the most appropriate GTO-optimal range for open-raising frequency from the SB?
   ① 10-20%
   ② 20-30%
   ③ 30-40%

> **Answer:** ③ 30-40%
>
> **Explanation:** The SB does not have position against the BB, so the open-raise frequency is lower than from the BTN, but it is GTO-recommended to open-raise with a relatively wide range due to the opportunity to steal the BB. However, more complex strategies involving limping or a mix of raises may also be involved.

### 1-3: Pre-flop Defense Frequency

Pre-flop strategy is not solely composed of aggressive actions like open-raises and 3-bets. How you "defend" against your opponent's raises and 3-bets is also a crucial aspect of GTO strategy. Defense primarily involves two options: "calling (flatting)" and "folding," and properly managing the frequencies of these actions is essential for maintaining range balance and preventing exploitation.

In GTO strategy, to balance the range, you include not only strong hands but also speculative hands (such as suited connectors and small pairs) in your calling range against your opponent's open-raises and 3-bets. This allows you to adapt to various board textures post-flop. The frequency of calling varies significantly depending on position, opponent's bet size, and opponent's range. For example, in position (IP), you can call with a wider range than out of position (OOP).

Folding is one of the most profitable actions in poker. In GTO strategy, folding at an appropriate frequency is recommended to avoid unnecessary losses. The **Minimum Defense Frequency (MDF)**, learned in Section 1-1, is closely related to this folding frequency. If you fold more than the MDF against your opponent's bet, your opponent can easily bluff you out of the pot. Conversely, if you fold less than the MDF, your opponent can extract excessive value from you with value bets.

GTO solvers often show mixed strategies. This means mixing multiple actions, such as calling a certain hand at a specific frequency and folding it at another, to maintain range balance. By optimizing your pre-flop calling and folding frequencies, you can prevent your opponent from exploiting you and proceed more advantageously in post-flop play.

#### 【Quiz 21】
- **Situation:** You are in the BB. The BTN player open-raises. You hold A♠ Q♠. From a GTO perspective, should you call or 3-bet with this hand?
   ① You should call.
   ② You should 3-bet.
   ③ It depends on the situation (GTO may mix calling and 3-betting).

> **Answer:** ③ It depends on the situation (GTO may mix calling and 3-betting).
>
> **Explanation:** AQ suited is a very strong hand and can be 3-bet for value. However, in GTO strategy, depending on the opponent's range, position, and stack size, it may also be included in the calling range to balance the range. This makes your opponent aware that your calling range includes strong hands, making them less likely to bluff post-flop.

#### 【Quiz 22】
- **Situation:** Your opponent bets 2/3 of the pot. Your MDF is 60%. If you are folding 70% of your range, what should your opponent do?
   ① Decrease their bluffing frequency
   ② Increase their bluffing frequency
   ③ Increase their value betting frequency

> **Answer:** ② Increase their bluffing frequency
>
> **Explanation:** If you are folding more frequently (70%) than the MDF (60%), it means your opponent can easily bluff you out of the pot. Against such an opponent, increasing their bluffing frequency allows them to win more pots directly and maximize their profit.

#### 【Quiz 23】
- **Situation:** In GTO strategy, what is the purpose of mixing bluffs into your pre-flop calling range?
   ① To prevent your opponent from pinpointing your calling range
   ② To force your opponent into difficult decisions
   ③ Both

> **Answer:** ① To prevent your opponent from pinpointing your calling range
>
> **Explanation:** By mixing not only strong hands but also speculative bluff hands (e.g., suited connectors) into your pre-flop calling range, your opponent cannot determine whether your calling range is biased towards strong hands or also includes weak hands. This prevents your opponent from exploiting your calling range.

#### 【Quiz 24】
- **Situation:** You are in the BB. The BTN player open-raises. You hold 7♠ 6♠. From a GTO perspective, should you call or fold with this hand?
   ① You should call.
   ② You should fold.
   ③ It depends on the situation (GTO may mix calling and folding).

> **Answer:** ③ It depends on the situation (GTO may mix calling and folding).
>
> **Explanation:** Suited connectors like 76s are very speculative hands that can hit straight or flush draws on the flop. In GTO strategy, such hands are included in the calling range at a certain frequency to balance the range and make your BB defense range harder for your opponent to read. However, the calling frequency varies depending on the opponent's open size, stack size, and playing style.

#### 【Quiz 25】
- **Situation:** If your opponent is folding less frequently than the MDF against your 3-bet, what should you do?
   ① Increase your bluff 3-betting frequency
   ② Increase your value 3-betting frequency
   ③ Decrease your bluff 3-betting frequency

> **Answer:** ② Increase your value 3-betting frequency
>
> **Explanation:** If your opponent is folding less frequently than the MDF, it means they are over-calling (exploitable). Against such an opponent, increasing your value 3-betting frequency allows you to extract more value and maximize your profit.

---

## Chapter 2: Post-flop Basic Frequencies

In post-flop play, where community cards are revealed, various factors such as board texture, position, opponent's range, and stack size intertwine, making decision-making more complex. Optimizing betting frequency at this stage is crucial for maintaining range balance and preventing your opponent from finding exploitable weaknesses. This chapter will focus on each street—flop, turn, and river—and delve into betting frequencies and how to balance value and bluff in each situation.

### 2-1: Flop C-Bet Frequency

Flop C-bet (continuation bet) frequency heavily depends on the board texture. On dry boards (e.g., A♠ 7♦ 2♣) where opponents are less likely to have hit or have draws, the GTO C-bet frequency is higher. Conversely, on wet boards (e.g., J♠ T♠ 9♦) with many draws and potential strong hands, the C-bet frequency is lower, requiring more cautious play. Position is also a crucial factor; you can C-bet with a higher frequency when in position (IP) compared to out of position (OOP).

#### 【Quiz 26】
- **Situation:** In GTO strategy, what is the most appropriate criterion for choosing hands to fold pre-flop?
   ① When your hand is weak
   ② When your hand has low equity against your opponent's range
   ③ When your opponent's bet size is large

> **Answer:** ② When your hand has low equity against your opponent's range
>
> **Explanation:** In GTO strategy, you don't just fold because your hand is weak; you fold when your hand has low equity (win probability) against your opponent's range. This avoids unnecessary losses and maximizes long-term profit.

#### 【Quiz 27】
- **Situation:** You are in the SB. The BTN player open-raises. You hold K♥ J♥. From a GTO perspective, should you call or 3-bet with this hand?
   ① You should call.
   ② You should 3-bet.
   ③ It depends on the situation (GTO may mix calling and 3-betting).

> **Answer:** ③ It depends on the situation (GTO may mix calling and 3-betting).
>
> **Explanation:** The SB is a difficult position to defend from because you don't have position against the BB. While a hand like KJ suited can be 3-bet to build a larger pot, in GTO strategy, it may also be included in the calling range to balance the range and make your SB defense range harder for your opponent to read. However, the calling frequency varies depending on the opponent's open size, stack size, and playing style.

#### 【Quiz 28】
- **Situation:** In GTO strategy, what is the most appropriate purpose for including hands in your pre-flop calling range?
   ① To confuse your opponent
   ② To keep your opponent's range wide and increase opportunities to exploit them post-flop
   ③ To hide the strength of your hand

> **Answer:** ② To keep your opponent's range wide and increase opportunities to exploit them post-flop
>
> **Explanation:** Including hands in your pre-flop calling range aims to keep your opponent's range wide post-flop and increase opportunities to exploit them. This prevents your opponent from determining whether your calling range is biased towards strong hands or also includes weak hands, forcing them into difficult decisions post-flop.

#### 【Quiz 29】
- **Situation:** You are in the BB. The CO player open-raises. You hold A♣ 2♣. From a GTO perspective, should you call or fold with this hand?
   ① You should call.
   ② You should fold.
   ③ It depends on the situation (GTO may mix calling and folding).

> **Answer:** ③ It depends on the situation (GTO may mix calling and folding).
>
> **Explanation:** Small Aces like A2 suited are very speculative hands that can hit a nut flush draw on the flop. In GTO strategy, such hands are included in the calling range at a certain frequency to balance the range and make your BB defense range harder for your opponent to read. However, the calling frequency varies depending on the opponent's open size, stack size, and playing style.

#### 【Quiz 30】
- **Situation:** What is the greatest benefit of optimizing pre-flop defense frequency in GTO strategy?
   ① You will always be able to bluff your opponent out of the pot.
   ② Your play will become less exploitable.
   ③ You will always have the best hand.

> **Answer:** ② Your play will become less exploitable.
>
> **Explanation:** By optimizing your pre-flop defense frequency in GTO strategy, your range becomes balanced, and your opponent loses clues to read your play. This makes your play less exploitable and ensures stable long-term profit.

#### 【Quiz 31】
- **Situation:** On a dry board (e.g., K♠ 7♦ 2♣), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** On dry boards, the opponent is less likely to have hit or have draws, so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with many air hands or weak pairs by C-betting.

#### 【Quiz 32】
- **Situation:** On a wet board (e.g., Q♠ J♠ T♦), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ② Lower
>
> **Explanation:** Wet boards have many draws and are more likely to produce strong hands. On such boards, the opponent is more likely to have hit or have draws, so the GTO C-bet frequency is lower. Bluff C-bets need to be made more cautiously.

#### 【Quiz 33】
- **Situation:** Between IP (in position) and OOP (out of position), which tends to have a higher C-bet frequency?
   ① IP (in position)
   ② OOP (out of position)
   ③ Unchanged

> **Answer:** ① IP (in position)
>
> **Explanation:** In IP, you can decide your action after seeing your opponent's action, giving you more information. Leveraging this informational advantage, IP tends to have a higher C-bet frequency than OOP. You can C-bet with a wider range.

#### 【Quiz 34】
- **Situation:** In GTO strategy, what is the most appropriate purpose for checking on the flop?
   ① Pot control
   ② To look for check-raise opportunities
   ③ Both

> **Answer:** ③ Both
>
> **Explanation:** In GTO strategy, checking is also an important action. By checking, you can control the pot, induce bluffs from your opponent, or look for check-raise opportunities. The checking range also balances value hands and bluff hands in appropriate proportions.

#### 【Quiz 35】
- **Situation:** You are the pre-flop raiser. The flop is K♠ 8♦ 3♣. You hold A♥ 2♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ① You should C-bet.
>
> **Explanation:** On a dry board like K83r, the opponent is less likely to have hit, so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with an air hand by C-betting. This is effective as a bluff C-bet.

### 2-2: Turn Betting Frequency

The turn is the street following the flop where community cards are revealed, and the pot size increases, making decision-making more critical. In GTO strategy, optimizing turn action frequencies is essential for maintaining range balance and preventing your opponent from finding exploitable weaknesses.

Double barreling refers to betting again on the turn after making a C-bet on the flop. GTO double barreling balances value hands (strong made hands) and bluff hands (draws or air) in appropriate proportions. Double barreling frequency varies significantly depending on the nature of the turn card (whether it's favorable or unfavorable to your range), your opponent's flop calling range, and your position.

If a card favorable to your range (e.g., a high card common in your range) or a card that kills your opponent's common draws falls, the double barreling frequency will be higher. Conversely, if a card unfavorable to your range (e.g., a card that completes many draws in your opponent's calling range) or a card uncommon in your range falls, the double barreling frequency will be lower. Blocker effects are also important; if you hold a blocker to your opponent's value hands, a bluff double barrel becomes more effective.

Checking on the turn is also an important action in GTO strategy. By checking, you can control the pot, induce bluffs from your opponent, or plan for river play. The GTO checking range balances strong hands (for pot control or trapping) and weak hands (air with no showdown value). By optimizing your turn betting and checking frequencies, you can prevent your opponent from exploiting you and proceed more advantageously in river play.

#### 【Quiz 36】
- **Situation:** You are the pre-flop raiser. The flop is 9♠ 8♠ 7♦. You hold A♥ K♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ② You should check.
>
> **Explanation:** On a wet board like 987s, there are many draws, and strong hands are likely to be made. C-betting with an air hand on such a board is risky, and the GTO C-bet frequency is lower. It is wise to check and control the pot.

#### 【Quiz 37】
- **Situation:** In GTO strategy, what is the purpose of mixing bluffs into the flop C-betting range?
   ① To confuse your opponent
   ② To prevent your opponent from pinpointing your C-betting range
   ③ To hide the strength of your hand

> **Answer:** ② To prevent your opponent from pinpointing your C-betting range
>
> **Explanation:** By mixing value hands and bluff hands in appropriate proportions into your flop C-betting range, your opponent cannot determine whether you have a strong hand or are bluffing just by seeing your C-bet. This prevents your opponent from exploiting your C-betting range, and your value C-bets will also get called more often.

#### 【Quiz 38】
- **Situation:** You are the pre-flop raiser. The flop is Q♠ Q♦ 2♣. You hold A♥ K♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ① You should C-bet.
>
> **Explanation:** On a paired board like QQ2r, the opponent is less likely to have hit, so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with an air hand by C-betting. This is effective as a bluff C-bet.

#### 【Quiz 39】
- **Situation:** In GTO strategy, what is the purpose of including value hands in the checking range on the flop?
   ① To confuse your opponent
   ② To prevent your opponent from pinpointing your checking range
   ③ To hide the strength of your hand

> **Answer:** ② To prevent your opponent from pinpointing your checking range
>
> **Explanation:** By mixing not only weak hands but also strong hands (e.g., sets) into the checking range on the flop, your opponent cannot determine whether you have a weak hand or a strong hand just by seeing your check. This prevents your opponent from exploiting your checking range.

#### 【Quiz 40】
- **Situation:** You are the pre-flop raiser. The flop is A♠ K♦ J♣. You hold A♥ Q♥ (top pair, top kicker). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ① You should C-bet.
>
> **Explanation:** On a high-card board like AKJ, the opponent is more likely to have hit, so the GTO C-bet frequency is lower. However, with a strong hand like top pair, top kicker, you should C-bet to extract value. This is effective as a value C-bet.

#### 【Quiz 41】
- **Situation:** You C-bet on the flop, and your opponent calls. If a card favorable to your range (e.g., a high card common in your range) falls on the turn, will the GTO double barreling frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** If a card favorable to your range falls, your range becomes stronger than your opponent's. In such situations, increasing the double barreling frequency allows you to put more pressure on your opponent and increases the likelihood of winning the pot.

#### 【Quiz 42】
- **Situation:** You C-bet on the flop, and your opponent calls. If a card unfavorable to your range (e.g., a card that completes many draws in your opponent's calling range) falls on the turn, will the GTO double barreling frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ② Lower
>
> **Explanation:** If a card unfavorable to your range falls, your opponent's range becomes stronger than yours. In such situations, it is wise to decrease the double barreling frequency to avoid unnecessary losses and control the pot.

#### 【Quiz 43】
- **Situation:** In GTO strategy, what is the purpose of including strong hands in the checking range on the turn?
   ① Pot control
   ② To induce bluffs from your opponent
   ③ Both

> **Answer:** ③ Both
>
> **Explanation:** By including strong hands in the checking range on the turn, your opponent cannot determine whether you have a weak hand or a strong hand just by seeing your check. This prevents your opponent from exploiting your checking range, and allows you to control the pot or induce bluffs from your opponent.

#### 【Quiz 44】
- **Situation:** You C-bet on the flop, and your opponent calls. On the turn, your hand is air, but you hold a blocker. From a GTO perspective, should you double barrel?
   ① Yes
   ② No
   ③ It depends on the situation

> **Answer:** ③ It depends on the situation
>
> **Explanation:** Blocker effects are very important for bluff double barreling. If you hold a blocker to your opponent's value hands, a bluff double barrel becomes more effective. However, the effectiveness of a bluff varies depending on the nature of the turn card and your opponent's playing style.

#### 【Quiz 45】
- **Situation:** In GTO strategy, when double barreling on the turn, what is the most important concept in determining the ratio of value hands to bluff hands?
   ① Pot odds
   ② Minimum Defense Frequency (MDF)
   ③ Equity

> **Answer:** ② Minimum Defense Frequency (MDF)
>
> **Explanation:** MDF is the minimum frequency at which you must defend a portion of your range against your opponent's bet size. By adhering to this MDF, your opponent cannot bluff you out of the pot easily and cannot exploit your range. By determining the ratio of value hands to bluff hands based on this MDF, your double barreling range becomes balanced, forcing your opponent into difficult decisions.

### 2-3: River Betting Frequency

The river is the final street in poker, where all community cards are revealed, and decisions are made. Betting on this street often determines the fate of a player's entire stack, making GTO frequency management the most crucial and delicate phase.

River value bets aim to extract maximum profit when your hand is strong enough against your opponent's calling range. In GTO strategy, you consider what proportion of your opponent's calling range your value bet can beat and bet at an optimal frequency. The frequency of value bets is closely related to your opponent's folding frequency (MDF). As long as your opponent adheres to the MDF, you can extract maximum profit with value bets.

River bluffs are high-risk, high-reward actions. In GTO strategy, by mixing value bets and bluff bets in appropriate proportions, you prevent your opponent from pinpointing your betting range and make them "indifferent" to calling or folding. **Blocker effects** are extremely important for river bluffs. If you hold a blocker to your opponent's value hands, the likelihood of your opponent having a strong hand decreases, increasing the success rate of your bluff.

In GTO strategy, there is an optimal bluff-to-value ratio depending on the bet size:
- Pot-sized bet (100% pot): 2 value : 1 bluff
- 2/3 pot bet: 2 value : 1 bluff
- 1/2 pot bet: 3 value : 1 bluff
- 1/3 pot bet: 4 value : 1 bluff

Playing outside these frequencies creates exploitable weaknesses for your opponent. By understanding and practicing GTO frequencies on the river, you can optimize your decision-making on the final street and maximize long-term profit.

#### 【Quiz 46】
- **Situation:** You C-bet on the flop, and your opponent calls. On the turn, you have a strong made hand, but your opponent's range contains many draws. From a GTO perspective, should you double barrel?
   ① Yes
   ② No
   ③ It depends on the situation

> **Answer:** ① Yes
>
> **Explanation:** If your opponent's range contains many draws, double barreling prevents them from getting pot odds for their draws and forces them to fold. This is effective as a value bet.

#### 【Quiz 47】
- **Situation:** In GTO strategy, what is the purpose of including weak hands in the checking range on the turn?
   ① Pot control
   ② To induce bluffs from your opponent
   ③ Both

> **Answer:** ③ Both
>
> **Explanation:** By including weak hands in the checking range on the turn, your opponent cannot determine whether you have a weak hand or a strong hand just by seeing your check. This prevents your opponent from exploiting your checking range, and allows you to control the pot or induce bluffs from your opponent.

#### 【Quiz 48】
- **Situation:** You C-bet on the flop, and your opponent calls. On the turn, your hand is air, but your opponent's range contains many weak hands. From a GTO perspective, should you double barrel?
   ① Yes
   ② No
   ③ It depends on the situation

> **Answer:** ① Yes
>
> **Explanation:** If your opponent's range contains many weak hands, double barreling can make them fold and increases the likelihood of winning the pot. This is effective as a bluff double barrel.

#### 【Quiz 49】
- **Situation:** In GTO strategy, when double barreling on the turn, what is the most important factor in determining the bet size?
   ① The strength of your hand
   ② Your opponent's range
   ③ Board texture

> **Answer:** ② Your opponent's range
>
> **Explanation:** When double barreling on the turn, the most important factor in determining the bet size is your opponent's range. The wider your opponent's range, the larger the bet size you can make to force them to fold and win the pot.

#### 【Quiz 50】
- **Situation:** In GTO strategy, what kind of hand should you check on the turn to induce a bluff from your opponent?
   ① A nut-level strong hand
   ② A weak hand with showdown value
   ③ A complete air hand

> **Answer:** ② A weak hand with showdown value
>
> **Explanation:** When checking on the turn to induce a bluff from your opponent, you should check with a weak hand that has showdown value. This makes your opponent perceive your check as weakness, increasing the likelihood of them bluffing. By calling, you can catch your opponent's bluff and maximize your profit.

#### 【Quiz 51】
- **Situation:** If you make a pot-sized bet on the river, what should be the GTO-optimal ratio of value bets to bluff bets?
   ① 1 value : 1 bluff
   ② 2 value : 1 bluff
   ③ 3 value : 1 bluff

> **Answer:** ② 2 value : 1 bluff
>
> **Explanation:** For a pot-sized bet (100% pot), your opponent needs to call with 2:1 pot odds. In GTO strategy, to make your opponent indifferent to calling or folding, it is optimal to mix 2 value hands with 1 bluff hand.

#### 【Quiz 52】
- **Situation:** If you bet 1/2 of the pot on the river, what should be the GTO-optimal ratio of value bets to bluff bets?
   ① 1 value : 1 bluff
   ② 2 value : 1 bluff
   ③ 3 value : 1 bluff

> **Answer:** ③ 3 value : 1 bluff
>
> **Explanation:** For a 1/2 pot bet, your opponent needs to call with 3:1 pot odds. In GTO strategy, it is optimal to mix 3 value hands with 1 bluff hand. The smaller the bet size, the lower the bluffing frequency.

#### 【Quiz 53】
- **Situation:** In GTO strategy, what is the most important factor when bluffing on the river?
   ① Your opponent's playing style
   ② Blocker effects
   ③ The strength of your hand

> **Answer:** ② Blocker effects
>
> **Explanation:** The success rate of a river bluff dramatically increases if you hold a "blocker" that reduces the likelihood of your opponent having a strong hand. For example, if you hold a card that makes it less likely for your opponent to have the nut flush, your bluff becomes more effective.

#### 【Quiz 54】
- **Situation:** If your opponent is folding more frequently than the MDF against your river bet, what should you do?
   ① Decrease your bluffing frequency
   ② Increase your bluffing frequency
   ③ Increase your value betting frequency

> **Answer:** ② Increase your bluffing frequency
>
> **Explanation:** If your opponent is folding more frequently than the MDF, it means they are over-folding (exploitable). Against such an opponent, increasing your bluffing frequency allows you to win more pots directly and maximize your profit.

#### 【Quiz 55】
- **Situation:** You have a nut-level hand on the river. In GTO strategy, what is the purpose of checking with this hand?
   ① Pot control
   ② To induce bluffs from your opponent (check-raise opportunity)
   ③ Both

> **Answer:** ② To induce bluffs from your opponent (check-raise opportunity)
>
> **Explanation:** If you have a nut-level hand on the river, checking can induce bluffs from your opponent, potentially leading to a larger pot. This is a play to look for a "check-raise" opportunity.

---

## Chapter 3: Situational Bet Frequency Adjustment

Once you understand the basic GTO frequencies, the next step is to "adjust" them to the diverse situations encountered in real play. Even with the same hand, the optimal frequency can change depending on your opponent's type and the table dynamics. In this chapter, you will learn about frequency adjustments based on more dynamic situational judgment, aiming to evolve from a static GTO player to a situationally adaptive player.

### 3-1: Frequency Adjustment by Position

The adage "position is power" holds true in GTO strategy as well. Positional advantage is an extremely important factor in determining your betting frequency. In position (IP) and out of position (OOP), the optimal betting frequency differs significantly even for the same hand and board.

In IP, you have the informational advantage of being able to decide your action after seeing your opponent's action. Leveraging this, GTO strategy allows for higher betting frequencies from IP with a wider range for C-bets and double barrels. You also get more opportunities to win the pot with bluffs if your opponent checks. IP bets put your opponent in difficult spots, increasing their fold equity.

In OOP, you must decide your action before seeing your opponent's, meaning you play with less information. Therefore, GTO strategy dictates lower betting frequencies from OOP compared to IP. OOP bets tend to be more value-heavy, with a higher frequency of value bets. Bluffing frequency is lower than in IP and must be done more cautiously. In OOP, incorporating powerful actions like check-raises into your strategy can compensate for the positional disadvantage. Check-raise frequencies are also balanced in GTO strategy. By understanding and practicing positional betting frequencies, you can maximize positional advantage and build a robust strategy that prevents your opponent from exploiting you.

#### 【Quiz 56】
- **Situation:** In GTO strategy, when making a value bet on the river, what win probability against your opponent's calling range justifies the bet?
   ① 50% or more
   ② More than your opponent's MDF
   ③ Able to beat more than half of your opponent's calling range

> **Answer:** ③ Able to beat more than half of your opponent's calling range
>
> **Explanation:** A value bet on the river is justified if your hand can beat more than half of the hands your opponent will call with. This makes it a profitable bet in the long run.

#### 【Quiz 57】
- **Situation:** You are considering bluffing on the river. Your opponent's HUD shows "WTSD (Went to Showdown): 20%". How does this stat affect the success rate of your bluff?
   ① Increases the success rate of the bluff
   ② Decreases the success rate of the bluff
   ③ No effect

> **Answer:** ① Increases the success rate of the bluff
>
> **Explanation:** A player with a low WTSD of 20% tends to dislike going to showdown. This means they won't go to showdown without a strong hand, suggesting they are likely to fold to a river bluff. Therefore, this is a very good sign for your bluff.

#### 【Quiz 58】
- **Situation:** In GTO strategy, when bluffing on the river, what is the most important factor in determining the bet size?
   ① The strength of your hand
   ② Your opponent's range
   ③ Your opponent's MDF

> **Answer:** ③ Your opponent's MDF
>
> **Explanation:** River bluffs are closely related to your opponent's MDF (Minimum Defense Frequency). By determining the bet size considering your opponent's MDF, you maximize the success rate of your bluff and prevent your opponent from exploiting you.

#### 【Quiz 59】
- **Situation:** If your opponent is folding less frequently than the MDF against your river bet, what should you do?
   ① Increase your bluffing frequency
   ② Increase your value betting frequency
   ③ Decrease your bluffing frequency

> **Answer:** ② Increase your value betting frequency
>
> **Explanation:** If your opponent is folding less frequently than the MDF, it means they are over-calling (exploitable). Against such an opponent, increasing your value betting frequency allows you to extract more value and maximize your profit.

#### 【Quiz 60】
- **Situation:** In GTO strategy, what is the most appropriate reason why decision-making on the river is most important?
   ① Because the pot size is maximized
   ② Because the opponent's hand range is most narrowed
   ③ Both

> **Answer:** ③ Both
>
> **Explanation:** The river is the final street where the pot size is maximized, and at the same time, the opponent's hand range is most narrowed. Therefore, decision-making on the river can affect a player's entire stack, making GTO frequency management the most crucial and delicate phase.

#### 【Quiz 61】
- **Situation:** When you are in position (IP), compared to being out of position (OOP), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In IP, you can decide your action after seeing your opponent's action, giving you more information. Leveraging this informational advantage, the C-bet frequency from IP is higher than from OOP. You can C-bet with a wider range.

#### 【Quiz 62】
- **Situation:** When you are out of position (OOP), will the GTO check-raise frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In OOP, to compensate for the positional disadvantage, incorporating powerful actions like check-raises into your strategy is GTO-recommended. Check-raise frequencies are also balanced in GTO strategy.

#### 【Quiz 63】
- **Situation:** Against an open-raise from the BTN, which should 3-bet with a wider range, the SB or the BB?
   ① SB
   ② BB
   ③ Both the same

> **Answer:** ② BB
>
> **Explanation:** The BB has position against the SB, so it is GTO-recommended to 3-bet with a wider range. The SB does not have position against the BB, so they should 3-bet with a tighter range.

#### 【Quiz 64】
- **Situation:** When you are in IP, will the GTO bluffing frequency on the river be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In IP, you can decide your action after seeing your opponent's action, giving you more information. Leveraging this informational advantage, the bluffing frequency from IP on the river is higher than from OOP. You can make more bluffs against your opponent's checks.

#### 【Quiz 65】
- **Situation:** When you are in OOP, will the GTO value betting frequency on the river be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In OOP, you must decide your action before seeing your opponent's action, meaning your betting range will be biased towards stronger hands, resulting in a higher frequency of value bets. Bluffing frequency is lower than in IP and must be done more cautiously.

### 3-2: Frequency Adjustment by Board Texture

In poker, the combination of community cards (board texture) significantly impacts each player's hand range and equity. In GTO strategy, by flexibly adjusting betting frequency according to this board texture, you maintain range balance and prevent your opponent from finding exploitable weaknesses.

On dry boards (e.g., K♠ 7♦ 2♣) with few draws and low likelihood of strong hands, the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with many air hands or weak pairs by C-betting. Value betting frequency tends to be lower, while bluffing frequency tends to be higher.

On wet boards (e.g., J♠ T♠ 9♦) with many draws and high likelihood of strong hands, the GTO C-bet frequency is lower. Bluff C-bets need to be made more cautiously. Value betting frequency tends to be higher, while bluffing frequency tends to be lower.

On paired boards (e.g., Q♠ Q♦ 2♣), the likelihood of a set (three of a kind) decreases, reducing the chance of your opponent having a strong hand. In GTO strategy, the C-bet frequency is higher. Bluffing frequency tends to be higher.

On monotone boards (e.g., A♠ K♠ J♠), where all cards are of the same suit, flushes are more likely. In GTO strategy, blocker effects become very important. Betting frequency varies significantly depending on whether your hand holds a blocker to a flush. Understanding the interaction between board texture, your range, and your opponent's range, and adjusting betting frequency accordingly, is fundamental to implementing GTO strategy.

#### 【Quiz 66】
- **Situation:** In GTO strategy, what is the main purpose of maximizing positional advantage?
   ① To confuse your opponent
   ② To make your play less exploitable
   ③ To hide the strength of your hand

> **Answer:** ② To make your play less exploitable
>
> **Explanation:** By maximizing positional advantage, your range becomes balanced, and your opponent loses clues to read your play. This makes your play less exploitable and ensures stable long-term profit.

#### 【Quiz 67】
- **Situation:** When you are in IP, will the GTO double barreling frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In IP, you can decide your action after seeing your opponent's action, giving you more information. Leveraging this informational advantage, the double barreling frequency from IP is higher than from OOP. You can double barrel with a wider range.

#### 【Quiz 68】
- **Situation:** When you are in OOP, will the GTO check-raise frequency on the flop be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In OOP, to compensate for the positional disadvantage, incorporating powerful actions like check-raises into your strategy is GTO-recommended. Check-raise frequencies are also balanced in GTO strategy.

#### 【Quiz 69】
- **Situation:** In GTO strategy, what is the most important factor in adjusting betting frequency by position?
   ① The strength of your hand
   ② Your opponent's range
   ③ Positional advantage

> **Answer:** ③ Positional advantage
>
> **Explanation:** Positional advantage is an extremely important factor in determining your betting frequency. By maximizing positional advantage, your range becomes balanced, and your opponent loses clues to read your play.

#### 【Quiz 70】
- **Situation:** When you are in IP, will the GTO value betting frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** In IP, you can decide your action after seeing your opponent's action, giving you more information. Leveraging this informational advantage, the value betting frequency from IP is higher than from OOP. You can value bet with a wider range.

#### 【Quiz 71】
- **Situation:** On a dry board (e.g., K♠ 7♦ 2♣), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** On dry boards, the opponent is less likely to have hit or have draws, so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with many air hands or weak pairs by C-betting.

#### 【Quiz 72】
- **Situation:** On a wet board (e.g., Q♠ J♠ T♦), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ② Lower
>
> **Explanation:** Wet boards have many draws and are more likely to produce strong hands. On such boards, the opponent is more likely to have hit or have draws, so the GTO C-bet frequency is lower. Bluff C-bets need to be made more cautiously.

#### 【Quiz 73】
- **Situation:** On a paired board (e.g., Q♠ Q♦ 2♣), will the GTO C-bet frequency be higher or lower?
   ① Higher
   ② Lower
   ③ Unchanged

> **Answer:** ① Higher
>
> **Explanation:** On paired boards, the opponent is less likely to have a set (three of a kind), so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with many air hands or weak pairs by C-betting.

#### 【Quiz 74】
- **Situation:** On a monotone board (e.g., A♠ K♠ J♠), will the GTO bluffing frequency be higher or lower?
   ① Higher
   ② Lower
   ③ It depends on the situation

> **Answer:** ③ It depends on the situation
>
> **Explanation:** On monotone boards, flushes are more likely, so the bluffing frequency varies greatly depending on the blocker effect. If you hold a blocker to a flush, the bluffing frequency will be higher. Conversely, if your opponent holds a blocker to a flush, the bluffing frequency will be lower.

#### 【Quiz 75】
- **Situation:** In GTO strategy, what is the main purpose of adjusting betting frequency according to board texture?
   ① To confuse your opponent
   ② To maintain range balance and prevent exploitation by your opponent
   ③ To hide the strength of your hand

> **Answer:** ② To maintain range balance and prevent exploitation by your opponent
>
> **Explanation:** By adjusting betting frequency according to board texture, your range becomes balanced, and your opponent loses clues to read your play. This makes your play less exploitable and ensures stable long-term profit.

---

## Chapter 4: Exploitative Strategy and Comprehensive Drills

GTO is a powerful baseline, but in practice, an "exploitative strategy" that targets your opponent's weaknesses is essential for maximizing profit. By intentionally deviating from GTO and adjusting your betting frequency according to your opponent's playing tendencies, you can gain more profit than GTO alone. In this final chapter, you will learn specific frequency adjustments to identify and exploit your opponent's leaks using tools like HUD stats, and finally, you will tackle comprehensive practical problems.

### 4-1: Fundamentals of Exploitation

Exploitation is a strategy to find deviations (leaks) from your opponent's GTO play and use them to maximize your profit. For example, if your opponent over-folds to C-bets (not adhering to MDF), you should increase your bluff C-bet frequency beyond the GTO recommended value. Conversely, if your opponent is a calling station who never folds, you should completely stop bluffing and maximize your value betting frequency. You will learn the skill of accurately reading your opponent's tendencies and adjusting your frequency accordingly.

#### 【Quiz 76】
- **Situation:** You are the pre-flop raiser. The flop is 7♠ 6♠ 5♦. You hold A♥ K♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ② You should check.
>
> **Explanation:** On a wet board like 765s, there are many draws, and strong hands are likely to be made. C-betting with an air hand on such a board is risky, and the GTO C-bet frequency is lower. It is wise to check and control the pot.

#### 【Quiz 77】
- **Situation:** You are the pre-flop raiser. The flop is A♠ A♦ 2♣. You hold K♥ Q♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ① You should C-bet.
>
> **Explanation:** On a paired board like AA2r, the opponent is less likely to have hit, so the GTO C-bet frequency is higher. You can bluff your opponent out of the pot even with an air hand by C-betting. This is effective as a bluff C-bet.

#### 【Quiz 78】
- **Situation:** In GTO strategy, what is the main purpose of adjusting value betting frequency according to board texture?
   ① To confuse your opponent
   ② To extract maximum value against your opponent's calling range
   ③ To hide the strength of your hand

> **Answer:** ② To extract maximum value against your opponent's calling range
>
> **Explanation:** By adjusting value betting frequency according to board texture, you can extract maximum value against your opponent's calling range. This ensures stable long-term profit.

#### 【Quiz 79】
- **Situation:** You are the pre-flop raiser. The flop is K♠ Q♠ T♠. You hold A♥ 2♥ (an air hand). From a GTO perspective, should you C-bet or check with this hand?
   ① You should C-bet.
   ② You should check.
   ③ It depends on the situation.

> **Answer:** ② You should check.
>
> **Explanation:** On a monotone board like KQTs, flushes are more likely, so C-betting with an air hand is risky, and the GTO C-bet frequency is lower. It is wise to check and control the pot.

#### 【Quiz 80】
- **Situation:** In GTO strategy, what is the main purpose of adjusting bluffing frequency according to board texture?
   ① To confuse your opponent
   ② To prevent your opponent from pinpointing your range
   ③ To hide the strength of your hand

> **Answer:** ② To prevent your opponent from pinpointing your range
>
> **Explanation:** By adjusting bluffing frequency according to board texture, your range becomes balanced, and your opponent loses clues to read your play. This makes your play less exploitable and ensures stable long-term profit.

### 4-2: Utilizing HUD Stats and Metagame

In online poker, HUDs (Heads-Up Displays) quantify your opponent's playing tendencies. You will learn to interpret stats like VPIP/PFR, 3-Bet%, and Fold to C-Bet% to determine your opponent's player type (TAG, LAG, Fish, etc.) and formulate an exploitative strategy accordingly. For example, you'll learn to aggressively bluff players with a "Fold to C-Bet: 70%" stat, or to stick to value betting against calling stations with a "WTSD: 40%" stat, learning frequency adjustments based on concrete numbers.

#### 【Quiz 81】
- **Situation:** You are on the BTN. The CO player (VPIP: 15, PFR: 12, Fold to C-Bet: 40%) open-raises, and you call. The flop is A♥ 8♦ 3♣. Your opponent C-bets. You hold 9♠ 8♠ (middle pair). What should you do?
   ① Call
   ② Raise
   ③ Fold
> **Answer:** ① Call
> **Explanation:** Your opponent is a tight player (TAG), but their 40% fold to C-bet rate suggests they play quite honestly on the flop. This means their C-betting range tends to be strong. Your middle pair loses to their value range but beats their bluffing range, and calling is reasonable given the pot odds. Raising would only be called by stronger hands, and folding would be over-defending.

#### 【Quiz 82】
- **Situation:** You are in the CO. The BTN player (VPIP: 40, PFR: 15, 3-Bet: 3%) calls your open-raise. The flop is K♠ T♦ 5♣. Should you C-bet?
   ① You should bet with high frequency.
   ② You should check.
   ③ It depends on the situation.
> **Answer:** ① You should bet with high frequency.
> **Explanation:** The large difference between your opponent's VPIP and PFR suggests they are likely a loose-passive player (fish). Such players tend to fold easily if they haven't hit the flop. A K-high board is advantageous for your open-raising range, and many hands in your opponent's wide calling range have missed this board. Therefore, you can easily win the pot by C-betting with high frequency.

#### 【Quiz 83】
- **Situation:** You are in the BB. A regular (VPIP: 22, PFR: 19, 3-Bet vs BTN: 12%) in the SB 3-bets against a BTN open. The BTN folds, and you hold A♥ Q♥. What should you do?
   ① 4-bet
   ② Call
   ③ Fold
> **Answer:** ① 4-bet
> **Explanation:** An SB 3-bet rate of 12% against the BTN suggests a balanced range that includes both value and bluffs. Your A♥ Q♥ has sufficient equity against their 3-betting range, and by 4-betting, you can isolate them and take the initiative post-flop. Especially since you hold an A as a blocker, it slightly reduces the likelihood of your opponent having AA or AK.

#### 【Quiz 84】
- **Situation:** You are considering bluffing on the river. Your opponent's HUD shows "WTSD%: 22%". Is this a good or bad sign for your bluff?
   ① Good sign
   ② Bad sign
   ③ Irrelevant
> **Answer:** ① Good sign
> **Explanation:** WTSD% (Went To Showdown Percentage) indicates how often a player goes to showdown after seeing the flop. A low value of 22% suggests they dislike going to showdown and tend to fold on the river with questionable hands. Therefore, this is a very good sign for your bluff.

#### 【Quiz 85】
- **Situation:** The overall table atmosphere is very passive, with 3-bets rarely occurring. You hold A♠ K♠ in MP. UTG open-raises. What should you do?
   ① 3-bet
   ② Call
   ③ Fold
> **Answer:** ① 3-bet
> **Explanation:** Consider the metagame of a passive table. In an environment where 3-bets rarely occur, your 3-bet will appear very strong and put significant pressure on your opponent. By 3-betting with a premium hand like AKs, you can isolate the UTG player and take the pot heads-up. Passive opponents are likely to over-fold to your 3-bet, which is also profitable.

#### 【Quiz 86】
- **Situation:** Your opponent's HUD stat "Aggression Frequency (AFq)" is very high at 55%. They bet on the flop. Is this bet more likely to be a value bet or a bluff?
   ① Value bet
   ② Bluff
   ③ Both are equally likely
> **Answer:** ③ Both are equally likely
> **Explanation:** Players with a high AFq tend to bet aggressively with both value hands and bluff hands. It is difficult to determine whether their bet is for value or a bluff just by looking at the bet itself. In this case, you need to consider their entire betting range, your hand strength, position, and board texture to make a comprehensive decision.

#### 【Quiz 87】
- **Situation:** You have a nut flush draw on the turn. Your opponent is a player whose HUD shows "Fold to Turn C-Bet: 30%". You C-bet on the flop and were called. What is the optimal action on the turn?
   ① Double barrel (semi-bluff)
   ② Check
   ③ Bet small
> **Answer:** ① Double barrel (semi-bluff)
> **Explanation:** A low "Fold to Turn C-Bet" of 30% means your opponent doesn't fold much to turn bets. Pure bluffs are less effective against such an opponent. However, you have a very strong equity with a nut flush draw. By semi-bluffing, you have a chance to win on the river if called, and you still win the pot if they fold.

#### 【Quiz 88】
- **Situation:** You are at a 6-max table. 4 out of 5 opponents are loose players with VPIP 40% or higher. How should you adjust your pre-flop strategy?
   ① Play tighter
   ② Play looser
   ③ Play as usual
> **Answer:** ① Play tighter
> **Explanation:** At a table with many loose players, the likelihood of multi-way pots is very high. In such situations, it is important to be stricter with your hand selection and enter the pot with stronger hands than usual. By playing tighter, you avoid difficult decisions in multi-way pots and maximize your chances of winning large pots with strong hands.

#### 【Quiz 89】
- **Situation:** Your opponent's HUD stats show "Check-Raise Flop: 15%". This is a very high number. As the pre-flop raiser, what C-bet strategy should you adopt against them?
   ① Increase C-bet frequency
   ② Decrease C-bet frequency and strengthen your checking range
   ③ Increase C-bet size
> **Answer:** ② Decrease C-bet frequency and strengthen your checking range
> **Explanation:** An opponent with a very high check-raise flop rate of 15% will aggressively attack your C-bets. If you C-bet indiscriminately against such an opponent, you will frequently be raised and forced into difficult decisions. Therefore, you should generally decrease your C-bet frequency and mix strong hands like AA and KK into your checking range to be prepared to call or re-raise against their check-raises.

#### 【Quiz 90】
- **Situation:** You have finished an online poker session and are reviewing your hand history. Which hands should you focus on most?
   ① The hands you won the biggest pots with
   ② The hands you lost the biggest pots with
   ③ Hands where you faced difficult decisions (regardless of win/loss)
> **Answer:** ③ Hands where you faced difficult decisions (regardless of win/loss)
> **Explanation:** Hands won or lost big are flashy results, but don't necessarily indicate strategic mistakes. The most effective learning comes from hands where you struggled with a decision (call or fold, bet or check). Analyzing these hands with a GTO solver and deeply considering why the decision was difficult and what the optimal play was, is most crucial for improving your skills.

### 4-3: Comprehensive Practical Drills

Now, let's mobilize all the knowledge you've gained and tackle complex scenarios you're likely to encounter in real play. This requires the "comprehensive ability" to integrate countless pieces of information—pre-flop action, stack sizes, position, board texture, and opponent tendencies—and make the near-optimal decision in each specific situation. These last 10 questions are the final exam to test that comprehensive ability.

#### 【Quiz 91】
- **Situation:** You are seated at a 100NL table. Your opponent's HUD shows "VPIP: 20, PFR: 18, 3-Bet: 7, Fold to C-Bet: 60%". You hold A♠ K♦ on the BTN. They open-raise from UTG. What should you do?
   ① Fold
   ② Call
   ③ 3-bet

> **Answer:** ③ 3-bet
>
> **Explanation:** Your opponent is a typical TAG (Tight Aggressive) player, and their pre-flop range is strong. However, with a premium hand like A♠ K♦, you have an overwhelming advantage against their range. Calling would risk other players entering the pot multi-way. By 3-betting, you should aim to take them heads-up, seize the initiative post-flop, and maximize value.

#### 【Quiz 92】
- **Situation:** You flopped top set. Your opponent is an AGGRO FISH with VPIP: 55, PFR: 30. You check, and they bet pot size. What should you do?
   ① Raise to maximize value
   ② Just call to let them bet on the turn and later
   ③ Fold

> **Answer:** ② Just call to let them bet on the turn and later
>
> **Explanation:** AGGRO FISH tend to perceive an opponent's check as weakness and aggressively bluff. If you have a nut-level hand, raising here might make their bluffing hands fold, causing you to miss out on profit. By just calling, you leave open the possibility of them continuing to bluff on the turn and river, increasing your chances of winning a larger pot.

#### 【Quiz 93】
- **Situation:** You are planning a bluff on the river. Your opponent's HUD shows "Fold to River Bet: 65%, WTSD: 25%". Your hand is complete air. What is the optimal bet size?
   ① 1/3 of the pot
   ② 2/3 of the pot
   ③ Pot size (full pot)

> **Answer:** ② 2/3 of the pot
>
> **Explanation:** Your opponent is likely to fold to a river bet (65%) and dislikes going to showdown (WTSD: 25%). This makes them a very good target for a bluff. A 2/3 pot bet is a balanced size that puts sufficient pressure on your opponent while maintaining a high success rate for your bluff. A pot-sized bet is also effective but carries higher risk.

#### 【Quiz 94】
- **Situation:** Your bankroll is $2500. You are currently playing 50NL. You feel your skills have recently improved, and you are consistently winning at 50NL. What is the most appropriate next step?
   ① Challenge 100NL
   ② Continue playing 50NL and wait until your bankroll reaches $3000
   ③ Withdraw some of your profits

> **Answer:** ② Continue playing 50NL and wait until your bankroll reaches $3000
>
> **Explanation:** To challenge 100NL (buy-in $100), a bankroll of $3000 is recommended according to the 30-buy-in rule. Even if you feel your skills have improved, you should not break bankroll management discipline. Without rushing, continue to increase your bankroll at your current stakes and ensure sufficient funds before moving up to higher stakes. This is the path to long-term success.

#### 【Quiz 95】
- **Situation:** You are looking for a table. You found the following two tables in the lobby. Which one should you sit at?
   ① Table A: Average VPIP 22, Average PFR 18, Average Pot Size 50bb
   ② Table B: Average VPIP 35, Average PFR 25, Average Pot Size 80bb

> **Answer:** ② Table B: Average VPIP 35, Average PFR 25, Average Pot Size 80bb
>
> **Explanation:** Table B, with its high average VPIP and PFR, and larger average pot size, indicates a loose and active table. This suggests a higher likelihood of many fish and a profitable table. Table A likely has more regulars and will be harder to profit from.

#### 【Quiz 96】
- **Situation:** Your opponent is usually a regular who acts instantly. However, after you bet on the river, they started using their time bank. They eventually called. What is the most likely hand they have?
   ① A nut-level strong hand
   ② A bluff catcher (weak pair or Ace-high, etc.)
   ③ A complete bluff

> **Answer:** ② A bluff catcher (weak pair or Ace-high, etc.)
>
> **Explanation:** A regular who usually acts instantly using their time bank suggests they are facing a difficult decision. With a nut-level hand, they would likely call instantly. With a bluff, they would likely fold instantly or raise instantly. A call after deliberation means they suspect your bet is a bluff, but their hand is just barely strong enough to be a bluff catcher.

#### 【Quiz 97】
- **Situation:** In your stakes, many players tend to fold most of their hands after C-betting on the flop and then checking on the turn (Fold to Turn Bet vs Missed C-Bet: 70%). What is your strategy for this metagame?
   ① Give up after C-betting on the flop and checking on the turn
   ② Actively bluff after C-betting on the flop and checking on the turn
   ③ Decrease your C-betting frequency on the flop

> **Answer:** ② Actively bluff after C-betting on the flop and checking on the turn
>
> **Explanation:** If your opponent folds 70% of the time when checked to on the turn, this is an excellent opportunity for a bluff. After C-betting on the flop, if you are checked to on the turn, you should actively bet, even with a weak hand, to maximize your opponent's fold equity (the probability they will fold).

#### 【Quiz 98】
- **Situation:** You are at a table with an AGGRO FISH. They frequently raise pre-flop, so the pot is always large. What is the most appropriate bankroll management strategy in this situation?
   ① Increase your buy-in amount more than usual
   ② Decrease your buy-in amount more than usual
   ③ Play with your usual buy-in amount

> **Answer:** ② Decrease your buy-in amount more than usual
>
> **Explanation:** Tables with AGGRO FISH have very high variance. A large pot means that the chips you can lose in a single hand can also be large. Even in a favorable situation, there is a risk of experiencing a significant downswing in the short term. In such a high-risk environment, it is wise to play with a smaller buy-in amount than usual to protect your bankroll.

#### 【Quiz 99】
- **Situation:** You are constantly adjusting your strategy to keep winning in online poker. What is the most important factor in this "adjustment" cycle?
   ① Checking the latest GTO solver solutions daily
   ② Regularly analyzing your own play data and the overall player pool data to grasp changes in the metagame
   ③ Trusting your intuition

> **Answer:** ② Regularly analyzing your own play data and the overall player pool data to grasp changes in the metagame
>
> **Explanation:** GTO solvers are powerful tools, but they only provide theoretical optimal solutions. In a real online environment, player tendencies (metagame) are constantly changing, and exploitative strategies that intentionally deviate from GTO can be more profitable. Regularly analyzing your own data and the overall player pool data to grasp changes in the metagame and continuously fine-tuning your strategy accordingly is the most important skill for winning consistently in online poker.

#### 【Quiz 100】
- **Situation:** What is the most important mindset for long-term winning in online cash games?
   ① Always waiting for the best hand
   ② Playing consistently based on data and discipline, without getting emotional
   ③ Trying to tilt your opponents

> **Answer:** ② Playing consistently based on data and discipline, without getting emotional
>
> **Explanation:** Online poker is a game where emotional play leads to the biggest losses. Emotions like tilt, revenge, and impatience cloud your judgment and lead to incorrect actions. Consistently playing based on objective data from HUDs and discipline in bankroll management and table selection is the most important mindset for overcoming variance and ensuring stable long-term profit.

---

# Conclusion

Thank you for reading all the way to the end.

Through this drill, you have deeply explored the concept of "betting frequency" in poker, which is the bedrock of GTO (Game Theory Optimal) strategy. Starting from the importance of betting frequency in GTO, you have learned about the optimal frequencies for pre-flop open-raises, 3-bets, calls, and folds, as well as the frequencies and balance of C-bets, double barrels, value bets, and bluffs on each street—flop, turn, and river.

Furthermore, you should have deepened your understanding of how to adjust betting frequency according to various situations such as position, board texture, and opponent type, and the importance of frequency adjustment in exploitative strategies that target opponent leaks.

Optimizing betting frequency is essential for balancing your range and building a robust strategy that prevents your opponent from exploiting you. Your poker thinking has surely evolved from simply playing by "feel" (e.g., "I bet because I have a strong hand") to a level where you can explain "why I bet at this frequency now" based on mathematical reasoning.

GTO strategy provides a solid baseline for your poker game, and exploitative strategy is a tool to extract maximum profit from your current opponents by intentionally deviating from that baseline. Understanding both and using them appropriately according to the situation is the key to becoming a long-term winning player.

The Nanapoke drills are designed to **train practical thinking and decision-making skills** by emphasizing "solving" over "reading."

Poker is not just a game; it is "decision-making training" that applies to business and life.
I will continue to contribute to your learning through practical, specialized educational materials and articles.

👉 Get the latest updates on [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)
👉 See other books on my [Kindle Publishing Page](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1)

I look forward to seeing you in the next drill or article!
