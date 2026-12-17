// Runs during `npm run build` on Vercel: makes sure the database has the new columns,
// and creates the first admin when BOOTSTRAP_ADMIN_* variables are set.
// It never fails the build, but it logs loudly so problems are visible in the build log.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const log = (m) => console.log(`[bootstrap] ${m}`);

if (!process.env.DATABASE_URL) {
  log("DATABASE_URL is not set, skipping database setup.");
  process.exit(0);
}

const prisma = new PrismaClient();

try {
  try {
    execSync("npx prisma migrate deploy", { stdio: "inherit" });
    log("migrations applied.");
  } catch {
    log("migrate deploy failed (the database probably predates migration history). Applying the idempotent SQL directly.");
    const sql = readFileSync("prisma/migrations/20261216000000_pos_hardening/migration.sql", "utf8");
    for (const stmt of sql.split(";").map((s) => s.replace(/--.*$/gm, "").trim()).filter(Boolean)) {
      await prisma.$executeRawUnsafe(stmt);
    }
    log("schema updated.");
  }

  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  if (email && password) {
    const existing = await prisma.user.findFirst({ where: { email: { equals: email, mode: "insensitive" } } });
    const force = process.env.BOOTSTRAP_ADMIN_FORCE_RESET === "true";
    const hash = await bcrypt.hash(password, 11);
    if (!existing) {
      await prisma.user.create({ data: { email, password: hash, name: process.env.BOOTSTRAP_ADMIN_NAME || "Admin", role: "ADMIN" } });
      log(`admin ${email} created.`);
    } else if (force) {
      await prisma.user.update({ where: { id: existing.id }, data: { password: hash, role: "ADMIN" } });
      log(`admin ${email} password reset and role set to ADMIN.`);
    } else {
      log(`admin ${email} already exists, left unchanged.`);
    }
  } else {
    log("no BOOTSTRAP_ADMIN_* variables set, skipping admin creation.");
  }
} catch (e) {
  log(`WARNING: setup step failed: ${e instanceof Error ? e.message : e}`);
} finally {
  await prisma.$disconnect();
}
