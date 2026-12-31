import "server-only";
import { db } from "./server";
import { quizSchema, type Quiz } from "./quiz";

export async function getQuiz(id: string): Promise<(Quiz & { ownerHash: string }) | null> {
  if (!db || !/^[A-Za-z0-9]{10}$/.test(id)) return null;
  const { data, error } = await db.from("quizzes").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  const quiz = data && quizSchema.safeParse({ creatorName: data.creator_name, theme: data.settings.theme, questions: data.questions }).data;
  return quiz ? { ...quiz, ownerHash: data.owner_hash } : null;
}
