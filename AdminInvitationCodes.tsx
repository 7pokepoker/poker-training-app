/**
 * 招待コード管理画面（管理者向け）
 */
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Loader2, Copy, Trash2, Eye } from "lucide-react";
import { useLocation } from "wouter";

interface InvitationCode {
  id: number;
  code: string;
  planId: number;
  trialDays: number;
  maxUses: number | null;
  usedCount: number;
  isActive: boolean;
  createdAt: Date;
  expiresAt: Date | null;
  planName: string;
  planPrice: number;
}

export default function AdminInvitationCodes() {
  const [codes, setCodes] = useState<InvitationCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    planId: 1,
    trialDays: 7,
    maxUses: undefined as number | undefined,
  });
  const [selectedCodeId, setSelectedCodeId] = useState<number | null>(null);
  const [usageData, setUsageData] = useState<any[]>([]);
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // 招待コード一覧取得
  const { data: codesData } = trpc.stripe.listInvitationCodes.useQuery();

  // 招待コード生成
  const generateCode = trpc.stripe.generateInvitationCode.useMutation();

  // 招待コード無効化
  const deactivateCode = trpc.stripe.deactivateInvitationCode.useMutation();

  // 招待コード使用履歴取得
  const getUsage = trpc.stripe.getInvitationCodeUsage.useQuery(
    { codeId: selectedCodeId || 0 },
    { enabled: selectedCodeId !== null }
  );

  // プラン一覧取得
  const { data: plansData } = trpc.stripe.listPlans.useQuery();

  useEffect(() => {
    if (codesData) {
      setCodes(codesData as InvitationCode[]);
      setLoading(false);
    }
  }, [codesData]);

  useEffect(() => {
    if (getUsage.data) {
      setUsageData(getUsage.data);
    }
  }, [getUsage.data]);

  // 管理者チェック
  if (user && user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Card className="bg-slate-800 border-slate-700">
          <CardHeader>
            <CardTitle className="text-white">アクセス拒否</CardTitle>
          </CardHeader>
          <CardContent className="text-slate-400">
            この機能は管理者のみが利用できます。
          </CardContent>
        </Card>
      </div>
    );
  }

  // 招待コード生成
  const handleGenerateCode = async () => {
    try {
      const result = await generateCode.mutateAsync({
        planId: formData.planId,
        trialDays: formData.trialDays,
        maxUses: formData.maxUses,
      });

      toast.success(`招待コードを生成しました: ${result.code}`);
      setShowForm(false);
      setFormData({ planId: 1, trialDays: 7, maxUses: undefined });

      // コード一覧を再取得
      await getCodesData.refetch();
    } catch (error) {
      toast.error("招待コードの生成に失敗しました");
    }
  };

  // 招待コード無効化
  const handleDeactivateCode = async (codeId: number) => {
    if (!confirm("このコードを無効化しますか？")) return;

    try {
      await deactivateCode.mutateAsync({ codeId });
      toast.success("招待コードを無効化しました");

      // コード一覧を再取得
      await getCodesData.refetch();
    } catch (error) {
      toast.error("招待コードの無効化に失敗しました");
    }
  };

  // コードをコピー
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success("コードをコピーしました");
  };

  const getCodesData = trpc.stripe.listInvitationCodes.useQuery();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <Loader2 className="animate-spin w-8 h-8 text-white" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* ヘッダー */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">招待コード管理</h1>
          <p className="text-slate-400">バイラル用の招待コードを生成・管理します</p>
        </div>

        {/* 生成フォーム */}
        {showForm && (
          <Card className="bg-slate-800 border-slate-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">新しい招待コードを生成</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    プラン
                  </label>
                  <select
                    value={formData.planId}
                    onChange={(e) => setFormData({ ...formData, planId: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
                  >
                    {plansData?.map((plan: any) => (
                      <option key={plan.id} value={plan.id}>
                        {plan.name} (¥{plan.priceJpy})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    トライアル期間（日数）
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={formData.trialDays}
                    onChange={(e) => setFormData({ ...formData, trialDays: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">
                    最大使用回数（空白で無制限）
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.maxUses || ""}
                    onChange={(e) => setFormData({ ...formData, maxUses: e.target.value ? parseInt(e.target.value) : undefined })}
                    className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded text-white"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={handleGenerateCode}
                    disabled={generateCode.isPending}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    {generateCode.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : "生成"}
                  </Button>
                  <Button
                    onClick={() => setShowForm(false)}
                    variant="outline"
                    className="flex-1"
                  >
                    キャンセル
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!showForm && (
          <Button
            onClick={() => setShowForm(true)}
            className="mb-8 bg-blue-600 hover:bg-blue-700"
          >
            新しいコードを生成
          </Button>
        )}

        {/* コード一覧 */}
        <div className="space-y-4">
          {codes.length === 0 ? (
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6 text-center text-slate-400">
                招待コードがありません
              </CardContent>
            </Card>
          ) : (
            codes.map((code) => (
              <Card key={code.id} className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-white font-mono text-lg">{code.code}</CardTitle>
                      <CardDescription>
                        {code.planName} • {code.trialDays}日間のトライアル
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">
                        {code.usedCount}/{code.maxUses || "∞"}
                      </div>
                      <div className="text-sm text-slate-400">使用回数</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-slate-400">ステータス</div>
                        <div className={`font-semibold ${code.isActive ? "text-green-400" : "text-red-400"}`}>
                          {code.isActive ? "有効" : "無効"}
                        </div>
                      </div>
                      <div>
                        <div className="text-slate-400">作成日</div>
                        <div className="text-white">
                          {new Date(code.createdAt).toLocaleDateString("ja-JP")}
                        </div>
                      </div>
                      {code.expiresAt && (
                        <div>
                          <div className="text-slate-400">有効期限</div>
                          <div className="text-white">
                            {new Date(code.expiresAt).toLocaleDateString("ja-JP")}
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleCopyCode(code.code)}
                        variant="outline"
                        className="flex-1"
                      >
                        <Copy className="w-4 h-4 mr-2" />
                        コピー
                      </Button>
                      <Button
                        onClick={() => setSelectedCodeId(code.id)}
                        variant="outline"
                        className="flex-1"
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        使用履歴
                      </Button>
                      {code.isActive && (
                        <Button
                          onClick={() => handleDeactivateCode(code.id)}
                          variant="destructive"
                          className="flex-1"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          無効化
                        </Button>
                      )}
                    </div>

                    {/* 使用履歴 */}
                    {selectedCodeId === code.id && usageData.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-slate-700">
                        <h4 className="text-white font-semibold mb-3">使用履歴</h4>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {usageData.map((usage, idx) => (
                            <div key={idx} className="text-sm text-slate-400 flex justify-between">
                              <span>{usage.userName || usage.userEmail}</span>
                              <span>{new Date(usage.usedAt).toLocaleDateString("ja-JP")}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
