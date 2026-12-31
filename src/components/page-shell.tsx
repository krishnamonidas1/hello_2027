import { connection } from "next/server";

export async function isStored() {
  await connection();
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
}
export function PageShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <main className="mx-auto max-w-5xl px-4 pt-28 pb-20">
      <h1 className="font-display text-3xl sm:text-5xl">{title}</h1>
      <p className="mt-3 mb-8 text-muted">{intro}</p>
      {children}
    </main>
  );
}
