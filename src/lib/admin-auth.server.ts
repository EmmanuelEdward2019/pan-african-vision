import { createHash, timingSafeEqual } from "node:crypto";
import process from "node:process";

// ADMIN_TOKEN is set in Vercel env vars and never shipped to the browser.

/** Strips whitespace/newlines and wrapping quotes that sneak in via copy-paste. */
function normalize(value: string) {
  return value.trim().replace(/^(["'`])(.*)\1$/s, "$2").trim();
}

function digest(value: string) {
  return createHash("sha256").update(value).digest();
}

export function isServerAdminToken(token: string, opts: { logFailure?: boolean } = {}): boolean {
  const raw = process.env.ADMIN_TOKEN;
  if (!raw) {
    if (opts.logFailure) console.warn("Admin sign-in failed: ADMIN_TOKEN is not set for this deployment");
    return false;
  }
  const expected = normalize(raw);
  const given = normalize(token);
  if (!expected || !given) return false;

  // Hash both sides so lengths match for a constant-time comparison.
  const ok = timingSafeEqual(digest(given), digest(expected));
  if (!ok && opts.logFailure) {
    // Diagnostics only — never log the values themselves.
    console.warn("Admin sign-in failed: token mismatch", {
      lengthsMatch: given.length === expected.length,
      caseInsensitiveMatch: given.toLowerCase() === expected.toLowerCase(),
      envValueHadExtraCharacters: raw !== expected,
    });
  }
  return ok;
}
