import { NextResponse } from "next/server";
import { hasAnswer, letterSchema } from "@/lib/letter";
import { db, derive, duplicate, post } from "@/lib/server";

export const POST = post(letterSchema.refine(hasAnswer, "Write at least one answer first."), "letter", 10, async (letter, _request, requestId) => {
  const id = derive(22, "letter", requestId, letter); // longer id: letters are private
  const { error } = await db!.from("future_letters").insert({ id, sender_name: letter.name, responses: letter });
  if (error && !duplicate(error)) throw error;
  return NextResponse.json({ id }, { status: 201 });
});
