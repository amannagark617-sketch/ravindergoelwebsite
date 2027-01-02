import type { Metadata } from "next";

const SITE = "https://www.ravindergoel.com";
const IMAGE = { url: `${SITE}/images/ravinder-office.jpg`, width: 1200, height: 1500, alt: "Ravinder Goel, Founder and CEO of Little Nap Recliners" };

// Gives each page its own canonical URL and link preview (WhatsApp, LinkedIn, X),
// instead of inheriting the home page's preview from the root layout.
export function pageMeta(path: string, m: Metadata & { title: string; description: string }): Metadata {
  const title = `${m.title} | Ravinder Goel`;
  return {
    ...m,
    // Long titles skip the " | Ravinder Goel" ending so search results show the whole title.
    title: m.title.length > 44 ? { absolute: m.title } : m.title,
    alternates: { canonical: path },
    openGraph: { title, description: m.description, url: `${SITE}${path}`, siteName: "Ravinder Goel", locale: "en_IN", type: "website", images: [IMAGE] },
    twitter: { card: "summary_large_image", title, description: m.description, images: [IMAGE.url] },
  };
}
