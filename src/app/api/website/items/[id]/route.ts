import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const Patch = z
  .object({
    title: z.string().trim().min(1).max(200),
    body: z.string().trim().max(2000).nullable(),
    image: z.string().trim().max(500).nullable().refine((v) => v === null || v === "" || v.startsWith("https://"), "Photo link must start with https://"),
    extra: z.string().trim().max(500).nullable(),
    titleAm: z.string().trim().max(200).nullable(),
    titleOm: z.string().trim().max(200).nullable(),
    bodyAm: z.string().trim().max(2000).nullable(),
    bodyOm: z.string().trim().max(2000).nullable(),
    visible: z.boolean(),
    move: z.enum(["up", "down"]),
  })
  .partial()
  .refine((o) => Object.keys(o).length > 0, "Nothing to update.");

export async function PATCH(req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad id.");
  const p = await parse(req, Patch);
  if ("error" in p) return p.error;
  const item = await prisma.contentItem.findUnique({ where: { id } });
  if (!item) return fail("Not found.", 404);

  const { move, ...rest } = p.data;
  const data = Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, v === "" ? null : v]));
  if (move) {
    // Swap places with the neighbour above or below within the same section.
    const siblings = await prisma.contentItem.findMany({ where: { section: item.section }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] });
    const i = siblings.findIndex((x) => x.id === id);
    const j = move === "up" ? i - 1 : i + 1;
    if (j >= 0 && j < siblings.length) {
      const order = siblings.map((x) => x.id);
      [order[i], order[j]] = [order[j], order[i]];
      await prisma.$transaction(order.map((oid, idx) => prisma.contentItem.update({ where: { id: oid }, data: { sortOrder: idx + 1 } })));
    }
  }
  if (Object.keys(data).length) await prisma.contentItem.update({ where: { id }, data });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id)) return fail("Bad id.");
  try {
    await prisma.contentItem.delete({ where: { id } });
  } catch {
    return fail("Not found.", 404);
  }
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
