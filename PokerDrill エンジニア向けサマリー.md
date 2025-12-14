# PokerDrill エンジニア向けサマリー

## 📌 プロジェクト概要

**PokerDrill** は、Noteで販売中のポーカークイズ（約11万問）をSaaS化したアプリです。ユーザーは隙間時間でGTO（Game Theory Optimal）感覚を養うことができます。

### ビジネスモデル

| プラン | 価格 | 機能 |
| :--- | :--- | :--- |
| Free | 無料 | 1日10問制限、履歴閲覧不可 |
| Pro | ¥2,980/月 | 全問無制限、カテゴリ別出題、詳細分析 |

## 🛠 技術スタック

```
Frontend:  Next.js (App Router) + TypeScript + Tailwind CSS
Backend:   Supabase (PostgreSQL) + Auth
Payment:   Stripe Subscription
Deploy:    Vercel
```

## 📦 提供ファイル

このパッケージに含まれるファイルは以下の通りです：

### 1. 要件定義書
- **ファイル**: `poker_prd_v2.md`
- **内容**: プロジェクト概要、技術スタック、データモデル、機能要件、画面遷移図
- **読むべき人**: 全員（最初に読んでください）

### 2. 実装ガイド
- **ファイル**: `IMPLEMENTATION_GUIDE.md`
- **内容**: データ準備、Supabaseセットアップ、プライバシー実装、トラブルシューティング
- **読むべき人**: 全員（実装前に必ず読んでください）

### 3. エンジニア向けドキュメント
- **ファイル**: `README_FOR_ENGINEERS.md`
- **内容**: クイックスタート、プロジェクト構成、重要ポイント、テスト項目
- **読むべき人**: 全員（開発中の参考資料）

### 4. データ変換スクリプト
- **ファイル**: `quiz_data_converter.py`
- **用途**: テキスト形式のクイズをCSV/JSON/SQL形式に変換
- **使用方法**: 下記参照

### 5. このファイル
- **ファイル**: `ENGINEER_SUMMARY.md`
- **内容**: 全体的なサマリーと読む順序

## 🚀 実装の進め方

### ステップ1: ドキュメントを読む（30分）

以下の順序で読んでください：

1. **このファイル** (5分) - 全体像を把握
2. **poker_prd_v2.md** (15分) - 要件を理解
3. **IMPLEMENTATION_GUIDE.md** (10分) - 実装方法を確認

### ステップ2: 環境構築（30分）

```bash
# リポジトリのクローン
git clone <repository-url>
cd poker-drill

# 依存関係のインストール
npm install

# 環境変数の設定
cp .env.example .env.local
# Supabase認証情報を設定
```

### ステップ3: データベースセットアップ（20分）

1. Supabaseプロジェクトを作成
2. `IMPLEMENTATION_GUIDE.md` のテーブル作成SQLを実行
3. RLSポリシーを設定

### ステップ4: クイズデータの取り込み（10分）

```bash
# テキストをCSV形式に変換
python3 quiz_data_converter.py quizzes.txt quizzes.csv

# Supabaseにインポート
# Supabase Table Editor から quizzes.csv をアップロード
```

### ステップ5: 開発開始（3-5日）

1. **認証フロー** (1日)
   - Googleログイン実装
   - プロフィール設定モーダル

2. **クイズ出題** (1-2日)
   - 無料会員: 「今日の10問」
   - 有料会員: 無制限出題

3. **ダッシュボード** (1-2日)
   - 正答率表示
   - 分析グラフ

4. **テスト・デプロイ** (1日)

## 🔑 最重要ポイント

### 1. プライバシー保護（最優先）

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

**実装チェックリスト**:
- [ ] `profiles` テーブルが作成されている
- [ ] 初回ログイン時にプロフィール設定モーダルが表示される
- [ ] ユーザー名表示時に必ず `profiles.display_name` を使用している
- [ ] RLSポリシーが正しく設定されている

### 2. データベース設計

**3つのメインテーブル**:

| テーブル | 用途 | 重要なカラム |
| :--- | :--- | :--- |
| `quizzes` | クイズマスター | `category`, `options` (JSONB), `correct_option_id` |
| `user_answers` | 学習履歴 | `user_id`, `quiz_id`, `is_correct`, `answered_at` |
| `profiles` | ユーザープロフィール | `display_name`, `twitter_id` |

**重要**: 必ず以下のインデックスを作成してください：
- `quizzes(category)`
- `quizzes(hero_position)`
- `user_answers(user_id)`
- `user_answers(quiz_id)`

### 3. クイズデータ形式

テキストファイルは以下の形式で統一してください：

```
【クイズ09】

状況: ハイローラー、9人テーブル、スタック100BB。あなたはBTN。あなたがレイズ。SBが3ベット。
アクション: あなたのハンドは A♥Q♥。
あなたの最適なアクションは？
① 4ベット
② コール
解答: ② コール 解説: AQsは非常に強いハンドですが...
```

## 📊 データ変換スクリプトの使い方

### 基本的な使用方法

```bash
# CSV形式に変換（デフォルト）
python3 quiz_data_converter.py input.txt output.csv

# JSON形式に変換
python3 quiz_data_converter.py input.txt output.json --format json

# Supabase用SQL形式に変換
python3 quiz_data_converter.py input.txt output.sql --format sql
```

### 出力形式の説明

#### CSV形式
- 最も汎用的
- Supabase Table Editor から直接インポート可能
- 推奨: 初回インポート時

#### JSON形式
- プログラムでの取り込みに最適
- Node.js/TypeScriptでの処理に便利

#### SQL形式
- Supabase SQL Editor から直接実行可能
- 大量データの一括インポートに最適

## 🧪 テストチェックリスト

開発完了前に、以下の全てをテストしてください：

### 認証・プロフィール
- [ ] Googleログインが動作する
- [ ] 初回ログイン時にプロフィール設定モーダルが表示される
- [ ] ポーカーネームが正しく保存される
- [ ] Twitter IDが保存される（任意）
- [ ] プロフィール編集画面で変更可能

### プライバシー
- [ ] ユーザー名表示箇所で実名が表示されない
- [ ] `profiles.display_name` が表示されている
- [ ] ヘッダー、ランキング、ダッシュボード全てで確認

### クイズ機能
- [ ] 無料会員は「今日の10問」のみ表示
- [ ] 有料会員は無制限に出題
- [ ] 正解/不正解が正しく判定される
- [ ] 解説が表示される

### ダッシュボード
- [ ] 無料会員は分析画面がぼかされている
- [ ] 有料会員は正答率グラフが表示される
- [ ] ポジション別正答率が正しく計算される

### パフォーマンス
- [ ] ページロード時間が 2秒以内
- [ ] 11万件のデータでも動作が遅くない
- [ ] キャッシングが正しく機能している

## 🆘 トラブルシューティング

### よくある問題と解決方法

| 問題 | 原因 | 解決方法 |
| :--- | :--- | :--- |
| クイズデータがパースできない | テキスト形式が違う | `IMPLEMENTATION_GUIDE.md` の形式を確認 |
| Supabaseインポートで文字化け | エンコーディングが違う | UTF-8に変換してから再度実行 |
| プロフィール設定モーダルが表示されない | `profiles` テーブルにレコードがない | テーブル作成SQLを確認 |
| 実名が表示される | 実装が間違っている | コードレビューして `profiles.display_name` を使用 |

詳細は `IMPLEMENTATION_GUIDE.md` の「トラブルシューティング」を参照してください。

## 📞 サポート

実装中に問題が発生した場合：

1. **このドキュメント** で該当する情報を確認
2. **IMPLEMENTATION_GUIDE.md** のトラブルシューティングを確認
3. **Supabase ドキュメント** で該当する機能を確認
4. 上記で解決しない場合は、チームリーダーに報告

## 🎯 成功の定義

このプロジェクトが成功したと判断される条件：

✅ **機能面**
- Googleログイン後、プロフィール設定モーダルが表示される
- ユーザーの実名が一切表示されない
- 無料会員は「今日の10問」のみアクセス可能
- 有料会員は全問無制限にアクセス可能

✅ **パフォーマンス面**
- ページロード時間が 2秒以内
- 11万件のクイズデータが正常に動作
- キャッシングが正しく機能している

✅ **品質面**
- 全テストケースに合格
- バグが報告されていない
- コードレビューに合格

## 📚 参考資料

- [Supabase ドキュメント](https://supabase.com/docs)
- [Next.js ドキュメント](https://nextjs.org/docs)
- [Tailwind CSS ドキュメント](https://tailwindcss.com/docs)
- [Stripe Billing ドキュメント](https://stripe.com/docs/billing)

---

**準備完了！では、開発を始めましょう！🚀**

まずは `poker_prd_v2.md` を読んで、プロジェクト全体を理解してください。
