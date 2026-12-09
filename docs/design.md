# 設計資料

## 1. 概要

就職活動の応募管理アプリ。1人の利用者が、応募企業と面接メモを管理する。

## 2. 機能一覧

| 機能 | 内容 | 状態 |
|---|---|---|
| 企業の登録 | 企業名・応募日・ステータスを入力して登録 | 完了 |
| 企業の編集・削除 | 登録内容の修正、削除 | 完了 |
| ステータス絞り込み | ステータス別に一覧を絞る | 完了 |
| 面接メモ | 企業ごとに日付つきメモを複数登録 | 完了 |
| DB 保存 | Supabase（PostgreSQL）に保存 | （完了したら更新） |
| ログイン | ユーザーごとのデータ分離 | 完了 |

## 3. 画面構成

1画面構成。上から「企業登録フォーム」「ステータス絞り込みボタン」「企業一覧（各行に面接メモ欄）」。

## 4. データ設計

企業1社に対して、面接メモが複数ある（1対多）。

```mermaid
erDiagram
  users ||--o{ companies : owns
  companies ||--o{ interview_notes : has
  users {
    uuid id PK
  }
  companies {
    uuid id PK
    uuid user_id FK
    text name
    date applied_date
    text status
  }
  interview_notes {
    uuid id PK
    uuid company_id FK
    date note_date
    text content
  }
```


- `status` は「応募前 / 選考中 / 内定 / 不合格」のいずれか
- 企業を削除したら、その企業の面接メモも一緒に削除する

## 5. 画面部品の構成

```
app/page.tsx（全体・絞り込み）
├─ CompanyForm（登録フォーム）
└─ CompanyList（一覧）
    └─ CompanyItem（1行分・編集モード）
        └─ InterviewNotes（面接メモ）
lib/useCompanies.ts（データの読み書きをまとめた部品）
```

## 6. 今後の課題

- テストの追加
