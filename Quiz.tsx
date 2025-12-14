import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, ArrowRight, Trophy, RotateCcw } from "lucide-react";
import { Link } from "wouter";

type QuizOption = {
  id: number;
  text: string;
};

type Quiz = {
  id: number;
  category: string;
  stackDepth: number;
  numPlayers: number;
  heroPosition: string;
  situationText: string;
  heroHand: string;
  options: QuizOption[];
};

export default function QuizPage() {
  const { user, loading: authLoading } = useAuth();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const { data: quizzes, isLoading: quizzesLoading, refetch } = trpc.quiz.getToday.useQuery(
    undefined,
    { enabled: !!user }
  );

  const submitAnswer = trpc.answer.submit.useMutation();

  const currentQuiz = quizzes?.[currentIndex];
  const progress = quizzes ? ((currentIndex + 1) / quizzes.length) * 100 : 0;

  const handleSelectOption = async (optionId: number) => {
    if (showResult || !currentQuiz) return;

    setSelectedOption(optionId);
    setShowResult(true);

    const result = await submitAnswer.mutateAsync({
      quizId: currentQuiz.id,
      selectedOptionId: optionId,
    });

    if (result.isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (!quizzes) return;

    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setShowResult(false);
    setCorrectCount(0);
    setIsFinished(false);
    refetch();
  };

  if (authLoading || quizzesLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">クイズを読み込み中...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">クイズを始めるにはログインが必要です</p>
            <Link href="/">
              <Button>ホームに戻る</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!quizzes || quizzes.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">クイズが見つかりませんでした</p>
            <Link href="/">
              <Button>ホームに戻る</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 完了画面
  if (isFinished) {
    const accuracy = Math.round((correctCount / quizzes.length) * 100);
    return (
      <div className="min-h-screen bg-background py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="bg-card border-border">
            <CardHeader className="text-center">
              <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
              <CardTitle className="text-2xl">本日のトレーニング完了！</CardTitle>
              <CardDescription>お疲れ様でした</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-secondary/50 rounded-lg p-4">
                  <p className="text-3xl font-bold text-primary">{correctCount}</p>
                  <p className="text-sm text-muted-foreground">正解数</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4">
                  <p className="text-3xl font-bold">{quizzes.length}</p>
                  <p className="text-sm text-muted-foreground">問題数</p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-4">
                  <p className="text-3xl font-bold text-accent">{accuracy}%</p>
                  <p className="text-sm text-muted-foreground">正答率</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button onClick={handleRestart} variant="outline" className="flex-1">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  もう一度挑戦
                </Button>
                <Link href="/dashboard" className="flex-1">
                  <Button className="w-full">
                    ダッシュボードを見る
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* ヘッダー */}
        <div className="flex items-center justify-between">
          <Link href="/">
            <Button variant="ghost" size="sm">← 戻る</Button>
          </Link>
          <Badge variant="secondary">
            {currentIndex + 1} / {quizzes.length}
          </Badge>
        </div>

        {/* 進捗バー */}
        <Progress value={progress} className="h-2" />

        {/* クイズカード */}
        {currentQuiz && (
          <Card className="bg-card border-border">
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline">{currentQuiz.category}</Badge>
                <Badge variant="outline">{currentQuiz.heroPosition}</Badge>
                <Badge variant="outline">{currentQuiz.stackDepth}BB</Badge>
              </div>
              <CardTitle className="text-lg leading-relaxed">
                {currentQuiz.situationText}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* ハンド表示 */}
              <div className="bg-secondary/30 rounded-lg p-4 text-center">
                <p className="text-sm text-muted-foreground mb-1">あなたのハンド</p>
                <p className="text-3xl font-bold tracking-wider">
                  {currentQuiz.heroHand}
                </p>
              </div>

              {/* 選択肢 */}
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">最適なアクションは？</p>
                {currentQuiz.options.map((option) => {
                  const isSelected = selectedOption === option.id;
                  const isCorrect = submitAnswer.data?.correctOptionId === option.id;
                  const isWrong = isSelected && !submitAnswer.data?.isCorrect;

                  let buttonVariant: "default" | "outline" | "secondary" = "outline";
                  let extraClasses = "";

                  if (showResult) {
                    if (isCorrect) {
                      buttonVariant = "default";
                      extraClasses = "bg-green-600 hover:bg-green-600 border-green-600";
                    } else if (isWrong) {
                      extraClasses = "bg-destructive/20 border-destructive text-destructive";
                    }
                  }

                  return (
                    <Button
                      key={option.id}
                      variant={buttonVariant}
                      className={`w-full justify-start text-left h-auto py-4 px-4 ${extraClasses}`}
                      onClick={() => handleSelectOption(option.id)}
                      disabled={showResult}
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-sm font-medium">
                          {option.id}
                        </span>
                        <span>{option.text}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-green-400 ml-auto" />
                        )}
                        {showResult && isWrong && (
                          <XCircle className="h-5 w-5 text-destructive ml-auto" />
                        )}
                      </span>
                    </Button>
                  );
                })}
              </div>

              {/* 解説 */}
              {showResult && submitAnswer.data && (
                <div className={`rounded-lg p-4 ${
                  submitAnswer.data.isCorrect 
                    ? "bg-green-600/10 border border-green-600/30" 
                    : "bg-destructive/10 border border-destructive/30"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    {submitAnswer.data.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-green-400" />
                        <span className="font-semibold text-green-400">正解！</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="font-semibold text-destructive">不正解</span>
                      </>
                    )}
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {submitAnswer.data.explanation}
                  </p>
                </div>
              )}

              {/* 次へボタン */}
              {showResult && (
                <Button onClick={handleNext} className="w-full">
                  {currentIndex < quizzes.length - 1 ? (
                    <>
                      次の問題へ
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      結果を見る
                      <Trophy className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
