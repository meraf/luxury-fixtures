import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const Patch = z
  .object({
    name: z.string().trim().min(2).max(120),
    description: z.string().trim().max(1000).nullable(),
    descriptionAm: z.string().trim().max(1000).nullable(),
    descriptionOm: z.string().trim().max(1000).nullable(),
    sellingPrice: z.number().positive().max(1e9),
    costPrice: z.number().min(0).max(1e9),
    lowStockThreshold: z.number().int().min(0).max(10000),
    status: z.enum(["ACTIVE", "ARCHIVED"]),
    image: z.string().url().max(500),
    showOnWebsite: z.boolean(),
  })
  .partial()
  .refine((o) => Object.keys(o).length > 0, "Nothing to update.");

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad product id.");
  const p = await parse(req, Patch);
  if ("error" in p) return p.error;
  try {
    const u = await prisma.product.update({ where: { id }, data: p.data });
    revalidatePath("/", "layout");
    return NextResponse.json({ id: u.id });
  } catch {
    return fail("Product not found.", 404);
  }
}
