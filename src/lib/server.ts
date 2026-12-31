import "server-only";
import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import type { z } from "zod";

const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
export const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
export const requestIdFrom = (json: unknown) => {
  const id = (json as { requestId?: unknown } | null)?.requestId;
  return typeof id === "string" && /^[0-9a-f-]{36}$/i.test(id) ? id : randomUUID();
};
/** Unguessable without the server key, and the same for a repeated request, so a double save hits the same row. */
export function derive(length: number, ...parts: unknown[]) {
  const bytes = createHmac("sha256", key!).update(JSON.stringify(parts)).digest();
  return Array.from(bytes.subarray(0, length), (b) => ALPHABET[b % ALPHABET.length]).join("");
}
export function deriveUuid(...parts: unknown[]) {
  const h = createHmac("sha256", key!).update(JSON.stringify(parts)).digest("hex");
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}
export const duplicate = (error: { code?: string } | null) => error?.code === "23505";
export const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");
export const sameSecret = (a: string, b: string) => timingSafeEqual(Buffer.from(sha256(a)), Buffer.from(sha256(b)));

export const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
export const bucketFor = (request: Request, scope: string) =>
  sha256(`${key}:${scope}:${request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown"}`);

export async function allowed(bucket: string, max: number) {
  const { data, error } = await db!.rpc("hit_rate_limit", { p_bucket: bucket, p_max: max, p_seconds: 3600 });
  if (error) throw error;
  return Boolean(data);
}

/** Shared guard for POST routes: database present, size limit, rate limit, validation, safe errors. */
export function post<T>(schema: z.ZodType<T>, scope: string, max: number, run: (data: T, request: Request, requestId: string) => Promise<Response>) {
  return async (request: Request) => {
    if (!db) return fail("This feature needs the database, which is not set up yet.", 503);
    const body = await request.text();
    if (body.length > 12000) return fail("That is too long.", 413);
    let json: unknown;
    try { json = JSON.parse(body); } catch { return fail("Invalid request.", 400); }
    const parsed = schema.safeParse(json);
    if (!parsed.success) return fail(parsed.error.issues[0].message, 400);
    try {
      if (!(await allowed(bucketFor(request, scope), max))) return fail("Too many tries. Please come back in an hour.", 429);
      return await run(parsed.data, request, requestIdFrom(json));
    } catch (error) {
      console.error(error);
      return fail("Something went wrong. Please try again.", 500);
    }
  };
}
