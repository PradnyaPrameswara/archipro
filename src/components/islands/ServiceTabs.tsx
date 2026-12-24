/** Service tabs: a list of services beside one photograph per service. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Service {
  value: string;
  title: string;
  photo: ResponsiveImage;
}

export default function ServiceTabs({ services, description }: { services: Service[]; description: string }) {
  return (
    <Tabs
      defaultValue={services[0]?.value}
      orientation="vertical"
      className="grid items-stretch gap-5 lg:grid-cols-2"
    >
      <TabsList variant="stack" aria-label="Architecture service categories" className="justify-center rounded-lg bg-brand-secondary-200 p-5 lg:p-15">
        {services.map((service) => (
          <TabsTrigger variant="stack" key={service.value} value={service.value} className="group flex-col items-stretch py-4 last:border-b-0">
            <span className="flex items-center justify-between gap-4">
              <span className="font-heading text-heading font-semibold tracking-tightest text-neutral-600 group-data-[selected]:text-neutral-800">{service.title}</span>
              <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xl leading-none text-neutral-800 group-data-[selected]:bg-neutral-800 group-data-[selected]:text-neutral-100 lg:size-12">
                <span className="group-data-[selected]:hidden">+</span>
                <span className="hidden group-data-[selected]:inline">−</span>
              </span>
            </span>
            <span className="mt-1 hidden max-w-xs text-base leading-copy font-normal text-neutral-600 group-data-[selected]:block">{description}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0">
        {services.map((service) => (
          <TabsContent key={service.value} value={service.value}>
            <img {...service.photo} alt={service.title} loading="lazy" decoding="async" className="aspect-[580/544] w-full rounded-lg bg-neutral-200 object-cover" />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
