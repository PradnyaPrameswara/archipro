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
      className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12"
    >
      <TabsList variant="stack" aria-label="Architecture service categories" className="justify-center">
        {services.map((service) => (
          <TabsTrigger variant="stack" key={service.value} value={service.value} className="group flex-col items-stretch py-6 hover:bg-brand-secondary-200 data-[selected]:bg-brand-secondary-200 px-4 sm:px-6">
            <span className="flex items-center justify-between gap-4">
              <span className="font-heading text-2xl leading-tight font-semibold tracking-tightest text-neutral-800 sm:text-3xl">{service.title}</span>
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-neutral-800 text-xl text-neutral-800">+</span>
            </span>
            <span className="mt-4 hidden max-w-xs text-sm leading-copy font-normal text-neutral-600 group-data-[selected]:block">{description}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0">
        {services.map((service) => (
          <TabsContent key={service.value} value={service.value}>
            <img {...service.photo} alt={service.title} loading="lazy" decoding="async" className="h-98 w-full rounded-lg bg-neutral-200 object-cover sm:h-136" />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
