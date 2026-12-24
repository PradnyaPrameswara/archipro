/** Collections in display order, and the date format used beside posts. */
import { getCollection } from "astro:content";

export const posts = (await getCollection("posts")).sort((a, b) => a.data.order - b.data.order);

export const projects = (await getCollection("portfolio")).sort((a, b) => a.data.order - b.data.order);

export const team = (await getCollection("team")).sort((a, b) => a.data.order - b.data.order);

export function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}
