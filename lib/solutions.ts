export const solutionFilters = [
  "All",
  "Sales & Marketing",
  "Customer Operations",
  "Finance & Admin",
  "Supply Chain & Logistics",
  "Healthcare & Services",
] as const;

export type SolutionFilter = (typeof solutionFilters)[number];

export type Solution = {
  id: string;
  title: string;
  categories: Exclude<SolutionFilter, "All">[];
  bottleneck: string;
  solution: string;
  impact: string;
  stack: string;
};

export const solutions: Solution[] = [
  {
    id: "lead-intake",
    title: "Automated Lead Intake & Qualification",
    categories: ["Sales & Marketing"],
    bottleneck: "Inbound leads wait hours or days for a reply and often go cold before sales responds.",
    solution:
      "AI reads inbound inquiries across web, email, and WhatsApp, enriches company data, scores intent, and books meetings directly onto your sales team’s calendar.",
    impact: "5x faster speed-to-lead",
    stack: "LLM classifier · CRM API · Calendar API",
  },
  {
    id: "idp",
    title: "Intelligent Document & Invoice Processing",
    categories: ["Finance & Admin", "Supply Chain & Logistics"],
    bottleneck: "Staff re-key purchase orders, bills of lading and invoices into ERP by hand.",
    solution:
      "Automatically extract, validate, and reconcile purchase orders, bills of lading, and vendor invoices directly into your ERP/accounting software.",
    impact: "80% reduction in manual data entry",
    stack: "Vision LLM · Validation rules · ERP connector",
  },
  {
    id: "concierge",
    title: "24/7 Tier-1 Customer & Policy Concierge",
    categories: ["Customer Operations", "Healthcare & Services"],
    bottleneck: "Support teams answer the same catalog, pricing and policy questions all day.",
    solution:
      "A grounded AI assistant trained on your exact catalog, pricing, and policies that resolves routine questions and escalates complex cases with full context.",
    impact: "60–75% ticket deflection",
    stack: "RAG · Helpdesk API · Escalation workflow",
  },
  {
    id: "sop-copilot",
    title: "Internal SOP & Onboarding Copilot",
    categories: ["Customer Operations", "Healthcare & Services", "Finance & Admin"],
    bottleneck: "Knowledge is locked in handbooks, drives and senior employees’ heads.",
    solution:
      "Give every employee instant, cited answers from your internal handbooks, technical docs, and historical project files.",
    impact: "Cuts new-hire ramp time in half",
    stack: "RAG · SSO · Document connectors",
  },
  {
    id: "reporting",
    title: "Automated KPI Reporting & Forecasting",
    categories: ["Finance & Admin", "Sales & Marketing"],
    bottleneck: "Weekly reports are stitched together manually from spreadsheets and exports.",
    solution:
      "Pipelines consolidate CRM, ERP and finance data; an AI analyst drafts narrative summaries and flags anomalies for leadership.",
    impact: "10+ hrs/week saved per analyst",
    stack: "Data pipeline · Warehouse · LLM summarizer",
  },
  {
    id: "shipment",
    title: "Shipment Exception & Carrier Triage",
    categories: ["Supply Chain & Logistics", "Customer Operations"],
    bottleneck: "Delays and exceptions are discovered late through customer complaints.",
    solution:
      "Agents monitor carrier feeds and emails, classify exceptions, notify customers proactively and open tasks for the ops team.",
    impact: "40% fewer “where is my order” tickets",
    stack: "Event stream · Agent workflow · Messaging API",
  },
  {
    id: "patient-intake",
    title: "Patient & Client Intake Automation",
    categories: ["Healthcare & Services"],
    bottleneck: "Front-desk teams manually process forms, insurance details and scheduling.",
    solution:
      "Secure intake flows extract form data, verify completeness, pre-fill practice systems and confirm appointments, with human review on sensitive fields.",
    impact: "50% less front-desk admin time",
    stack: "IDP · Practice-management API · HITL review",
  },
  {
    id: "content-ops",
    title: "Personalized Campaign & Content Ops",
    categories: ["Sales & Marketing"],
    bottleneck: "Marketing can’t produce enough tailored content for each segment and channel.",
    solution:
      "Brand-governed generation pipelines draft campaign variants, product copy and follow-ups, routed through approval before publishing.",
    impact: "3x content throughput",
    stack: "LLM + brand guardrails · CMS · Approval flow",
  },
];

export function solutionsFor(filter: string) {
  if (!filter || filter === "All") return solutions;
  return solutions.filter((item) => item.categories.includes(filter as Solution["categories"][number]));
}
