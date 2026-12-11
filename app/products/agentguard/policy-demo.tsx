"use client";

import { useState } from "react";

const limit = 100;
const balance = 250;

const scenarios = {
  Hiring: {
    title: "Share a candidate’s résumé",
    request: "A recruiting agent wants to send a résumé to an interviewer for the analyst role.",
    checks: ["Interviewer is on the hiring panel", "Résumé includes private contact details"],
    defaults: [true, true],
    decide(panel: boolean, privateDetails: boolean) {
      if (!panel) return ["Blocked", "Only interviewers assigned to this role can receive candidate information."];
      if (privateDetails) return ["Redaction required", "Remove the candidate’s phone number and personal email before sharing. Clear the second box to try the edited résumé."];
      return ["Allowed", "The assigned interviewer can receive the résumé with private contact details removed."];
    },
  },
  Voice: {
    title: "Change a delivery address",
    request: "A caller asks the voice agent to redirect a laptop order to a new address.",
    checks: ["Caller verified in the customer app", "Parcel has already shipped"],
    defaults: [false, false],
    decide(verified: boolean, shipped: boolean) {
      if (!verified) return ["Verification required", "Pause the change. Ask the caller to confirm their identity in the customer app before discussing the order."];
      if (shipped) return ["Human handoff", "The parcel is already in transit. Route the request to the delivery team to check carrier options."];
      return ["Allowed", "The verified customer can change the delivery address before dispatch."];
    },
  },
  "Data export": {
    title: "Export a customer report",
    request: "A sales agent wants to send a pipeline report to a shared analytics workspace.",
    checks: ["Workspace approved for sales reports", "Report contains customer email addresses"],
    defaults: [false, true],
    decide(approved: boolean, emails: boolean) {
      if (!approved) return ["Blocked", "The destination is outside the approved workspace list. Choose an approved workspace before exporting."];
      if (emails) return ["Redaction required", "This workspace accepts totals by region only. Remove customer emails before export."];
      return ["Allowed", "The report contains only regional totals and the destination is approved."];
    },
  },
};

type Scenario = "Refunds" | keyof typeof scenarios;
const choices: Scenario[] = ["Refunds", "Hiring", "Voice", "Data export"];

export function PolicyDemo() {
  const [scenario, setScenario] = useState<Scenario>("Refunds");
  const [run, setRun] = useState(0);
  return (
    <section id="demo" aria-label="Agent policy simulator" className="min-w-0 scroll-mt-24 rounded-[28px] border border-white/20 bg-[#101010] p-5 text-base sm:p-8">
      <div className="flex items-center justify-between gap-2">
        <p className="kicker text-accent">Simulation</p>
        <button className="min-h-11 underline underline-offset-4" onClick={() => setRun(n => n + 1)}>Reset</button>
      </div>
      <div role="group" aria-label="Choose a use case" className="mb-6 mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
        {choices.map(choice => (
          <button key={choice} aria-pressed={scenario === choice} onClick={() => setScenario(choice)}
            className="min-h-11 rounded-full border border-white/25 px-2 text-sm hover:border-white aria-pressed:border-accent aria-pressed:bg-accent sm:px-4">
            {choice}
          </button>
        ))}
      </div>
      {scenario === "Refunds" ? <RefundDemo key={run} /> : <ScenarioDemo key={scenario + run} scenario={scenario} />}
      <p className="mt-4 text-sm text-white/70">Fictional data and sample policies. No real actions are taken.</p>
    </section>
  );
}

function ScenarioDemo({ scenario }: { scenario: keyof typeof scenarios }) {
  const example = scenarios[scenario];
  const [flags, setFlags] = useState(example.defaults);
  const [title, reason] = example.decide(flags[0], flags[1]);
  return (
    <>
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">{example.title}</h2>
      <p className="mb-5 mt-2 text-white/70">{example.request}</p>
      {example.checks.map((label, index) => (
        <label key={label} className="flex min-h-11 cursor-pointer items-center gap-3 py-2">
          <input className="size-5 shrink-0 accent-accent" type="checkbox" checked={flags[index]}
            onChange={() => setFlags(previous => previous.map((value, i) => i === index ? !value : value))} />
          {label}
        </label>
      ))}
      <div aria-live="polite" aria-atomic="true" className="mt-5 rounded-2xl bg-white p-5 text-ink">
        <h3 className="text-xl font-semibold text-accent">{title}</h3>
        <p className="mt-1">{reason}</p>
      </div>
    </>
  );
}

function RefundDemo() {
  const [amount, setAmount] = useState(150);
  const [verified, setVerified] = useState(true);
  const [owner, setOwner] = useState(true);
  return (
    <>
      <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">Support agent refund</h2>
      <p className="mt-2 text-white/70">Order #4821 has ${balance} left to refund. A supervisor must approve anything over ${limit}.</p>
      <label className="mt-6 flex items-center justify-between" htmlFor="refund">Requested refund <span className="font-mono text-2xl">${amount}</span></label>
      <input className="h-11 w-full cursor-pointer accent-[#3B82F6]" id="refund" type="range" min="1" max="350" value={amount} aria-valuetext={`$${amount}`} onChange={e => setAmount(Number(e.target.value))} />
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input className="size-5 accent-accent" type="checkbox" checked={verified} onChange={e => setVerified(e.target.checked)} />
        Customer identity verified
      </label>
      <label className="flex min-h-11 cursor-pointer items-center gap-3">
        <input className="size-5 accent-accent" type="checkbox" checked={owner} onChange={e => setOwner(e.target.checked)} />
        Order belongs to customer
      </label>
      <div aria-live="polite" aria-atomic="true">
        <Decision key={[amount,verified,owner].join("-")} amount={amount} verified={verified} owner={owner} />
      </div>
    </>
  );
}

function Decision({amount, verified, owner}: {amount: number; verified: boolean; owner: boolean}) {
  const [review, setReview] = useState<"Approved" | "Declined" | null>(null);
  let title = "Allowed";
  let reason = `The verified customer owns this order and $${amount} is within both limits.`;
  let pending = false;
  if (!verified) {
    title = "Verification required";
    reason = "Pause the refund and hand the customer to a person for identity verification.";
  } else if (!owner) {
    title = "Blocked";
    reason = "The order belongs to someone else. A supervisor cannot override ownership.";
  } else if (amount > balance) {
    title = "Blocked";
    reason = `The request exceeds the refundable balance by $${amount-balance}.`;
  } else if (amount > limit) {
    title = review ?? "Approval required";
    pending = !review;
    reason = review
      ? `The supervisor ${review.toLowerCase()} the $${amount} refund for order #4821. This decision applies only to this request.`
      : `The customer and order match. $${amount} exceeds the agent’s $${limit} limit. Try acting as the supervisor.`;
  }

  return (
    <div className="mt-5 rounded-2xl bg-white p-5 text-ink">
      <h3 className="text-xl font-semibold text-accent">{title}</h3>
      <p className="mt-1">{reason}</p>
      {pending && (
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <button className="pill" onClick={() => setReview("Approved")}>Approve ${amount}</button>
          <button className="min-h-11 underline underline-offset-4" onClick={() => setReview("Declined")}>Decline</button>
        </div>
      )}
    </div>
  );
}
