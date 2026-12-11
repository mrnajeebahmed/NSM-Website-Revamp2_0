import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { AssessHub } from "@/components/tools/assess-hub";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/assess",
  "AI Readiness & ROI Hub",
  "Benchmark your organization on the five oAIRI pillars, score your first AI project, size the savings, or get a solution blueprint. No sales call required.",
);

export default function AssessPage() {
  return (
    <>
      <PageHero
        eyebrow="AI readiness & ROI hub"
        title="Evaluate your AI transformation needs."
        lede="Benchmark your organization on the five oAIRI pillars, score your first AI project, and size the savings. No sales call required."
      />
      <section className="bg-mist py-16 text-ink md:py-24">
        <div className="site">
          <h2 className="sr-only">Assessment tools</h2>
          <Suspense fallback={<p className="text-[18px]">Loading tools…</p>}>
            <AssessHub />
          </Suspense>
          <p className="mt-6 text-[14px] text-black/70">Your answers stay in your browser. They’re shared with the AI Advisor only when you open the chat.</p>
        </div>
      </section>
    </>
  );
}
