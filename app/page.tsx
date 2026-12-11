import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import {
  CaseStrip,
  ContactBand,
  Hero,
  IndustryRow,
  Marquee,
  OutcomeSlider,
  Process,
  QuickCheck,
  ServiceGrid,
  Stats,
} from "@/components/home-sections";

export const metadata: Metadata = pageMeta(
  "/",
  "NSM Technologies",
  "AI strategy, workflow automation, custom AI agents and RAG, and systems integration for growing businesses.",
);

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Stats />
      <ServiceGrid />
      <CaseStrip />
      <QuickCheck />
      <Process />
      <IndustryRow />
      <OutcomeSlider />
      <ContactBand />
    </>
  );
}
