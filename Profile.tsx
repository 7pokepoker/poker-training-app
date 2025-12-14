import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { User, Twitter, ArrowLeft, Save } from "lucide-react";
import { Link, useLocation } from "wouter";

export default function Profile() {
  const { user, loading: authLoading } = useAuth();
  const [, setLocation] = useLocation();
  
  const { data: profile, isLoading: profileLoading } = trpc.profile.get.useQuery(
    undefined, 
    { enabled: !!user }
  );
  
  const updateProfile = trpc.profile.update.useMutation({
    onSuccess: () => {
      toast.success("プロフィールを更新しました");
    },
    onError: (error) => {
      toast.error("更新に失敗しました: " + error.message);
    },
  });

  const [displayName, setDisplayName] = useState("");
  const [twitterId, setTwitterId] = useState("");

  useEffect(() => {
    if (profile) {
      setDisplayName(profile.displayName || "");
      setTwitterId(profile.twitterId || "");
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!displayName.trim()) {
      toast.error("ポーカーネームを入力してください");
      return;
    }

    await updateProfile.mutateAsync({
      displayName: displayName.trim(),
      twitterId: twitterId.trim() || null,
    });
  };

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">プロフィールを編集するにはログインが必要です</p>
            <Link href="/">
              <Button>ホームに戻る</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-lg mx-auto space-y-6">
        {/* ヘッダー */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">プロフィール設定</h1>
            <p className="text-muted-foreground text-sm">
              ポーカーネームを設定してください
            </p>
          </div>
        </div>

        {/* プロフィールカード */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="h-5 w-5" />
              基本情報
            </CardTitle>
            <CardDescription>
              ※ Googleアカウントの実名は公開されません。ここで設定したポーカーネームが表示されます。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="displayName">ポーカーネーム *</Label>
                <Input
                  id="displayName"
                  placeholder="例: PokerPro123"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  maxLength={100}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  ランキングやダッシュボードに表示される名前です
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="twitterId" className="flex items-center gap-2">
                  <Twitter className="h-4 w-4" />
                  X (Twitter) ID
                </Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    @
                  </span>
                  <Input
                    id="twitterId"
                    placeholder="username"
                    value={twitterId}
                    onChange={(e) => setTwitterId(e.target.value.replace("@", ""))}
                    maxLength={50}
                    className="pl-8"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  任意。他のプレイヤーがあなたをフォローできます
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full" 
                disabled={updateProfile.isPending}
              >
                {updateProfile.isPending ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                    保存中...
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    保存する
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* 注意事項 */}
        <Card className="bg-secondary/30 border-border">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">プライバシーについて</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Googleアカウントの実名は一切公開されません</li>
              <li>• ポーカーネームのみが他のユーザーに表示されます</li>
              <li>• Twitter IDは任意で設定できます</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
