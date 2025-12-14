/**
 * Stripe Webhook処理
 * /api/stripe/webhook エンドポイントで使用
 */
import Stripe from "stripe";
import { Request, Response } from "express";
import { getDb } from "../db";
import { subscriptions, plans } from "../../drizzle/schema";
import { eq } from "drizzle-orm";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "");

export async function handleStripeWebhook(req: Request, res: Response) {
  const sig = req.headers["stripe-signature"] as string;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || "";

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (error) {
    console.error("[Webhook] Signature verification failed:", error);
    return res.status(400).json({ error: "Webhook signature verification failed" });
  }

  // テストイベントの処理
  if (event.id.startsWith("evt_test_")) {
    console.log("[Webhook] Test event detected, returning verification response");
    return res.json({ verified: true });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case "customer.subscription.updated":
        await handleSubscriptionUpdated(event.data.object as Stripe.Subscription);
        break;

      case "customer.subscription.deleted":
        await handleSubscriptionDeleted(event.data.object as Stripe.Subscription);
        break;

      case "invoice.paid":
        await handleInvoicePaid(event.data.object as Stripe.Invoice);
        break;

      case "invoice.payment_failed":
        await handleInvoicePaymentFailed(event.data.object as Stripe.Invoice);
        break;

      default:
        console.log(`[Webhook] Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error("[Webhook] Error processing event:", error);
    res.status(500).json({ error: "Internal server error" });
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  console.log("[Webhook] Checkout session completed:", session.id);

  const userId = parseInt(session.metadata?.user_id || "0");
  const planId = parseInt(session.metadata?.plan_id || "0");

  if (!userId || !planId) {
    console.error("[Webhook] Missing user_id or plan_id in metadata");
    return;
  }

  const db = await getDb();
  if (!db) {
    console.error("[Webhook] Database not available");
    return;
  }

  try {
    // サブスクリプションIDを取得
    if (!session.subscription) {
      console.error("[Webhook] No subscription ID in session");
      return;
    }

    const subscription = await stripe.subscriptions.retrieve(session.subscription as string);

    // 既存のサブスクリプションを削除
    await db.delete(subscriptions).where(eq(subscriptions.userId, userId));

      // サブスクリプションを作成
    const currentPeriodStart = (subscription as any).current_period_start || Math.floor(Date.now() / 1000);
    const currentPeriodEnd = (subscription as any).current_period_end || Math.floor(Date.now() / 1000) + 2592000; // 30日後
    
    await db.insert(subscriptions).values({
      userId,
      planId,
      stripeSubscriptionId: subscription.id,
      stripeCustomerId: subscription.customer as string,
      status: subscription.status,
      currentPeriodStart: new Date(currentPeriodStart * 1000),
      currentPeriodEnd: new Date(currentPeriodEnd * 1000),
    });;

    console.log(`[Webhook] Subscription created for user ${userId}`);
  } catch (error) {
    console.error("[Webhook] Error handling checkout session:", error);
  }
}

async function handleSubscriptionUpdated(subscription: Stripe.Subscription) {
  console.log("[Webhook] Subscription updated:", subscription.id);

  const db = await getDb();
  if (!db) {
    console.error("[Webhook] Database not available");
    return;
  }

  try {
    // サブスクリプションを更新
    const currentPeriodStart = (subscription as any).current_period_start || Math.floor(Date.now() / 1000);
    const currentPeriodEnd = (subscription as any).current_period_end || Math.floor(Date.now() / 1000) + 2592000;
    
    await db.update(subscriptions)
      .set({
        status: subscription.status,
        currentPeriodStart: new Date(currentPeriodStart * 1000),
        currentPeriodEnd: new Date(currentPeriodEnd * 1000),
      })
      .where(eq(subscriptions.stripeSubscriptionId, subscription.id));

    console.log(`[Webhook] Subscription ${subscription.id} updated`);
  } catch (error) {
    console.error("[Webhook] Error updating subscription:", error);
  }
}

async function handleSubscriptionDeleted(subscription: Stripe.Subscription) {
  console.log("[Webhook] Subscription deleted:", subscription.id);

  const db = await getDb();
  if (!db) {
    console.error("[Webhook] Database not available");
    return;
  }

  try {
    // サブスクリプションをキャンセル済みに更新
    await db.update(subscriptions)
      .set({
        status: "canceled",
        canceledAt: new Date(),
      })
      .where(eq(subscriptions.stripeSubscriptionId, subscription.id));

    console.log(`[Webhook] Subscription ${subscription.id} marked as canceled`);
  } catch (error) {
    console.error("[Webhook] Error deleting subscription:", error);
  }
}

async function handleInvoicePaid(invoice: Stripe.Invoice) {
  console.log("[Webhook] Invoice paid:", invoice.id);
  // 支払い成功時の処理（メール送信など）
}

async function handleInvoicePaymentFailed(invoice: Stripe.Invoice) {
  console.log("[Webhook] Invoice payment failed:", invoice.id);
  // 支払い失敗時の処理（リトライ、通知など）
}
