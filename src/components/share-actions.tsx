"use client";
import { RefObject, useState } from "react";
import { Check, Copy, Download, MessageCircle, Share2 } from "lucide-react";
import { toBlob } from "html-to-image";

export function ShareActions({ path, card }: { path: string; card: RefObject<HTMLDivElement | null> }) {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const url = () => new URL(path, location.origin).href;
  const text = "I made you a New Year greeting ✨ Open it here:";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setStatus("Link copied.");
    } catch {
      window.prompt("Copy this link:", url());
    }
  }
  async function share() {
    if (!navigator.share) return copy();
    try { await navigator.share({ title: "HELLO, 2027", text, url: url() }); }
    catch (e) { if ((e as Error).name !== "AbortError") await copy(); }
  }
  async function download() {
    if (!card.current) return;
    setBusy(true);
    setStatus("");
    try {
      await document.fonts.ready;
      const blob = await toBlob(card.current, { pixelRatio: 3 });
      if (!blob) throw new Error("empty image");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "hello-2027-greeting.png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      setStatus("Image saved. In an in-app browser, open this page in Chrome or Safari if nothing downloaded.");
    } catch {
      setStatus("The image could not be created. A screenshot of the card also works.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="grid grid-cols-2 gap-3">
        <button type="button" className="btn-gold col-span-2"
          onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url()}`)}`, "_blank", "noopener")}>
          <MessageCircle size={18} /> Send on WhatsApp
        </button>
        <button type="button" className="btn-ghost" onClick={copy}>{status === "Link copied." ? <Check size={16} /> : <Copy size={16} />} Copy link</button>
        <button type="button" className="btn-ghost" onClick={share}><Share2 size={16} /> Share</button>
        <button type="button" className="btn-ghost col-span-2" onClick={download} disabled={busy}><Download size={16} /> {busy ? "Creating image…" : "Download PNG"}</button>
      </div>
      <p role="status" className="mt-3 text-center text-sm text-muted">{status}</p>
    </div>
  );
}
