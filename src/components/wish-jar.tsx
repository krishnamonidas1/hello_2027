"use client";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import { CATEGORIES, jarSchema } from "@/lib/jar";
import { recall, remember } from "@/lib/image";

type Mine = { message: string; category: string };
type Public = Mine & { id: string };
const spot = (i: number) => ({ x: ((i * 47) % 130) - 65, y: -Math.floor(i / 4) * 22 - ((i * 13) % 12), r: ((i * 37) % 60) - 30 });

export function WishJar({ stored }: { stored: boolean }) {
  const [mine, setMine] = useState<Mine[]>([]);
  const [form, setForm] = useState({ name: "", category: "Happiness", message: "", share: false, website: "" });
  const [status, setStatus] = useState("");
  const [wall, setWall] = useState<Public[]>([]);
  const [wallState, setWallState] = useState<"loading" | "ready" | "error" | "end">("loading");
  const [busy, setBusy] = useState(false);

  const more = useCallback(async (seen: Public[]) => {
    setWallState("loading");
    try {
      const res = await fetch(`/api/jar?seen=${seen.slice(-120).map((w) => w.id).join(",")}`);
      if (!res.ok) throw new Error();
      const { wishes } = await res.json();
      setWall([...seen, ...wishes]);
      setWallState(wishes.length < 9 ? "end" : "ready");
    } catch { setWallState("error"); }
  }, []);
  useEffect(() => { setMine(recall<Mine[]>("hello2027-jar", [])); if (stored) void more([]); }, [stored, more]);

  async function drop(e: React.FormEvent) {
    e.preventDefault();
    const message = form.message.trim();
    if (!message) return setStatus("Write your wish first.");
    let note = "Placed in your jar. It stays on this device.";
    if (form.share) {
      const body = { name: form.name, category: form.category, message, consent: true, website: form.website };
      const parsed = jarSchema.safeParse(body);
      if (!parsed.success) return setStatus(parsed.error.issues[0].message);
      setBusy(true);
      try {
        const res = await fetch("/api/jar", { method: "POST", body: JSON.stringify(body) });
        if (!res.ok) { setBusy(false); return setStatus((await res.json()).error); }
        note = "Placed in your jar. It will appear on the wall after review.";
      } catch { setBusy(false); return setStatus("You seem to be offline. Please try again."); }
      setBusy(false);
    }
    const next = [...mine, { message, category: form.category }].slice(-40);
    setMine(next);
    remember("hello2027-jar", next);
    setForm({ ...form, message: "", share: false });
    setStatus(note);
  }

  return (
    <div className="space-y-14">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div aria-label={`Your jar holds ${mine.length} wishes`} role="img" className="relative mx-auto h-80 w-60">
          <div className="absolute top-0 left-1/2 h-8 w-36 -translate-x-1/2 rounded-lg border border-gold/60 bg-gold/20" />
          <div className="absolute inset-x-0 top-7 bottom-0 overflow-hidden rounded-[3rem] border border-ivory/30 bg-gradient-to-r from-white/10 via-white/5 to-white/10">
            {Array.from({ length: 10 }, (_, i) => (
              <motion.span key={i} className="absolute size-1 rounded-full bg-gold" style={{ left: `${10 + ((i * 29) % 80)}%`, top: `${15 + ((i * 41) % 70)}%` }}
                animate={{ y: [0, -14, 0], opacity: [0.2, 1, 0.2] }} transition={{ duration: 3 + (i % 4), repeat: Infinity }} />
            ))}
            {mine.map((_, i) => (
              <motion.span key={i} initial={{ x: 0, y: -280, rotate: 0 }} animate={{ x: spot(i).x, y: spot(i).y, rotate: spot(i).r }} transition={{ type: "spring", damping: 14, stiffness: 60 }}
                className="absolute bottom-5 left-[calc(50%-1.25rem)] h-7 w-10 rounded-sm bg-ivory/90 shadow" />
            ))}
          </div>
        </div>
        <form onSubmit={drop} className="panel space-y-4 p-5 sm:p-7">
          <label className="block text-sm">Your wish for 2027
            <textarea className="field" rows={3} maxLength={200} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </label>
          <label className="block text-sm">Category
            <select className="field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
          </label>
          <label className="block text-sm">Your name (optional, never shown on the wall)
            <input className="field" maxLength={40} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </label>
          <input tabIndex={-1} aria-hidden autoComplete="off" className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
          <label className="flex gap-3 text-sm"><input type="checkbox" disabled={!stored} checked={form.share} onChange={(e) => setForm({ ...form, share: e.target.checked })} className="size-5 accent-[#e8c77b]" />
            Share this wish anonymously on the public wall</label>
          {!stored && <p className="text-xs text-muted">The public wall is not switched on yet. Private wishes work.</p>}
          <button type="submit" className="btn-gold w-full" disabled={busy}>{busy ? "Placing…" : "Place in the jar"}</button>
          <p role="status" className="text-sm text-muted">{status}</p>
          {mine.length > 0 && <details className="text-sm"><summary className="cursor-pointer text-gold">Read my wishes ({mine.length})</summary>
            <ul className="mt-2 space-y-2">{mine.map((w, i) => <li key={i} className="wrap-anywhere">{w.message}</li>)}</ul>
            <button type="button" className="mt-3 text-muted underline" onClick={() => { setMine([]); remember("hello2027-jar", []); }}>Empty my jar</button>
          </details>}
        </form>
      </div>
      {stored && <section>
        <h2 className="font-display text-2xl">Wishes from around the world</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {wall.map((w) => (
            <li key={w.id} className="panel flex flex-col p-4">
              <p className="text-xs text-gold">{w.category}</p>
              <p className="my-2 flex-1 wrap-anywhere">{w.message}</p>
              <button type="button" className="min-h-11 self-end text-xs text-muted underline" onClick={async () => {
                const res = await fetch("/api/jar/report", { method: "POST", body: JSON.stringify({ id: w.id }) }).catch(() => null);
                if (res?.ok) setWall((list) => list.filter((x) => x.id !== w.id));
                setStatus(res?.ok ? "Thank you. The wish was reported." : "The report could not be sent.");
              }}>Report</button>
            </li>
          ))}
        </ul>
        {wallState === "loading" && <p className="mt-4 text-muted">Gathering wishes…</p>}
        {wallState === "ready" && <button type="button" className="btn-ghost mt-5" onClick={() => more(wall)}>More wishes</button>}
        {wallState === "error" && <button type="button" className="btn-ghost mt-5" onClick={() => more(wall)}>Couldn&rsquo;t load. Try again</button>}
        {wallState === "end" && wall.length === 0 && <p className="mt-4 text-muted">No approved wishes yet. Yours could be first.</p>}
      </section>}
    </div>
  );
}
