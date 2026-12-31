import { forwardRef } from "react";
import { THEMES, type Wish } from "@/lib/wish";

export const GreetingCard = forwardRef<HTMLDivElement, { wish: Wish }>(function GreetingCard({ wish }, ref) {
  const theme = THEMES[wish.theme];
  return (
    <div ref={ref} style={{ background: theme.background, color: theme.color }} className="w-full max-w-md rounded-3xl p-4">
      <div style={{ borderColor: `${theme.accent}55` }} className="rounded-2xl border px-5 py-8 text-center wrap-anywhere">
        <p style={{ color: theme.accent }} className="text-xs uppercase tracking-[0.35em]">Hello, 2027</p>
        <p className="mt-4 font-display text-2xl">For {wish.recipientName}</p>
        <p className="mt-6 whitespace-pre-wrap text-[15px] leading-7">{wish.message}</p>
        <p style={{ color: theme.accent }} className="mt-7 font-display text-lg italic">From {wish.senderName}</p>
      </div>
    </div>
  );
});
