/**
 * client:interaction hydrates an island at the visitor's first pointer, key,
 * touch or scroll input anywhere on the page, so its JavaScript is not part of
 * the first load. A media query as the value also waits for that width:
 *   <DesktopNav client:interaction="(width >= 64rem)" />
 *
 * A button press that arrives before hydration is held and repeated after it.
 */
import type { ClientDirective } from "astro";

const events = ["pointermove", "pointerdown", "touchstart", "focusin", "keydown", "scroll"];

let interacted: Promise<void> | undefined;

/** One set of listeners for the page, however many islands wait on it. */
function firstInteraction() {
  interacted ??= new Promise((resolve) => {
    const controller = new AbortController();

    for (const name of events) {
      window.addEventListener(name, () => {
        controller.abort();
        resolve();
      }, { capture: true, passive: true, signal: controller.signal });
    }
  });

  return interacted;
}

function matches(query: string) {
  const list = window.matchMedia(query);

  if (list.matches) return Promise.resolve();

  return new Promise<void>((resolve) => list.addEventListener("change", () => resolve(), { once: true }));
}

const interaction: ClientDirective = async (load, { value }, island) => {
  const pressed: HTMLButtonElement[] = [];

  const hold = (event: Event) => {
    const button = event.target instanceof Element ? event.target.closest("button") : null;

    if (!button) return;
    event.preventDefault();
    button.setAttribute("aria-busy", "true");
    pressed[0] = button;
  };

  island.addEventListener("click", hold, { capture: true });
  await firstInteraction();

  // Typed as a string, but a bare directive arrives as the boolean true.
  const query = String(value);

  if (query !== "true") await matches(query);

  const hydrate = await load();

  // React must find the button as the server wrote it.
  pressed[0]?.removeAttribute("aria-busy");
  await hydrate();
  island.removeEventListener("click", hold, { capture: true });

  if (pressed[0]) pressed[0].click();
};

export default interaction;
