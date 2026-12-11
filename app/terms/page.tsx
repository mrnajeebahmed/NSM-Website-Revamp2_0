import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/terms",
  "Terms of use",
  "Terms for using the NSM Technologies website, its self-serve tools, and the indicative figures they show.",
);

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms"
        title="Terms of use"
        lede="These terms describe how to use this website and its self-serve tools. A delivery contract starts only when both sides sign a statement of work."
      />
      <article className="bg-white text-ink">
        <div className="site max-w-3xl space-y-6 py-16 text-[17px] leading-relaxed text-black/80 md:py-24">
          <p className="text-[15px] text-black/70">Effective 11 December 2026.</p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Using the site</h2>
          <p>
            {company.name} publishes this site to explain its services. Browsing it, using the assessment tools, or sending a strategy-call request does not create a delivery contract. A contract starts only when both sides sign a statement of work.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Tools and figures</h2>
          <p>
            The readiness assessment, decision engine, ROI calculator, and solution blueprint are directional. ROI hours assume 48 working weeks a year. Investment figures shown beside engagement models are indicative. An NSM architect can validate them with you. They are not a quote.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">What you own</h2>
          <p>
            Work we later build for you is scoped so you own the code, agents, prompts, data, and playbooks, deployed in your cloud where possible. That ownership is part of the signed engagement, not of using this website.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Acceptable use</h2>
          <p>
            Do not misuse the forms or the advisor to send unlawful content, to probe the system, or to submit other people’s personal data without a reason to contact us. We may refuse or delete a request that looks abusive.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Contact</h2>
          <p>
            Questions about these terms: <a className="text-accent" href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
      </article>
    </>
  );
}
