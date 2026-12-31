"use client";
import { useRef, useState } from "react";
import { saveFile, shareFiles, toPngFile, whatsApp } from "@/lib/image";

const questions = [
  ["word", "Describe your 2026 in one word", 24], ["achievement", "Your biggest achievement", 140], ["memory", "Your favourite memory", 140],
  ["lesson", "Your biggest lesson", 140], ["challenge", "The challenge that made you stronger", 100],
  ["leaving", "What are you leaving behind?", 140], ["goal", "Your biggest goal for 2027", 140],
] as const;
type Key = (typeof questions)[number][0];
type Answers = Record<Key, string>;
const blank = Object.fromEntries(questions.map(([k]) => [k, ""])) as Answers;

function Card({ n, a }: { n: number; a: Answers }) {
  const [label, text] = [
    ["My 2026 in one word", a.word], ["My biggest achievement", a.achievement], ["My favourite memory", a.memory],
    ["What 2026 taught me", a.lesson], ["What I'm leaving behind", a.leaving], ["Hello, 2027.", "I'm ready."],
  ][n];
  const layout = ["items-center justify-center text-center", "items-start justify-end text-left", "items-center justify-center text-center",
    "items-start justify-center text-left", "items-end justify-center text-right", "items-center justify-center text-center"][n];
  const background = ["radial-gradient(circle at 50% 40%,#1d2a4a,#070b18 70%)", "linear-gradient(180deg,#070b18 35%,#1c2744)", "linear-gradient(160deg,#131d33,#070b18)",
    "#101a30", "linear-gradient(20deg,#1a1528,#070b18 70%)", "radial-gradient(circle at 50% 100%,#3a3020,#070b18 65%)"][n];
  const size = n === 0 ? (text.length > 12 ? "text-3xl" : "text-5xl") : text.length > 80 ? "text-xl" : "text-3xl";
  return (
    <div style={{ background }} className="relative h-[512px] w-[288px] overflow-hidden text-ivory">
      {n === 2 && <div className="absolute inset-5 border border-gold/40" />}
      {n === 0 && <div className="absolute top-1/2 left-1/2 size-60 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/30" />}
      {n === 3 && <p className="absolute right-6 bottom-6 font-display text-9xl text-gold/15">&ldquo;</p>}
      <p className="absolute top-6 right-0 left-0 text-center text-[10px] uppercase tracking-[0.4em] text-muted">2026 → 2027</p>
      <div className={`flex h-full flex-col px-8 py-16 wrap-anywhere ${layout}`}>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">{label}</p>
        <p className={`mt-5 font-display leading-snug ${size}`}>{text || "…"}</p>
        {n === 3 && a.challenge && <p className="mt-7 border-l border-gold pl-3 text-sm text-muted">What made me stronger: {a.challenge}</p>}
        {n === 5 && a.goal && <p className="mt-7 text-base text-muted">My goal: {a.goal}</p>}
      </div>
      <p className="absolute right-0 bottom-5 left-0 text-center text-[10px] tracking-[0.3em] text-gold">HELLO, 2027.</p>
    </div>
  );
}

export function StoryStudio() {
  const [a, setA] = useState(blank);
  const [done, setDone] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const cards = useRef<(HTMLDivElement | null)[]>([]);

  async function output(indexes: number[], share: boolean) {
    setBusy(true);
    setStatus("Creating images…");
    try {
      const files: File[] = [];
      for (const i of indexes) files.push(await toPngFile(cards.current[i]!.firstElementChild as HTMLElement, `my-2026-${i + 1}.png`));
      if (share && (await shareFiles(files, "My 2026 story"))) return setStatus("");
      for (const f of files) { saveFile(f); await new Promise((r) => setTimeout(r, 400)); }
      setStatus(share ? "Sharing images isn't supported here, so they were downloaded." : "Downloaded. If only one arrived, allow multiple downloads or save cards one by one.");
    } catch { setStatus("The image could not be created. A screenshot also works."); }
    finally { setBusy(false); }
  }

  if (!done) return (
    <form className="panel mx-auto max-w-xl space-y-5 p-5 sm:p-7" onSubmit={(e) => {
      e.preventDefault();
      if (questions.some(([k]) => !a[k].trim())) return setStatus("Answer all seven so every card tells your story.");
      setStatus(""); setDone(true); window.scrollTo({ top: 0 });
    }}>
      {questions.map(([k, label, max]) => (
        <label key={k} className="block text-sm">{label}
          <input className="field" maxLength={max} value={a[k]} onChange={(e) => setA({ ...a, [k]: e.target.value })} />
        </label>
      ))}
      <p className="text-xs text-muted">Your answers stay on this device. Nothing is uploaded.</p>
      <p role="alert" className="text-sm text-rose-300">{status}</p>
      <button type="submit" className="btn-gold w-full">Create my story</button>
    </form>
  );

  return (
    <div className="space-y-5">
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label="Your six story cards, scroll sideways">
        {[0, 1, 2, 3, 4, 5].map((n) => (
          <div key={n} className="shrink-0 snap-center">
            <div ref={(el) => { cards.current[n] = el; }}><Card n={n} a={a} /></div>
            <button type="button" disabled={busy} className="btn-ghost mt-3 w-full" onClick={() => output([n], false)}>Download card {n + 1}</button>
          </div>
        ))}
      </div>
      <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
        <button type="button" disabled={busy} className="btn-gold col-span-2" onClick={() => output([0, 1, 2, 3, 4, 5], false)}>Download all six</button>
        <button type="button" disabled={busy} className="btn-ghost" onClick={() => output([0, 1, 2, 3, 4, 5], true)}>Share images</button>
        <button type="button" className="btn-ghost" onClick={() => whatsApp(`I made my 2026 story. Make yours: ${location.origin}/my-2026`)}>WhatsApp invite</button>
        <button type="button" className="btn-ghost col-span-2" onClick={() => setDone(false)}>Edit answers</button>
      </div>
      <p role="status" className="text-center text-sm text-muted">{status}</p>
    </div>
  );
}
