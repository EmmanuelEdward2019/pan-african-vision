import { createServerFn } from "@tanstack/react-start";
import { getRequestUrl } from "@tanstack/react-start/server";
import { z } from "zod";

import { getSiteUrl, processDonation } from "../donations.server";
import { initializeTransaction } from "../paystack.server";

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
    const origin = getSiteUrl(new URL(getRequestUrl()).origin);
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

// Called when Paystack redirects the donor back. Verifies server-side and
// records the donation (the webhook does the same; both are idempotent).
export const confirmDonation = createServerFn({ method: "POST" })
  .inputValidator(z.object({ reference: z.string().min(1).max(200) }))
  .handler(async ({ data }) => {
    try {
      const result = await processDonation(data.reference, "callback");
      if (!result.ok) {
        return { ok: false as const, message: "This payment was not completed." };
      }
      return { ok: true as const, amount: result.donation.amount, email: result.donation.email };
    } catch (error) {
      console.error("Donation confirmation failed:", error);
      return { ok: false as const, message: "We couldn't confirm this payment." };
    }
  });
