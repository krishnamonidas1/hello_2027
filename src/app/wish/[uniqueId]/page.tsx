import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Envelope } from "@/components/envelope";
import { getWish } from "@/lib/wish-store";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uniqueId } = await params;
  const wish = await getWish(uniqueId);
  const title = wish ? `${wish.senderName} sent you a New Year wish` : "Greeting not found";
  const description = wish ? `${wish.recipientName}, tap to open your envelope.` : "Create a greeting at HELLO, 2027.";
  const images = [{ url: `/og?wish=${encodeURIComponent(uniqueId)}`, width: 1200, height: 630, alt: title }];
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
