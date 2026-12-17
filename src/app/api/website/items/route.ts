import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";
import { ITEM_SECTIONS } from "@/lib/site-config";

export const dynamic = "force-dynamic";

// All items, including hidden ones, so staff can switch them back on.
export async function GET() {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  return NextResponse.json(await prisma.contentItem.findMany({ orderBy: [{ section: "asc" }, { sortOrder: "asc" }, { id: "asc" }] }));
}

const optional = z.string().trim().max(2000).nullish().transform((v) => (v ? v : null));
const Create = z.object({
  section: z.string().refine((v) => ITEM_SECTIONS.has(v), "Unknown section"),
  title: z.string().trim().min(1).max(200),
  body: optional,
  image: z.string().trim().max(500).nullish().transform((v) => (v ? v : null)).refine((v) => v === null || v.startsWith("https://"), "Photo link must start with https://"),
  extra: optional,
  titleAm: optional,
  titleOm: optional,
  bodyAm: optional,
  bodyOm: optional,
});

export async function POST(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const p = await parse(req, Create);
  if ("error" in p) return p.error;
  const last = await prisma.contentItem.aggregate({ where: { section: p.data.section }, _max: { sortOrder: true } });
  const item = await prisma.contentItem.create({ data: { ...p.data, sortOrder: (last._max.sortOrder ?? 0) + 1 } });
  revalidatePath("/", "layout");
  return NextResponse.json(item, { status: 201 });
}
