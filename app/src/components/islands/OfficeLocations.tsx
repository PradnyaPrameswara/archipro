import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { withBase } from "@/lib/url";

const locations = [
  {
    value: "new-york",
    label: "New York, NY",
    image: withBase("/assets/img/new-york.webp"),
  },
  {
    value: "amsterdam",
    label: "Amsterdam, NL",
    image: withBase("/assets/img/amsterdam.webp"),
  },
  {
    value: "london",
    label: "London, UK",
    image: withBase("/assets/img/london.webp"),
  },
  {
    value: "san-francisco",
    label: "San Francisco, CA",
    image: withBase("/assets/img/ottawa.webp"),
  },
];

export default function OfficeLocations() {
  return (
    <Tabs defaultValue={locations[0].value} className="w-full">
      <div className="grid items-start gap-5 lg:grid-cols-[1fr_minmax(240px,0.65fr)] lg:gap-12">
        <TabsList className="flex h-auto group-data-horizontal/tabs:h-auto w-full flex-col items-stretch gap-5 bg-transparent p-0 lg:order-2">
          {locations.map((location) => (
            <TabsTrigger
              key={location.value}
              value={location.value}
              className="w-full justify-start border-0 bg-transparent p-0 text-left text-xl font-medium text-neutral-500 data-[selected]:text-neutral-800 sm:text-2xl"
            >
              {location.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="min-w-0 lg:order-1">
          {locations.map((location) => (
            <TabsContent key={location.value} value={location.value} className="mt-0">
              <img
                src={location.image}
                alt={"Archipro office in " + location.label}
                width={1000}
                height={750}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </TabsContent>
          ))}
        </div>
      </div>
    </Tabs>
  );
}
