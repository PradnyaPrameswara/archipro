/** Question topics; each opens to its questions and answers. */
import type { FaqItem } from "@/components/islands/FaqAccordion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export interface FaqGroup {
  title: string;
  /** Icon path with the deployment base */
  icon: string;
  items: FaqItem[];
}

export default function FaqGroups({ groups }: { groups: FaqGroup[] }) {
  return (
    <Accordion className="gap-1 rounded-lg bg-brand-secondary-200 p-3 lg:p-5">
      {groups.map((group) => (
        <AccordionItem key={group.title} value={group.title} className="rounded-lg border-0 bg-neutral-100 px-4 py-3 not-last:border-b-0 lg:px-6 lg:py-4">
          <AccordionTrigger className="items-center gap-4 py-0 text-lg text-neutral-800 hover:no-underline">
            <span className="flex items-center gap-3">
              <img src={group.icon} alt="" width={48} height={48} className="size-12 bg-brand-primary object-contain p-1.5" />
              {group.title}
            </span>
          </AccordionTrigger>
          <AccordionContent className="pt-5 pb-2 text-base">
            <dl className="divide-y divide-neutral-300">
              {group.items.map((item) => (
                <div key={item.question} className="py-4 first:pt-0 last:pb-0">
                  <dt className="mb-1 font-medium text-neutral-800">{item.question}</dt>
                  <dd className="leading-copy text-neutral-600">{item.answer}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
