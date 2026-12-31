"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useOnce } from "@/lib/once";
import { LETTER_FIELDS, letterSchema, type Letter } from "@/lib/letter";
import { recall, remember, saveFile, shareFiles, toPngFile, whatsApp } from "@/lib/image";
import { THEMES, THEME_IDS } from "@/lib/wish";
import { LetterCard } from "./letter-card";

const blank: Letter = { name: "", achieve: "", leave: "", hope: "", grateful: "", beside: "", message: "", theme: "midnight", date: "" };
const steps: (keyof Letter)[][] = [["name"], ["achieve", "leave"], ["hope", "grateful"], ["beside", "message"], ["theme"]];
const labels: Record<string, string> = {
  name: "Your name", achieve: "What do you want to achieve in 2027?", leave: "What do you want to leave behind in 2026?",
  hope: "What is your biggest hope?", grateful: "What are you grateful for?", beside: "Who do you want beside you?", message: "A personal message to your future self",
};

export function LetterStudio({ stored }: { stored: boolean }) {
  const [letter, setLetter] = useState(blank);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [keep, setKeep] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<Letter | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const once = useOnce();
  const set = (k: keyof Letter, v: string) => setLetter((l) => ({ ...l, [k]: v }));

  useEffect(() => {
    set("date", new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }));
    setSaved(recall<Letter | null>("hello2027-letter", null));
  }, []);

  async function finish() {
    const parsed = letterSchema.safeParse(letter);
    if (!parsed.success) return setStatus(parsed.error.issues[0].message);
    if (!LETTER_FIELDS.some(([k]) => parsed.data[k])) return setStatus("Write at least one answer first.");
    setStatus("");
    if (keep && !stored) setStatus(remember("hello2027-letter", parsed.data) ? "Saved on this device only." : "This browser would not save it. Download the image instead.");
    if (keep && stored) {
      let saving = false;
      await once.run(parsed.data, async (requestId) => {
        saving = true;
        setBusy(true);
        try {
          const res = await fetch("/api/letters", { method: "POST", body: JSON.stringify({ ...parsed.data, requestId }) });
          const data = await res.json();
          setStatus(res.ok ? `Saved. Keep this private link: ${location.origin}/letter/${data.id}` : data.error);
        } catch { setStatus("Could not save while offline. Download the image instead."); }
        setBusy(false);
      });
      if (!saving) return; // a second tap while the first is still saving
    }
    setDone(true);
    window.scrollTo({ top: 0 });
  }

  async function output(share: boolean) {
    try {
      const file = await toPngFile(card.current!, "letter-to-future-me.png");
      if (share && (await shareFiles([file], "My letter to future me"))) return;
      saveFile(file);
      if (share) setStatus("This browser cannot share images directly, so it was downloaded.");
    } catch { setStatus("The image could not be created. A screenshot also works."); }
  }

  if (done) return (
    <div className="flex flex-col items-center gap-5">
      <motion.div initial={{ opacity: 0, rotateX: -60, y: 30 }} animate={{ opacity: 1, rotateX: 0, y: 0 }} transition={{ duration: 0.9 }} className="flex w-full justify-center">
        <LetterCard ref={card} letter={letter} />
      </motion.div>
      <div className="grid w-full max-w-md grid-cols-2 gap-3">
        <button type="button" className="btn-gold col-span-2" onClick={() => output(false)}>Download PNG</button>
        <button type="button" className="btn-ghost" onClick={() => output(true)}>Share image</button>
        <button type="button" className="btn-ghost" onClick={() => whatsApp(`I just wrote a letter to my future self. Write yours: ${location.origin}/future-self`)}>WhatsApp invite</button>
        <button type="button" className="btn-ghost col-span-2" onClick={() => setDone(false)}>Edit letter</button>
      </div>
      <p role="status" className="max-w-md text-center text-sm text-muted wrap-anywhere">{status}</p>
    </div>
  );

  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <form className="panel space-y-5 p-5 sm:p-7" onSubmit={(e) => { e.preventDefault(); if (step < steps.length - 1) setStep(step + 1); else void finish(); }}>
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Step {step + 1} of {steps.length}</p>
        {steps[step].map((k) => k === "theme" ? (
          <div key={k}>
            <p className="text-sm">Card theme</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {THEME_IDS.map((id) => <button type="button" key={id} aria-pressed={letter.theme === id} onClick={() => set("theme", id)} className="btn-ghost aria-pressed:border-gold aria-pressed:text-gold">{THEMES[id].name}</button>)}
            </div>
            <label className="mt-5 flex gap-3 text-sm"><input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="size-5 accent-[#e8c77b]" /> Save my letter</label>
            <p className="mt-2 text-xs text-muted">{stored ? "If ticked, it is stored in our database. Anyone with its private link can read it. If not ticked, it never leaves your device." : "If ticked, it is stored in this browser only."} No email reminder is sent.</p>
          </div>
        ) : (
          <label key={k} className="block text-sm">{labels[k]}
            {k === "name"
              ? <input className="field" maxLength={40} value={letter[k]} onChange={(e) => set(k, e.target.value)} />
              : <textarea className="field" rows={3} maxLength={300} value={letter[k]} onChange={(e) => set(k, e.target.value)} />}
          </label>
        ))}
        {saved && step === 0 && <button type="button" className="text-sm text-gold underline" onClick={() => { setLetter(saved); setDone(true); }}>Open the letter saved on this device</button>}
        <p role="alert" className="text-sm text-rose-300">{status}</p>
        <div className="flex gap-3">
          {step > 0 && <button type="button" className="btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
          <button type="submit" className="btn-gold flex-1" disabled={busy}>{step < steps.length - 1 ? "Continue" : busy ? "Sealing…" : "Reveal my letter"}</button>
        </div>
      </form>
      <div className="flex flex-col items-center"><p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">Live preview</p><LetterCard letter={letter} /></div>
    </div>
  );
}
