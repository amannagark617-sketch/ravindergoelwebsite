import Hero from "@/components/Hero";
import Portrait from "@/components/Portrait";
import VideoGallery from "@/components/VideoGallery";
import GalleryStrip from "@/components/GalleryStrip";
import { videos, PLAYLIST_URL } from "@/content";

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
    </>
  );
}
