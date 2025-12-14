import { eq, and, sql, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, profiles, quizzes, userAnswers, InsertProfile, InsertQuiz, InsertUserAnswer, sections, tags, quizTags, InsertSection, InsertTag, InsertQuizTag, plans, subscriptions, invitationCodes, invitationCodeUsage, InsertPlan, InsertSubscription, InsertInvitationCode, InsertInvitationCodeUsage } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ==================== ユーザー関連 ====================

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ==================== プロフィール関連 ====================

export async function getProfileByUserId(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(profiles).where(eq(profiles.userId, userId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createProfile(data: InsertProfile) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(profiles).values(data);
  return getProfileByUserId(data.userId);
}

export async function updateProfile(userId: number, data: Partial<InsertProfile>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(profiles).set({
    ...data,
    updatedAt: new Date(),
  }).where(eq(profiles.userId, userId));
  
  return getProfileByUserId(userId);
}

export async function ensureProfile(userId: number) {
  const existing = await getProfileByUserId(userId);
  if (existing) return existing;
  
  return createProfile({
    userId,
    displayName: `Player_${userId}`,
    isProfileComplete: false,
  });
}

// ==================== クイズ関連 ====================

export async function getQuizById(quizId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(quizzes).where(eq(quizzes.id, quizId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getTodayQuizzes(limit: number = 10) {
  const db = await getDb();
  if (!db) return [];

  // 今日の日付をシードとして使用し、毎日同じ10問を出題
  const today = new Date().toISOString().split('T')[0];
  const seed = parseInt(today.replace(/-/g, ''), 10);
  
  const result = await db.select().from(quizzes).limit(limit);
  return result;
}

export async function getRandomQuizzes(limit: number = 10, category?: string) {
  const db = await getDb();
  if (!db) return [];

  let query = db.select().from(quizzes);
  
  if (category) {
    query = query.where(eq(quizzes.category, category)) as typeof query;
  }
  
  const result = await query.orderBy(sql`RAND()`).limit(limit);
  return result;
}

export async function getAllCategories() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.selectDistinct({ category: quizzes.category }).from(quizzes);
  return result.map(r => r.category);
}

export async function getQuizCount() {
  const db = await getDb();
  if (!db) return 0;

  const result = await db.select({ count: sql<number>`count(*)` }).from(quizzes);
  return result[0]?.count ?? 0;
}

export async function insertQuiz(data: InsertQuiz) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(quizzes).values(data);
  return result;
}

export async function insertQuizzes(data: InsertQuiz[]) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  if (data.length === 0) return;
  await db.insert(quizzes).values(data);
}

// ==================== 回答履歴関連 ====================

export async function recordAnswer(data: InsertUserAnswer) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(userAnswers).values(data);
}

export async function getUserStats(userId: number) {
  const db = await getDb();
  if (!db) return { totalAnswered: 0, correctCount: 0, accuracy: 0 };

  const result = await db.select({
    totalAnswered: sql<number>`count(*)`,
    correctCount: sql<number>`sum(case when isCorrect = 1 then 1 else 0 end)`,
  }).from(userAnswers).where(eq(userAnswers.userId, userId));

  const stats = result[0];
  const totalAnswered = stats?.totalAnswered ?? 0;
  const correctCount = stats?.correctCount ?? 0;
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  return { totalAnswered, correctCount, accuracy };
}

export async function getUserAnswerHistory(userId: number, limit: number = 50) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    id: userAnswers.id,
    quizId: userAnswers.quizId,
    selectedOptionId: userAnswers.selectedOptionId,
    isCorrect: userAnswers.isCorrect,
    answeredAt: userAnswers.answeredAt,
  }).from(userAnswers)
    .where(eq(userAnswers.userId, userId))
    .orderBy(desc(userAnswers.answeredAt))
    .limit(limit);

  return result;
}

export async function getStatsByPosition(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    position: quizzes.heroPosition,
    totalAnswered: sql<number>`count(*)`,
    correctCount: sql<number>`sum(case when ${userAnswers.isCorrect} = 1 then 1 else 0 end)`,
  }).from(userAnswers)
    .innerJoin(quizzes, eq(userAnswers.quizId, quizzes.id))
    .where(eq(userAnswers.userId, userId))
    .groupBy(quizzes.heroPosition);

  return result.map(r => ({
    position: r.position,
    totalAnswered: r.totalAnswered,
    correctCount: r.correctCount,
    accuracy: r.totalAnswered > 0 ? Math.round((r.correctCount / r.totalAnswered) * 100) : 0,
  }));
}

export async function getTodayAnswerCount(userId: number) {
  const db = await getDb();
  if (!db) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const result = await db.select({
    count: sql<number>`count(*)`,
  }).from(userAnswers)
    .where(and(
      eq(userAnswers.userId, userId),
      sql`${userAnswers.answeredAt} >= ${today}`
    ));

  return result[0]?.count ?? 0;
}

// ==================== セクション関連 ====================

export async function getAllSections() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(sections).orderBy(sections.order);
  return result;
}

export async function getSectionById(sectionId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(sections).where(eq(sections.id, sectionId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function insertSection(data: InsertSection) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(sections).values(data);
  return result;
}

// ==================== タグ関連 ====================

export async function getAllTags() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(tags);
  return result;
}

export async function getTagById(tagId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(tags).where(eq(tags.id, tagId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getTagByName(name: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(tags).where(eq(tags.name, name)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function insertTag(data: InsertTag) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(tags).values(data);
  return result;
}

export async function getQuizTags(quizId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    id: tags.id,
    name: tags.name,
  }).from(quizTags)
    .innerJoin(tags, eq(quizTags.tagId, tags.id))
    .where(eq(quizTags.quizId, quizId));

  return result;
}

export async function attachTagToQuiz(quizId: number, tagId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(quizTags).values({ quizId, tagId });
}

// ==================== セクション別統計 ====================

export async function getStatsBySection(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    sectionId: quizzes.sectionId,
    sectionTitle: sections.title,
    totalAnswered: sql<number>`count(*)`,
    correctCount: sql<number>`sum(case when ${userAnswers.isCorrect} = 1 then 1 else 0 end)`,
  }).from(userAnswers)
    .innerJoin(quizzes, eq(userAnswers.quizId, quizzes.id))
    .innerJoin(sections, eq(quizzes.sectionId, sections.id))
    .where(eq(userAnswers.userId, userId))
    .groupBy(quizzes.sectionId);

  return result.map(r => ({
    sectionId: r.sectionId,
    sectionTitle: r.sectionTitle,
    totalAnswered: r.totalAnswered,
    correctCount: r.correctCount,
    accuracy: r.totalAnswered > 0 ? Math.round((r.correctCount / r.totalAnswered) * 100) : 0,
  }));
}

// ==================== 難易度別統計 ====================

export async function getStatsByDifficulty(userId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    difficulty: quizzes.difficulty,
    totalAnswered: sql<number>`count(*)`,
    correctCount: sql<number>`sum(case when ${userAnswers.isCorrect} = 1 then 1 else 0 end)`,
  }).from(userAnswers)
    .innerJoin(quizzes, eq(userAnswers.quizId, quizzes.id))
    .where(eq(userAnswers.userId, userId))
    .groupBy(quizzes.difficulty);

  return result.map(r => ({
    difficulty: r.difficulty,
    totalAnswered: r.totalAnswered,
    correctCount: r.correctCount,
    accuracy: r.totalAnswered > 0 ? Math.round((r.correctCount / r.totalAnswered) * 100) : 0,
  }));
}


// ==================== プラン関連 ====================

export async function getAllPlans() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select().from(plans).where(eq(plans.isActive, true)).orderBy(plans.order);
  return result;
}

export async function getPlanById(planId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(plans).where(eq(plans.id, planId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function insertPlan(data: InsertPlan) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(plans).values(data);
  return result;
}

// ==================== サブスクリプション関連 ====================

export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select({
    id: subscriptions.id,
    userId: subscriptions.userId,
    planId: subscriptions.planId,
    stripeSubscriptionId: subscriptions.stripeSubscriptionId,
    stripeCustomerId: subscriptions.stripeCustomerId,
    status: subscriptions.status,
    currentPeriodStart: subscriptions.currentPeriodStart,
    currentPeriodEnd: subscriptions.currentPeriodEnd,
    canceledAt: subscriptions.canceledAt,
    planName: plans.name,
    planPrice: plans.priceJpy,
  }).from(subscriptions)
    .innerJoin(plans, eq(subscriptions.planId, plans.id))
    .where(eq(subscriptions.userId, userId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createSubscription(data: InsertSubscription) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(subscriptions).values(data);
}

export async function updateSubscription(subscriptionId: number, updates: Partial<InsertSubscription>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(subscriptions).set(updates).where(eq(subscriptions.id, subscriptionId));
}

export async function getSubscriptionByStripeId(stripeSubscriptionId: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(subscriptions).where(eq(subscriptions.stripeSubscriptionId, stripeSubscriptionId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// ==================== 招待コード関連 ====================

export async function getInvitationCode(code: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db.select().from(invitationCodes).where(eq(invitationCodes.code, code)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function validateInvitationCode(code: string) {
  const db = await getDb();
  if (!db) return { valid: false, reason: "Database not available" };

  const invCode = await getInvitationCode(code);
  if (!invCode) return { valid: false, reason: "Code not found" };
  if (!invCode.isActive) return { valid: false, reason: "Code is inactive" };
  if (invCode.expiresAt && invCode.expiresAt < new Date()) return { valid: false, reason: "Code has expired" };
  if (invCode.maxUses && invCode.usedCount >= invCode.maxUses) return { valid: false, reason: "Code usage limit reached" };

  return { valid: true, code: invCode };
}

export async function useInvitationCode(codeId: number, userId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(invitationCodeUsage).values({ codeId, userId });

  const code = await db.select().from(invitationCodes).where(eq(invitationCodes.id, codeId)).limit(1);
  if (code.length > 0) {
    await db.update(invitationCodes).set({ usedCount: code[0].usedCount + 1 }).where(eq(invitationCodes.id, codeId));
  }
}

export async function createInvitationCode(data: InsertInvitationCode) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.insert(invitationCodes).values(data);
}


// ==================== 招待コード管理（管理者向け） ====================

export async function getAllInvitationCodes() {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    id: invitationCodes.id,
    code: invitationCodes.code,
    planId: invitationCodes.planId,
    trialDays: invitationCodes.trialDays,
    maxUses: invitationCodes.maxUses,
    usedCount: invitationCodes.usedCount,
    isActive: invitationCodes.isActive,
    createdAt: invitationCodes.createdAt,
    expiresAt: invitationCodes.expiresAt,
    planName: plans.name,
    planPrice: plans.priceJpy,
  }).from(invitationCodes)
    .innerJoin(plans, eq(invitationCodes.planId, plans.id))
    .orderBy(desc(invitationCodes.createdAt));

  return result;
}

export async function deactivateInvitationCode(codeId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(invitationCodes).set({ isActive: false }).where(eq(invitationCodes.id, codeId));
}

export async function getInvitationCodeUsage(codeId: number) {
  const db = await getDb();
  if (!db) return [];

  const result = await db.select({
    userId: invitationCodeUsage.userId,
    usedAt: invitationCodeUsage.usedAt,
    userName: users.name,
    userEmail: users.email,
  }).from(invitationCodeUsage)
    .innerJoin(users, eq(invitationCodeUsage.userId, users.id))
    .where(eq(invitationCodeUsage.codeId, codeId))
    .orderBy(desc(invitationCodeUsage.usedAt));

  return result;
}


// ==================== キャンセル機能 ====================

export async function cancelSubscription(subscriptionId: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  await db.update(subscriptions)
    .set({ status: "canceled", canceledAt: new Date() })
    .where(eq(subscriptions.id, subscriptionId));
}
