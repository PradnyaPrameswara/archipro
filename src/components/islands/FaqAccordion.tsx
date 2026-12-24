/**
 * FaqAccordion: rounded question cards with a +/- affordance. UI SDK
 * Accordion owns the open state, so there is no effect.
 */
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion className="w-full gap-1">
      {items.map((item, i) => (
        <AccordionItem
          key={item.question}
          value={`faq-${i}`}
          className="rounded-lg border-0 bg-neutral-100 px-5 py-4 lg:px-6"
        >
          <AccordionTrigger className="w-full justify-between gap-4 py-0 text-left items-center text-lg leading-heading font-medium text-neutral-800 hover:no-underline [&_[data-slot=accordion-trigger-icon]]:hidden ">
            <span>{item.question}</span>
            <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-lg font-sans text-2xl leading-none text-neutral-800 group-aria-expanded/accordion-trigger:bg-neutral-800 group-aria-expanded/accordion-trigger:text-white">
              <span className="group-aria-expanded/accordion-trigger:hidden">+</span>
              <span className="hidden group-aria-expanded/accordion-trigger:inline">−</span>
            </span>
          </AccordionTrigger>
          <AccordionContent className="pt-2 pb-0 text-base leading-copy text-neutral-600">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
