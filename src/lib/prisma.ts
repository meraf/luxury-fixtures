import { PrismaClient } from "@prisma/client";

// One shared client for the whole app (survives hot reloads in dev).
const g = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  g.prisma ??
  new PrismaClient({ log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"] });

if (process.env.NODE_ENV !== "production") g.prisma = prisma;
