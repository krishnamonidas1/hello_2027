"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOnce } from "@/lib/once";
import { RELATIONSHIPS, THEMES, THEME_IDS, suggestions, wishSchema, type Wish } from "@/lib/wish";
import { GreetingCard } from "./greeting-card";
import { ShareActions } from "./share-actions";
import { DeleteLink } from "./delete-link";

const blank: Wish = { senderName: "", recipientName: "", relationship: "Friend", message: "", theme: "midnight" };

export function WishStudio({ stored }: { stored: boolean }) {
  const { register, handleSubmit, control, setValue, reset, formState: { errors, isSubmitting } } =
    useForm<Wish>({ resolver: zodResolver(wishSchema), defaultValues: blank });
  const live = useWatch({ control }) as Wish;
  const [made, setMade] = useState<{ wish: Wish; path: string; deletePath?: string } | null>(null);
  const once = useOnce();
  const [error, setError] = useState("");
  const card = useRef<HTMLDivElement>(null);

  const submit = handleSubmit((wish) => once.run(wish, async (requestId) => {
    setError("");
    try {
      const res = await fetch("/api/wishes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...wish, requestId }) });
      const data = await res.json();
      if (!res.ok) return setError(data.error);
      setMade({ wish, path: `/w/${data.id}`, deletePath: data.deleteKey && `/delete/wish/${data.id}#${data.deleteKey}` });
      window.scrollTo({ top: 0 });
    } catch {
      setError("You seem to be offline. Please try again.");
    }
  }));

  if (made) {
    return (
      <div className="flex flex-col items-center gap-6">
        <h2 className="font-display text-2xl">Your greeting is sealed</h2>
        <GreetingCard ref={card} wish={made.wish} />
        <ShareActions path={made.path} card={card} />
        {made.deletePath ? <DeleteLink path={made.deletePath} what="greeting" /> : <p className="text-center text-xs text-muted">This greeting has no delete link.</p>}
        <div className="flex gap-5 text-sm text-gold">
          <Link href={made.path} className="underline">Preview the envelope</Link>
          <button type="button" className="cursor-pointer underline" onClick={() => { reset(blank); once.reset(); setMade(null); }}>Create another</button>
        </div>
      </div>
    );
  }

  const err = (m?: string) => m && <span role="alert" className="mt-1 block text-sm text-rose-300">{m}</span>;
  return (
    <div className="grid items-start gap-8 lg:grid-cols-2">
      <form onSubmit={submit} noValidate className="panel space-y-5 p-5 sm:p-7">
        <label className="block text-sm">Your name
          <input className="field" maxLength={40} autoComplete="given-name" {...register("senderName")} />{err(errors.senderName?.message)}
        </label>
        <label className="block text-sm">Their name
          <input className="field" maxLength={40} {...register("recipientName")} />{err(errors.recipientName?.message)}
        </label>
        <label className="block text-sm">They are your
          <select className="field" {...register("relationship")}>{RELATIONSHIPS.map((r) => <option key={r}>{r}</option>)}</select>
        </label>
        <div>
          <p className="text-sm">Start from a suggestion (you can edit it)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions(live.recipientName ?? "", live.senderName ?? "").map(([label, text]) => (
              <button key={label} type="button" className="btn-ghost" onClick={() => setValue("message", text, { shouldValidate: true })}>{label}</button>
            ))}
          </div>
        </div>
        <label className="block text-sm">Your message
          <textarea className="field" rows={8} maxLength={600} {...register("message")} />
          <span className="block text-right text-xs text-muted">{live.message?.length ?? 0}/600</span>{err(errors.message?.message)}
        </label>
        <fieldset>
          <legend className="text-sm">Card theme</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {THEME_IDS.map((id) => (
              <label key={id} className="flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl border border-line px-3 text-sm has-checked:border-gold has-checked:bg-white/5 has-focus-visible:outline-2 has-focus-visible:outline-gold">
                <input type="radio" value={id} className="sr-only" {...register("theme")} />
                <span aria-hidden className="size-6 shrink-0 rounded-full border border-line" style={{ background: THEMES[id].background }} />
                {THEMES[id].name}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="text-xs text-muted">
          {stored ? "Creating a greeting saves it so the link works." : "Your greeting is carried inside the link and is not saved in a database."} Anyone with the link can read it.
        </p>
        {error && <p role="alert" className="text-sm text-rose-300">{error}</p>}
        <button type="submit" className="btn-gold w-full" disabled={isSubmitting}>{isSubmitting ? "Sealing…" : "Seal my greeting"}</button>
      </form>
      <div className="flex flex-col items-center lg:sticky lg:top-6">
        <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted">Live preview</p>
        <GreetingCard wish={{ ...live, recipientName: live.recipientName || "Someone dear", senderName: live.senderName || "You", message: live.message || "Your words will appear here." }} />
      </div>
    </div>
  );
}
