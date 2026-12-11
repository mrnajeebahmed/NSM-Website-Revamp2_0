import type { Metadata } from "next";
import { ServicesIndex } from "@/components/services-index";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/services",
  "Services",
  "AI strategy, governance, workflow automation, document intelligence, knowledge copilots, and the engineering underneath. Outcome-scoped services from NSM Technologies.",
);

export default function ServicesPage() {
  return <ServicesIndex />;
}
