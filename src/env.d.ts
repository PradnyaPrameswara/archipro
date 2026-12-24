import "astro";

declare module "astro" {
  interface AstroClientDirectives {
    /** Hydrate at the first input on the page, optionally only at a media query. */
    "client:interaction"?: boolean | string;
  }
}
