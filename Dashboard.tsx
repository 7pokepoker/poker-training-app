import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Target, TrendingUp, Calendar, Award, Play, Settings, BookOpen, Zap } from "lucide-react";
import { Link } from "wouter";

export default function Dashboard() {
  const { user, loading: authLoading } = useAuth();
  
  const { data: profile } = trpc.profile.get.useQuery(undefined, { enabled: !!user });
  const { data: stats, isLoading: statsLoading } = trpc.answer.getStats.useQuery(undefined, { enabled: !!user });

  if (authLoading || statsLoading) {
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
            <p className="text-muted-foreground mb-4">ダッシュボードを見るにはログインが必要です</p>
            <Link href="/">
              <Button>ホームに戻る</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const displayName = profile?.displayName || "Guest Player";
  const totalAnswered = stats?.totalAnswered || 0;
  const correctCount = stats?.correctCount || 0;
  const accuracy = stats?.accuracy || 0;
  const todayCount = stats?.todayCount || 0;
  const positionStats = stats?.positionStats || [];
  const sectionStats = stats?.sectionStats || [];
  const difficultyStats = stats?.difficultyStats || [];

  // ポジションの順序
  const positionOrder = ["UTG", "MP", "CO", "BTN", "SB", "BB"];
  const sortedPositionStats = positionStats.sort((a, b) => {
    return positionOrder.indexOf(a.position) - positionOrder.indexOf(b.position);
  });

  // 難易度の順序
  const difficultyOrder = ["easy", "medium", "hard"];
  const difficultyLabels: Record<string, string> = {
    easy: "初級",
    medium: "中級",
    hard: "上級",
  };
  const sortedDifficultyStats = difficultyStats.sort((a, b) => {
    return difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty);
  });

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">ダッシュボード</h1>
            <p className="text-muted-foreground">
              ようこそ、<span className="text-foreground font-medium">{displayName}</span> さん
            </p>
          </div>
          <div className="flex gap-2">
            <Link href="/profile">
              <Button variant="outline" size="icon">
                <Settings className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/quiz">
              <Button>
                <Play className="h-4 w-4 mr-2" />
                クイズを解く
              </Button>
            </Link>
          </div>
        </div>

        {/* 統計カード */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">総回答数</p>
                  <p className="text-2xl font-bold">{totalAnswered}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-500/10 rounded-lg">
                  <Award className="h-5 w-5 text-green-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">正解数</p>
                  <p className="text-2xl font-bold">{correctCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">正答率</p>
                  <p className="text-2xl font-bold">{accuracy}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-500/10 rounded-lg">
                  <Calendar className="h-5 w-5 text-orange-500" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">今日の回答</p>
                  <p className="text-2xl font-bold">{todayCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* セクション別統計 */}
        {sectionStats.length > 0 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                セクション別進捗
              </CardTitle>
              <CardDescription>各セクションでの学習進捗を確認できます</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sectionStats.map((section) => (
                <div key={section.sectionId} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">{section.sectionTitle}</span>
                    <span className="text-sm text-muted-foreground">
                      {section.correctCount}/{section.totalAnswered} ({section.accuracy}%)
                    </span>
                  </div>
                  <Progress value={section.accuracy} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* 難易度別統計 */}
        {difficultyStats.length > 0 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                難易度別進捗
              </CardTitle>
              <CardDescription>難易度ごとの学習成果を確認できます</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {sortedDifficultyStats.map((difficulty) => (
                <div key={difficulty.difficulty} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{difficultyLabels[difficulty.difficulty]}</span>
                      <Badge variant="outline" className="text-xs">
                        {difficulty.totalAnswered}問
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {difficulty.correctCount}/{difficulty.totalAnswered} ({difficulty.accuracy}%)
                    </span>
                  </div>
                  <Progress value={difficulty.accuracy} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* ポジション別統計 */}
        {sortedPositionStats.length > 0 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>ポジション別正答率</CardTitle>
              <CardDescription>各ポジションでの学習成果を確認できます</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {sortedPositionStats.map((pos) => (
                  <div key={pos.position} className="p-4 bg-background rounded-lg border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-sm">{pos.position}</span>
                      <span className="text-xs text-muted-foreground">{pos.totalAnswered}問</span>
                    </div>
                    <p className="text-2xl font-bold text-primary">{pos.accuracy}%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {pos.correctCount}/{pos.totalAnswered}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 空の状態 */}
        {totalAnswered === 0 && (
          <Card className="bg-card border-border">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground mb-4">まだクイズに回答していません</p>
              <Link href="/quiz">
                <Button>
                  <Play className="h-4 w-4 mr-2" />
                  クイズを始める
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
