"use client";

import { useState } from "react";
import {
  STATUSES,
  type Company,
  type InterviewNote,
  type Status,
} from "../lib/types";
import InterviewNotes from "./InterviewNotes";

const STATUS_COLORS: Record<Status, string> = {
  応募前: "bg-gray-200 text-gray-800",
  選考中: "bg-blue-100 text-blue-800",
  内定: "bg-green-100 text-green-800",
  不合格: "bg-red-100 text-red-800",
};

type Props = {
  company: Company;
  onUpdate: (company: Company) => void;
  onDelete: (id: string) => void;
  onAddNote: (companyId: string, note: Omit<InterviewNote, "id">) => void;
  onDeleteNote: (noteId: string) => void;
};

export default function CompanyItem({
  company,
  onUpdate,
  onDelete,
  onAddNote,
  onDeleteNote,
}: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [showNotes, setShowNotes] = useState(false);
  const [name, setName] = useState(company.name);
  const [appliedDate, setAppliedDate] = useState(company.appliedDate);
  const [status, setStatus] = useState<Status>(company.status);

  const notes = company.notes ?? [];

  const handleStartEdit = () => {
    setName(company.name);
    setAppliedDate(company.appliedDate);
    setStatus(company.status);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (name.trim() === "") return;
    onUpdate({ ...company, name: name.trim(), appliedDate, status });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <li className="space-y-3 rounded-lg border border-blue-300 bg-blue-50 p-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="企業名"
          className="w-full rounded border border-gray-300 bg-white p-2"
        />
        <input
          type="date"
          value={appliedDate}
          onChange={(e) => setAppliedDate(e.target.value)}
          aria-label="応募日"
          className="w-full rounded border border-gray-300 bg-white p-2"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as Status)}
          aria-label="ステータス"
          className="w-full rounded border border-gray-300 bg-white p-2"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
          >
            保存
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="rounded border border-gray-300 bg-white px-3 py-1 text-sm hover:bg-gray-50"
          >
            キャンセル
          </button>
        </div>
      </li>
    );
  }

  return (
    <li className="space-y-3 rounded-lg border border-gray-300 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold">{company.name}</p>
          <p className="text-sm text-gray-500">応募日：{company.appliedDate}</p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2">
          <span
            className={`rounded-full px-3 py-1 text-sm ${STATUS_COLORS[company.status]}`}
          >
            {company.status}
          </span>
          <button
            type="button"
            onClick={() => setShowNotes((prev) => !prev)}
            className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50"
          >
            面接メモ（{notes.length}）
          </button>
          <button
            type="button"
            onClick={handleStartEdit}
            className="rounded border border-gray-300 px-3 py-1 text-sm hover:bg-gray-50"
          >
            編集
          </button>
          <button
            type="button"
            onClick={() => onDelete(company.id)}
            className="rounded border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
          >
            削除
          </button>
        </div>
      </div>

      {showNotes && (
        <InterviewNotes
          notes={notes}
          onAdd={(note) => onAddNote(company.id, note)}
          onDelete={onDeleteNote}
        />
      )}
    </li>
  );
}
