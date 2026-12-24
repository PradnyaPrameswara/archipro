/** Project stages as stacked panels; the open one shows its drawing or photograph. */
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { TabItem } from "@/components/islands/SiteTabs";

export default function ProcessAccordion({ items }: { items: TabItem[] }) {
  return (
    <Accordion defaultValue={items[0] ? [items[0].value] : []} className="gap-5">
      {items.map((item, index) => (
        <AccordionItem
          key={item.value}
          value={item.value}
          className="group/panel relative overflow-hidden rounded-lg border border-neutral-300 not-last:border-b data-open:border-brand-secondary-200 data-open:bg-brand-secondary-200"
        >
          <AccordionTrigger className="items-center px-5 py-5 hover:no-underline lg:px-10 [&_[data-slot=accordion-trigger-icon]]:hidden">
            <span className="font-heading text-heading font-semibold tracking-tightest text-neutral-800">{item.label}</span>
            <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xl leading-none text-neutral-800 group-aria-expanded/accordion-trigger:bg-neutral-800 group-aria-expanded/accordion-trigger:text-neutral-100 lg:size-12">
              <span className="group-aria-expanded/accordion-trigger:hidden">+</span>
              <span className="hidden group-aria-expanded/accordion-trigger:inline">−</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="grid gap-6 px-5 pb-0 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-10 lg:px-10">
            <div className="flex flex-col justify-between gap-6 md:pb-10">
              <p className="text-base leading-copy text-neutral-600">{item.content}</p>
              <p className="font-heading text-label font-semibold text-neutral-500">{"Step 0" + (index + 1)}</p>
            </div>
            <img
              {...item.photo}
              alt={"Project process: " + item.label}
              loading="lazy"
              decoding="async"
              className="mx-auto h-64 w-full object-contain object-bottom md:h-88"
            />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
