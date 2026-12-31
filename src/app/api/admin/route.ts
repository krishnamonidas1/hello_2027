import { NextResponse } from "next/server";
import { z } from "zod";
import { db, fail, post, sameSecret } from "@/lib/server";

const schema = z.object({ password: z.string().max(200), id: z.uuid().optional(), status: z.enum(["approved", "rejected"]).optional() });

export const POST = post(schema, "admin", 120, async ({ password, id, status }) => {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 10) return fail("Set ADMIN_PASSWORD (10 or more characters) first.", 503);
  if (!sameSecret(password, expected)) return fail("Wrong password.", 401);
  if (id && status) {
    const { error } = await db!.from("wish_jar").update({ moderation_status: status }).eq("id", id);
    if (error) throw error;
  }
  const { data, error } = await db!.from("wish_jar").select("id,category,message,author_name").eq("moderation_status", "pending").order("created_at").limit(50);
  if (error) throw error;
  return NextResponse.json({ pending: data });
});
