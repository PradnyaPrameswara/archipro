import "astro";

declare global {
  interface ImportMetaEnv {
    /** "true" when the build goes to a static host without the /api/* endpoints. */
    readonly PUBLIC_FORMS_DISABLED?: string;
  }
}

declare module "astro" {
  interface AstroClientDirectives {
    /** Hydrate at the first input on the page, optionally only at a media query. */
    "client:interaction"?: boolean | string;
  }
}
