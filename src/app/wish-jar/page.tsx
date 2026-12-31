import { meta } from "@/lib/meta";
import { WishJar } from "@/components/wish-jar";
import { PageShell, isStored } from "@/components/page-shell";

export const metadata = meta("The wish jar", "Place your wishes for 2027 in the jar, privately or on the public wall.", { path: "/wish-jar" });

export default async function Page() {
  return (
    <PageShell title="The wish jar" intro="Some dreams are too beautiful to leave unwritten.">
      <WishJar stored={await isStored()} />
    </PageShell>
  );
}
