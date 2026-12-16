import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, money, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const Body = z.object({
  items: z.array(z.object({ productId: z.number().int().positive(), quantity: z.number().int().min(1).max(10000) })).min(1).max(100),
  discount: z.number().min(0).max(1e9).default(0),
  paymentMethod: z.enum(["CASH", "CARD", "MOBILE", "BANK"]).default("CASH"),
});

class SaleError extends Error {}

export async function POST(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER", "CASHIER");
  if ("error" in g) return g.error;
  const p = await parse(req, Body);
  if ("error" in p) return p.error;

  // Merge repeated lines for the same product.
  const qty = new Map<number, number>();
  for (const i of p.data.items) qty.set(i.productId, (qty.get(i.productId) ?? 0) + i.quantity);

  try {
    const sale = await prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({ where: { id: { in: [...qty.keys()] } } });
      if (products.length !== qty.size) throw new SaleError("One of the products no longer exists.");

      let subtotal = 0;
      let cost = 0;
      const lines = products.map((pr) => {
        if (pr.status !== "ACTIVE") throw new SaleError(`${pr.name} is not available for sale.`);
        const q = qty.get(pr.id)!;
        const price = Number(pr.sellingPrice); // price always comes from the database
        const c = Number(pr.costPrice);
        subtotal += price * q;
        cost += c * q;
        return { pr, q, price, c };
      });
      subtotal = money(subtotal);

      // Cashiers may give up to 10% off; managers and admins up to the full amount.
      const maxDiscount = g.session.role === "CASHIER" ? subtotal * 0.1 : subtotal;
      const discount = money(p.data.discount);
      if (discount > maxDiscount + 0.001) {
        throw new SaleError(g.session.role === "CASHIER" ? "Cashiers can give at most 10% off." : "Discount is larger than the sale.");
      }

      // Conditional decrement: only succeeds if enough stock is on the shop floor, so it can never go negative.
      for (const l of lines) {
        const r = await tx.product.updateMany({
          where: { id: l.pr.id, shopStock: { gte: l.q } },
          data: { shopStock: { decrement: l.q } },
        });
        if (r.count === 0) throw new SaleError(`Not enough shop stock for ${l.pr.name}.`);
      }

      return tx.sale.create({
        data: {
          subtotal,
          discount,
          total: money(subtotal - discount),
          profit: money(subtotal - discount - cost),
          paymentMethod: p.data.paymentMethod,
          cashierName: g.session.name,
          items: {
            create: lines.map((l) => ({ productId: l.pr.id, quantity: l.q, price: l.price, costPrice: l.c, stockSource: "SHOP" })),
          },
        },
        include: { items: { include: { product: { select: { name: true, sku: true } } } } },
      });
    });

    return NextResponse.json(
      {
        id: sale.id,
        createdAt: sale.createdAt,
        cashier: sale.cashierName,
        paymentMethod: sale.paymentMethod,
        subtotal: sale.subtotal,
        discount: sale.discount,
        total: sale.total,
        items: sale.items.map((i) => ({ name: i.product.name, sku: i.product.sku, quantity: i.quantity, price: Number(i.price) })),
      },
      { status: 201 },
    );
  } catch (e) {
    if (e instanceof SaleError) return fail(e.message, 409);
    console.error("Checkout failed", e);
    return fail("The sale could not be completed. Nothing was charged.", 500);
  }
}
