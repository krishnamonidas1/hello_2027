"use client";
import { useEffect, useRef } from "react";

export function NightSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!, ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0, w = 0, h = 0;
    let stars: { x: number; y: number; r: number; p: number; v: number }[] = [];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: Math.min(160, Math.round((w * h) / 7000)) }, () => ({
        x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.3, p: Math.random() * 6.3, v: Math.random() * 0.12 + 0.02,
      }));
      if (still) draw(0);
    };
    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        if (!still) { s.y -= s.v; if (s.y < -2) s.y = h + 2; }
        ctx.globalAlpha = still ? 0.6 : 0.35 + 0.45 * Math.abs(Math.sin(t / 1400 + s.p));
        ctx.fillStyle = s.r > 1.2 ? "#e8c77b" : "#f5f3ee";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    resize();
    if (!still) frame = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
