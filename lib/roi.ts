export const WORKING_WEEKS = 48;

export const efficiencies = {
  conservative: { label: "Conservative", pct: "50%", rate: 0.5 },
  realistic: { label: "Realistic", pct: "70%", rate: 0.7 },
  aggressive: { label: "Aggressive", pct: "85%", rate: 0.85 },
} as const;

export type Efficiency = keyof typeof efficiencies;

export type RoiInput = {
  teamSize: number;
  hoursPerWeek: number;
  hourlyRate: number;
  efficiency: Efficiency;
  investment: number | null;
};

const tiers = [
  { max: 75_000, name: "AI Opportunity Sprint", investment: 18_000 },
  { max: 400_000, name: "Production Build & Integration", investment: 65_000 },
  { max: Number.POSITIVE_INFINITY, name: "Production Build + Managed AI Ops", investment: 140_000 },
];

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));
}

export function calculateRoi(input: RoiInput) {
  const teamSize = clamp(Math.round(input.teamSize), 1, 200);
  const hoursPerWeek = clamp(input.hoursPerWeek, 2, 30);
  const hourlyRate = clamp(input.hourlyRate, 15, 100);
  const rate = efficiencies[input.efficiency]?.rate ?? efficiencies.realistic.rate;
  const manualHours = teamSize * hoursPerWeek * WORKING_WEEKS;
  const reclaimed = manualHours * rate;
  const annualHoursReclaimed = Math.round(reclaimed);
  const annualSavings = Math.round(reclaimed * hourlyRate);
  const manualCost = manualHours * hourlyRate;
  const fteEquivalent = Math.round((reclaimed / 1880) * 10) / 10;
  const engagement = tiers.find((tier) => annualSavings < tier.max) ?? tiers[tiers.length - 1];
  const investment =
    input.investment != null && input.investment >= 0 ? input.investment : engagement.investment;
  const paybackMonths = annualSavings > 0 ? Math.round((investment / (annualSavings / 12)) * 10) / 10 : 0;
  const firstYearReturn = investment > 0 ? Math.round((annualSavings / investment) * 10) / 10 : 0;
  return {
    teamSize,
    hoursPerWeek,
    hourlyRate,
    rate,
    manualHours,
    manualCost,
    annualHoursReclaimed,
    annualSavings,
    fteEquivalent,
    engagement,
    investment,
    paybackMonths,
    firstYearReturn,
  };
}

export const defaultRoi: RoiInput = {
  teamSize: 12,
  hoursPerWeek: 10,
  hourlyRate: 35,
  efficiency: "realistic",
  investment: null,
};

export function money(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function digits(value: number) {
  return new Intl.NumberFormat("en-US").format(Math.round(value));
}

export function parseRoiFromText(text: string) {
  const people = text.match(/(\d+)\s*(?:people|person|staff|employees|reps)/i);
  const hours = text.match(/(\d+(?:\.\d+)?)\s*(?:hrs?|hours)\b/i);
  const rate = text.match(/\$\s*(\d+(?:\.\d+)?)/);
  if (!people || !hours || !rate) return null;
  return calculateRoi({
    teamSize: Number(people[1]),
    hoursPerWeek: Number(hours[1]),
    hourlyRate: Number(rate[1]),
    efficiency: "realistic",
    investment: null,
  });
}
