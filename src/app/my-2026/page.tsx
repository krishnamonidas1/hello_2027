import type { Metadata } from "next";
import { StoryStudio } from "@/components/story-studio";
import { PageShell } from "@/components/page-shell";

export const metadata: Metadata = { title: "My 2026 story", alternates: { canonical: "/my-2026" } };

export default async function Page() {
  return (
    <PageShell title="My 2026 story" intro="Every year leaves a story. What's yours?">
      <StoryStudio />
    </PageShell>
  );
}
