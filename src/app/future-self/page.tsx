import type { Metadata } from "next";
import { LetterStudio } from "@/components/letter-studio";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata: Metadata = { title: "Letter to my future self", alternates: { canonical: "/future-self" } };

export default async function Page() {
  return (
    <PageShell title="Dear Future Me…" intro="Before this year begins, take a moment to write something to the person you are becoming.">
      <LetterStudio stored={await isStored()} />
    </PageShell>
  );
}
