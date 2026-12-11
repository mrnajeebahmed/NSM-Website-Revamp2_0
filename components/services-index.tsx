import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";
import { categories, servicesIn } from "@/lib/services";

export function ServicesIndex() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="From first opportunity to production operations."
        lede="Comprehensive AI and digital work for growing businesses that are ready to leave the pilot graveyard. Four groups, each with a deliverable you can hold someone to."
      />
      <div className="bg-white text-ink">
        {categories.map((category) => (
          <section key={category.id} id={`group-${category.id}`} className="site py-16 md:py-24">
            <div className="lift mb-8 overflow-hidden rounded-[28px] md:rounded-[36px]">
              <Image
                src={images.categories[category.id].src}
                alt={images.categories[category.id].alt}
                width={images.categories[category.id].width}
                height={images.categories[category.id].height}
                sizes="(min-width: 768px) 1100px, 100vw"
                className="photo media-in"
              />
            </div>
            <p className="kicker text-accent">{category.title}</p>
            <h2 className="section-title mt-4 max-w-4xl">{category.blurb}</h2>
            <div className="mt-8 grid gap-4">
              {servicesIn(category.id).map((service) => (
                <article key={service.slug} id={service.anchor} className="rounded-[36px] bg-mist p-6 md:p-8">
                  <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-start">
                    <div>
                      <h3 className="text-[clamp(27px,8vw,32px)] font-medium leading-tight tracking-tight lg:text-[40px]">{service.title}</h3>
                      <p className="mt-3 text-[17px] text-black/70">{service.outcome}</p>
                      <p className="mt-3 text-[16px] text-black/70">{service.intro}</p>
                    </div>
                    <div className="lg:pr-16">
                      <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-black/70">Deliverable</p>
                      <p className="mt-2 text-[16px]">{service.deliverable}</p>
                      <p className="mt-4 text-[14px] text-black/70">{service.timeline}</p>
                      <Link href={`/services/${service.slug}`} className="pill-dark mt-6">
                        Explore service<span className="sr-only"> — {service.menu}</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
        <section className="bg-black py-20 text-white">
          <div className="site flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <h2 className="section-title max-w-xl">Not sure which capability you need first?</h2>
            <Link href="/assess?tool=recommender" className="pill">
              Answer 3 quick questions
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
