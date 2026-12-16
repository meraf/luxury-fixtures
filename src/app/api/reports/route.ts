import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { money } from "@/lib/http";

export const dynamic = "force-dynamic";

const OFFSET_MS = 3 * 60 * 60 * 1000; // Ethiopia is UTC+3 all year
const dayKey = (d: Date) => new Date(d.getTime() + OFFSET_MS).toISOString().slice(0, 10);

export async function GET(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;

  const days = Math.min(365, Math.max(1, Number(new URL(req.url).searchParams.get("days")) || 30));
  const now = new Date();
  const todayStr = dayKey(now);
  const todayStart = new Date(new Date(`${todayStr}T00:00:00.000Z`).getTime() - OFFSET_MS);
  const from = new Date(todayStart.getTime() - (days - 1) * 86_400_000);

  const [sales, products] = await Promise.all([
    prisma.sale.findMany({
      where: { createdAt: { gte: from } },
      orderBy: { createdAt: "desc" },
      include: { items: { include: { product: { select: { name: true, sku: true } } } } },
    }),
    prisma.product.findMany({
      where: { status: "ACTIVE" },
      select: { id: true, sku: true, name: true, shopStock: true, warehouseStock: true, lowStockThreshold: true },
    }),
  ]);

  const series = new Map<string, { date: string; revenue: number; profit: number; sales: number }>();
  for (let i = 0; i < days; i++) {
    const k = dayKey(new Date(from.getTime() + i * 86_400_000 + 12 * 3_600_000));
    series.set(k, { date: k, revenue: 0, profit: 0, sales: 0 });
  }
  let revenue = 0, profit = 0, units = 0, todayRevenue = 0, todayProfit = 0;
  for (const s of sales) {
    const row = series.get(dayKey(s.createdAt));
    if (row) { row.revenue += s.total; row.profit += s.profit; row.sales += 1; }
    revenue += s.total; profit += s.profit;
    for (const i of s.items) units += i.quantity;
    if (s.createdAt >= todayStart) { todayRevenue += s.total; todayProfit += s.profit; }
  }

  const lowStock = products
    .filter((p) => p.shopStock <= p.lowStockThreshold)
    .sort((a, b) => a.shopStock - b.shopStock)
    .map((p) => ({ id: p.id, sku: p.sku, name: p.name, shopStock: p.shopStock, warehouseStock: p.warehouseStock, threshold: p.lowStockThreshold }));

  return NextResponse.json({
    days,
    kpis: {
      todayRevenue: money(todayRevenue), todayProfit: money(todayProfit),
      periodRevenue: money(revenue), periodProfit: money(profit),
      unitsSold: units, salesCount: sales.length, lowStockCount: lowStock.length,
    },
    daily: [...series.values()].map((d) => ({ ...d, revenue: money(d.revenue), profit: money(d.profit) })),
    transactions: sales.slice(0, 60).map((s) => ({
      id: s.id, createdAt: s.createdAt, cashier: s.cashierName, paymentMethod: s.paymentMethod,
      subtotal: s.subtotal, discount: s.discount, total: s.total, profit: s.profit,
      items: s.items.map((i) => ({ name: i.product.name, sku: i.product.sku, quantity: i.quantity, price: Number(i.price) })),
    })),
    lowStock,
  });
}
