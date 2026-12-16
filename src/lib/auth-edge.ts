// Token verification only (no next/headers, no bcrypt) so the proxy can use it.
import { jwtVerify } from "jose";

export const SESSION_COOKIE = "lf_session";

export async function verifySessionToken(token?: string | null) {
  const s = process.env.SESSION_SECRET;
  if (!token || !s || s.length < 32) return null;
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(s), { algorithms: ["HS256"] });
    return typeof payload.uid === "number" ? payload : null;
  } catch {
    return null;
  }
}
