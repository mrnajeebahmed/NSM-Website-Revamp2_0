import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { engagements, faqs, steps } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/approach",
  "How We Work",
  "Six steps from the operational problem to a production system, and three ways to engage NSM Technologies. A proof in 2–3 weeks, a build in 6–10.",
);

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="Built for speed, transparency, and ownership."
        lede="A proven, outcome-scoped delivery model that gets working systems into your operations in weeks, with no black boxes."
      />
      <section className="bg-white text-ink">
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <p className="kicker text-accent">Delivery lifecycle</p>
          <h2 className="mt-3 text-[clamp(32px,4vw,52px)] font-medium tracking-tight">Six steps from the problem to production</h2>
          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <li key={step.n} className="rounded-[32px] bg-mist p-6">
                <span className="kicker text-accent">{step.n}</span>
                <h3 className="mt-3 text-[24px] font-medium">{step.title}</h3>
                <p className="mt-2 text-[16px] text-black/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div id="engagement" className="bg-black text-white">
          <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
            <p className="kicker text-white/70">Engagement models</p>
            <h2 className="mt-3 max-w-3xl text-[clamp(32px,4vw,52px)] font-medium tracking-tight">Transparent ways to work together</h2>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {engagements.map((model) => (
                <article key={model.title} className="flex flex-col rounded-[36px] border border-white/10 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="kicker text-accent">{model.time}</p>
                    {model.popular && <span className="rounded-full bg-accent px-3 py-1 text-[12px]">Most popular</span>}
                  </div>
                  <h3 className="mt-4 text-[26px] font-medium leading-tight">{model.title}</h3>
                  <p className="mt-3 text-[16px] text-white/70">{model.text}</p>
                  <ul className="mt-5 space-y-2 text-[15px] text-white/80">
                    {model.points.map((point) => (
                      <li key={point}>· {point}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-[14px] text-white/70">{model.investment}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-site px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-[clamp(32px,4vw,52px)] font-medium tracking-tight">No vendor lock-in. Ever.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              ["You own everything", "Code, agents, prompts, data pipelines and playbooks are yours, deployed in your cloud where possible."],
              ["No model lock-in", "A gateway architecture lets you switch between OpenAI, Claude, Gemini or open-weight models without a rewrite."],
              ["Governed by design", "Accuracy evals, guardrails, audit logs and human-in-the-loop review are built in, not bolted on."],
            ].map(([title, text]) => (
              <article key={title} className="rounded-[32px] bg-mist p-6">
                <h3 className="text-[22px] font-medium">{title}</h3>
                <p className="mt-3 text-[16px] text-black/70">{text}</p>
              </article>
            ))}
          </div>
          <h2 className="mt-16 text-[32px] font-medium tracking-tight">Questions the advisor already answers</h2>
          <div className="mt-6 divide-y divide-black/10 border-y border-black/10">
            {faqs.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="cursor-pointer text-[18px] font-medium">{item.q}</summary>
                <p className="mt-3 max-w-3xl text-[16px] text-black/70">{item.a}</p>
              </details>
            ))}
          </div>
          <Link href="/contact" className="pill-dark mt-10">
            Start with an AI Opportunity Sprint
          </Link>
        </div>
      </section>
    </>
  );
}
