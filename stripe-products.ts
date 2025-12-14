/**
 * Stripe製品定義
 * 本番環境ではStripe Dashboardで製品を作成し、ここにIDを記載します
 * テスト環境では、以下のIDを使用してください
 */

export const STRIPE_PRODUCTS = {
  // Basic Plan: 月980円、無制限クイズ
  BASIC: {
    name: "Basic",
    priceJpy: 980,
    quizLimit: -1, // -1 = 無制限
    description: "毎日10問のクイズに挑戦できます",
    stripePriceId: "price_1QrUBzDe7eMPT5LQlJCXxXYZ", // テスト用ID（実際のIDに置き換え）
  },
  // Standard Plan: 月2980円
  STANDARD: {
    name: "Standard",
    priceJpy: 2980,
    quizLimit: -1,
    description: "全セクションのクイズにアクセス可能",
    stripePriceId: "price_1QrUBzDe7eMPT5LQabc123def", // テスト用ID（実際のIDに置き換え）
  },
  // Premium Plan: 月4980円
  PREMIUM: {
    name: "Premium",
    priceJpy: 4980,
    quizLimit: -1,
    description: "プレミアム機能とプライベートコーチング",
    stripePriceId: "price_1QrUBzDe7eMPT5LQghi456jkl", // テスト用ID（実際のIDに置き換え）
  },
};

/**
 * Stripe Test Mode用のカード番号
 * 4242 4242 4242 4242 - 成功
 * 4000 0000 0000 0002 - 失敗
 * 5555 5555 5555 4444 - Mastercard
 */
