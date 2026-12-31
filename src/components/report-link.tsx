"use client";
import { REPORT_EMAIL } from "@/lib/report";

export function ReportLink() {
  if (!REPORT_EMAIL.includes("@")) return null;
  return (
    <button type="button" className="relative min-h-11 cursor-pointer text-xs text-muted underline"
      onClick={() => { location.href = `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent("Report: HELLO, 2027")}&body=${encodeURIComponent(`I want to report this page:\n${location.origin}${location.pathname}\n\nReason: `)}`; }}>
      Report this page
    </button>
  );
}
