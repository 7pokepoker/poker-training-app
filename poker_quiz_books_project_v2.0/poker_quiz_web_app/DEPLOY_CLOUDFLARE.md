# Nanapoke Poker Quiz App - 公開手順 (Cloudflare Pages)

このWebアプリを **Cloudflare Pages** を使って無料で公開する手順です。
商用利用もOKなので、安心してNoteへの誘導や宣伝に使えます。

## 前提
- GitHubのアカウントを持っていること
- Cloudflareのアカウントを作成すること（無料）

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

### 2. Cloudflare Pagesでデプロイする
1.  [Cloudflare](https://dash.cloudflare.com/sign-up) にアクセスし、アカウントを作成（またはログイン）します。
2.  ダッシュボード左側のメニューから **"Workers & Pages"** をクリックします。
3.  **"Create application"** -> **"Pages"** タブ -> **"Connect to Git"** をクリックします。
4.  GitHubアカウントと連携し、先ほど作った `poker-quiz-app` リポジトリを選択して **"Begin setup"** をクリックします。

### 3. ビルド設定を行う
設定画面で以下のように入力します（重要！）。

- **Project name**: そのままでOK（例: `poker-quiz-app`）
- **Production branch**: `main`
- **Framework preset**: `Next.js` を選択
- **Build command**: `npx @cloudflare/next-on-pages@1`
- **Build output directory**: `.vercel/output/static`
- **Node.js Version**: 環境変数設定で `NODE_VERSION` : `20` を指定することを推奨（設定画面の下の方にあります）

**注意:** Next.js App RouterをCloudflare Pagesで動かすには、少し特殊な設定が必要です。
以下のコマンドをプロジェクトのルートで実行して、必要なパッケージを追加してください。

```bash
npm install --save-dev @cloudflare/next-on-pages
```

そして、`package.json` の `scripts` に以下を追加・変更します。

```json
"pages:build": "npx @cloudflare/next-on-pages",
```

### 4. デプロイ実行
設定が完了したら **"Save and Deploy"** をクリックします。
数分待つと、`https://poker-quiz-app.pages.dev` のようなURLが発行されます。

これで公開完了です！

---

**補足:**
- Cloudflare Pagesは非常に高速で、世界中どこからでも快適にアクセスできます。
- 独自ドメイン（例: `nanapoke.com`）の設定もCloudflareのダッシュボードから無料で行えます。
