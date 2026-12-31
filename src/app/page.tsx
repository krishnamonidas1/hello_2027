import Link from "next/link";
import { ArrowRight, Mail, ScrollText, Sparkles, Star, Users } from "lucide-react";
import { Hero } from "@/components/hero";

const later = [
  [ScrollText, "Letter to my future self", "Write to the person you are becoming."],
  [Sparkles, "My 2026 story", "Turn your year into six story cards."],
  [Star, "The wish jar", "Some dreams are too beautiful to leave unwritten."],
  [Users, "How well do you know me?", "A quiz for your closest friends."],
] as const;

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main>
      <Hero />
      <section id="experiences" className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="font-display text-3xl sm:text-4xl">Begin with someone you love</h2>
        <Link href="/send-wish" className="panel group mt-8 block p-7 transition hover:border-gold sm:p-10">
          <Mail className="text-gold" />
          <h3 className="mt-4 font-display text-2xl">Send someone a wish</h3>
          <p className="mt-2 max-w-lg text-muted">Write a personal greeting, seal it in an envelope and share the link.</p>
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-gold">Create a greeting <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
        </Link>
        <h3 className="mt-12 text-xs uppercase tracking-[0.3em] text-muted">Arriving in a later chapter</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {later.map(([Icon, title, text]) => (
            <li key={title} className="rounded-3xl border border-line p-6">
              <Icon className="text-gold/70" size={20} />
              <p className="mt-3 font-display text-lg">{title}</p>
              <p className="mt-1 text-sm text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </section>
      <footer className="border-t border-line px-4 py-8 text-center text-sm text-muted">HELLO, 2027. A new chapter. A thousand possibilities.</footer>
    </main>
  );
}
