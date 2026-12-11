import { isServerAdminToken } from "./admin-auth.server";

// Shared wrapper for admin server functions: checks the token and turns
// failures into { ok: false, error } results the dashboard can show.

export class Unauthorized extends Error {}

export function requireAdmin(token: string) {
  if (!isServerAdminToken(token)) throw new Unauthorized("Unauthorized");
}

export async function runAdmin<T>(fn: () => Promise<T>) {
  try {
    return { ok: true as const, data: await fn() };
  } catch (error) {
    if (error instanceof Unauthorized) return { ok: false as const, error: "unauthorized" };
    console.error("Admin request failed:", error);
    return { ok: false as const, error: error instanceof Error ? error.message : "Request failed" };
  }
}
