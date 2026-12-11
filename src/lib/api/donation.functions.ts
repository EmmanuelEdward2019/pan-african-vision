import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { z } from "zod";

import { initializeTransaction, verifyTransaction } from "../paystack.server";

export const MIN_DONATION_NGN = 100;

// Starts a Paystack checkout and returns the URL to send the donor to.
export const startDonation = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email(),
      amount: z.number().int().min(MIN_DONATION_NGN).max(100_000_000),
    }),
  )
  .handler(async ({ data }) => {
    const origin = process.env.SITE_URL?.replace(/\/$/, "") ?? new URL(getRequestUrl()).origin;
    try {
      const tx = await initializeTransaction({
        email: data.email,
        amountKobo: data.amount * 100,
        callbackUrl: `${origin}/donate`,
        metadata: {
          donor_name: data.name,
          custom_fields: [
            { display_name: "Donor Name", variable_name: "donor_name", value: data.name },
          ],
        },
      });
      return { ok: true as const, authorizationUrl: tx.authorization_url };
    } catch (error) {
      console.error("Paystack initialize failed:", error);
      return { ok: false as const, message: "We couldn't start the payment. Please try again." };
    }
  });

// Confirms with Paystack (server-side) that a payment actually succeeded.
export const confirmDonation = createServerFn({ method: "POST" })
  .inputValidator(z.object({ reference: z.string().min(1).max(200) }))
  .handler(async ({ data }) => {
    try {
      const tx = await verifyTransaction(data.reference);
      if (tx.status !== "success") {
        return { ok: false as const, message: "This payment was not completed." };
      }
      const meta = typeof tx.metadata === "object" && tx.metadata ? tx.metadata : {};
      return {
        ok: true as const,
        reference: tx.reference,
        amount: tx.amount / 100,
        currency: tx.currency,
        email: tx.customer.email,
        name: meta.donor_name ?? "",
        paidAt: tx.paid_at ?? new Date().toISOString(),
      };
    } catch (error) {
      console.error("Paystack verify failed:", error);
      return { ok: false as const, message: "We couldn't confirm this payment." };
    }
  });
