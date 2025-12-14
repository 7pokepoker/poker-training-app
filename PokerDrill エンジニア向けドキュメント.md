# PokerDrill エンジニア向けドキュメント

## 📋 ドキュメント一覧

このプロジェクトに含まれるドキュメントは以下の通りです。**必ず全て読んでください**。

| ファイル | 説明 | 優先度 |
| :--- | :--- | :--- |
| `poker_prd_v2.md` | 完全版の要件定義書。プロジェクト概要、技術スタック、データモデル、機能要件を記載 | 🔴 必須 |
| `IMPLEMENTATION_GUIDE.md` | 実装ガイド。データ準備、Supabaseセットアップ、プライバシー実装、トラブルシューティング | 🔴 必須 |
| `quiz_data_converter.py` | クイズテキストをCSV/JSON/SQL形式に変換するPythonスクリプト | 🟠 重要 |
| このファイル | エンジニア向けの概要と進め方 | 🟠 重要 |

## 🚀 クイックスタート

### 1. 環境構築（15分）

```bash
# リポジトリのクローン
git clone <repository-url>
cd poker-drill

# 依存関係のインストール
npm install
pnpm install  # または pnpm を使用

# 環境変数の設定
cp .env.example .env.local
# .env.local を編集して、Supabase認証情報を設定
```

### 2. データベースセットアップ（10分）

```bash
# Supabaseプロジェクトの作成
# https://supabase.com/dashboard にアクセス

# テーブル作成SQL（IMPLEMENTATION_GUIDE.md に記載）を実行
# Supabase SQL Editor から実行
```

### 3. クイズデータの取り込み（5分）

```bash
# テキストデータをCSV形式に変換
python3 quiz_data_converter.py quizzes.txt quizzes.csv

# Supabaseにインポート
# Supabase Table Editor から quizzes.csv をアップロード
```

### 4. 開発サーバーの起動（5分）

```bash
npm run dev
# または
pnpm dev

# http://localhost:3000 でアクセス可能
```

## 📊 プロジェクト構成

```
poker-drill/
├── src/
│   ├── app/              # Next.js App Router
│   ├── components/       # React コンポーネント
│   ├── lib/
│   │   ├── supabase.ts   # Supabase クライアント
│   │   └── quizService.ts # クイズ取得ロジック
│   └── styles/           # Tailwind CSS
├── public/               # 静的ファイル
├── quiz_data_converter.py # データ変換スクリプト
├── poker_prd_v2.md      # 要件定義書
├── IMPLEMENTATION_GUIDE.md # 実装ガイド
└── README.md            # プロジェクト README
```

## 🔑 重要な実装ポイント

### ⚠️ プライバシー実装（最優先）

**必ず実装してください**：

1. **Googleの実名を表示しない**
   - `auth.users` の `raw_user_meta_data->name` は絶対に画面に表示しない
   - 必ず `profiles.display_name` を使用する

2. **プロフィール設定モーダルの実装**
   - 初回ログイン時に強制表示
   - ポーカーネーム（必須）とTwitter ID（任意）を入力させる

3. **RLSポリシーの設定**
   - `profiles` テーブルに対して、適切なセキュリティポリシーを設定
   - 詳細は `IMPLEMENTATION_GUIDE.md` を参照

### 📈 スケーラビリティ

- **11万件のクイズデータ** に対応するため、適切なインデックスを設定
- クエリは必ず必要なカラムのみ選択
- ISR（Incremental Static Regeneration）を活用してキャッシング

### 💳 課金機能

- Stripe Subscription を使用
- `subscriptions` テーブルで課金状態を管理
- 無料会員は「今日の10問」のみアクセス可能
- 有料会員は全問無制限アクセス

## 🧪 テスト項目

開発完了前に、以下のテストを実施してください：

| テスト項目 | 確認内容 |
| :--- | :--- |
| Googleログイン | ログイン後、プロフィール設定モーダルが表示されるか |
| プロフィール設定 | ポーカーネームが正しく保存されるか |
| 実名非表示 | Googleの実名が画面に表示されないか |
| クイズ出題 | 無料会員は10問、有料会員は無制限に出題されるか |
| 正答率計算 | ダッシュボードの正答率が正しく計算されるか |
| キャッシング | ISRが正しく機能しているか |

## 📞 質問・問題報告

実装中に問題が発生した場合は、以下の手順で対応してください：

1. **IMPLEMENTATION_GUIDE.md のトラブルシューティング** を確認
2. **Supabase ドキュメント** で該当する機能を確認
3. **GitHub Issues** で既知の問題を確認
4. 上記で解決しない場合は、**チームリーダーに報告**

## 📅 開発スケジュール（目安）

| フェーズ | 期間 | 内容 |
| :--- | :--- | :--- |
| Phase 1 | 1-2日 | 環境構築、データベースセットアップ |
| Phase 2 | 2-3日 | 認証フロー、プロフィール設定の実装 |
| Phase 3 | 2-3日 | クイズ出題ロジックの実装 |
| Phase 4 | 2-3日 | ダッシュボード、分析機能の実装 |
| Phase 5 | 1-2日 | テスト、バグ修正 |

## 🎯 成功基準

このプロジェクトが成功したと判断される条件：

- ✅ Googleログイン後、プロフィール設定モーダルが表示される
- ✅ ユーザーの実名が一切表示されない
- ✅ 無料会員は「今日の10問」のみアクセス可能
- ✅ 有料会員は全問無制限にアクセス可能
- ✅ ダッシュボードで正答率が正しく表示される
- ✅ 11万件のクイズデータが正常に動作する
- ✅ ページロード時間が 2秒以内

## 🔗 参考リンク

- [Supabase 公式ドキュメント](https://supabase.com/docs)
- [Next.js 公式ドキュメント](https://nextjs.org/docs)
- [Tailwind CSS 公式ドキュメント](https://tailwindcss.com/docs)
- [Stripe Billing ドキュメント](https://stripe.com/docs/billing)
- [TypeScript 公式ドキュメント](https://www.typescriptlang.org/docs/)

## 📝 変更ログ

### v2.0 (2025-12-07)

- ✨ プライバシー保護機能を追加（ポーカーネーム表示）
- ✨ `profiles` テーブルを新規追加
- 📝 実装ガイドを大幅に拡充
- 🔧 データ変換スクリプトを改善

### v1.0 (初版)

- 🎉 プロジェクト初版リリース

---

**最後に**: このドキュメントは定期的に更新されます。開発中に不明な点があれば、遠慮なく質問してください。

**Happy Coding! 🚀**
