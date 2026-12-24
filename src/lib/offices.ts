import { responsiveImage } from "@/lib/image";

/** Offices shown in the location tabs on About and Contact V1. */
export const officeLocations = await Promise.all(
  [
    { value: "new-york", label: "New York, NY", image: "/assets/img/new-york.webp" },
    { value: "amsterdam", label: "Amsterdam, NL", image: "/assets/img/amsterdam.webp" },
    { value: "london", label: "London, UK", image: "/assets/img/london.webp" },
    { value: "san-francisco", label: "San Francisco, CA", image: "/assets/img/ottawa.webp" },
  ].map(async ({ image, ...office }) => ({ ...office, photo: await responsiveImage(image, 1000) })),
);

/** Offices with their contact details, shown on Contact V3. */
export const officeContacts = await Promise.all(
  [
    { id: "new-york", city: "New York", name: "New York, NY", email: "newyork@archipro.com", phone: "(456) 789 - 123", image: "/assets/img/new-york-ny-thumbnail.webp" },
    { id: "ottawa", city: "Ottawa", name: "Ottawa, CA", email: "ottawa@archipro.com", phone: "(456) 789 - 123", image: "/assets/img/ottawa-ca-thumbnail.webp" },
    { id: "amsterdam", city: "Amsterdam", name: "Amsterdam, NL", email: "amsterdam@archipro.com", phone: "(456) 789 - 123", image: "/assets/img/amsterdam-nl-thumbnail.webp" },
    { id: "london", city: "London", name: "London, UK", email: "london@archipro.com", phone: "(456) 789 - 123", image: "/assets/img/london-uk-thumbnail.webp" },
  ].map(async ({ image, ...office }) => ({ ...office, photo: await responsiveImage(image, 1228) })),
);
