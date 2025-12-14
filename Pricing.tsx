/**
 * プラン選択・決済画面
 */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Check } from "lucide-react";
import { useLocation } from "wouter";

interface Plan {
  id: number;
  name: string;
  priceJpy: number;
  description: string | null;
  quizLimit: number;
}

export default function Pricing() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  const [inviteCode, setInviteCode] = useState("");
  const [validatingCode, setValidatingCode] = useState(false);
  const [codeValid, setCodeValid] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();

  // プラン一覧取得
  const { data: plansData } = trpc.stripe.listPlans.useQuery();

  // Checkoutセッション作成
  const createCheckout = trpc.stripe.createCheckoutSession.useMutation();

  // 招待コード検証
  const validateCode = trpc.stripe.validateCode.useQuery(
    { code: inviteCode },
    { enabled: false }
  );

  // 招待コード使用
  const redeemCode = trpc.stripe.redeemCode.useMutation();

  useEffect(() => {
    if (plansData) {
      setPlans(plansData);
      setLoading(false);
    }
  }, [plansData]);

  // Checkoutセッション作成
  const handleCheckout = async (planId: number) => {
    if (!isAuthenticated) {
      toast.error("ログインしてください");
      return;
    }

    try {
      setSelectedPlanId(planId);
      const result = await createCheckout.mutateAsync({ planId });
      if (result.sessionUrl) {
        window.location.href = result.sessionUrl;
      }
    } catch (error) {
      toast.error("決済セッションの作成に失敗しました");
    } finally {
      setSelectedPlanId(null);
    }
  };

  // 招待コード検証
  const handleValidateCode = async () => {
    if (!inviteCode.trim()) {
      toast.error("招待コードを入力してください");
      return;
    }

    setValidatingCode(true);
    try {
      const result = await validateCode.refetch();
      if (result.data?.valid) {
        setCodeValid(true);
        toast.success(`${result.data.planName}プランが利用可能です`);
      } else {
        setCodeValid(false);
        toast.error(result.data?.reason || "無効な招待コードです");
      }
    } catch (error) {
      setCodeValid(false);
      toast.error("招待コードの検証に失敗しました");
    } finally {
      setValidatingCode(false);
    }
  };

  // 招待コード使用
  const handleRedeemCode = async () => {
    if (!isAuthenticated) {
      toast.error("ログインしてください");
      return;
    }

    try {
      const result = await redeemCode.mutateAsync({ code: inviteCode });
      toast.success(`${result.planName}プランを有効化しました！`);
      setLocation("/dashboard");
    } catch (error) {
      toast.error("招待コードの使用に失敗しました");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* ヘッダー */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">プラン選択</h1>
          <p className="text-xl text-slate-400">
            あなたのポーカースキルを次のレベルへ
          </p>
        </div>

        {/* 招待コード入力 */}
        <div className="max-w-md mx-auto mb-12">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">招待コードをお持ちですか？</CardTitle>
              <CardDescription>
                招待コードを入力して無料トライアルを開始
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="招待コードを入力"
                  value={inviteCode}
                  onChange={(e) => {
                    setInviteCode(e.target.value);
                    setCodeValid(false);
                  }}
                  className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white placeholder-slate-500"
                />
                <Button
                  onClick={handleValidateCode}
                  disabled={validatingCode}
                  variant="outline"
                  className="text-slate-900"
                >
                  {validatingCode ? <Loader2 className="w-4 h-4 animate-spin" /> : "確認"}
                </Button>
              </div>

              {codeValid && (
                <Button
                  onClick={handleRedeemCode}
                  disabled={redeemCode.isPending}
                  className="w-full mt-4 bg-green-600 hover:bg-green-700"
                >
                  {redeemCode.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "無料トライアルを開始"}
                </Button>
              )}
            </CardContent>
          </Card>
        </div>

        {/* プランカード */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className="bg-slate-800 border-slate-700 hover:border-blue-500 transition-colors"
            >
              <CardHeader>
                <CardTitle className="text-white text-2xl">{plan.name}</CardTitle>
                <CardDescription className="text-slate-400">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white">
                    ¥{plan.priceJpy.toLocaleString()}
                  </div>
                  <div className="text-sm text-slate-400">月額</div>
                </div>

                {/* 機能リスト */}
                <div className="space-y-3 mb-6">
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
                  {plan.name === "Premium" && (
                    <>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>プライベートコーチング</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-300">
                        <Check className="w-5 h-5 text-green-500" />
                        <span>優先サポート</span>
                      </div>
                    </>
                  )}
                </div>

                <Button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={selectedPlanId === plan.id && createCheckout.isPending}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  {selectedPlanId === plan.id && createCheckout.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      処理中...
                    </>
                  ) : (
                    "このプランを選択"
                  )}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">よくある質問</h2>
          <div className="space-y-4">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">いつでもキャンセルできますか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                はい、いつでもキャンセルできます。キャンセル後は次の請求日から課金されません。
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">支払い方法は何ですか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                クレジットカード（Visa、Mastercard、American Express）で支払いできます。
              </CardContent>
            </Card>

            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-white">返金はできますか？</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-400">
                初回購入から30日以内であれば、全額返金いたします。
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
