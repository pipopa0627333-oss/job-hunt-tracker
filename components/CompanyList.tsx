import type { Company, Status } from "../lib/types";

const STATUS_COLORS: Record<Status, string> = {
  応募前: "bg-gray-200 text-gray-800",
  選考中: "bg-blue-100 text-blue-800",
  内定: "bg-green-100 text-green-800",
  不合格: "bg-red-100 text-red-800",
};

type Props = {
  companies: Company[];
  onDelete: (id: string) => void;
};

export default function CompanyList({ companies, onDelete }: Props) {
  if (companies.length === 0) {
    return <p className="text-gray-500">まだ企業が登録されていません。</p>;
  }

  return (
    <ul className="space-y-2">
      {companies.map((company) => (
        <li
          key={company.id}
          className="flex items-center justify-between rounded-lg border border-gray-300 p-4"
        >
          <div>
            <p className="font-bold">{company.name}</p>
            <p className="text-sm text-gray-500">応募日：{company.appliedDate}</p>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`rounded-full px-3 py-1 text-sm ${STATUS_COLORS[company.status]}`}
            >
              {company.status}
            </span>
            <button
              type="button"
              onClick={() => onDelete(company.id)}
              className="rounded border border-red-300 px-3 py-1 text-sm text-red-600 hover:bg-red-50"
            >
              削除
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
