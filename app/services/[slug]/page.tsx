import { ServiceSchema } from "@/components/service-schema";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { solutions } from "@/lib/solutions";

const contactChoice = {
  strategy: "Strategy",
  automation: "Automation",
  applied: "Copilots",
  engineering: "Integration",
} as const;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return params.then(({ slug }) => {
    const service = getService(slug);
    if (!service) return { title: "Service" };
    const description = `${service.outcome} ${service.timeline}`;
    return pageMeta(`/services/${service.slug}`, service.title, description);
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = solutions.filter((solution) => service.solutions.includes(solution.id));
  const shot = images.categories[service.category];
  const choice = service.slug === "product-engineering" ? "Product engineering" : contactChoice[service.category];

  return (
    <>
      <ServiceSchema path={`/services/${service.slug}`} name={service.title} description={service.intro} />
      <PageHero eyebrow="Service" title={service.title} lede={service.outcome} />
      <article className="bg-white text-ink">
        <div className="site grid gap-12 py-16 md:grid-cols-[1.3fr_0.7fr] md:py-24">
          <div>
            <nav className="mb-6 text-[15px] text-black/70" aria-label="Breadcrumb">
              <Link href="/services" className="text-accent">All services</Link>
              <span aria-hidden="true"> / </span>
              <span>{service.title}</span>
            </nav>
            <div className="lift mb-8 overflow-hidden rounded-[28px]">
              <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="(min-width: 768px) 42vw, 100vw" className="photo" />
            </div>
            <p className="text-[18px] leading-relaxed text-black/75 md:text-[20px]">{service.intro}</p>
            <h2 className="mt-10 text-[28px] font-medium tracking-tight">What we do</h2>
            <ul className="mt-4 space-y-3">
              {service.what.map((item) => (
                <li key={item} className="rounded-3xl bg-mist px-5 py-4 text-[16px]">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-[36px] bg-black p-7 text-white">
            <p className="kicker text-accent">Deliverable</p>
            <p className="mt-4 text-[20px] leading-snug">{service.deliverable}</p>
            <p className="mt-6 text-[15px] text-white/65">{service.timeline}</p>
            <Link href={`/contact?service=${encodeURIComponent(choice)}`} className="pill mt-8">
              Discuss this service
            </Link>
          </aside>
        </div>
        {related.length > 0 && (
          <div className="mx-auto max-w-site px-5 pb-20 md:px-8">
            <h2 className="text-[32px] font-medium tracking-tight">Related use cases</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {related.map((solution) => (
                <Link key={solution.id} href={`/solutions#${solution.id}`} className="rounded-[32px] border border-black/10 p-6">
                  <p className="text-[13px] text-accent">{solution.impact}</p>
                  <h3 className="mt-2 text-[22px] font-medium tracking-tight">{solution.title}</h3>
                  <p className="mt-2 text-[15px] text-black/65">{solution.bottleneck}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </>
  );
}
