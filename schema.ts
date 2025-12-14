import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, boolean, json } from "drizzle-orm/mysql-core";

/**
 * ユーザーテーブル - 認証情報を管理
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * プロフィールテーブル - ポーカーネームなどの公開情報を管理
 * ※Googleの実名は表示せず、ユーザーが設定したポーカーネームを使用
 */
export const profiles = mysqlTable("profiles", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  displayName: varchar("displayName", { length: 100 }).notNull().default("Guest Player"),
  twitterId: varchar("twitterId", { length: 50 }),
  avatarUrl: text("avatarUrl"),
  isProfileComplete: boolean("isProfileComplete").default(false).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = typeof profiles.$inferInsert;

/**
 * セクションテーブル - クイズの章立てを管理
 * 例：「第1章：ディープスタック基礎」
 */
export const sections = mysqlTable("sections", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  order: int("order").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Section = typeof sections.$inferSelect;
export type InsertSection = typeof sections.$inferInsert;

/**
 * タグテーブル - クイズのタグを管理
 * 例：「フラッシュドロー」「ポットコントロール」「セミブラフ"
 */
export const tags = mysqlTable("tags", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 50 }).notNull().unique(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Tag = typeof tags.$inferSelect;
export type InsertTag = typeof tags.$inferInsert;

/**
 * クイズテーブル - ポーカークイズのマスターデータ
 */
export const quizzes = mysqlTable("quizzes", {
  id: int("id").autoincrement().primaryKey(),
  sectionId: int("sectionId").notNull(), // セクション（章）
  category: varchar("category", { length: 100 }).notNull(),
  difficulty: mysqlEnum("difficulty", ["easy", "medium", "hard"]).default("medium").notNull(),
  stackDepth: int("stackDepth").notNull().default(100),
  numPlayers: int("numPlayers").notNull().default(9),
  heroPosition: varchar("heroPosition", { length: 10 }).notNull(),
  situationText: text("situationText").notNull(),
  heroHand: varchar("heroHand", { length: 20 }).notNull(),
  options: json("options").notNull(), // [{id: 1, text: "4ベット"}, {id: 2, text: "コール"}]
  correctOptionId: int("correctOptionId").notNull(),
  explanation: text("explanation").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Quiz = typeof quizzes.$inferSelect;
export type InsertQuiz = typeof quizzes.$inferInsert;

/**
 * クイズ・タグ中間テーブル - クイズに複数のタグを付与
 */
export const quizTags = mysqlTable("quizTags", {
  id: int("id").autoincrement().primaryKey(),
  quizId: int("quizId").notNull(),
  tagId: int("tagId").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type QuizTag = typeof quizTags.$inferSelect;
export type InsertQuizTag = typeof quizTags.$inferInsert;

/**
 * 回答履歴テーブル - ユーザーの学習記録
 */
export const userAnswers = mysqlTable("userAnswers", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  quizId: int("quizId").notNull(),
  selectedOptionId: int("selectedOptionId").notNull(),
  isCorrect: boolean("isCorrect").notNull(),
  answeredAt: timestamp("answeredAt").defaultNow().notNull(),
});

export type UserAnswer = typeof userAnswers.$inferSelect;
export type InsertUserAnswer = typeof userAnswers.$inferInsert;

/**
 * プランテーブル - 有料プランの定義
 */
export const plans = mysqlTable("plans", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 100 }).notNull(), // "Basic", "Standard", "Premium"
  priceJpy: int("priceJpy").notNull(), // 980, 2980, 4980
  stripePriceId: varchar("stripePriceId", { length: 100 }).notNull().unique(),
  description: text("description"),
  quizLimit: int("quizLimit").notNull(), // 月間クイズ回数制限
  order: int("order").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Plan = typeof plans.$inferSelect;
export type InsertPlan = typeof plans.$inferInsert;

/**
 * サブスクリプションテーブル - ユーザーのサブスクリプション情報
 */
export const subscriptions = mysqlTable("subscriptions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  planId: int("planId").notNull(),
  stripeSubscriptionId: varchar("stripeSubscriptionId", { length: 100 }).notNull().unique(),
  stripeCustomerId: varchar("stripeCustomerId", { length: 100 }).notNull(),
  status: varchar("status", { length: 50 }).notNull(), // "active", "canceled", "past_due"
  currentPeriodStart: timestamp("currentPeriodStart"),
  currentPeriodEnd: timestamp("currentPeriodEnd"),
  canceledAt: timestamp("canceledAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;

/**
 * 招待コードテーブル - 無料トライアル用の招待コード
 */
export const invitationCodes = mysqlTable("invitationCodes", {
  id: int("id").autoincrement().primaryKey(),
  code: varchar("code", { length: 50 }).notNull().unique(),
  planId: int("planId").notNull(), // どのプランを無料で提供するか
  trialDays: int("trialDays").notNull().default(7), // トライアル期間（日数）
  maxUses: int("maxUses"), // 最大使用回数（nullなら無制限）
  usedCount: int("usedCount").default(0).notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdBy: int("createdBy").notNull(), // 作成者のユーザーID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt"), // コードの有効期限
});

export type InvitationCode = typeof invitationCodes.$inferSelect;
export type InsertInvitationCode = typeof invitationCodes.$inferInsert;

/**
 * 招待コード使用履歴テーブル
 */
export const invitationCodeUsage = mysqlTable("invitationCodeUsage", {
  id: int("id").autoincrement().primaryKey(),
  codeId: int("codeId").notNull(),
  userId: int("userId").notNull(),
  usedAt: timestamp("usedAt").defaultNow().notNull(),
});

export type InvitationCodeUsage = typeof invitationCodeUsage.$inferSelect;
export type InsertInvitationCodeUsage = typeof invitationCodeUsage.$inferInsert;
