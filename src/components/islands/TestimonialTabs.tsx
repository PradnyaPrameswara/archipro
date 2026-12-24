/** Testimonials over full-width photographs, with one tab per client. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Testimonial {
  value: string;
  /** Project name, shown on the tab */
  project: string;
  author: string;
  quote: string;
  photo: ResponsiveImage;
}

export default function TestimonialTabs({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Tabs defaultValue={testimonials[0]?.value} className="relative gap-0">
      {testimonials.map((item) => (
        <TabsContent key={item.value} value={item.value} className="relative h-104 flex-none overflow-hidden bg-neutral-800 md:h-130 lg:h-[678px]">
          <img {...item.photo} alt={item.project} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-neutral-800/80 via-neutral-800/25 to-transparent" />
          <div className="relative mx-auto max-w-page px-gutter pt-8 lg:pt-18">
            <p className="mb-2 max-w-[580px] font-heading text-subtitle font-semibold tracking-tightest text-neutral-100">{item.quote}</p>
            <p className="text-base font-medium text-neutral-100">{item.author}</p>
          </div>
        </TabsContent>
      ))}
      <TabsList variant="overlay" aria-label="Client testimonials" className="absolute inset-x-gutter bottom-5 z-10 mx-auto max-sm:grid max-sm:w-full max-sm:grid-cols-2 md:bottom-10">
        {testimonials.map((item) => (
          <TabsTrigger variant="overlay" key={item.value} value={item.value}>{item.project}</TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
