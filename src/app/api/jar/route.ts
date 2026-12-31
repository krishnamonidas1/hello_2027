import { NextResponse } from "next/server";
import { jarSchema } from "@/lib/jar";
import { db, deriveUuid, duplicate, fail, post } from "@/lib/server";

export const POST = post(jarSchema, "jar", 10, async (w, _request, requestId) => {
  const { error } = await db!.from("wish_jar").insert({ id: deriveUuid("jar", requestId, w.category, w.message), category: w.category, message: w.message });
  if (error && !duplicate(error)) throw error;
  return NextResponse.json({ ok: true }, { status: 201 });
});

export async function GET(request: Request) {
  if (!db) return NextResponse.json({ wishes: [] });
  const seen = (new URL(request.url).searchParams.get("seen") || "").split(",").filter((s) => /^[0-9a-f-]{36}$/.test(s)).slice(-120);
  const { data, error } = await db.rpc("random_wishes", { p_limit: 9, p_exclude: seen });
  if (error) { console.error(error); return fail("The wish wall could not be loaded.", 500); }
  return NextResponse.json({ wishes: data }, { headers: { "Cache-Control": "no-store" } });
}
