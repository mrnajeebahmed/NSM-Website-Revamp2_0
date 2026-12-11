"use client";

import { useEffect, useMemo, useState } from "react";
import { useAdvisor } from "@/components/providers";
import { useStoredState } from "@/components/tools/storage";
import { decisionPillars, defaultProject, scoreProject, type ProjectScores } from "@/lib/decision";

type Saved = ProjectScores & { pct: number; band: string };

export function DecisionTool() {
  const { updateContext, openChat } = useAdvisor();
  const [project, setProject] = useStoredState<ProjectScores>("nsm-de", defaultProject);
  const [list, setList] = useStoredState<Saved[]>("nsm-de-list", []);
  const [hydrated, setHydrated] = useState(false);
  const result = useMemo(() => scoreProject(project), [project]);

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (!hydrated) return;
    updateContext({
      project: { name: project.name || "Untitled project", pct: result.pct, band: result.band.label },
    });
  }, [hydrated, project.name, result.pct, result.band.label, updateContext]);

  const ranked = [...list].sort((a, b) => b.pct - a.pct);

  function add() {
    const entry: Saved = { ...project, name: project.name.trim() || "Untitled project", pct: result.pct, band: result.band.label };
    setList([entry, ...list.filter((item) => item.name !== entry.name)].slice(0, 8));
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[40px] bg-white p-6 text-ink md:p-8">
        <label htmlFor="project-name" className="text-[13px] text-black/70">
          Project name
        </label>
        <input
          id="project-name"
          className="mt-2 w-full rounded-full border border-black/15 px-4 py-3 text-[16px]"
          value={project.name}
          onChange={(event) => setProject({ ...project, name: event.target.value })}
        />
        <div className="mt-6 space-y-6">
          {decisionPillars.map((pillar) => (
            <fieldset key={pillar.k}>
              <legend className="text-[16px] font-medium">
                {pillar.name} <span className="font-normal text-black/70">· weight {pillar.w}</span>
              </legend>
              <p className="mt-1 text-[14px] text-black/60">{pillar.q}</p>
              <div className="mt-3 grid gap-2">
                {pillar.options.map((option, index) => (
                  <label key={option} className={`flex cursor-pointer gap-3 rounded-2xl border px-3 py-3 text-[15px] ${project[pillar.k] === index ? "border-black bg-black text-white" : "border-black/10"}`}>
                    <input
                      type="radio"
                      className="mt-1"
                      name={pillar.k}
                      checked={project[pillar.k] === index}
                      onChange={() => setProject({ ...project, [pillar.k]: index })}
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="sticky top-24 rounded-[40px] bg-black p-6 text-white md:p-8">
          <p className="kicker text-white/70">Decision score</p>
          <p className="mt-3 text-[64px] font-medium leading-none tracking-tight">{Math.round(result.pct)}%</p>
          <p className="mt-2 text-[20px]">{result.band.label}</p>
          <p className="mt-3 text-[15px] text-white/70">{result.band.act}</p>
          <p className="mt-4 text-[14px] text-white/60">
            Gate {result.gate.k}. Bottleneck: {result.bottleneckName}.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <button className="pill" onClick={add}>
              Add to ranked list
            </button>
            <button
              className="pill-ghost"
              onClick={() =>
                openChat(
                  `My project “${project.name}” scored ${Math.round(result.pct)}% (${result.band.label}). The bottleneck is ${result.bottleneckName}. What should we do next?`,
                )
              }
            >
              Discuss
            </button>
          </div>
        </div>
        {ranked.length > 0 && (
          <ol className="rounded-[32px] bg-white p-5 text-ink">
            <p className="kicker text-black/70">Ranked projects</p>
            {ranked.map((item, index) => (
              <li key={`${item.name}-${index}`} className="mt-3 flex items-center justify-between gap-3 border-t border-black/10 pt-3">
                <span>
                  <span className="block font-medium">{item.name}</span>
                  <span className="text-[13px] text-black/70">
                    {Math.round(item.pct)}% · {item.band}
                  </span>
                </span>
                <button className="text-[13px] underline" onClick={() => setList(list.filter((entry) => entry !== item && entry.name !== item.name))}>
                  Remove
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
