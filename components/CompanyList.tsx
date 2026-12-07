import type { Company } from "../lib/types";
import CompanyItem from "./CompanyItem";

type Props = {
  companies: Company[];
  emptyMessage: string;
  onUpdate: (company: Company) => void;
  onDelete: (id: string) => void;
};

export default function CompanyList({
  companies,
  emptyMessage,
  onUpdate,
  onDelete,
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
        />
      ))}
    </ul>
  );
}
