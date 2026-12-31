import { NextResponse } from "next/server";
import { z } from "zod";
import { db, fail, post, sha256 } from "@/lib/server";

const schema = z.object({ kind: z.enum(["wish", "quiz"]), id: z.string().max(64), key: z.string().min(1).max(64) });

export const POST = post(schema, "delete", 30, async ({ kind, id, key }) => {
  const [table, column] = kind === "wish" ? ["wishes", "delete_hash"] : ["quizzes", "owner_hash"];
  // The secret is checked here: a row is removed only if both id and hash match.
  const { data, error } = await db!.from(table).delete().eq("id", id).eq(column, sha256(key)).select("id");
  if (error) throw error;
  return data.length ? NextResponse.json({ ok: true }) : fail("This delete link is not valid, or it was already used.", 403);
});
