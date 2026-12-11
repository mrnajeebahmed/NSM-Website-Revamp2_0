"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ReadinessTool } from "@/components/tools/readiness";
import { DecisionTool } from "@/components/tools/decision-engine";
import { RoiTool } from "@/components/tools/roi-tool";
import { RecommenderTool } from "@/components/tools/recommender-tool";
import { attribution } from "@/lib/airi";

const tools = [
  { id: "readiness", title: "AI Readiness (oAIRI)", sub: "15 questions · 5 pillars" },
  { id: "project", title: "Project Decision Engine", sub: "Score & rank AI projects" },
  { id: "roi", title: "ROI Calculator", sub: "Savings & payback" },
  { id: "recommender", title: "Find Your First AI Win", sub: "3 clicks · blueprint" },
] as const;

type ToolId = (typeof tools)[number]["id"];

export function AssessHub() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = tools.some((tool) => tool.id === params.get("tool")) ? (params.get("tool") as ToolId) : "readiness";
  const [tool, setTool] = useState<ToolId>(initial);

  useEffect(() => {
    const query = params.get("tool");
    if (query && tools.some((item) => item.id === query)) setTool(query as ToolId);
  }, [params]);

  function select(next: ToolId) {
    setTool(next);
    router.replace(`/assess?tool=${next}`, { scroll: false });
    document.getElementById("tool-tabs")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  }

  const panel = useMemo(() => {
    if (tool === "readiness") return <ReadinessTool onProject={() => select("project")} />;
    if (tool === "project") return <DecisionTool />;
    if (tool === "roi") return <RoiTool onProject={() => select("project")} />;
    return <RecommenderTool />;
  }, [tool]);

  return (
    <div>
      <div id="tool-tabs" className="grid gap-3 md:grid-cols-4" role="tablist" aria-label="Assessment tools">
        {tools.map((item, index) => (
          <button
            key={item.id}
            role="tab"
            tabIndex={tool === item.id ? 0 : -1}
            onKeyDown={(event) => {
              const target = {
                ArrowRight: (index + 1) % tools.length,
                ArrowLeft: (index + tools.length - 1) % tools.length,
                Home: 0,
                End: tools.length - 1,
              }[event.key];
              if (target === undefined) return;
              event.preventDefault();
              const next = tools[target].id;
              document.getElementById(`tab-${next}`)?.focus({ preventScroll: true });
              select(next);
            }}
            id={`tab-${item.id}`}
            aria-selected={tool === item.id}
            aria-controls={`panel-${item.id}`}
            className={`rounded-[28px] border px-4 py-4 text-left ${tool === item.id ? "border-black bg-black text-white" : "border-black/10 bg-white text-ink"}`}
            onClick={() => select(item.id)}
          >
            <span className="kicker opacity-60">Tool {String.fromCharCode(65 + index)}</span>
            <span className="mt-2 block text-[18px] font-medium leading-tight">{item.title}</span>
            <span className="mt-1 block text-[13px] opacity-70">{item.sub}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${tool}`} aria-labelledby={`tab-${tool}`} className="mt-6">
        {panel}
      </div>
      <p className="mt-8 max-w-3xl text-[13px] leading-relaxed text-black/70">{attribution}</p>
    </div>
  );
}
