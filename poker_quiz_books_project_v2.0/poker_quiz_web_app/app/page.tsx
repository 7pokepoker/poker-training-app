import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Brain, Trophy, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-white/10 bg-black/20 backdrop-blur-md pb-6 pt-8 lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          <code className="font-mono font-bold">ポーカー戦略ドリル</code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://twitter.com/77poker_win"
            target="_blank"
            rel="noopener noreferrer"
          >
            Produced by <span className="font-bold">Nanapoke</span>
          </a>
        </div>
      </div>

      <div className="relative flex flex-col items-center justify-center text-center mt-20 mb-32">
        <div className="relative">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 mb-6 text-glow leading-tight">
            読むより、解く。<br />
            <span className="text-primary">解いて、強くなる。</span>
          </h1>
        </div>

        <p className="text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          座学での学びを実戦で使える形に変える。<br />
          能動学習に特化したクイズで、“思考の武器”としてのポーカーを手に入れよう。
        </p>

        <div className="flex gap-4">
          <Link href="/quiz">
            <Button size="lg" className="text-lg px-8 py-6 rounded-full shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(124,58,237,0.6)] transition-all duration-500">
              無料ドリルを試す <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <a href="https://note.com/7poke_poker" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 rounded-full border-white/10 hover:bg-white/5">
              Noteで解説を読む
            </Button>
          </a>
        </div>
      </div>

      <div className="grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:grid-cols-3 lg:text-left gap-8">
        <FeatureCard
          icon={<Brain className="w-10 h-10 text-poker-blue mb-4" />}
          title="能動的学習"
          description="ただ読むだけの受動的な学習から、自ら考えて答えを出す「解く学習」へ。定着率が劇的に変わります。"
        />
        <FeatureCard
          icon={<Trophy className="w-10 h-10 text-poker-gold mb-4" />}
          title="実戦シナリオ"
          description="UTG/MPのレンジ構築から、3betへの対応まで。実戦で頻出するニッチな局面を体系化して網羅。"
        />
        <FeatureCard
          icon={<Zap className="w-10 h-10 text-poker-red mb-4" />}
          title="即時フィードバック"
          description="回答した瞬間に、GTOとエクスプロイトの両面から詳細な解説を表示。その場で疑問を解決できます。"
        />
      </div>

      <footer className="w-full max-w-5xl mt-20 pt-8 border-t border-white/10 text-center text-xs text-muted-foreground">
        <p className="mb-2">
          本サイトは <a href="https://note.com/7poke_poker" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">Nanapoke (Note)</a> のコンテンツを紹介するための無料体験版です。
        </p>
        <p>
          有料コンテンツの販売および特定商取引法に基づく表記は、リンク先のプラットフォーム（Note/Amazon Kindle）に準拠します。<br />
          運営者情報やお問い合わせは、各プラットフォームのプロフィールページをご確認ください。
        </p>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="group rounded-2xl border border-white/5 bg-white/5 px-5 py-8 transition-colors hover:border-primary/50 hover:bg-white/10 backdrop-blur-sm">
      <div className="mb-3">
        {icon}
      </div>
      <h2 className={`mb-3 text-2xl font-semibold`}>
        {title}
        <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none ml-2">
          -&gt;
        </span>
      </h2>
      <p className={`m-0 max-w-[30ch] text-sm opacity-50`}>
        {description}
      </p>
    </div>
  )
}
