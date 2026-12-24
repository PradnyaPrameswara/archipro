/**
 * Page motion, loaded once from Base.astro. Every animation lives in one
 * gsap.matchMedia() so turning on reduced motion reverts it. Content is only
 * hidden here, never in CSS, so pages stay readable without JavaScript.
 *
 * Markup hooks:
 *   data-motion="rule"    hairline drawn from the left
 *   data-motion="reveal"  image or card uncovered from the bottom edge
 *   data-motion="rise"    hero photograph settling onto its base line
 *   data-motion="drift"   photograph drifting slower than its band
 * Never put a hook inside a React island: hydration must see its own markup.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Most pages use only some of the hooks.
gsap.config({ nullTargetWarn: false });

const start = "top 88%";

const isBelowFold = (element: Element) => element.getBoundingClientRect().top > window.innerHeight;

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
  gsap.from('[data-motion="rise"]', { yPercent: 7, duration: 1.1, ease: "power3.out" });

  gsap.utils.toArray<HTMLElement>('[data-motion="drift"]').forEach((image) => {
    gsap.fromTo(
      image,
      { yPercent: -6, scale: 1.14 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-motion="rule"]').filter(isBelowFold).forEach((rule) => {
    gsap.from(rule, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.9,
      ease: "power2.inOut",
      scrollTrigger: { trigger: rule, start, once: true },
    });
  });

  const revealed = gsap.utils.toArray<HTMLElement>('[data-motion="reveal"]').filter(isBelowFold);

  gsap.set(revealed, { clipPath: "inset(100% 0% 0% 0%)" });

  // Triggers use the untouched box: clipping does not move the element.
  ScrollTrigger.batch(revealed, {
    start,
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        clearProps: "clipPath",
      }),
  });

  // Tabs and accordions change the page height after load.
  const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));

  resize.observe(document.body);

  return () => resize.disconnect();
});
