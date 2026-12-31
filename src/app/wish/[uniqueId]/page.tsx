import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Envelope } from "@/components/envelope";
import { meta } from "@/lib/meta";
import { getWish } from "@/lib/wish-store";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ uniqueId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { uniqueId } = await params;
  const wish = await getWish(uniqueId);
  const title = wish ? `${wish.senderName} sent you a New Year wish` : "Greeting not found";
  const description = wish ? `${wish.recipientName}, tap to open your envelope.` : "This greeting is not available.";
  return meta(title, description, { image: `/og?wish=${encodeURIComponent(uniqueId)}`, hidden: true });
}

export default async function Page({ params }: Props) {
  const wish = await getWish((await params).uniqueId);
  if (!wish) notFound();
  return <Envelope wish={wish} />;
}
