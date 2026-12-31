import { NextResponse } from "next/server";
import { answersSchema } from "@/lib/quiz";
import { getQuiz } from "@/lib/quiz-store";
import { db, fail, post } from "@/lib/server";

export const POST = post(answersSchema, "answer", 60, async ({ name, answers }, request) => {
  const id = new URL(request.url).pathname.split("/")[3];
  const quiz = await getQuiz(id);
  if (!quiz) return fail("Quiz not found.", 404);
  const correct = quiz.questions.map((q) => q.answer);
  const score = correct.filter((c, i) => c === answers[i]).length; // graded on the server
  const { error } = await db!.from("quiz_responses").insert({ quiz_id: id, respondent_name: name, answers, score });
  if (error) throw error;
  return NextResponse.json({ score, correct }, { status: 201 });
});
