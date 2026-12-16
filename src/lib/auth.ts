import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export const SESSION_COOKIE = "lf_session";
export const ROLES = ["ADMIN", "MANAGER", "CASHIER"] as const;
export type Role = (typeof ROLES)[number];
export type Session = { uid: number; email: string; name: string; role: Role };

const MAX_AGE = 60 * 60 * 12; // 12 hours

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) {
    throw new Error("SESSION_SECRET must be set to a random string of at least 32 characters.");
  }
  return new TextEncoder().encode(s);
}

export const isHash = (p: string) => /^\$2[aby]\$\d{2}\$/.test(p);
export const hashPassword = (plain: string) => bcrypt.hash(plain, 11);

/** Compares a password; supports legacy plain-text rows so they can be upgraded on next login. */
export async function checkPassword(plain: string, stored: string) {
  if (isHash(stored)) return { ok: await bcrypt.compare(plain, stored), legacy: false };
  return { ok: stored === plain, legacy: true };
}

export async function createSessionToken(s: Session) {
  return new SignJWT({ ...s })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(secret());
}

export async function verifySessionToken(token?: string | null): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { algorithms: ["HS256"] });
    const role = payload.role as Role;
    if (!ROLES.includes(role) || typeof payload.uid !== "number") return null;
    return { uid: payload.uid, email: String(payload.email), name: String(payload.name ?? ""), role };
  } catch {
    return null;
  }
}

export function sessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE,
  };
}

export async function getSession() {
  const jar = await cookies();
  return verifySessionToken(jar.get(SESSION_COOKIE)?.value);
}

/** For API routes: returns the session, or a ready-made error response. */
export async function requireRole(...allowed: Role[]): Promise<{ session: Session } | { error: NextResponse }> {
  const session = await getSession();
  if (!session) return { error: NextResponse.json({ error: "Please sign in." }, { status: 401 }) };
  if (!allowed.includes(session.role)) {
    return { error: NextResponse.json({ error: "You do not have permission to do that." }, { status: 403 }) };
  }
  return { session };
}
