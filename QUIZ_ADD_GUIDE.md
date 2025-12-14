# PokerDrill クイズ追加ガイド

このガイドでは、PokerDrillにクイズを追加する方法を説明します。

## 📋 概要

クイズはJSON形式で管理されます。新しいセクション（章）を追加する場合と、既存のセクションにクイズを追加する場合で手順が異なります。

---

## 🚀 クイズ追加の3つのステップ

### ステップ1: JSONファイルを準備する

`QUIZ_TEMPLATE.json` をコピーして、新しいクイズデータを作成します。

**ファイル名の例：**
```
quizzes_chapter2.json
quizzes_chapter3.json
```

### ステップ2: JSONの構造を理解する

#### セクション情報（新規セクションの場合）
```json
{
  "section": {
    "title": "第2章：ポストフロップ戦略",
    "description": "フロップ以降の戦略を学びます",
    "order": 2
  },
  "quizzes": [ ... ]
}
```

| フィールド | 説明 | 例 |
| :--- | :--- | :--- |
| `title` | セクションのタイトル | 「第2章：ポストフロップ戦略」 |
| `description` | セクションの説明 | 「フロップ以降の戦略を学びます」 |
| `order` | 表示順序（1から始まる） | 2 |

#### クイズ情報
```json
{
  "sectionId": 2,
  "category": "フロップ戦略",
  "difficulty": "medium",
  "stackDepth": 100,
  "numPlayers": 9,
  "heroPosition": "BTN",
  "situationText": "ハイローラー、9人テーブル、スタック100BB。あなたはBTN。...",
  "heroHand": "A♠K♠",
  "options": [
    { "id": 1, "text": "ベット" },
    { "id": 2, "text": "チェック" }
  ],
  "correctOptionId": 1,
  "explanation": "A♠K♠はハイカードですが、フロップはあなたのレンジに有利です。..."
}
```

| フィールド | 説明 | 値の例 |
| :--- | :--- | :--- |
| `sectionId` | セクションID（後述） | 2 |
| `category` | カテゴリ名 | 「フロップ戦略」「3ベット応酬」 |
| `difficulty` | 難易度 | `easy` / `medium` / `hard` |
| `stackDepth` | スタック（BB単位） | 100 |
| `numPlayers` | テーブル人数 | 9 |
| `heroPosition` | プレイヤーのポジション | `UTG` / `MP` / `CO` / `BTN` / `SB` / `BB` |
| `situationText` | 問題の状況説明 | 「ハイローラー、9人テーブル...」 |
| `heroHand` | プレイヤーのハンド | `A♠K♠` / `Q♥Q♦` |
| `options` | 選択肢の配列 | `[{id: 1, text: "ベット"}, ...]` |
| `correctOptionId` | 正解の選択肢ID | 1 |
| `explanation` | 解説 | 「このハンドは...」 |

### ステップ3: クイズをデータベースに投入する

#### 方法1: 自動スクリプトを使用（推奨）

1. JSONファイルを `/home/ubuntu/poker_drill/` に保存します
2. 以下のコマンドを実行します：

```bash
cd /home/ubuntu/poker_drill
npx tsx server/import-quizzes.ts quizzes_chapter2.json
```

#### 方法2: 手動でデータベースに投入

エンジニアに以下の情報を提供してください：

1. JSONファイルのパス
2. セクション情報（新規セクションの場合）
3. クイズデータ

---

## 📝 クイズ作成のコツ

### ポジション表記
- **UTG**: Under The Gun（最初のアクション）
- **MP**: Middle Position（中盤）
- **CO**: Cutoff（カットオフ）
- **BTN**: Button（ボタン）
- **SB**: Small Blind（スモールブラインド）
- **BB**: Big Blind（ビッグブラインド）

### ハンド表記
- **スーテッド（同じスート）**: `A♠K♠`
- **オフスーツ（異なるスート）**: `K♥T♠`
- **ペア**: `Q♥Q♦`

### 難易度の選択基準
- **easy**: 初心者向け。基本的な戦略
- **medium**: 中級者向け。バランスの取れた判断
- **hard**: 上級者向け。複雑な状況判断

### 選択肢の作成
- 2〜3個の選択肢を用意します
- 正解と不正解の選択肢が明確に異なるようにします
- 選択肢のIDは1から始まります

### 解説の書き方
- 正解を選ぶべき理由を説明します
- ポーカー理論に基づいた説明を心がけます
- 初心者にも分かるように、専門用語は説明します

---

## 🔧 トラブルシューティング

### JSONファイルが読み込めない
- JSONの形式が正しいか確認してください（[JSONバリデーター](https://jsonlint.com/)を使用）
- ファイルの文字コードがUTF-8であることを確認してください

### クイズが表示されない
- `sectionId` が存在するセクションのIDと一致しているか確認してください
- データベースに正しく投入されたか、エンジニアに確認してください

### 難易度が反映されない
- `difficulty` の値が `easy` / `medium` / `hard` のいずれかであることを確認してください

---

## 📚 JSONファイルの完全な例

```json
{
  "section": {
    "title": "第3章：ターン・リバー戦略",
    "description": "ターンとリバーでの意思決定を学びます",
    "order": 3
  },
  "quizzes": [
    {
      "sectionId": 3,
      "category": "ターン戦略",
      "difficulty": "medium",
      "stackDepth": 100,
      "numPlayers": 9,
      "heroPosition": "BTN",
      "situationText": "ハイローラー、9人テーブル、スタック100BB。あなたはBTN。プリフロップでレイズ、SBがコール。フロップ: 2♠3♥5♦、ターン: K♠",
      "heroHand": "A♠K♠",
      "options": [
        {
          "id": 1,
          "text": "ベット"
        },
        {
          "id": 2,
          "text": "チェック"
        }
      ],
      "correctOptionId": 1,
      "explanation": "ターンでKが出ました。あなたのA♠K♠はトップペアになりました。ベットしてバリューを取りましょう。"
    }
  ]
}
```

---

## 💡 よくある質問

**Q: 既存のセクションにクイズを追加する場合は？**

A: JSONファイルの `section` フィールドを削除し、`quizzes` 配列だけを保持します。`sectionId` に既存のセクションIDを指定してください。

**Q: 複数のセクションを一度に追加できますか？**

A: はい。JSONファイルに複数のセクションと対応するクイズを記載することで、一度に追加できます。

**Q: クイズを編集・削除したい場合は？**

A: エンジニアに直接データベースの編集を依頼してください。

---

## 📞 サポート

クイズ追加に関する質問や問題がある場合は、エンジニアまでお問い合わせください。
