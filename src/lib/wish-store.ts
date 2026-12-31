import "server-only";
import { allowed, db, sha256, shortId } from "./server";
import { wishSchema, type Wish } from "./wish";

const STORED_ID = /^([A-Za-z0-9]{10}|[A-Za-z0-9_-]{22})$/;
const LINK_PREFIX = "l."; // wish carried inside the link (no database)

export class RateLimited extends Error {}

export async function createWish(wish: Wish, ip: string): Promise<string> {
  if (!db) {
    return LINK_PREFIX + Buffer.from(JSON.stringify([wish.senderName, wish.recipientName, wish.relationship, wish.message, wish.theme])).toString("base64url");
  }
  // Same bucket as before, so existing counts carry over.
  if (!(await allowed(sha256(`${process.env.SUPABASE_SERVICE_ROLE_KEY}:${ip}`), 20))) throw new RateLimited();

  const id = shortId();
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
