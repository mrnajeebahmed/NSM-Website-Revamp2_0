"use client";

import { useEffect, useMemo } from "react";
import { useAdvisor } from "@/components/providers";
import { useStoredState } from "@/components/tools/storage";
import { defaultProject } from "@/lib/decision";
import { WORKING_WEEKS, calculateRoi, defaultRoi, digits, efficiencies, money, type Efficiency, type RoiInput } from "@/lib/roi";

const fields = [
  { key: "teamSize" as const, label: "People doing repetitive admin or ops tasks", min: 1, max: 200, format: (value: number) => `${value}` },
  { key: "hoursPerWeek" as const, label: "Hours each spends per week on manual work", min: 2, max: 30, format: (value: number) => `${value} hrs` },
  { key: "hourlyRate" as const, label: "Average fully loaded hourly cost", min: 15, max: 100, format: (value: number) => `$${value}/hr` },
];

export function RoiTool({ onProject }: { onProject: () => void }) {
  const { updateContext, openChat } = useAdvisor();
  const [input, setInput] = useStoredState<RoiInput>("nsm-roi3", defaultRoi);
  const result = useMemo(() => calculateRoi(input), [input]);

  useEffect(() => {
    updateContext({
      roi: {
        annualSavings: result.annualSavings,
        paybackMonths: result.paybackMonths,
        engagement: result.engagement.name,
      },
    });
  }, [result.annualSavings, result.paybackMonths, result.engagement.name, updateContext]);

  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-[40px] bg-white p-6 text-ink md:p-8">
        {fields.map((field) => (
          <label key={field.key} className="mb-6 block">
            <span className="flex items-center justify-between gap-4 text-[16px]">
              {field.label}
              <strong>{field.format(input[field.key] as number)}</strong>
            </span>
            <input
              className="mt-3 w-full accent-accent"
              type="range"
              min={field.min}
              max={field.max}
              value={input[field.key] as number}
              onChange={(event) => setInput({ ...input, [field.key]: Number(event.target.value) })}
            />
          </label>
        ))}
        <p id="eff-l" className="text-[14px] text-black/70">
          Share of that time automation can realistically reclaim
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3" role="group" aria-labelledby="eff-l">
          {(Object.keys(efficiencies) as Efficiency[]).map((key) => (
            <button
              key={key}
              aria-pressed={input.efficiency === key}
              className={`rounded-3xl border px-3 py-3 text-[15px] ${input.efficiency === key ? "border-black bg-black text-white" : "border-black/10"}`}
              onClick={() => setInput({ ...input, efficiency: key })}
            >
              {efficiencies[key].label}
              <span className="mt-1 block text-[12px] opacity-70">{efficiencies[key].pct}</span>
            </button>
          ))}
        </div>
        <p className="mt-5 text-[14px] text-black/70">
          Based on {WORKING_WEEKS} working weeks a year. Today that’s {digits(result.manualHours)} hours of manual work, costing {money(result.manualCost)} a year.
        </p>
      </div>
      <div className="rounded-[40px] bg-black p-6 text-white md:p-8">
        <p className="kicker text-white/70">Estimated annual savings</p>
        <p className="mt-3 text-[52px] font-medium leading-none tracking-tight" aria-live="polite">
          {money(result.annualSavings)}
        </p>
        <dl className="mt-6 grid grid-cols-2 gap-4 text-[14px]">
          <Metric label="Hours reclaimed / year" value={digits(result.annualHoursReclaimed)} />
          <Metric label="Full-time equivalent" value={`${result.fteEquivalent.toFixed(1)} FTE`} />
          <Metric label="Payback after go-live" value={`${result.paybackMonths.toFixed(1)} months`} />
          <Metric label="First-year return" value={`${result.firstYearReturn.toFixed(1)}x`} />
        </dl>
        <h3 className="mt-6 text-[22px] font-medium">Suggested engagement: {result.engagement.name}</h3>
        <label htmlFor="inv" className="mt-4 block text-[13px] text-white/60">
          Estimated investment ($)
        </label>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            id="inv"
            className="w-36 rounded-full border border-white/20 bg-transparent px-4 py-2 text-white"
            type="number"
            min={0}
            step={1000}
            value={result.investment}
            onChange={(event) =>
              setInput({
                ...input,
                investment: event.target.value === "" ? null : Math.max(0, Number(event.target.value)),
              })
            }
          />
          {input.investment != null && (
            <button className="pill-ghost" onClick={() => setInput({ ...input, investment: null })}>
              Reset
            </button>
          )}
        </div>
        <p className="mt-4 text-[14px] text-white/60">An estimated ROI is what the Decision Engine calls an L2 business case.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            className="pill"
            onClick={() => {
              try {
                const raw = localStorage.getItem("nsm-de");
                const current = raw ? { ...defaultProject, ...JSON.parse(raw) } : defaultProject;
                localStorage.setItem(
                  "nsm-de",
                  JSON.stringify({ ...current, p3: Math.max(Number(current.p3) || 0, 2) }),
                );
              } catch {
                /* ignore */
              }
              onProject();
            }}
          >
            Score this as a project
          </button>
          <button
            className="pill-ghost"
            onClick={() =>
              openChat(
                `My ROI estimate shows ${money(result.annualSavings)}/year in savings (${result.teamSize} people, ${result.hoursPerWeek} hrs/week, $${result.hourlyRate}/hr). Which workflows should we automate first to capture this?`,
              )
            }
          >
            Discuss with AI Advisor
          </button>
        </div>
        <p className="mt-4 text-[13px] text-white/70">
          Reclaimed hours become savings only when that time is redeployed or hiring is avoided. Investment figures are indicative.
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-3xl bg-white/5 p-3">
      <dt className="text-white/70">{label}</dt>
      <dd className="mt-1 text-[18px] font-medium">{value}</dd>
    </div>
  );
}
