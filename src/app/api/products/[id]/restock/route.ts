import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad product id.");
  const p = await parse(req, z.object({ location: z.enum(["SHOP", "WAREHOUSE"]), quantity: z.number().int().min(1).max(100000) }));
  if ("error" in p) return p.error;
  try {
    const u = await prisma.product.update({
      where: { id },
      data: p.data.location === "SHOP" ? { shopStock: { increment: p.data.quantity } } : { warehouseStock: { increment: p.data.quantity } },
      select: { shopStock: true, warehouseStock: true },
    });
    return NextResponse.json(u);
  } catch {
    return fail("Product not found.", 404);
  }
}
