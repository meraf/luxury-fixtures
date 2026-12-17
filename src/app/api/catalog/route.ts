import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// Public. Only fields a visitor may see: never cost price or exact stock numbers.
export async function GET() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: { status: "ACTIVE", showOnWebsite: true },
      orderBy: { id: "desc" },
      select: {
        id: true,
        name: true,
        description: true,
        descriptionAm: true,
        descriptionOm: true,
        image: true,
        sellingPrice: true,
        shopStock: true,
        warehouseStock: true,
        category: { select: { id: true, name: true } },
      },
    }),
    prisma.category.findMany({ where: { products: { some: { status: "ACTIVE", showOnWebsite: true } } }, orderBy: { name: "asc" }, select: { id: true, name: true } }),
  ]);
  return NextResponse.json({
    categories,
    products: products.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.description,
      descriptionAm: p.descriptionAm,
      descriptionOm: p.descriptionOm,
      image: p.image,
      price: Number(p.sellingPrice),
      available: p.shopStock + p.warehouseStock > 0,
      category: p.category,
    })),
  });
}
