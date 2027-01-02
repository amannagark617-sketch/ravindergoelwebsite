import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageIntro from "@/components/PageIntro";
import ShowroomFinder from "@/components/ShowroomFinder";
import { showrooms, SHOWROOM_COUNT } from "@/content";
import { bySlug, isPublished } from "@/journal";

// Rebuilt hourly, so a showroom guide that goes live later is linked on its day.
export const revalidate = 3600;

export const metadata: Metadata = pageMeta("/showrooms", {
  title: "Little Nap Recliners Showrooms: Kirti Nagar, Ghitorni and 17 More Cities",
  description:
    "Find a Little Nap Recliners showroom near you, in New Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Pune, Ahmedabad, Jaipur, Coimbatore and more. Addresses, opening hours, directions and phone numbers for all 19.",
});

const SITE = "https://www.ravindergoel.com";
const REGIONS = ["North", "West", "South", "Central"] as const;
const cityName = (c: string) => (c === "Bangalore" ? "Bangalore (Bengaluru)" : c);

// Each city's own showroom guide, first one that is live.
const GUIDES: Record<string, string[]> = {
  Agra: ["recliner-showroom-agra"],
  Ahmedabad: ["recliner-showroom-ahmedabad", "recliner-showrooms-ahmedabad-vapi-gujarat"],
  Bangalore: ["recliner-showroom-bangalore"],
  Bhopal: ["recliner-showroom-bhopal", "little-nap-dewas-factory-indore-bhopal-showrooms"],
  Chennai: ["recliner-showroom-chennai", "recliner-showrooms-tamil-nadu"],
  Coimbatore: ["recliner-showroom-coimbatore", "recliner-showrooms-tamil-nadu"],
  Ghitorni: ["recliner-showroom-ghitorni-delhi-gurugram", "recliner-showrooms-delhi-ncr-north-india"],
  Hyderabad: ["recliner-showroom-hyderabad"],
  Indore: ["recliner-showroom-indore", "little-nap-dewas-factory-indore-bhopal-showrooms"],
  Jaipur: ["recliner-showroom-jaipur"],
  "Kirti Nagar": ["recliner-showroom-kirti-nagar-delhi"],
  Ludhiana: ["recliner-showroom-ludhiana-punjab"],
  Mumbai: ["recliner-showroom-mumbai-lower-parel", "recliner-showrooms-mumbai-pune"],
  Panipat: ["recliner-showroom-panipat"],
  Puducherry: ["recliner-showroom-puducherry", "recliner-showrooms-tamil-nadu"],
  Pune: ["recliner-showroom-pune", "recliner-showrooms-mumbai-pune"],
  Raipur: ["recliner-showroom-raipur-chhattisgarh"],
  Surat: ["recliner-showroom-surat", "recliner-showrooms-ahmedabad-vapi-gujarat"],
  Vapi: ["recliner-showroom-vapi", "recliner-showrooms-ahmedabad-vapi-gujarat"],
};
const guideFor = (city: string) => {
  for (const slug of GUIDES[city] ?? []) {
    const a = bySlug(slug);
    if (a && isPublished(a)) return `/journal/${slug}`;
  }
  return undefined;
};
const anchorOf = (city: string) => `showroom-${city.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

// "11:00 AM to 8:00 PM" and a weekly off day into opening hours for search engines.
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const to24 = (t: string) => {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return undefined;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return `${String(h).padStart(2, "0")}:${m[2]}`;
};
const hoursSpec = (hours?: string, off?: string) => {
  if (!hours) return undefined;
  const [a, b] = hours.split(" to ");
  const opens = to24(a ?? ""), closes = to24(b ?? "");
  if (!opens || !closes) return undefined;
  return [{ "@type": "OpeningHoursSpecification", dayOfWeek: DAYS.filter((d) => d !== off), opens, closes }];
};

const makeLd = () => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Little Nap Recliners showrooms in India",
  numberOfItems: showrooms.length,
  itemListElement: showrooms.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "FurnitureStore",
      name: `Little Nap Recliners, ${s.city}`,
      "@id": `${SITE}/showrooms#${anchorOf(s.city)}`,
      url: guideFor(s.city) ? `${SITE}${guideFor(s.city)}` : `${SITE}/showrooms#${anchorOf(s.city)}`,
      ...(hoursSpec(s.hours, s.weekOff) ? { openingHoursSpecification: hoursSpec(s.hours, s.weekOff) } : {}),
      brand: { "@type": "Brand", name: "Little Nap Recliners" },
      address: { "@type": "PostalAddress", ...(s.address ? { streetAddress: s.address } : {}), addressLocality: s.city, addressRegion: s.state, addressCountry: "IN" },
      telephone: s.phone.replace(/\s/g, ""),
      hasMap: s.map,
      image: s.img,
      parentOrganization: { "@id": `${SITE}/#org` },
    },
  })),
});

export default function Showrooms() {
  const ld = makeLd();
  return (
    <>
      <PageIntro title="Showrooms" lede="Little Nap Recliners showrooms across India. Find the one nearest you, then sit down and feel the difference." />
      <section className="sf-section">
        <ShowroomFinder items={showrooms} />
      </section>
      <section className="prose-block showroom-guide">
        <h2>Visiting a Little Nap showroom</h2>
        <p>
          Little Nap Recliners has {SHOWROOM_COUNT} showrooms across India, and two factories, in IMT Manesar in Haryana and in Dewas in Madhya Pradesh. A recliner is
          easiest to choose in person: sit in it, recline it fully, and check that your feet reach the floor and your head rests on the headrest.
        </p>
        <p>
          At a showroom you can compare manual and motorised recliners side by side, see fabric, leatherette and leather in more than 150 colours, and ask about seat
          widths of 22, 23 or 24 inches and arm heights from 4 to 7 inches. If you cannot visit, Little Nap can show recliners live on a video call.
        </p>
        <p>
          Before you go, read <Link href="/journal/how-to-choose-a-recliner">how to choose a recliner</Link> and{" "}
          <Link href="/journal/manual-vs-motorised-recliners">manual vs motorised recliners</Link>, or plan a room with the{" "}
          <Link href="/journal/home-theatre-recliners-how-to-plan">home theatre guide</Link>. There are also regional guides to the showrooms in{" "}
          <Link href="/journal/recliner-showrooms-delhi-ncr-north-india">Delhi NCR and North India</Link> and in{" "}
          <Link href="/journal/recliner-showrooms-south-west-central-india">South, West and Central India</Link>.
        </p>
        <h2>Little Nap Recliners showrooms by city</h2>
        {REGIONS.map((r) => {
          const list = showrooms.filter((s) => s.region === r);
          return (
            <div key={r} className="showroom-region">
              <h3>{r} India</h3>
              <ul>
                {list.map((s) => (
                  <li key={s.city} id={anchorOf(s.city)}>
                    <b>Little Nap Recliners, {cityName(s.city)}</b>, {s.address ? s.address : s.state}.{s.hours ? ` Open ${s.hours}${s.weekOff ? `, closed on ${s.weekOff}` : ", all week"}.` : ""} Phone {s.phone}.{" "}
                    <a href={s.map} target="_blank" rel="noopener noreferrer">
                      Directions
                    </a>
                    {guideFor(s.city) ? (
                      <>
                        {" "}
                        <Link href={guideFor(s.city)!}>{s.city} showroom guide</Link>
                      </>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
