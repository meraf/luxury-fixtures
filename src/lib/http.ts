import { NextResponse } from "next/server";
import type { ZodType } from "zod";

export const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

export async function parse<T>(req: Request, schema: ZodType<T>): Promise<{ data: T } | { error: NextResponse }> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return { error: fail("Invalid request body.") };
  }
  const r = schema.safeParse(body);
  if (!r.success) {
    const first = r.error.issues[0];
    return { error: fail(first ? `${first.path.join(".") || "request"}: ${first.message}` : "Invalid request.") };
  }
  return { data: r.data };
}

export const money = (n: number) => Math.round(n * 100) / 100;
