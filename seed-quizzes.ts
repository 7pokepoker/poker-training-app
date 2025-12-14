/**
 * クイズデータのシードスクリプト
 * 実行: npx tsx server/seed-quizzes.ts
 */
import { drizzle } from "drizzle-orm/mysql2";
import { quizzes, sections } from "../drizzle/schema";
import dotenv from "dotenv";

dotenv.config();

const sampleQuizzes = [
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BTN",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはBTN。あなたがレイズ。SBが3ベット。",
    heroHand: "A♥Q♥",
    options: JSON.stringify([
      { id: 1, text: "4ベット" },
      { id: 2, text: "コール" },
    ]),
    correctOptionId: 2,
    explanation: "AQsは非常に強いハンドですが、相手のSBからの3ベットに対して、常に4ベットする必要はありません。コールすることで、あなたはIPの利点を活かしてポストフロップを戦うことができます。4ベットとコールをバランス良く使い分けることが、相手にあなたのハンドを読まれにくくする上で重要です。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BB",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはBB。UTGがレイズ。MPがコール。",
    heroHand: "7♠7♣",
    options: JSON.stringify([
      { id: 1, text: "3ベット (スクイーズ)" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 2,
    explanation: "UTGのオープンとMPのコールが入っているため、相手のレンジは比較的強いことが予想されます。あなたの77でスクイーズを仕掛けるのはリスクが高いです。あなたはBBにおり、ポットオッズが非常に良いため、コールしてフロップでセットを狙うのが最も期待値の高いプレイです。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BTN",
    situationText: "ハイローラー、スタック100BB。あなたはBTN。COのプレイヤーがレイズ。",
    heroHand: "A♠5♠",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 1,
    explanation: "COのオープンレンジは比較的広いです。あなたはBTNという絶好のポジションにいます。A5sは、3ベット（ブラフ）を仕掛けるのに最適なハンドです。Aのブロッカー効果があり、スーテッドであるためポストフロップのプレイアビリティも高いです。相手の多くのハンドをフォールドさせることができ、コールされてもIPから有利に戦えます。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BB",
    situationText: "ハイローラー、スタック100BB。あなたはBB。BTNのアグレッシブなプレイヤーがレイズ。",
    heroHand: "K♥T♠",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
    ]),
    correctOptionId: 1,
    explanation: "BTNのアグレッシブなプレイヤーは非常に広いレンジでスティールしてきます。あなたのKToは、そのレンジに対して十分に強く、バリューのための3ベット候補となります。コールするだけでは受け身になり、相手に主導権を握られたままになります。3ベットで反撃しましょう。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "hard" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BTN",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはBTN。UTGが3BBにオープン、MPがコール。",
    heroHand: "A♣K♣",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 1,
    explanation: "AKは最強のハンドの一つです。UTGのオープンとMPのコールに対して、3ベットでバリューを取るべきです。あなたのハンドはこの状況で十分に強く、より多くのチップを獲得する機会です。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "easy" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "SB",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはSB。BTNがレイズ。",
    heroHand: "Q♠Q♦",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 1,
    explanation: "QQはプレミアムハンドです。BTNのレイズに対して、3ベットでバリューを取るべきです。このハンドはほぼすべての状況で3ベットの価値があります。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "CO",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはCO。BTNがレイズ。",
    heroHand: "J♠J♦",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 1,
    explanation: "JJはミドルペアです。BTNのレイズに対して、3ベットでバリューを取るべきです。BTNのレンジはCOからのレイズに対して比較的広いため、JJは十分に強いハンドです。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "medium" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "MP",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはMP。UTGがレイズ。",
    heroHand: "T♠T♦",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 2,
    explanation: "TTはミドルペアですが、UTGのレイズに対してはコールが妥当です。UTGのレンジは比較的強く、3ベットするにはTTはやや弱いです。コールしてフロップを見ましょう。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "hard" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "BB",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはBB。BTNがレイズ、SBがコール。",
    heroHand: "9♠9♦",
    options: JSON.stringify([
      { id: 1, text: "3ベット" },
      { id: 2, text: "コール" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 2,
    explanation: "99はミドルペアですが、BTNのレイズとSBのコールが入っているため、3ベットは危険です。コールしてフロップを見るのが妥当です。セットを狙いましょう。",
  },
  {
    sectionId: 1,
    category: "3ベット/4ベットの応酬",
    difficulty: "easy" as const,
    stackDepth: 100,
    numPlayers: 9,
    heroPosition: "UTG",
    situationText: "ハイローラー、9人テーブル、スタック100BB。あなたはUTG。",
    heroHand: "A♠A♦",
    options: JSON.stringify([
      { id: 1, text: "レイズ" },
      { id: 2, text: "リンプ" },
      { id: 3, text: "フォールド" },
    ]),
    correctOptionId: 1,
    explanation: "AAはポーカーで最強のハンドです。常にレイズするべきです。リンプやフォールドは選択肢にはなりません。",
  },
];

async function seedQuizzes() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }

    const db = drizzle(process.env.DATABASE_URL);

    // セクションを先に作成
    const sectionResult = await db.insert(sections).values({
      title: "第1章：プリフロップ戦略",
      description: "プリフロップの3ベット/4ベット戦略を学びます",
      order: 1,
    });

    console.log("✅ Section created");

    // クイズを投入
    await db.insert(quizzes).values(sampleQuizzes as any);
    console.log(`✅ ${sampleQuizzes.length} quizzes inserted successfully!`);
  } catch (error) {
    console.error("❌ Error seeding quizzes:", error);
    process.exit(1);
  }
}

seedQuizzes();
