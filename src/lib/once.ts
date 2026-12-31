"use client";
import { useRef } from "react";

const uuid = () => crypto.randomUUID?.() ?? "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) => (+c ^ (Math.random() * 16) >> (+c / 4)).toString(16));

/** Blocks a second tap while saving, and reuses one request id for the same content so retries create one record. */
export function useOnce() {
  const busy = useRef(false);
  const last = useRef({ content: "", id: "" });
  return {
    async run(content: unknown, save: (requestId: string) => Promise<void>) {
      if (busy.current) return;
      busy.current = true;
      const text = JSON.stringify(content);
      if (last.current.content !== text) last.current = { content: text, id: uuid() };
      try { await save(last.current.id); } finally { busy.current = false; }
    },
    reset() { last.current = { content: "", id: "" }; },
  };
}
