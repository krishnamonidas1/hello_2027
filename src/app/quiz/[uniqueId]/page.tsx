import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuizPlayer } from "@/components/quiz-player";
import { getQuiz } from "@/lib/quiz-store";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uniqueId } = await params;
  const quiz = await getQuiz(uniqueId);
  const title = quiz ? `How well do you know ${quiz.creatorName}?` : "Quiz not found";
  const description = "Five questions. Take the quiz at HELLO, 2027.";
  const images = [{ url: `/og?quiz=${uniqueId}`, width: 1200, height: 630, alt: title }];
  return { title, description, robots: { index: false, follow: false }, openGraph: { title, description, images }, twitter: { card: "summary_large_image", title, description, images } };
}

export default async function Page({ params }: Props) {
  const { uniqueId } = await params;
  const quiz = await getQuiz(uniqueId);
  if (!quiz) notFound();
  // Correct answers are deliberately not sent to the browser.
  return <QuizPlayer id={uniqueId} creator={quiz.creatorName} theme={quiz.theme} questions={quiz.questions.map(({ q, options }) => ({ q, options }))} />;
}
