/**
 * Reusable UI SDK tabs with process labels, image panels and accordion-style
 * bodies. UI SDK manages the selection; no React effects.
 */
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { withBase } from "@/lib/url";

export interface TabItem {
  value: string;
  label: string;
  content: string;
  image: string;
}

export default function SiteTabs({ items }: { items: TabItem[] }) {
  return (
    <Tabs defaultValue={items[0]?.value} className="w-full">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] lg:gap-[102px]">
        <div className="min-w-0 lg:order-1">
          {items.map((item) => (
            <TabsContent key={item.value} value={item.value} className="mt-0">
              <img
                src={withBase(item.image)}
                alt={"Project process: " + item.label}
                width={1292}
                height={1196}
                loading="lazy"
                className="aspect-[1292/1196] w-full rounded-3xl object-cover"
              />
            </TabsContent>
          ))}
        </div>
        <div className="lg:order-2">
          <TabsList variant="line" className="flex h-auto group-data-horizontal/tabs:h-auto w-full flex-col items-stretch gap-0 bg-transparent p-0">
            {items.map((item) => (
              <TabsTrigger
                key={item.value}
                value={item.value}
                className="group after:hidden w-full justify-start rounded-none border-0 border-b border-neutral-300 bg-transparent p-0 py-6 shadow-none h-auto text-left text-2xl font-medium whitespace-normal tracking-tightest text-neutral-500 data-[selected]:text-neutral-800 sm:text-3xl"
              >
                <span className="block w-full">
                  <span className="flex items-center justify-between gap-4">
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-neutral-100 text-xl leading-none text-neutral-800 group-data-[selected]:bg-neutral-800 group-data-[selected]:text-neutral-100">
                      <span className="group-data-[selected]:hidden">+</span>
                      <span className="hidden group-data-[selected]:inline">−</span>
                    </span>
                  </span>
                  <span className="hidden max-w-[300px] pt-4 text-base leading-[1.55] font-normal tracking-normal text-neutral-600 group-data-[selected]:block">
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
