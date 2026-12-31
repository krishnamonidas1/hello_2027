import { meta } from "@/lib/meta";
import Link from "next/link";

export const metadata = meta("About HELLO, 2027", "What HELLO, 2027 is, and what it saves about you.", { path: "/about" });

export default function About() {
  const stored = Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
  return (
    <main className="mx-auto max-w-2xl px-4 pt-32 pb-20">
      <h1 className="font-display text-4xl">About</h1>
      <p className="mt-5 text-muted">HELLO, 2027 is a small place to pause at the turn of the year and tell someone they matter. No account needed.</p>
      <h2 className="mt-10 font-display text-2xl">Your privacy</h2>
      <p className="mt-3 text-muted">
        {stored ? "Your greeting is saved in our database so its link can be opened." : "Your greeting is not saved in a database. It is carried inside the link itself."}{" "}
        Anyone who has the link can read it, so leave out anything sensitive.
      </p>
      <p className="mt-3 text-muted">2026 story answers and private jar wishes stay on your device. A future letter is stored only if you tick save.</p>
      {stored && <>
        <p className="mt-3 text-muted">Public jar wishes are saved without a name and appear only after review. Quizzes, and the names and scores of people who play them, are saved. To limit spam and repeat reports, we keep a scrambled form of your network address.</p>
        <p className="mt-3 text-muted">New greetings and quizzes come with a secret delete link. Deleting removes the record from our database, but chat apps may keep the preview they already made, and saved images stay on people&rsquo;s devices.</p>
      </>}
      <Link href="/send-wish" className="btn-gold mt-8">Send a wish</Link>
    </main>
  );
}
