import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";

export const metadata: Metadata = {
  title: "LOTTE Global - Lifetime Value Creator",
  description: "A premium clone of the LOTTE Global website featuring interactive scrolling, cinematic GSAP transitions, and smooth Lenis animations.",
};

export default function Home() {
  return <HomeContent />;
}
