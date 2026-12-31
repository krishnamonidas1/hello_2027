import { meta } from "@/lib/meta";
import { StoryStudio } from "@/components/story-studio";
import { PageShell } from "@/components/page-shell";

export const metadata = meta("My 2026 story", "Turn your year into six story cards, in your own words.", { path: "/my-2026" });

export default async function Page() {
  return (
    <PageShell title="My 2026 story" intro="Every year leaves a story. What's yours?">
      <StoryStudio />
    </PageShell>
  );
}
