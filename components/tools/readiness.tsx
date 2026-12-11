"use client";

import Link from "next/link";
import { useEffect, useMemo } from "react";
import { useAdvisor } from "@/components/providers";
import { useStoredState } from "@/components/tools/storage";
import { pillars, recommendations, scoreReadiness, type Answers } from "@/lib/airi";

export function ReadinessTool({ onProject }: { onProject: () => void }) {
  const { updateContext, openChat } = useAdvisor();
  const [answers, setAnswers] = useStoredState<Answers>("nsm-oairi", {});
  const [step, setStep] = useStoredState<number>("nsm-oairi-step", 0);
  const questions = useMemo(() => pillars.flatMap((pillar) => pillar.qs.map((question) => ({ ...question, pillar }))), []);
  const result = scoreReadiness(answers);
  const safeStep = Math.min(step, questions.length);
  const current = questions[safeStep];

  useEffect(() => {
    if (!result.complete) return;
    updateContext({
      assessment: {
        overall: result.overall,
        level: result.level,
        levelName: result.levelName,
        persona: result.persona,
        gate: result.gate.k,
      },
    });
  }, [result.complete, result.overall, result.level, result.levelName, result.persona, result.gate.k, updateContext]);

  if (!current || result.complete && safeStep >= questions.length) {
    return (
      <div className="rounded-[40px] bg-white p-6 text-ink md:p-10">
        <p className="kicker text-accent">Your readiness</p>
        <h3 className="mt-3 text-[40px] font-medium leading-none tracking-tight md:text-[56px]">
          {result.levelName}
        </h3>
        <p className="mt-2 text-[18px] text-black/60">
          {result.persona} · {result.overall.toFixed(2)} / 5 · ethics gate {result.gate.k}
        </p>
        {result.bandLevel > result.level && (
          <p className="mt-4 text-[16px]">
            Your average would sit higher, but the ethics pillar caps the overall level. That gate is intentional.
          </p>
        )}
        <div className="mt-8 grid gap-4">
          {pillars.map((pillar) => {
            const score = result.pillar[pillar.id];
            const width = score == null ? 0 : (score / 5) * 100;
            return (
              <div key={pillar.id}>
                <div className="flex justify-between text-[14px]">
                  <span>{pillar.name}</span>
                  <span>{score == null ? "—" : score.toFixed(2)}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-black/10">
                  <div className="h-2 rounded-full bg-accent" style={{ width: `${width}%` }} />
                </div>
                {score != null && score < 2.5 && <p className="mt-2 text-[14px] text-black/65">{recommendations[pillar.id]}</p>}
              </div>
            );
          })}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="pill-dark" onClick={onProject}>
            Score a project
          </button>
          <button
            className="pill-dark"
            onClick={() =>
              openChat(
                `My AI readiness result is ${result.overall.toFixed(2)}/5, ${result.levelName} (${result.persona}), ethics gate ${result.gate.k}. Where should we start?`,
              )
            }
          >
            Discuss with AI Advisor
          </button>
          <Link href="/contact" className="pill">
            Book a strategy call
          </Link>
          <button
            className="chip"
            onClick={() => {
              setAnswers({});
              setStep(0);
            }}
          >
            Restart
          </button>
        </div>
      </div>
    );
  }

  const pillarIndex = pillars.findIndex((pillar) => pillar.id === current.pillar.id);
  return (
    <div className="rounded-[40px] bg-white p-6 text-ink md:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="kicker text-accent">
          Pillar {pillarIndex + 1} / {pillars.length} · {current.pillar.name}
        </p>
        <p className="text-[14px] text-black/70">
          {safeStep + 1} / {questions.length}
        </p>
      </div>
      <div className="mt-3 h-1 rounded-full bg-black/10">
        <div className="h-1 rounded-full bg-accent" style={{ width: `${(safeStep / questions.length) * 100}%` }} />
      </div>
      <p className="mt-6 max-w-3xl text-[15px] text-black/60">{current.pillar.what}</p>
      <p className="mt-6 text-[13px] uppercase tracking-[0.14em] text-black/70">{current.dim}</p>
      <h3 className="mt-2 text-[28px] font-medium leading-tight tracking-tight md:text-[36px]">{current.q}</h3>
      <div className="mt-6 grid gap-2">
        {current.o.map((option, index) => (
          <button
            key={option}
            className={`rounded-[24px] border px-4 py-4 text-left text-[16px] leading-snug ${
              answers[current.id] === index ? "border-black bg-black text-white" : "border-black/10 hover:border-black"
            }`}
            onClick={() => {
              setAnswers({ ...answers, [current.id]: index });
              setStep(safeStep + 1);
            }}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-6 flex gap-3">
        <button className="chip" disabled={safeStep === 0} onClick={() => setStep(Math.max(0, safeStep - 1))}>
          Back
        </button>
      </div>
    </div>
  );
}
