# GTO Flop Strategy Drill 100

# Introduction

Hello, this is Nanapoke.

I create **practice-drill-style educational materials** centered around the theme of "Poker Thinking × Business."
The Nanapoke method is simple:
- Isolate and focus on niche situations.
- Systematize and organize the concepts.
- Internalize them by solving a high volume of problems.

By adhering to these three principles, I design my materials not just for passive "reading" but as **practical, action-oriented drills for learning by solving.**
My mission is to provide a space where you can forge poker into a "weapon of thought."

---

### Flop Strategy is the Foundation of Your Poker Game

In poker, the path all players must take after the pre-flop is the flop. The moment these three cards are revealed, the complexity of the game explodes. It is no exaggeration to say that having the correct decision-making framework here is the decisive difference between intermediate and advanced players.

Are you struggling with these kinds of dilemmas?

- "I always hesitate whether to C-bet or check on this board..."
- "A raise came from my opponent on a wet board. I don't know how to respond..."
- "I'm not good at playing paired boards and always lose the initiative to my opponent..."

These struggles stem from not having systematically learned the "language" of flop strategy. Many players try to play based on rules of thumb or fragmented knowledge, but it is difficult to win consistently that way.

This book, "GTO Flop Strategy Drill 100," as its name suggests, was created to install a "thinking framework" for conquering every flop situation using the compass of modern poker: GTO (Game Theory Optimal Strategy).

In this book, flops are broadly categorized into three main types: "dry boards," "wet boards," and "paired/special boards." For each texture (nature of the board), we will thoroughly explore, in quiz format, why GTO chooses certain actions (betting frequency, size, checking range, etc.) and the reasoning behind them. Furthermore, as an advanced section, we will also cover flop strategies in more complex situations such as 3-bet pots and multi-way pots.

By the time you finish this drill, you will no longer hesitate on the flop. No matter what cards are dealt, you will have completed the GTO-like initial setup in your mind: "This is how I should think first." This will be your most powerful weapon for elevating your poker from intuition to theory and stabilizing your long-term profits.

Welcome to the world of GTO. Let's begin your journey to escape the labyrinth of flop strategy through 100 drills.

---

I also publish articles and quizzes, aiming to create one of the largest collections of poker questions in Japan. Please feel free to check them out:
- 📘 [Kindle Book List](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%82%B1)
- 📝 [note Articles](https://note.com/7poke_poker)
- 🐦 [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)

Now, let's get started.

## Chapter 1: GTO Dry Board Strategy

Among poker flops, "dry boards" are the most frequently encountered. A dry board generally refers to a board with no flush draws, few connected cards, and where draws are very unlikely to be made (e.g., K♠ 7♦ 2♣). Many players tend to think of dry boards as "simple and easy." However, the reality is the opposite. Precisely because they seem simple, the difference in EV (Expected Value) between playing based on GTO (Game Theory Optimal Strategy) and not playing based on it becomes clear, making it a very profound situation.

In the world of GTO, a dry board is defined as a "board where it is easy to maintain the pre-flop advantage." This means that the pre-flop raiser (aggressor) is justified in making a C-bet (continuation bet) with a very high frequency, leveraging their advantage. This is because the opponent is extremely unlikely to have made a strong hand on the flop. In this chapter, you will learn how GTO evaluates dry boards and constructs strategies.

### 1-1: Basic C-bet Strategy

The core of GTO's C-bet strategy on dry boards is to "bet with a high frequency and small size across the entire range." This is also known as a "range bet" strategy. The reasons are twofold: First, the pre-flop aggressor has an advantageous range (equity advantage) against the opponent's calling range, and this advantage is easily maintained on dry boards. Second, the opponent's range contains many missed hands, and a large bet size is not necessary to make them fold. GTO aims to maximize profit while minimizing bluff risk by choosing the minimum necessary bet size. In this section, assuming typical situations like BTN vs. BB, you will learn through quizzes what hands to C-bet with and what thought process to follow.

#### 【Quiz 1】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ 8♦ 3♣
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is a typical dry board, and the BTN's range is overwhelmingly advantageous against the BB's range. A K-high board favors many broadway hands (AK, KQ, KJ, etc.) in the BTN's open-raising range. In GTO strategy, in such situations, a small C-bet (25%-33% of the pot) is made with a very high frequency, close to 100% of the range. It is justified to bet not only with strong Kx hands but also with A-high, pocket pairs (99-JJ, TT), and even completely missed hands (e.g., QJs). Checking is a clear mistake, and a large bet is unnecessary.

#### 【Quiz 2】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** A♥ 9♠ 4♦
- **Action:** You check, and the BTN also checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (100% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This problem is a bit tricky. In a CO vs. BTN situation, the BTN's calling range is strong, so the CO cannot C-bet as frequently as on a board like K83r. However, an A-high board is still advantageous for the CO's range. The core of this problem is that "the opponent also checked." Since the BTN checked back, the likelihood of them having strong Ax hands (e.g., AJ+) is reduced. They are more likely to have a middle pair, a draw, or a hand they've given up on. Therefore, you can make a small bet with a weak Ax, a pocket pair, or even as a bluff, to make them fold or extract thin value.

#### 【Quiz 3】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** Q♦ 7♠ 2♥
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is an UTG vs. BB situation. UTG's open-raising range is very tight and strong, and a Q-high dry board is extremely favorable to UTG. Your range contains significantly more hands like AQ, KQ, QQ, JJ, TT than the BB's range. GTO solvers recommend UTG making a small C-bet with almost 100% of their range in such situations. The goal is to make the BB fold their overcards (Ax, Kx) and weak pairs. It is effective not only to get value with strong Qx hands but also to make protection bets with pocket pairs (88-JJ) or bluff with complete air (e.g., KJs).

#### 【Quiz 4】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 6♣ 2♠
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is A-high and has not hit anything on the flop. However, this is a good question to test your understanding of GTO's "range bet" strategy. A J-high dry board is advantageous for the BTN, and you should C-bet with high frequency. Your hand A♠ K♠ has very little showdown value on its own, but (1) it functions as a bluff to make your opponent fold, (2) it has backdoor flush and straight draws, and (3) it has two overcards, so it can hit on the turn. For these reasons, you should actively C-bet instead of checking and giving up.

#### 【Quiz 5】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** 9♠ 5♦ 2♣
- **Action:** The BB checks. Your hand is T♥ T♦. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is an overpair. A 9-high dry board is advantageous for MP's range, and you should C-bet with high frequency. T♥ T♦ is clearly a value hand, but there is no need to make a large bet. A small bet can extract value from many of your opponent's overcards (AQ, AJ, KQ, etc.) and also make them fold (protection). In GTO, such medium-strength value hands are mixed with bluff hands using the same small bet size to prevent your opponent from reading your hand strength from your bet size.

#### 【Quiz 6】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♦ K♠ 7♥
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (10% pot)

> **Answer:** ② Check
> **Explanation:** This is a paired board, which is strictly speaking a bit different from a typical "dry board," but it's an important comparison for C-bet strategy. On a board like K-K-7, the BTN significantly reduces their C-bet frequency and checks frequently. This is because this board affects both players' ranges equally. The BB's range also contains many Kx hands, so the BTN is not overwhelmingly advantageous. Also, if you bet, your opponent can easily call with 7x, pocket pairs, or A-high, resulting in low fold equity. GTO recommends increasing checks and controlling the pot in such situations.

#### 【Quiz 7】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** T♣ 5♠ 2♦
- **Action:** You are out of position (OOP). What is the optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** An SB vs. BB single-raised pot is a special situation. The SB is at a positional disadvantage (OOP), so they cannot be as aggressive as when opening from other positions. However, a T-high dry board is still advantageous for the SB's open-raising range. The BB's calling range is very wide (they might call with any two cards), so your C-bet can make many hands fold. In GTO, a strategy of C-betting with a small size (though not 100%) at a high frequency is adopted from the SB on such a board. However, the checking frequency is slightly higher than in a BTN vs. BB situation.

#### 【Quiz 8】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 8♥ 3♦ 2♣
- **Action:** The BB checks. Your hand is A♠ Q♠. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is a very dry 8-high board. The BTN's range is overwhelmingly advantageous against the BB's range. Your hand A♠ Q♠ has not hit on the flop, but a C-bet is optimal for the same reasons as in Quiz 4. In GTO's range bet strategy, the key is not the strength of a single hand, but how advantageous your entire range is against your opponent's entire range. On this board, almost all hands in your range (overpairs, middle pairs, A-high, K-high, and even complete air) are candidates for a C-bet. Checking is a passive play that gives your opponent a free card and gives up the possibility that your hand is best.

#### 【Quiz 9】
- **Situation:** 6-max, 100BB. You open to 2.5BB from UTG+1. MP calls.
- **Flop/Board:** K♠ 9♦ 4♣
- **Action:** You check, and MP also checks. What is your optimal choice?
   ① Bet (50% pot)
   ② Check
   ③ Bet (100% pot)

> **Answer:** ① Bet (50% pot)
> **Explanation:** This is an UTG+1 vs. MP situation, where both ranges are relatively tight. As the pre-flop aggressor, you had the option to C-bet on this K-high board, but you chose to check. MP also checked back. This suggests that MP is unlikely to have a strong Kx hand (they would likely bet for value if they did). This "check round" gives you an opportunity to bet on the turn. This is called a "delayed C-bet." Since you can deduce that your opponent's range is weak, making a slightly larger bet (around 50%) to take down the pot is effective.

#### 【Quiz 10】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♥ 8♣ 3♠
- **Action:** The BB checks. Your hand is 7♦ 6♦. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** A Q-high dry board is advantageous for the BTN, and a range bet strategy is effective. Your hand 7♦ 6♦ currently has no made hand, but it has a gutshot straight draw (if a 5 falls) and a backdoor flush draw. Such hands with "draw potential" are excellent candidates for a bluff C-bet. If your opponent calls, you still have the potential to hit your draw on the turn or river and reverse the situation. GTO actively incorporates such semi-bluff hands into the betting range to balance it with value hands. Since there is little value in checking and aiming for showdown, betting is the optimal play.

## Chapter 1: GTO Dry Board Strategy

Among poker flops, "dry boards" are the most frequently encountered. A dry board generally refers to a board with no flush draws, few connected cards, and where draws are very unlikely to be made (e.g., K♠ 7♦ 2♣). Many players tend to think of dry boards as "simple and easy." However, the reality is the opposite. Precisely because they seem simple, the difference in EV (Expected Value) between playing based on GTO (Game Theory Optimal Strategy) and not playing based on it becomes clear, making it a very profound situation.

In the world of GTO, a dry board is defined as a "board where it is easy to maintain the pre-flop advantage." This means that the pre-flop raiser (aggressor) is justified in making a C-bet (continuation bet) with a very high frequency, leveraging their advantage. This is because the opponent is extremely unlikely to have made a strong hand on the flop. In this chapter, you will learn how GTO evaluates dry boards and constructs strategies.

### 1-1: Basic C-bet Strategy

The core of GTO's C-bet strategy on dry boards is to "bet with a high frequency and small size across the entire range." This is also known as a "range bet" strategy. The reasons are twofold: First, the pre-flop aggressor has an advantageous range (equity advantage) against the opponent's calling range, and this advantage is easily maintained on dry boards. Second, the opponent's range contains many missed hands, and a large bet size is not necessary to make them fold. GTO aims to maximize profit while minimizing bluff risk by choosing the minimum necessary bet size. In this section, assuming typical situations like BTN vs. BB, you will learn through quizzes what hands to C-bet with and what thought process to follow.

#### 【Quiz 1】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ 8♦ 3♣
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is a typical dry board, and the BTN's range is overwhelmingly advantageous against the BB's range. A K-high board favors many broadway hands (AK, KQ, KJ, etc.) in the BTN's open-raising range. In GTO strategy, in such situations, a small C-bet (25%-33% of the pot) is made with a very high frequency, close to 100% of the range. It is justified to bet not only with strong Kx hands but also with A-high, pocket pairs (99-JJ, TT), and even completely missed hands (e.g., QJs). Checking is a clear mistake, and a large bet is unnecessary.

#### 【Quiz 2】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** A♥ 9♠ 4♦
- **Action:** You check, and the BTN also checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (100% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This problem is a bit tricky. In a CO vs. BTN situation, the BTN's calling range is strong, so the CO cannot C-bet as frequently as on a board like K83r. However, an A-high board is still advantageous for the CO's range. The core of this problem is that "the opponent also checked." Since the BTN checked back, the likelihood of them having strong Ax hands (e.g., AJ+) is reduced. They are more likely to have a middle pair, a draw, or a hand they've given up on. Therefore, you can make a small bet with a weak Ax, a pocket pair, or even as a bluff, to make them fold or extract thin value.

#### 【Quiz 3】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** Q♦ 7♠ 2♥
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is an UTG vs. BB situation. UTG's open-raising range is very tight and strong, and a Q-high dry board is extremely favorable to UTG. Your range contains significantly more hands like AQ, KQ, QQ, JJ, TT than the BB's range. GTO solvers recommend UTG making a small C-bet with almost 100% of their range in such situations. The goal is to make the BB fold their overcards (Ax, Kx) and weak pairs. It is effective not only to get value with strong Qx hands but also to make protection bets with pocket pairs (88-JJ) or bluff with complete air (e.g., KJs).

#### 【Quiz 4】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 6♣ 2♠
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is A-high and has not hit anything on the flop. However, this is a good question to test your understanding of GTO's "range bet" strategy. A J-high dry board is advantageous for the BTN, and you should C-bet with high frequency. Your hand A♠ K♠ has very little showdown value on its own, but (1) it functions as a bluff to make your opponent fold, (2) it has backdoor flush and straight draws, and (3) it has two overcards, so it can hit on the turn. For these reasons, you should actively C-bet instead of checking and giving up.

#### 【Quiz 5】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** 9♠ 5♦ 2♣
- **Action:** The BB checks. Your hand is T♥ T♦. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is an overpair. A 9-high dry board is advantageous for MP's range, and you should C-bet with high frequency. T♥ T♦ is clearly a value hand, but there is no need to make a large bet. A small bet can extract value from many of your opponent's overcards (AQ, AJ, KQ, etc.) and also make them fold (protection). In GTO, such medium-strength value hands are mixed with bluff hands using the same small bet size to prevent your opponent from reading your hand strength from your bet size.

#### 【Quiz 6】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♦ K♠ 7♥
- **Action:** The BB checks. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Bet (10% pot)

> **Answer:** ② Check
> **Explanation:** This is a typical paired board. Although you have a range advantage as the pre-flop aggressor, the opponent's range also contains many Kx hands, so it's not unequivocally advantageous. Also, against your C-bet, your opponent can easily call with 7x, pocket pairs, or A-high, resulting in very low fold equity. In GTO, C-bet frequency is significantly reduced, and checking is used frequently. Betting is limited to Kx, 77, and some bluff hands.

#### 【Quiz 7】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** T♣ 5♠ 2♦
- **Action:** You are out of position (OOP). What is the optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** An SB vs. BB single-raised pot is a special situation. The SB is at a positional disadvantage (OOP), so they cannot be as aggressive as when opening from other positions. However, a T-high dry board is still advantageous for the SB's open-raising range. The BB's calling range is very wide (they might call with any two cards), so your C-bet can make many hands fold. In GTO, a strategy of C-betting with a small size (though not 100%) at a high frequency is adopted from the SB on such a board. However, the checking frequency is slightly higher than in a BTN vs. BB situation.

#### 【Quiz 8】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 8♥ 3♦ 2♣
- **Action:** The BB checks. Your hand is A♠ Q♠. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is a very dry 8-high board. The BTN's range is overwhelmingly advantageous against the BB's range. Your hand A♠ Q♠ has not hit on the flop, but a C-bet is optimal for the same reasons as in Quiz 4. In GTO's range bet strategy, the key is not the strength of a single hand, but how advantageous your entire range is against your opponent's entire range. On this board, almost all hands in your range (overpairs, middle pairs, A-high, K-high, and even complete air) are candidates for a C-bet. Checking is a passive play that gives your opponent a free card and gives up the possibility that your hand is best.

#### 【Quiz 9】
- **Situation:** 6-max, 100BB. You open to 2.5BB from UTG+1. MP calls.
- **Flop/Board:** K♠ 9♦ 4♣
- **Action:** You check, and MP also checks. What is your optimal choice?
   ① Bet (50% pot)
   ② Check
   ③ Bet (100% pot)

> **Answer:** ① Bet (50% pot)
> **Explanation:** This is an UTG+1 vs. MP situation, where both ranges are relatively tight. As the pre-flop aggressor, you had the option to C-bet on this K-high board, but you chose to check. MP also checked back. This suggests that MP is unlikely to have a strong Kx hand (they would likely bet for value if they did). This "check round" gives you an opportunity to bet on the turn. This is called a "delayed C-bet." Since you can deduce that your opponent's range is weak, making a slightly larger bet (around 50%) to take down the pot is effective.

#### 【Quiz 10】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♥ 8♣ 3♠
- **Action:** The BB checks. Your hand is 7♦ 6♦. What is your optimal choice?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ① Bet (33% pot)
> **Explanation:** A Q-high dry board is advantageous for the BTN, and a range bet strategy is effective. Your hand 7♦ 6♦ currently has no made hand, but it has a gutshot straight draw (if a 5 falls) and a backdoor flush draw. Such hands with "draw potential" are excellent candidates for a bluff C-bet. If your opponent calls, you still have the potential to hit your draw on the turn or river and reverse the situation. GTO actively incorporates such semi-bluff hands into the betting range to balance it with value hands. Since there is little value in checking and aiming for showdown, betting is the optimal play.

### 1-2: Countering Raises

In Section 1-1, we learned the strategy of C-betting with high frequency on dry boards. However, in real games, opponents don't always silently fold. Sometimes, they will counter with a check-raise against your C-bet. In GTO strategy, how you respond to an opponent's check-raise is just as important as making the C-bet itself. If you cannot make appropriate decisions here, your carefully planned C-bet strategy will be ruined, and you will be exploited by your opponent.

When faced with an opponent's check-raise, our options are "fold," "call," and "re-raise (3-bet)." How does GTO differentiate between these choices?

- **Hands to fold:** Hands with very little showdown value and no future potential, such as missed offsuit connectors.
- **Hands to call:** Hands like top pair or overpairs that might lose to your opponent's value range but beat their bluffing range. Semi-bluff hands with some equity, such as gutshots or backdoor draws, are also candidates for calling.
- **Hands to re-raise (3-bet):** Very strong hands like sets (three of a kind) or two pairs that beat your opponent's value range. And bluff hands (usually drawing hands or hands with blockers) to balance with them.

In this section, you will learn how GTO distributes hands and counters when check-raised on a dry board. This skill will evolve you from someone who just "bets" to someone who can "fight back after being bet against."

#### 【Quiz 11】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ 7♦ 2♣
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises pot size.
- **Your hand:** A♥ K♥ (top pair, top kicker)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise (all-in)

> **Answer:** ② Call
> **Explanation:** Top pair, top kicker (TPTK) is a very strong hand, but re-raising (going all-in) against your opponent's check-raise is overkill. Your opponent's value range includes sets (77, 22) and two pairs (K7s), which beat you. However, your opponent's range should also include many bluffs (e.g., draws like 86s, T9s, or A-high). TPTK is strong enough against these bluffs, and calling to see your opponent's action on the turn is the highest expected value play. Folding is clearly too weak.

#### 【Quiz 12】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♥ 8♦ 4♠
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** A♠ K♠
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ① Fold
> **Explanation:** Your hand is A-high, and your C-bet was a bluff. However, your opponent check-raised. In this situation, A-high no longer has much showdown value. Although you have a backdoor flush draw, it doesn't have enough equity to justify calling given the pot odds. In GTO, if a bluff C-bet fails, it is important to simply give up and fold. Calling here could lead to more difficult decisions on later streets and potentially larger losses.

#### 【Quiz 13】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♣ 6♠ 3♦
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** J♥ T♥ (top pair)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** You have top pair, but your kicker (T) is mediocre. You lose to your opponent's value range (sets, J6s, etc.) but beat their bluffing range (A-high, draws, etc.). With such a medium-strength top pair, calling to catch your opponent's bluffs is standard play. Re-raising would make your opponent's bluffs fold, isolating you against only value hands. Folding would be over-folding against your opponent's bluffs.

#### 【Quiz 14】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** T♠ 5♣ 2♥
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** T♥ T♦ (top set)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ③ Re-raise
> **Explanation:** You have flopped top set, a nut-level hand. Your opponent's check-raise could be two pair (T5s), a lower set (55, 22), or a bluff. In any case, your hand beats almost all of your opponent's value range. In such a situation, re-raising (3-betting) is optimal to extract maximum value from your opponent. If your opponent is bluffing, you can build a larger pot, and if they have a weak made hand (Tx, etc.), you can extract more chips. Calling and giving your opponent a free card would be a missed opportunity.

#### 【Quiz 15】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** 9♦ 5♠ 2♣
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** A♥ 9♥ (top pair)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** You have top pair, top kicker (TPTK), but since the board is very dry, your opponent's bluffing range might be relatively small. Nevertheless, your opponent could still be bluffing with weak pairs + draws (e.g., 65s) or gutshots (e.g., 43s). TPTK is strong enough to catch these bluffs. Re-raising is overkill, and calling is the most balanced choice.

#### 【Quiz 16】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ 8♦ 3♣
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** 8♥ 7♥ (middle pair)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** Middle pair is a difficult hand to play. You lose to your opponent's value range (Kx, sets) but beat many bluff hands (A-high, QJ, etc.). In GTO, you balance against your opponent's bluffs by calling with hands that function as "bluff catchers." Since your hand also lacks backdoor straight or flush draws, it's difficult to do more than call and see your opponent's action. Folding is an option, but if your opponent is aggressive, calling might have a higher expected value.

#### 【Quiz 17】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** A♦ T♠ 5♣
- **Action:** You C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** K♠ Q♠
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** Your hand is K-high but has a gutshot straight draw (J) and a backdoor flush draw. This is not a pure bluff catcher but one of the best hands to call as a "semi-bluff." You have enough equity to call your opponent's raise, and if a J or a spade falls on the turn, you can play even more aggressively. In GTO, such drawing hands are included in the calling range to balance against value hands like sets and two pairs, allowing you to counter your opponent's raises with a diverse range.

#### 【Quiz 18】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** Q♦ 7♠ 2♥
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** A♥ Q♣ (top pair, top kicker)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** In an UTG vs. BB situation, both ranges are clearly defined. Your UTG range is very strong, and the BB's check-raising range tends to be polarized (either very strong hands or complete bluffs). Your A♥ Q♣ loses to your opponent's value range (sets like 77, 22, or two pairs like Q7s) but beats their bluffs. Since you opened from an early position (UTG), your opponent is less likely to make a reckless bluff, but the possibility of a bluff is still there. Calling and reacting to your opponent's action on the turn is the GTO play.

#### 【Quiz 19】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 6♣ 2♠
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** 6♦ 6♠ (middle set)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ③ Re-raise
> **Explanation:** You have flopped a set, a very strong hand. Your opponent's check-raise could be top pair (J_x), two pair (J6s), or a bluff. In any case, your set beats almost all of your opponent's possible value hands. Just calling in this situation would be a "slow play" that gives your opponent a cheap card and potentially misses out on expected value. In GTO, you choose to re-raise to apply maximum pressure on the flop and build a larger pot.

#### 【Quiz 20】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ 8♦ 3♣
- **Action:** The BB checks, you C-bet 33% of the pot. The BB then check-raises.
- **Your hand:** A♠ 5♠
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise

> **Answer:** ② Call
> **Explanation:** Your hand is A-high but has a backdoor nut flush draw (if two spades fall) and a backdoor gutshot straight draw (if a 4 and a 2 fall). This is called a "double backdoor." Furthermore, the A♠ blocks combinations of your opponent's nut flushes (blocker effect). Hands with multiple backdoor draws and blockers are candidates for a bluff 3-bet in GTO, or at least a call. Depending on the opponent's raise size, you have enough equity and future potential to call and see the turn. While a simple A-high (e.g., A♥ T♣) would be a fold, this hand is special.

### 1-3: Positional Adjustments

So far, we have mainly focused on C-bet strategies when in position (IP), such as BTN vs. BB. In IP, you can make aggressive plays that maximize your informational advantage because you can decide your action after seeing your opponent's action. However, situations where you play the flop out of position (OOP) also occur frequently, such as when you open from the SB or MP and the BB calls. In OOP, you face a structural disadvantage of having to act before your opponent.

How does this positional disadvantage affect GTO strategy? The answer is: "you become more cautious." In OOP, you cannot make high-frequency range bets with the same feel as in IP. This is because if you check and your opponent bets, you will be forced into very difficult decisions. Also, your opponent can leverage their positional advantage to call or raise your C-bet with a wider range.

Therefore, the basic GTO strategy for OOP is as follows:
1.  **Reduce C-bet frequency:** Significantly increase your checking frequency compared to when you are in IP. Especially on boards where your entire range is not overwhelmingly advantageous against your opponent's, you actively choose to check.
2.  **Vary bet sizes:** When betting, it is sometimes effective to use a "polarized" strategy, where you not only make small bets across your entire range but also use larger bets with strong hands and smaller bets with medium-strength hands.
3.  **Strengthen your checking range:** By mixing strong hands (e.g., top pair) into your checking range, you prevent your opponent from easily betting against your check. This is called "protecting your checking range."

In this section, you will learn how delicate the balance of playing OOP is and clearly understand the strategic differences from IP.

#### 【Quiz 21】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** K♠ 7♦ 2♣ (dry board)
- **Action:** You are OOP. What is your optimal action?
   ① Bet 33% of the pot with 100% of your range
   ② Bet with about 50% of your range and check with 50%
   ③ Check with 100% of your range

> **Answer:** ② Bet with about 50% of your range and check with 50%
> **Explanation:** In an SB vs. BB situation, the SB is at a positional disadvantage (OOP). Unlike in a BTN vs. BB situation, you cannot adopt a strategy of betting with your entire range. GTO solvers recommend a mixed strategy of betting and checking in such situations. You bet for value with strong Kx hands and sets, but you choose to check with medium pairs (88-JJ) and some A-high hands to protect your checking range. Betting 100% is too aggressive, and checking 100% is too passive.

#### 【Quiz 22】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. MP calls.
- **Flop/Board:** A♥ 8♠ 3♦
- **Action:** You are OOP. What is your optimal action?
   ① Make small bets with high frequency
   ② Make large bets with high frequency
   ③ Significantly increase your checking frequency

> **Answer:** ③ Significantly increase your checking frequency
> **Explanation:** This is an OOP play in a tight range situation (UTG vs. MP). An A-high board is generally advantageous for the pre-flop aggressor, but MP's calling range also contains many Ax hands. If you C-bet indiscriminately in such a situation, you risk giving value to your opponent's strong Ax hands or being raised and forced into a difficult decision. In GTO, C-bet frequency is significantly reduced, and checking is used frequently on such boards. Even with strong Ax hands (AK, AQ), you mix in checks and prioritize pot control.

#### 【Quiz 23】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** Q♦ T♠ 4♣
- **Action:** You are OOP. Your hand is A♥ K♥. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ② Check
> **Explanation:** Your hand appears to be a good semi-bluff candidate with two overcards and a gutshot straight draw (J). However, in an SB vs. BB OOP situation, checking is often recommended even with such a hand. This is because if you bet and are called, it becomes very difficult to play if a rag falls on the turn. By checking, you retain the option to call and chase your draw if your opponent bets, or to bet on the turn (delayed C-bet) if your opponent also checks. Checking is a more flexible choice.

#### 【Quiz 24】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♥ 7♣ 2♠
- **Action:** You are OOP. Your hand is A♠ A♦. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** You have a strong hand, an overpair. While you cannot bet with all hands in an MP vs. BB OOP situation, it is standard to bet with strong hands like AA for value and protection. By choosing a small bet (33% pot), you can get calls from a wider range of your opponent's hands, such as weak pairs (7x), draws, and A-high. If you make a large bet, your opponent will only call with hands stronger than yours (e.g., sets) or strong draws, potentially missing out on value. Checking is also an option, but betting is more standard.

#### 【Quiz 25】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** 8♠ 4♦ 2♣
- **Action:** You are OOP. Your hand is K♥ Q♥. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Fold

> **Answer:** ② Check
> **Explanation:** This is a very dry 8-high board. From IP (e.g., BTN), a hand like K♥ Q♥ would be an effective bluff C-bet. However, in OOP, it's a different story. This hand has very little showdown value and poor draw potential. If you bet with such a hand and are called, you will be completely "stuck" on later streets. In GTO, the optimal play for such a weak hand from OOP is to simply check and give up (check/fold).

## Chapter 2: GTO Wet Board Strategy

In contrast to the static dry boards of Chapter 1, Chapter 2 masters the navigation of dynamic and complex "wet boards." A wet board refers to a board where two or more suits are present, or the card ranks are consecutive, resulting in an abundance of flush draws and straight draws (e.g., K♠ T♠ 7♦, J♥ T♥ 9♣). While dry boards were advantageous battlegrounds for the pre-flop aggressor, wet boards offer ample opportunities for the caller (especially the BB, who has a wide range) to counterattack. This is because many suited connectors and gappers in their wide range are likely to form draws or made hands.

This change in board texture dramatically impacts GTO strategy:
- **Decreased C-bet frequency:** High-frequency range bets like on dry boards are no longer effective. C-bet frequency significantly decreases, requiring more cautious hand selection.
- **Increased bet size:** When betting, larger bet sizes (66% pot or more) are recommended to give opponents with drawing hands bad odds.
- **Importance of equity:** Not only the absolute strength of the hand but also "equity" (win probability), including draws and backdoors, becomes extremely important.

In this chapter, we will unravel the GTO compass for navigating the complex waters of wet boards from the following three aspects:
1.  **C-bet size and frequency:** Why decrease bet frequency and increase size? Understand the theoretical background and specific hand selection.
2.  **Playing draw hands:** How to differentiate between calling, raising, and folding when you have a draw.
3.  **Check-raise strategy:** Wet boards make check-raises a very powerful weapon. Learn how to combine value and bluffs.

It is no exaggeration to say that those who master wet boards master post-flop play. The strategies learned in this chapter will evolve your poker into something tougher and more refined.

### 2-1: C-bet Sizing and Frequency

GTO's C-bet strategy on wet boards is fundamentally different from that on dry boards. The keywords are "polarization" and "protection."

**Polarization** is a strategy of narrowing your betting range to the extremes: "very strong value hands (sets, two pairs, etc.)" and "bluffs (mainly drawing hands that serve as semi-bluffs)." Medium-strength hands like top pair often fall into the checking range. This is because betting with these hands is unlikely to be profitable, as you will only be called by stronger hands and weaker hands will fold.

**Protection** is the main reason for increasing bet size. On wet boards, your opponent may have many drawing hands, such as flush draws or straight draws. A small bet size gives your opponent correct pot odds, allowing them to complete their draws cheaply. By making large bets, such as 66% of the pot or pot-sized bets, you either force these drawing hands to fold or make them pay a high price to call.

In this section, you will learn through specific quizzes how to identify which hands to C-bet with and which not to on wet boards, and how to choose the optimal bet size.

#### 【Quiz 31】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♥ T♥ 6♠
- **Action:** The BB checks. What is your optimal action?
   ① Bet 33% of the pot with 100% of your range
   ② Increase your checking frequency
   ③ Bet 75% of the pot with 100% of your range

> **Answer:** ② Increase your checking frequency
> **Explanation:** This board has two hearts, making it a typical wet board. While the BTN's range is advantageous against the BB's, many suited hands with hearts (e.g., Q♥J♥, 8♥7♥) in the BB's calling range have formed draws or made hands. Therefore, a strategy of betting with your entire range, as on a dry board, is not effective. In GTO, C-bet frequency is significantly reduced (to less than 50%), and checking frequency is increased. When betting, you narrow your range to strong made hands (sets, two pairs) and strong drawing hands, and choose a larger size (66% pot or more).

#### 【Quiz 32】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♠ T♠ 8♣
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** Your hand is a very strong drawing hand with a nut flush draw, two overcards, and a gutshot straight draw (Q). Such "monster draws" are prime candidates for bluff (semi-bluff) bets in GTO. Making a large bet puts pressure on your opponent's weak pairs and A-high hands, potentially making them fold (fold equity). If called, you have high equity with many outs to complete your draw and win the pot. Checking or making a small bet is a passive play that doesn't maximize the potential of this hand.

#### 【Quiz 33】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** 9♥ 8♥ 7♠
- **Action:** The BB checks. Your hand is A♠ A♣. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This board is very connected and highly favorable to the BB's calling range (e.g., T9s, JTs, 65s). Your hand AA was the strongest pre-flop, but on this board, it's just a single pair. If you bet, you will only be called by stronger hands (sets, two pairs, straights), and you will face a 50/50 battle against drawing hands. In GTO, checking to control the pot is recommended for overpairs on such dangerous wet boards. By checking, you can induce bluffs from your opponent or make decisions after seeing later cards.

#### 【Quiz 34】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♦ J♦ 5♣
- **Action:** The BB checks. Your hand is A♥ Q♠ (top pair, top kicker). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ③ Bet (66% pot)
> **Explanation:** You have a strong hand, top pair, top kicker. The board has a flush draw and is wet, but the Q-J high cards are advantageous for the BTN's range. With such a strong made hand, betting is the basic GTO strategy to extract value from your opponent's drawing hands (e.g., K♦T♦, T♦9♦) and weak pairs, and for protection. A bet size of 66% pot or more is recommended to put sufficient pressure on drawing hands, rather than a too-small 33% pot bet. Checking gives your opponent a free card, which is a missed opportunity.

#### 【Quiz 35】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** 8♠ 7♦ 6♠
- **Action:** The BB checks. Your hand is T♥ T♣ (overpair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ② Check
> **Explanation:** This is similar to Quiz 33. This board has many straights and draws, making your overpair TT very vulnerable. If you bet, you will only get action from stronger hands (straights, sets, two pairs) or drawing hands with sufficient equity against you (T9, 95s, etc.). In GTO, overpairs on such dangerous boards often choose to check. Checking keeps the pot small and maintains flexibility to react to later streets.

#### 【Quiz 36】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** K♠ Q♠ J♠ (monotone board)
- **Action:** You are OOP. What is your optimal action?
   ① Small bet with most of your range
   ② Large bet with most of your range
   ③ Check with most of your range

> **Answer:** ③ Check with most of your range
> **Explanation:** A monotone board is an extreme example of a wet board. On this board, the SB's range advantage as the pre-flop aggressor is almost completely lost. This is because the BB's wide calling range contains more suited hands than the SB's range, making it highly likely they have completed a flush on the flop. In GTO, you check with almost your entire range from OOP on such a board. Betting is limited to very strong hands like nut flushes or sets + nut flush draws.

#### 【Quiz 37】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** T♥ 9♣ 6♥
- **Action:** The BB checks. Your hand is A♥ K♠. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is A-high but has a backdoor nut flush draw, two overcards, and a backdoor gutshot straight draw (QJ). This is an excellent semi-bluff candidate. On a wet board, aggressively betting with such a hand with future potential is important for balancing with value hands. You can either make your opponent fold with a large bet or realize your equity on the turn if called. Checking is too passive.

#### 【Quiz 38】
- **Situation:** 6-max, 100BB. You open to 2.2BB from UTG. The BTN calls.
- **Flop/Board:** 7♣ 6♦ 5♣
- **Action:** You are OOP. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This is a tight range battle (UTG vs. BTN) where you are OOP. The board is very connected and hits the BTN's calling range (88-JJ, 87s, 98s, etc.) well. Your hand A♠ K♠ has very little equity on this board. Bluff C-betting in such a situation is almost suicidal. If called, you have very little chance of improving on later streets. In GTO, the optimal play for such a hand is to simply check and give up the pot (check/fold).

#### 【Quiz 39】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** A♦ K♦ 9♠
- **Action:** The BB checks. Your hand is A♠ Q♣ (top pair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ③ Bet (75% pot)
> **Explanation:** You have top pair, good kicker. The board has two diamonds and is wet, but the A-K high cards are very favorable to MP's open-raising range. In such a situation, a large bet size is recommended to extract maximum value from your opponent's flush draws and weak pairs, and for protection. A small bet would give your opponent a cheap chance to hit their draw. Checking with such a strong hand is a huge missed opportunity.

#### 【Quiz 40】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 8♣ 7♥
- **Action:** The BB checks. Your hand is 9♠ 9♣ (overpair). What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You have an overpair, but it is very vulnerable on this wet board. There are many overcards (A, K, Q) and abundant straight and flush draws. If you bet, you will only get action from stronger hands or drawing hands with sufficient equity against you. In GTO, with medium-strength made hands (middle pairs or vulnerable overpairs) on such boards, you choose to check to prioritize pot control. Checking allows you to see the turn cheaply and re-evaluate the situation.

## Chapter 2: Playing Draw Hands

Draw hands are the main characters that make wet board battles complex and interesting. How you play draw hands is key to your wet board strategy. GTO utilizes draw hands not just as "waiting" hands, but as aggressive "attacking" weapons. Playing draw hands can be broadly divided into two categories: "passive (check/call)" and "aggressive (bet/raise)." Which to choose depends on the following factors:

1.  **Strength of the draw:** Strong draws like nut flush draws or open-ended straight draws (OESD) are suitable for aggressive play. On the other hand, gutshots and weak flush draws tend to be played more passively.
2.  **Fold equity:** How likely is it that you can make your opponent fold by betting or raising? If your opponent's range is expected to be weak, or if there are no overcards on the board, aggressive play is effective.
3.  **Position:** In position (IP), you can play draw hands more flexibly because you can decide your action after seeing your opponent's action. Out of position (OOP), more cautious decision-making is required.
4.  **Blockers:** If your hand blocks your opponent's nut-level hands (e.g., holding the Ace of the nut flush draw suit), your bluff is more likely to succeed.

In this section, we will cover various types of draw hands and situations, learning how GTO differentiates between passive and aggressive play to maximize equity. By mastering draw hands, you will be one step closer to becoming a master of wet boards.

#### 【Quiz 41】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ T♠ 7♣
- **Action:** The BB checks. Your hand is Q♠ J♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** Your hand is a "combo draw" with both an open-ended straight draw (OESD) and a flush draw. This is a very strong semi-bluff hand, and in GTO, it is standard to bet aggressively. Making a large bet puts pressure on top pairs like Kx, potentially making them fold (fold equity). If called, you have very high equity with many outs to complete your draw. Checking is too passive.

#### 【Quiz 42】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** 8♥ 7♥ 4♠
- **Action:** The BB checks, you C-bet 66% of the pot. The BB then check-raises.
- **Your hand:** A♥ K♥ (nut flush draw + overcards)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise (all-in)

> **Answer:** ③ Re-raise (all-in)
> **Explanation:** You have a very strong draw with a nut flush draw and two overcards. You should not fold against your opponent's check-raise. While calling is possible, GTO recommends mixing such strong semi-bluff hands into your 3-bet (re-raise) range. Re-raising puts maximum pressure on your opponent's value hands (sets, two pairs) and allows you to win a large pot if they are bluffing. Going all-in also prevents your opponent from taking further action, allowing you to realize 100% of your equity.

#### 【Quiz 43】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** Q♦ T♣ 6♦
- **Action:** You check. The BB then bets 50% of the pot.
- **Your hand:** K♦ 9♦ (flush draw + gutshot)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You checked from OOP and are now facing your opponent's bet. Your hand is a strong combo draw. In such a situation, using a check-raise as a bluff (semi-bluff) is very powerful. By check-raising, you can take back the initiative and make many of your opponent's hands (weak pairs, A-high, etc.) fold. If called, you have a strong draw and a high chance of improving on later streets. In GTO, such strong drawing hands are incorporated into the check-raise range for balance in OOP defense.

#### 【Quiz 44】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♠ 8♦ 5♣
- **Action:** The BB checks. Your hand is T♠ 9♠. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is an OESD (open-ended straight draw). This is a typical semi-bluff hand on a wet board. By betting, you can make your opponent's A-high, K-high, and weak pocket pairs fold. Although the board appears relatively dry, there is a possibility of a straight, and a larger bet size (around 66% pot) is recommended to put pressure on your opponent. Checking and giving a free card would be giving up the fold equity of this hand, which is a missed opportunity.

#### 【Quiz 45】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** A♥ K♥ 7♠
- **Action:** You check. The BTN then bets 66% of the pot.
- **Your hand:** Q♥ J♥
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ② Call
> **Explanation:** You have a flush draw and a gutshot straight draw (T). Your opponent is betting from position. Check-raising in this situation is risky because your opponent's range is strong (containing many Ax, Kx hands). Your hand is too strong to fold. Therefore, calling to see the turn card is the most balanced play. Calling is well justified by the pot odds.

#### 【Quiz 46】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 9♣ 8♠ 5♣
- **Action:** The BB checks. Your hand is A♣ K♦. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is A-high but has a blocker to the nut flush draw (A♣) and a backdoor straight draw. This is a good candidate for a semi-bluff C-bet. Holding the A♣ slightly reduces the possibility of your opponent having the nut flush. On a wet board, it is important to bet with hands that have some equity or blocker effects, rather than pure bluffs. Apply pressure with a large bet to make your opponent fold.

#### 【Quiz 47】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** T♦ 9♦ 6♠
- **Action:** The BB checks, you C-bet 75% of the pot. The BB then calls.
- **Turn:** 2♣
- **Action:** The BB checks. Your hand is A♦ J♦ (nut flush draw). What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** You made a semi-bluff on the flop and were called. A rag fell on the turn, and the situation didn't change much. In GTO, making a second barrel (double barrel) in such a situation is recommended. Especially with a strong draw like a nut flush draw, continuing to attack aggressively can make your opponent's weak pairs and draws fold. Checking would give your opponent a cheap look at the river and lose the opportunity to apply pressure. It is important to continue attacking.

#### 【Quiz 48】
- **Situation:** 9-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** 7♠ 6♣ 5♠
- **Action:** You check. The BB then bets 50% of the pot.
- **Your hand:** A♠ T♠ (nut flush draw)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** This is similar to Quiz 43, but this time you have a nut flush draw. You checked from OOP and are now facing your opponent's bet. A nut draw is a prime candidate for a semi-bluff check-raise. By check-raising, you can make many of your opponent's hands (8x, 9x, weak pairs) fold. If your opponent calls, you have a very strong draw with the potential to make the nuts on later streets. Just calling is a passive play that doesn't maximize the value of this hand.

#### 【Quiz 49】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♥ Q♣ T♥
- **Action:** The BB checks. Your hand is A♦ J♦ (nut straight). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (80% pot)

> **Answer:** ③ Bet (80% pot)
> **Explanation:** You have flopped the nut straight. The board is very wet, with a potential flush draw. In such a situation, slow-playing (checking or making a small bet) is dangerous. You risk giving your opponent a cheap card to complete their flush. In GTO, with such strong made hands, it is recommended to make a large bet to maximize value and simultaneously protect against your opponent's drawing hands. Your opponent might call with weak two pairs, sets, straight draws, or flush draws.

#### 【Quiz 50】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** Q♠ J♠ 8♦
- **Action:** You check. The BTN then bets 75% of the pot.
- **Your hand:** K♠ T♠ (combo draw)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You checked from OOP and are now facing a large bet from your opponent in position. Your hand is a very strong combo draw with an OESD + flush draw. Such strong draws should be included not only in your check/call range but also in your check/raise range in GTO's balanced strategy. By check-raising, you can punish your opponent's bluffs and make their weak made hands fold. Even if your opponent has a strong hand (AQ, KQ, sets, etc.), you have sufficient equity to fight on equal terms or even better. While calling is an option, check-raising to seize the initiative is a more aggressive and powerful play.

## Chapter 2: GTO Wet Board Strategy

In contrast to the static dry boards of Chapter 1, Chapter 2 masters the navigation of dynamic and complex "wet boards." A wet board refers to a board where two or more suits are present, or the card ranks are consecutive, resulting in an abundance of flush draws and straight draws (e.g., K♠ T♠ 7♦, J♥ T♥ 9♣). While dry boards were advantageous battlegrounds for the pre-flop aggressor, wet boards offer ample opportunities for the caller (especially the BB, who has a wide range) to counterattack. This is because many suited connectors and gappers in their wide range are likely to form draws or made hands. This change in board texture dramatically impacts GTO strategy:
- **Decreased C-bet frequency:** High-frequency range bets like on dry boards are no longer effective. C-bet frequency significantly decreases, requiring more cautious hand selection.
- **Increased bet size:** When betting, larger bet sizes (66% pot or more) are recommended to give opponents with drawing hands bad odds.
- **Importance of equity:** Not only the absolute strength of the hand but also "equity" (win probability), including draws and backdoors, becomes extremely important.

In this chapter, we will unravel the GTO compass for navigating the complex waters of wet boards from the following three aspects:
1.  **C-bet size and frequency:** Why decrease bet frequency and increase size? Understand the theoretical background and specific hand selection.
2.  **Playing draw hands:** How to differentiate between calling, raising, and folding when you have a draw.
3.  **Check-raise strategy:** Wet boards make check-raises a very powerful weapon. Learn how to combine value and bluffs.

It is no exaggeration to say that those who master wet boards master post-flop play. The strategies learned in this chapter will evolve your poker into something tougher and more refined.

### 2-1: C-bet Sizing and Frequency

GTO's C-bet strategy on wet boards is fundamentally different from that on dry boards. The keywords are "polarization" and "protection." "Polarization" is a strategy of narrowing your betting range to the extremes: "very strong value hands (sets, two pairs, etc.)" and "bluffs (mainly drawing hands that serve as semi-bluffs)." Medium-strength hands like top pair often fall into the checking range. This is because betting with these hands is unlikely to be profitable, as you will only be called by stronger hands and weaker hands will fold. "Protection" is the main reason for increasing bet size. On wet boards, your opponent may have many drawing hands, such as flush draws or straight draws. A small bet size gives your opponent correct pot odds, allowing them to complete their draws cheaply. By making large bets, such as 66% of the pot or pot-sized bets, you either force these drawing hands to fold or make them pay a high price to call. In this section, you will learn through specific quizzes how to identify which hands to C-bet with and which not to on wet boards, and how to choose the optimal bet size.

#### 【Quiz 31】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♥ T♥ 6♠
- **Action:** The BB checks. What is your optimal action?
   ① Bet 33% of the pot with 100% of your range
   ② Increase your checking frequency
   ③ Bet 75% of the pot with 100% of your range

> **Answer:** ② Increase your checking frequency
> **Explanation:** This board has two hearts, making it a typical wet board. While the BTN's range is advantageous against the BB's, many suited hands with hearts (e.g., Q♥J♥, 8♥7♥) in the BB's calling range have formed draws or made hands. Therefore, a strategy of betting with your entire range, as on a dry board, is not effective. In GTO, C-bet frequency is significantly reduced (to less than 50%), and checking frequency is increased. When betting, you narrow your range to strong made hands (sets, two pairs) and strong drawing hands, and choose a larger size (66% pot or more).

#### 【Quiz 32】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♠ T♠ 8♣
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** Your hand is a very strong drawing hand with a nut flush draw, two overcards, and a gutshot straight draw (Q). Such "monster draws" are prime candidates for bluff (semi-bluff) bets in GTO. Making a large bet puts pressure on your opponent's weak pairs and A-high hands, potentially making them fold (fold equity). If called, you have high equity with many outs to complete your draw and win the pot. Checking or making a small bet is a passive play that doesn't maximize the potential of this hand.

#### 【Quiz 33】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** 9♥ 8♥ 7♠
- **Action:** The BB checks. Your hand is A♠ A♣. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
>
> **Explanation:** This board is very connected and highly favorable to the BB's calling range (e.g., T9s, JTs, 65s). Your hand AA was the strongest pre-flop, but on this board, it's just a single pair. If you bet, you will only be called by stronger hands (sets, two pairs, straights), and you will face a 50/50 battle against drawing hands. In GTO, checking to control the pot is recommended for overpairs on such dangerous wet boards. By checking, you can induce bluffs from your opponent or make decisions after seeing later cards.

#### 【Quiz 34】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♦ J♦ 5♣
- **Action:** The BB checks. Your hand is A♥ Q♠ (top pair, top kicker). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ③ Bet (66% pot)
> **Explanation:** You have a strong hand, top pair, top kicker. The board has a flush draw and is wet, but the Q-J high cards are advantageous for the BTN's range. With such a strong made hand, betting is the basic GTO strategy to extract value from your opponent's drawing hands (e.g., K♦T♦, T♦9♦) and weak pairs, and for protection. A bet size of 66% pot or more is recommended to put sufficient pressure on drawing hands, rather than a too-small 33% pot bet. Checking gives your opponent a free card, which is a missed opportunity.

#### 【Quiz 35】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** 8♠ 7♦ 6♠
- **Action:** The BB checks. Your hand is T♥ T♣ (overpair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ② Check
> **Explanation:** This is similar to Quiz 33. This board has many straights and draws, making your overpair TT very vulnerable. If you bet, you will only get action from stronger hands (straights, sets, two pairs) or drawing hands with sufficient equity against you (T9, 95s, etc.). In GTO, with medium-strength made hands (middle pairs or vulnerable overpairs) on such boards, you choose to check to prioritize pot control. Checking keeps the pot small and maintains flexibility to react to later streets.

#### 【Quiz 36】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** K♠ Q♠ J♠ (monotone board)
- **Action:** You are OOP. What is your optimal action?
   ① Small bet with most of your range
   ② Large bet with most of your range
   ③ Check with most of your range

> **Answer:** ③ Check with most of your range
> **Explanation:** A monotone board is an extreme example of a wet board. On this board, the SB's range advantage as the pre-flop aggressor is almost completely lost. This is because the BB's wide calling range contains more suited hands than the SB's range, making it highly likely they have completed a flush on the flop. In GTO, you check with almost your entire range from OOP on such a board. Betting is limited to very strong hands like nut flushes or sets + nut flush draws.

#### 【Quiz 37】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** T♥ 9♣ 6♥
- **Action:** The BB checks. Your hand is A♥ K♠. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is A-high but has a backdoor nut flush draw, two overcards, and a backdoor gutshot straight draw (QJ). This is an excellent semi-bluff candidate. On a wet board, aggressively betting with such a hand with future potential is important for balancing with value hands. You can either make your opponent fold with a large bet or realize your equity on the turn if called. Checking is too passive.

#### 【Quiz 38】
- **Situation:** 6-max, 100BB. You open to 2.2BB from UTG. The BTN calls.
- **Flop/Board:** 7♣ 6♦ 5♣
- **Action:** You are OOP. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This is a tight range battle (UTG vs. BTN) where you are OOP. The board is very connected and hits the BTN's calling range (88-JJ, 87s, 98s, etc.) well. Your hand A♠ K♠ has very little equity on this board. Bluff C-betting in such a situation is almost suicidal. If called, you have very little chance of improving on later streets. In GTO, the optimal play for such a hand is to simply check and give up the pot (check/fold).

#### 【Quiz 39】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** A♦ K♦ 9♠
- **Action:** The BB checks. Your hand is A♠ Q♣ (top pair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ③ Bet (75% pot)
> **Explanation:** You have top pair, good kicker. The board has two diamonds and is wet, but the A-K high cards are very favorable to MP's open-raising range. In such a situation, a large bet size is recommended to extract maximum value from your opponent's flush draws and weak pairs, and for protection. A small bet would give your opponent a cheap chance to hit their draw. Checking with such a strong hand is a huge missed opportunity.

#### 【Quiz 40】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 8♣ 7♥
- **Action:** The BB checks. Your hand is 9♠ 9♣ (overpair). What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You have an overpair, but it is very vulnerable on this wet board. There are many overcards (A, K, Q) and abundant straight and flush draws. If you bet, you will only get action from stronger hands or drawing hands with sufficient equity against you. In GTO, with medium-strength made hands (middle pairs or vulnerable overpairs) on such boards, you choose to check to prioritize pot control. Checking allows you to see the turn cheaply and re-evaluate the situation.

## Chapter 2: GTO Wet Board Strategy

In contrast to the static dry boards of Chapter 1, Chapter 2 masters the navigation of dynamic and complex "wet boards." A wet board refers to a board where two or more suits are present, or the card ranks are consecutive, resulting in an abundance of flush draws and straight draws (e.g., K♠ T♠ 7♦, J♥ T♥ 9♣). While dry boards were advantageous battlegrounds for the pre-flop aggressor, wet boards offer ample opportunities for the caller (especially the BB, who has a wide range) to counterattack. This is because many suited connectors and gappers in their wide range are likely to form draws or made hands. This change in board texture dramatically impacts GTO strategy:
- **Decreased C-bet frequency:** High-frequency range bets like on dry boards are no longer effective. C-bet frequency significantly decreases, requiring more cautious hand selection.
- **Increased bet size:** When betting, larger bet sizes (66% pot or more) are recommended to give opponents with drawing hands bad odds.
- **Importance of equity:** Not only the absolute strength of the hand but also "equity" (win probability), including draws and backdoors, becomes extremely important.

In this chapter, we will unravel the GTO compass for navigating the complex waters of wet boards from the following three aspects:
1.  **C-bet size and frequency:** Why decrease bet frequency and increase size? Understand the theoretical background and specific hand selection.
2.  **Playing draw hands:** How to differentiate between calling, raising, and folding when you have a draw.
3.  **Check-raise strategy:** Wet boards make check-raises a very powerful weapon. Learn how to combine value and bluffs.

It is no exaggeration to say that those who master wet boards master post-flop play. The strategies learned in this chapter will evolve your poker into something tougher and more refined.

### 2-1: C-bet Sizing and Frequency

GTO's C-bet strategy on wet boards is fundamentally different from that on dry boards. The keywords are "polarization" and "protection." "Polarization" is a strategy of narrowing your betting range to the extremes: "very strong value hands (sets, two pairs, etc.)" and "bluffs (mainly drawing hands that serve as semi-bluffs)." Medium-strength hands like top pair often fall into the checking range. This is because betting with these hands is unlikely to be profitable, as you will only be called by stronger hands and weaker hands will fold. "Protection" is the main reason for increasing bet size. On wet boards, your opponent may have many drawing hands, such as flush draws or straight draws. A small bet size gives your opponent correct pot odds, allowing them to complete their draws cheaply. By making large bets, such as 66% of the pot or pot-sized bets, you either force these drawing hands to fold or make them pay a high price to call. In this section, you will learn through specific quizzes how to identify which hands to C-bet with and which not to on wet boards, and how to choose the optimal bet size.

#### 【Quiz 31】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♥ T♥ 6♠
- **Action:** The BB checks. What is your optimal action?
   ① Bet 33% of the pot with 100% of your range
   ② Increase your checking frequency
   ③ Bet 75% of the pot with 100% of your range

> **Answer:** ② Increase your checking frequency
> **Explanation:** This board has two hearts, making it a typical wet board. While the BTN's range is advantageous against the BB's, many suited hands with hearts (e.g., Q♥J♥, 8♥7♥) in the BB's calling range have formed draws or made hands. Therefore, a strategy of betting with your entire range, as on a dry board, is not effective. In GTO, C-bet frequency is significantly reduced (to less than 50%), and checking frequency is increased. When betting, you narrow your range to strong made hands (sets, two pairs) and strong drawing hands, and choose a larger size (66% pot or more).

#### 【Quiz 32】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♠ T♠ 8♣
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** Your hand is a very strong drawing hand with a nut flush draw, two overcards, and a gutshot straight draw (Q). Such "monster draws" are prime candidates for bluff (semi-bluff) bets in GTO. Making a large bet puts pressure on your opponent's weak pairs and A-high hands, potentially making them fold (fold equity). If called, you have high equity with many outs to complete your draw and win the pot. Checking or making a small bet is a passive play that doesn't maximize the potential of this hand.

#### 【Quiz 33】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** 9♥ 8♥ 7♠
- **Action:** The BB checks. Your hand is A♠ A♣. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This board is very connected and highly favorable to the BB's calling range (e.g., T9s, JTs, 65s). Your hand AA was the strongest pre-flop, but on this board, it's just a single pair. If you bet, you will only be called by stronger hands (sets, two pairs, straights), and you will face a 50/50 battle against drawing hands. In GTO, checking to control the pot is recommended for overpairs on such dangerous wet boards. By checking, you can induce bluffs from your opponent or make decisions after seeing later cards.

#### 【Quiz 34】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♦ J♦ 5♣
- **Action:** The BB checks. Your hand is A♥ Q♠ (top pair, top kicker). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ③ Bet (66% pot)
> **Explanation:** You have a strong hand, top pair, top kicker. The board has a flush draw and is wet, but the Q-J high cards are advantageous for the BTN's range. With such a strong made hand, betting is the basic GTO strategy to extract value from your opponent's drawing hands (e.g., K♦T♦, T♦9♦) and weak pairs, and for protection. A bet size of 66% pot or more is recommended to put sufficient pressure on drawing hands, rather than a too-small 33% pot bet. Checking gives your opponent a free card, which is a missed opportunity.

#### 【Quiz 35】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** 8♠ 7♦ 6♠
- **Action:** The BB checks. Your hand is T♥ T♣ (overpair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ② Check
> **Explanation:** This is similar to Quiz 33. This board has many straights and draws, making your overpair TT very vulnerable. If you bet, you will only get action from stronger hands (straights, sets, two pairs) or drawing hands with sufficient equity against you (T9, 95s, etc.). In GTO, with medium-strength made hands (middle pairs or vulnerable overpairs) on such boards, you choose to check to prioritize pot control. Checking keeps the pot small and maintains flexibility to react to later streets.

#### 【Quiz 36】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** K♠ Q♠ J♠ (monotone board)
- **Action:** You are OOP. What is your optimal action?
   ① Small bet with most of your range
   ② Large bet with most of your range
   ③ Check with most of your range

> **Answer:** ③ Check with most of your range
> **Explanation:** A monotone board is an extreme example of a wet board. On this board, the SB's range advantage as the pre-flop aggressor is almost completely lost. This is because the BB's wide calling range contains more suited hands than the SB's range, making it highly likely they have completed a flush on the flop. In GTO, you check with almost your entire range from OOP on such a board. Betting is limited to very strong hands like nut flushes or sets + nut flush draws.

#### 【Quiz 37】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** T♥ 9♣ 6♥
- **Action:** The BB checks. Your hand is A♥ K♠. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is A-high but has a backdoor nut flush draw, two overcards, and a backdoor gutshot straight draw (QJ). This is an excellent semi-bluff candidate. On a wet board, aggressively betting with such a hand with future potential is important for balancing with value hands. You can either make your opponent fold with a large bet or realize your equity on the turn if called. Checking is too passive.

#### 【Quiz 38】
- **Situation:** 6-max, 100BB. You open to 2.2BB from UTG. The BTN calls.
- **Flop/Board:** 7♣ 6♦ 5♣
- **Action:** You are OOP. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This is a tight range battle (UTG vs. BTN) where you are OOP. The board is very connected and hits the BTN's calling range (88-JJ, 87s, 98s, etc.) well. Your hand A♠ K♠ has very little equity on this board. Bluff C-betting in such a situation is almost suicidal. If called, you have very little chance of improving on later streets. In GTO, the optimal play for such a hand is to simply check and give up the pot (check/fold).

#### 【Quiz 39】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** A♦ K♦ 9♠
- **Action:** The BB checks. Your hand is A♠ Q♣ (top pair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ③ Bet (75% pot)
> **Explanation:** You have top pair, good kicker. The board has two diamonds and is wet, but the A-K high cards are very favorable to MP's open-raising range. In such a situation, a large bet size is recommended to extract maximum value from your opponent's flush draws and weak pairs, and for protection. A small bet would give your opponent a cheap chance to hit their draw. Checking with such a strong hand is a huge missed opportunity.

#### 【Quiz 40】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♥ 8♣ 7♥
- **Action:** The BB checks. Your hand is 9♠ 9♣ (overpair). What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You have an overpair, but it is very vulnerable on this wet board. There are many overcards (A, K, Q) and abundant straight and flush draws. If you bet, you will only get action from stronger hands or drawing hands with sufficient equity against you. In GTO, with medium-strength made hands (middle pairs or vulnerable overpairs) on such boards, you choose to check to prioritize pot control. Checking allows you to see the turn cheaply and re-evaluate the situation.

## Chapter 2: Playing Draw Hands

Draw hands are the main characters that make wet board battles complex and interesting. How you play draw hands is key to your wet board strategy. GTO utilizes draw hands not just as "waiting" hands, but as aggressive "attacking" weapons. Playing draw hands can be broadly divided into two categories: "passive (check/call)" and "aggressive (bet/raise)." Which to choose depends on the following factors:

1.  **Strength of the draw:** Strong draws like nut flush draws or open-ended straight draws (OESD) are suitable for aggressive play. On the other hand, gutshots and weak flush draws tend to be played more passively.
2.  **Fold equity:** How likely is it that you can make your opponent fold by betting or raising? If your opponent's range is expected to be weak, or if there are no overcards on the board, aggressive play is effective.
3.  **Position:** In position (IP), you can play draw hands more flexibly because you can decide your action after seeing your opponent's action. Out of position (OOP), more cautious decision-making is required.
4.  **Blockers:** If your hand blocks your opponent's nut-level hands (e.g., holding the Ace of the nut flush draw suit), your bluff is more likely to succeed.

In this section, we will cover various types of draw hands and situations, learning how GTO differentiates between passive and aggressive play to maximize equity. By mastering draw hands, you will be one step closer to becoming a master of wet boards.

#### 【Quiz 41】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ T♠ 7♣
- **Action:** The BB checks. Your hand is Q♠ J♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** Your hand is a "combo draw" with both an open-ended straight draw (OESD) and a flush draw. This is a very strong semi-bluff hand, and in GTO, it is standard to bet aggressively. Making a large bet puts pressure on top pairs like Kx, potentially making them fold (fold equity). If called, you have high equity with many outs to complete your draw and win the pot. Checking is too passive.

#### 【Quiz 42】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** 8♥ 7♥ 4♠
- **Action:** The BB checks, you C-bet 66% of the pot. The BB then check-raises.
- **Your hand:** A♥ K♥ (nut flush draw + overcards)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Re-raise (all-in)

> **Answer:** ③ Re-raise (all-in)
> **Explanation:** You have a very strong draw with a nut flush draw and two overcards. You should not fold against your opponent's check-raise. While calling is possible, GTO recommends mixing such strong semi-bluff hands into your 3-bet (re-raise) range. Re-raising puts maximum pressure on your opponent's value hands (sets, two pairs) and allows you to win a large pot if they are bluffing. Going all-in also prevents your opponent from taking further action, allowing you to realize 100% of your equity.

#### 【Quiz 43】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** Q♦ T♣ 6♦
- **Action:** You check. The BB then bets 50% of the pot.
- **Your hand:** K♦ 9♦ (flush draw + gutshot)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You checked from OOP and are now facing your opponent's bet. Your hand is a strong combo draw. In such a situation, using a check-raise as a bluff (semi-bluff) is very powerful. By check-raising, you can take back the initiative and make many of your opponent's hands (weak pairs, A-high, etc.) fold. If called, you have a strong draw and a high chance of improving on later streets. In GTO, such strong drawing hands are incorporated into the check-raise range for balance in OOP defense.

#### 【Quiz 44】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** J♠ 8♦ 5♣
- **Action:** The BB checks. Your hand is T♠ 9♠. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is an OESD (open-ended straight draw). This is a typical semi-bluff hand on a wet board. By betting, you can make your opponent's A-high, K-high, and weak pocket pairs fold. Although the board appears relatively dry, there is a possibility of a straight, and a larger bet size (around 66% pot) is recommended to put pressure on your opponent. Checking and giving a free card would be giving up the fold equity of this hand, which is a missed opportunity.

#### 【Quiz 45】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** A♥ K♥ 7♠
- **Action:** You check. The BTN then bets 66% of the pot.
- **Your hand:** Q♥ J♥
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ② Call
> **Explanation:** You have a flush draw and a gutshot straight draw (T). Your opponent is betting from position. Check-raising in this situation is risky because your opponent's range is strong (containing many Ax, Kx hands). Your hand is too strong to fold. Therefore, calling to see the turn card is the most balanced play. Calling is well justified by the pot odds.

#### 【Quiz 46】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 9♣ 8♠ 5♣
- **Action:** The BB checks. Your hand is A♣ K♦. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is A-high but has a blocker to the nut flush draw (A♣) and a backdoor straight draw. This is a good candidate for a semi-bluff C-bet. Holding the A♣ slightly reduces the possibility of your opponent having the nut flush. On a wet board, it is important to bet with hands that have some equity or blocker effects, rather than pure bluffs. Apply pressure with a large bet to make your opponent fold.

#### 【Quiz 47】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** T♦ 9♦ 6♠
- **Action:** The BB checks, you C-bet 75% of the pot. The BB then calls.
- **Turn:** 2♣
- **Action:** The BB checks. Your hand is A♦ J♦ (nut flush draw). What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** You made a semi-bluff on the flop and were called. A rag fell on the turn, and the situation didn't change much. In GTO, making a second barrel (double barrel) in such a situation is recommended. Especially with a strong draw like a nut flush draw, continuing to attack aggressively can make your opponent's weak pairs and draws fold. Checking would give your opponent a cheap look at the river and lose the opportunity to apply pressure. It is important to continue attacking.

#### 【Quiz 48】
- **Situation:** 9-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** 7♠ 6♣ 5♠
- **Action:** You check. The BB then bets 50% of the pot.
- **Your hand:** A♠ T♠ (nut flush draw)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** This is similar to Quiz 43, but this time you have a nut flush draw. You checked from OOP and are now facing your opponent's bet. A nut draw is a prime candidate for a semi-bluff check-raise. By check-raising, you can make many of your opponent's hands (8x, 9x, weak pairs) fold. If your opponent calls, you have a very strong draw with the potential to make the nuts on later streets. Just calling is a passive play that doesn't maximize the value of this hand.

#### 【Quiz 49】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♥ Q♣ T♥
- **Action:** The BB checks. Your hand is A♦ J♦ (nut straight). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (80% pot)

> **Answer:** ③ Bet (80% pot)
> **Explanation:** You have flopped the nut straight. The board is very wet, with a potential flush draw. In such a situation, slow-playing (checking or making a small bet) is dangerous. You risk giving your opponent a cheap card to complete their flush. In GTO, with such strong made hands, it is recommended to make a large bet to maximize value and simultaneously protect against your opponent's drawing hands. Your opponent might call with weak two pairs, sets, straight draws, or flush draws.

#### 【Quiz 50】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** Q♠ J♠ 8♦
- **Action:** You check. The BTN then bets 75% of the pot.
- **Your hand:** K♠ T♠ (combo draw). What is your optimal choice?
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You checked from OOP and are now facing a large bet from your opponent in position. Your hand is a very strong combo draw with an OESD + flush draw. Such strong draws should be included not only in your check/call range but also in your check/raise range in GTO's balanced strategy. By check-raising, you can punish your opponent's bluffs and make their weak made hands fold. Even if your opponent has a strong hand (AQ, KQ, sets, etc.), you have sufficient equity to fight on equal terms or even better. While calling is an option, check-raising to seize the initiative is a more aggressive and powerful play.

## Chapter 3: Special Boards and Applied Strategies

Having mastered the two major categories of flop strategy—dry boards and wet boards—your exploration of flop strategy is not over. In real games, many more complex and tricky boards appear that do not fit into these typical classifications. In this final Chapter 3, we will focus on these special boards, particularly "paired boards" and "monotone boards," and delve into how GTO adjusts its strategy. Furthermore, as an advanced section, we will also learn about flop strategies in "3-bet pots," where the pot tends to be larger, completing your skill set.

### 3-1: Strategy on Paired Boards

The basic strategy for paired boards (e.g., Q-Q-5, J-7-7) is to "significantly reduce C-bet frequency and use checks frequently." The main reason is the decrease in fold equity. Unlike dry boards, your opponent's A-high and K-high hands are often upgraded to one pair, making it significantly less likely that your opponent will fold to your C-bet. Therefore, GTO polarizes its betting range to very strong hands like trips and full houses, and some bluffs, while top pairs and overpairs often fall into the checking range. Smaller bet sizes are also preferred.

#### 【Quiz 51】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ K♦ 7♣
- **Action:** The BB checks. What is your optimal action?
   ① Bet 33% of the pot with high frequency
   ② Check with high frequency
   ③ Bet 75% of the pot with high frequency

> **Answer:** ② Check with high frequency
> **Explanation:** This is a typical paired board. While you have a range advantage as the pre-flop aggressor, your opponent's range also contains many Kx hands, so it's not unequivocally advantageous. Also, against your C-bet, your opponent can easily call with 7x, pocket pairs, or A-high, etc. Fold equity is very low, so in GTO, C-bet frequency is significantly reduced, and checking is used frequently. Betting is limited to Kx, 77, and some bluff hands.

#### 【Quiz 52】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** 8♥ 8♦ 3♠
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ② Check
> **Explanation:** Your hand is A-high and has not hit the flop. While it would have been a good bluff C-bet candidate on a dry board (e.g., K-8-3), the situation is different on a paired board. Against your bet, your opponent can call with 3x, pocket pairs (22-77), or A-high, making it difficult to make them fold. In GTO, you choose to check with such low-equity hands to control the pot. Check and see how the turn plays out.

#### 【Quiz 53】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** Q♣ J♣ J♠
- **Action:** The BB checks. Your hand is A♠ A♦. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is a strong overpair. The board also has a flush draw, making it a relatively wet paired board. With such a hand, it is effective to bet to extract value from your opponent's drawing hands (club draws) and hands like Qx, Kx. However, a large bet is not necessary. The goal is to get calls from a wide range of your opponent's hands with a small bet and for protection. Checking is also an option, but betting is more standard.

#### 【Quiz 54】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 5♠ 5♦ 9♥
- **Action:** The BB checks. Your hand is A♥ 9♠ (top pair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** You have hit top pair, which is a good candidate for a value bet. Your opponent's range contains many A-high, K-high, and Q-high hands, which lose to your 9x. Making a small bet allows you to get calls from these hands and extract value. It also serves to protect against any pocket pairs your opponent might have (22-88). Checking and giving a free card is a missed opportunity.

#### 【Quiz 55】
- **Situation:** 9-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** T♥ 4♥ 4♠
- **Action:** The BB checks. Your hand is K♠ Q♠. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ② Check
> **Explanation:** Your hand is K-high and has not hit the board. The board also has a flush draw, making it a wet paired board. If you make a bluff C-bet in such a situation, your opponent is likely to call with Tx, pocket pairs, or flush draws, resulting in a low success rate. In GTO, it is wise to choose to check with such low-equity hands and give up participation in the pot (check/fold).

#### 【Quiz 56】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** A♠ 7♣ 7♦
- **Action:** You are OOP. Your hand is K♠ K♥. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ② Check
> **Explanation:** You have a strong overpair, but you are in a difficult OOP situation on a paired board. Especially on an A-high paired board, your opponent's range contains many Ax hands, making your KK vulnerable. If you bet, you will often be called by Ax hands that beat you, and bluffs will fold. In GTO, you choose to check in such situations to prioritize pot control. If your opponent bets, you call (check/call), and if they also check, you re-evaluate on the turn.

#### 【Quiz 57】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 2♦ 2♥ 2♠
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (10% pot)
   ② Check
   ③ Bet (50% pot)

> **Answer:** ① Bet (10% pot)
> **Explanation:** This is a very special trips board. On this board, it is extremely unlikely that either player holds a 2. This means that in most cases, it will be a battle of high cards. In GTO, a very small bet size (e.g., 1BB or 10% pot) is made with high frequency in such situations. Your A-high beats your opponent's K-high or Q-high, and with this small bet, you can make your opponent fold or get called for value. This is an interesting extreme example of a paired board strategy.

#### 【Quiz 58】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** J♠ T♠ T♦
- **Action:** The BB checks. Your hand is A♠ K♠ (nut flush draw + overcards). What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** Your hand is a very strong semi-bluff. While C-bet frequency decreases on paired boards, that applies to the entire range. Such strong drawing hands are prime candidates for the betting range. Making a large bet puts pressure on your opponent's Jx and weak pairs, aiming for fold equity. If called, you have a strong nut flush draw as a powerful backup. Checking is too passive.

#### 【Quiz 59】
- **Situation:** 9-max, 100BB. You are in the BB. MP opens to 2.2BB, and you call.
- **Flop/Board:** 9♣ 9♥ 4♠
- **Action:** You check, and MP C-bets 33% of the pot.
- **Your hand:** A♠ 9♠ (trips)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You have flopped trips, a monster hand. Your opponent C-bet despite the paired board. This suggests they might have a 9x, an overpair (TT+), or a bluff. In any case, your hand is very strong. In GTO, check-raising in such a situation is recommended to build a larger pot and extract maximum value from your opponent. Just calling (slow-playing) would miss the opportunity to build a larger pot if your opponent was bluffing.

#### 【Quiz 60】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♥ 7♠ 7♦
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ② Check
> **Explanation:** This is similar to Quiz 52. Your hand is A-high and has not hit the flop. On a paired board, fold equity is low, so making a bluff C-bet with such a low-equity hand is not advisable. Your opponent will likely call with Qx, pocket pairs, or A-high. From a GTO perspective, checking and giving up the pot is the least costly play. While the situation might change if an A or K falls on the turn, checking is the correct play on the flop.

### 3-2: Strategy on Monotone Boards

A monotone board (e.g., Q♠ 8♠ 3♠) is a special type of board that can be considered the ultimate wet board. All three cards on the flop are of the same suit, making a flush highly probable. The biggest characteristic of this board is that the pre-flop aggressor's range advantage is almost completely neutralized. This is because players who call with a wide range, such as the BB, have many suited hands and are more likely to have completed a flush on the flop than the pre-flop aggressor.

Due to this dramatic shift in range interaction, GTO adopts an extremely cautious strategy on monotone boards:
- **Extremely high checking frequency:** The pre-flop aggressor chooses to check with most of their range, regardless of position. This is to avoid the risk of the opponent having a flush and to control the pot.
- **Polarized and cautious betting:** When betting, the range is highly polarized to "nut-level hands" and "bluffs with blockers." Nut-level hands include nut flushes or sets + nut flush draws. For bluffs, hands that block the nut flush (e.g., holding the A♠) are optimal.
- **Frequent use of small bet sizes:** Even when betting, smaller bet sizes (e.g., 25%-33% of the pot) are preferred, not so much to apply pressure, but to gather information or keep the pot small.

A monotone board is a dangerous territory where careless betting can be fatal. In this section, you will learn GTO's cautious and precise navigation techniques to avoid disaster.

#### 【Quiz 71】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♠ Q♠ 7♠
- **Action:** The BB checks. What is your optimal action?
   ① Bet 66% of the pot with high frequency
   ② Check with high frequency
   ③ Bet 33% of the pot with high frequency

> **Answer:** ② Check with high frequency
> **Explanation:** This is a typical monotone board. The pre-flop aggressor, the BTN, chooses to check with most of their range (over 80% according to GTO solvers). This is because the BB's wide calling range contains many suited hands with spades, making it highly likely they have completed a flush or have a strong draw on the flop. If you C-bet carelessly here, you will face a check-raise and be forced into a very difficult decision. Checking to control the pot is the basic GTO strategy.

#### 【Quiz 72】
- **Situation:** 6-max, 100BB. You open to 2.5BB from MP. The BB calls.
- **Flop/Board:** J♥ 8♥ 3♥
- **Action:** The BB checks. Your hand is A♥ K♠. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** Your hand is A-high but has a blocker to the nut flush draw (A♥). This is a prime candidate for a bluff bet on a monotone board. By holding the A♥, you eliminate the possibility of your opponent having the nut flush. In GTO, with such strong blocker hands, you make a small bet to make your opponent's pairs and weak draws fold. While checking is an option, betting creates an opportunity to win the pot.

#### 【Quiz 73】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** T♣ 6♣ 2♣
- **Action:** The BB checks. Your hand is A♠ A♦. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** Your hand is an overpair, but you hold no clubs. Betting with such a hand on a monotone board is very dangerous. You will likely be called by your opponent's flushes or drawing hands, and the situation will likely worsen on later streets. In GTO, you check almost 100% of the time with overpairs that do not contain the flush suit. Checking to control the pot and aim for showdown is wise.

#### 【Quiz 74】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 9♦ 7♦ 4♦
- **Action:** The BB checks. Your hand is 9♥ 9♠ (top set). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (75% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** You have a strong hand, top set, but the board is monotone. In such a situation, making a large bet will only be called by flushes or strong drawing hands. In GTO, with strong but vulnerable hands like sets, you sometimes choose a small bet. A small bet allows you to extract value from your opponent's weak pairs and hands with one diamond, while controlling the pot. Checking and giving your opponent a free card is not necessarily bad, but a small bet is also a valid option.

#### 【Quiz 75】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the CO. The BB calls.
- **Flop/Board:** A♠ K♠ Q♠
- **Action:** The BB checks. Your hand is J♠ T♠ (straight flush). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (100% pot)

> **Answer:** ② Check
> **Explanation:** You have flopped the nuts of nuts, a straight flush. However, this board is extremely dangerous, and if you bet, your opponent will fold almost all hands unless they have a flush or hold J♠ or T♠. In GTO, in such a situation, you intentionally choose to check and try to induce a bluff from your opponent or let them pick up some hand on the turn to extract value (slow play). This is a typical example where betting would not extract value.

#### 【Quiz 76】
- **Situation:** 6-max, 100BB. You open to 3BB from the SB. The BB calls.
- **Flop/Board:** 8♣ 5♣ 2♣
- **Action:** You check. The BB then bets 50% of the pot.
- **Your hand:** A♣ K♦ (blocker to the nut flush draw)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You checked from OOP and are now facing your opponent's bet. Your hand is A-high but holds the nut blocker (A♣). This is an excellent opportunity to make a check-raise as a semi-bluff. By check-raising, you can make many of your opponent's bluffs and weak pairs fold. If your opponent calls, you can complete the nut flush on the turn if a club falls. While calling is possible, check-raising to seize the initiative is a more aggressive and higher expected value play.

#### 【Quiz 77】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** Q♥ J♥ T♥
- **Action:** The BB checks. Your hand is A♠ K♠ (nut straight). What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You have flopped the nut straight, but the board is monotone. Since your hand contains no hearts, you do not block the possibility of your opponent having a flush at all. If you bet in such a situation, your opponent will only call with a flush or a stronger draw like A♥ or K♥. In GTO, with such a vulnerable nut hand, you choose to check to prioritize pot control. It is wise to wait for the board to improve on the turn, such as pairing.

#### 【Quiz 78】
- **Situation:** 6-max, 100BB. You open to 2.2BB from UTG. MP calls.
- **Flop/Board:** 6♠ 5♠ 4♠
- **Action:** You are OOP. Your hand is 7♦ 7♣ (overpair). What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ② Check
> **Explanation:** This is a tight range battle (UTG vs. MP) where you are OOP and facing a monotone board. Your overpair 77 would be a strong hand if it contained a spade, but it is very vulnerable on this board. If you bet, you are likely to be beaten by your opponent's flushes, sets, or straights, and even if they have a draw, your equity is 50/50. In GTO, you choose to check almost 100% of the time in such situations and react to your opponent's action. In most cases, this will lead to a check/fold.

#### 【Quiz 79】
- **Situation:** 9-max, 100BB. You are in the BB. The BTN opens to 2.5BB, and you call.
- **Flop/Board:** K♦ 8♦ 3♦
- **Action:** You check. The BTN C-bets 33% of the pot.
- **Your hand:** A♦ 2♦ (nut flush)
- **What is your optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You have flopped the nut flush. Your opponent C-bet despite the monotone board. This suggests they might have a strong blocker like K♦, a set, or a complete bluff. In any case, your nut flush is invincible. In such a situation, slow-playing (calling) is an option, but check-raising to build a larger pot and extract maximum value from your opponent is the highest expected value play. If they are bluffing, you win a large pot, and if they have a weak flush or a set, you can extract more chips.

#### 【Quiz 80】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** T♣ 9♣ 8♣
- **Action:** The BB checks. Your hand is A♠ Q♠. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ② Check
> **Explanation:** Your hand is A-high and has no connection to the board. You also do not hold any clubs, so you have no blocker effect. Making a bluff C-bet with such a low-equity hand on a monotone board is reckless. Your opponent has many club hands and pairs, and can easily call or raise your bet. In GTO, the correct play for such a hand is to simply check and give up the pot (check/fold).

### 3-3: Flop Strategy in 3-Bet Pots

In 3-bet pots, the SPR (Stack-to-Pot Ratio) is lower, meaning a single action on the flop can directly impact the outcome of the hand. While the basic principles are similar to single-raised pots, greater caution is required. The 3-bettor usually has a range advantage, but this advantage can waver depending on the board texture. For example, on dry A-high or K-high boards, C-bets are still made with high frequency, but on middle-connected boards, checking frequency increases. Also, due to the low SPR, hands like top pair become easier to commit to the pot, but you face more difficult decisions against your opponent's raises.

#### 【Quiz 81】
- **Situation:** 100BB stacks. You raise from the BTN, the SB 3-bets, and you call. The flop is A♥ 8♦ 3♣.
- **The SB C-bets 33% of the pot. Your hand is A♠ T♠. What is the optimal action?**
   ① Call
   ② Fold
   ③ Raise
> **Answer:** ① Call
> **Explanation:** In a 3-bet pot, the SPR is low, making top pair a very valuable hand. Raising against your opponent's C-bet would only be called by their stronger Ax hands (AK, AQ) or sets, isolating yourself. Folding is clearly an over-fold. Calling to beat your opponent's bluffs (KQ, KJs, etc.) and see their action on later streets is optimal.

#### 【Quiz 82】
- **Situation:** 100BB stacks. You raise from MP, the BB 3-bets, and you call. The flop is T♠ 9♦ 8♣.
- **The BB checks. What is your action?**
   ① Check
   ② Bet
   ③ Raise
> **Answer:** ① Check
> **Explanation:** This board is very favorable to your range as the caller of the 3-bet (TT, 99, 88, JTs, etc.). However, your opponent also understands the danger of this board, so their check could be a trap (AA, KK, etc.). In GTO, checking back to control the pot and not give your opponent the initiative is recommended in such situations. Betting risks facing a check-raise.

#### 【Quiz 83】
- **Situation:** 100BB stacks. You raise from the BTN, the SB 3-bets, and you call. The flop is K♥ T♥ 5♠.
- **The SB C-bets 66% of the pot. Your hand is A♥ J♥ (nut flush draw). What is the optimal action?**
   ① Call
   ② Fold
   ③ Raise
> **Answer:** ③ Raise
> **Explanation:** You have a nut flush draw, which has very high equity. Just calling against your opponent's large bet would miss an opportunity. By raising (semi-bluffing), you can put pressure on many of your opponent's hands (weak Kx, pocket pairs, bluffs) and make them fold. If called, you still have the strongest draw to make the nuts. Playing aggressively to build a larger pot is the GTO play.

#### 【Quiz 84】
- **Situation:** Mid-stage of a tournament with 40BB stacks. You raise from the CO, the BTN 3-bets, and you call. The flop is Q♣ 7♠ 4♦.
- **The BTN C-bets 33% of the pot. Your hand is 8♠ 8♣. What is the optimal action?**
   ① Call
   ② Fold
   ③ Raise
> **Answer:** ① Call
> **Explanation:** With shallow stacks (40BB), the SPR is very low. Your pocket pair 88 is strong enough to beat your opponent's overcard bluffs (AK, AJ, etc.) and functions as a bluff catcher. Raising here would make your opponent's bluffs fold, and you would only be called by stronger hands (99-AA, AQ). Calling to see the turn is optimal from a pot control perspective.

#### 【Quiz 85】
- **Situation:** 100BB stacks. You raise from the BTN, the BB 3-bets, and you call. The flop is A♠ K♦ Q♣.
- **The BB checks. What is your action?**
   ① Check
   ② Bet
   ③ Small bet
> **Answer:** ② Bet
> **Explanation:** This board is very dry and connects well with broadway hands (JT, T9s, etc.) in the BTN's calling range, more so than the BB's 3-betting range. If the BB checks, it often means they are giving up or trying to control the pot with a weak showdown hand. By betting, you can make these weak hands fold and steal the pot.

#### 【Quiz 86】
- **Situation:** 100BB stacks. You raise from MP, the SB 3-bets, and you call. The flop is 6♠ 5♦ 4♠.
- **The SB checks. Your hand is 7♠ 7♣. What is the optimal action?**
   ① Bet
   ② Check
   ③ Raise
> **Answer:** ① Bet
> **Explanation:** This board is favorable to your range as the caller of the 3-bet (middle pairs, suited connectors) rather than the SB's 3-betting range (centered on high cards). If your opponent checks, it is likely a sign of weakness. Your overpair 77 is an optimal hand to bet for value and protection. You extract value from your opponent's overcards (AK, AQ, etc.) and apply pressure to prevent draws from completing.

#### 【Quiz 87】
- **Situation:** 100BB stacks. You raise from the BTN, the BB 3-bets, and you call. The flop is J♥ 8♥ 3♠.
- **The BB C-bets 50% of the pot. Your hand is A♥ T♥ (nut flush draw). What is the optimal action?**
   ① Call
   ② Fold
   ③ Raise
> **Answer:** ① Call
> **Explanation:** You have a nut flush draw, but your opponent is the 3-bettor, and their range is strong. Raising here risks unnecessarily inflating the pot against your opponent's strong hands (overpairs, sets). By calling, you can chase your draw with good pot odds and maintain flexibility to make decisions after seeing your opponent's action on the turn. While raising is an option, calling is a more standard and risk-managed play.

#### 【Quiz 88】
- **Situation:** 100BB stacks. You raise from the CO, the SB 3-bets, and you call. The flop is K♠ K♦ 9♠.
- **The SB checks. Your hand is A♠ T♠ (nut flush draw). What is the optimal action?**
   ① Bet
   ② Check
   ③ Raise
> **Answer:** ① Bet
> **Explanation:** Your opponent is the 3-bettor, yet they checked on a paired board. This suggests they are unlikely to hold a K. Your nut flush draw is an excellent opportunity to bet as a semi-bluff. By betting, you can make your opponent's overpairs (QQ, JJ, etc.) fold. If called, you still have the strongest draw. Checking is too passive.

#### 【Quiz 89】
- **Situation:** 100BB stacks. You raise from MP, the BB 3-bets, and you call. The flop is A♠ 7♣ 2♦.
- **The BB C-bets 33% of the pot. Your hand is 8♠ 8♣. What is the optimal action?**
   ① Call
   ② Fold
   ③ Raise
> **Answer:** ① Call
> **Explanation:** On an A-high board in a 3-bet pot, the 3-bettor will C-bet with a very high frequency. Your pocket pair 88 beats many of your opponent's bluff hands (KQ, KJ, QJs, etc.). This is a typical bluff catcher, and calling to profit from your opponent's bluffs is the GTO play. Folding here would be over-folding and getting exploited.

#### 【Quiz 90】
- **Situation:** In a 3-bet pot, what is the most important consideration for flop strategy compared to a single-raised pot?
   ① Increased importance of position
   ② Impact of lower SPR (Stack-to-Pot Ratio)
   ③ Increased bluffing frequency
> **Answer:** ② Impact of lower SPR (Stack-to-Pot Ratio)
> **Explanation:** In a 3-bet pot, the pot is larger pre-flop, resulting in a significantly lower SPR. This makes hands like top pair easier to commit to the pot, and decisions leading to all-ins become quicker. Constantly being aware of this low SPR and making cautious decisions regarding pot control and commitment is key to 3-bet pot strategy.

---

# Final Chapter: Comprehensive Drills

Welcome to the final chapter of "GTO Flop Strategy Drill 100." In the previous three chapters, you have learned GTO flop strategies for various board textures such as dry, wet, paired, and monotone. In this final chapter, you will integrate this knowledge and test your understanding in a more practical setting.

The following 10 questions randomly include all the elements you have learned in the previous chapters. The moment the flop is revealed, first accurately determine "what type of board this is," then consider position and the interaction of ranges with your opponent to derive the optimal action.

By the time you finish all these comprehensive problems, you should have built a solid strategic foundation that allows you to confidently respond to any flop. Now, let's begin your final challenge.

#### 【Quiz 91】
- **Situation:** 6-max, 100BB. You are in the BB. The BTN opens to 2.5BB, and you call.
- **Flop/Board:** K♠ 2♦ 2♣
- **Action:** You check, and the BTN C-bets 33% of the pot.
- **Your hand:** A♠ 5♠
- **What is the optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ② Call
> **Explanation:** This is a K-high paired board. The pre-flop aggressor, the BTN, will C-bet with a relatively wide range on such a board. Your hand is A-high and currently beats many of your opponent's bluff hands. While the opponent's bluffing frequency is not as high as on a dry board due to it being a paired board, it is still significant. Your hand is not strong enough to check-raise, and folding would be over-folding against your opponent's bluffs. Calling to catch your opponent's bluffs and see the action on later streets is the most balanced play.

#### 【Quiz 92】
- **Situation:** 9-max, 100BB. You open to 2.2BB from MP. The BB calls.
- **Flop/Board:** T♥ 9♥ 8♠
- **Action:** You are OOP. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You are OOP and facing a very wet board. This board is very favorable to the BB's calling range (J7s, QJs, many suited hands with hearts, etc.). Your hand AK has a gutshot straight draw (Q) and overcards, but it is too vulnerable to bet from OOP. If you bet, you will likely be called by many draws and made hands, and you risk being check-raised. In GTO, checking is the basic strategy to control the pot in such situations. If your opponent bets, you decide whether to call based on pot odds.

#### 【Quiz 93】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** A♦ 7♠ 3♣
- **Action:** The BB checks. Your hand is 8♠ 8♣. What is your optimal action?
   ① Bet (33% pot)
   ② Check
   ③ Bet (66% pot)

> **Answer:** ① Bet (33% pot)
> **Explanation:** This is an A-high dry board, which is very favorable to the BTN's range. In GTO, a small C-bet is made with almost 100% of the range on such a board. Your hand 88 is a middle pocket pair that can extract value from many of your opponent's hands (K-high, Q-high, weak pairs, gutshots, etc.) and also provides protection. There is no reason to check. A large bet is also unnecessary; a small bet is most effective for disguising your range.

#### 【Quiz 94】
- **Situation:** 9-max, 100BB. You are in the BB. UTG opens to 2.2BB, and you call.
- **Flop/Board:** Q♠ J♠ T♠
- **Action:** You check, and UTG C-bets 75% of the pot.
- **Your hand:** A♠ 2♠ (nut flush)
- **What is the optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** You have flopped the nut flush. Your opponent, from a tight UTG range, made a large C-bet on a monotone board. This suggests they have a very strong hand (a set with A♠ or K♠, or a bluff). Your hand is the nuts, and there is no need to slow play in this situation. Check-raising to extract maximum value from your opponent's strong hands and build a larger pot is optimal. Calling risks missing out on value if your opponent was bluffing.

#### 【Quiz 95】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the CO. The BTN calls.
- **Flop/Board:** K♥ 9♦ 4♣
- **Action:** You are OOP. Your hand is A♠ K♣ (top pair, top kicker). What is the optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (66% pot)
> **Explanation:** This is a CO vs. BTN situation, where both ranges are relatively strong. You are OOP, but a K-high dry board is advantageous for your range. Top pair, top kicker is a clear value hand, and you should bet to extract value. A medium to large size (50%-75%) is recommended to get calls from your opponent's weak Kx, pocket pairs, and draws. Checking would give your opponent a free card and lose the initiative.

#### 【Quiz 96】
- **Situation:** 9-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** 8♦ 7♣ 6♦
- **Action:** The BB checks. Your hand is A♠ K♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** This board is very wet, with many straights and flush draws. Your hand AK is currently just A-high and has low equity. If you make a bluff C-bet on such a board, your opponent will call with many draws and pairs, resulting in a low success rate. In GTO, it is wise to choose to check with such low-equity hands and give up participation in the pot. Check and decide after seeing the cards on later streets.

#### 【Quiz 97】
- **Situation:** 6-max, 100BB. You are in the BB. MP opens to 2.5BB, and you call.
- **Flop/Board:** A♠ A♣ 5♦
- **Action:** You check, and MP C-bets 33% of the pot.
- **Your hand:** 6♠ 5♠ (bottom pair)
- **What is the optimal choice?**
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** This is a tricky situation on an A-high paired board. Your opponent will C-bet with high frequency. Your hand is bottom pair, but it is an excellent candidate for a check-raise as a semi-bluff. This is because your hand does not block many of your opponent's bluff hands (K-high, Q-high, etc.), and you only lose if your opponent has Ax. By check-raising, you can make many of your opponent's bluffs fold and win the pot. Even if your opponent has Ax, you might have backdoor flush or straight draws, so your equity is not zero.

#### 【Quiz 98】
- **Situation:** 9-max, 100BB. You open to 2.2BB from UTG. The BB calls.
- **Flop/Board:** 5♥ 4♥ 3♠
- **Action:** You are OOP. Your hand is T♠ T♣. What is your optimal action?
   ① Bet (66% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ② Check
> **Explanation:** You are OOP and facing a very connected wet board. Your overpair TT seems strong, but it is very vulnerable on this board. The BB's wide calling range contains many hands that have completed straights, two pairs, or combo draws. If you bet, you will only be called by stronger hands, and you risk being check-raised. In GTO, with overpairs on such dangerous boards, you choose to check with high frequency to prioritize pot control.

#### 【Quiz 99】
- **Situation:** 6-max, 100BB. You open to 2.5BB from the BTN. The BB calls.
- **Flop/Board:** K♦ Q♣ J♠
- **Action:** The BB checks. Your hand is A♠ 2♠. What is your optimal action?
   ① Bet (75% pot)
   ② Check
   ③ Bet (33% pot)

> **Answer:** ① Bet (75% pot)
> **Explanation:** This board has three broadway cards and is very favorable to the BTN's range (range advantage). Your hand is just A-high, but on such a board, an aggressive betting strategy across your entire range is effective. Making a large bet can put maximum pressure on any weak pairs or draws your opponent might have. Although your hand does not block the nut straight (AT), a bluff bet is still very effective on this board.

#### 【Quiz 100】
- **Situation:** 9-max, 100BB. You are in the BB. The CO opens to 2.2BB, and you call.
- **Flop/Board:** 9♠ 9♥ 9♣
- **Action:** You check, and the CO C-bets 50% of the pot.
- **Your hand:** A♠ K♠. What is the optimal action?
   ① Fold
   ② Call
   ③ Check-raise

> **Answer:** ③ Check-raise
> **Explanation:** This is an extremely special trips board. Unless your opponent has a 9 (quads) or has made a full house with a pocket pair, they also have high cards like you. Your opponent's C-bet is almost certainly a bluff or a thin value bet. Your A-high beats many of your opponent's bluff hands. In such a situation, not only calling but also check-raising as a bluff is a very powerful play. Your opponent will be forced to fold most hands unless they have a full house or quads. Use your A-high to make your opponent fold.

---

# Conclusion

Thank you for completing the "GTO Flop Strategy Drill 100."

Through these 100 drills, you should have gained insight into how GTO (Game Theory Optimal Strategy) interprets flop textures and constructs strategies.

- **Dry Boards:** Why are small C-bets with high frequency effective?
- **Wet Boards:** Why is it necessary to increase bet sizes and play with a more cautious range?
- **Paired and Monotone Boards:** Why are completely different and special strategies required than usual?

Understanding each of these "whys" and being able to articulate the reasoning behind your decisions is the greatest achievement of this book. You are no longer a player who blindly chooses actions on the flop. You now know the "approach to the optimal solution" based on the powerful compass of GTO for any board.

Of course, learning poker is endless. GTO is merely an "equilibrium strategy," and in practice, its true value is realized when combined with an "exploitative strategy" that targets your opponent's weaknesses. However, even exploitation only makes sense when it is built upon the unshakeable foundation of GTO.

Please put the knowledge you have gained from this book into practice and make it your own. And if you find new questions or challenges, the other drills in this series should be able to support your further growth.

---

Thank you for reading all the way to the end.

The Nanapoke drills are designed to **train practical thinking and decision-making skills** by emphasizing "solving" over "reading."

Poker is not just a game; it is "decision-making training" that applies to business and life.
I will continue to contribute to your learning through practical, specialized educational materials and articles.

👉 Get the latest updates on [Twitter (@7poke_poker)](https://twitter.com/7poke_poker)
👉 See other books on my [Kindle Publishing Page](https://www.amazon.co.jp/s?i=digital-text&rh=p_27%3A%E3%83%8A%E3%83%8A%E3%83%9D%E3%83%9D%E3%82%B1)

I look forward to seeing you in the next drill or article!
