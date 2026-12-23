/** Testimonial tabs: one client name per tab, each with a photograph and quote. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Testimonial {
  value: string;
  author: string;
  city: string;
  quote: string;
  photo: ResponsiveImage;
}

export default function TestimonialTabs({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Tabs defaultValue={testimonials[0]?.value} className="gap-5">
      <TabsList variant="tiles" aria-label="Client testimonials" className="grid grid-cols-2 sm:grid-cols-4">
        {testimonials.map((item) => (
          <TabsTrigger variant="tiles" key={item.value} value={item.value}>{item.author}</TabsTrigger>
        ))}
      </TabsList>
      {testimonials.map((item) => (
        <TabsContent key={item.value} value={item.value} className="relative h-100 flex-none overflow-hidden rounded-lg bg-neutral-800 sm:h-125 lg:h-148">
          <img {...item.photo} alt={`Archipro project for ${item.author}`} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-neutral-800/90 via-neutral-800/20 to-transparent" />
          <div className="absolute bottom-8 left-6 z-10 max-w-prose pr-6 sm:bottom-12 sm:left-12">
            <p className="mb-5 text-2xl leading-tight font-medium tracking-tightest text-neutral-100 sm:text-4xl">{item.quote}</p>
            <p className="text-sm text-neutral-100 sm:text-base">{item.author} · {item.city}</p>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
