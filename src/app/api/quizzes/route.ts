import { NextResponse } from "next/server";
import { quizSchema } from "@/lib/quiz";
import { db, post, sha256, shortId } from "@/lib/server";

export const POST = post(quizSchema, "quiz", 10, async (quiz) => {
  const id = shortId(), key = shortId(24);
  const { error } = await db!.from("quizzes").insert({ id, creator_name: quiz.creatorName, questions: quiz.questions, settings: { theme: quiz.theme }, owner_hash: sha256(key) });
  if (error) throw error;
  return NextResponse.json({ id, key }, { status: 201 });
});
