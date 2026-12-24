/** Project tabs: titles beside one large photograph and its thumbnails. */
import { useState, type ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ResponsiveImage } from "@/lib/image";

interface Project {
  value: string;
  title: string;
  photo: ResponsiveImage;
  thumbnail: ResponsiveImage;
}

interface ProjectTabsProps {
  projects: Project[];
  description: string;
  /** Link rendered by Astro, shown next to the thumbnails */
  children?: ReactNode;
}

export default function ProjectTabs({ projects, description, children }: ProjectTabsProps) {
  const [selected, setSelected] = useState<string | null>(projects[0]?.value ?? null);

  return (
    <Tabs
      value={selected}
      onValueChange={setSelected}
      orientation="vertical"
      className="grid items-stretch gap-8 lg:grid-cols-[minmax(0,689fr)_minmax(0,431fr)] lg:gap-15"
    >
      <TabsList variant="stack" aria-label="Selected architecture projects" className="lg:order-2">
        {projects.map((project) => (
          <TabsTrigger variant="stack" key={project.value} value={project.value} className="group flex-col items-start py-5 first:pt-0 lg:py-7 lg:first:pt-5">
            <span className="block font-heading text-subtitle font-semibold tracking-tightest text-neutral-500 group-data-[selected]:text-neutral-800">{project.title}</span>
            <span className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-data-[selected]:grid-rows-[1fr]">
              <span className="overflow-hidden">
                <span className="mt-2 block max-w-copy text-base leading-copy font-normal text-neutral-600">{description}</span>
                <span aria-hidden="true" className="mt-3 flex size-12 items-center justify-center rounded-lg bg-brand-secondary-200 text-2xl leading-none text-neutral-800">+</span>
              </span>
            </span>
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="min-w-0 lg:order-1">
        {projects.map((project) => (
          <TabsContent key={project.value} value={project.value}>
            <img {...project.photo} alt={project.title} loading="lazy" decoding="async" className="aspect-[1062/726] w-full rounded-lg object-cover" />
          </TabsContent>
        ))}
        <div className="flex items-center justify-between gap-4 pt-4 sm:pt-6">
          {children}
          <div className="flex items-center gap-3">
            {projects.map((project) => (
              <img
                key={project.value}
                {...project.thumbnail}
                alt=""
                loading="lazy"
                decoding="async"
                data-active={project.value === selected}
                className="size-12 shrink-0 rounded-lg object-cover ring-2 ring-transparent transition-shadow data-[active=true]:ring-neutral-800 sm:size-[78px]"
              />
            ))}
          </div>
        </div>
      </div>
    </Tabs>
  );
}
