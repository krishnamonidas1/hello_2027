import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizPlayer } from "@/components/quiz-player";
import { meta } from "@/lib/meta";
import { getQuiz } from "@/lib/quiz-store";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uniqueId } = await params;
  const quiz = await getQuiz(uniqueId);
  const title = quiz ? `How well do you know ${quiz.creatorName}?` : "Quiz not found";
  const description = quiz ? `${quiz.creatorName} made a five-question quiz. How many can you get right?` : "This quiz is not available.";
  return meta(title, description, { image: `/og?quiz=${encodeURIComponent(uniqueId)}`, hidden: true });
}

export default async function Page({ params }: Props) {
  const { uniqueId } = await params;
  const quiz = await getQuiz(uniqueId);
  if (!quiz) notFound();
  // Correct answers are deliberately not sent to the browser.
  return <QuizPlayer id={uniqueId} creator={quiz.creatorName} theme={quiz.theme} questions={quiz.questions.map(({ q, options }) => ({ q, options }))} />;
}
