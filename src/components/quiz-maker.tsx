"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useOnce } from "@/lib/once";
import { DeleteLink } from "./delete-link";
import { READY_QUESTIONS, quizSchema, type Quiz } from "@/lib/quiz";
import { recall, remember, whatsApp } from "@/lib/image";
import { THEMES, THEME_IDS } from "@/lib/wish";

const prompts = ["What is my favourite food?", "Which place do I most want to visit?", "What always makes me smile?", "What do I do when I'm free?", "What is my biggest goal for 2027?"];
const start = (): Quiz => ({ creatorName: "", theme: "midnight", questions: prompts.map((q) => ({ q, options: ["", "", ""], answer: 0 })) });

export function QuizMaker({ stored }: { stored: boolean }) {
  const [quiz, setQuiz] = useState(start);
  const [made, setMade] = useState<{ id: string; key: string } | null>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const once = useOnce();
  useEffect(() => setMade(recall("hello2027-quiz", null)), []);
  const patch = (i: number, part: Partial<Quiz["questions"][number]>) => setQuiz({ ...quiz, questions: quiz.questions.map((q, j) => (j === i ? { ...q, ...part } : q)) });

  // Fills in suggested options only if the person has not typed their own.
  function pick(i: number, n: number) {
    const [q, options] = READY_QUESTIONS[n];
    const current = quiz.questions[i].options;
    const untouched = current.every((o) => !o) || READY_QUESTIONS.some(([, ready]) => ready.join("|") === current.join("|"));
    patch(i, untouched ? { q, options: [...options], answer: 0 } : { q });
  }

  if (!stored) return <p className="panel p-6 text-muted">The quiz is not switched on yet. It needs the database so friends&rsquo; scores can reach you.</p>;

  if (made) {
    const link = () => `${location.origin}/quiz/${made.id}`;
    const results = `/quiz/${made.id}/results#${made.key}`;
    return (
      <div className="panel mx-auto max-w-md space-y-3 p-6 text-center">
        <h2 className="font-display text-2xl">Your quiz is ready</h2>
        <button type="button" className="btn-gold w-full" onClick={() => whatsApp(`How well do you know me? Take my quiz: ${link()}`)}>Send on WhatsApp</button>
        <button type="button" className="btn-ghost w-full" onClick={async () => { try { await navigator.clipboard.writeText(link()); setStatus("Link copied."); } catch { window.prompt("Copy this link:", link()); } }}>Copy quiz link</button>
        <Link className="btn-ghost w-full" href={results}>See who answered</Link>
        <DeleteLink path={`/delete/quiz/${made.id}#${made.key}`} what="quiz" />
        <p className="text-xs text-muted">Bookmark the results page. It is private to you, and we can&rsquo;t recover it.</p>
        <button type="button" className="text-sm text-gold underline" onClick={() => { once.reset(); setMade(null); setQuiz(start()); }}>Make another quiz</button>
        <p role="status" className="text-sm text-muted">{status}</p>
      </div>
    );
  }

  return (
    <form className="mx-auto max-w-xl space-y-5" onSubmit={async (e) => {
      e.preventDefault();
      const parsed = quizSchema.safeParse(quiz);
      if (!parsed.success) return setStatus(parsed.error.issues[0].message);
      await once.run(parsed.data, async (requestId) => {
        setBusy(true); setStatus("");
        try {
          const res = await fetch("/api/quizzes", { method: "POST", body: JSON.stringify({ ...parsed.data, requestId }) });
          const data = await res.json();
          if (res.ok) { setMade(data); remember("hello2027-quiz", data); window.scrollTo({ top: 0 }); } else setStatus(data.error);
        } catch { setStatus("You seem to be offline. Please try again."); }
        setBusy(false);
      });
    }}>
      <label className="panel block p-5 text-sm">Your name
        <input className="field" maxLength={40} value={quiz.creatorName} onChange={(e) => setQuiz({ ...quiz, creatorName: e.target.value })} />
      </label>
      {quiz.questions.map((q, i) => (
        <fieldset key={i} className="panel space-y-3 p-5">
          <legend className="sr-only">Question {i + 1}</legend>
          <label className="block text-sm">Pick a ready-made question for {i + 1}
            <select className="field" value="" onChange={(e) => pick(i, Number(e.target.value))}>
              <option value="" disabled>Choose one, then edit it</option>
              {READY_QUESTIONS.map(([text], n) => <option key={text} value={n}>{text}</option>)}
            </select>
          </label>
          <label className="block text-sm">Question {i + 1}
            <input className="field" maxLength={120} value={q.q} onChange={(e) => patch(i, { q: e.target.value })} />
          </label>
          <p className="text-xs text-muted">Type the options and mark the correct one.</p>
          {q.options.map((o, j) => (
            <div key={j} className="flex items-center gap-3">
              <input type="radio" name={`a${i}`} aria-label={`Option ${j + 1} is correct`} checked={q.answer === j} onChange={() => patch(i, { answer: j })} className="size-6 accent-[#e8c77b]" />
              <input className="field !mt-0" aria-label={`Question ${i + 1} option ${j + 1}`} placeholder={`Option ${j + 1}`} maxLength={60} value={o}
                onChange={(e) => patch(i, { options: q.options.map((x, k) => (k === j ? e.target.value : x)) })} />
            </div>
          ))}
          <div className="flex gap-4 text-sm text-gold">
            {q.options.length < 4 && <button type="button" className="min-h-11" onClick={() => patch(i, { options: [...q.options, ""] })}>Add option</button>}
            {q.options.length > 2 && <button type="button" className="min-h-11" onClick={() => patch(i, { options: q.options.slice(0, -1), answer: Math.min(q.answer, q.options.length - 2) })}>Remove last</button>}
          </div>
        </fieldset>
      ))}
      <div className="panel p-5">
        <p className="text-sm">Appearance</p>
        <div className="mt-2 flex flex-wrap gap-2">{THEME_IDS.map((id) => <button type="button" key={id} aria-pressed={quiz.theme === id} className="btn-ghost aria-pressed:border-gold aria-pressed:text-gold" onClick={() => setQuiz({ ...quiz, theme: id })}>{THEMES[id].name}</button>)}</div>
      </div>
      <p role="alert" className="text-sm text-rose-300">{status}</p>
      <p className="text-sm text-muted">Your quiz, and the names and scores of everyone who plays it, are saved in our database until you delete the quiz.</p>
      <button type="submit" className="btn-gold w-full" disabled={busy}>{busy ? "Creating…" : "Create my quiz"}</button>
    </form>
  );
}
