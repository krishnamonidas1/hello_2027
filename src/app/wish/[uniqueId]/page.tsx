import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Envelope } from "@/components/envelope";
import { getWish } from "@/lib/wish-store";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const wish = await getWish((await params).uniqueId);
  const title = wish ? `${wish.senderName} sent you a New Year wish` : "Greeting not found";
  const description = "Open your envelope at HELLO, 2027.";
  const images = ["/og"];
  return {
    title, description, robots: { index: false, follow: false }, // personal: keep out of search
    openGraph: { title, description, images }, twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: Props) {
  const wish = await getWish((await params).uniqueId);
  if (!wish) notFound();
  return <Envelope wish={wish} />;
}
