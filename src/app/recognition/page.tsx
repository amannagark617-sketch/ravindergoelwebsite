import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageIntro from "@/components/PageIntro";
import RecognitionList from "@/components/RecognitionList";

export const metadata: Metadata = pageMeta("/recognition", {
  title: "Awards, Press and Interviews",
  description:
    "Awards, press features and interviews of Ravinder Goel, Founder and CEO of Little Nap Recliners, including the Indian Achievers Forum Entrepreneur of the Year 2026, TradeFlock and The Business Fame listings and the Pride of Welingkar Award 2023.",
});

export default function Recognition() {
  return (
    <>
      <PageIntro title="Recognition" lede="Awards he has received, what the press has written and where he has spoken." />
      <RecognitionList />
    </>
  );
}
