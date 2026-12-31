"use client";
import { use, useCallback, useEffect, useState } from "react";

type Data = { count: number; responses: { respondent_name: string; score: number; created_at: string }[] };

export default function Results({ params }: { params: Promise<{ uniqueId: string }> }) {
  const { uniqueId } = use(params);
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    try {
      // The key sits after # so it never appears in server logs.
      const res = await fetch(`/api/quizzes/${uniqueId}/results`, { method: "POST", body: JSON.stringify({ key: location.hash.slice(1) }) });
      const body = await res.json();
      setError(res.ok ? "" : body.error);
      if (res.ok) setData(body);
    } catch { setError("You seem to be offline."); }
  }, [uniqueId]);
  useEffect(() => void load(), [load]);

  return (
    <main className="mx-auto max-w-xl px-4 pt-24 pb-16">
      <h1 className="font-display text-3xl">Who answered</h1>
      <p role="alert" className="mt-3 text-rose-300">{error}</p>
      {!data && !error && <p className="text-muted">Loading…</p>}
      {data && <>
        <p className="mt-2 text-muted">{data.count} {data.count === 1 ? "response" : "responses"}</p>
        <ul className="mt-4 space-y-2">
          {data.responses.map((r, i) => <li key={i} className="panel flex justify-between gap-3 p-4"><span className="wrap-anywhere">{r.respondent_name}</span><span className="font-num text-gold">{r.score}/5</span></li>)}
        </ul>
        <button type="button" className="btn-ghost mt-5" onClick={load}>Refresh</button>
      </>}
    </main>
  );
}
