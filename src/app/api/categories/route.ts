import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  const g = await requireRole("ADMIN", "MANAGER", "CASHIER");
  if ("error" in g) return g.error;
  return NextResponse.json(await prisma.category.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true } }));
}

export async function POST(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const p = await parse(req, z.object({ name: z.string().trim().min(2).max(60) }));
  if ("error" in p) return p.error;
  try {
    const c = await prisma.category.create({ data: { name: p.data.name }, select: { id: true, name: true } });
    return NextResponse.json(c, { status: 201 });
  } catch {
    return fail("That category already exists.", 409);
  }
}
