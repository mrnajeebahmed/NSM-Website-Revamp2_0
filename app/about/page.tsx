import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { company, stack, values } from "@/lib/company";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/about",
  "About NSM",
  "Meet NSM Technologies, an AI consulting and software engineering team building workflow automation, AI agents and business integrations for growing companies.",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About NSM Technologies"
        title="Practical intelligence for ambitious businesses."
        lede="NSM Technologies is an AI consulting and software engineering company. Our architects and engineers help growing businesses automate workflows, build AI agents and connect them to existing software."
      />
      <section className="bg-white text-ink">
        <div className="site grid items-center gap-8 pt-12 md:grid-cols-2 md:pt-16">
          <div className="lift overflow-hidden rounded-[28px]">
            <Image src={images.about.src} alt={images.about.alt} width={images.about.width} height={images.about.height} sizes="(min-width: 768px) 50vw, 100vw" className="photo" />
          </div>
          <p className="text-[18px] leading-relaxed text-black/75">Architects and engineers on the same system, from the first opportunity through handover.</p>
        </div>
        <div className="site grid gap-5 py-16 md:grid-cols-3 md:py-24">
          {values.map((value) => (
            <article key={value.title} className="rounded-[36px] bg-mist p-7">
              <h2 className="text-[26px] font-medium tracking-tight">{value.title}</h2>
              <p className="mt-3 text-[16px] text-black/70">{value.text}</p>
            </article>
          ))}
        </div>
        <div className="bg-black text-white">
          <div className="mx-auto grid max-w-site gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
            <div>
              <p className="kicker text-accent">Ownership</p>
              <h2 className="mt-3 text-[clamp(32px,4vw,52px)] font-medium leading-tight tracking-tight">
                You own the system we build.
              </h2>
            </div>
            <div className="text-[18px] leading-relaxed text-white/75">
              <p>
                The public site does not publish a street address, phone number, or social profiles, so this page does not invent them.
              </p>
              <p className="mt-4">
                You work with the architects who scope the engagement. Weekly demos run on real business data. Documentation and training are part of handover, so your team can own the system.
              </p>
              <a className="pill mt-8" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </div>
          </div>
        </div>
        <div id="stack" className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <p className="kicker text-accent">Model-agnostic technology stack</p>
          <h2 className="mt-3 max-w-3xl text-[clamp(32px,4vw,52px)] font-medium leading-tight tracking-tight">The stack we build on</h2>
          <p className="mt-4 max-w-3xl text-[17px] text-black/70">
            We choose models and platforms per use case for accuracy, cost, latency and data residency, and design for portability so you’re never locked in.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {stack.map((group) => (
              <article key={group.title} className="rounded-[32px] border border-black/10 p-6">
                <h3 className="text-[20px] font-medium">{group.title}</h3>
                <ul className="mt-4 space-y-2 text-[16px] text-black/75">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-12 rounded-[36px] bg-mist p-8">
            <h2 className="text-[28px] font-medium tracking-tight">Let’s find your highest-ROI AI opportunity.</h2>
            <p className="mt-3 max-w-2xl text-[16px] text-black/70">A free 20-minute strategy call with an NSM architect, with no slides and no obligation.</p>
            <Link href="/contact" className="pill-dark mt-6">
              Book a strategy call
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
