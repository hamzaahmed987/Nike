import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

// Admin gate for /admin-panel, modelled on Vizara's separate admin site.
// The password lives only in the ADMIN_PASSWORD environment variable
// (set in Vercel). There is no default password in code.
export const ADMIN_COOKIE = "nike_admin";

function sessionToken(password: string) {
  return createHash("sha256").update(`nike-admin:${password}`).digest("hex");
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !candidate) return false;
  const a = Buffer.from(sessionToken(candidate));
  const b = Buffer.from(sessionToken(expected));
  return a.length === b.length && timingSafeEqual(a, b);
}

export function adminCookieValue() {
  const password = process.env.ADMIN_PASSWORD;
  return password ? sessionToken(password) : "";
}

export async function isAdmin() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return false;
  const store = await cookies();
  return store.get(ADMIN_COOKIE)?.value === sessionToken(password);
}
