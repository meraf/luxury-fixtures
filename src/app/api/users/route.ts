import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ROLES, hashPassword, requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const safe = { id: true, email: true, name: true, role: true, createdAt: true } as const; // never the password

export async function GET() {
  const g = await requireRole("ADMIN");
  if ("error" in g) return g.error;
  return NextResponse.json(await prisma.user.findMany({ orderBy: { id: "asc" }, select: safe }));
}



export async function POST(req: Request) {
  const g = await requireRole("ADMIN");
  if ("error" in g) return g.error;
  const p = await parse(req, z.object({
    email: z.string().trim().toLowerCase().email().max(200),
    name: z.string().trim().min(1).max(100),
    role: z.enum(ROLES),
    password: z.string().min(8, "Use at least 8 characters").max(200),
  }));
  if ("error" in p) return p.error;
  const exists = await prisma.user.findFirst({ where: { email: { equals: p.data.email, mode: "insensitive" } } });
  if (exists) return fail("A user with that email already exists.", 409);
  const u = await prisma.user.create({
    data: { email: p.data.email, name: p.data.name, role: p.data.role, password: await hashPassword(p.data.password) },
    select: safe,
  });
  return NextResponse.json(u, { status: 201 });
}
