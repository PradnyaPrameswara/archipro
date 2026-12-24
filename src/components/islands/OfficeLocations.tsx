/** Office tabs: a list of cities beside a photograph of each office. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Office {
  value: string;
  label: string;
  photo: ResponsiveImage;
}

export default function OfficeLocations({ offices }: { offices: Office[] }) {
  return (
    <Tabs
      defaultValue={offices[0]?.value}
      orientation="vertical"
      className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(240px,0.65fr)] lg:gap-12"
    >
      <TabsList variant="stack" aria-label="Office locations" className="lg:order-2">
        {offices.map((office) => (
          <TabsTrigger key={office.value} value={office.value} variant="stack" className="py-3 font-heading text-xl font-semibold text-neutral-500 data-[selected]:text-neutral-800 sm:text-2xl">
            {office.label}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0 lg:order-1">
        {offices.map((office) => (
          <TabsContent key={office.value} value={office.value}>
            <img {...office.photo} alt={"Archipro office in " + office.label} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" />
          </TabsContent>
        ))}
      </div>
    </Tabs>
  );
}
