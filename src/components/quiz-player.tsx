"use client";
import Link from "next/link";
import { useState } from "react";
import { verdict } from "@/lib/quiz";
import { useOnce } from "@/lib/once";
import { ReportLink } from "./report-link";
import { whatsApp } from "@/lib/image";
import { THEMES, type Wish } from "@/lib/wish";

type Props = { id: string; creator: string; theme: Wish["theme"]; questions: { q: string; options: string[] }[] };

export function QuizPlayer({ id, creator, theme, questions }: Props) {
  const [name, setName] = useState("");
  const [answers, setAnswers] = useState<number[]>(Array(5).fill(-1));
  const [result, setResult] = useState<{ score: number; correct: number[] } | null>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const t = THEMES[theme];
  const once = useOnce();

  return (
    <main className="mx-auto max-w-xl px-4 pt-24 pb-16">
      <div style={{ background: t.background, color: t.color }} className="rounded-3xl border border-line p-6 text-center">
        <h1 className="font-display text-3xl wrap-anywhere">How well do you know {creator}?</h1>
      </div>
      {result && (
        <div role="status" className="panel mt-5 p-6 text-center">
          <p className="font-num text-5xl text-gold">{result.score}/5</p>
          <p className="mt-3 font-display text-xl">{verdict(result.score)}</p>
          <button type="button" className="btn-gold mt-5 w-full" onClick={() => whatsApp(`I scored ${result.score}/5 on ${creator}'s quiz. Can you beat me? ${location.href}`)}>Share my result</button>
          <Link href="/friendship-quiz" className="btn-ghost mt-3 w-full">Create your own quiz</Link>
          <p className="mt-4 text-sm text-muted">Create your own experience at HELLO, 2027.</p>
        </div>
      )}
      <form className="mt-5 space-y-4" onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim() || answers.includes(-1)) return setStatus("Add your name and answer all five.");
        await once.run({ name, answers }, async (requestId) => {
          setBusy(true); setStatus("");
          try {
            const res = await fetch(`/api/quizzes/${id}/responses`, { method: "POST", body: JSON.stringify({ name, answers, requestId }) });
            const data = await res.json();
            if (res.ok) { setResult(data); window.scrollTo({ top: 0 }); } else setStatus(data.error);
          } catch { setStatus("You seem to be offline. Please try again."); }
          setBusy(false);
        });
      }}>
        {!result && <p className="text-sm text-muted">Your name and score are saved, and {creator} can see them.</p>}
        {!result && <label className="panel block p-5 text-sm">Your name (shown to {creator})
          <input className="field" maxLength={40} value={name} onChange={(e) => setName(e.target.value)} />
        </label>}
        {questions.map((q, i) => (
          <fieldset key={i} disabled={!!result} className="panel min-w-0 p-5">
            <legend className="float-left mb-3 w-full font-display text-lg wrap-anywhere">{i + 1}. {q.q}</legend>
            <div className="clear-both space-y-2">
              {q.options.map((o, j) => (
                <label key={j} className={`flex min-h-12 items-center gap-3 rounded-2xl border px-4 py-2 wrap-anywhere ${result?.correct[i] === j ? "border-gold bg-gold/10" : "border-line"}`}>
                  <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers(answers.map((a, k) => (k === i ? j : a)))} className="size-5 shrink-0 accent-[#e8c77b]" />
                  <span>{o}{result?.correct[i] === j && <span className="ml-2 text-xs text-gold">Correct answer</span>}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <p role="alert" className="text-sm text-rose-300">{status}</p>
        {!result && <button type="submit" className="btn-gold w-full" disabled={busy}>{busy ? "Scoring…" : "See my score"}</button>}
      </form>
      <div className="mt-4 text-center"><ReportLink /></div>
    </main>
  );
}
