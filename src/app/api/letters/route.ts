import { NextResponse } from "next/server";
import { letterSchema } from "@/lib/letter";
import { db, post, shortId } from "@/lib/server";

export const POST = post(letterSchema, "letter", 10, async (letter) => {
  const id = shortId(22); // longer id: letters are private
  const { error } = await db!.from("future_letters").insert({ id, sender_name: letter.name, responses: letter });
  if (error) throw error;
  return NextResponse.json({ id }, { status: 201 });
});
