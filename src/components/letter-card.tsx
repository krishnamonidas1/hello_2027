import { forwardRef } from "react";
import { LETTER_FIELDS, type Letter } from "@/lib/letter";
import { THEMES } from "@/lib/wish";

export const LetterCard = forwardRef<HTMLDivElement, { letter: Letter }>(function LetterCard({ letter }, ref) {
  const t = THEMES[letter.theme];
  return (
    <div ref={ref} style={{ background: t.background, color: t.color }} className="w-full max-w-md rounded-3xl p-4 text-left">
      <div style={{ borderColor: `${t.accent}55` }} className="rounded-2xl border px-6 py-8 wrap-anywhere">
        <p style={{ color: t.accent }} className="text-xs uppercase tracking-[0.3em]">{letter.date}</p>
        <p className="mt-4 font-display text-2xl">Dear Future Me,</p>
        {LETTER_FIELDS.filter(([k]) => letter[k]?.trim()).map(([k, label]) => (
          <div key={k} className="mt-5">
            <p style={{ color: t.accent }} className="text-xs uppercase tracking-widest">{label}</p>
            <p className="mt-1 whitespace-pre-wrap text-[15px] leading-7">{letter[k]}</p>
          </div>
        ))}
        <p style={{ color: t.accent }} className="mt-8 text-right font-display text-lg italic">{letter.name || "Me"}</p>
      </div>
    </div>
  );
});
