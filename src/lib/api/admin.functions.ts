import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { isServerAdminToken } from "../admin-auth.server";
import { listDonations, listSubmissions } from "../db.server";

const tokenInput = z.object({ token: z.string().min(1).max(500) });

// Checks a token against the server-held ADMIN_TOKEN env var.
export const verifyAdminToken = createServerFn({ method: "POST" })
  .inputValidator(tokenInput)
  .handler(async ({ data }) => ({ valid: isServerAdminToken(data.token, { logFailure: true }) }));

// Donation records from the database. Only for the server admin token.
export const getAdminDonations = createServerFn({ method: "POST" })
  .inputValidator(tokenInput)
  .handler(async ({ data }) => {
    if (!isServerAdminToken(data.token)) {
      return { ok: false as const, reason: "unauthorized" as const };
    }
    try {
      return { ok: true as const, donations: await listDonations() };
    } catch (error) {
      console.error("Loading donations failed:", error);
      return { ok: false as const, reason: "error" as const };
    }
  });

// Contact, volunteer and membership submissions. Only for the server admin token.
export const getAdminSubmissions = createServerFn({ method: "POST" })
  .inputValidator(tokenInput)
  .handler(async ({ data }) => {
    if (!isServerAdminToken(data.token)) {
      return { ok: false as const, reason: "unauthorized" as const };
    }
    try {
      return { ok: true as const, submissions: await listSubmissions() };
    } catch (error) {
      console.error("Loading submissions failed:", error);
      return { ok: false as const, reason: "error" as const };
    }
  });
