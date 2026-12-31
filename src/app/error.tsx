"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-5 px-4 text-center">
      <h1 className="font-display text-3xl">Something interrupted the magic</h1>
      <button type="button" className="btn-gold" onClick={reset}>Try again</button>
    </main>
  );
}
