#!/usr/bin/env node
import { chromium, type Locator } from "playwright";

const browser = await chromium.launch({ headless: true });

try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });

  await page.goto("http://127.0.0.1:4321/home-pages/home-v1", { waitUntil: "networkidle" });

  // The menus and the islands near the top hydrate at the first input.
  const touchPage = () => page.mouse.wheel(0, 1);

  const hydrated = async (name: string) => {
    await touchPage();
    await page.waitForFunction((part) => {
      const island = document.querySelector('astro-island[component-url*="' + part + '"]');

      return island && !island.hasAttribute("ssr");
    }, name, { timeout: 15000 });
  };

  const hasFocus = (locator: Locator) => locator.evaluate((element) => element.contains(document.activeElement));

  // Pressed before hydration, the menu button still opens the menu.
  const mobileToggle = page.getByRole("button", { name: "Open menu" });

  const sheet = page.getByRole("dialog", { name: "Menu" });

  await mobileToggle.click();
  await sheet.getByRole("link", { name: "Portfolio", exact: true }).waitFor({ timeout: 3000 });

  if (!(await hasFocus(sheet))) throw new Error("Opening the mobile menu did not move focus into it");

  await page.keyboard.press("Escape");
  await sheet.waitFor({ state: "hidden", timeout: 3000 });

  if (!(await hasFocus(mobileToggle))) throw new Error("Escape did not return focus to the menu button");

  // Widening the window hands over to the desktop menu.
  await mobileToggle.click();
  await sheet.waitFor({ timeout: 3000 });
  await page.setViewportSize({ width: 1440, height: 900 });
  await sheet.waitFor({ state: "hidden", timeout: 3000 });
  await hydrated("DesktopNav");

  const pagesToggle = page.getByRole("button", { name: "Pages" });

  const panelLink = page.getByRole("link", { name: "Home V2", exact: true });

  await pagesToggle.hover();
  await panelLink.waitFor({ timeout: 3000 });
  await page.mouse.move(700, 800);
  await panelLink.waitFor({ state: "hidden", timeout: 3000 });
  await pagesToggle.focus();
  await page.keyboard.press("Enter");
  await panelLink.waitFor({ timeout: 3000 });

  if ((await pagesToggle.getAttribute("aria-expanded")) !== "true") {
    throw new Error("Enter did not report the Pages menu as expanded");
  }

  await page.keyboard.press("Tab");

  if (!(await hasFocus(page.getByRole("link", { name: "Home V1", exact: true })))) {
    throw new Error("Tab did not move into the open Pages menu");
  }

  await page.keyboard.press("Escape");
  await panelLink.waitFor({ state: "hidden", timeout: 3000 });

  if ((await pagesToggle.getAttribute("aria-expanded")) !== "false" || !(await hasFocus(pagesToggle))) {
    throw new Error("Escape did not close the Pages menu and return focus to its button");
  }

  await page.setViewportSize({ width: 390, height: 844 });

  await page.goto("http://127.0.0.1:4321/company-pages/about", { waitUntil: "networkidle" });

  const amsterdam = page.getByRole("tab", { name: "Amsterdam, NL" });

  await amsterdam.scrollIntoViewIfNeeded();

  await hydrated("OfficeLocations");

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

  await hydrated("FaqAccordion");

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
    await touchPage();
    await page.waitForFunction((name) => {
      const island = document.querySelector('[role="tablist"][aria-label="' + name + '"]')?.closest("astro-island");

      return island && !island.hasAttribute("ssr");
    }, list, { timeout: 5000 }).catch(() => { throw new Error(path + ": \"" + list + "\" did not hydrate"); });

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
