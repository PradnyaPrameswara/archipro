/** Office tabs laid over a photograph, with the contact details of each office. */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Office {
  id: string;
  city: string;
  name: string;
  email: string;
  phone: string;
  phoneHref: string;
  photo: ResponsiveImage;
}

export default function ContactOfficeTabs({ offices }: { offices: Office[] }) {
  return (
    <Tabs defaultValue={offices[0]?.id} className="relative w-full">
      {offices.map((office) => (
        <TabsContent
          key={office.id}
          value={office.id}
          className="relative min-h-85 overflow-hidden rounded-lg bg-neutral-700 md:min-h-[484px]"
        >
          <img
            {...office.photo}
            alt={"Archipro office in " + office.name}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-neutral-800/70 to-transparent" />
          <div className="relative z-10 max-w-[330px] p-6 text-neutral-100 sm:p-10">
            <p className="mb-4 font-heading text-heading font-semibold">{office.name}</p>
            <p className="text-base text-neutral-200">Email address</p>
            <a href={"mailto:" + office.email} className="mb-4 block text-base font-medium underline-offset-2 hover:underline">{office.email}</a>
            <p className="text-base text-neutral-200">Phone number</p>
            <a href={office.phoneHref} className="text-base font-medium underline-offset-2 hover:underline">{office.phone}</a>
          </div>
        </TabsContent>
      ))}
      <TabsList variant="overlay" aria-label="Offices" className="relative z-20 mx-auto -mt-16 mb-5 max-w-[calc(100%-24px)] sm:-mt-18">
        {offices.map((office) => (
          <TabsTrigger
            key={office.id}
            value={office.id}
            variant="overlay"
          >
            {office.city}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
