export type Service = {
  slug: string;
  anchor?: string;
  category: "strategy" | "automation" | "applied" | "engineering";
  title: string;
  menu: string;
  summary: string;
  outcome: string;
  intro: string;
  what: string[];
  deliverable: string;
  timeline: string;
  solutions: string[];
};

export const categories = [
  {
    id: "strategy" as const,
    title: "Strategy",
    blurb: "Decide what is worth building, and the rules it has to follow.",
  },
  {
    id: "automation" as const,
    title: "Automation",
    blurb: "Remove the handoffs that slow sales, finance, and operations.",
  },
  {
    id: "applied" as const,
    title: "Applied AI",
    blurb: "Copilots and analysts that answer from your own knowledge.",
  },
  {
    id: "engineering" as const,
    title: "Engineering",
    blurb: "The data layer, integrations, and products those systems run on.",
  },
];

export const services: Service[] = [
  {
    slug: "ai-strategy",
    anchor: "strategy",
    category: "strategy",
    title: "AI Strategy & Roadmapping",
    menu: "AI Strategy & Roadmapping",
    summary: "Opportunity mapping and a 90-day blueprint.",
    outcome: "A ranked plan your operators can start next month.",
    intro:
      "Most teams stall because they start with tools instead of the bottleneck. We audit how work actually moves, score the opportunities, and leave you with a phased roadmap instead of a pile of use-case ideas.",
    what: [
      "Executive workshops with the people who own the workflow",
      "Process bottleneck audits across sales, operations, finance, and support",
      "Feasibility scoring against data, risk, and payback",
      "A governance frame so the first pilot has an owner and a stop rule",
    ],
    deliverable: "A prioritized 90-day execution blueprint ranked by payback period and technical effort.",
    timeline: "Often the core of a 2–3 week AI Opportunity Sprint.",
    solutions: ["lead-intake", "reporting"],
  },
  {
    slug: "ai-governance",
    category: "strategy",
    title: "AI Governance & Risk",
    menu: "AI Governance & Risk",
    summary: "Rules, evals, and human review before agents act.",
    outcome: "Agents that can ship because someone can explain them.",
    intro:
      "Ethics and governance are a gate, not a slide at the end. We put approved-tool rules, evaluation sets, audit logs, and human review on the decisions that matter, so a pilot can become a production system.",
    what: [
      "Approved-tool policy and rules for what agents may do",
      "Accuracy evals and escalation paths for high-impact decisions",
      "Audit trails of prompts, retrieval, and actions",
      "Data-handling rules aligned to how you already store customer and employee data",
    ],
    deliverable: "A working governance pack: policy, eval suite, and review checkpoints wired into the system.",
    timeline: "Built into every production engagement, or scoped as the first sprint when risk is the blocker.",
    solutions: ["concierge", "patient-intake"],
  },
  {
    slug: "workflow-automation",
    anchor: "automation",
    category: "automation",
    title: "Workflow Automation",
    menu: "Workflow Automation",
    summary: "Agentic workflows with human review.",
    outcome: "Multi-step work that runs without a person retyping it.",
    intro:
      "We automate the handoffs between people and systems: lead qualification, invoice reconciliation, customer onboarding, ticket triage, shipment exceptions. Agents act. Humans stay on the exceptions.",
    what: [
      "Map the current path, including the unofficial spreadsheet steps",
      "Design an agent workflow with explicit stop points",
      "Connect CRM, ERP, helpdesk, and messaging APIs",
      "Train the team that will own the queue",
    ],
    deliverable: "Production-grade automated pipelines integrated directly into your existing tools.",
    timeline: "A focused pilot in 2–3 weeks. A production workflow in 6–10 weeks.",
    solutions: ["lead-intake", "shipment", "content-ops"],
  },
  {
    slug: "document-intelligence",
    category: "automation",
    title: "Document Intelligence",
    menu: "Document Intelligence",
    summary: "Extract, validate, and post documents into the system of record.",
    outcome: "Purchase orders, invoices, and forms that stop being re-keyed.",
    intro:
      "Paper, PDFs, and inbox attachments are where a lot of growing companies still lose a day a week. We extract fields, check them against your rules, and post the clean records, with a queue for anything the model should not guess.",
    what: [
      "Inbox and upload ingestion",
      "Vision-model extraction into a typed schema",
      "Business-rule validation, including 3-way match where you use it",
      "Exception review for low-confidence or high-value documents",
    ],
    deliverable: "A document pipeline posting into your ERP or accounting system, with a measured straight-through rate.",
    timeline: "Typically 4–7 weeks to a production pipeline for one document family.",
    solutions: ["idp", "patient-intake"],
  },
  {
    slug: "knowledge-copilots",
    anchor: "rag",
    category: "applied",
    title: "Knowledge Copilots & RAG",
    menu: "Knowledge Copilots & RAG",
    summary: "Secure assistants grounded in your data.",
    outcome: "Cited answers from the documents your team already trusts.",
    intro:
      "SOPs, manuals, policies, and old project files only help if people can find them. We turn that corpus into a copilot that answers with citations, refuses when it should, and stays inside your access model.",
    what: [
      "Secure ingestion of handbooks, tickets, and technical docs",
      "Retrieval with citations, not a free-running chatbot",
      "Role-based access so people only see what they should",
      "Feedback loops so wrong answers get corrected in the source",
    ],
    deliverable: "Custom internal copilots and customer-facing assistants on OpenAI, Claude, or private models.",
    timeline: "A useful internal copilot is often a 4–6 week production build.",
    solutions: ["sop-copilot", "concierge"],
  },
  {
    slug: "customer-ai",
    category: "applied",
    title: "Customer AI Concierge",
    menu: "Customer AI Concierge",
    summary: "Tier-1 answers grounded in catalog, price, and policy.",
    outcome: "Routine questions resolved, hard ones escalated with context.",
    intro:
      "A concierge is not a widget trained on the open web. It answers from your catalog, pricing, and policies, and hands the conversation to a person with the full thread when the question leaves that ground.",
    what: [
      "Ground the assistant on the sources support already uses",
      "Define what it may answer and what must escalate",
      "Connect the helpdesk so deflection is measurable",
      "Run answer-quality evals before and after launch",
    ],
    deliverable: "A 24/7 Tier-1 assistant with an escalation path your team will actually trust.",
    timeline: "Usually 4–6 weeks, then a managed period while answer quality settles.",
    solutions: ["concierge", "shipment"],
  },
  {
    slug: "ai-analyst",
    category: "applied",
    title: "AI Analyst & Forecasting",
    menu: "AI Analyst & Forecasting",
    summary: "Narrative reports on a governed metrics layer.",
    outcome: "Monday’s report drafted before anyone opens a spreadsheet.",
    intro:
      "We connect the exports your analysts already chase, put a semantic layer over the metrics leadership actually uses, and let a model draft the narrative and flag what moved.",
    what: [
      "Pipelines from CRM, ERP, and finance into one store",
      "A metrics layer with owners and definitions",
      "Anomaly flags and a short written brief",
      "Natural-language questions limited to that governed layer",
    ],
    deliverable: "Automated KPI reporting with a human still signing off on the forecast.",
    timeline: "5–8 weeks once the source systems are reachable.",
    solutions: ["reporting"],
  },
  {
    slug: "systems-integration",
    anchor: "integration",
    category: "engineering",
    title: "Data & Systems Integration",
    menu: "Data & Systems Integration",
    summary: "CRM, ERP, and tools on one AI-ready layer.",
    outcome: "One flow of data, so agents are not guessing across silos.",
    intro:
      "AI on top of disconnected tools just automates the re-keying. We inventory the systems, agree a canonical model, and sync them with retries, audit logs, and quality rules before agents are allowed to act.",
    what: [
      "API-first integration of CRM, ERP, finance, and messaging",
      "Data modelling, quality rules, and access controls",
      "Event-driven sync rather than another nightly export",
      "A documented pipeline your team can operate",
    ],
    deliverable: "A unified, AI-ready data foundation with documented pipelines and access controls.",
    timeline: "5–8 weeks for the first connected workflow. The layer stays and grows.",
    solutions: ["reporting", "shipment"],
  },
  {
    slug: "product-engineering",
    anchor: "product",
    category: "engineering",
    title: "Digital Product Engineering",
    menu: "Digital Product Engineering",
    summary: "AI-native products and portals.",
    outcome: "A product your customers use, not a demo that lives in a lab.",
    intro:
      "When the workflow is the product, we architect, prototype, and launch it: customer portals, intake products, internal tools. Cloud-native, owned by you, and built so the model can be swapped.",
    what: [
      "Product framing around one operational job",
      "Rapid prototype on real data",
      "Full-stack build with the reliability a daily tool needs",
      "Handover, documentation, and training",
    ],
    deliverable: "Full-stack, cloud-native applications built for reliability and rapid iteration.",
    timeline: "A proof of concept in 2–3 weeks. A production product in 6–10 weeks for a tight scope.",
    solutions: ["patient-intake", "content-ops"],
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function servicesIn(category: Service["category"]) {
  return services.filter((service) => service.category === category);
}
