# 銀行目線 財務診断システム Ver.0

Next.js + TypeScript + Tailwind CSSで作成したローカル動作のMVPです。

## 機能

- 顧客情報入力
- 業種選択
- 社長アンケート15問
- 決算書主要項目入力
- 実態財務チェック
- 診断結果表示
- A4印刷向けレポート表示
- localStorageによる途中保存

## 起動

```bash
pnpm install
pnpm dev
```

PowerShellで `pnpm` が使えない場合は、次のように `npm.cmd` から起動します。

```bash
npm.cmd install
npm.cmd run dev
```

## ビルド

```bash
pnpm build
```

PowerShellで `npm.ps1` が実行ポリシーにより止まる場合は、次のコマンドで確認します。

```bash
npm.cmd run build
```

この環境ではTurbopackがNodeワーカー起動時にブロックされるため、`dev`と`build`はWebpackモードで実行する設定にしています。

## 現在の本番ビルド確認

確認日: 2026-06-08

```bash
npm.cmd run build
```

結果: 成功

確認できた出力:

- Next.js 16.2.7
- `next build --webpack`
- Production build compiled successfully
- TypeScript check passed
- Static route generated: `/`

## 現在の認証状態

このMVPはSupabase Authのメールアドレス＋パスワードログインに対応しています。

- 未ログイン時はログイン画面を表示します
- ログイン後は診断トップ画面を表示します
- ヘッダーからログアウトできます
- AuthセッションはブラウザのlocalStorageに保存します
- 診断データも現時点ではlocalStorage保存です

Supabase Databaseへの顧客データ保存はまだ未実装です。

## Supabaseプロジェクト作成手順

1. [Supabase Dashboard](https://supabase.com/dashboard) を開く
2. Supabaseアカウントでログインする
3. `New project` を押す
4. Organizationを選択する
5. Project nameを入力する
   - 例: `bank-financial-diagnosis`
6. Database Passwordを設定する
   - このパスワードはあとで必要になる可能性があるため、安全な場所に保管する
7. Regionを選択する
   - 日本から使う場合は、近いリージョンを選ぶ
8. `Create new project` を押す
9. プロジェクト作成が完了するまで待つ

## Supabase URLとanon keyの取得手順

1. 作成したSupabaseプロジェクトを開く
2. 画面上部またはサイドバーの `Connect` を開く
3. Project URLをコピーする
   - 形式: `https://xxxxxxxxxxxxxxxxxxxx.supabase.co`
4. anon public keyをコピーする
   - `anon` または `publishable` と表示されている公開用キーを使う
5. `service_role` keyはブラウザ用に使わない
   - `service_role` は強い権限を持つため、`.env.local` やVercelの公開環境変数には入れない

## Supabase Emailログイン設定手順

1. Supabase Dashboardで対象プロジェクトを開く
2. `Authentication` を開く
3. `Providers` を開く
4. `Email` を選択する
5. Email providerを有効化する
6. メール確認を必須にするか決める
   - 最初の動作確認では、管理画面で作成した確認済みユーザーを使うと簡単
7. 設定を保存する

## Supabaseユーザー作成手順

最初の確認では、Supabase Dashboardからテストユーザーを作成します。

1. Supabase Dashboardで対象プロジェクトを開く
2. `Authentication` を開く
3. `Users` を開く
4. `Add user` を押す
5. ログインに使うメールアドレスを入力する
6. ログインに使うパスワードを入力する
7. Auto Confirm User、Confirm email、Email Confirmなどの確認済みにする設定がある場合は有効にする
8. ユーザーを作成する
9. 作成したメールアドレスとパスワードを控える

本番運用でユーザー自身にサインアップさせるか、管理者がユーザーを作成するかは今後決めます。

## .env.local設定手順

ローカルでログイン確認するには、プロジェクトルートに `.env.local` を作成します。

対象フォルダ:

```text
C:\Users\中西　昂介\Documents\Codex\2026-06-05\files-mentioned-by-the-user-txt
```

作成するファイル:

```text
.env.local
```

記入例:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

注意:

- `NEXT_PUBLIC_SUPABASE_URL` にはSupabaseのProject URLを入れる
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` にはanon public keyを入れる
- `NEXT_PUBLIC_SITE_URL` はローカル確認では `http://localhost:3000` にする
- `.env.local` はGit管理しない
- `.env.local` を作成または変更したら、開発サーバーを再起動する

## ログイン確認手順

1. `.env.local` が作成済みであることを確認する
2. ターミナルでアプリのフォルダへ移動する

```bash
cd C:\Users\中西　昂介\Documents\Codex\2026-06-05\files-mentioned-by-the-user-txt
```

3. 開発サーバーを起動する

```bash
npm.cmd run dev
```

4. ブラウザで開く

```text
http://localhost:3000
```

5. ログイン画面が表示されることを確認する
6. Supabaseで作成したメールアドレスとパスワードを入力する
7. `ログイン` を押す
8. 診断トップ画面が表示されることを確認する
9. 右上またはヘッダーの `ログアウト` を押す
10. ログイン画面に戻ることを確認する
11. もう一度ログインし、ページを再読み込みしてもログイン状態が復元されるか確認する

うまくいかない場合:

- `.env.local` のURLとkeyに余分な空白がないか確認する
- `.env.local` 作成後に開発サーバーを再起動したか確認する
- SupabaseのEmail providerが有効か確認する
- Supabaseのユーザーが確認済みになっているか確認する
- パスワードを打ち間違えていないか確認する

## Vercelデプロイ設定

Vercelでは以下の設定で公開します。

| 項目 | 設定 |
| --- | --- |
| Framework Preset | Next.js |
| Install Command | `pnpm install` |
| Build Command | `pnpm build` |
| Output Directory | `.next` |
| Root Directory | このREADMEがあるプロジェクトルート |

`pnpm-lock.yaml` があるため、Vercelではpnpmでのインストールを想定します。

## GitHubリポジトリ作成手順

Vercelへ公開するには、まず現在のソースコードをGitHubリポジトリへ登録します。

1. [GitHub](https://github.com/) を開く
2. 右上の `+` から `New repository` を選ぶ
3. Repository nameを入力する
   - 例: `bank-financial-diagnosis`
4. Public / Privateを選ぶ
   - 業務用・顧客情報を扱う前提ならPrivate推奨
5. `Add a README file` はオフにする
   - 既にこのプロジェクトにREADMEがあるため
6. `.gitignore` とLicenseも追加しない
   - 既に `.gitignore` があるため
7. `Create repository` を押す
8. 作成後に表示されるリポジトリURLを控える

## 現在のソースコードをGitHubへ登録する手順

アプリのフォルダで以下を実行します。

対象フォルダ:

```text
C:\Users\中西　昂介\Documents\Codex\2026-06-05\files-mentioned-by-the-user-txt
```

コマンド例:

```bash
cd C:\Users\中西　昂介\Documents\Codex\2026-06-05\files-mentioned-by-the-user-txt
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-account/bank-financial-diagnosis.git
git push -u origin main
```

注意:

- `.env.local` はGitHubへ上げない
- `.gitignore` に `.env` と `.env*.local` が入っていることを確認する
- `node_modules` と `.next` はGitHubへ上げない
- Gitが使えない場合は、GitHub Desktopで同じフォルダを選んでPublishする

## Vercelプロジェクト作成とGitHub連携手順

1. [Vercel Dashboard](https://vercel.com/dashboard) を開く
2. GitHubアカウントでログインする
3. `Add New...` > `Project` を選ぶ
4. GitHub連携を求められたら許可する
5. GitHubに登録した `bank-financial-diagnosis` リポジトリを選ぶ
6. Framework Presetが `Next.js` になっていることを確認する
7. Root Directoryはリポジトリ直下のままにする
8. Build Commandは `pnpm build` を使う
9. Install Commandは `pnpm install` を使う
10. 環境変数を設定する
11. `Deploy` を押す
12. デプロイ完了後に発行された本番URLを控える

本番URLの例:

```text
https://bank-financial-diagnosis.vercel.app
```

## Vercelに登録する環境変数

VercelのProject Settings > Environment Variablesで、Production環境に以下を登録します。

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

設定手順:

1. Vercel Dashboardで対象プロジェクトを開く
2. `Settings` を開く
3. `Environment Variables` を開く
4. `NEXT_PUBLIC_SUPABASE_URL` を追加する
5. `NEXT_PUBLIC_SUPABASE_ANON_KEY` を追加する
6. `NEXT_PUBLIC_SITE_URL` を追加する
7. EnvironmentはProductionを選ぶ
8. 必要に応じてPreviewにも同じ値を入れる
9. 保存後、Productionを再デプロイする

Preview環境も使う場合は、Previewにも同じ `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` を設定します。`NEXT_PUBLIC_SITE_URL` はPreviewでは固定せず、実装側でVercelのPreview URLを使う設計にすると認証リダイレクトの事故を減らせます。

## localhost開発環境

ローカル開発では、上記の `.env.local設定手順` に沿って以下を設定します。

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

`.env.local` は秘密情報を含むためGit管理しません。必要な変数名は `.env.example` を参照します。

## Supabase Authを本番URLで使うための設定

Supabase Dashboardで以下を設定します。

1. 対象プロジェクトを開く
2. Authentication > Providers > Email を開く
3. Email providerを有効化する
4. メールアドレス＋パスワードでログインするユーザーを作成する
5. Authentication > URL Configuration を開く
6. Site URLにVercel本番URLを設定する
7. Redirect URLsに本番URLとローカルURLを追加する
8. Vercelの環境変数を設定後、Productionを再デプロイする

設定例:

| 用途 | URL |
| --- | --- |
| Site URL | `https://your-app.vercel.app` |
| 本番URL | `https://your-app.vercel.app` |
| 本番Callback URL | `https://your-app.vercel.app/auth/callback` |
| ローカルURL | `http://localhost:3000` |
| ローカルCallback URL | `http://localhost:3000/auth/callback` |

現在の実装はメールアドレス＋パスワードログインのため、OAuth用のコールバック画面は使っていません。ただし、将来OAuthやマジックリンクを使う場合に備えてCallback URLも登録しておくと安全です。

## Supabase Site URL / Redirect URLs設定手順

Vercel本番URLが発行されたら、Supabase側にもそのURLを登録します。

1. Supabase Dashboardで対象プロジェクトを開く
2. `Authentication` を開く
3. `URL Configuration` を開く
4. `Site URL` にVercel本番URLを入力する
   - 例: `https://bank-financial-diagnosis.vercel.app`
5. `Redirect URLs` に以下を追加する

```text
https://bank-financial-diagnosis.vercel.app
https://bank-financial-diagnosis.vercel.app/auth/callback
http://localhost:3000
http://localhost:3000/auth/callback
```

6. 保存する
7. Vercel側を再デプロイする

現在のメールアドレス＋パスワードログインではCallback URLは直接使いません。ただし将来マジックリンクやOAuthを使う場合に備えて登録します。

## 本番URLでログイン確認する手順

1. VercelのProduction Deployが成功していることを確認する
2. Vercel本番URLを開く
3. ログイン画面が表示されることを確認する
4. Supabaseで作成したユーザーのメールアドレスとパスワードを入力する
5. `ログイン` を押す
6. 診断トップ画面が表示されることを確認する
7. ヘッダーの `ログアウト` を押す
8. ログイン画面に戻ることを確認する
9. 再ログインし、ページを再読み込みしてログイン状態が復元されるか確認する
10. 問題なければ本番URLをブラウザのお気に入りに登録する

## お気に入りURLから利用可能にする最終手順

1. GitHubへソースコードを登録する
2. VercelでGitHubリポジトリをImportする
3. VercelにProduction環境変数を登録する
4. VercelでProduction Deployを実行する
5. Vercel本番URLをコピーする
6. SupabaseのSite URLにVercel本番URLを設定する
7. SupabaseのRedirect URLsにVercel本番URLとlocalhostを設定する
8. Vercel本番URLでログイン確認する
9. 診断トップ画面が表示されることを確認する
10. ブラウザのお気に入りにVercel本番URLを登録する

## 公開後の確認項目

- Vercel本番URLを開ける
- ログイン画面が表示される
- Supabase Authでログインできる
- ログイン後に診断トップ画面へ遷移する
- ログアウトできる
- `http://localhost:3000` の開発環境も引き続き動作する
- 本番URLをブラウザのお気に入りに登録し、再アクセスできる

## 認証実装メモ

現在の認証は `@supabase/supabase-js` ではなく、Supabase Auth REST APIを直接呼び出しています。

理由:

- この作業環境でnpm registryからのパッケージ取得がタイムアウトしたため
- 本番・localhostともに `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` で動かせるため

実装ファイル:

- `lib/supabaseAuth.ts`
- `components/LoginForm.tsx`
- `app/page.tsx`
- `components/AppShell.tsx`
