import Link from "next/link";
export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 px-4 text-center">
      <h1 className="font-display text-3xl">This page couldn&rsquo;t be found</h1>
      <p className="text-muted">The link may be incomplete, or it was deleted by the person who made it.</p>
      <Link href="/send-wish" className="btn-gold">Create a greeting</Link>
    </main>
  );
}
