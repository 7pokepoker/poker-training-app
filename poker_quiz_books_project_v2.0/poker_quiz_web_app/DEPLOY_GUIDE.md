# Nanapoke Poker Quiz App - 公開手順 (Vercel)

このWebアプリをインターネット上に公開するための手順です。
最も簡単で、個人開発者に人気のある **Vercel (バーセル)** というサービスを使います。無料枠で十分運用できます。

## 前提
- GitHubのアカウントを持っていること（持っていなければ作成してください）

## 手順

### 1. GitHubにコードをアップロードする
まず、手元のコードをGitHubのリポジトリにプッシュします。

1.  GitHubで新しいリポジトリを作成する（例: `poker-quiz-app`）。
2.  ターミナルで以下のコマンドを実行して、GitHubと連携させます。

```bash
# 1. gitの初期化（まだしていなければ）
git init

# 2. 全ファイルをステージング
git add .

# 3. コミット
git commit -m "Initial commit"

# 4. リモートリポジトリを追加（URLは自分のものに変えてください）
git remote add origin https://github.com/YOUR_USERNAME/poker-quiz-app.git

# 5. プッシュ
git branch -M main
git push -u origin main
```

### 2. Vercelでデプロイする
1.  [Vercel](https://vercel.com/) にアクセスし、GitHubアカウントでログインします。
2.  ダッシュボードの **"Add New..."** -> **"Project"** をクリックします。
3.  先ほど作った `poker-quiz-app` リポジトリが表示されるので、**"Import"** をクリックします。
4.  設定画面になりますが、Next.jsを自動認識してくれるので、基本的には何も変えずに **"Deploy"** をクリックするだけでOKです。
5.  1分ほど待つと、花吹雪が舞ってデプロイ完了です！

### 3. 公開URLを確認する
デプロイが完了すると、`https://poker-quiz-app.vercel.app` のようなURLが発行されます。
これがあなたのWebアプリの公開URLです。スマホからでもアクセスできます。

### 4. (任意) 独自ドメインを設定する
`nanapoke.com` のような独自のURLにしたい場合は、Vercelの管理画面の "Domains" から設定できます（ドメインの購入が必要です）。最初はVercelの初期ドメインのままで十分です。

---

**注意点:**
- 公開すると世界中からアクセス可能になります。
- クイズの内容やリンク先（Note）が正しいか、公開前に必ず確認してください。
