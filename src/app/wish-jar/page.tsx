import type { Metadata } from "next";
import { WishJar } from "@/components/wish-jar";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata: Metadata = { title: "The wish jar", alternates: { canonical: "/wish-jar" } };

export default async function Page() {
  return (
    <PageShell title="The wish jar" intro="Some dreams are too beautiful to leave unwritten.">
      <WishJar stored={await isStored()} />
    </PageShell>
  );
}
