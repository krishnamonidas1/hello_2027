"use client";
import { useState } from "react";

type Row = { id: string; category: string; message: string; author_name: string | null };

export default function Admin() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  async function send(extra: object = {}) {
    const res = await fetch("/api/admin", { method: "POST", body: JSON.stringify({ password, ...extra }) });
    const data = await res.json();
    setError(res.ok ? "" : data.error);
    if (res.ok) setRows(data.pending);
  }
  return (
    <main className="mx-auto max-w-2xl px-4 pt-28 pb-20">
      <h1 className="font-display text-3xl">Review wishes</h1>
      <form className="mt-6 flex gap-3" onSubmit={(e) => { e.preventDefault(); void send(); }}>
        <input type="password" aria-label="Admin password" className="field !mt-0" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button type="submit" className="btn-gold">Load</button>
      </form>
      <p role="alert" className="mt-3 text-rose-300">{error}</p>
      {rows?.length === 0 && <p className="text-muted">Nothing waiting.</p>}
      <ul className="space-y-3">
        {rows?.map((r) => (
          <li key={r.id} className="panel p-4">
            <p className="text-xs text-gold">{r.category}{r.author_name ? ` · ${r.author_name}` : ""}</p>
            <p className="my-2 wrap-anywhere">{r.message}</p>
            <div className="flex gap-2">
              <button type="button" className="btn-gold" onClick={() => send({ id: r.id, status: "approved" })}>Approve</button>
              <button type="button" className="btn-ghost" onClick={() => send({ id: r.id, status: "rejected" })}>Reject</button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
