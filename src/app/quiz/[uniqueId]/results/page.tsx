import { QuizResults } from "@/components/quiz-results";
import { meta } from "@/lib/meta";

export const metadata = meta("Quiz results", "Private results for a quiz creator.", { hidden: true });
export default function Page({ params }: { params: Promise<{ uniqueId: string }> }) { return <QuizResults params={params} />; }
