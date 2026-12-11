import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { company, expectations } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/contact",
  "Contact & Strategy Call",
  "Book a free 20-minute strategy call with an NSM architect. Tell us the workflow. Assessment results can come with the note.",
);

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact & strategy call"
        title="Let’s map your first AI win."
        lede="Tell us about your workflow. If you’ve used our assessment tools, your results are attached automatically so we can skip the basics."
      />
      <section className="bg-black text-white">
        <div className="mx-auto grid max-w-site gap-12 px-5 py-16 md:grid-cols-[0.8fr_1.2fr] md:px-8 md:py-24">
          <div>
            <h2 className="text-[28px] font-medium tracking-tight">What to expect</h2>
            <ul className="mt-5 space-y-3 text-[16px] text-white/75">
              {expectations.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
            <p className="mt-8 text-[16px] text-white/70">Haven’t assessed yet?</p>
            <Link href="/assess?tool=readiness" className="mt-3 inline-block text-accent">
              Start the 10-minute assessment
            </Link>
            <p className="mt-6 text-[16px]">
              Prefer email?{" "}
              <a className="text-accent" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
          </div>
          <Suspense fallback={<p>Loading the form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}
