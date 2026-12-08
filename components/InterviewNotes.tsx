"use client";

import { useState, type FormEvent } from "react";
import type { InterviewNote } from "../lib/types";

type Props = {
  notes: InterviewNote[];
  onAdd: (note: Omit<InterviewNote, "id">) => void;
  onDelete: (noteId: string) => void;
};

export default function InterviewNotes({ notes, onAdd, onDelete }: Props) {
  const [date, setDate] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (content.trim() === "") return;
    onAdd({ date, content: content.trim() });
    setDate("");
    setContent("");
  };

  return (
    <div className="space-y-3 border-t border-gray-200 pt-3">
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          aria-label="面接日"
          className="w-full rounded border border-gray-300 p-2"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="面接で聞かれたこと、答えたこと、反省点など"
          rows={3}
          aria-label="面接メモ"
          className="w-full rounded border border-gray-300 p-2"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
        >
          メモを追加
        </button>
      </form>

      {notes.length === 0 ? (
        <p className="text-sm text-gray-500">まだメモがありません。</p>
      ) : (
        <ul className="space-y-2">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-3 rounded bg-gray-50 p-3"
            >
              <div>
                <p className="text-sm text-gray-500">
                  {note.date === "" ? "日付なし" : note.date}
                </p>
                <p className="whitespace-pre-wrap text-sm">{note.content}</p>
              </div>
              <button
                type="button"
                onClick={() => onDelete(note.id)}
                className="text-sm text-red-600 hover:underline"
              >
                削除
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
