import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";

import { handleContact, handleRegistration, type SubmitResult } from "../submissions.server";

// `website` is a hidden honeypot field: people never see it, bots fill it in.
const honeypot = z.string().max(500).optional();

const FAILED: SubmitResult = {
  ok: false,
  message: "Something went wrong sending your form. Please try again.",
};

export const submitContactForm = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(200),
      organization: z.string().trim().max(200).default(""),
      subject: z.string().trim().max(200).default(""),
      message: z.string().trim().min(2).max(5000),
      website: honeypot,
    }),
  )
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    try {
      const { website: _hp, ...fields } = data;
      return await handleContact(fields, getRequestIP({ xForwardedFor: true }));
    } catch (error) {
      console.error("Contact form failed:", error);
      return FAILED;
    }
  });

export const submitRegistrationForm = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      type: z.enum(["volunteer", "member"]),
      firstName: z.string().trim().min(2).max(60),
      lastName: z.string().trim().min(2).max(60),
      email: z.string().trim().email().max(200),
      phone: z.string().trim().min(5).max(40),
      region: z.string().trim().min(1).max(50),
      country: z.string().trim().min(2).max(80),
      interests: z.string().trim().max(1000).default(""),
      website: honeypot,
    }),
  )
  .handler(async ({ data }): Promise<SubmitResult> => {
    if (data.website) return { ok: true };
    try {
      const { website: _hp, ...fields } = data;
      return await handleRegistration(fields, getRequestIP({ xForwardedFor: true }));
    } catch (error) {
      console.error("Registration form failed:", error);
      return FAILED;
    }
  });
