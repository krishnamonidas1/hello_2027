"use client";
import { useState } from "react";

export function DeleteLink({ path, what }: { path: string; what: "greeting" | "quiz" }) {
  const [status, setStatus] = useState("");
  return (
    <div className="w-full max-w-md rounded-2xl border border-line p-4 text-center text-sm">
      <p className="text-muted">Your secret delete link. Save it now; we can&rsquo;t show it again later or recover it. Don&rsquo;t send it to anyone who shouldn&rsquo;t delete your {what}.</p>
      <button type="button" className="btn-ghost mt-3 w-full" onClick={async () => {
        const url = location.origin + path;
        try { await navigator.clipboard.writeText(url); setStatus("Delete link copied."); }
        catch { window.prompt("Copy your delete link:", url); }
      }}>Copy delete link</button>
      <p role="status" className="mt-2 text-gold">{status}</p>
    </div>
  );
}
