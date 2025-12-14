# PokerDrill 実装ガイド

## 概要

このドキュメントは、PokerDrill（ポーカーGTOトレーニングSaaS）の開発チーム向けの実装ガイドです。要件定義書と併せて参照してください。

## クイズデータの準備と取り込み

### ステップ1: テキストデータの準備

Noteで販売中のクイズテキストを、以下の形式で整理してください。

```
【クイズ09】

状況: ハイローラー、9人テーブル、スタック100BB。あなたはBTN。あなたがレイズ。SBが3ベット。
アクション: あなたのハンドは A♥Q♥。
あなたの最適なアクションは？
① 4ベット
② コール
解答: ② コール 解説: AQsは非常に強いハンドですが...

【クイズ10】
...
```

**重要**: 各クイズは必ず「【クイズXX】」で始まり、「状況」「アクション」「ハンド」「選択肢」「解答」「解説」の順序で記載してください。

### ステップ2: Pythonスクリプトでデータ変換

提供されている `quiz_data_converter.py` を使用して、テキストをCSV/JSON/SQL形式に変換します。

```bash
# CSV形式に変換
python3 quiz_data_converter.py quizzes.txt quizzes.csv

# JSON形式に変換
python3 quiz_data_converter.py quizzes.txt quizzes.json --format json

# Supabase用SQL形式に変換
python3 quiz_data_converter.py quizzes.txt quizzes.sql --format sql
```

### ステップ3: Supabaseへのデータインポート

#### 方法A: CSVファイルをSupabaseコンソールからインポート

1. Supabaseダッシュボードにログイン
2. 「SQL Editor」から、以下のテーブルを作成（既に存在する場合はスキップ）
3. 「Table Editor」で「quizzes」テーブルを選択
4. 「Import」ボタンからCSVファイルをアップロード

#### 方法B: SQLスクリプトを実行

```bash
# ローカルマシンから実行
psql -h your-project.supabase.co \
     -U postgres \
     -d postgres \
     -f quizzes.sql
```

パスワードを求められたら、Supabaseプロジェクトのパスワードを入力してください。

#### 方法C: JSONをプログラムで取り込み

Node.js/TypeScriptの場合：

```typescript
import { createClient } from '@supabase/supabase-js';
import quizzesData from './quizzes.json';

const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const { error } = await supabase
  .from('quizzes')
  .insert(quizzesData);

if (error) {
  console.error('Insert error:', error);
}
```

## プライバシー実装の重要ポイント

### ⚠️ 必ず実装すること

#### 1. プロフィールテーブルの初期化

ユーザーがGoogleでログインした直後、初回アクセス時に `profiles` テーブルにレコードを作成してください。

```typescript
// Next.js API Route の例
export async function POST(req: Request) {
  const { user } = await supabase.auth.getUser();
  
  // profiles テーブルにレコードを作成
  const { error } = await supabase
    .from('profiles')
    .insert({
      id: user.id,
      display_name: `Guest Player ${user.id.slice(0, 8)}`,
      twitter_id: null,
      avatar_url: null,
      updated_at: new Date(),
    });
  
  if (error) {
    console.error('Profile creation error:', error);
  }
}
```

#### 2. 実名の非表示化

**絶対にしてはいけないこと**:

```typescript
// ❌ これは絶対にしないでください
const realName = user.user_metadata?.name;
return <div>{realName}</div>; // Googleの実名が表示される
```

**正しい実装**:

```typescript
// ✓ これが正しい実装
const { data: profile } = await supabase
  .from('profiles')
  .select('display_name')
  .eq('id', userId)
  .single();

return <div>{profile?.display_name || 'Unknown Player'}</div>;
```

#### 3. プロフィール設定モーダルの実装

初回ログイン時に強制表示するモーダルの実装例：

```typescript
// pages/onboarding.tsx
export default function OnboardingModal() {
  const [displayName, setDisplayName] = useState('');
  const [twitterId, setTwitterId] = useState('');
  
  const handleSubmit = async () => {
    const { error } = await supabase
      .from('profiles')
      .update({
        display_name: displayName || 'Guest Player',
        twitter_id: twitterId || null,
        updated_at: new Date(),
      })
      .eq('id', user.id);
    
    if (!error) {
      // ダッシュボードへリダイレクト
      router.push('/dashboard');
    }
  };
  
  return (
    <div className="modal">
      <h2>プロフィール設定</h2>
      <p className="text-sm text-gray-500">
        ※ Googleの実名は公開されません
      </p>
      <input
        type="text"
        placeholder="ポーカーネーム"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
      />
      <input
        type="text"
        placeholder="X (Twitter) ID（任意）"
        value={twitterId}
        onChange={(e) => setTwitterId(e.target.value)}
      />
      <button onClick={handleSubmit}>完了</button>
    </div>
  );
}
```

#### 4. Supabase RLSポリシーの設定

`profiles` テーブルに対して、以下のRLS（Row Level Security）ポリシーを設定してください。

```sql
-- profiles テーブルの全ユーザーが読み取り可能
CREATE POLICY "Profiles are viewable by everyone"
  ON public.profiles FOR SELECT
  USING (true);

-- ユーザーは自分のプロフィールのみ更新可能
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

-- ユーザーは自分のプロフィールのみ削除可能
CREATE POLICY "Users can delete their own profile"
  ON public.profiles FOR DELETE
  USING (auth.uid() = id);
```

## データベーススキーマの確認

### テーブル作成SQL

以下のSQLを実行して、必要なテーブルを作成してください。

```sql
-- quizzes テーブル
CREATE TABLE public.quizzes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category TEXT NOT NULL,
  stack_depth INTEGER NOT NULL,
  num_players INTEGER NOT NULL,
  hero_position TEXT NOT NULL,
  situation_text TEXT NOT NULL,
  hero_hand TEXT NOT NULL,
  options JSONB NOT NULL,
  correct_option_id INTEGER NOT NULL,
  explanation TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

-- インデックスの作成
CREATE INDEX idx_quizzes_category ON public.quizzes(category);
CREATE INDEX idx_quizzes_hero_position ON public.quizzes(hero_position);

-- user_answers テーブル
CREATE TABLE public.user_answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  quiz_id UUID NOT NULL REFERENCES public.quizzes(id) ON DELETE CASCADE,
  selected_option_id INTEGER NOT NULL,
  is_correct BOOLEAN NOT NULL,
  answered_at TIMESTAMP DEFAULT NOW()
);

-- インデックスの作成
CREATE INDEX idx_user_answers_user_id ON public.user_answers(user_id);
CREATE INDEX idx_user_answers_quiz_id ON public.user_answers(quiz_id);

-- profiles テーブル
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Guest Player',
  twitter_id TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP DEFAULT NOW()
);

-- subscriptions テーブル
CREATE TABLE public.subscriptions (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'free',
  plan_type TEXT,
  current_period_end TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

## クイズ出題ロジックの実装

### 無料会員向け: 「今日の10問」機能

```typescript
// lib/quizService.ts
export async function getTodayQuizzes(userId: string) {
  const today = new Date().toISOString().split('T')[0];
  const seed = today.replace(/-/g, '');
  
  // シード値を使用してランダムに10問取得
  const { data: quizzes } = await supabase
    .from('quizzes')
    .select('*')
    .limit(10)
    .order('id', { ascending: true })
    .range(parseInt(seed) % 110000, parseInt(seed) % 110000 + 10);
  
  return quizzes;
}
```

### 有料会員向け: 無制限出題

```typescript
export async function getRandomQuizzes(
  category?: string,
  limit: number = 10
) {
  let query = supabase.from('quizzes').select('*');
  
  if (category) {
    query = query.eq('category', category);
  }
  
  const { data: quizzes } = await query
    .limit(limit)
    .order('id', { ascending: false });
  
  return quizzes;
}
```

## パフォーマンス最適化

### 1. データベースインデックス

既に上記のテーブル作成SQLに含まれていますが、以下のインデックスは必須です：

- `quizzes(category)` - カテゴリ別出題用
- `quizzes(hero_position)` - ポジション別分析用
- `user_answers(user_id)` - ユーザーの学習履歴取得用
- `user_answers(quiz_id)` - 問題の正答率計算用

### 2. キャッシング戦略

```typescript
// 問題リストはISR（Incremental Static Regeneration）で生成
export const revalidate = 3600; // 1時間ごと再生成

export async function generateStaticParams() {
  const { data: categories } = await supabase
    .from('quizzes')
    .select('category')
    .distinct();
  
  return categories.map((cat) => ({
    category: cat.category,
  }));
}
```

### 3. クエリ最適化

```typescript
// 複数の問題を取得する際は、必ず必要なカラムのみ選択
const { data } = await supabase
  .from('quizzes')
  .select('id, hero_hand, options, correct_option_id, explanation')
  .in('id', quizIds);
```

## トラブルシューティング

### Q: クイズデータが正しくパースできない

**A**: 以下を確認してください：

1. テキストファイルのエンコーディングが UTF-8 であること
2. 各クイズが「【クイズXX】」で始まっていること
3. 「状況」「アクション」「ハンド」「選択肢」「解答」「解説」の順序が正しいこと

### Q: Supabaseへのインポートで文字化けが発生する

**A**: CSVファイルのエンコーディングを確認してください。

```bash
# UTF-8エンコーディングを確認
file quizzes.csv

# 必要に応じて変換
iconv -f SHIFT_JIS -t UTF-8 quizzes_sjis.csv > quizzes.csv
```

### Q: プロフィール設定モーダルが表示されない

**A**: 以下を確認してください：

1. `profiles` テーブルにレコードが作成されているか
2. ユーザーの `user_id` が正しく取得できているか
3. モーダルの表示条件が正しく設定されているか

```typescript
// デバッグ用
const { data: profile } = await supabase
  .from('profiles')
  .select('*')
  .eq('id', userId)
  .single();

console.log('Profile:', profile); // 確認用
```

## 次のステップ

1. **テーブル作成**: 上記のSQLを実行してテーブルを作成
2. **データインポート**: `quiz_data_converter.py` でデータを変換し、Supabaseにインポート
3. **認証フロー**: Googleログイン後のプロフィール設定フローを実装
4. **クイズ出題**: 無料/有料ユーザー別の出題ロジックを実装
5. **テスト**: 各機能を十分にテストしてからリリース

## 参考資料

- [Supabase ドキュメント](https://supabase.com/docs)
- [Next.js ドキュメント](https://nextjs.org/docs)
- [Stripe Subscription ドキュメント](https://stripe.com/docs/billing/subscriptions)
