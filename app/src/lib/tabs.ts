/**
 * Keyboard and selection behavior for server-rendered tab lists that ship no
 * React island. The markup supplies the ARIA roles and the initial state;
 * `onSelect` updates whatever content belongs to the chosen tab.
 */
export function initTabs(root: Element, onSelect: (index: number, tab: HTMLButtonElement) => void) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];

  function select(index: number) {
    const selected = tabs[index];

    if (!selected) return;

    for (const tab of tabs) {
      const active = tab === selected;

      tab.dataset.active = String(active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    }

    onSelect(index, selected);
  }

  tabs.forEach((tab, index) => {
    const targets = new Map([
      ["Home", 0],
      ["End", tabs.length - 1],
      ["ArrowRight", (index + 1) % tabs.length],
      ["ArrowDown", (index + 1) % tabs.length],
      ["ArrowLeft", (index + tabs.length - 1) % tabs.length],
      ["ArrowUp", (index + tabs.length - 1) % tabs.length],
    ]);

    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      const next = targets.get(event.key);

      if (next === undefined) return;

      event.preventDefault();
      select(next);
      tabs[next]?.focus();
    });
  });
}
