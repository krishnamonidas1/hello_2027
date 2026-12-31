import { NextResponse } from "next/server";
import { requestIdFrom } from "@/lib/server";
import { wishSchema } from "@/lib/wish";
import { createWish, RateLimited } from "@/lib/wish-store";

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const body = await request.text();
  if (body.length > 5000) return fail("That message is too long.", 413);
  let json: unknown;
  try { json = JSON.parse(body); } catch { return fail("Invalid request.", 400); }
  const parsed = wishSchema.safeParse(json);
  if (!parsed.success) return fail(parsed.error.issues[0].message, 400);
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  try {
    return NextResponse.json(await createWish(parsed.data, ip, requestIdFrom(json)), { status: 201 });
  } catch (error) {
    if (error instanceof RateLimited) return fail("You have sent many wishes. Please try again in an hour.", 429);
    console.error(error);
    return fail("We couldn't create your greeting. Please try again.", 500);
  }
}
