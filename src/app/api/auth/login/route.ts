import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  SESSION_COOKIE,
  checkPassword,
  createSessionToken,
  hashPassword,
  sessionCookieOptions,
  type Role,
} from "@/lib/auth";
import { clearLimit, clientIp, rateLimit } from "@/lib/rate-limit";
import { fail, parse } from "@/lib/http";

export const dynamic = "force-dynamic";

const Body = z.object({ email: z.string().trim().min(3).max(200), password: z.string().min(1).max(200) });
const BAD = "Incorrect email or password.";
// Used so unknown emails cost the same time as wrong passwords.
const DUMMY = "$2b$11$C6UzMDM.H6dfI/f/IKcEeO1k2c3E1vK3jQk3Z9m0y3jD2cZxWnYyS";

export async function POST(req: Request) {
  const p = await parse(req, Body);
  if ("error" in p) return p.error;
  const email = p.data.email.toLowerCase();

  const ipKey = `login:ip:${clientIp(req)}`;
  const acctKey = `login:acct:${email}`;
  const a = rateLimit(ipKey, 40, 15 * 60_000);
  const b = rateLimit(acctKey, 8, 15 * 60_000);
  if (!a.ok || !b.ok) {
    const wait = Math.max(a.retryAfter, b.retryAfter);
    const res = fail(`Too many attempts. Try again in ${Math.ceil(wait / 60)} minute(s).`, 429);
    res.headers.set("Retry-After", String(wait));
    return res;
  }

  const user = await prisma.user.findFirst({ where: { email: { equals: email, mode: "insensitive" } } });
  if (!user) {
    await checkPassword(p.data.password, DUMMY);
    return fail(BAD, 401);
  }
  const { ok, legacy } = await checkPassword(p.data.password, user.password);
  if (!ok) return fail(BAD, 401);

  // Upgrade old plain-text passwords to a bcrypt hash the first time the person signs in.
  if (legacy) {
    await prisma.user.update({ where: { id: user.id }, data: { password: await hashPassword(p.data.password) } });
  }
  clearLimit(acctKey);

  const role = (["ADMIN", "MANAGER", "CASHIER"].includes(user.role) ? user.role : "CASHIER") as Role;
  const token = await createSessionToken({ uid: user.id, email: user.email, name: user.name || user.email, role });
  const res = NextResponse.json({ user: { name: user.name || user.email, email: user.email, role } });
  res.cookies.set(SESSION_COOKIE, token, sessionCookieOptions());
  return res;
}
