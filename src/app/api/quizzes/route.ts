import { NextResponse } from "next/server";
import { quizSchema } from "@/lib/quiz";
import { db, derive, duplicate, post, sha256 } from "@/lib/server";

export const POST = post(quizSchema, "quiz", 10, async (quiz, _request, requestId) => {
  const id = derive(10, "quiz", requestId, quiz), key = derive(24, "quiz-owner", requestId, quiz);
  const { error } = await db!.from("quizzes").insert({ id, creator_name: quiz.creatorName, questions: quiz.questions, settings: { theme: quiz.theme }, owner_hash: sha256(key) });
  if (error && !duplicate(error)) throw error;
  return NextResponse.json({ id, key }, { status: 201 });
});
