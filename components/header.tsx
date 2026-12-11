"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { Lockup } from "@/components/logo";
import { categories, services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { solutions } from "@/lib/solutions";
import { images } from "@/lib/images";

const tools = [
  { href: "/assess?tool=readiness", title: "AI Readiness (oAIRI)", text: "15 questions across 5 oAIRI pillars" },
  { href: "/assess?tool=project", title: "Project Decision Engine", text: "Score and rank AI projects" },
  { href: "/assess?tool=roi", title: "ROI Calculator", text: "Savings and payback in seconds" },
  { href: "/assess?tool=recommender", title: "Find Your First AI Win", text: "A blueprint in three clicks" },
];

type Panel = "services" | "industries" | "solutions" | "tools" | "company";

export function Header() {
  const [panel, setPanel] = useState<Panel | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPanel(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1280px)");
    const closeMenus = () => {
      setMobile(false);
      setPanel(null);
    };
    desktop.addEventListener("change", closeMenus);
    return () => desktop.removeEventListener("change", closeMenus);
  }, []);

  function toggle(next: Panel) {
    setPanel((current) => (current === next ? null : next));
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-[background,backdrop-filter] duration-300 ${mobile ? "bg-black" : scrolled || panel ? "border-b border-white/10 bg-black/70 backdrop-blur-xl" : "bg-gradient-to-b from-black/80 to-transparent"}`}
      onMouseLeave={() => setPanel(null)}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) {
          setMobile(false);
          setPanel(null);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setMobile(false);
          setPanel(null);
        }
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-site items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Link href="/" className="flex items-center" aria-label="NSM Technologies home" onClick={() => setPanel(null)}>
          <Lockup className="h-11 w-auto md:h-14" />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          <NavButton id="services" open={panel} onOpen={toggle} label="Services" />
          <NavButton id="industries" open={panel} onOpen={toggle} label="Industries" />
          <NavButton id="solutions" open={panel} onOpen={toggle} label="Solutions" />
          <NavButton id="tools" open={panel} onOpen={toggle} label="AI Readiness" />
          <NavButton id="company" open={panel} onOpen={toggle} label="Company" />
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="pill hidden sm:inline-flex">
            Book a call
          </Link>
          <button
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 xl:hidden"
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            onClick={() => {
              setMobile((value) => !value);
              setPanel(null);
            }}
          >
            <span className="sr-only">Menu</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {mobile ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {panel && (
        <div id={`mega-${panel}`} data-lenis-prevent className="hidden max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-white/10 bg-white text-ink xl:block" onMouseEnter={() => setPanel(panel)}>
          <div className="mx-auto grid max-w-site gap-10 px-8 py-10 xl:grid-cols-[180px_1fr_280px]">
            <MegaIntro panel={panel} />
            <MegaLinks panel={panel} onNavigate={() => setPanel(null)} />
            <MegaFeature panel={panel} onNavigate={() => setPanel(null)} />
          </div>
        </div>
      )}

      {mobile && (
        <div data-lenis-prevent className="h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain md:h-[calc(100dvh-80px)] border-t border-white/10 bg-black px-5 py-6 xl:hidden">
          <MobileGroup title="Services" href="/services" onNavigate={() => setMobile(false)}>
            {services.map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setMobile(false)} className="block py-2 text-white/80">
                {service.menu}
              </Link>
            ))}
          </MobileGroup>
          <MobileGroup title="Industries" href="/industries" onNavigate={() => setMobile(false)}>
            {industries.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`} onClick={() => setMobile(false)} className="block py-2 text-white/80">
                {industry.menu}
              </Link>
            ))}
          </MobileGroup>
          <MobileGroup title="Solutions" href="/solutions" onNavigate={() => setMobile(false)}>
            <Link href="/products/agentguard" onClick={() => setMobile(false)} className="block py-2 text-white/80">
              NSM AgentGuard
            </Link>
            {solutions.slice(0, 4).map((solution) => (
              <Link key={solution.id} href={`/solutions#${solution.id}`} onClick={() => setMobile(false)} className="block py-2 text-white/80">
                {solution.title}
              </Link>
            ))}
          </MobileGroup>
          <MobileGroup title="AI Readiness" href="/assess" onNavigate={() => setMobile(false)}>
            {tools.map((tool) => (
              <Link key={tool.href} href={tool.href} onClick={() => setMobile(false)} className="block py-2 text-white/80">
                {tool.title}
              </Link>
            ))}
          </MobileGroup>
          <MobileGroup title="Company" href="/about" onNavigate={() => setMobile(false)}>
            <Link href="/approach" onClick={() => setMobile(false)} className="block py-2 text-white/80">How we work</Link>
            <Link href="/about" onClick={() => setMobile(false)} className="block py-2 text-white/80">About</Link>
            <Link href="/contact" onClick={() => setMobile(false)} className="block py-2 text-white/80">Contact</Link>
          </MobileGroup>
          <Link href="/assess" className="pill mt-6 w-full" onClick={() => setMobile(false)}>
            Assess your business
          </Link>
        </div>
      )}
    </header>
  );
}

function NavButton({
  id,
  label,
  open,
  onOpen,
}: {
  id: Panel;
  label: string;
  open: Panel | null;
  onOpen: (id: Panel) => void;
}) {
  const expanded = open === id;
  return (
    <button
      className={`rounded-full px-3.5 py-2.5 text-[16px] ${expanded ? "bg-white text-black" : "text-white/85 hover:text-white"}`}
      aria-expanded={expanded}
      aria-controls={`mega-${id}`}
      onMouseEnter={() => onOpen(id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
          event.preventDefault();
          onOpen(id);
        }
      }}
      onClick={() => onOpen(id)}
    >
      {label}
    </button>
  );
}

function MegaIntro({ panel }: { panel: Panel }) {
  const copy: Record<Panel, { kicker: string; href: string; label: string; text: string }> = {
    services: { kicker: "Services", href: "/services", label: "All services", text: "Four groups. One path from the problem to production." },
    industries: { kicker: "Industries", href: "/industries", label: "All industries", text: "Where the same systems show up in daily operations." },
    solutions: { kicker: "Solutions", href: "/solutions", label: "Solutions matrix", text: "Real use cases, filterable by function." },
    tools: { kicker: "AI Readiness", href: "/assess", label: "Open the hub", text: "Self-service diagnostics. No sales call required." },
    company: { kicker: "Company", href: "/about", label: "About NSM", text: "Practical intelligence for ambitious businesses." },
  };
  const item = copy[panel];
  return (
    <div>
      <p className="kicker text-accent">{item.kicker}</p>
      <p className="mt-4 text-[16px] leading-snug text-black/70">{item.text}</p>
      <Link href={item.href} className="mt-6 inline-flex text-[15px] font-medium text-black">
        {item.label} →
      </Link>
    </div>
  );
}

function MegaLinks({ panel, onNavigate }: { panel: Panel; onNavigate: () => void }) {
  if (panel === "services") {
    return (
      <div className="grid gap-8 sm:grid-cols-2">
        {categories.map((category) => (
          <div key={category.id}>
            <p className="kicker text-black/70">{category.title}</p>
            <ul className="mt-3 space-y-2">
              {services
                .filter((service) => service.category === category.id)
                .map((service) => (
                  <li key={service.slug}>
                    <Link href={`/services/${service.slug}`} onClick={onNavigate} className="block rounded-2xl border border-black/10 px-3 py-2">
                      <span className="block text-[16px] font-medium">{service.menu}</span>
                      <span className="block text-[14px] text-black/70">{service.summary}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    );
  }
  if (panel === "industries") {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {industries.map((industry) => (
          <li key={industry.slug}>
            <Link href={`/industries/${industry.slug}`} onClick={onNavigate} className="block overflow-hidden rounded-3xl border border-black/10">
              <span className="relative block h-24">
                <Image src={images.industries[industry.slug as keyof typeof images.industries].src} alt="" fill className="object-cover" sizes="240px" />
              </span>
              <span className="block px-4 py-3">
                <span className="block font-medium">{industry.title}</span>
                <span className="mt-1 block text-[14px] text-black/70">{industry.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  if (panel === "solutions") {
    return (
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <p className="kicker text-black/70">By function</p>
          <ul className="mt-3 space-y-2 text-[16px]">
            {["Sales & Marketing", "Customer Operations", "Finance & Admin", "Supply Chain & Logistics", "Healthcare & Services"].map((item) => (
              <li key={item}>
                <Link href={`/solutions?f=${encodeURIComponent(item)}`} onClick={onNavigate} className="block rounded-2xl border border-black/10 px-3 py-2">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
          <p className="kicker mt-6 text-black/70">Products</p>
          <Link href="/products/agentguard" onClick={onNavigate} className="mt-3 block rounded-2xl border border-black/10 px-3 py-2">
            <span className="block font-medium">NSM AgentGuard</span>
            <span className="text-[14px] text-black/70">AI agent governance and interactive demos</span>
          </Link>
        </div>
        <div>
          <p className="kicker text-black/70">Popular</p>
          <ul className="mt-3 space-y-3">
            {solutions.slice(0, 4).map((solution) => (
              <li key={solution.id}>
                <Link href={`/solutions#${solution.id}`} onClick={onNavigate} className="block rounded-2xl border border-black/10 px-3 py-2">
                  <span className="block font-medium">{solution.title}</span>
                  <span className="text-[14px] text-black/70">{solution.impact}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
  if (panel === "tools") {
    return (
      <ul className="grid gap-3 sm:grid-cols-2">
        {tools.map((tool) => (
          <li key={tool.href}>
            <Link href={tool.href} onClick={onNavigate} className="block rounded-3xl border border-black/10 px-4 py-4">
              <span className="block font-medium">{tool.title}</span>
              <span className="text-[14px] text-black/70">{tool.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    );
  }
  const company = [
    { href: "/approach", title: "Delivery approach", text: "Six steps from the problem to production" },
    { href: "/approach#engagement", title: "Engagement models", text: "Sprint, build, and managed operations" },
    { href: "/about", title: "About us", text: "Philosophy, ownership, and stack" },
    { href: "/about#stack", title: "Model-agnostic stack", text: "OpenAI, Claude, Gemini, Llama" },
    { href: "/contact", title: "Contact", text: "Book a free strategy call" },
  ];
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {company.map((item) => (
        <li key={item.href}>
          <Link href={item.href} onClick={onNavigate} className="block rounded-2xl border border-black/10 px-3 py-3">
            <span className="block font-medium">{item.title}</span>
            <span className="text-[14px] text-black/70">{item.text}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function MegaFeature({ panel, onNavigate }: { panel: Panel; onNavigate: () => void }) {
  const feature: Record<Panel, { href: string; kicker: string; title: string; image: string; alt: string }> = {
    services: { href: "/services/knowledge-copilots", kicker: "Featured", title: "Turn your SOPs into a secure AI copilot", image: images.featured.services.src, alt: images.featured.services.alt },
    industries: { href: "/industries/healthcare", kicker: "Care services", title: "Intake and policy answers, with a person on the sensitive fields", image: images.featured.industries.src, alt: images.featured.industries.alt },
    solutions: { href: "/assess?tool=recommender", kicker: "Find your fit", title: "A tailored solution blueprint in three clicks", image: images.featured.solutions.src, alt: images.featured.solutions.alt },
    tools: { href: "/assess?tool=readiness", kicker: "10 minutes", title: "Benchmark your maturity on the five oAIRI pillars", image: images.featured.tools.src, alt: images.featured.tools.alt },
    company: { href: "/contact", kicker: "Talk to an architect", title: "Book a free 20-minute strategy call", image: images.featured.company.src, alt: images.featured.company.alt },
  };
  const item = feature[panel];
  return (
    <Link href={item.href} onClick={onNavigate} className="flex min-h-[280px] flex-col overflow-hidden rounded-[32px] bg-black text-white">
      <span className="relative block h-40">
        <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="280px" />
      </span>
      <span className="flex flex-1 flex-col justify-between p-6">
        <span className="kicker text-white">{item.kicker}</span>
        <span>
          <span className="block text-[22px] font-medium leading-tight tracking-tight">{item.title}</span>
          <span className="mt-3 block text-[14px] text-white/80">Explore →</span>
        </span>
      </span>
    </Link>
  );
}

function MobileGroup({
  title,
  href,
  children,
  onNavigate,
}: {
  title: string;
  href: string;
  children: ReactNode;
  onNavigate: () => void;
}) {
  return (
    <details className="group border-b border-white/10 py-3">
      <summary className="flex cursor-pointer list-none items-center justify-between text-[18px] font-medium">
        {title}
        <span aria-hidden="true" className="text-white/70 group-open:rotate-45">
          +
        </span>
      </summary>
      <div className="pb-2 pt-2 pl-1">
        <Link href={href} onClick={onNavigate} className="block py-2 text-accent">
          View all
        </Link>
        {children}
      </div>
    </details>
  );
}
