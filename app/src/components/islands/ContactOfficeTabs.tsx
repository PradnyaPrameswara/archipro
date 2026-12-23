import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { withBase } from "@/lib/url";

const offices = [
  {
    id: "new-york", city: "New York", name: "New York, NY",
    email: "newyork@archipro.com", phone: "(456) 789 - 123",
    image: withBase("/assets/img/new-york-ny-thumbnail.webp"),
  },
  {
    id: "ottawa", city: "Ottawa", name: "Ottawa, CA",
    email: "ottawa@archipro.com", phone: "(456) 789 - 123",
    image: withBase("/assets/img/ottawa-ca-thumbnail.webp"),
  },
  {
    id: "amsterdam", city: "Amsterdam", name: "Amsterdam, NL",
    email: "amsterdam@archipro.com", phone: "(456) 789 - 123",
    image: withBase("/assets/img/amsterdam-nl-thumbnail.webp"),
  },
  {
    id: "london", city: "London", name: "London, UK",
    email: "london@archipro.com", phone: "(456) 789 - 123",
    image: withBase("/assets/img/london-uk-thumbnail.webp"),
  },
];

export default function ContactOfficeTabs() {
  return (
    <Tabs defaultValue="new-york" className="relative w-full">
      {offices.map((office) => (
        <TabsContent
          key={office.id}
          value={office.id}
          className="relative mt-0 min-h-[320px] overflow-hidden rounded-3xl bg-neutral-700 sm:min-h-[480px]"
        >
          <img
            src={office.image}
            width={1228}
            height={630}
            alt={"Archipro office in " + office.name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-neutral-800/70 to-transparent" />
          <div className="relative z-10 max-w-[330px] p-6 text-neutral-100 sm:p-10">
            <p className="mb-5 text-2xl font-medium">{office.name}</p>
            <p className="text-sm text-neutral-200">Email address</p>
            <a href={"mailto:" + office.email} className="mb-4 block text-sm font-medium underline-offset-2 hover:underline">{office.email}</a>
            <p className="text-sm text-neutral-200">Phone number</p>
            <a href="tel:+1456789123" className="text-sm font-medium underline-offset-2 hover:underline">{office.phone}</a>
          </div>
        </TabsContent>
      ))}
      <TabsList className="relative z-20 mx-auto -mt-[64px] mb-5 flex h-auto group-data-horizontal/tabs:h-auto w-fit max-w-[calc(100%-24px)] flex-wrap gap-1 rounded-sm bg-neutral-800/60 p-1.5 backdrop-blur-sm sm:-mt-[72px]">
        {offices.map((office) => (
          <TabsTrigger
            key={office.id}
            value={office.id}
            className="flex-none rounded-sm px-3 py-2 text-xs font-medium text-neutral-100 data-[selected]:bg-neutral-100 data-[selected]:text-neutral-800 sm:px-5 sm:text-sm"
          >
            {office.city}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
