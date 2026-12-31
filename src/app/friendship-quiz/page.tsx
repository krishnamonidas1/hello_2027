import type { Metadata } from "next";
import { QuizMaker } from "@/components/quiz-maker";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata: Metadata = { title: "How well do you know me?", alternates: { canonical: "/friendship-quiz" } };

export default async function Page() {
  return (
    <PageShell title="How well do you know me?" intro="Five questions. Find out who has been paying attention.">
      <QuizMaker stored={await isStored()} />
    </PageShell>
  );
}
