/**
 * ContactForm: shared by the three contact pages. Posts to /api/contact and
 * swaps to a success or error message in place.
 */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import FormMessage from "@/components/islands/FormMessage";
import { useFormSubmission } from "@/hooks/use-form-submission";

const services = [
  "Architectural design",
  "Interior design",
  "Exterior design",
  "Building renovation",
  "Custom home design",
  "3D rendering & visualization",
  "Urban planning",
  "Project management",
];

function toFields(data: FormData) {
  const fields = Object.fromEntries(data);

  // The v2 layout asks for one full name; the API takes the two parts.
  if (!data.has("Full Name")) return fields;

  const [firstName = "", ...lastName] = String(fields["Full Name"]).trim().split(/\s+/);

  delete fields["Full Name"];

  return { ...fields, "First Name": firstName, "Last Name": lastName.join(" ") };
}

export default function ContactForm({ variant = "v1" }: { variant?: "v1" | "v2" }) {
  const { status, handleSubmit } = useFormSubmission("/api/contact", toFields);

  if (status === "success") {
    return (
      <div className="rounded-lg bg-neutral-200 p-8 text-center" role="status">
        <p className="text-lg font-medium text-neutral-800">Thank you. We have your message and will get back to you.</p>
      </div>
    );
  }

  const fieldClass =
    "h-12 w-full rounded-lg border border-neutral-300 bg-neutral-100 px-5 text-base text-neutral-800 placeholder:text-neutral-500 focus:border-brand-primary focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <input name="website" type="text" autoComplete="off" tabIndex={-1} aria-hidden="true" className="sr-only" />
      {variant === "v2" ? (
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="Full-Name">Full name</Label>
          <Input id="Full-Name" name="Full Name" required maxLength={256} autoComplete="name" placeholder="Your full name" className={fieldClass} />
        </div>
      ) : (
        <>
          <div className="space-y-2">
            <Label htmlFor="First-Name">First name</Label>
            <Input id="First-Name" name="First Name" required maxLength={256} autoComplete="given-name" placeholder="Your first name" className={fieldClass} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="Last-Name">Last name</Label>
            <Input id="Last-Name" name="Last Name" required maxLength={256} autoComplete="family-name" placeholder="Your last name" className={fieldClass} />
          </div>
        </>
      )}
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="Contact-Email">Email address</Label>
        <Input id="Contact-Email" name="Email" type="email" required maxLength={256} autoComplete="email" placeholder="you@example.com" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Phone">Phone number</Label>
        <Input id="Phone" name="Phone" type="tel" maxLength={256} autoComplete="tel" placeholder="(212) 555-0100" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Service">Service</Label>
        <Select name="Service">
          <SelectTrigger id="Service" className="w-full data-[size=default]:h-12 rounded-lg border-neutral-300 bg-neutral-100 px-5 text-base">
            <SelectValue placeholder="Select one" />
          </SelectTrigger>
          <SelectContent>
            {services.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="Message">Message</Label>
        <Textarea id="Message" name="Message" required maxLength={5000} placeholder="Tell us about your project, the location and your timeline" className="min-h-32 w-full rounded-lg border border-neutral-300 bg-neutral-100 px-5 py-4 text-base text-neutral-800 placeholder:text-neutral-500 focus:border-brand-primary focus:outline-none" />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="brand" size="cta" disabled={status === "submitting"}>
          {status === "submitting" ? "Please wait…" : "Send message"}
        </Button>
        <FormMessage notice status={status} error="Your message could not be sent. Please try again later." />
      </div>
    </form>
  );
}
