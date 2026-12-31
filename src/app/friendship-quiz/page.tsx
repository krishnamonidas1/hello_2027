import { meta } from "@/lib/meta";
import { QuizMaker } from "@/components/quiz-maker";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata = meta("How well do you know me?", "Make a five-question quiz and see which friend knows you best.", { path: "/friendship-quiz" });

export default async function Page() {
  return (
    <PageShell title="How well do you know me?" intro="Five questions. Find out who has been paying attention.">
      <QuizMaker stored={await isStored()} />
    </PageShell>
  );
}
