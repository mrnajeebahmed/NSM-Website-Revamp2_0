"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAdvisor } from "@/components/providers";
import { blueprintIndustries, blueprints, goalNotes, goals, pains, type Goal, type Pain } from "@/lib/recommender";

export function RecommenderTool() {
  const { updateContext, openChat } = useAdvisor();
  const [industry, setIndustry] = useStoredOrNull("nsm-blueprint-industry");
  const [pain, setPain] = useStoredOrNull("nsm-blueprint-pain");
  const [goal, setGoal] = useStoredOrNull("nsm-blueprint-goal");

  const blueprint = useMemo(() => {
    if (!industry || !pain || !goal) return null;
    if (!pains.includes(pain as Pain) || !goals.includes(goal as Goal)) return null;
    const base = blueprints[pain as Pain];
    return {
      ...base,
      summary: base.summary(industry),
      goalNote: goalNotes[goal as Goal],
      industry,
      pain,
      goal,
    };
  }, [industry, pain, goal]);

  useEffect(() => {
    if (!blueprint) return;
    updateContext({
      blueprint: {
        title: blueprint.title,
        industry: blueprint.industry,
        pain: blueprint.pain,
        goal: blueprint.goal,
        timeline: blueprint.timeline,
      },
    });
  }, [blueprint, updateContext]);

  return (
    <div className="rounded-[40px] bg-white p-6 text-ink md:p-10">
      <ChipSet n="01" label="Primary industry" options={blueprintIndustries} value={industry} onChange={setIndustry} />
      <ChipSet n="02" label="Biggest current pain point" options={[...pains]} value={pain} onChange={setPain} />
      <ChipSet n="03" label="Primary goal" options={[...goals]} value={goal} onChange={setGoal} />
      {blueprint ? (
        <article className="mt-4 rounded-[32px] bg-black p-6 text-white md:p-8" aria-live="polite">
          <p className="kicker text-accent">Your solution blueprint</p>
          <h3 className="mt-3 text-[32px] font-medium leading-tight tracking-tight">{blueprint.title}</h3>
          <p className="mt-3 text-[16px] text-white/75">{blueprint.summary}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="kicker text-white/70">Build timeline</dt>
              <dd className="mt-1">{blueprint.timeline}</dd>
            </div>
            <div>
              <dt className="kicker text-white/70">Engagement</dt>
              <dd className="mt-1">{blueprint.engagement}</dd>
            </div>
          </dl>
          <p className="mt-4 text-[15px] text-white/70">{blueprint.goalNote}</p>
          <p className="mt-4 text-[14px] text-white/55">{blueprint.llmStack}</p>
          <ul className="mt-4 space-y-2 text-[15px]">
            {blueprint.architecture.map((item) => (
              <li key={item}>· {item}</li>
            ))}
          </ul>
          <p className="mt-4 text-[14px] text-white/55">KPIs: {blueprint.kpis.join(" · ")}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              className="pill"
              onClick={() =>
                openChat(
                  `I'm in ${industry}. My biggest pain is "${pain}" and my goal is to "${goal}". You recommended the "${blueprint.title}" blueprint. Can we explore how it would work for us?`,
                )
              }
            >
              Send this blueprint to our AI Assistant
            </button>
            <Link href="/contact?from=blueprint" className="pill-ghost">
              Book a strategy call
            </Link>
          </div>
        </article>
      ) : (
        <div className="mt-2 rounded-[28px] border border-dashed border-black/20 p-6 text-center text-[16px] text-black/60">
          Make 3 quick selections to generate your tailored Solution Blueprint.
        </div>
      )}
    </div>
  );
}

function useStoredOrNull(key: string) {
  const [value, setValue] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(raw);
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    try {
      if (value) localStorage.setItem(key, value);
      else localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
  }, [key, ready, value]);
  return [value, setValue] as const;
}

function ChipSet({
  n,
  label,
  options,
  value,
  onChange,
}: {
  n: string;
  label: string;
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="mb-6 border-0 p-0">
      <legend className="mb-3 text-[16px] font-medium">
        <span className="kicker mr-2 text-black/70">{n}</span>
        {label}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button key={option} type="button" className="chip" aria-pressed={value === option} onClick={() => onChange(option)}>
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
