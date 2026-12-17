import { NextResponse } from "next/server";
import { z } from "zod";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  const g = await requireRole("ADMIN", "MANAGER", "CASHIER");
  if ("error" in g) return g.error;
  const canSeeCost = g.session.role !== "CASHIER";
  const rows = await prisma.product.findMany({
    orderBy: { id: "desc" },
    include: { category: { select: { id: true, name: true } } },
  });
  return NextResponse.json(
    rows.map((p) => ({
      id: p.id,
      sku: p.sku,
      name: p.name,
      description: p.description,
      descriptionAm: p.descriptionAm,
      descriptionOm: p.descriptionOm,
      image: p.image,
      status: p.status,
      sellingPrice: Number(p.sellingPrice),
      ...(canSeeCost ? { costPrice: Number(p.costPrice) } : {}),
      shopStock: p.shopStock,
      warehouseStock: p.warehouseStock,
      lowStockThreshold: p.lowStockThreshold,
      showOnWebsite: p.showOnWebsite,
      category: p.category,
    })),
  );
}

const Create = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(1000).optional(),
  descriptionAm: z.string().trim().max(1000).optional(),
  descriptionOm: z.string().trim().max(1000).optional(),
  categoryId: z.number().int().positive(),
  costPrice: z.number().min(0).max(1e9),
  sellingPrice: z.number().positive().max(1e9),
  quantity: z.number().int().min(0).max(100000),
  location: z.enum(["SHOP", "WAREHOUSE"]),
  image: z.string().url().max(500).refine((u) => u.startsWith("https://"), "Image must be an https URL"),
  lowStockThreshold: z.number().int().min(0).max(10000).default(3),
  showOnWebsite: z.boolean().default(true),
});

export async function POST(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const p = await parse(req, Create);
  if ("error" in p) return p.error;
  const d = p.data;
  if (d.sellingPrice < d.costPrice) return fail("Selling price is below cost price.");
  const cat = await prisma.category.findUnique({ where: { id: d.categoryId } });
  if (!cat) return fail("Unknown category.");

  const product = await prisma.$transaction(async (tx) => {
    const created = await tx.product.create({
      data: {
        sku: `TMP-${randomUUID()}`,
        name: d.name,
        description: d.description || null,
        descriptionAm: d.descriptionAm || null,
        descriptionOm: d.descriptionOm || null,
        image: d.image,
        costPrice: d.costPrice,
        sellingPrice: d.sellingPrice,
        shopStock: d.location === "SHOP" ? d.quantity : 0,
        warehouseStock: d.location === "WAREHOUSE" ? d.quantity : 0,
        lowStockThreshold: d.lowStockThreshold,
        showOnWebsite: d.showOnWebsite,
        categoryId: d.categoryId,
      },
    });
    // Short label to write on the package: LF-00042
    return tx.product.update({ where: { id: created.id }, data: { sku: `LF-${String(created.id).padStart(5, "0")}` } });
  });
  revalidatePath("/", "layout");
  return NextResponse.json({ id: product.id, sku: product.sku, name: product.name }, { status: 201 });
}
