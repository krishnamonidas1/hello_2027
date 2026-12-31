import { meta } from "@/lib/meta";
import { ReportLink } from "@/components/report-link";
import { notFound } from "next/navigation";
import { LetterCard } from "@/components/letter-card";
import { letterSchema } from "@/lib/letter";
import { db } from "@/lib/server";

export const metadata = meta("A letter to the future", "A private letter written at HELLO, 2027.", { hidden: true });

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!db || !/^[A-Za-z0-9]{22}$/.test(id)) notFound();
  const { data, error } = await db.from("future_letters").select("responses").eq("id", id).maybeSingle();
  if (error) throw error;
  const letter = letterSchema.safeParse(data?.responses);
  if (!letter.success) notFound();
  return <main className="flex min-h-svh flex-col items-center px-4 pt-24 pb-16"><LetterCard letter={letter.data} /><ReportLink /></main>;
}
