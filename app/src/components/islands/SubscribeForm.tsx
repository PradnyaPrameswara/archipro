/**
 * SubscribeForm — footer newsletter form (guide 2.6).
 * Source: reference/components/form-footer.html ("Footer Form").
 * Webflow `w-form-done`/`w-form-fail` blocks → React state set in onSubmit.
 * Posts to the SSR endpoint, which requires a configured downstream receiver.
 */
import { useState, type SubmitEvent } from "react";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface SubscribeFormProps {
  variant?: "footer" | "hero" | "newsletter";
}

export default function SubscribeForm({ variant = "footer" }: SubscribeFormProps) {
  const [status, setStatus] = useState<Status>("idle");

  const hero = variant === "hero";

  const newsletter = variant === "newsletter";

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const email = formData.get("Email");
    const website = formData.get("website");
    setStatus("submitting");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex items-center gap-3 rounded-2xl bg-neutral-700 p-5" role="status">
        <Check className="size-5 text-brand-secondary-500" aria-hidden />
        <p className="text-sm font-medium text-neutral-100">Your subscription request was accepted for processing.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <input name="website" type="text" autoComplete="off" tabIndex={-1} aria-hidden="true" className="sr-only" />
      <div className={hero ? "flex flex-col items-start gap-3 sm:relative sm:flex-row sm:items-center" : "relative flex items-center"}>
        <Input
          type="email"
          name="Email"
          required
          maxLength={256}
          placeholder="Enter your email"
          aria-label="Email address"
          className={cn(
            "h-14 rounded-full border-neutral-100 bg-neutral-100 pr-32 pl-6 text-neutral-800 placeholder:text-neutral-500 md:text-base",
            newsletter && "border-neutral-300",
            hero && "h-12 px-5 sm:h-14 sm:pr-40",
          )}
        />
        <Button
          type="submit"
          variant="brand"
          size="pill-sm"
          disabled={status === "submitting"}
          className={hero ? "sm:absolute sm:right-1.5" : "absolute right-1.5"}
        >
          {status === "submitting" ? "Please wait..." : hero ? "Get in touch" : "Subscribe"}
        </Button>
      </div>
      {status === "error" && (
        <p className="mt-3 text-sm text-system-red" role="alert">
          Your subscription request could not be sent. Please try again later.
        </p>
      )}
    </form>
  );
}
