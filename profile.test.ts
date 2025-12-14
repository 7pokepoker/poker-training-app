import { describe, expect, it, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// モックユーザー
type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user-123",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

function createUnauthContext(): { ctx: TrpcContext } {
  const ctx: TrpcContext = {
    user: null,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

describe("profile router", () => {
  describe("profile.get", () => {
    it("returns profile for authenticated user", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const profile = await caller.profile.get();

      expect(profile).toBeDefined();
      expect(profile?.userId).toBe(1);
      expect(profile?.displayName).toBeDefined();
    });
  });

  describe("profile.update", () => {
    it("updates profile with valid data", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const updatedProfile = await caller.profile.update({
        displayName: "PokerPro123",
        twitterId: "pokerpro",
      });

      expect(updatedProfile).toBeDefined();
      expect(updatedProfile?.displayName).toBe("PokerPro123");
      expect(updatedProfile?.twitterId).toBe("pokerpro");
      expect(updatedProfile?.isProfileComplete).toBe(true);
    });

    it("updates profile without twitter id", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const updatedProfile = await caller.profile.update({
        displayName: "AnotherPlayer",
        twitterId: null,
      });

      expect(updatedProfile).toBeDefined();
      expect(updatedProfile?.displayName).toBe("AnotherPlayer");
      expect(updatedProfile?.twitterId).toBeNull();
    });
  });

  describe("profile.isComplete", () => {
    it("returns boolean for profile completion status", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const isComplete = await caller.profile.isComplete();

      expect(typeof isComplete).toBe("boolean");
    });
  });
});

describe("quiz router", () => {
  describe("quiz.getToday", () => {
    it("returns array of quizzes for authenticated user", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const quizzes = await caller.quiz.getToday();

      expect(Array.isArray(quizzes)).toBe(true);
      if (quizzes.length > 0) {
        expect(quizzes[0]).toHaveProperty("id");
        expect(quizzes[0]).toHaveProperty("category");
        expect(quizzes[0]).toHaveProperty("heroPosition");
        expect(quizzes[0]).toHaveProperty("heroHand");
        expect(quizzes[0]).toHaveProperty("options");
      }
    });
  });

  describe("quiz.getCategories", () => {
    it("returns array of categories", async () => {
      const { ctx } = createUnauthContext();
      const caller = appRouter.createCaller(ctx);

      const categories = await caller.quiz.getCategories();

      expect(Array.isArray(categories)).toBe(true);
    });
  });

  describe("quiz.getCount", () => {
    it("returns quiz count as number", async () => {
      const { ctx } = createUnauthContext();
      const caller = appRouter.createCaller(ctx);

      const count = await caller.quiz.getCount();

      expect(typeof count).toBe("number");
      expect(count).toBeGreaterThanOrEqual(0);
    });
  });
});

describe("answer router", () => {
  describe("answer.getStats", () => {
    it("returns stats object for authenticated user", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const stats = await caller.answer.getStats();

      expect(stats).toHaveProperty("totalAnswered");
      expect(stats).toHaveProperty("correctCount");
      expect(stats).toHaveProperty("accuracy");
      expect(stats).toHaveProperty("todayCount");
      expect(stats).toHaveProperty("positionStats");
      expect(typeof stats.totalAnswered).toBe("number");
      expect(typeof stats.accuracy).toBe("number");
    });
  });

  describe("answer.getHistory", () => {
    it("returns array of answer history", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const history = await caller.answer.getHistory({ limit: 10 });

      expect(Array.isArray(history)).toBe(true);
    });
  });
});
