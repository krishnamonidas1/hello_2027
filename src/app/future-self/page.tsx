import { meta } from "@/lib/meta";
import { LetterStudio } from "@/components/letter-studio";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata = meta("Letter to my future self", "Write to the person you are becoming and keep it as a beautiful card.", { path: "/future-self" });

export default async function Page() {
  return (
    <PageShell title="Dear Future Me…" intro="Take a moment to write something to the person you are becoming.">
      <LetterStudio stored={await isStored()} />
    </PageShell>
  );
}
