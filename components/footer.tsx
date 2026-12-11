import Link from "next/link";
import { Lockup } from "@/components/logo";
import { company } from "@/lib/company";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="bg-black text-white [&_a:hover]:underline [&_a]:underline-offset-4">
      <div className="mx-auto grid max-w-site gap-9 px-5 pb-14 xl:gap-12 pt-16 sm:grid-cols-2 lg:grid-cols-12 md:px-8">
        <div className="lg:col-span-4">
          <Link href="/" className="inline-flex" aria-label="NSM Technologies home">
            <Lockup tone="white" className="h-12 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm text-[16px] leading-relaxed text-white/70">
            {company.tagline} From first opportunity to production operations, built for growing businesses.
          </p>
          <a className="mt-4 inline-block text-[16px] text-accent" href={`mailto:${company.email}`}>
            {company.email}
          </a>
        </div>
        <div className="lg:col-span-3">
          <p className="kicker text-white/75">Services</p>
          <ul className="mt-4 space-y-2 text-[16px] text-white/80">
            <li><Link href="/services">All services</Link></li>
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`}>{service.menu}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="kicker text-white/75">Products</p>
          <Link className="mb-7 mt-4 block text-base" href="/products/agentguard">NSM AgentGuard</Link>
          <p className="kicker text-white/75">Tools</p>
          <ul className="mt-4 space-y-2 text-[16px] text-white/80">
            <li><Link href="/assess?tool=readiness">AI Readiness (oAIRI)</Link></li>
            <li><Link href="/assess?tool=project">Project Decision Engine</Link></li>
            <li><Link href="/assess?tool=roi">ROI Calculator</Link></li>
            <li><Link href="/assess?tool=recommender">Find Your First AI Win</Link></li>
            <li><Link href="/solutions">Use cases</Link></li>
            <li><Link href="/industries">Industries</Link></li>
          </ul>
        </div>
        <div className="lg:col-span-2">
          <p className="kicker text-white/75">Company</p>
          <ul className="mt-4 space-y-2 text-[16px] text-white/80">
            <li><Link href="/about">About NSM</Link></li>
            <li><Link href="/approach">How we work</Link></li>
            <li><Link href="/contact">Book a strategy call</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
            <li><Link href="/terms">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="site flex flex-col gap-2 border-t border-white/10 pb-24 pt-6 text-[14px] text-white/75 md:flex-row md:justify-between">
        <span>© {new Date().getFullYear()} NSM Technologies. All rights reserved.</span>
        <span className="inline-flex flex-wrap gap-x-2">
          <span className="whitespace-nowrap">Model-agnostic</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">100% client-owned</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">No vendor lock-in</span>
        </span>
      </div>
    </footer>
  );
}
