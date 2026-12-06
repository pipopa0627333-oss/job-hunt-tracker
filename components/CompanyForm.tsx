"use client";

import { useState, type FormEvent } from "react";
import { STATUSES, type Status, type Company } from "../lib/types";

type Props = {
  onAdd: (company: Omit<Company, "id">) => void;
};

export default function CompanyForm({ onAdd }: Props) {
  const [name, setName] = useState("");
  const [appliedDate, setAppliedDate] = useState("");
  const [status, setStatus] = useState<Status>("応募前");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim() === "") return;

    onAdd({ name: name.trim(), appliedDate, status });

    setName("");
    setAppliedDate("");
    setStatus("応募前");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-gray-300 p-4"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-medium">
          企業名
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="mt-1 w-full rounded border border-gray-300 p-2"
        />
      </div>

      <div>
        <label htmlFor="appliedDate" className="block text-sm font-medium">
          応募日
        </label>
        <input
          id="appliedDate"
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          required
          className="mt-1 w-full rounded border border-gray-300 p-2"
        />
      </div>

      <div>
        <label htmlFor="status" className="block text-sm font-medium">
          ステータス
        </label>
        <select
          id="status"
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          className="mt-1 w-full rounded border border-gray-300 p-2"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        登録する
      </button>
    </form>
  );
}
