import { NextResponse } from "next/server";
import { z } from "zod";
import { getQuiz } from "@/lib/quiz-store";
import { db, fail, post, sha256 } from "@/lib/server";

export const POST = post(z.object({ key: z.string().max(64) }), "results", 120, async ({ key }, request) => {
  const id = new URL(request.url).pathname.split("/")[3];
  const quiz = await getQuiz(id);
  if (!quiz || sha256(key) !== quiz.ownerHash) return fail("This results link is not valid.", 403);
  const { data, count, error } = await db!.from("quiz_responses").select("respondent_name,score,created_at", { count: "exact" })
    .eq("quiz_id", id).order("created_at", { ascending: false }).limit(100);
  if (error) throw error;
  return NextResponse.json({ count, responses: data });
});
