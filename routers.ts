import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import {
  getProfileByUserId,
  updateProfile,
  ensureProfile,
  getTodayQuizzes,
  getRandomQuizzes,
  getQuizById,
  getAllCategories,
  getQuizCount,
  recordAnswer,
  getUserStats,
  getUserAnswerHistory,
  getStatsByPosition,
  getTodayAnswerCount,
  getAllSections,
  getStatsBySection,
  getStatsByDifficulty,
} from "./db";
import { stripeRouter } from "./routers/stripe";

export const appRouter = router({
  system: systemRouter,
  stripe: stripeRouter,
  
  // 認証関連
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // プロフィール関連
  profile: router({
    // 自分のプロフィールを取得
    get: protectedProcedure.query(async ({ ctx }) => {
      const profile = await ensureProfile(ctx.user.id);
      return profile;
    }),

    // プロフィールを更新
    update: protectedProcedure
      .input(z.object({
        displayName: z.string().min(1).max(100),
        twitterId: z.string().max(50).optional().nullable(),
      }))
      .mutation(async ({ ctx, input }) => {
        const profile = await updateProfile(ctx.user.id, {
          displayName: input.displayName,
          twitterId: input.twitterId ?? null,
          isProfileComplete: true,
        });
        return profile;
      }),

    // プロフィール設定が完了しているか確認
    isComplete: protectedProcedure.query(async ({ ctx }) => {
      const profile = await getProfileByUserId(ctx.user.id);
      return profile?.isProfileComplete ?? false;
    }),
  }),

  // クイズ関連
  quiz: router({
    // 今日の10問を取得（無料ユーザー向け）
    getToday: protectedProcedure.query(async () => {
      const quizzes = await getTodayQuizzes(10);
      return quizzes.map(q => {
        // optionsがJSON文字列の場合はパースする
        let options = q.options;
        if (typeof options === 'string') {
          options = JSON.parse(options);
        }
        return {
          id: q.id,
          category: q.category,
          stackDepth: q.stackDepth,
          numPlayers: q.numPlayers,
          heroPosition: q.heroPosition,
          situationText: q.situationText,
          heroHand: q.heroHand,
          options: options as Array<{ id: number; text: string }>,
        };
      });
    }),

    // ランダムなクイズを取得（有料ユーザー向け）
    getRandom: protectedProcedure
      .input(z.object({
        limit: z.number().min(1).max(50).default(10),
        category: z.string().optional(),
      }))
      .query(async ({ input }) => {
        const quizzes = await getRandomQuizzes(input.limit, input.category);
        return quizzes.map(q => {
          let options = q.options;
          if (typeof options === 'string') {
            options = JSON.parse(options);
          }
          return {
            id: q.id,
            category: q.category,
            stackDepth: q.stackDepth,
            numPlayers: q.numPlayers,
            heroPosition: q.heroPosition,
            situationText: q.situationText,
            heroHand: q.heroHand,
            options: options as Array<{ id: number; text: string }>,
          };
        });
      }),

    // クイズの詳細を取得（回答後に解説を表示）
    getDetail: protectedProcedure
      .input(z.object({ quizId: z.number() }))
      .query(async ({ input }) => {
        const quiz = await getQuizById(input.quizId);
        if (!quiz) return null;
        let options = quiz.options;
        if (typeof options === 'string') {
          options = JSON.parse(options);
        }
        return {
          id: quiz.id,
          category: quiz.category,
          stackDepth: quiz.stackDepth,
          numPlayers: quiz.numPlayers,
          heroPosition: quiz.heroPosition,
          situationText: quiz.situationText,
          heroHand: quiz.heroHand,
          options: options as Array<{ id: number; text: string }>,
          correctOptionId: quiz.correctOptionId,
          explanation: quiz.explanation,
        };
      }),

    // カテゴリ一覧を取得
    getCategories: publicProcedure.query(async () => {
      return getAllCategories();
    }),

    // セクション一覧を取得
    getSections: publicProcedure.query(async () => {
      return getAllSections();
    }),

    // クイズ総数を取得
    getCount: publicProcedure.query(async () => {
      return getQuizCount();
    }),
  }),

  // 回答・統計関連
  answer: router({
    // 回答を記録
    submit: protectedProcedure
      .input(z.object({
        quizId: z.number(),
        selectedOptionId: z.number(),
      }))
      .mutation(async ({ ctx, input }) => {
        const quiz = await getQuizById(input.quizId);
        if (!quiz) {
          throw new Error("Quiz not found");
        }

        const isCorrect = quiz.correctOptionId === input.selectedOptionId;

        await recordAnswer({
          userId: ctx.user.id,
          quizId: input.quizId,
          selectedOptionId: input.selectedOptionId,
          isCorrect,
        });

        return {
          isCorrect,
          correctOptionId: quiz.correctOptionId,
          explanation: quiz.explanation,
        };
      }),

    // 学習統計を取得
    getStats: protectedProcedure.query(async ({ ctx }) => {
      const stats = await getUserStats(ctx.user.id);
      const positionStats = await getStatsByPosition(ctx.user.id);
      const sectionStats = await getStatsBySection(ctx.user.id);
      const difficultyStats = await getStatsByDifficulty(ctx.user.id);
      const todayCount = await getTodayAnswerCount(ctx.user.id);

      return {
        ...stats,
        todayCount,
        positionStats,
        sectionStats,
        difficultyStats,
      };
    }),

    // 回答履歴を取得
    getHistory: protectedProcedure
      .input(z.object({ limit: z.number().min(1).max(100).default(50) }))
      .query(async ({ ctx, input }) => {
        return getUserAnswerHistory(ctx.user.id, input.limit);
      }),
  }),
});

export type AppRouter = typeof appRouter;
