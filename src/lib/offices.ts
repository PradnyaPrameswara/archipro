import { responsiveImage } from "@/lib/image";
import { offices, studio } from "@/lib/studio";

/** Offices shown in the location tabs on About and Contact V1. */
export const officeLocations = await Promise.all(
  offices.map(async ({ id, name, description, image }) => ({
    value: id,
    label: name,
    description,
    photo: await responsiveImage(image, 1000),
  })),
);

/** Offices with their contact details, shown on Contact V3. */
export const officeContacts = await Promise.all(
  offices.map(async ({ id, city, name, email, wideImage }) => ({
    id,
    city,
    name,
    email,
    phone: studio.phone,
    phoneHref: studio.phoneHref,
    photo: await responsiveImage(wideImage, 1228),
  })),
);
