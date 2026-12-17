import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireRole } from "@/lib/auth";
import { fail, parse } from "@/lib/http";
import { SETTING_KEYS } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export async function GET() {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const rows = await prisma.siteSetting.findMany();
  return NextResponse.json(Object.fromEntries(rows.map((r) => [r.key, r.value])));
}

// Saves any number of known settings at once. Unknown keys are rejected.
export async function PUT(req: Request) {
  const g = await requireRole("ADMIN", "MANAGER");
  if ("error" in g) return g.error;
  const p = await parse(req, z.object({ values: z.record(z.string(), z.string().max(2000)) }));
  if ("error" in p) return p.error;
  const entries = Object.entries(p.data.values);
  if (entries.length === 0) return fail("Nothing to save.");
  const bad = entries.find(([k]) => !SETTING_KEYS.has(k));
  if (bad) return fail(`Unknown setting: ${bad[0]}`);
  await prisma.$transaction(
    entries.map(([key, value]) => prisma.siteSetting.upsert({ where: { key }, update: { value: value.trim() }, create: { key, value: value.trim() } })),
  );
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
