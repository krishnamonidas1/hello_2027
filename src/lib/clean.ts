import { z } from "zod";

// Control characters, direction overrides and broken emoji halves. Joiners (U+200C, U+200D) stay: Assamese and emoji need them.
const UNSAFE = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069\p{Cs}]/gu;
const VISIBLE = /[\p{L}\p{N}\p{P}\p{S}]/u;
export const clean = (s: string) => s.replace(/\r\n?/g, "\n").replace(UNSAFE, "").trim();

export const required = (message: string, max: number) =>
  z.string().transform(clean).pipe(z.string().refine((s) => VISIBLE.test(s), message).max(max, `Keep it under ${max} characters`));
export const optional = (max: number) => z.string().transform(clean).pipe(z.string().max(max, `Keep it under ${max} characters`));
