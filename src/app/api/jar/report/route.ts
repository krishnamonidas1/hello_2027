import { NextResponse } from "next/server";
import { z } from "zod";
import { bucketFor, db, post } from "@/lib/server";

export const POST = post(z.object({ id: z.uuid() }), "report", 20, async ({ id }, request) => {
  const { error } = await db!.rpc("report_wish", { p_id: id, p_bucket: bucketFor(request, "reporter") });
  if (error) throw error;
  return NextResponse.json({ ok: true });
});
