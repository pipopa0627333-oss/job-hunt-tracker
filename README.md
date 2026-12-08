# 就活管理アプリ（Job Hunt Tracker）

就職活動の応募企業・選考状況・面接メモを一か所で管理する Web アプリです。

**公開URL**：https://job-hunt-tracker-black.vercel.app

![トップ画面](docs/images/home.png)

## 作った理由

就職活動で応募先が増え、スプレッドシートでは面接の振り返りまで管理しにくかった。また、メイン管理ツールをスマホに切り替えるために作成した。ウェブツール作成が初めてだったため自分の課題を解決しながら、Web アプリ開発の一通りの流れを経験したいと考えて作った。

## 主な機能

- 企業の登録・編集・削除
- 選考ステータス（応募前 / 選考中 / 内定 / 不合格）の管理と絞り込み
- 企業ごとの面接メモ（日付つき・複数件）
- データの保存（現在：ブラウザの localStorage ／ DB 導入後：Supabase）

## 使用技術

| 分類 | 技術 |
|---|---|
| フロントエンド | Next.js（App Router）、React、TypeScript、Tailwind CSS |
| データ保存 | localStorage（DB 導入後は Supabase / PostgreSQL に更新） |
| 公開 | Vercel（GitHub と連携して自動デプロイ） |
| 開発環境 | Windows、VS Code、Git / GitHub、Claude（設計相談・コード生成・レビュー） |

## 工夫した点

- データの読み書きを `useCompanies` に集約し、画面の部品が保存方法を知らなくてよい構造にした


## 苦労した点と解決方法

- フォルダの開き方がわからなかった→誤ってファイルを開いていた。
- 存前に VS Code を終了して、書いたコードが消えた→画面を終了するときは必ず「保存済みを終了する」を実行する事
-git push が止まって見えた → ブラウザでの承認待ちだった

詳しい経過は [docs/devlog.md](docs/devlog.md) に記録している

## AI（Claude）の使い方

設計の相談、コードの生成、エラーの原因調査に使った。生成されたコードは、そのまま使わず、動作を確認し、内容を理解したうえで採用・修正した。判断の記録は [docs/decisions.md](docs/decisions.md) にある。

## 設計資料

- [設計（機能・画面・データ）](docs/design.md)
- [技術選定の記録](docs/decisions.md)
- [開発日誌](docs/devlog.md)

## ローカルでの動かし方

```bash
git clone https://github.com/pipopa0627333-oss/job-hunt-tracker.git
cd job-hunt-tracker
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開く。

## 今後の改善

- ログイン機能（ユーザーごとにデータを分ける）
- テストの追加
- 面接メモの検索
