/** Site navigation, shared by the desktop menu and the mobile sheet. */
export interface NavLink {
  href: string;
  label: string;
}

export interface NavGroup {
  heading: string;
  links: NavLink[];
}

export const topLevel: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/company-pages/about", label: "About" },
];

export const contactLink: NavLink = { href: "/contact-pages/contact-v1", label: "Get in touch" };

export const pageGroups: NavGroup[] = [
  {
    heading: "Main pages",
    links: [
      { href: "/home-pages/home-v1", label: "Home V1" },
      { href: "/home-pages/home-v2", label: "Home V2" },
      { href: "/home-pages/home-v3", label: "Home V3" },
      { href: "/company-pages/about", label: "About" },
      { href: "/company-pages/team", label: "Team" },
      { href: "/team/john-carter", label: "Meet the founder" },
    ],
  },
  {
    heading: "Services & portfolio",
    links: [
      { href: "/service-pages/services", label: "Services" },
      { href: "/services/exterior-design", label: "Exterior design" },
      { href: "/portfolio-pages/portfolio", label: "Portfolio" },
      { href: "/portfolio/house-architecture-design-in-los-angeles-ca", label: "Canyon house" },
    ],
  },
  {
    heading: "Blog",
    links: [
      { href: "/blog-pages/blog-v1", label: "Blog V1" },
      { href: "/blog-pages/blog-v2", label: "Blog V2" },
      { href: "/blog-pages/blog-v3", label: "Blog V3" },
      { href: "/blog-posts/how-to-give-maintenance-to-your-wooden-furniture-the-full-guide", label: "Wood care guide" },
    ],
  },
  {
    heading: "Utility",
    links: [
      { href: "/contact-pages/contact-v1", label: "Contact V1" },
      { href: "/contact-pages/contact-v2", label: "Contact V2" },
      { href: "/contact-pages/contact-v3", label: "Contact V3" },
      { href: "/landing-pages/request-a-quote", label: "Request a quote" },
      { href: "/landing-pages/coming-soon", label: "Coming soon" },
      { href: "/template-pages/start-here", label: "Start here" },
      { href: "/template-pages/styles-components", label: "Style guide" },
      { href: "/template-pages/licenses", label: "Licenses" },
      { href: "/template-pages/changelog", label: "Changelog" },
    ],
  },
];
