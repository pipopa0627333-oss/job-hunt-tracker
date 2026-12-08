import { useMemo, useSyncExternalStore } from "react";
import type { Company, InterviewNote } from "./types";

const STORAGE_KEY = "job-hunt-tracker:companies";
const CHANGE_EVENT = "companies-changed";
const EMPTY = "[]";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) ?? EMPTY;
}

function getServerSnapshot() {
  return EMPTY;
}

function write(next: Company[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useCompanies() {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const companies = useMemo<Company[]>(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [raw]);

  const addCompany = (input: Omit<Company, "id">) => {
    write([{ id: crypto.randomUUID(), ...input }, ...companies]);
  };

  const updateCompany = (updated: Company) => {
    write(companies.map((c) => (c.id === updated.id ? updated : c)));
  };

  const deleteCompany = (id: string) => {
    write(companies.filter((c) => c.id !== id));
  };

  const addNote = (companyId: string, note: Omit<InterviewNote, "id">) => {
    write(
      companies.map((c) =>
        c.id === companyId
          ? {
              ...c,
              notes: [{ id: crypto.randomUUID(), ...note }, ...(c.notes ?? [])],
            }
          : c
      )
    );
  };

  const deleteNote = (noteId: string) => {
    write(
      companies.map((c) => ({
        ...c,
        notes: (c.notes ?? []).filter((n) => n.id !== noteId),
      }))
    );
  };

  return {
    companies,
    addCompany,
    updateCompany,
    deleteCompany,
    addNote,
    deleteNote,
  };
}
