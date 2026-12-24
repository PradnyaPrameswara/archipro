/** Office tabs: a list of cities beside a photograph of each office. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Office {
  value: string;
  label: string;
  photo: ResponsiveImage;
}

export default function OfficeLocations({ offices, description }: { offices: Office[]; description: string }) {
  return (
    <Tabs
      defaultValue={offices[0]?.value}
      orientation="vertical"
      className="grid items-start gap-7 lg:grid-cols-[minmax(0,701fr)_minmax(0,420fr)] lg:gap-15"
    >
      <TabsList variant="stack" aria-label="Office locations" className="lg:order-2">
        {offices.map((office) => (
          <TabsTrigger key={office.value} value={office.value} variant="stack" className="group flex-col py-4 first:pt-0 lg:py-7">
            <span className="font-heading text-subtitle font-semibold tracking-tightest text-neutral-500 group-data-[selected]:text-neutral-800">{office.label}</span>
            <span className="mt-1 hidden max-w-[350px] text-base leading-copy font-normal text-neutral-600 group-data-[selected]:block">{description}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0 lg:order-1">
        {offices.map((office) => (
          <TabsContent key={office.value} value={office.value}>
            <img {...office.photo} alt={"Archipro office in " + office.label} loading="lazy" decoding="async" className="aspect-[1062/699] w-full rounded-lg object-cover" />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
