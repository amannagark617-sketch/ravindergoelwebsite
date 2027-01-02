import type { MetadataRoute } from "next";
import { articles, isPublished } from "@/journal";

// Rebuilt hourly so a post queued for a future date joins the sitemap on its day.
export const revalidate = 3600;

// [path, priority, date the page's content last changed]. Update the date when a page's text changes,
// so search engines can tell which pages are new instead of seeing every page change on each deploy.
const routes: [string, number, string][] = [
  ["", 1, "2026-12-11"],
  ["/journey", 0.9, "2026-12-11"],
  ["/little-nap", 0.9, "2027-01-02"],
  ["/recliners", 0.9, "2027-01-02"],
  ["/la-z-boy", 0.8, "2027-01-02"],
  ["/press", 0.8, "2026-12-11"],
  ["/recognition", 0.8, "2026-12-11"],
  ["/vision", 0.7, "2026-12-11"],
  ["/values", 0.7, "2026-12-11"],
  ["/showrooms", 0.8, "2027-01-02"],
  ["/journal", 0.8, "2026-12-12"],
  ["/gallery", 0.5, "2026-12-11"],
  ["/connect", 0.6, "2026-12-11"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const live = articles.filter((a) => isPublished(a));
  // The blog index changes whenever a post goes live, so it takes the newest post's date.
  const newest = live.map((a) => a.updated && a.updated > a.date ? a.updated : a.date).sort().pop() ?? "2026-12-12";
  const pages = routes.map(([r, priority, d]) => ({ url: `https://www.ravindergoel.com${r}`, lastModified: new Date(r === "/journal" && newest > d ? newest : d), priority }));
  const posts = live.map((a) => ({ url: `https://www.ravindergoel.com/journal/${a.slug}`, lastModified: new Date(a.updated ?? a.date), priority: 0.7 }));
  return [...pages, ...posts];
}
