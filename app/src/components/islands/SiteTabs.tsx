/**
 * Reusable UI SDK tabs with process labels, image panels and accordion-style
 * bodies. UI SDK manages the selection; no React effects.
 */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

export interface TabItem {
  value: string;
  label: string;
  content: string;
  photo: ResponsiveImage;
}

export default function SiteTabs({ items }: { items: TabItem[] }) {
  return (
    <Tabs defaultValue={items[0]?.value} orientation="vertical" className="w-full">
      <div className="grid w-full gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] lg:gap-[102px]">
        <div className="min-w-0 lg:order-1">
          {items.map((item) => (
            <TabsContent key={item.value} value={item.value} className="mt-0">
              <img
                {...item.photo}
                alt={"Project process: " + item.label}
                loading="lazy"
                decoding="async"
                className="aspect-[1292/1196] w-full rounded-lg object-cover"
              />
            </TabsContent>
          ))}
        </div>
        <div className="lg:order-2">
          <TabsList variant="stack" aria-label="Project stages">
            {items.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                variant="stack"
                className="group py-6 font-heading text-2xl font-semibold tracking-tightest text-neutral-500 data-[selected]:text-neutral-800 sm:text-3xl"
              >
                <span className="block w-full">
                  <span className="flex items-center justify-between gap-4">
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xl leading-none text-neutral-800 group-data-[selected]:bg-neutral-800 group-data-[selected]:text-neutral-100">
                      <span className="group-data-[selected]:hidden">+</span>
                      <span className="hidden group-data-[selected]:inline">−</span>
                    </span>
                  </span>
                  <span className="hidden max-w-[300px] pt-4 font-sans text-base leading-copy font-normal tracking-normal text-neutral-600 group-data-[selected]:block">
                    {item.content}
                  </span>
                </span>
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </div>
    </Tabs>
  );
}
