import { useState, type SubmitEvent } from "react";

import { withBase } from "@/lib/url";

type SubmissionStatus = "idle" | "submitting" | "success" | "error" | "preview";

type FormFields = Record<string, FormDataEntryValue | null>;

/** Set by the GitHub Pages build, whose host cannot receive form posts. */
export const formsDisabled = import.meta.env.PUBLIC_FORMS_DISABLED === "true";

/**
 * Submission state for the /api/* forms. Fields stay mounted on failure, so a
 * visitor keeps their input; that is why this uses `onSubmit` and not a React
 * form action, which resets uncontrolled fields after every run.
 */
export function useFormSubmission(endpoint: string, toFields: (data: FormData) => FormFields) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (formsDisabled) {
      setStatus("preview");

      return;
    }

    const body = JSON.stringify(toFields(new FormData(event.currentTarget)));

    setStatus("submitting");

    try {
      const response = await fetch(withBase(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
      });

      setStatus(response.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  }

  return { status, handleSubmit };
}
