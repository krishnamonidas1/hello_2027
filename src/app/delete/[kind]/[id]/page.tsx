import { notFound } from "next/navigation";
import { DeleteConfirm } from "@/components/delete-confirm";
import { meta } from "@/lib/meta";

export const metadata = meta("Delete", "Remove something you created at HELLO, 2027.", { hidden: true });

export default async function Page({ params }: { params: Promise<{ kind: string; id: string }> }) {
  const { kind, id } = await params;
  if (kind !== "wish" && kind !== "quiz") notFound();
  return <DeleteConfirm kind={kind} id={id} />;
}
