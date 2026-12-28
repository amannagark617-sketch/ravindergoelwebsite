import Hero from "@/components/Hero";
import Portrait from "@/components/Portrait";
import VideoGallery from "@/components/VideoGallery";
import GalleryStrip from "@/components/GalleryStrip";
import ShortsRow from "@/components/ShortsRow";
import { videos, shorts, PLAYLIST_URL } from "@/content";

const profileLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://www.ravindergoel.com/#profile",
  url: "https://www.ravindergoel.com",
  name: "Ravinder Goel (RG) | Founder and CEO, Little Nap Recliners",
  inLanguage: "en-IN",
  isPartOf: { "@id": "https://www.ravindergoel.com/#website" },
  mainEntity: { "@id": "https://www.ravindergoel.com/#person" },
};

// Search engines read each Short as a video of its own.
const shortsLd = shorts.map((s) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: s.title,
  description: `${s.title}. A short video with Ravinder Goel, Founder and CEO of Little Nap Recliners.`,
  thumbnailUrl: [`https://i.ytimg.com/vi/${s.id}/oar2.jpg`, `https://i.ytimg.com/vi/${s.id}/hqdefault.jpg`],
  uploadDate: `${s.date}T00:00:00+05:30`,
  contentUrl: `https://www.youtube.com/shorts/${s.id}`,
  embedUrl: `https://www.youtube.com/embed/${s.id}`,
  publisher: { "@type": "Organization", name: "Little Nap Recliners" },
  about: { "@id": "https://www.ravindergoel.com/#person" },
}));

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileLd) }} />
      <Hero />
      <Portrait />
      <GalleryStrip />
      <section className="vp-section">
        <VideoGallery videos={videos} />
        <p className="vp-links">
          <a className="btn" href={PLAYLIST_URL} target="_blank" rel="noopener noreferrer">
            More on YouTube
          </a>
        </p>
      </section>
      <section className="shorts-section" aria-labelledby="shorts-h">
        {shortsLd.map((ld, k) => (
          <script key={k} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        ))}
        <h2 id="shorts-h">Shorts</h2>
        <ShortsRow shorts={shorts} />
      </section>
    </>
  );
}
