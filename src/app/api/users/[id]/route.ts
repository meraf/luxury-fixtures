import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ROLES, hashPassword, requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const Patch = z.object({
  name: z.string().trim().min(1).max(100).optional(),
  role: z.enum(ROLES).optional(),
  password: z.string().min(8, "Use at least 8 characters").max(200).optional(), // reset
}).refine((o) => Object.keys(o).length > 0, "Nothing to update.");

async function otherAdmins(excludeId: number) {
  return prisma.user.count({ where: { role: "ADMIN", id: { not: excludeId } } });
}

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad user id.");
  const p = await parse(req, Patch);
  if ("error" in p) return p.error;
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return fail("User not found.", 404);
  if (p.data.role && p.data.role !== "ADMIN" && target.role === "ADMIN" && (await otherAdmins(id)) === 0) {
    return fail("There must always be at least one admin.", 409);
  }
  const data: { name?: string; role?: string; password?: string } = {};
  if (p.data.name) data.name = p.data.name;
  if (p.data.role) data.role = p.data.role;
  if (p.data.password) data.password = await hashPassword(p.data.password);
  await prisma.user.update({ where: { id }, data });
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad user id.");
  if (id === g.session.uid) return fail("You cannot delete your own account.", 409);
  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) return fail("User not found.", 404);
  if (target.role === "ADMIN" && (await otherAdmins(id)) === 0) return fail("There must always be at least one admin.", 409);
  try {
    await prisma.user.delete({ where: { id } });
  } catch {
    return fail("This user has linked orders and cannot be deleted. Change their role instead.", 409);
  }
  return NextResponse.json({ ok: true });
}
