import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageIntro from "@/components/PageIntro";
import GalleryWall from "@/components/GalleryWall";

export const metadata: Metadata = pageMeta("/gallery", {
  title: "Photographs of Ravinder Goel",
  description:
    "Photographs of Ravinder Goel (RG), Founder and CEO of Little Nap Recliners, at showrooms, cinemas, events and in the studio.",
});

export default function Gallery() {
  return (
    <>
      <PageIntro title="Gallery" lede="Photographs of Ravinder Goel, Little Nap and its people." />
      <GalleryWall />
    </>
  );
}
