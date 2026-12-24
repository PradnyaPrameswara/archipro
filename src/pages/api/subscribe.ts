/**
 * POST /api/subscribe: validates the email and forwards it to the configured
 * webhook.
 */
import type { APIRoute } from "astro";
import { z } from "astro/zod";

import { EMAIL_RE, badRequest, methodNotAllowed, ok, parseJson } from "@/server/form-request";
import { deliverForm } from "@/server/form-delivery";

const subscribeSchema = z.object({
  email: z.string().trim().max(256).regex(EMAIL_RE, "A valid email is required"),
  website: z.string().trim().max(256).default(""),
});

/**
 * Server-rendered: prerendered (static) endpoints cannot receive POST —
 * Astro's router answers 400 before the handler runs. Requires an SSR
 * adapter at build time (or swap the fetch URL for a form backend).
 */
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const body = await parseJson(request, subscribeSchema);

  if (!body) return badRequest("A valid email is required");

  const { website, ...fields } = body;

  if (website) return ok();

  return deliverForm("subscribe", fields);
};

export const GET: APIRoute = () => methodNotAllowed();
