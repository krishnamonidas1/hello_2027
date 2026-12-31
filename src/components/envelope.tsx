"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { THEMES, type Wish } from "@/lib/wish";
import { GreetingCard } from "./greeting-card";
import { NightSky } from "./night-sky";
import { ReportLink } from "./report-link";

export function Envelope({ wish }: { wish: Wish }) {
  const [state, setState] = useState<"sealed" | "opening" | "open">("sealed");
  const card = useRef<HTMLDivElement>(null);
  const accent = THEMES[wish.theme].accent;

  function open() {
    setState("opening");
    setTimeout(() => {
      setState("open");
      void confetti({ particleCount: 90, spread: 80, origin: { y: 0.3 }, colors: ["#e8c77b", "#f5f3ee", accent], disableForReducedMotion: true });
    }, 900);
  }

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center gap-7 overflow-hidden px-4 pt-24 pb-10 text-center">
      <NightSky />
      {state !== "open" ? (
        <div className="relative flex w-full flex-col items-center gap-8">
          <h1 className="max-w-full font-display text-3xl wrap-anywhere">{wish.recipientName}, a wish has arrived</h1>
          <div aria-hidden className="relative h-48 w-72 [perspective:800px]">
            <div className="absolute inset-0 rounded-xl border border-gold/50 bg-deep" />
            <motion.div animate={state === "opening" ? { y: -70 } : { y: 0 }} transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute inset-x-5 top-5 h-36 rounded-lg bg-ivory pt-6 font-display text-night">2027</motion.div>
            <div className="absolute inset-0 rounded-xl bg-card [clip-path:polygon(0_0,50%_58%,100%_0,100%_100%,0_100%)]" />
            <motion.div animate={{ rotateX: state === "opening" ? 180 : 0, zIndex: state === "opening" ? 0 : 2 }} transition={{ duration: 0.5 }}
              className="absolute inset-x-0 top-0 h-28 origin-top bg-[#1c2947] [clip-path:polygon(0_0,100%_0,50%_100%)]" />
            {state === "sealed" && <span className="absolute top-24 left-1/2 z-10 size-9 -translate-x-1/2 rounded-full bg-gold" />}
          </div>
          <button type="button" onClick={open} disabled={state === "opening"} className="btn-gold">Open the envelope</button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative flex w-full flex-col items-center gap-6">
          <h1 className="sr-only">A New Year wish from {wish.senderName}</h1>
          <GreetingCard ref={card} wish={wish} />
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/send-wish" className="btn-gold">Send a wish back</Link>
            <Link href="/" className="btn-ghost">Explore HELLO, 2027</Link>
          </div>
          <p className="text-sm text-muted">Create your own experience at HELLO, 2027.</p>
        </motion.div>
      )}
      <ReportLink />
    </main>
  );
}
