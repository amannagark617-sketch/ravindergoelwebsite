import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import PageIntro from "@/components/PageIntro";
import ShowroomFinder from "@/components/ShowroomFinder";
import { showrooms, SHOWROOM_COUNT } from "@/content";

export const metadata: Metadata = pageMeta("/showrooms", {
  title: "Little Nap Recliners Showrooms in India: 19 Cities",
  description:
    "Find a Little Nap Recliners showroom near you, in New Delhi, Mumbai, Bangalore, Chennai, Hyderabad, Pune, Ahmedabad, Jaipur, Coimbatore and more. Addresses, opening hours, directions and phone numbers for all 19.",
});

const SITE = "https://www.ravindergoel.com";
const REGIONS = ["North", "West", "South", "Central"] as const;
const cityName = (c: string) => (c === "Bangalore" ? "Bangalore (Bengaluru)" : c);

const ld = {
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
      address: { "@type": "PostalAddress", ...(s.address ? { streetAddress: s.address } : {}), addressLocality: s.city, addressRegion: s.state, addressCountry: "IN" },
      telephone: s.phone.replace(/\s/g, ""),
      hasMap: s.map,
      image: s.img,
      parentOrganization: { "@id": `${SITE}/#org` },
    },
  })),
};

export default function Showrooms() {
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
                  <li key={s.city}>
                    <b>Little Nap Recliners, {cityName(s.city)}</b>, {s.address ? s.address : s.state}.{s.hours ? ` Open ${s.hours}${s.weekOff ? `, closed on ${s.weekOff}` : ", all week"}.` : ""} Phone {s.phone}.{" "}
                    <a href={s.map} target="_blank" rel="noopener noreferrer">
                      Directions
                    </a>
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
