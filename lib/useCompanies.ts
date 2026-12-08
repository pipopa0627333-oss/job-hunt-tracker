import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import type { Company, InterviewNote, Status } from "./types";

type NoteRow = {
  id: string;
  note_date: string | null;
  content: string;
};

type CompanyRow = {
  id: string;
  name: string;
  applied_date: string;
  status: Status;
  interview_notes: NoteRow[];
};

const SELECT =
  "id, name, applied_date, status, interview_notes(id, note_date, content)";

async function fetchCompanies(): Promise<Company[]> {
  const { data, error } = await supabase
    .from("companies")
    .select(SELECT)
    .order("created_at", { ascending: false })
    .order("created_at", { referencedTable: "interview_notes", ascending: false });

  if (error) throw error;

  return (data as unknown as CompanyRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    appliedDate: row.applied_date,
    status: row.status,
    notes: row.interview_notes.map((n) => ({
      id: n.id,
      date: n.note_date ?? "",
      content: n.content,
    })),
  }));
}

function toMessage(e: unknown) {
  return e instanceof Error ? e.message : "データの取得に失敗しました";
}

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await fetchCompanies();
        if (!cancelled) setCompanies(data);
      } catch (e) {
        if (!cancelled) setError(toMessage(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const refresh = async () => {
    try {
      setCompanies(await fetchCompanies());
      setError(null);
    } catch (e) {
      setError(toMessage(e));
    }
  };

  const run = async (
    task: PromiseLike<{ error: { message: string } | null }>
  ) => {
    const { error } = await task;
    if (error) {
      setError(error.message);
      return;
    }
    await refresh();
  };

  const addCompany = (input: Omit<Company, "id">) =>
    run(
      supabase.from("companies").insert({
        name: input.name,
        applied_date: input.appliedDate,
        status: input.status,
      })
    );

  const updateCompany = (company: Company) =>
    run(
      supabase
        .from("companies")
        .update({
          name: company.name,
          applied_date: company.appliedDate,
          status: company.status,
        })
        .eq("id", company.id)
    );

  const deleteCompany = (id: string) =>
    run(supabase.from("companies").delete().eq("id", id));

  const addNote = (companyId: string, note: Omit<InterviewNote, "id">) =>
    run(
      supabase.from("interview_notes").insert({
        company_id: companyId,
        note_date: note.date === "" ? null : note.date,
        content: note.content,
      })
    );

  const deleteNote = (noteId: string) =>
    run(supabase.from("interview_notes").delete().eq("id", noteId));

  return {
    companies,
    loading,
    error,
    addCompany,
    updateCompany,
    deleteCompany,
    addNote,
    deleteNote,
  };
}
