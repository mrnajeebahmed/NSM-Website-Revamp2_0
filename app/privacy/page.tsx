import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/company";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/privacy",
  "Privacy policy",
  "How NSM Technologies handles contact-form, advisor, and assessment data, and how to ask for access or deletion.",
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        lede="How NSM Technologies handles information you send through this website, and how to reach us about it."
      />
      <article className="bg-white text-ink">
        <div className="site max-w-3xl space-y-6 py-16 text-[17px] leading-relaxed text-black/80 md:py-24">
          <p className="text-[15px] text-black/70">Effective 11 December 2026.</p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Who we are</h2>
          <p>
            The controller for this website is {company.name}. Privacy requests go to{" "}
            <a className="text-accent" href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Why we use the data</h2>
          <p>
            We use contact details to reply to a strategy-call request you send, and server logs to operate and rate-limit the site. That is the legitimate interest in responding to a request you initiated, and in keeping the site available.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Contact form</h2>
          <p>
            If you request a strategy call, we store your name, business email, company, role if you give one, the service and budget you select, and the workflow summary you write. If you have used the assessment tools in this browser, a short note of those results (readiness level, project score, savings estimate, or blueprint title) can be stored with the request. We use this to reply. We do not sell it.
          </p>
          <p>
            The record is kept so we can reply, and a copy is emailed to {company.email}. We keep strategy-call records for up to 24 months, then delete them, unless a signed engagement requires a longer record.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">AI Advisor</h2>
          <p>
            The advisor runs from NSM’s own written material. It is not a third-party model, and your messages are not used to train one. The thread stays in your browser for the session. The text of the question you send is transmitted to our server so a reply can be generated. It is not added to the lead store unless you submit the contact form. Choosing “Book a strategy call” from the advisor copies your recent questions into that form so you can send them with the request.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Assessment tools</h2>
          <p>
            Readiness answers, project scores, ROI inputs, and blueprint choices stay in your browser (local storage) until you attach them to a strategy-call request or clear the site data.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Cookies and hosting</h2>
          <p>
            We do not run advertising cookies. Server logs may include IP address and the page requested, used to operate and rate-limit the form and the advisor. The site is hosted by our infrastructure provider, and strategy-call email is sent through our email provider. Those processors handle the data only to provide that service.
          </p>
          <h2 className="text-[28px] font-medium tracking-tight text-black">Your requests</h2>
          <p>
            You can ask us to access, correct, or delete the contact record we hold, or to object to our use of it, by emailing {company.email}. If your request relates to data transferred outside your country, say so in the email and we will describe the safeguard we use.
          </p>
        </div>
      </article>
    </>
  );
}
