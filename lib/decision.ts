import { SCORE, gateOf } from "./airi.ts";

export type ProjectScores = {
  name: string;
  p1: number;
  p2: number;
  p3: number;
  p4: number;
  p5: number;
};

export const decisionPillars = [
  {
    k: "p1" as const,
    id: "P1",
    name: "Leadership & Culture",
    q: "Do we have the leadership, talent, and change capacity?",
    w: "2x",
    options: [
      "No sponsor, no AI skills, no change plan",
      "Informal interest, basic awareness only",
      "Named sponsor with budget, training planned",
      "Dedicated team, change management underway",
      "Executive champion, cross-functional AI team",
    ],
  },
  {
    k: "p2" as const,
    id: "P2",
    name: "Ethics & Governance",
    q: "Do we have the governance and risk framework?",
    w: "Gate",
    options: [
      "No AI policies, no risk awareness",
      "Informal guidance only",
      "Basic policy exists, risks identified",
    ],
  },
  {
    k: "p3" as const,
    id: "P3",
    name: "Business Value",
    q: "How strong is the business case?",
    w: "1x",
    options: [
      "Vague idea, no quantified benefit",
      "General sense of value, no data",
      "Clear problem statement, estimated ROI",
      "Validated with data, stakeholder buy-in",
      "Proven from pilot, board-level priority",
    ],
  },
  {
    k: "p4" as const,
    id: "P4",
    name: "Data Foundation",
    q: "Do we have the data this project needs?",
    w: "0.7x",
    options: [
      "No relevant data, completely inaccessible",
      "Data exists but messy, siloed",
      "Data identified, accessible, adequate for pilot",
      "Clean data, pipelines in place",
      "Production-grade pipeline, enterprise governance",
    ],
  },
  {
    k: "p5" as const,
    id: "P5",
    name: "Infrastructure & Standards",
    q: "Can we run this project technically?",
    w: "0.3x",
    options: [
      "No AI tools, no cloud, no compute",
      "Basic tools but no ML/AI platform",
      "Enterprise AI API access, can run a pilot",
      "AI platform with deployment capability",
      "Enterprise MLOps, CI/CD for ML, monitoring",
    ],
  },
];

export const decisionBands = [
  {
    min: -1,
    label: "Ethics-killed",
    tone: "STOP" as const,
    act: "Don’t proceed. Build the governance framework first. It’s not a rejection, it’s a roadmap.",
  },
  {
    min: 0.0001,
    label: "Very low",
    tone: "STOP" as const,
    act: "Drop for now. Fix the bottleneck pillar and re-run in 6 months.",
  },
  {
    min: 25,
    label: "Weak",
    tone: "amber" as const,
    act: "Significant gaps. Fix the bottleneck pillar before committing budget.",
  },
  {
    min: 50,
    label: "Moderate",
    tone: "GO" as const,
    act: "Go, but watch the weak pillars.",
  },
  {
    min: 75,
    label: "Strong",
    tone: "GO" as const,
    act: "High confidence. Prioritize and resource it.",
  },
];

export const defaultProject: ProjectScores = {
  name: "AI chatbot for tier-1 customer queries",
  p1: 2,
  p2: 2,
  p3: 1,
  p4: 1,
  p5: 2,
};

export function scoreProject(project: ProjectScores) {
  const feas = 0.7 * SCORE[project.p4] + 0.3 * SCORE[project.p5];
  const val = feas + SCORE[project.p3];
  const ppl = val + 2 * SCORE[project.p1];
  const gate = gateOf(project.p2);
  const total = ppl * gate.m;
  const pct = (total / 20) * 100;
  const probe = total === 0 ? -1 : pct;
  const band = [...decisionBands].reverse().find((item) => probe >= item.min) ?? decisionBands[0];
  const keys = ["p1", "p4", "p3", "p5"] as const;
  const lowest = Math.min(...keys.map((key) => project[key]));
  const bottleneck = gate.k !== "GO" ? "p2" : keys.find((key) => project[key] === lowest) ?? "p1";
  const pillar = decisionPillars.find((item) => item.k === bottleneck);
  return { feas, val, ppl, gate, total, pct, band, bottleneck, bottleneckName: pillar?.name ?? "Ethics & Governance" };
}
