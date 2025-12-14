/**
 * クイズデータをJSONファイルからインポートするスクリプト
 * 実行: npx tsx server/import-quizzes.ts <JSONファイルパス>
 * 例: npx tsx server/import-quizzes.ts quizzes_chapter2.json
 */
import { drizzle } from "drizzle-orm/mysql2";
import { quizzes, sections } from "../drizzle/schema";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";

dotenv.config();

interface QuizData {
  sectionId: number;
  category: string;
  difficulty: "easy" | "medium" | "hard";
  stackDepth: number;
  numPlayers: number;
  heroPosition: string;
  situationText: string;
  heroHand: string;
  options: Array<{ id: number; text: string }>;
  correctOptionId: number;
  explanation: string;
}

interface ImportData {
  section?: {
    title: string;
    description?: string;
    order: number;
  };
  quizzes: QuizData[];
}

async function importQuizzes() {
  try {
    if (!process.env.DATABASE_URL) {
      throw new Error("DATABASE_URL is not set");
    }

    const args = process.argv.slice(2);
    if (args.length === 0) {
      throw new Error("JSONファイルパスを指定してください\n使用方法: npx tsx server/import-quizzes.ts <JSONファイルパス>");
    }

    const filePath = path.resolve(args[0]);

    // JSONファイルを読み込む
    if (!fs.existsSync(filePath)) {
      throw new Error(`ファイルが見つかりません: ${filePath}`);
    }

    const fileContent = fs.readFileSync(filePath, "utf-8");
    const data: ImportData = JSON.parse(fileContent);

    if (!data.quizzes || data.quizzes.length === 0) {
      throw new Error("JSONファイルに 'quizzes' 配列が含まれていません");
    }

    const db = drizzle(process.env.DATABASE_URL);

    let sectionId: number | undefined;

    // セクションを作成（指定されている場合）
    if (data.section) {
      const sectionResult = await db.insert(sections).values({
        title: data.section.title,
        description: data.section.description || null,
        order: data.section.order,
      });

      console.log(`✅ セクション作成: "${data.section.title}"`);
      // 注: 実際のセクションIDを取得するには、別途クエリが必要な場合があります
      // ここでは、orderから推測します（本来はINSERT後のIDを取得すべき）
    }

    // クイズを投入
    const quizzesToInsert = data.quizzes.map((quiz) => ({
      ...quiz,
      options: JSON.stringify(quiz.options),
    }));

    await db.insert(quizzes).values(quizzesToInsert as any);
    console.log(`✅ ${data.quizzes.length}個のクイズを投入しました`);

    console.log("\n📊 投入されたクイズの詳細:");
    console.log(`- 難易度: ${data.quizzes.map((q) => q.difficulty).join(", ")}`);
    console.log(`- カテゴリ: ${[...new Set(data.quizzes.map((q) => q.category))].join(", ")}`);

    console.log("\n✨ クイズのインポートが完了しました！");
  } catch (error) {
    console.error("❌ エラーが発生しました:", error);
    process.exit(1);
  }
}

importQuizzes();
