import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { industries } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/industries",
  "Industries",
  "How NSM applies AI strategy, automation, and copilots in healthcare, logistics, finance operations, commerce, and professional services.",
);

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Same engineering. Different operational pressure."
        lede="NSM does not publish a client logo wall. These pages group the use cases already on the site by the kind of operation they serve."
      />
      <section className="bg-white text-ink">
        <div className="site grid gap-5 py-16 md:grid-cols-2 md:py-24">
          {industries.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`} className="surface-card spotlight lift block overflow-hidden bg-mist">
              <Image
                src={images.industries[industry.slug as keyof typeof images.industries].src}
                alt={images.industries[industry.slug as keyof typeof images.industries].alt}
                width={2560}
                height={1440}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="photo"
              />
              <span className="block p-8">
              <h2 className="text-[32px] font-medium tracking-tight">{industry.title}</h2>
              <p className="mt-3 text-[17px] text-black/70">{industry.outcome}</p>
              <span className="mt-6 inline-block text-[15px] font-medium">See the work →</span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
