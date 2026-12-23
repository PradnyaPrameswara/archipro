/**
 * Navigation below lg: a UI SDK dialog as a side sheet, which traps focus,
 * locks scrolling and closes on Escape or a press outside.
 */
import { useState, useSyncExternalStore } from "react";
import { MenuIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { contactLink, pageGroups, topLevel, type NavLink } from "@/lib/navigation";
import { withBase } from "@/lib/url";

const desktop = "(width >= 64rem)";

function subscribeToDesktop(onChange: () => void) {
  const query = window.matchMedia(desktop);

  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
}

export default function MobileNav({ current }: { current: string }) {
  const [opened, setOpened] = useState(false);

  // The desktop menu takes over when the window widens, so the sheet gives way.
  const isDesktop = useSyncExternalStore(subscribeToDesktop, () => window.matchMedia(desktop).matches, () => false);

  // Closing on a press keeps the sheet shut when the browser's Back restores the page.
  const close = () => setOpened(false);

  const links = (items: NavLink[], className: string) =>
    items.map((link) => (
      <li key={link.href}>
        <a
          href={withBase(link.href)}
          onClick={close}
          aria-current={link.href === current ? "page" : undefined}
          className={
            "block rounded-lg py-2.5 leading-tight text-neutral-100 no-underline outline-none focus-visible:ring-3 focus-visible:ring-brand-secondary-500 aria-[current]:text-brand-secondary-400 " +
            className
          }
        >
          {link.label}
        </a>
      </li>
    ));

  return (
    <Sheet open={opened && !isDesktop} onOpenChange={setOpened}>
      <SheetTrigger
        render={<Button variant="brand" className="ml-auto size-11 lg:hidden" />}
        aria-label="Open menu"
      >
        <MenuIcon aria-hidden="true" className="size-5" />
      </SheetTrigger>
      <SheetContent className="gap-0 overflow-y-auto border-0 bg-neutral-800 p-6 text-neutral-100 data-[side=right]:w-full sm:data-[side=right]:max-w-md">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Mobile navigation">
          <ul className="mb-6 list-none p-0">{links(topLevel, "text-3xl font-heading font-semibold")}</ul>
          {pageGroups.map((group, index) => (
            <div key={group.heading} className="border-t border-neutral-700 py-5">
              <p id={"sheet-" + index} className="mb-1 text-sm text-neutral-400">{group.heading}</p>
              <ul aria-labelledby={"sheet-" + index} className="grid list-none grid-cols-2 gap-x-4 p-0">
                {links(group.links, "text-base")}
              </ul>
            </div>
          ))}
        </nav>
        <a
          href={withBase(contactLink.href)}
          onClick={close}
          className={buttonVariants({ variant: "light", size: "cta" })}
        >
          {contactLink.label}
        </a>
      </SheetContent>
    </Sheet>
  );
}
