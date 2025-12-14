"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/poker/Card";
import { sampleQuizzes } from "@/lib/quiz-data";
import { ArrowRight, CheckCircle, XCircle, RefreshCw, ExternalLink } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function QuizPage() {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [showCompletion, setShowCompletion] = useState(false);

    const question = sampleQuizzes[currentQuestionIndex];

    const handleOptionClick = (optionId: string) => {
        if (isAnswered) return;
        setSelectedOptionId(optionId);
        setIsAnswered(true);
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < sampleQuizzes.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
            setSelectedOptionId(null);
            setIsAnswered(false);
        } else {
            setShowCompletion(true);
        }
    };

    if (showCompletion) {
        return (
            <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
                <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none" />

                <div className="max-w-2xl w-full text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-glow">お疲れ様でした！</h1>
                    <p className="text-xl text-muted-foreground mb-10">
                        無料体験ドリルはここまでです。<br />
                        この続きや、より詳細な解説はNoteで公開しています。
                    </p>

                    <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                        <a href="https://note.com/7poke_poker" target="_blank" rel="noopener noreferrer">
                            <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-all duration-500">
                                Noteで完全版を見る <ExternalLink className="ml-2 w-5 h-5" />
                            </Button>
                        </a>
                        <Link href="/">
                            <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full border-white/10 hover:bg-white/5">
                                トップに戻る
                            </Button>
                        </Link>
                    </div>
                </div>
            </main>
        )
    }

    return (
        <main className="min-h-screen bg-background flex flex-col items-center p-4 md:p-8 relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none" />

            <header className="w-full max-w-4xl flex justify-between items-center mb-8 z-10">
                <Link href="/" className="text-xl font-bold font-mono text-white/80 hover:text-white transition-colors">
                    ポーカー戦略ドリル <span className="text-xs text-muted-foreground ml-2">by Nanapoke</span>
                </Link>
                <div className="text-sm font-mono text-muted-foreground bg-white/5 px-4 py-2 rounded-full border border-white/10">
                    Drill {currentQuestionIndex + 1} / {sampleQuizzes.length}
                </div>
            </header>

            <div className="w-full max-w-4xl z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={question.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="w-full"
                    >
                        {/* Situation Card */}
                        <div className="bg-card/50 backdrop-blur-md border border-white/10 rounded-2xl p-6 mb-6 shadow-xl">
                            <h2 className="text-lg md:text-xl text-muted-foreground mb-2 font-mono">Situation</h2>
                            <p className="text-xl md:text-2xl font-semibold text-white">{question.situation}</p>
                        </div>

                        {/* Table / Cards Area */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            {/* Board */}
                            <div className="bg-black/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center min-h-[200px] relative overflow-hidden">
                                <div className="absolute inset-0 bg-poker-green/10 radial-gradient-center" />
                                <h3 className="text-sm font-mono text-white/40 mb-4 uppercase tracking-widest z-10">Board</h3>
                                <div className="flex gap-2 md:gap-4 z-10">
                                    {question.board.length > 0 ? (
                                        question.board.map((cardStr, idx) => {
                                            const rank = cardStr.slice(0, -1) as any;
                                            const suit = cardStr.slice(-1) as any;
                                            return <Card key={idx} rank={rank} suit={suit} />;
                                        })
                                    ) : (
                                        <div className="text-white/20 font-mono text-sm border-2 border-dashed border-white/10 rounded-lg w-full h-20 flex items-center justify-center px-8">
                                            No Board (Preflop)
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Hand */}
                            <div className="bg-black/40 rounded-2xl p-6 border border-white/5 flex flex-col items-center justify-center min-h-[200px] relative">
                                <h3 className="text-sm font-mono text-white/40 mb-4 uppercase tracking-widest">Your Hand</h3>
                                <div className="flex gap-2 md:gap-4">
                                    {question.hand.map((cardStr, idx) => {
                                        const rank = cardStr.slice(0, -1) as any;
                                        const suit = cardStr.slice(-1) as any;
                                        return <Card key={idx} rank={rank} suit={suit} />;
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Action Area */}
                        <div className="mb-8">
                            <h3 className="text-xl font-semibold text-center mb-6 text-glow">{question.action}</h3>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {question.options.map((option) => {
                                    let variant: "poker-action" | "default" | "destructive" | "secondary" = "poker-action";
                                    if (isAnswered) {
                                        if (option.isCorrect) variant = "default"; // Green-ish (Primary) for correct
                                        else if (option.id === selectedOptionId && !option.isCorrect) variant = "destructive"; // Red for wrong
                                        else variant = "secondary"; // Dim others
                                    }

                                    return (
                                        <Button
                                            key={option.id}
                                            variant={variant}
                                            size="lg"
                                            onClick={() => handleOptionClick(option.id)}
                                            disabled={isAnswered}
                                            className={`h-16 text-lg font-bold tracking-wide ${isAnswered && option.isCorrect ? "ring-2 ring-green-400 ring-offset-2 ring-offset-black" : ""}`}
                                        >
                                            {option.label}
                                        </Button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Feedback / Explanation */}
                        <AnimatePresence>
                            {isAnswered && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: "auto" }}
                                    className="bg-white/5 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl"
                                >
                                    <div className="flex items-center gap-4 mb-4">
                                        {isCorrect ? (
                                            <CheckCircle className="w-8 h-8 text-green-500" />
                                        ) : (
                                            <XCircle className="w-8 h-8 text-red-500" />
                                        )}
                                        <h3 className={`text-2xl font-bold ${isCorrect ? "text-green-400" : "text-red-400"}`}>
                                            {isCorrect ? "正解！" : "惜しい！"}
                                        </h3>
                                    </div>

                                    <div className="prose prose-invert max-w-none mb-6">
                                        <p className="text-lg leading-relaxed text-gray-300">
                                            {question.explanation}
                                        </p>
                                    </div>

                                    <div className="flex justify-end">
                                        <Button onClick={handleNextQuestion} size="lg" className="bg-white text-black hover:bg-gray-200">
                                            {currentQuestionIndex < sampleQuizzes.length - 1 ? (
                                                <>次の問題へ <ArrowRight className="ml-2 w-5 h-5" /></>
                                            ) : (
                                                <>完了 <ArrowRight className="ml-2 w-5 h-5" /></>
                                            )}
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </AnimatePresence>
            </div>
        </main>
    );
}
