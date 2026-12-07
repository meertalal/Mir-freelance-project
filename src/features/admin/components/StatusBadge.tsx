import type { SubmissionStatus } from "../api/submissions";

const styles: Record<SubmissionStatus, string> = {
  new: "bg-[#EAF2FF] text-[#0B5BC4] ring-1 ring-inset ring-[#2B7CFF]/20",
  read: "bg-[#F1F6FD] text-[#526987] ring-1 ring-inset ring-[#CBD8E8]",
  archived: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200",
};

const labels: Record<SubmissionStatus, string> = {
  new: "New",
  read: "Read",
  archived: "Archived",
};

export default function StatusBadge({ status }: { status: SubmissionStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 font-inter text-[11px] font-bold ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
