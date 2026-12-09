# 技術選定・設計判断の記録

## 1. Next.js + TypeScript + Tailwind CSS を使う

- **決めたこと**：Next.js（App Router）、TypeScript、Tailwind CSS
- **理由**：Vercel と相性がよく、公開までが早い。TypeScript は型でミスを事前に見つけられる


## 2. 最初のデータ保存は localStorage にする

- **決めたこと**：まずブラウザの localStorage に保存する
- **理由**：サーバーの準備が要らず、画面の機能づくりに集中できる
- **後で変えること**：ブラウザごとに別データになるため、DB（Supabase）に移す

## 3. データ処理を useCompanies に集約する

- **決めたこと**：保存・取得・更新の処理を `lib/useCompanies.ts` に集約する
- **理由**：画面の部品が保存方法を知らずに済み、DB への切り替えで画面側をほとんど変えずに済む

## 4. DB は Supabase（PostgreSQL）を使う

- **決めたこと**：（12章の後に更新する）
- **理由**：（無料枠がある、PostgreSQL の SQL をそのまま学べる、など自分の言葉で）

## 5. 認証は Supabase Auth、データの分離は RLS で行う

- **決めたこと**：メールとパスワードのログインを Supabase Auth で実装し、RLS で `user_id` が本人の行だけを許可する
- **理由**：パスワードの保管を自分で実装せずに済み、DB 側でデータを守れる（アプリのコードに不備があっても、他人のデータは読めない）
- **デモ用の割り切り**：メール確認はオフにしている。本番では、確認メールと Custom SMTP を設定する