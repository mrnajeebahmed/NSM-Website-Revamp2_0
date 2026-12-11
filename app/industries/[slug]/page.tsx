import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";
import { getIndustry, industries } from "@/lib/industries";
import { getService } from "@/lib/services";
import { solutions } from "@/lib/solutions";

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const industry = getIndustry(slug);
    if (!industry) return { title: "Industry" };
    const description = `AI and automation for ${industry.title.toLowerCase()} from NSM Technologies. ${industry.outcome}`;
    return pageMeta(`/industries/${industry.slug}`, `AI for ${industry.title}`, description);
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  const relatedServices = industry.services.map((item) => getService(item)).filter(Boolean);
  const relatedSolutions = solutions.filter((solution) => industry.solutions.includes(solution.id));

  return (
    <>
      <PageHero eyebrow="Industry" title={industry.title} lede={industry.outcome} />
      <article className="bg-white text-ink">
        <div className="site grid items-center gap-8 py-12 md:grid-cols-2 md:py-16">
          <div className="lift overflow-hidden rounded-[28px]">
            <Image
              src={images.industries[industry.slug as keyof typeof images.industries].src}
              alt={images.industries[industry.slug as keyof typeof images.industries].alt}
              width={2560}
              height={1440}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="photo"
            />
          </div>
          <p className="text-[18px] leading-relaxed text-black/75 md:text-[20px]">{industry.intro}</p>
        </div>
        <div className="site pb-16 md:pb-24">
          <h2 className="text-[32px] font-medium tracking-tight">Where it shows up</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {industry.pressures.map((pressure) => (
              <li key={pressure} className="rounded-[28px] bg-mist p-5 text-[16px]">
                {pressure}
              </li>
            ))}
          </ul>
          <h2 className="mt-14 text-[32px] font-medium tracking-tight">Services</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {relatedServices.map((service) =>
              service ? (
                <Link key={service.slug} href={`/services/${service.slug}`} className="chip">
                  {service.menu}
                </Link>
              ) : null,
            )}
          </div>
          <h2 className="mt-14 text-[32px] font-medium tracking-tight">Use cases</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {relatedSolutions.map((solution) => (
              <Link key={solution.id} href={`/solutions#${solution.id}`} className="rounded-[32px] border border-black/10 p-6">
                <p className="text-[13px] text-accent">{solution.impact}</p>
                <h3 className="mt-2 text-[22px] font-medium tracking-tight">{solution.title}</h3>
                <p className="mt-2 text-[15px] text-black/65">{solution.solution}</p>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
