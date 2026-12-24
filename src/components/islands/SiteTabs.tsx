/**
 * Project stages in tabs: a list with accordion-style bodies beside one
 * photograph per stage.
 */
import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

export interface TabItem {
  value: string;
  label: string;
  content: string;
  photo: ResponsiveImage;
}

interface SiteTabsProps {
  items: TabItem[];
  /** Call to action rendered by Astro */
  children?: ReactNode;
}

export default function SiteTabs({ items, children }: SiteTabsProps) {
  return (
    <Tabs
      defaultValue={items[0]?.value}
      orientation="vertical"
      className="grid w-full gap-7 lg:grid-cols-[minmax(0,653fr)_minmax(0,425fr)] lg:grid-rows-[1fr_auto] lg:gap-x-[102px]"
    >
      <TabsList variant="stack" aria-label="Project stages" className="lg:col-start-2 lg:row-start-1">
        {items.map((item) => (
          <TabsTrigger key={item.value} value={item.value} variant="stack" className="group py-5 first:pt-0 lg:py-8">
            <span className="block w-full">
              <span className="flex items-center justify-between gap-4">
                <span className="font-heading text-heading font-semibold tracking-tightest text-neutral-800">{item.label}</span>
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xl leading-none text-neutral-800 group-data-[selected]:bg-neutral-800 group-data-[selected]:text-neutral-100 lg:size-12">
                  <span className="group-data-[selected]:hidden">+</span>
                  <span className="hidden group-data-[selected]:inline">−</span>
                </span>
              </span>
              <span className="hidden max-w-[300px] pt-1 text-base leading-copy font-normal text-neutral-600 group-data-[selected]:block">
                {item.content}
              </span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1">
        {items.map((item) => (
          <TabsContent key={item.value} value={item.value}>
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
      <div className="lg:col-start-2 lg:row-start-2">{children}</div>
    </Tabs>
  );
}
