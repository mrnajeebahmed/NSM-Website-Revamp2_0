import { pillars } from "./airi-pillars.ts";

export { pillars };

export const SCORE = [0, 1.25, 2.5, 3.75, 5];

export const levels = [
  { n: "AI Unaware", p: "Bystander" },
  { n: "AI Aware", p: "Explorer" },
  { n: "AI Ready", p: "Practitioner" },
  { n: "AI Competent", p: "Builder" },
  { n: "AI Catalyst", p: "Pioneer" },
] as const;

export function band(score: number) {
  if (score < 1) return 0;
  if (score < 2) return 1;
  if (score < 3) return 2;
  if (score < 4) return 3;
  return 4;
}

export function gateOf(level: number) {
  if (level === 0) return { k: "STOP" as const, m: 0 };
  if (level === 1) return { k: "CONDITIONS" as const, m: 0.5 };
  return { k: "GO" as const, m: 1 };
}

export const recommendations: Record<string, string> = {
  P1: "Name an executive sponsor, approve a pilot budget, and set one measurable AI goal for the next 90 days. NSM’s AI Strategy & Opportunity Mapping workshop is built for this.",
  P2: "Publish basic AI guidelines: approved tools, what AI agents may and may not do, and human review of important decisions. NSM sets up governance frameworks as part of every engagement.",
  P3: "Write down 2 to 3 use cases with value estimates and data requirements. Use the ROI calculator here to size the first one.",
  P4: "Clean up and centralize key business data, and organize documents so AI can search them. This is NSM’s Data & Systems Integration work.",
  P5: "Get company access to enterprise AI services and create shared instruction templates with quality checks before scaling agents.",
};

export type Answers = Record<string, number>;

export function scoreReadiness(answers: Answers) {
  const pillar: Record<string, number | null> = {};
  for (const group of pillars) {
    const answered = group.qs.filter((question) => answers[question.id] != null);
    pillar[group.id] = answered.length
      ? answered.reduce((sum, question) => sum + SCORE[answers[question.id]], 0) / answered.length
      : null;
  }
  const all = pillars.flatMap((group) => group.qs);
  const answered = all.filter((question) => answers[question.id] != null);
  const overall = answered.length
    ? answered.reduce((sum, question) => sum + SCORE[answers[question.id]], 0) / answered.length
    : 0;
  const ethicsLevel = pillar.P2 == null ? 0 : band(pillar.P2);
  const gate = gateOf(ethicsLevel);
  const level = Math.min(band(overall), ethicsLevel);
  return {
    pillar,
    overall,
    complete: answered.length === all.length,
    answered: answered.length,
    total: all.length,
    gate,
    level,
    bandLevel: band(overall),
    levelName: levels[level].n,
    persona: levels[level].p,
  };
}

export const attribution =
  "Readiness assessment and Decision Engine adapted from the AIRI Framework v3.2 (oAIRI) and AIRI Decision Engine v3.0 by Laurence Liew, airi.foundation, licensed under CC BY 4.0. Wording lightly edited for US English. NSM Technologies is not affiliated with airi.foundation or AI Singapore. Estimates are directional; an NSM architect can validate them with you in a 20-minute strategy session.";
