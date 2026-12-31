"use client";
import Link from "next/link";
import { useState } from "react";

// Deleting needs a button press, so link previewers that open this page can't delete anything.
export function DeleteConfirm({ kind, id }: { kind: "wish" | "quiz"; id: string }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const what = kind === "wish" ? "greeting" : "quiz";
  return (
    <main className="mx-auto flex min-h-svh max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="font-display text-3xl">{done ? "Deleted" : `Delete this ${what}?`}</h1>
      {!done && <>
        <p className="text-muted">{kind === "quiz" ? "The quiz and all its scores will be removed." : "Its link will stop working."} This can&rsquo;t be undone.</p>
        <button type="button" className="btn-gold w-full" disabled={busy} onClick={async () => {
          setBusy(true);
          try {
            const res = await fetch("/api/delete", { method: "POST", body: JSON.stringify({ kind, id, key: location.hash.slice(1) }) });
            if (res.ok) {
              setDone(true);
              try { if (kind === "quiz" && JSON.parse(localStorage.getItem("hello2027-quiz") || "null")?.id === id) localStorage.removeItem("hello2027-quiz"); } catch {}
              setStatus("");
            } else setStatus((await res.json()).error);
          } catch { setStatus("You seem to be offline. Please try again."); }
          setBusy(false);
        }}>{busy ? "Deleting…" : "Yes, delete it"}</button>
      </>}
      <p role="alert" className="text-rose-300">{status}</p>
      <Link href="/" className="btn-ghost">Go home</Link>
    </main>
  );
}
