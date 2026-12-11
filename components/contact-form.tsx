"use client";

import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useAdvisor } from "@/components/providers";
import { money } from "@/lib/roi";

const serviceOptions = ["Strategy", "Automation", "Copilots", "Integration", "Product engineering", "AgentGuard", "Not sure yet"];
const serviceAliases: Record<string, string> = {
  "ai-strategy": "Strategy",
  agentguard: "AgentGuard",
  strategy: "Strategy",
  automation: "Automation",
  "workflow-automation": "Automation",
  "document-intelligence": "Automation",
  copilots: "Copilots",
  "knowledge-copilots": "Copilots",
  "customer-ai": "Copilots",
  "ai-analyst": "Copilots",
  integration: "Integration",
  "systems-integration": "Integration",
  "product-engineering": "Product engineering",
  "ai-governance": "Strategy",
};
const freeInboxes = ["gmail.com", "googlemail.com", "yahoo.com", "hotmail.com", "outlook.com", "live.com", "icloud.com"];
const budgetOptions = ["Under $25k", "$25–75k", "$75–150k", "$150k+", "Not sure yet"];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Values = { name: string; email: string; company: string; role: string; summary: string };
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = { name: "", email: "", company: "", role: "", summary: "" };

export function ContactForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const params = useSearchParams();
  const { context } = useAdvisor();
  const [service, setService] = useState("Not sure yet");
  const [budget, setBudget] = useState("Not sure yet");
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const confirmRef = useRef<HTMLHeadingElement | null>(null);
  const dark = tone === "dark";

  useEffect(() => {
    const requested = params.get("service");
    const mapped = requested ? serviceAliases[requested.toLowerCase()] || requested : "";
    if (mapped && serviceOptions.includes(mapped)) setService(mapped);
    if (params.get("from") !== "chat") return;
    try {
      const note = sessionStorage.getItem("nsm.chatHandoff");
      if (note) setValues((current) => (current.summary ? current : { ...current, summary: note }));
    } catch {
      /* ignore */
    }
  }, [params]);

  useEffect(() => {
    if (status === "done") confirmRef.current?.focus();
  }, [status]);

  const attached = useMemo(() => {
    const tags: string[] = [];
    if (context.assessment) {
      tags.push(
        `Readiness ${context.assessment.overall.toFixed(2)}/5 · L${context.assessment.level} ${context.assessment.levelName} · gate ${context.assessment.gate}`,
      );
    }
    if (context.project) tags.push(`Project: ${context.project.name} (${Math.round(context.project.pct)}%)`);
    if (context.roi) tags.push(`Est. savings ${money(context.roi.annualSavings)}/yr`);
    if (context.blueprint) tags.push(context.blueprint.title);
    return tags;
  }, [context]);

  function validate(next: Values) {
    const found: Errors = {};
    if (!next.name.trim()) found.name = "Please add your name.";
    if (!emailPattern.test(next.email.trim())) found.email = "A valid business email is required.";
    if (!next.company.trim()) found.company = "Please add your company.";
    if (next.summary.trim().length < 10) found.summary = "Please share a short summary of your needs.";
    return found;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(first)?.focus();
      return;
    }
    setError(null);
    setStatus("sending");
    const website = String(new FormData(event.currentTarget).get("website") ?? "");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, service, budget, context, website }),
      });
      const body = await response.json();
      if (!response.ok) {
        if (body.errors) setErrors(body.errors);
        throw new Error(body.error || "Submission failed");
      }
      setReference(body.reference);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed");
      setStatus("idle");
    }
  }

  if (status === "done" && reference) {
    return (
      <div className={`rounded-[32px] p-6 md:p-8 ${dark ? "bg-white/5 text-white" : "bg-mist text-ink"}`} role="status" aria-live="polite">
        <h3 ref={confirmRef} tabIndex={-1} className="text-[28px] font-medium tracking-tight outline-none">
          Request received
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed opacity-80">
          Your reference is <strong>{reference}</strong>. An NSM architect will reply within one business day.
        </p>
      </div>
    );
  }

  const fieldColors = dark
    ? "border-white/20 bg-transparent text-[16px] text-white placeholder:text-white/70"
    : "border-black/15 bg-white text-[16px] text-ink";
  const field = `${fieldColors} w-full rounded-full border px-5 py-3`;
  const label = dark ? "text-[13px] font-medium text-white/80" : "text-[13px] font-medium text-black/70";

  function set<K extends keyof Values>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  return (
    <form onSubmit={onSubmit} method="post" noValidate className="relative space-y-6">
      {attached.length > 0 && (
        <div className={`rounded-3xl px-4 py-3 text-[14px] ${dark ? "bg-white/5" : "bg-mist"}`}>
          <p className={label}>Attached from your self-assessment</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {attached.map((tag) => (
              <span key={tag} className="rounded-full bg-accent px-3 py-1 text-[12px] text-white">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <fieldset>
        <legend className={`${label} mb-3`}>What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={dark ? "chip-light" : "chip"}
              aria-pressed={service === option}
              onClick={() => setService(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className={`${label} mb-3`}>Rough budget</legend>
        <div className="flex flex-wrap gap-2">
          {budgetOptions.map((option) => (
            <button
              key={option}
              type="button"
              className={dark ? "chip-light" : "chip"}
              aria-pressed={budget === option}
              onClick={() => setBudget(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-4 md:grid-cols-2">
        <TextField id="name" label="Full name *" value={values.name} error={errors.name} className={label} inputClass={field} autoComplete="name" maxLength={100} onChange={(value) => set("name", value)} />
        <TextField id="email" label="Work email *" type="email" value={values.email} error={errors.email} className={label} inputClass={field} autoComplete="email" maxLength={200} onChange={(value) => set("email", value)} />
        <TextField id="company" label="Company *" value={values.company} error={errors.company} className={label} inputClass={field} autoComplete="organization" maxLength={120} onChange={(value) => set("company", value)} />
        <TextField id="role" label="Role" value={values.role} className={label} inputClass={field} autoComplete="organization-title" maxLength={80} onChange={(value) => set("role", value)} />
      </div>
      <div>
        <label htmlFor="summary" className={label}>
          What workflow or challenge would you like to discuss? *
        </label>
        <textarea
          className={`${fieldColors} mt-2 min-h-[140px] w-full rounded-[28px] border px-6 py-5`}
          id="summary"
          name="summary"
          maxLength={2000}
          value={values.summary}
          aria-invalid={Boolean(errors.summary)}
          aria-describedby={errors.summary ? "summary-error" : undefined}
          onChange={(event) => set("summary", event.target.value)}
          placeholder="e.g. Our 6-person finance team manually keys vendor invoices into the ERP…"
        />
        {freeInboxes.some((domain) => values.email.toLowerCase().endsWith(`@${domain}`)) && (
          <p className={`text-[14px] ${dark ? "text-white/75" : "text-black/70"}`}>A work email helps us route this. Free inboxes are still accepted.</p>
        )}
        {errors.summary && (
          <p id="summary-error" className="mt-2 text-[14px] text-red-300">
            {errors.summary}
          </p>
        )}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error && (
        <p role="alert" className="text-[15px] text-red-300">
          {error}
        </p>
      )}
      <button className={dark ? "pill w-full" : "pill-dark w-full"} type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Request a strategy call"}
      </button>
      <p className={`text-[13px] ${dark ? "text-white/75" : "text-black/70"}`}>
        No obligation. We’ll only use your details to respond to this request. See the <Link href="/privacy" className="underline">privacy policy</Link> for what is stored.
      </p>
    </form>
  );
}

function TextField({
  id,
  label,
  value,
  error,
  className,
  inputClass,
  type = "text",
  autoComplete,
  maxLength,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  className: string;
  inputClass: string;
  type?: string;
  autoComplete?: string;
  maxLength?: number;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={className}>
        {label}
      </label>
      <input
        className={`${inputClass} mt-2`}
        id={id}
        name={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        maxLength={maxLength}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[14px] text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

