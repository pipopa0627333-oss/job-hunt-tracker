import type { Company, InterviewNote } from "../lib/types";
import CompanyItem from "./CompanyItem";

type Props = {
  companies: Company[];
  emptyMessage: string;
  onUpdate: (company: Company) => void;
  onDelete: (id: string) => void;
  onAddNote: (companyId: string, note: Omit<InterviewNote, "id">) => void;
  onDeleteNote: (noteId: string) => void;
};

export default function CompanyList({
  companies,
  emptyMessage,
  onUpdate,
  onDelete,
  onAddNote,
  onDeleteNote,
}: Props) {
  if (companies.length === 0) {
    return <p className="text-gray-500">{emptyMessage}</p>;
  }

  return (
    <ul className="space-y-2">
      {companies.map((company) => (
        <CompanyItem
          key={company.id}
          company={company}
          onUpdate={onUpdate}
          onDelete={onDelete}
          onAddNote={onAddNote}
          onDeleteNote={onDeleteNote}
        />
      ))}
    </ul>
  );
}
