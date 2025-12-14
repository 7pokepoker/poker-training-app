import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Target, 
  TrendingUp, 
  Users, 
  Zap, 
  LogOut,
  LayoutDashboard,
  ChevronRight
} from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { user, loading, logout } = useAuth();
  const { data: profile } = trpc.profile.get.useQuery(undefined, { enabled: !!user });
  const { data: quizCount } = trpc.quiz.getCount.useQuery();

  const displayName = profile?.displayName || "Guest Player";

  return (
    <div className="min-h-screen bg-background">
      {/* ヘッダー */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎰</span>
            <span className="font-bold text-xl">PokerDrill</span>
          </div>
          
          {loading ? (
            <div className="h-10 w-24 bg-secondary animate-pulse rounded-md"></div>
          ) : user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:block">
                {displayName}
              </span>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">
                  <LayoutDashboard className="h-4 w-4 mr-2" />
                  ダッシュボード
                </Button>
              </Link>
              <Button variant="ghost" size="sm" onClick={() => logout()}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <a href={getLoginUrl()}>
              <Button>ログイン</Button>
            </a>
          )}
        </div>
      </header>

      {/* ヒーローセクション */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-3xl">
          <Badge variant="secondary" className="mb-4">
            🎯 GTO感覚を鍛える
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            毎日10問で
            <br />
            <span className="text-primary">ポーカースキル</span>を磨く
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            PokerDrillは、GTO（ゲーム理論最適）に基づいたクイズで、
            あなたのポーカー判断力を効率的に向上させます。
          </p>
          
          {user ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/quiz">
                <Button size="lg" className="w-full sm:w-auto">
                  <Play className="h-5 w-5 mr-2" />
                  今日の10問を始める
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  <LayoutDashboard className="h-5 w-5 mr-2" />
                  学習状況を見る
                </Button>
              </Link>
            </div>
          ) : (
            <a href={getLoginUrl()}>
              <Button size="lg">
                <Play className="h-5 w-5 mr-2" />
                無料で始める
              </Button>
            </a>
          )}

          {quizCount !== undefined && quizCount > 0 && (
            <p className="mt-6 text-sm text-muted-foreground">
              現在 <span className="text-primary font-semibold">{quizCount}問</span> のクイズを収録
            </p>
          )}
        </div>
      </section>

      {/* 特徴セクション */}
      <section className="py-16 px-4 bg-card/30">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-center mb-12">
            PokerDrillの特徴
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">GTO準拠の問題</h3>
                <p className="text-sm text-muted-foreground">
                  ゲーム理論最適に基づいた問題で、正しい判断基準を身につけられます。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="p-3 bg-accent/10 rounded-lg w-fit mb-4">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-semibold mb-2">進捗トラッキング</h3>
                <p className="text-sm text-muted-foreground">
                  ポジション別の正答率など、詳細な学習分析で弱点を把握できます。
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="p-3 bg-green-600/10 rounded-lg w-fit mb-4">
                  <Zap className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="font-semibold mb-2">隙間時間で学習</h3>
                <p className="text-sm text-muted-foreground">
                  1日10問、約5分で完了。通勤中や休憩時間に効率的に学習できます。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTAセクション */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold mb-4">
            今すぐ始めよう
          </h2>
          <p className="text-muted-foreground mb-8">
            毎日の練習が、あなたのポーカースキルを確実に向上させます。
          </p>
          
          {user ? (
            <Link href="/quiz">
              <Button size="lg">
                <Play className="h-5 w-5 mr-2" />
                クイズを始める
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          ) : (
            <a href={getLoginUrl()}>
              <Button size="lg">
                無料アカウントを作成
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </a>
          )}
        </div>
      </section>

      {/* フッター */}
      <footer className="border-t border-border py-8 px-4">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          <p>© 2024 PokerDrill. All rights reserved.</p>
          <p className="mt-2">
            ポーカーはスキルゲームです。責任を持ってプレイしましょう。
          </p>
        </div>
      </footer>
    </div>
  );
}
