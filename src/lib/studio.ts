/**
 * Contact details and social profiles, used by every page that shows them.
 * These are examples: ".example" addresses and 555-01xx numbers belong to
 * nobody. Replace them here before launch.
 */
export const studio = {
  email: "hello@archipro.example",
  salesEmail: "projects@archipro.example",
  phone: "(212) 555-0142",
  phoneHref: "tel:+12125550142",
};

export const offices = [
  {
    id: "new-york",
    city: "New York",
    name: "New York, NY",
    email: "newyork@archipro.example",
    description: "Our main studio, with the sample library and a large table for reviewing drawings together.",
    flag: "/assets/img/eeuu-flag.webp",
    image: "/assets/img/new-york.webp",
    wideImage: "/assets/img/new-york-ny-thumbnail.webp",
  },
  {
    id: "ottawa",
    city: "Ottawa",
    name: "Ottawa, ON",
    email: "ottawa@archipro.example",
    description: "A quiet workspace for our documentation team, close to many of our renovation projects.",
    flag: "/assets/img/canada-flag.webp",
    image: "/assets/img/ottawa.webp",
    wideImage: "/assets/img/ottawa-ca-thumbnail.webp",
  },
  {
    id: "amsterdam",
    city: "Amsterdam",
    name: "Amsterdam, NL",
    email: "amsterdam@archipro.example",
    description: "The home of our interiors team, with material samples and furniture you can try out.",
    flag: "/assets/img/netherlands-flag.webp",
    image: "/assets/img/amsterdam.webp",
    wideImage: "/assets/img/amsterdam-nl-thumbnail.webp",
  },
  {
    id: "london",
    city: "London",
    name: "London, UK",
    email: "london@archipro.example",
    description: "A meeting place for clients across the UK and the base for our planning studies.",
    flag: "/assets/img/england-flag.webp",
    image: "/assets/img/london.webp",
    wideImage: "/assets/img/london-uk-thumbnail.webp",
  },
];

/** Platform home pages until the studio has its own profiles. */
export const socialProfiles = [
  { label: "Facebook", href: "https://www.facebook.com/", icon: "facebook" },
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
  { label: "Pinterest", href: "https://www.pinterest.com/", icon: "pinterest" },
] as const;

/** Questions shown on About, Contact V1 and Contact V3. */
export const faqs = [
  {
    question: "Do you offer virtual meetings or consultations?",
    answer: "Yes. Most first conversations happen by video call. Send us a short message and we will suggest a few times that suit your time zone.",
  },
  {
    question: "What types of architecture projects do you specialize in?",
    answer: "We design private homes, renovations, workplaces and shops, together with their interiors and outdoor spaces.",
  },
  {
    question: "What information should I include in my initial inquiry?",
    answer: "Tell us where the project is, what you would like to change and when you hope to start. Photos, plans and a rough budget help too.",
  },
  {
    question: "Do you work on projects outside your city or region?",
    answer: "Yes. We visit the site at the key stages and work with a local team for permits and construction.",
  },
  {
    question: "Who should I contact for press or collaboration inquiries?",
    answer: "Use the contact form and mention press or collaboration in your message, and it will reach the right person.",
  },
  {
    question: "Where are your offices located?",
    answer: "You can meet us in New York, Ottawa, Amsterdam and London. Please book a visit first, so somebody has time for you.",
  },
];
