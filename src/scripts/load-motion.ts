/**
 * Fetches GSAP once the page is idle, and only when the page has a motion hook
 * and the visitor allows motion.
 */
const allowed = window.matchMedia("(prefers-reduced-motion: no-preference)");

function load() {
  if (allowed.matches) void import("./motion");
}

if (document.querySelector("[data-motion]")) {
  // Safari has no requestIdleCallback.
  const whenIdle = window.requestIdleCallback ?? ((callback: () => void) => window.setTimeout(callback, 200));

  whenIdle(load);
  allowed.addEventListener("change", load);
}
