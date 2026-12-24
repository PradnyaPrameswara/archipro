/** Line under a form: why it was not sent, or that this build cannot send it. */
import { formsDisabled, type useFormSubmission } from "@/hooks/use-form-submission";

interface FormMessageProps {
  status: ReturnType<typeof useFormSubmission>["status"];
  error: string;
  /** Say before the visitor starts typing that nothing will be sent */
  notice?: boolean;
}

export default function FormMessage({ status, error, notice = false }: FormMessageProps) {
  if (status === "error") {
    return <p className="mt-3 text-sm text-system-red" role="alert">{error}</p>;
  }

  if (status === "preview") {
    return (
      <p className="mt-3 rounded-lg bg-neutral-200 px-4 py-3 text-sm text-neutral-800" role="status">
        This is a preview of the site, so nothing was sent or stored.
      </p>
    );
  }

  if (!notice || !formsDisabled) return null;

  return <p className="mt-3 text-sm text-neutral-600">Preview site: this form does not send messages yet.</p>;
}
