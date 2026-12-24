/**
 * Request a quote form. The API requires a configured server-side webhook;
 * no direct email is sent.
 */
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import FormMessage from "@/components/islands/FormMessage";
import { useFormSubmission } from "@/hooks/use-form-submission";

const services = [
  "Architectural design", "Interior design", "Urban planning",
  "3D rendering & visualization", "Construction documentation",
  "Feasibility studies", "Project management", "Sustainable design",
  "Building renovation", "Custom home design", "Retail space design",
  "Furniture & fixture selection", "Exterior design", "Decoration", "Painting",
];

const locations = ["New York, NY", "Los Angeles, CA", "San Francisco, CA", "Ottawa, ON", "Amsterdam, NL", "London, UK", "Another location"];

function toFields(data: FormData) {
  return {
    ...Object.fromEntries(data),
    Name: [data.get("First Name"), data.get("Last Name")].filter(Boolean).join(" ").trim(),
  };
}

export default function QuoteForm() {
  const { status, handleSubmit } = useFormSubmission("/api/quote", toFields);

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg bg-neutral-200 p-8">
        <p className="text-xl font-medium text-neutral-800">Thank you. We have your request.</p>
        <p className="mt-3 text-base text-neutral-600">We will review the details and contact you to talk through the next steps.</p>
      </div>
    );
  }

  const fieldClass = "h-12 w-full rounded-lg border border-neutral-300 bg-neutral-100 px-5 text-base text-neutral-800 placeholder:text-neutral-500 focus:border-brand-primary focus:outline-none";
  const selectClass = "data-[size=default]:h-12 w-full rounded-lg border-neutral-300 bg-neutral-100 px-5 text-base";

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      <input name="website" type="text" autoComplete="off" tabIndex={-1} aria-hidden="true" className="sr-only" />
      <div className="space-y-2">
        <Label htmlFor="Quote-First-Name">First name</Label>
        <Input id="Quote-First-Name" name="First Name" required maxLength={256} autoComplete="given-name" placeholder="Your first name" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Quote-Last-Name">Last name</Label>
        <Input id="Quote-Last-Name" name="Last Name" required maxLength={256} autoComplete="family-name" placeholder="Your last name" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Quote-Email">Email address</Label>
        <Input id="Quote-Email" name="Email" type="email" required maxLength={256} autoComplete="email" placeholder="you@example.com" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Quote-Phone">Phone number</Label>
        <Input id="Quote-Phone" name="Phone" type="tel" required maxLength={256} autoComplete="tel" placeholder="(212) 555-0100" className={fieldClass} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="Quote-Location">Location</Label>
        <Select name="Location">
          <SelectTrigger id="Quote-Location" className={selectClass}>
            <SelectValue placeholder="Select one" />
          </SelectTrigger>
          <SelectContent>
            {locations.map((location) => <SelectItem key={location} value={location}>{location}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="Quote-Service">Service</Label>
        <Select name="Service">
          <SelectTrigger id="Quote-Service" className={selectClass}>
            <SelectValue placeholder="Select one" />
          </SelectTrigger>
          <SelectContent>
            {services.map((service) => <SelectItem key={service} value={service}>{service}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="Quote-Company">Company</Label>
        <Input id="Quote-Company" name="Company" required maxLength={256} autoComplete="organization" placeholder="Company or household" className={fieldClass} />
      </div>
      <div className="sm:col-span-2">
        <Button type="submit" variant="brand" size="cta" disabled={status === "submitting"}>
          {status === "submitting" ? "Please wait…" : "Request a quote"}
        </Button>
        <FormMessage notice status={status} error="Your quote request could not be sent. Please try again later." />
      </div>
    </form>
  );
}
