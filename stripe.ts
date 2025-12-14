/**
 * Stripe決済関連のtRPCルーター
 */
import { router, publicProcedure, protectedProcedure } from "../_core/trpc";
import { z } from "zod";
import Stripe from "stripe";
import { getAllPlans, getUserSubscription, createSubscription, validateInvitationCode, useInvitationCode, getPlanById, getAllInvitationCodes, deactivateInvitationCode, getInvitationCodeUsage, createInvitationCode, cancelSubscription } from "../db";
import { InsertSubscription, InsertInvitationCode } from "../../drizzle/schema";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export const stripeRouter = router({
  // プラン一覧取得
  listPlans: publicProcedure.query(async () => {
    const plans = await getAllPlans();
    return plans.map(plan => ({
      id: plan.id,
      name: plan.name,
      priceJpy: plan.priceJpy,
      description: plan.description,
      quizLimit: plan.quizLimit,
    }));
  }),

  // 現在のサブスクリプション取得
  getCurrentSubscription: protectedProcedure.query(async ({ ctx }) => {
    const subscription = await getUserSubscription(ctx.user.id);
    if (!subscription) {
      return null;
    }

    const plan = await getPlanById(subscription.planId);
    return {
      id: subscription.id,
      planId: subscription.planId,
      planName: plan?.name,
      planPrice: plan?.priceJpy,
      status: subscription.status,
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,
      stripeSubscriptionId: subscription.stripeSubscriptionId,
    };
  }),

  // Checkoutセッション作成
  createCheckoutSession: protectedProcedure
    .input(z.object({
      planId: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const plan = await getPlanById(input.planId);
        if (!plan) {
          throw new Error("Plan not found");
        }

        const session = await stripe.checkout.sessions.create({
          payment_method_types: ["card"],
          line_items: [
            {
              price_data: {
                currency: "jpy",
                product_data: {
                  name: plan.name,
                  description: plan.description || "",
                },
                unit_amount: plan.priceJpy,
                recurring: {
                  interval: "month",
                  interval_count: 1,
                },
              },
              quantity: 1,
            },
          ],
          mode: "subscription",
          success_url: `${process.env.VITE_FRONTEND_URL || "http://localhost:3000"}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
          cancel_url: `${process.env.VITE_FRONTEND_URL || "http://localhost:3000"}/pricing`,
          customer_email: ctx.user.email || undefined,
          metadata: {
            userId: ctx.user.id.toString(),
            planId: input.planId.toString(),
          },
        });

        return { sessionUrl: session.url };
      } catch (error) {
        console.error("[Stripe] Error creating checkout session:", error);
        throw error;
      }
    }),

  // 招待コード検証
  validateCode: publicProcedure
    .input(z.object({
      code: z.string(),
    }))
    .query(async ({ input }) => {
      try {
        const result = await validateInvitationCode(input.code);
        if (result.valid && result.code) {
          const plan = await getPlanById(result.code.planId);
          return {
            valid: true,
            planName: plan?.name || "",
            trialDays: result.code.trialDays,
            reason: undefined,
          };
        }
        return { valid: false, reason: result.reason || "Invalid code", planName: "", trialDays: 0 };
      } catch (error) {
        console.error("[Stripe] Error validating code:", error);
        return { valid: false, reason: "Validation failed", planName: "", trialDays: 0 };
      }
    }),

  // 招待コード使用
  redeemCode: protectedProcedure
    .input(z.object({
      code: z.string(),
    }))
    .mutation(async ({ ctx, input }) => {
      try {
        const result = await validateInvitationCode(input.code);
        if (!result.valid || !result.code) {
          throw new Error(result.reason || "Invalid code");
        }

        const plan = await getPlanById(result.code.planId);
        if (!plan) {
          throw new Error("Plan not found");
        }

        // トライアルサブスクリプション作成
        const trialEndDate = new Date();
        trialEndDate.setDate(trialEndDate.getDate() + result.code.trialDays);

        const subscription: InsertSubscription = {
          userId: ctx.user.id,
          planId: result.code.planId,
          status: "active",
          currentPeriodStart: new Date(),
          currentPeriodEnd: trialEndDate,
          stripeSubscriptionId: `trial_${ctx.user.id}_${Date.now()}`,
          stripeCustomerId: "",
        };

        await createSubscription(subscription);

        // 招待コード使用を記録
        await useInvitationCode(result.code.id, ctx.user.id);

        return { success: true, planName: plan.name };
      } catch (error) {
        console.error("[Stripe] Error redeeming code:", error);
        throw error;
      }
    }),

  // ==================== 招待コード管理（管理者向け） ====================

  // 招待コード一覧取得
  listInvitationCodes: protectedProcedure.query(async ({ ctx }) => {
    // 管理者チェック
    if (ctx.user.role !== "admin") {
      throw new Error("Admin access required");
    }

    return getAllInvitationCodes();
  }),

  // 招待コード生成
  generateInvitationCode: protectedProcedure
    .input(z.object({
      planId: z.number(),
      trialDays: z.number().min(1).max(365).default(7),
      maxUses: z.number().optional(),
      expiresAt: z.date().optional(),
    }))
    .mutation(async ({ ctx, input }) => {
      // 管理者チェック
      if (ctx.user.role !== "admin") {
        throw new Error("Admin access required");
      }

      try {
        // ランダムなコード生成（8文字の大文字英数字）
        const code = Math.random().toString(36).substring(2, 10).toUpperCase();

        await createInvitationCode({
          code,
          planId: input.planId,
          trialDays: input.trialDays,
          maxUses: input.maxUses,
          createdBy: ctx.user.id,
          expiresAt: input.expiresAt,
        });

        return { success: true, code };
      } catch (error) {
        console.error("[Stripe] Error generating invitation code:", error);
        throw error;
      }
    }),

  // 招待コード無効化
  deactivateInvitationCode: protectedProcedure
    .input(z.object({
      codeId: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      // 管理者チェック
      if (ctx.user.role !== "admin") {
        throw new Error("Admin access required");
      }

      try {
        await deactivateInvitationCode(input.codeId);
        return { success: true };
      } catch (error) {
        console.error("[Stripe] Error deactivating invitation code:", error);
        throw error;
      }
    }),

  // 招待コード使用履歴取得
  getInvitationCodeUsage: protectedProcedure
    .input(z.object({
      codeId: z.number(),
    }))
    .query(async ({ ctx, input }) => {
      // 管理者チェック
      if (ctx.user.role !== "admin") {
        throw new Error("Admin access required");
      }

      return getInvitationCodeUsage(input.codeId);
    }),

  // ==================== プラン管理（ユーザー向け） ====================

  // 現在のプラン確認
  getCurrentPlan: protectedProcedure.query(async ({ ctx }) => {
    const subscription = await getUserSubscription(ctx.user.id);
    if (!subscription) {
      return { hasPlan: false };
    }

    const plan = await getPlanById(subscription.planId);
    return {
      hasPlan: true,
      planId: subscription.planId,
      planName: plan?.name,
      planPrice: plan?.priceJpy,
      status: subscription.status,
      currentPeriodStart: subscription.currentPeriodStart,
      currentPeriodEnd: subscription.currentPeriodEnd,
      stripeSubscriptionId: subscription.stripeSubscriptionId,
    };
  }),

  // サブスクリプションキャンセル
  cancelPlan: protectedProcedure
    .input(z.object({
      subscriptionId: z.number(),
    }))
    .mutation(async ({ ctx, input }) => {
      const subscription = await getUserSubscription(ctx.user.id);
      if (!subscription || subscription.id !== input.subscriptionId) {
        throw new Error("Subscription not found");
      }

      try {
        // Stripe側でキャンセル
        if (subscription.stripeSubscriptionId && !subscription.stripeSubscriptionId.startsWith("trial_")) {
          await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);
        }

        // ローカルDBでもキャンセル
        await cancelSubscription(input.subscriptionId);

        return { success: true };
      } catch (error) {
        console.error("[Stripe] Error canceling subscription:", error);
        throw error;
      }
    }),
});
