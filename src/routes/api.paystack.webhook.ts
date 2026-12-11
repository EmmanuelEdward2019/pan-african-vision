import { createFileRoute } from "@tanstack/react-router";

import { processDonation } from "@/lib/donations.server";
import { isValidWebhookSignature } from "@/lib/paystack.server";

// Paystack webhook: set https://www.panafricanwomenprojects.org/api/paystack/webhook
// as the Webhook URL in Paystack → Settings → API Keys & Webhooks.
export const Route = createFileRoute("/api/paystack/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawBody = await request.text();

        if (!isValidWebhookSignature(rawBody, request.headers.get("x-paystack-signature"))) {
          return new Response("Invalid signature", { status: 401 });
        }

        let event: { event?: string; data?: { reference?: string } };
        try {
          event = JSON.parse(rawBody);
        } catch {
          return new Response("Invalid JSON", { status: 400 });
        }

        if (event.event !== "charge.success" || !event.data?.reference) {
          // Acknowledge events we don't act on so Paystack stops retrying them.
          return new Response("Ignored", { status: 200 });
        }

        try {
          const result = await processDonation(event.data.reference, "webhook");
          if (!result.ok) console.warn("Webhook donation not recorded:", result.reason);
          return new Response("OK", { status: 200 });
        } catch (error) {
          // A 5xx makes Paystack retry later; recording is idempotent.
          console.error("Webhook processing failed:", error);
          return new Response("Processing failed", { status: 500 });
        }
      },
    },
  },
});
