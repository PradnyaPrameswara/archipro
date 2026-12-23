#!/usr/bin/env node
import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  await page.goto("http://127.0.0.1:4321/home-pages/home-v1", { waitUntil: "networkidle" });

  const mobileToggle = page.locator("#nav-toggle");

  const mobileMenu = page.locator("#mobile-menu");

  await mobileToggle.click();

  if ((await mobileToggle.getAttribute("aria-expanded")) !== "true") {
    throw new Error("Mobile menu did not report expanded=true");
  }

  // The menu fades in over 300 ms; checking in the same event-loop tick
  // reports an opacity close to zero even when the open state is correct.
  await page.waitForFunction(() => {
    const menu = document.getElementById("mobile-menu");

    if (!menu?.hasAttribute("data-open")) return false;

    const styles = getComputedStyle(menu);

    return styles.visibility === "visible" && Number(styles.opacity) >= 0.95;
  }, undefined, { timeout: 3000 });

  if (!(await mobileMenu.isVisible())) {
    const diagnostics = await mobileMenu.evaluate((menu) => {
      const style = getComputedStyle(menu);

      const rect = menu.getBoundingClientRect();

      return {
        open: menu.hasAttribute("data-open"),
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
        width: rect.width,
        height: rect.height,
        headerOpen: menu.closest("header")?.hasAttribute("data-open"),
      };
    });

    console.error("Mobile menu diagnostics:", JSON.stringify(diagnostics));

    throw new Error("Mobile menu did not become visible");
  }

  await page.keyboard.press("Escape");

  if ((await mobileToggle.getAttribute("aria-expanded")) !== "false") {
    throw new Error("Escape failed to close mobile navigation");
  }

  await page.setViewportSize({ width: 1440, height: 900 });

  await page.reload({ waitUntil: "networkidle" });

  const pagesToggle = page.locator("#pages-toggle");

  await pagesToggle.focus();

  if ((await pagesToggle.getAttribute("aria-expanded")) !== "true") {
    throw new Error("Keyboard focus failed to expand the desktop menu");
  }

  await page.keyboard.press("Escape");

  if ((await pagesToggle.getAttribute("aria-expanded")) !== "false") {
    throw new Error("Escape failed to dismiss desktop dropdown");
  }

  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto("http://127.0.0.1:4321/company-pages/about", { waitUntil: "networkidle" });

  const amsterdam = page.getByRole("tab", { name: "Amsterdam, NL" });

  await amsterdam.scrollIntoViewIfNeeded();

  await page.waitForFunction(() => {
    const island = document.querySelector('astro-island[component-url*="OfficeLocations"]');

    return island && !island.hasAttribute("ssr");
  }, undefined, { timeout: 15000 });

  await amsterdam.click();

  await page.waitForFunction(() =>
    Boolean(document.querySelector('[role="tab"][data-selected]')?.textContent?.includes("Amsterdam")),
  );

  const officeImage = page.getByRole("img", { name: "Archipro office in Amsterdam, NL" });

  if (!(await officeImage.isVisible())) {
    throw new Error("Selecting an office did not display its photograph");
  }

  const faq = page.getByRole("button", { name: "Do you offer virtual meetings or consultations?" });

  await faq.scrollIntoViewIfNeeded();

  await page.waitForFunction(() => {
    const island = [...document.querySelectorAll("astro-island")]
      .find((element) => element.getAttribute("component-url")?.includes("FaqAccordion"));

    return island && !island.hasAttribute("ssr");
  }, undefined, { timeout: 15000 });

  await faq.click();

  await page.waitForFunction(() => {
    const button = [...document.querySelectorAll("button")]
      .find((element) => element.textContent?.includes("Do you offer virtual meetings"));

    return button?.getAttribute("aria-expanded") === "true";
  });

  for (const { path, list, clicked, key, next } of [
    { path: "home-v1", list: "Selected architecture projects", clicked: 1, key: "ArrowDown", next: 2 },
    { path: "home-v2", list: "Client testimonials", clicked: 1, key: "ArrowRight", next: 2 },
    { path: "home-v2", list: "Project stages", clicked: 1, key: "ArrowDown", next: 2 },
    { path: "home-v3", list: "Architecture service categories", clicked: 2, key: "ArrowDown", next: 3 },
  ]) {
    await page.goto("http://127.0.0.1:4321/home-pages/" + path, { waitUntil: "networkidle" });

    const tablist = page.getByRole("tablist", { name: list });

    await tablist.scrollIntoViewIfNeeded();
    await page.waitForFunction((name) => {
      const island = document.querySelector('[role="tablist"][aria-label="' + name + '"]')?.closest("astro-island");

      return island && !island.hasAttribute("ssr");
    }, list, { timeout: 15000 });

    for (const { index, act } of [
      { index: clicked, act: () => tablist.getByRole("tab").nth(clicked).click() },
      { index: next, act: () => page.keyboard.press(key) },
    ]) {
      await act();

      const tab = tablist.getByRole("tab").nth(index);

      await page.waitForFunction((element) => element?.getAttribute("aria-selected") === "true", await tab.elementHandle(), { timeout: 3000 });

      const panel = page.locator('[id="' + (await tab.getAttribute("aria-controls")) + '"]');

      if (await tablist.locator('[aria-selected="true"]').count() !== 1 || !(await panel.getByRole("img").first().isVisible())) {
        throw new Error(path + ": \"" + list + "\" did not show exactly the chosen tab's photograph");
      }
    }
  }

  console.log("PASS navigation, office/FAQ interactions, home page tabs by pointer and keyboard");
} finally {
  await browser.close();
}
