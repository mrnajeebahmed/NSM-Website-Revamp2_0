import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { SolutionsMatrix } from "@/components/solutions-matrix";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/solutions",
  "Solutions & Use Cases",
  "Real AI use cases for growing businesses, filterable by sales, customer operations, finance, supply chain, and healthcare.",
);

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions matrix"
        title="Real AI use cases for growing businesses."
        lede="Filter by department to see how automation takes on everyday operational work."
      />
      <section className="bg-mist py-16 text-ink md:py-24">
        <div className="site">
          <h2 className="sr-only">Use cases</h2>
          <Suspense fallback={<p>Loading use cases…</p>}>
            <SolutionsMatrix />
          </Suspense>
        </div>
      </section>
    </>
  );
}
