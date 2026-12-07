"use client";

import { useState } from "react";
import CompanyForm from "../components/CompanyForm";
import CompanyList from "../components/CompanyList";
import type { Company } from "../lib/types";

export default function Home() {
  const [companies, setCompanies] = useState<Company[]>([]);

  const handleAdd = (input: Omit<Company, "id">) => {
    const newCompany: Company = { id: crypto.randomUUID(), ...input };
    setCompanies((prev) => [newCompany, ...prev]);
  };

  const handleDelete = (id: string) => {
    setCompanies((prev) => prev.filter((company) => company.id !== id));
  };

  return (
    <main className="mx-auto max-w-2xl space-y-8 p-8">
      <h1 className="text-3xl font-bold">就活管理アプリ</h1>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">企業を登録</h2>
        <CompanyForm onAdd={handleAdd} />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">登録済みの企業</h2>
        <CompanyList companies={companies} onDelete={handleDelete} />
      </section>
    </main>
  );
}
