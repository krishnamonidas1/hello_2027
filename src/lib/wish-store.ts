import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { wishSchema, type Wish } from "./wish";

const url = process.env.SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const db = url && key ? createClient(url, key, { auth: { persistSession: false } }) : null;

const STORED_ID = /^[A-Za-z0-9_-]{22}$/; // 128 random bits
const LINK_PREFIX = "l."; // wish carried inside the link (no database)

export class RateLimited extends Error {}

export async function createWish(wish: Wish, ip: string): Promise<string> {
  if (!db) {
    return LINK_PREFIX + Buffer.from(JSON.stringify([wish.senderName, wish.recipientName, wish.relationship, wish.message, wish.theme])).toString("base64url");
  }
  const bucket = createHash("sha256").update(`${key}:${ip}`).digest("hex");
  const limit = await db.rpc("hit_rate_limit", { p_bucket: bucket, p_max: 20, p_seconds: 3600 });
  if (limit.error) throw limit.error;
  if (!limit.data) throw new RateLimited();

  const id = randomBytes(16).toString("base64url");
  const { error } = await db.from("wishes").insert({
    id, sender_name: wish.senderName, recipient_name: wish.recipientName,
    relationship: wish.relationship, message: wish.message, theme: wish.theme,
  });
  if (error) throw error;
  return id;
}

export async function getWish(id: string): Promise<Wish | null> {
  if (id.startsWith(LINK_PREFIX)) {
    if (id.length > 4500) return null;
    try {
      const [senderName, recipientName, relationship, message, theme] = JSON.parse(Buffer.from(id.slice(2), "base64url").toString("utf8"));
      return wishSchema.safeParse({ senderName, recipientName, relationship, message, theme }).data ?? null;
    } catch {
      return null;
    }
  }
  if (!db || !STORED_ID.test(id)) return null;
  const { data, error } = await db.from("wishes").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (!data) return null;
  return wishSchema.safeParse({
    senderName: data.sender_name, recipientName: data.recipient_name,
    relationship: data.relationship, message: data.message, theme: data.theme,
  }).data ?? null;
}
