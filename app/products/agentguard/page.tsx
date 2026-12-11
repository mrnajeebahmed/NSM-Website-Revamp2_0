import { ServiceSchema } from "@/components/service-schema";
import Link from "next/link";
import { AgentGuardMark } from "@/components/agentguard";
import { pageMeta } from "@/lib/seo";
import { PolicyDemo } from "./policy-demo";

const overview = "NSM AgentGuard is an AI agent governance assessment. NSM reviews agent permissions and activity logs across providers to identify risky actions and gaps in human approval.";

export const metadata = pageMeta("/products/agentguard", "NSM AgentGuard | AI agent governance",
  "Review AI agent access, trace business actions and test simulated refunds, recruiting, voice support and data exports with NSM AgentGuard.");

const reviews = [
  ["Map access", "Identify who owns each agent, which tools it can call and what customer records it can read or change."],
  ["Check the evidence", "Compare permissions with available voice, chat and tool logs. Flag actions that cannot be traced back to a verified request."],
  ["Set approval rules", "Decide which actions need a human reviewer and assign an owner to each gap. Test proposed limits against sample transactions."],
];

export default function AgentGuardPage() {
  return (
    <>
      <ServiceSchema path="/products/agentguard" name="NSM AgentGuard" description={overview} />
      <section className="dark-grid bg-black text-white">
        <div className="site grid items-center gap-12 pb-20 pt-28 lg:grid-cols-2 lg:pt-36">
          <div>
            <AgentGuardMark />
            <p className="kicker mt-8 text-accent">Product / AI agent governance</p>
            <h1 className="mt-4 text-[clamp(2rem,5.2vw,5rem)] font-medium leading-none tracking-[-0.055em]">NSM AgentGuard</h1>
            <p className="mt-6 max-w-lg text-2xl tracking-tight md:text-3xl">Which decisions can your AI agents make on their own?</p>
            <p className="mt-5 max-w-lg text-white/75">{overview}</p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link className="pill lg:!hidden" href="#demo">Try the demo ↓</Link>
              <Link className="underline underline-offset-4" href="/contact?service=agentguard">Request an assessment →</Link>
            </div>
          </div>
          <PolicyDemo />
        </div>
      </section>
      <section className="bg-white text-ink">
        <div className="site py-20">
          <h2 className="text-4xl font-medium tracking-tight">What the assessment covers</h2>
          <div className="my-10 grid gap-8 md:grid-cols-3">
            {reviews.map(([title, body], i) => (
              <div key={title} className="border-t border-black/20 pt-5">
                <span className="kicker text-accent">0{i+1}</span>
                <h3 className="my-3 text-2xl font-medium">{title}</h3>
                <p className="text-mute">{body}</p>
              </div>
            ))}
          </div>
          <p className="mb-6 max-w-3xl">Runtime enforcement is planned for supported integrations. AgentGuard can only stop an action if the request passes through a connected control point.</p>
          <Link className="pill" href="/contact?service=agentguard">Discuss your agents →</Link>
        </div>
      </section>
    </>
  );
}
