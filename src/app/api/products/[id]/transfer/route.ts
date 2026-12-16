import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

// Warehouse -> shop. The conditional update means warehouse stock can never go below zero.
export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad product id.");
  const p = await parse(req, z.object({ quantity: z.number().int().min(1).max(100000) }));
  if ("error" in p) return p.error;
  const q = p.data.quantity;
  const result = await prisma.$transaction(async (tx) => {
    const moved = await tx.product.updateMany({ where: { id, warehouseStock: { gte: q } }, data: { warehouseStock: { decrement: q } } });
    if (moved.count === 0) return null;
    return tx.product.update({ where: { id }, data: { shopStock: { increment: q } }, select: { shopStock: true, warehouseStock: true } });
  });
  if (!result) return fail("Not enough stock in the warehouse for that transfer.", 409);
  return NextResponse.json(result);
}
