/**
 * Main navigation from lg up: UI SDK Navigation Menu with one panel of page
 * groups. The panel stays mounted, so its links are in the page's HTML.
 */
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { pageGroups, topLevel } from "@/lib/navigation";
import { withBase } from "@/lib/url";

export default function DesktopNav({ current }: { current: string }) {
  return (
    <NavigationMenu aria-label="Main navigation" className="hidden lg:flex">
      <NavigationMenuList className="gap-1">
        {topLevel.map((link) => (
          <NavigationMenuItem key={link.href}>
            <NavigationMenuLink
              href={withBase(link.href)}
              current={link.href === current}
              className="px-3 text-base hover:bg-accent focus:bg-accent data-current:text-primary"
            >
              {link.label}
            </NavigationMenuLink>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem value="pages">
          <NavigationMenuTrigger className="cursor-pointer px-3 text-base font-normal hover:bg-accent focus:bg-accent data-open:bg-accent data-open:hover:bg-accent data-open:focus:bg-accent">
            Pages
          </NavigationMenuTrigger>
          <NavigationMenuContent keepMounted className="p-0">
            <div className="grid w-[820px] grid-cols-4 gap-4 p-6">
              {pageGroups.map((group, index) => (
                <div key={group.heading}>
                  <p id={"menu-" + index} className="px-2 pb-2 text-sm text-neutral-500">
                    {group.heading}
                  </p>
                  <ul aria-labelledby={"menu-" + index} className="list-none p-0">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <NavigationMenuLink
                          href={withBase(link.href)}
                          current={link.href === current}
                          className="text-base hover:bg-accent focus:bg-accent data-current:text-primary"
                        >
                          {link.label}
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
