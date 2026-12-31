"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import confetti from "canvas-confetti";
import { NightSky } from "./night-sky";

// Built from local date parts, so this is midnight in the visitor's own timezone.
const NEW_YEAR = new Date(2027, 0, 1, 0, 0, 0).getTime();

function useCountdown() {
  const [left, setLeft] = useState<number | null>(null); // null until mounted: the server cannot know the visitor's clock
  useEffect(() => {
    const preview = new URLSearchParams(location.search).get("preview") === "celebrate";
    const tick = () => setLeft(preview ? 0 : Math.max(0, NEW_YEAR - Date.now()));
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, []);
  return left;
}

function useFireworks(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const fire = () => {
      if (document.hidden) return;
      void confetti({
        particleCount: 70, spread: 360, startVelocity: 28, gravity: 0.7, ticks: 110, scalar: 0.85,
        origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 },
        colors: ["#e8c77b", "#f5f3ee", "#b8903f"], disableForReducedMotion: true,
      });
    };
    fire();
    let shots = 0;
    const id = setInterval(() => { fire(); if (++shots >= 14) clearInterval(id); }, 700);
    return () => { clearInterval(id); confetti.reset(); };
  }, [active]);
}

export function Hero() {
  const left = useCountdown();
  const celebrating = left === 0;
  useFireworks(celebrating);

  const s = Math.ceil((left ?? 0) / 1000);
  const units = [["Days", Math.floor(s / 86400)], ["Hours", Math.floor(s / 3600) % 24], ["Minutes", Math.floor(s / 60) % 60], ["Seconds", s % 60]] as const;

  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-28 text-center">
      <NightSky />
      <div aria-hidden className="horizon" />
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative w-full">
        <h1>
          <span className="block font-display text-2xl tracking-[0.35em] sm:text-3xl">HELLO,</span>
          <span className="year block text-[clamp(6rem,30vw,17rem)]">2027.</span>
        </h1>
        <p className="mt-2 text-base sm:text-xl">A new chapter. A thousand possibilities.</p>
        <p className="mt-3 font-display text-sm italic text-muted sm:text-base">&ldquo;Another year. Another chance. Another beginning.&rdquo;</p>

        <div className="mt-8 min-h-24">
          {celebrating ? (
            <motion.p role="status" initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring" }}
              className="font-display text-3xl text-gold sm:text-5xl">HAPPY NEW YEAR 2027!</motion.p>
          ) : left !== null && (
            <div role="timer" aria-label="Countdown to 2027" className="mx-auto grid max-w-md grid-cols-4 gap-2">
              {units.map(([label, value]) => (
                <div key={label} className="panel py-3">
                  <div className="font-num text-2xl tabular-nums sm:text-4xl">{String(value).padStart(2, "0")}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-muted sm:text-xs">{label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#experiences" className="btn-gold">{celebrating ? "Explore the experiences" : "Enter the Experience"}</a>
          <Link href="/send-wish" className="btn-ghost">Send someone a wish</Link>
        </div>
      </motion.div>
    </section>
  );
}
