export const STATUSES = ["応募前", "選考中", "内定", "不合格"] as const;

export type Status = (typeof STATUSES)[number];

export type InterviewNote = {
  id: string;
  date: string;
  content: string;
};

export type Company = {
  id: string;
  name: string;
  appliedDate: string;
  status: Status;
  notes?: InterviewNote[];
};
