import { createHash, timingSafeEqual } from "node:crypto";
import process from "node:process";

// ADMIN_TOKEN is set in Vercel env vars and never shipped to the browser.
export function isServerAdminToken(token: string): boolean {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || !token) return false;
  // Hash both sides so lengths match for a constant-time comparison.
  const a = createHash("sha256").update(token).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}
