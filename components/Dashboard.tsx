"use client";

import { useState } from "react";
import CompanyForm from "./CompanyForm";
import CompanyList from "./CompanyList";
import { useCompanies } from "../lib/useCompanies";
import { STATUSES, type Status } from "../lib/types";

type Filter = "すべて" | Status;
const FILTERS: Filter[] = ["すべて", ...STATUSES];

type Props = {
  email: string;
  onSignOut: () => void;
};

export default function Dashboard({ email, onSignOut }: Props) {
  const {
    companies,
    loading,
    error,
    addCompany,
    updateCompany,
    deleteCompany,
    addNote,
    deleteNote,
  } = useCompanies();
  const [filter, setFilter] = useState<Filter>("すべて");

  const visibleCompanies =
    filter === "すべて"
      ? companies
      : companies.filter((company) => company.status === filter);

  const countOf = (f: Filter) =>
    f === "すべて"
      ? companies.length
      : companies.filter((company) => company.status === f).length;

  const emptyMessage =
    companies.length === 0
      ? "まだ企業が登録されていません。"
      : "このステータスの企業はありません。";

  return (
    <main className="mx-auto max-w-2xl space-y-8 p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">就活管理アプリ</h1>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-gray-500">{email}</span>
          <button
            type="button"
            onClick={onSignOut}
            className="rounded border border-gray-300 px-3 py-1 hover:bg-gray-50"
          >
            ログアウト
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          エラー：{error}
        </p>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">企業を登録</h2>
        <CompanyForm onAdd={addCompany} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">登録済みの企業</h2>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-3 py-1 text-sm ${
                filter === f
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-300 hover:bg-gray-50"
              }`}
            >
              {f}（{countOf(f)}）
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-gray-500">読み込み中...</p>
        ) : (
          <CompanyList
            companies={visibleCompanies}
            emptyMessage={emptyMessage}
            onUpdate={updateCompany}
            onDelete={deleteCompany}
            onAddNote={addNote}
            onDeleteNote={deleteNote}
          />
        )}
      </section>
    </main>
  );
}
