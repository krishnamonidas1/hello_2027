import { meta } from "@/lib/meta";
import { connection } from "next/server";
import { WishStudio } from "@/components/wish-studio";

export const metadata = meta("Send someone a wish", "Write a personal New Year greeting, seal it in an envelope and share the link.", { path: "/send-wish" });

export default async function Page() {
  await connection(); // read server settings at request time
  const stored = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  return (
    <main className="mx-auto max-w-5xl px-4 pt-28 pb-20">
      <h1 className="font-display text-3xl sm:text-5xl">Send someone a wish</h1>
      <p className="mt-3 mb-8 text-muted">A few honest words can carry a whole year.</p>
      <WishStudio stored={stored} />
    </main>
  );
}
