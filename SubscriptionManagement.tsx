/**
 * プラン管理画面（ユーザー向け）
 */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Check, X } from "lucide-react";
import { useLocation } from "wouter";

export default function SubscriptionManagement() {
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // 現在のプラン取得
  const { data: currentPlan } = trpc.stripe.getCurrentPlan.useQuery();

  // プラン一覧取得
  const { data: plansData } = trpc.stripe.listPlans.useQuery();

  // キャンセル
  const cancelPlan = trpc.stripe.cancelPlan.useMutation();

  // Checkoutセッション作成
  const createCheckout = trpc.stripe.createCheckoutSession.useMutation();

  useEffect(() => {
    if (currentPlan !== undefined && plansData !== undefined) {
      setLoading(false);
    }
  }, [currentPlan, plansData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="animate-spin w-8 h-8 text-white" />
      </div>
    );
  }

  const handleCancel = async () => {
    if (!currentPlan?.hasPlan) return;

    if (!confirm("プランをキャンセルしますか？")) return;

    try {
      await cancelPlan.mutateAsync({ subscriptionId: currentPlan.planId || 0 });
      toast.success("プランをキャンセルしました");
      setLocation("/dashboard");
    } catch (error) {
      toast.error("プランのキャンセルに失敗しました");
    }
  };

  const handleUpgrade = async (planId: number | undefined) => {
    if (!planId) return;
    try {
      const result = await createCheckout.mutateAsync({ planId });
      if (result.sessionUrl) {
        window.location.href = result.sessionUrl;
      }
    } catch (error) {
      toast.error("決済セッションの作成に失敗しました");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-2">プラン管理</h1>
          <p className="text-slate-400">あなたのサブスクリプション情報</p>
        </div>

        {/* 現在のプラン */}
        {currentPlan?.hasPlan ? (
          <div className="mb-12">
            <Card className="bg-gradient-to-br from-green-900 to-green-800 border-green-700">
              <CardHeader>
                <CardTitle className="text-white text-2xl">{currentPlan.planName}</CardTitle>
                <CardDescription className="text-green-200">
                  現在のプラン
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-green-200">月額料金</div>
                      <div className="text-3xl font-bold text-white">
                        ¥{currentPlan.planPrice?.toLocaleString()}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-green-200">ステータス</div>
                      <div className="text-2xl font-bold text-green-300">
                        {currentPlan.status === "active" ? "有効" : "無効"}
                      </div>
                    </div>
                  </div>

                  {currentPlan.currentPeriodEnd && (
                    <div className="pt-4 border-t border-green-700">
                      <div className="text-sm text-green-200 mb-2">次回更新日</div>
                      <div className="text-white font-semibold">
                        {new Date(currentPlan.currentPeriodEnd).toLocaleDateString("ja-JP")}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 flex gap-2">
                    <Button
                      onClick={handleCancel}
                      disabled={cancelPlan.isPending}
                      variant="destructive"
                      className="flex-1"
                    >
                      {cancelPlan.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          キャンセル中...
                        </>
                      ) : (
                        "プランをキャンセル"
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card className="bg-slate-800 border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white">プランに登録していません</CardTitle>
              <CardDescription>
                下のプランから選択して登録してください
              </CardDescription>
            </CardHeader>
          </Card>
        )}

        {/* プラン選択 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">プランを選択</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plansData?.map((plan: any) => (
              <Card
                key={plan.id}
                className={`border-2 transition-colors ${
                  currentPlan?.hasPlan && currentPlan.planId === plan.id
                    ? "bg-slate-700 border-green-500"
                    : "bg-slate-800 border-slate-700 hover:border-blue-500"
                }`}
              >
                <CardHeader>
                  <CardTitle className="text-white text-xl">{plan.name}</CardTitle>
                  <CardDescription className="text-slate-400">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-white">
                      ¥{plan.priceJpy.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-400">月額</div>
                  </div>

                  {/* 機能リスト */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2 text-slate-300">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>全セクションのクイズ</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>無制限の回答</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-300">
                      <Check className="w-5 h-5 text-green-500" />
                      <span>詳細な統計分析</span>
                    </div>
                  </div>

                  {currentPlan?.hasPlan && currentPlan.planId === plan.id ? (
                    <Button disabled className="w-full bg-green-600">
                      <Check className="w-4 h-4 mr-2" />
                      現在のプラン
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleUpgrade(plan.id)}
                      disabled={createCheckout.isPending}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      {createCheckout.isPending ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin mr-2" />
                          処理中...
                        </>
                      ) : (
                        "このプランに変更"
                      )}
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">よくある質問</h2>
          <div className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">プランを変更できますか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                はい、いつでもプランを変更できます。アップグレードは即座に反映され、ダウングレードは次の請求日から適用されます。
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">キャンセル後、データは保持されますか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                はい、キャンセル後も学習履歴とプロフィール情報は保持されます。再度登録すれば、前のデータから続けられます。
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">請求日はいつですか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                登録日から30日ごとに請求されます。詳細はメールで送信されます。
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
