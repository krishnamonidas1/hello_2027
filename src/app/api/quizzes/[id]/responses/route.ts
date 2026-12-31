import { NextResponse } from "next/server";
import { answersSchema } from "@/lib/quiz";
import { getQuiz } from "@/lib/quiz-store";
import { db, deriveUuid, duplicate, fail, post } from "@/lib/server";

export const POST = post(answersSchema, "answer", 60, async ({ name, answers }, request, requestId) => {
  const id = new URL(request.url).pathname.split("/")[3];
  const quiz = await getQuiz(id);
  if (!quiz) return fail("Quiz not found.", 404);
  if (answers.some((a, i) => a >= quiz.questions[i].options.length)) return fail("Invalid answer.", 400);
  const correct = quiz.questions.map((q) => q.answer);
  const score = correct.filter((c, i) => c === answers[i]).length; // graded on the server
  const { error } = await db!.from("quiz_responses").insert({ id: deriveUuid("answer", id, requestId, name, answers), quiz_id: id, respondent_name: name, answers, score });
  if (error && !duplicate(error)) throw error;
  return NextResponse.json({ score, correct }, { status: 201 });
});
