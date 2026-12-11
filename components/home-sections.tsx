"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CountUp, Reveal, useReducedMotion } from "@/components/motion";
import { ContactForm } from "@/components/contact-form";
import { quickQuestions, quickResult } from "@/lib/quick-check";
import { categories, servicesIn } from "@/lib/services";
import { solutions } from "@/lib/solutions";
import { steps, techThemes } from "@/lib/company";
import { industries } from "@/lib/industries";
import { images } from "@/lib/images";
import { HeroFlow } from "@/components/hero-flow";

export function Hero() {
  return (
    <section className="hero-screen dark-grid relative flex flex-col bg-black px-5 pb-4 pt-[88px] md:pt-24 text-white lg:justify-center lg:px-12 lg:pb-8 lg:pt-20">
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-stretch justify-start gap-4 lg:flex-row lg:items-center lg:justify-center lg:gap-10">
        <div className="w-full shrink-0 lg:w-[42%]">
          <Reveal as="h1" className="max-w-[14ch] text-[clamp(36px,11vw,44px)] lg:text-[clamp(44px,5vw,84px)] font-medium leading-[1.02] tracking-tight" immediate>
            Solve the operational work that costs you most.
          </Reveal>
          <p className="mt-5 max-w-xl text-[18px] leading-snug text-white/85">
            NSM’s architects build the AI system, ship it fast, and show the payback in hours and cost.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link className="pill" href="/assess">
              Assess your business
            </Link>
            <Link className="pill-ghost bg-black/80" href="/services">
              See services
            </Link>
          </div>
          <p className="mt-4 max-w-md text-[15px] leading-snug text-white/75 md:text-[16px]">
            A working proof in 2–3 weeks. You own what we build.
          </p>
        </div>
        <div className="lift min-h-[160px] w-full flex-1 overflow-hidden rounded-[28px] lg:h-[60vh] lg:w-[56%] lg:flex-none">
          <HeroFlow />
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...techThemes, ...techThemes];
  return (
    <section className="overflow-hidden border-y border-white/10 bg-black py-5 text-white" aria-label="Technology themes">
      <div className="marquee">
        {items.map((item, index) => (
          <span key={`${item.title}-${index}`} className="flex items-baseline gap-3 text-[15px]">
            <span className="text-accent">{item.title}</span>
            <span className="text-white/70">{item.text}</span>
          </span>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="bg-white text-ink">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-24 md:grid-cols-12 md:px-8 md:py-32">
        <div className="md:col-span-5">
          <p className="kicker text-accent">The NSM difference</p>
          <Reveal className="section-title mt-4">Fix the expensive work, not the slide deck.</Reveal>
        </div>
        <div className="md:col-span-7">
          <p className="text-[18px] leading-relaxed text-black/70 md:text-[20px]">
            Most teams don’t stall for lack of tools. They stall because the costly work is still done by hand. NSM’s architects design the system and ship it so the hours and the cost come back, and you own it.
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-6">
            <Stat value={5} suffix="×" label="Faster speed-to-lead" />
            <Stat value={80} suffix="%" label="Less manual data entry" />
            <Stat value={75} prefix="Up to " suffix="%" label="Tier-1 ticket deflection" />
            <Stat value={100} suffix="%" label="Client-owned IP" />
          </dl>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, suffix, prefix = "", label }: { value: number; suffix: string; prefix?: string; label: string }) {
  return (
    <div className="border-t border-black/10 pt-4">
      <dt className="text-[clamp(40px,5vw,68px)] font-medium leading-none tracking-tight">
        <CountUp value={value} prefix={prefix} suffix={suffix} />
      </dt>
      <dd className="mt-2 text-[15px] text-black/60">{label}</dd>
    </div>
  );
}

export function ServiceGrid() {
  return (
    <section className="bg-mist text-ink" id="services-home">
      <div className="mx-auto max-w-site px-5 py-24 md:px-8 md:py-32">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker text-accent">Services</p>
            <Reveal className="section-title mt-4 max-w-3xl">Four ways to move from idea to production.</Reveal>
          </div>
          <Link href="/services" className="pill-dark">
            All services
          </Link>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {categories.map((category, index) => (
            <article key={category.id} className="surface-card spotlight lift flex min-h-[320px] flex-col overflow-hidden">
              <Image
                src={images.categories[category.id].src}
                alt={images.categories[category.id].alt}
                width={images.categories[category.id].width}
                height={images.categories[category.id].height}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="media-in aspect-[4/3] w-full object-cover"
              />
              <div className="p-8 md:p-10">
                <p className="kicker text-black/70">0{index + 1}</p>
                <h3 className="mt-4 text-[clamp(32px,5vw,52px)] font-medium tracking-tight">{category.title}</h3>
                <p className="mt-3 max-w-md text-[17px] text-black/65">{category.blurb}</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {servicesIn(category.id).map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`} className="chip">
                      {service.menu}
                    </Link>
                  </li>
                ))}
              </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CaseStrip() {
  const track = useRef<HTMLDivElement | null>(null);
  const pin = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();
  const featured = solutions.slice(0, 6);

  useEffect(() => {
    const root = pin.current;
    const row = track.current;
    if (!root || !row || reduced) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      ctx = media;
      media.add("(min-width: 768px)", () => {
        const distance = () => row.scrollWidth - window.innerWidth + 48;
        gsap.to(row, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }, root);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [reduced]);

  return (
    <section className="dark-grid bg-black text-white" aria-label="Use cases">
      <div className="mx-auto flex max-w-site items-end justify-between px-5 pb-8 pt-20 md:px-8">
        <div>
          <p className="kicker text-white/70">Use cases</p>
          <h2 className="section-title mt-3 max-w-xl">Real work. Measurable impact.</h2>
        </div>
        <Link href="/solutions" className="pill-ghost hidden md:inline-flex">
          View all
        </Link>
      </div>
      <div className="flex gap-4 overflow-x-auto px-5 pb-16 md:hidden motion-reduce:md:flex">
        {featured.map((item, index) => (
          <CaseCard key={item.id} index={index} id={item.id} title={item.title} impact={item.impact} text={item.solution} href={`/solutions#${item.id}`} />
        ))}
      </div>
      <div ref={pin} className="hidden h-screen items-center overflow-hidden md:flex motion-reduce:md:hidden">
        <div ref={track} className="flex gap-5 pl-8">
          {featured.map((item, index) => (
            <CaseCard key={item.id} index={index} id={item.id} title={item.title} impact={item.impact} text={item.solution} href={`/solutions#${item.id}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseCard({
  index,
  id,
  title,
  impact,
  text,
  href,
}: {
  index: number;
  id: string;
  title: string;
  impact: string;
  text: string;
  href: string;
}) {
  const shot = images.cases[id as keyof typeof images.cases];
  return (
    <Link href={href} className="ink-card spotlight lift flex w-[min(82vw,420px)] shrink-0 flex-col overflow-hidden border border-white/10">
      {shot && (
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="420px" className="h-44 w-full object-cover md:h-52" />
      )}
      <div className="flex items-center justify-between p-7 md:px-10">
        <span className="kicker text-white/75">0{index + 1}</span>
        <span className="rounded-full bg-accent px-3 py-1 text-[13px] text-white">{impact}</span>
      </div>
      <div className="p-7 md:px-10 md:pb-10">
        <h3 className="text-[26px] font-medium leading-snug tracking-tight md:text-[30px]">{title}</h3>
        <p className="mt-4 text-[16px] leading-relaxed text-white/65">{text}</p>
      </div>
    </Link>
  );
}

export function QuickCheck() {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const done = step >= quickQuestions.length;
  const result = quickResult(score);

  return (
    <section className="bg-white text-ink">
      <div className="mx-auto grid max-w-site items-center gap-10 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
        <div>
          <p className="kicker text-accent">30-second check</p>
          <Reveal className="section-title mt-4">Not sure where AI fits?</Reveal>
          <p className="mt-5 text-[18px] text-black/70">
            Benchmark the foundations, then take the full five-pillar assessment, score a project, and size the savings. No sales call required.
          </p>
          <Link href="/assess" className="pill-dark mt-8">
            Open the assessment hub
          </Link>
        </div>
        <div className="rounded-[40px] bg-black p-6 text-white md:p-8" aria-live="polite">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-accent px-3 py-1 text-[12px]">Quick-Check · 30 sec</span>
            <span className="text-[13px] text-white/60">{done ? "Result" : `${step + 1} / ${quickQuestions.length}`}</span>
          </div>
          <div className="mb-5 flex gap-2" aria-hidden>
            {quickQuestions.map((_, index) => (
              <span key={index} className={`h-1 flex-1 rounded-full ${index < step || done ? "bg-accent" : "bg-white/15"}`} />
            ))}
          </div>
          {done ? (
            <div>
              <p className="kicker text-white/70">Indicative readiness</p>
              <p className="mt-2 text-[56px] font-medium leading-none tracking-tight text-accent">
                {result.value}
                <span className="text-[20px] text-white"> / 100 · {result.title}</span>
              </p>
              <p className="mt-3 text-[16px] text-white/75">{result.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/assess?tool=readiness" className="pill">
                  Get your full 5-pillar report
                </Link>
                <button
                  className="pill-ghost"
                  onClick={() => {
                    setStep(0);
                    setScore(0);
                  }}
                >
                  Restart
                </button>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-[26px] font-medium leading-tight tracking-tight">{quickQuestions[step].q}</h3>
              <div className="mt-5 grid gap-2">
                {quickQuestions[step].options.map(([label, points]) => (
                  <button
                    key={label}
                    className="rounded-full border border-white/15 px-4 py-3 text-left text-[16px] hover:bg-white hover:text-black"
                    onClick={() => {
                      setScore((current) => current + points);
                      setStep((current) => current + 1);
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="dark-grid bg-black text-white">
      <div className="mx-auto max-w-site px-5 py-24 md:px-8 md:py-32">
        <p className="kicker text-white/70">Delivery</p>
        <Reveal className="section-title mt-4 max-w-3xl">Six steps from the problem to production.</Reveal>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <li key={step.n} className="rounded-[32px] border border-white/10 p-6">
              <span className="kicker text-accent">{step.n}</span>
              <h3 className="mt-4 text-[26px] font-medium tracking-tight">{step.title}</h3>
              <p className="mt-2 text-[16px] text-white/65">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link href="/approach" className="pill mt-8">
          How we work
        </Link>
      </div>
    </section>
  );
}

export function IndustryRow() {
  return (
    <section className="bg-white text-ink">
      <div className="mx-auto max-w-site px-5 py-24 md:px-8 md:py-28">
        <div className="flex items-end justify-between gap-6">
          <Reveal className="section-title max-w-xl">Industries we build for.</Reveal>
          <Link href="/industries" className="hidden pill-dark md:inline-flex">
            All industries
          </Link>
        </div>
        <ul className="mt-10 divide-y divide-black/10 border-y border-black/10">
          {industries.map((industry, index) => (
            <li key={industry.slug}>
              <Link href={`/industries/${industry.slug}`} className="flex flex-col gap-2 py-6 md:flex-row md:items-center md:justify-between">
                <span className="kicker text-black/70">0{index + 1}</span>
                <span className="text-[28px] font-medium tracking-tight md:flex-1 md:px-8 md:text-[36px]">{industry.title}</span>
                <span className="max-w-md text-[16px] text-black/60">{industry.outcome}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const outcomes = [
  {
    stat: "5×",
    title: "Faster speed-to-lead",
    text: "Inbound inquiries read, scored, and booked onto a calendar before they go cold.",
    source: "Lead intake",
  },
  {
    stat: "80%",
    title: "Less manual data entry",
    text: "Orders, bills of lading, and invoices posted into the system of record.",
    source: "Document processing",
  },
  {
    stat: "60–75%",
    title: "Tier-1 tickets deflected",
    text: "Routine catalog and policy questions resolved, with the source attached.",
    source: "Customer concierge",
  },
  {
    stat: "½",
    title: "The ramp for new hires",
    text: "Cited answers from handbooks and project files, available on day one.",
    source: "SOP copilots",
  },
];

export function OutcomeSlider() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduced || paused || window.innerWidth < 768) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % outcomes.length), 4200);
    return () => window.clearInterval(timer);
  }, [reduced, paused]);

  const item = outcomes[index];
  return (
    <section className="bg-mist text-ink" aria-roledescription="carousel" aria-label="Measured outcomes">
      <div
        className="mx-auto grid max-w-site gap-8 px-5 py-24 md:grid-cols-[1fr_1.2fr] md:px-8 md:py-32"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div>
          <p className="kicker text-accent">Measured outcomes</p>
          <h2 className="section-title mt-4">What the work is scored on.</h2>
          <p className="mt-4 max-w-md text-[16px] text-black/60">
            The current site publishes typical impacts, not named client quotes. These are the numbers engagements are scoped toward.
          </p>
          <div className="mt-8 flex gap-2">
            <button className="pill-dark" onClick={() => setIndex((current) => (current + outcomes.length - 1) % outcomes.length)} aria-label="Previous">
              Previous
            </button>
            <button className="pill-dark" onClick={() => setIndex((current) => (current + 1) % outcomes.length)} aria-label="Next">
              Next
            </button>
          </div>
        </div>
        <article className="surface-card flex min-h-[340px] flex-col justify-between p-8 md:p-12" aria-live="polite">
          <p className="text-[clamp(64px,8vw,120px)] font-medium leading-none tracking-tight">{item.stat}</p>
          <div>
            <h3 className="text-[32px] font-medium tracking-tight">{item.title}</h3>
            <p className="mt-3 text-[18px] text-black/70">{item.text}</p>
            <p className="kicker mt-6 text-black/70">{item.source}</p>
          </div>
        </article>
      </div>
    </section>
  );
}

export function ContactBand() {
  return (
    <section className="dark-grid bg-black text-white" id="contact-band">
      <div className="mx-auto grid max-w-site gap-12 px-5 py-24 md:grid-cols-2 md:px-8 md:py-32">
        <div>
          <p className="kicker text-white/70">Contact</p>
          <h2 className="section-title mt-4">Let’s map your first AI win.</h2>
          <p className="mt-5 max-w-md text-[18px] text-white/70">
            Tell us the workflow. If you’ve used the assessment tools, your results come with the note so we can skip the basics.
          </p>
          <ul className="mt-8 space-y-3 text-[16px] text-white/75">
            <li>A 20-minute call with a senior architect</li>
            <li>2–3 prioritized opportunities with rough ROI</li>
            <li>No slides, no obligation</li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
