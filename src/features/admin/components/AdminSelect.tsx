import type { ComponentProps } from "react";
import { AppSelect } from "../../../components/ui/AppSelect";

type AdminSelectProps = Omit<ComponentProps<typeof AppSelect>, "triggerClassName"> & {
  surface?: "field" | "toolbar";
};

const selectTriggerClass = {
  field: "flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#F7FAFE] px-3.5 py-2.5 text-left font-inter text-base text-[#183553] outline-none transition hover:border-slate-300 focus-visible:border-[#2B7CFF] focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-[#2B7CFF]/10 disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm",
  toolbar: "flex h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-left font-inter text-sm font-semibold text-[#183553] outline-none transition hover:border-slate-300 focus-visible:border-[#2B7CFF] focus-visible:ring-4 focus-visible:ring-[#2B7CFF]/10 disabled:cursor-not-allowed disabled:opacity-60",
} as const;

export default function AdminSelect({ surface = "field", ...props }: AdminSelectProps) {
  return <AppSelect {...props} triggerClassName={selectTriggerClass[surface]} />;
}
