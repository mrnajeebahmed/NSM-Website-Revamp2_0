export const company = {
  name: "NSM Technologies",
  short: "NSM",
  email: "hello@nsmtechnologies.com",
  tagline: "Your strategic partner for AI digital solutions.",
  description:
    "AI strategy, workflow automation, custom AI agents and RAG, and systems integration. Production systems shipped in weeks, model-agnostic and 100% client-owned.",
  url: "https://nsmtechnologies.com",
} as const;

export const proof = [
  { value: "2–3 wks", label: "to a working proof of concept" },
  { value: "6–10 wks", label: "to production" },
  { value: "100%", label: "client-owned IP" },
] as const;

export const principles = [
  {
    title: "Outcome-scoped",
    text: "Production systems shipped in weeks, not endless slide decks.",
  },
  {
    title: "Model-agnostic",
    text: "Built on OpenAI, Anthropic Claude, Gemini, or open-weight models, whichever fits.",
  },
  {
    title: "100% client-owned",
    text: "You own the code, the agents, the data, and the playbooks.",
  },
  {
    title: "Built for everyday scale",
    text: "Practical, high-ROI automation designed for growing teams.",
  },
] as const;

export const steps = [
  { n: "01", title: "Discover", text: "Find the work with the highest payback." },
  { n: "02", title: "Architect", text: "Design a secure, model-agnostic blueprint." },
  { n: "03", title: "Prototype", text: "Validate with real business data in weeks." },
  { n: "04", title: "Integrate", text: "Connect to CRM, ERP and APIs." },
  { n: "05", title: "Govern", text: "Guardrails, accuracy evals and human-in-the-loop." },
  { n: "06", title: "Operate & scale", text: "Handover, team training and continuous optimization." },
] as const;

export const engagements = [
  {
    time: "2–3 weeks",
    title: "AI Opportunity Sprint",
    popular: false,
    text: "Deep-dive process audit, data readiness check, and a working proof-of-concept for your #1 workflow.",
    points: [
      "Process & data audit",
      "Prioritized use-case backlog",
      "Working proof-of-concept",
      "90-day roadmap",
    ],
    investment: "Indicative investment around USD 18,000. The usual first step.",
  },
  {
    time: "6–10 weeks",
    title: "Production Build & Integration",
    popular: true,
    text: "Full end-to-end engineering, testing, security hardening, and deployment of a custom AI system into your daily operations.",
    points: [
      "Solution architecture",
      "Integrations & data pipelines",
      "Evals, guardrails & security review",
      "Deployment & training",
    ],
    investment: "Indicative investment around USD 65,000 when the savings case supports a production build.",
  },
  {
    time: "Ongoing",
    title: "Managed AI Operations & Advisory",
    popular: false,
    text: "Continuous model monitoring, prompt and pipeline optimization, cost management, and quarterly expansion sprints.",
    points: [
      "Monitoring & incident response",
      "Model & cost optimization",
      "Quarterly expansion sprints",
      "Executive advisory",
    ],
    investment: "Paired with a production build when the system needs to keep running and improving.",
  },
] as const;

export const stack = [
  {
    title: "LLMs & reasoning",
    items: ["OpenAI (GPT series)", "Anthropic (Claude)", "Google (Gemini)", "Meta (Llama)"],
  },
  {
    title: "Orchestration & frameworks",
    items: ["LangGraph", "LlamaIndex", "Python / FastAPI", "n8n", "Make"],
  },
  {
    title: "Cloud & data",
    items: ["AWS", "Microsoft Azure", "PostgreSQL (pgvector)", "Pinecone", "Supabase"],
  },
] as const;

export const techThemes = [
  { title: "Generative AI", text: "LLM applications grounded in your own data" },
  { title: "Neural networks", text: "Model selection matched to accuracy and cost" },
  { title: "Connected systems", text: "API-first integration across CRM and ERP" },
  { title: "Secure by design", text: "Guardrails, evals and audit trails built in" },
  { title: "AI infrastructure", text: "Cloud-native, scalable and cost-aware" },
  { title: "Data foundations", text: "Pipelines, governance and vector search" },
  { title: "AI agents", text: "Agents that act, with humans in the loop" },
  { title: "Knowledge copilots", text: "Cited answers from your SOPs and docs" },
  { title: "Analytics & forecasting", text: "AI analysts on a governed metrics layer" },
  { title: "Automation at scale", text: "Workflows that run around the clock" },
] as const;

export const values = [
  {
    title: "Impact over hype",
    text: "Every engagement is scoped to a measurable operational outcome: hours saved, response time, revenue per head.",
  },
  {
    title: "Senior by default",
    text: "You work directly with solution architects and AI engineers, not a layer of account managers. The architects who scope the engagement design it, build it, and hand it over.",
  },
  {
    title: "Pragmatic engineering",
    text: "We pick the simplest architecture and the right-sized model that meets the accuracy and cost bar.",
  },
] as const;

export const faqs = [
  {
    q: "How do we get started?",
    a: "Take the 10-minute AI Readiness Assessment (oAIRI), score a project in the Decision Engine, or use the ROI calculator, then book a free 20-minute strategy call with an NSM architect.",
  },
  {
    q: "Do we need clean data before starting?",
    a: "No. The AI Opportunity Sprint includes a data readiness check. Many first projects, such as intelligent document processing, actually create structured data from unstructured documents.",
  },
  {
    q: "What ROI can we expect?",
    a: "Typical results we scope toward: 5× faster speed-to-lead, 80% less manual data entry, 60–75% Tier-1 ticket deflection, and new-hire ramp time cut in half. Most production builds target payback within 3–9 months. The calculator on this site sizes your own numbers.",
  },
  {
    q: "Who owns the code?",
    a: "You own 100% of the code, agents, prompts, data and playbooks. Systems are deployed into your cloud account where possible. A model gateway lets you switch between OpenAI, Claude, Gemini or open-weight models such as Llama without a rewrite.",
  },
  {
    q: "How do you handle data security?",
    a: "Enterprise API agreements under which providers do not train on client data, encryption in transit and at rest, role-based access and SSO, audit logs of AI decisions, and private or open-weight models for sensitive workloads. Human review stays in the loop for regulated or high-impact decisions.",
  },
] as const;

export const expectations = [
  "A 20-minute call with a senior NSM architect",
  "Review of your assessment results and top bottlenecks",
  "2–3 prioritized AI opportunities with rough ROI",
  "A recommended next step: no pressure, no slides",
] as const;
